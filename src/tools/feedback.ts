import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { apiClient } from "../utils/api-client.js";
import { formatError } from "../utils/error-handling.js";
import { z } from "zod";

/**
 * Register feedback tools with the MCP server
 */
export function registerFeedbackTools(server: McpServer): void {
  // Get feedbacks tool
  server.registerTool("get_feedbacks",
    {
      title: "Get Feedbacks",
      description: "Retrieve feedback records, optionally filtered by ID. Pass 'id' parameter to filter by specific feedback ID.",
      inputSchema: z.object({
        id: z.string().optional().describe("Optional feedback ID to filter by")
      }).shape
    },
    async (params: any) => {
      try {
        const { id } = params;
        const url = id ? `/feedbacks?id=${id}` : "/feedbacks";
        const response = await apiClient.get(url);
        return {
          content: [{ 
            type: "text", 
            text: `Feedbacks: ${JSON.stringify(response.data, null, 2)}` 
          }]
        };
      } catch (error) {
        return {
          content: [{ 
            type: "text", 
            text: `Failed to get feedbacks: ${formatError(error)}` 
          }]
        };
      }
    }
  );

  // Submit feedback tool
  server.registerTool("submit_feedback",
    {
      title: "Submit Feedback",
      description: "Create or update user feedback for a specific request and session. Requires feedback_id (number), user_request_id (string), and session_id (string).",
      inputSchema: z.object({
        feedback_id: z.number().describe("The feedback identifier"),
        user_request_id: z.string().describe("ID of the user request"),
        session_id: z.string().describe("ID of the user session")
      }).shape
    },
    async (params: any) => {
      try {
        const { feedback_id, user_request_id, session_id } = params;
        
        if (!feedback_id || !user_request_id || !session_id) {
          return {
            content: [{ 
              type: "text", 
              text: "Error: feedback_id, user_request_id, and session_id are required parameters" 
            }]
          };
        }
        
        const response = await apiClient.post("/feedbacks", {
          feedback_id,
          user_request_id,
          session_id
        });
        return {
          content: [{ 
            type: "text", 
            text: `Feedback submitted successfully: ${JSON.stringify(response.data, null, 2)}` 
          }]
        };
      } catch (error) {
        return {
          content: [{ 
            type: "text", 
            text: `Failed to submit feedback: ${formatError(error)}` 
          }]
        };
      }
    }
  );
} 