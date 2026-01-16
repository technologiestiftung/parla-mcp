import { createMcpHandler } from 'mcp-handler'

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
export const handler = createMcpHandler(
  (server) => {
    // Register all tools
    registerHealthTool(server);
    registerDocumentCountTool(server);
    registerFeedbackTools(server);
    registerVectorSearchTool(server);
    registerGenerateAnswerTool(server);
    registerLoadUserRequestTool(server);

    // Register all resources
    registerApiDocsResource(server);
  },
  {
    serverInfo: {
      name: "parla-mcp",
      version: "1.0.0"
    }
  },
  {
    basePath: "/mcp",
    verboseLogs: process.env.NODE_ENV !== 'production'
  }
); 