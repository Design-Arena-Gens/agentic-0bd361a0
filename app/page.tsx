'use client'

import { useState, useEffect } from 'react'
import TradingDashboard from '@/components/TradingDashboard'
import ConfigPanel from '@/components/ConfigPanel'
import { TradingConfig, TradingStats } from '@/types/trading'

export default function Home() {
  const [config, setConfig] = useState<TradingConfig>({
    geminiApiKey: '',
    mt5Login: '',
    mt5Password: '',
    mt5Server: '',
    mt5BridgeUrl: 'http://localhost:8000',
    maxRiskPerTrade: 2,
    maxDailyLoss: 5,
    tradingPairs: ['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD'],
    isActive: false,
  })

  const [stats, setStats] = useState<TradingStats>({
    totalTrades: 0,
    winRate: 0,
    totalProfit: 0,
    dailyProfit: 0,
    activeTrades: 0,
    balance: 0,
  })

  useEffect(() => {
    const savedConfig = localStorage.getItem('tradingConfig')
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig))
    }
  }, [])

  const handleConfigSave = (newConfig: TradingConfig) => {
    setConfig(newConfig)
    localStorage.setItem('tradingConfig', JSON.stringify(newConfig))
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            AI Forex Trading Bot
          </h1>
          <p className="text-slate-300">Powered by Gemini AI & MetaTrader 5</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TradingDashboard config={config} stats={stats} setStats={setStats} />
          </div>
          <div>
            <ConfigPanel config={config} onSave={handleConfigSave} />
          </div>
        </div>
      </div>
    </main>
  )
}
