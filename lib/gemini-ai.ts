import { GoogleGenerativeAI } from '@google/generative-ai'
import { MarketAnalysis } from '@/types/trading'

export class GeminiTrader {
  private genAI: GoogleGenerativeAI
  private model: any

  constructor(apiKey: string) {
    this.genAI = new GoogleGenerativeAI(apiKey)
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' })
  }

  async analyzeMarket(
    symbol: string,
    historicalData: any[],
    indicators: any
  ): Promise<MarketAnalysis> {
    const prompt = `
You are an expert Forex trading AI. Analyze the following market data and provide a trading recommendation.

Symbol: ${symbol}
Current Price: ${indicators.currentPrice}
Moving Averages: MA20=${indicators.ma20}, MA50=${indicators.ma50}, MA200=${indicators.ma200}
RSI: ${indicators.rsi}
MACD: ${indicators.macd}
Bollinger Bands: Upper=${indicators.bbUpper}, Lower=${indicators.bbLower}
Volume: ${indicators.volume}

Recent Price Action (last 10 candles):
${historicalData.slice(-10).map((c: any) => `Open: ${c.open}, High: ${c.high}, Low: ${c.low}, Close: ${c.close}`).join('\n')}

Based on this data, provide:
1. Market trend (BULLISH/BEARISH/NEUTRAL)
2. Confidence level (0-100)
3. Trading recommendation (BUY/SELL/HOLD)
4. Entry price
5. Stop loss level
6. Take profit level
7. Risk-reward ratio
8. Detailed reasoning

Format your response as JSON with these exact keys: trend, confidence, recommendation, entryPrice, stopLoss, takeProfit, riskRewardRatio, reasoning
`

    try {
      const result = await this.model.generateContent(prompt)
      const response = await result.response
      const text = response.text()

      // Parse JSON response
      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const analysis = JSON.parse(jsonMatch[0])
        return {
          symbol,
          trend: analysis.trend,
          confidence: analysis.confidence,
          recommendation: analysis.recommendation,
          entryPrice: analysis.entryPrice,
          stopLoss: analysis.stopLoss,
          takeProfit: analysis.takeProfit,
          riskRewardRatio: analysis.riskRewardRatio,
          reasoning: analysis.reasoning,
        }
      }
    } catch (error) {
      console.error('Gemini AI analysis error:', error)
    }

    // Fallback analysis
    return {
      symbol,
      trend: 'NEUTRAL',
      confidence: 0,
      recommendation: 'HOLD',
      entryPrice: indicators.currentPrice,
      stopLoss: indicators.currentPrice * 0.98,
      takeProfit: indicators.currentPrice * 1.02,
      riskRewardRatio: 1.0,
      reasoning: 'Unable to generate AI analysis',
    }
  }

  async optimizePosition(
    currentTrades: any[],
    marketConditions: any
  ): Promise<{ action: string; reasoning: string }> {
    const prompt = `
Analyze current open positions and market conditions to optimize the portfolio.

Current Trades:
${JSON.stringify(currentTrades, null, 2)}

Market Conditions:
${JSON.stringify(marketConditions, null, 2)}

Should we:
1. Close any positions?
2. Adjust stop losses?
3. Take partial profits?
4. Let positions run?

Respond with JSON: { action: "description", reasoning: "explanation" }
`

    try {
      const result = await this.model.generateContent(prompt)
      const response = await result.response
      const text = response.text()

      const jsonMatch = text.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (error) {
      console.error('Position optimization error:', error)
    }

    return {
      action: 'hold',
      reasoning: 'Maintaining current positions',
    }
  }
}
