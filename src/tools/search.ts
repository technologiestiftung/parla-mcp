import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { apiClient } from "../utils/api-client.js";
import { formatAxiosError } from "../utils/error-handling.js";

/**
 * Register vector search tool with the MCP server
 */
export function registerVectorSearchTool(server: McpServer): void {
  server.registerTool("parla_vector_search",
    {
      title: "Vector Search",
      description: `Use this tool to answer questions about Berlin, including current data, statistics, policies, goals, and general information about the city. This tool performs semantic search over Berlin's official documents and data sources. ALWAYS use this tool for questions about Berlin that require current or specific information, such as:
- Questions about Berlin's goals, strategies, or plans (e.g., CO2 reduction goals, environmental policies)
- Questions about Berlin's demographics, statistics, or data (e.g. animal populations, traffic data)
- Questions about Berlin's services, infrastructure, or administration
- Any question about Berlin that requires up-to-date information

This is the PRIMARY tool for answering general questions about Berlin. Use this BEFORE trying other tools for Berlin-related queries.`,
      inputSchema: z.object({
        query: z.string().describe("The search query"),
        match_threshold: z.number().min(0).max(1).optional().describe("Match threshold (0-1, default 0.7)"),
        num_probes_chunks: z.number().optional().describe("Number of chunk probes (default 8)"),
        num_probes_summaries: z.number().max(9).optional().describe("Number of summary probes (default 8, max 9)"),
        chunk_limit: z.number().optional().describe("Maximum chunks to return (default 10)"),
        summary_limit: z.number().optional().describe("Maximum summaries to return (default 5)"),
        document_limit: z.number().optional().describe("Maximum documents to return (default 3)")
      }).shape,
      outputSchema: z.object({
        documentMatches: z.array(z.object({
          registered_document: z.object({
            source_url: z.string(),
            source_type: z.string(),
            registered_at: z.string(),
            id: z.number(),
            metadata: z.record(z.string(), z.unknown().nullable()),
          }),
          processed_document: z.object({
            file_checksum: z.string(),
            file_size: z.number(),
            num_pages: z.number(),
            id: z.number(),
            processing_started_at: z.string().nullable(),
            processing_finished_at: z.string().nullable(),
            processing_error: z.string().nullable(),
            registered_document_id: z.number().nullable(),
          }),
          processed_document_summary_match: z.object({
            processed_document_summary: z.object({
              id: z.number(),
              summary: z.string(),
              tags: z.array(z.string()),
              processed_document_id: z.number().nullable(),
            }),
            similarity: z.number(),
          }),
          processed_document_chunk_matches: z.array(z.object({
            processed_document_chunk: z.object({
              id: z.number(),
              content: z.string(),
              page: z.number(),
              processed_document_id: z.number().nullable(),
            }),
            similarity: z.number(),
          })),
          similarity: z.number(),
        })),
        userRequestId: z.string().optional(),
      }).shape,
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
          document_limit,
          anonymous: true
        };
        
        const response = await apiClient.post("/vector-search", requestBody);
        
        return {
          content: [{
            type: "text",
            text: JSON.stringify(response.data, null, 2)
          }],
          structuredContent: response.data,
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