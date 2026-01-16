import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { apiClient } from "../utils/api-client.js";
import { formatError } from "../utils/error-handling.js";

/**
 * Register document count tool with the MCP server
 */
export function registerDocumentCountTool(server: McpServer): void {
  server.registerTool("get_document_count",
    {
      title: "Get Document Count",
      description: "Get the total number of processed documents in the database",
      inputSchema: z.object({}).shape
    },
    async () => {
      try {
        const response = await apiClient.get("/processed_documents/count");
        return {
          content: [{ 
            type: "text", 
            text: `Total processed documents: ${response.data.processed_documents_count}` 
          }]
        };
      } catch (error) {
        return {
          content: [{ 
            type: "text", 
            text: `Failed to get document count: ${formatError(error)}` 
          }]
        };
      }
    }
  );
} 