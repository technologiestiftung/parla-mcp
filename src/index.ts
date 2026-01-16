import { Hono } from "hono";
import { handler } from "./server.js";

const app = new Hono();

app.get('/', (c) => {
  return c.json({
    message: 'Hono MCP Server - Parla API',
    endpoints: {
      mcp: '/mcp',
      description:
        'MCP server with Parla API tools',
    },
    tools: ['health_check', 'get_document_count', 'get_feedbacks', 'submit_feedback', 'vector_search', 'generate_answer', 'load_user_request', 'api_docs'],
  })
})

// The mcp-handler automatically handles both GET and POST requests
// and takes care of all transport and connection logic
app.all('/mcp*', async (c) => {
  const response = await handler(c.req.raw);
  return response;
});

export default app;