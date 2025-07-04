import { z } from "zod";

// Tool parameter schemas
export const VectorSearchSchema = z.object({
  query: z.string().describe("The search query"),
  match_threshold: z.number().min(0).max(1).optional().describe("Match threshold (0-1, default 0.7)"),
  num_probes_chunks: z.number().optional().describe("Number of chunk probes (default 8)"),
  num_probes_summaries: z.number().max(9).optional().describe("Number of summary probes (default 8, max 9)"),
  chunk_limit: z.number().optional().describe("Maximum chunks to return (default 10)"),
  summary_limit: z.number().optional().describe("Maximum summaries to return (default 5)"),
  document_limit: z.number().optional().describe("Maximum documents to return (default 3)")
});

export const GenerateAnswerSchema = z.object({
  query: z.string().describe("The query to generate an answer for"),
  userRequestId: z.string().describe("Unique identifier for the user request"),
  documentMatches: z.array(z.any()).describe("Array of matching documents from vector search"),
  include_summary_in_response_generation: z.boolean().optional().describe("Whether to include summaries in response generation (default true)")
});

export const LoadUserRequestSchema = z.object({
  requestId: z.string().describe("The ID of the user request to load")
});

export const GetFeedbacksSchema = z.object({
  id: z.string().optional().describe("Optional feedback ID to filter by")
});

export const SubmitFeedbackSchema = z.object({
  feedback_id: z.number().describe("Feedback ID"),
  user_request_id: z.string().describe("User request ID"),
  session_id: z.string().describe("Session ID")
});

// Type exports
export type VectorSearchParams = z.infer<typeof VectorSearchSchema>;
export type GenerateAnswerParams = z.infer<typeof GenerateAnswerSchema>;
export type LoadUserRequestParams = z.infer<typeof LoadUserRequestSchema>;
export type GetFeedbacksParams = z.infer<typeof GetFeedbacksSchema>;
export type SubmitFeedbackParams = z.infer<typeof SubmitFeedbackSchema>; 