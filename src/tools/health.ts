import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { apiClient } from "../utils/api-client.js";
import { formatError } from "../utils/error-handling.js";

/**
 * Register health check tool with the MCP server
 */
export function registerHealthTool(server: McpServer): void {
  server.registerTool("health_check",
    {
      title: "Health Check",
      description: "Check if the Parla API is running and healthy",
      inputSchema: z.object({}).shape
    },
    async () => {
      try {
        const response = await apiClient.get("/health");
        return {
          content: [{ 
            type: "text", 
            text: `API Health Status: ${JSON.stringify(response.data, null, 2)}` 
          }]
        };
      } catch (error) {
        return {
          content: [{ 
            type: "text", 
            text: `Health check failed: ${formatError(error)}` 
          }]
        };
      }
    }
  );
} 