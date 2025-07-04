import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { apiClient } from "../utils/api-client.js";
import { formatAxiosError } from "../utils/error-handling.js";

/**
 * Register vector search tool with the MCP server
 */
export function registerVectorSearchTool(server: McpServer): void {
  server.registerTool("vector_search",
    {
      title: "Vector Search",
      description: "Perform semantic search on documents using OpenAI embeddings. Requires 'query' (string). Optional: match_threshold (0-1, default 0.7), num_probes_chunks (default 8), num_probes_summaries (default 8), chunk_limit (default 10), summary_limit (default 5), document_limit (default 3).",
      inputSchema: {
        query: z.string().describe("The search query"),
        match_threshold: z.number().min(0).max(1).optional().describe("Match threshold (0-1, default 0.7)"),
        num_probes_chunks: z.number().optional().describe("Number of chunk probes (default 8)"),
        num_probes_summaries: z.number().max(9).optional().describe("Number of summary probes (default 8, max 9)"),
        chunk_limit: z.number().optional().describe("Maximum chunks to return (default 10)"),
        summary_limit: z.number().optional().describe("Maximum summaries to return (default 5)"),
        document_limit: z.number().optional().describe("Maximum documents to return (default 3)")
      }
    },
    async (params: any) => {
      try {
        const { 
          query, 
          match_threshold = 0.7, 
          num_probes_chunks = 8, 
          num_probes_summaries = 8, 
          chunk_limit = 10, 
          summary_limit = 5, 
          document_limit = 3 
        } = params;
        
        if (!query) {
          return {
            content: [{ 
              type: "text", 
              text: "Error: 'query' parameter is required" 
            }]
          };
        }
        
        const requestBody = {
          query,
          match_threshold,
          num_probes_chunks,
          num_probes_summaries,
          chunk_limit,
          summary_limit,
          document_limit
        };
        
        const response = await apiClient.post("/vector-search", requestBody);
        
        return {
          content: [{ 
            type: "text", 
            text: `Vector search results: ${JSON.stringify(response.data, null, 2)}` 
          }]
        };
      } catch (error) {
        if (error && typeof error === 'object' && 'response' in error) {
          return {
            content: [{ 
              type: "text", 
              text: `Vector search failed: ${formatAxiosError(error as any)}` 
            }]
          };
        }
        return {
          content: [{ 
            type: "text", 
            text: `Vector search failed: ${error instanceof Error ? error.message : 'Unknown error'}` 
          }]
        };
      }
    }
  );
} 