import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(request: NextRequest) {
  const { question, instructions, wordCount } = await request.json();

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
Write a complete assignment in simple student-style English.

Requirements:\n- Natural, human-sounding writing\n- Clear headings and subheadings\n- Main headings 16 pt Calibri Bold\n- Subheadings 14 pt Calibri Bold\n- Body text 11 pt Calibri\n- Include APA 7 in-text citations when relevant\n- Include a final References section in APA 7 style\n- Approximately ${wordCount} words

Assignment Questions:
${question}

Instructions:
${instructions}
`;

  const response = await client.responses.create({
    model: 'gpt-5-mini',
    input: prompt,
  });

  return NextResponse.json({
    output: response.output_text,
  });
}
