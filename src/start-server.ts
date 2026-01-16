import { serve } from '@hono/node-server';
import app from './index.js';

const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;

console.log(`Starting Hono MCP server on port ${port}...`);

serve({
  fetch: app.fetch,
  port,
}, (info) => {
  console.log(`MCP server is running at http://localhost:${info.port}/mcp`);
});
