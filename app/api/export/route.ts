import { NextRequest, NextResponse } from 'next/server';
import { Document, Packer, Paragraph, TextRun } from 'docx';

export async function POST(request: NextRequest) {
  const { content } = await request.json();

  const paragraphs = content.split('\n').map(
    (line: string) =>
      new Paragraph({
        children: [
          new TextRun({
            text: line,
            font: 'Calibri',
            size: 22
          })
        ]
      })
  );

  const doc = new Document({
    sections: [{ children: paragraphs }]
  });

  const buffer = await Packer.toBuffer(doc);

  return new NextResponse(buffer, {
    headers: {
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': 'attachment; filename=Assignment.docx'
    }
  });
}
