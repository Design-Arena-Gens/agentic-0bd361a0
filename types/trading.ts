export interface TradingConfig {
  geminiApiKey: string
  mt5Login: string
  mt5Password: string
  mt5Server: string
  mt5BridgeUrl: string
  maxRiskPerTrade: number
  maxDailyLoss: number
  tradingPairs: string[]
  isActive: boolean
}

export interface TradingStats {
  totalTrades: number
  winRate: number
  totalProfit: number
  dailyProfit: number
  activeTrades: number
  balance: number
}

export interface Trade {
  id: string
  symbol: string
  type: 'BUY' | 'SELL'
  entryPrice: number
  currentPrice: number
  volume: number
  profit: number
  openTime: Date
  stopLoss: number
  takeProfit: number
  aiReasoning: string
}

export interface MarketAnalysis {
  symbol: string
  trend: 'BULLISH' | 'BEARISH' | 'NEUTRAL'
  confidence: number
  recommendation: 'BUY' | 'SELL' | 'HOLD'
  entryPrice: number
  stopLoss: number
  takeProfit: number
  riskRewardRatio: number
  reasoning: string
}

export interface LogEntry {
  timestamp: Date
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR'
  message: string
}
