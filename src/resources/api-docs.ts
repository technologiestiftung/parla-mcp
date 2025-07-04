import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";

/**
 * Register API documentation resource with the MCP server
 */
export function registerApiDocsResource(server: McpServer): void {
  server.registerResource(
    "api_docs",
    new ResourceTemplate("parla://docs", { list: undefined }),
    { 
      title: "Parla API Documentation",      
      description: "Complete API documentation and usage examples"
    },
    async (uri) => ({
      contents: [{
        uri: uri.href,
        text: `# Parla API Documentation

This MCP server provides tools to interact with the Parla API, which offers document search and AI-powered question answering capabilities.

## Available Tools:

1. **health_check** - Check API health status
2. **get_document_count** - Get total processed documents
3. **get_feedbacks** - Retrieve feedback records (optional 'id' parameter)
4. **submit_feedback** - Submit user feedback (requires feedback_id, user_request_id, session_id)
5. **vector_search** - Perform semantic document search (requires 'query', optional parameters for tuning)
6. **generate_answer** - Generate AI-powered answers (requires query, userRequestId, documentMatches)
7. **load_user_request** - Load complete user requests (requires requestId)
8. **api_docs** - Complete API documentation and usage examples

## Typical Usage Flow:

1. Use \`vector_search\` to find relevant documents
2. Use \`generate_answer\` with the search results to get an AI response
3. Retrieve previous requests using \`load_user_request\`

## Configuration:

This MCP server connects to the production Parla API at https://api.parla.berlin`
      }]
    })
  );
} 