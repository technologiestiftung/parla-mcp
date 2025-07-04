![](https://img.shields.io/badge/Built%20with%20%E2%9D%A4%EF%B8%8F-at%20Technologiestiftung%20Berlin-blue)

<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->

[![All Contributors](https://img.shields.io/badge/all_contributors-0-orange.svg?style=flat-square)](#contributors-)

<!-- ALL-CONTRIBUTORS-BADGE:END -->

# Parla MCP Server

An MCP (Model Context Protocol) server that provides tools for LLMs to interact with the Parla API, enabling semantic search and AI-powered question answering for Berlin's parliamentary documents.

## Features

The MCP server provides the following tools:

1. **health_check** - Check if the Parla API is running and healthy
2. **get_document_count** - Get the total number of processed documents in the database
3. **get_feedbacks** - Retrieve feedback records, optionally filtered by ID
4. **submit_feedback** - Create or update user feedback for a specific request and session
5. **vector_search** - Perform semantic search on documents using OpenAI embeddings
6. **generate_answer** - Generate AI-powered answers based on query and matching documents
7. **load_user_request** - Load complete user requests including query, answer, and feedback

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- MCP Host

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

## Configuration

### Adding to Claude Desktop

1. **Locate your Claude Desktop configuration file:**
 [Check the official documentation here.](https://modelcontextprotocol.io/quickstart/user)

2. **Add the MCP server configuration:**
   ```json
   {
     "mcpServers": {
       "parla-mcp": {
         "command": "node",
         "args": ["/path/to/parla-mcp/dist/index.js"],
         "env": {}
       }
     }
   }
   ```

3. **Restart Claude Desktop completely** (quit and reopen the application).

### Environment Variables

The server connects to the production Parla API at `https://api.parla.berlin`. No additional environment variables are required.

## Tool Reference

### health_check

Checks if the Parla API is running and healthy.

**Parameters:**
- None

**Returns:**
- API health status information

### get_document_count

Gets the total number of processed documents in the database.

**Parameters:**
- None

**Returns:**
- Total count of processed documents

### get_feedbacks

Retrieves feedback records, optionally filtered by ID.

**Parameters:**
- **Optional**: `id` (string) - Specific feedback ID to filter by

**Returns:**
- Array of feedback records or filtered feedback

### submit_feedback

Creates or updates user feedback for a specific request and session.

**Parameters:**
- **Required**: 
  - `feedback_id` (number) - The feedback identifier
  - `user_request_id` (string) - ID of the user request
  - `session_id` (string) - ID of the user session

**Returns:**
- Confirmation of feedback submission

### vector_search

Performs semantic search on parliamentary documents using OpenAI embeddings.

**Parameters:**
- **Required**: `query` (string) - The search query
- **Optional**: 
  - `match_threshold` (number, 0-1, default: 0.7) - Minimum similarity score
  - `num_probes_chunks` (number, default: 8) - Number of probes for chunk search
  - `num_probes_summaries` (number, default: 8, max: 9) - Number of probes for summary search
  - `chunk_limit` (number, default: 10) - Maximum chunks per document
  - `summary_limit` (number, default: 5) - Maximum summaries per document
  - `document_limit` (number, default: 3) - Maximum documents to return

**Returns:**
- Search results with document matches and metadata

### generate_answer

Generates AI-powered answers based on search results and query.

**Parameters:**
- **Required**: 
  - `query` (string) - The original question
  - `userRequestId` (string) - ID from vector search response
  - `documentMatches` (array) - Document matches from vector search
- **Optional**: `include_summary_in_response_generation` (boolean, default: true) - Whether to include summaries in response generation

**Returns:**
- Generated answer based on the query and document matches

### load_user_request

Retrieves complete user request history including query, answer, and feedback.

**Parameters:**
- **Required**: `requestId` (string) - User request ID to retrieve

**Returns:**
- Complete user request data with query, answer, and feedback information

## Contributors

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tr>
  </tr>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!

## License

ISC

## Content Licensing

Texts and content available as [CC BY](https://creativecommons.org/licenses/by/3.0/de/).

## Credits

<table>
  <tr>
    <td>
      Made by <a href="https://citylab-berlin.org/de/start/">
        <br />
        <br />
        <img width="200" src="https://logos.citylab-berlin.org/logo-citylab-color.svg" alt="Link to the CityLAB Berlin website" />
      </a>
    </td>
    <td>
      A project by <a href="https://www.technologiestiftung-berlin.de/">
        <br />
        <br />
        <img width="150" src="https://logos.citylab-berlin.org/logo-technologiestiftung-berlin-de.svg" alt="Link to the Technologiestiftung Berlin website" />
      </a>
    </td>
    <td>
      Supported by <a href="https://www.berlin.de/rbmskzl/">
        <br />
        <br />
        <img width="80" src="https://logos.citylab-berlin.org/logo-berlin-senatskanzelei-de.svg" alt="Link to the Senate Chancellery of Berlin"/>
      </a>
    </td>
  </tr>
</table>