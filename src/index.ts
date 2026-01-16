import { Hono } from "hono";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer } from "./server.js";

const app = new Hono();

app.post('/mcp', async (c) => {
  // Dynamically import fetch-to-node (ESM-only) in CommonJS
  // This avoids ESM/CommonJS compatibility issues
  const { toFetchResponse, toReqRes } = await import("fetch-to-node");
  const { req, res } = toReqRes(c.req.raw);
  
  // Create a new server instance per request for stateless handling
  const server = createServer();
  
  try {
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    
    await server.connect(transport);
    await transport.handleRequest(req, res, await c.req.json());
    
    res.on('close', () => {
      transport.close();
      server.close();
    });
    
    return toFetchResponse(res);
  } catch (e) {
    console.error('MCP request failed:', e);
    return c.json(
      {
        jsonrpc: "2.0",
        error: { code: -32603, message: "Internal server error" },
        id: null,
      },
      { status: 500 }
    );
  }
});

export default app;