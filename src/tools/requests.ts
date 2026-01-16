import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { apiClient } from "../utils/api-client.js";
import { formatError } from "../utils/error-handling.js";

/**
 * Register user request loading tool with the MCP server
 */
export function registerLoadUserRequestTool(server: McpServer): void {
  server.registerTool("load_user_request",
    {
      title: "Load User Request",
      description: "Retrieve a complete user request including query, answer, and feedback. Requires 'requestId' (string).",
      inputSchema: z.object({
        requestId: z.string().describe("The ID of the user request to load")
      }).shape
    },
    async (params: any) => {
      try {
        const { requestId } = params;
        
        if (!requestId) {
          return {
            content: [{ 
              type: "text", 
              text: "Error: 'requestId' parameter is required" 
            }]
          };
        }
        
        const response = await apiClient.get(`/requests/${requestId}`);
        return {
          content: [{ 
            type: "text", 
            text: `User request: ${JSON.stringify(response.data, null, 2)}` 
          }]
        };
      } catch (error) {
        return {
          content: [{ 
            type: "text", 
            text: `Failed to load user request: ${formatError(error)}` 
          }]
        };
      }
    }
  );
} 