import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { apiClient } from "../utils/api-client.js";
import { formatError } from "../utils/error-handling.js";

/**
 * Register answer generation tool with the MCP server
 */
export function registerGenerateAnswerTool(server: McpServer): void {
  server.registerTool("generate_answer",
    {
      title: "Generate Answer",
      description: "Generate an AI-powered answer based on query and matching documents. Requires 'query' (string), 'userRequestId' (string), and 'documentMatches' (array). Optional: include_summary_in_response_generation (boolean, default true).",
      inputSchema: z.object({
        query: z.string().describe("The query to generate an answer for"),
        userRequestId: z.string().describe("Unique identifier for the user request"),
        documentMatches: z.array(z.any()).describe("Array of matching documents from vector search"),
        include_summary_in_response_generation: z.boolean().optional().describe("Whether to include summaries in response generation (default true)")
      }).shape
    },
    async (params: any) => {
      try {
        const { query, include_summary_in_response_generation = true, userRequestId, documentMatches } = params;
        
        if (!query || !userRequestId || !documentMatches) {
          return {
            content: [{ 
              type: "text", 
              text: "Error: 'query', 'userRequestId', and 'documentMatches' parameters are required" 
            }]
          };
        }
        
        const response = await apiClient.post("/generate-answer", {
          query,
          include_summary_in_response_generation,
          userRequestId,
          documentMatches
        }, {
          responseType: 'stream'
        });
        
        // Handle streaming response
        let answer = "";
        response.data.on('data', (chunk: Buffer) => {
          answer += chunk.toString();
        });
        
        return new Promise((resolve) => {
          response.data.on('end', () => {
            resolve({
              content: [{ 
                type: "text", 
                text: `Generated answer: ${answer}` 
              }]
            });
          });
        });
      } catch (error) {
        return {
          content: [{ 
            type: "text", 
            text: `Failed to generate answer: ${formatError(error)}` 
          }]
        };
      }
    }
  );
} 