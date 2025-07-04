import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

// Import tool registration functions
import {
  registerHealthTool,
  registerDocumentCountTool,
  registerFeedbackTools,
  registerVectorSearchTool,
  registerGenerateAnswerTool,
  registerLoadUserRequestTool
} from "./tools/index.js";

// Import resource registration functions
import { registerApiDocsResource } from "./resources/index.js";

/**
 * Create and configure the MCP server with all tools and resources
 */
export function createServer(): McpServer {
  const server = new McpServer({
    name: "parla-mcp",
    version: "1.0.0"
  });

  // Register all tools
  registerHealthTool(server);
  registerDocumentCountTool(server);
  registerFeedbackTools(server);
  registerVectorSearchTool(server);
  registerGenerateAnswerTool(server);
  registerLoadUserRequestTool(server);

  // Register all resources
  registerApiDocsResource(server);

  return server;
} 