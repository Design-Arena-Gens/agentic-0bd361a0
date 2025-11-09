'use client'

import { useState } from 'react'
import { TradingConfig } from '@/types/trading'
import { Settings, Save } from 'lucide-react'

interface ConfigPanelProps {
  config: TradingConfig
  onSave: (config: TradingConfig) => void
}

export default function ConfigPanel({ config, onSave }: ConfigPanelProps) {
  const [localConfig, setLocalConfig] = useState<TradingConfig>(config)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    onSave(localConfig)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 sticky top-4">
      <div className="flex items-center gap-2 mb-6">
        <Settings size={24} />
        <h2 className="text-2xl font-bold">Configuration</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Gemini API Key</label>
          <input
            type="password"
            value={localConfig.geminiApiKey}
            onChange={(e) => setLocalConfig({ ...localConfig, geminiApiKey: e.target.value })}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
            placeholder="AIza..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">MT5 Login</label>
          <input
            type="text"
            value={localConfig.mt5Login}
            onChange={(e) => setLocalConfig({ ...localConfig, mt5Login: e.target.value })}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
            placeholder="12345678"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">MT5 Password</label>
          <input
            type="password"
            value={localConfig.mt5Password}
            onChange={(e) => setLocalConfig({ ...localConfig, mt5Password: e.target.value })}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
            placeholder="********"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">MT5 Server</label>
          <input
            type="text"
            value={localConfig.mt5Server}
            onChange={(e) => setLocalConfig({ ...localConfig, mt5Server: e.target.value })}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
            placeholder="Broker-Server"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Max Risk Per Trade (%)</label>
          <input
            type="number"
            value={localConfig.maxRiskPerTrade}
            onChange={(e) => setLocalConfig({ ...localConfig, maxRiskPerTrade: parseFloat(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
            min="0.1"
            max="10"
            step="0.1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Max Daily Loss (%)</label>
          <input
            type="number"
            value={localConfig.maxDailyLoss}
            onChange={(e) => setLocalConfig({ ...localConfig, maxDailyLoss: parseFloat(e.target.value) })}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg focus:border-blue-500 focus:outline-none"
            min="1"
            max="20"
            step="0.5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Trading Pairs</label>
          <div className="space-y-2">
            {['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD', 'NZDUSD'].map(pair => (
              <label key={pair} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={localConfig.tradingPairs.includes(pair)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setLocalConfig({
                        ...localConfig,
                        tradingPairs: [...localConfig.tradingPairs, pair]
                      })
                    } else {
                      setLocalConfig({
                        ...localConfig,
                        tradingPairs: localConfig.tradingPairs.filter(p => p !== pair)
                      })
                    }
                  }}
                  className="w-4 h-4 rounded border-slate-600 bg-slate-900"
                />
                <span className="text-sm">{pair}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-semibold transition-all ${
            saved
              ? 'bg-emerald-600'
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          <Save size={20} />
          {saved ? 'Saved!' : 'Save Configuration'}
        </button>

        <div className="mt-6 p-4 bg-blue-900/30 border border-blue-700 rounded-lg">
          <p className="text-xs text-blue-200">
            <strong>Note:</strong> For MT5 connection to work, you need to run a local Python bridge server.
            Check the documentation for setup instructions.
          </p>
        </div>
      </div>
    </div>
  )
}
