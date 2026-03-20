import { NextRequest, NextResponse } from 'next/server';
import { analyzeAssessment, PropertyInfo } from '@/lib/appeal-generator';

export async function POST(req: NextRequest) {
  try {
    const body: PropertyInfo = await req.json();

    if (!body.ownerName || !body.propertyAddress || !body.state || !body.assessedValue || !body.estimatedMarketValue) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const analysis = analyzeAssessment(body);
    if (!analysis) {
      return NextResponse.json({ error: 'Invalid state' }, { status: 400 });
    }

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
