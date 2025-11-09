import { NextRequest, NextResponse } from 'next/server'
import { GeminiTrader } from '@/lib/gemini-ai'

export async function POST(request: NextRequest) {
  try {
    const { apiKey, symbol, historicalData, indicators } = await request.json()

    if (!apiKey) {
      return NextResponse.json({ error: 'API key required' }, { status: 400 })
    }

    const trader = new GeminiTrader(apiKey)
    const analysis = await trader.analyzeMarket(symbol, historicalData, indicators)

    return NextResponse.json(analysis)
  } catch (error) {
    console.error('Analysis API error:', error)
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 })
  }
}
