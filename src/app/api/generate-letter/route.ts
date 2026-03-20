import { NextRequest, NextResponse } from 'next/server';
import { analyzeAssessment, generateAppealLetter, PropertyInfo } from '@/lib/appeal-generator';

export async function POST(req: NextRequest) {
  try {
    const body: PropertyInfo = await req.json();

    const analysis = analyzeAssessment(body);
    if (!analysis) {
      return NextResponse.json({ error: 'Invalid state' }, { status: 400 });
    }

    const letter = generateAppealLetter(body, analysis);

    return NextResponse.json({ letter, analysis });
  } catch (error) {
    console.error('Letter generation error:', error);
    return NextResponse.json({ error: 'Letter generation failed' }, { status: 500 });
  }
}
