import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Cortex API is running',
    version: '1.0.0',
    endpoints: {
      snippets: '/api/snippets',
      search: '/api/search',
      connections: '/api/connections',
      embeddings: '/api/embeddings',
    },
  });
}
