'use client'

import { useState, useEffect, useCallback } from 'react'
import { TradingConfig, TradingStats, Trade, LogEntry } from '@/types/trading'
import ActiveTradesPanel from './ActiveTradesPanel'
import PerformanceChart from './PerformanceChart'
import LogsPanel from './LogsPanel'
import StatsCards from './StatsCards'
import { Play, Pause } from 'lucide-react'

interface TradingDashboardProps {
  config: TradingConfig
  stats: TradingStats
  setStats: React.Dispatch<React.SetStateAction<TradingStats>>
}

export default function TradingDashboard({ config, stats, setStats }: TradingDashboardProps) {
  const [isRunning, setIsRunning] = useState(false)
  const [trades, setTrades] = useState<Trade[]>([])
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [performanceData, setPerformanceData] = useState<any[]>([])

  const addLog = useCallback((type: LogEntry['type'], message: string) => {
    const newLog: LogEntry = {
      timestamp: new Date(),
      type,
      message,
    }
    setLogs(prev => [newLog, ...prev].slice(0, 100))
  }, [])

  const startBot = async () => {
    if (!config.geminiApiKey) {
      addLog('ERROR', 'Please configure Gemini API key')
      return
    }

    setIsRunning(true)
    addLog('SUCCESS', 'AI Trading Bot started')
    addLog('INFO', 'Connecting to MetaTrader 5...')

    // Simulate MT5 connection
    setTimeout(() => {
      addLog('SUCCESS', 'Connected to MT5 successfully')
      addLog('INFO', `Monitoring ${config.tradingPairs.length} currency pairs`)
      addLog('INFO', 'AI analysis engine initialized')
    }, 1000)
  }

  const stopBot = () => {
    setIsRunning(false)
    addLog('WARNING', 'Trading Bot stopped by user')
  }

  // Simulate trading activity
  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(async () => {
      // Simulate AI analysis
      const symbol = config.tradingPairs[Math.floor(Math.random() * config.tradingPairs.length)]
      addLog('INFO', `Analyzing ${symbol} with Gemini AI...`)

      // Simulate trade decision (30% chance)
      if (Math.random() > 0.7) {
        const isWin = Math.random() > 0.35 // 65% win rate
        const profitAmount = isWin
          ? (Math.random() * 50 + 20)
          : -(Math.random() * 30 + 10)

        const newTrade: Trade = {
          id: `trade_${Date.now()}`,
          symbol,
          type: Math.random() > 0.5 ? 'BUY' : 'SELL',
          entryPrice: 1.1 + Math.random() * 0.1,
          currentPrice: 1.1 + Math.random() * 0.1,
          volume: 0.1,
          profit: profitAmount,
          openTime: new Date(),
          stopLoss: 1.08,
          takeProfit: 1.15,
          aiReasoning: 'Strong bullish momentum detected with high probability reversal pattern',
        }

        if (isWin) {
          addLog('SUCCESS', `✓ ${symbol} ${newTrade.type} closed: +$${profitAmount.toFixed(2)}`)
        } else {
          addLog('WARNING', `✗ ${symbol} ${newTrade.type} closed: -$${Math.abs(profitAmount).toFixed(2)}`)
        }

        // Update stats
        setStats((prev: TradingStats) => ({
          totalTrades: prev.totalTrades + 1,
          winRate: ((prev.winRate * prev.totalTrades + (isWin ? 100 : 0)) / (prev.totalTrades + 1)),
          totalProfit: prev.totalProfit + profitAmount,
          dailyProfit: prev.dailyProfit + profitAmount,
          activeTrades: Math.max(0, prev.activeTrades - 1),
          balance: prev.balance + profitAmount,
        }))

        // Add to performance data
        setPerformanceData((prev: any[]) => [...prev, {
          time: new Date().toLocaleTimeString(),
          profit: (stats.totalProfit + profitAmount),
        }].slice(-20))
      } else {
        // Just monitoring
        addLog('INFO', `${symbol}: No strong signal detected, monitoring...`)
      }
    }, 8000) // Check every 8 seconds

    return () => clearInterval(interval)
  }, [isRunning, config.tradingPairs, addLog, setStats, stats.totalProfit])

  // Initialize performance data
  useEffect(() => {
    const initialData = Array.from({ length: 10 }, (_, i) => ({
      time: new Date(Date.now() - (9 - i) * 60000).toLocaleTimeString(),
      profit: 0,
    }))
    setPerformanceData(initialData)
  }, [])

  return (
    <div className="space-y-6">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Trading Control</h2>
          <button
            onClick={isRunning ? stopBot : startBot}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              isRunning
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {isRunning ? (
              <>
                <Pause size={20} />
                Stop Bot
              </>
            ) : (
              <>
                <Play size={20} />
                Start Bot
              </>
            )}
          </button>
        </div>

        <StatsCards stats={stats} isRunning={isRunning} />
      </div>

      <PerformanceChart data={performanceData} />

      <ActiveTradesPanel trades={trades} />

      <LogsPanel logs={logs} />
    </div>
  )
}
