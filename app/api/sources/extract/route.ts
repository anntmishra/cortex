import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

interface SourceExtractionRequest {
  url: string;
  content?: string;
  snippet?: string;
}

interface ExtractedMetadata {
  title: string;
  author?: string;
  publishedDate?: string;
  paragraphNumber?: number;
  selectedText?: string;
  contextBefore?: string;
  contextAfter?: string;
  summary?: string;
  keyTopics?: string[];
}

export async function POST(request: NextRequest) {
  try {
    const body: SourceExtractionRequest = await request.json();
    const { url, content, snippet } = body;

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Check if API key is configured
    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      console.error('Gemini API key not configured');
      // Fallback to basic extraction
      return NextResponse.json({
        success: true,
        data: {
          title: extractTitleFromUrl(url),
          selectedText: snippet || undefined,
        },
      });
    }

    // Initialize Gemini model
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    let extractedData: ExtractedMetadata = {
      title: '',
    };

    // If content is provided, use AI to extract metadata
    if (content) {
      const prompt = `Analyze the following web content and extract structured metadata. Return ONLY a valid JSON object with these fields:
- title: The article/page title
- author: Author name (if available)
- publishedDate: Publication date in ISO format (if available)
- summary: A brief 2-3 sentence summary
- keyTopics: An array of 3-5 main topics/keywords

Content:
${content.substring(0, 5000)}

Return ONLY the JSON object, no additional text.`;

      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      
      // Extract JSON from response (handle markdown code blocks)
      let jsonText = text.trim();
      if (jsonText.startsWith('```json')) {
        jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/```\n?/g, '');
      }
      
      try {
        const parsed = JSON.parse(jsonText);
        extractedData = {
          ...extractedData,
          ...parsed,
        };
      } catch (parseError) {
        console.error('Error parsing AI response:', parseError);
        // Fallback: extract title from URL
        extractedData.title = extractTitleFromUrl(url);
      }
    } else {
      // No content provided, extract basic info from URL
      extractedData.title = extractTitleFromUrl(url);
    }

    // If snippet is provided, analyze its context
    if (snippet && content) {
      const snippetPrompt = `Analyze this text snippet from a larger document and provide context:

Full content (first 3000 chars):
${content.substring(0, 3000)}

Snippet:
"${snippet}"

Return ONLY a valid JSON object with:
- paragraphNumber: The paragraph number where this snippet appears (estimate)
- contextBefore: 1-2 sentences that come before this snippet
- contextAfter: 1-2 sentences that come after this snippet
- relevance: Why this snippet matters (1 sentence)

Return ONLY the JSON object, no additional text.`;

      const snippetResult = await model.generateContent(snippetPrompt);
      const snippetResponse = snippetResult.response;
      const snippetText = snippetResponse.text();
      
      let snippetJsonText = snippetText.trim();
      if (snippetJsonText.startsWith('```json')) {
        snippetJsonText = snippetJsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      } else if (snippetJsonText.startsWith('```')) {
        snippetJsonText = snippetJsonText.replace(/```\n?/g, '');
      }
      
      try {
        const snippetParsed = JSON.parse(snippetJsonText);
        extractedData = {
          ...extractedData,
          selectedText: snippet,
          paragraphNumber: snippetParsed.paragraphNumber,
          contextBefore: snippetParsed.contextBefore,
          contextAfter: snippetParsed.contextAfter,
        };
      } catch (parseError) {
        console.error('Error parsing snippet analysis:', parseError);
        // Fallback: just save the snippet without context
        extractedData.selectedText = snippet;
      }
    }

    return NextResponse.json({
      success: true,
      data: extractedData,
    });
  } catch (error: any) {
    console.error('Error extracting source metadata:', error);
    
    if (error.message?.includes('quota') || error.message?.includes('429')) {
      return NextResponse.json(
        { 
          error: 'API quota exceeded',
          details: 'The Gemini API free tier quota has been exceeded. Using fallback extraction.'
        },
        { status: 429 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to extract metadata', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * Extract a basic title from URL
 */
function extractTitleFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/').filter(p => p);
    const lastPart = pathParts[pathParts.length - 1];
    
    if (lastPart) {
      // Remove file extension and convert to readable format
      const title = lastPart
        .replace(/\.\w+$/, '')
        .replace(/[-_]/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      return title;
    }
    
    // Fallback to hostname
    return urlObj.hostname.replace(/^www\./, '');
  } catch (e) {
    return 'Untitled Source';
  }
}
