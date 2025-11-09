import { Trade } from '@/types/trading'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface ActiveTradesPanelProps {
  trades: Trade[]
}

export default function ActiveTradesPanel({ trades }: ActiveTradesPanelProps) {
  if (trades.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
        <h3 className="text-xl font-bold mb-4">Active Trades</h3>
        <p className="text-slate-400 text-center py-8">No active trades at the moment</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
      <h3 className="text-xl font-bold mb-4">Active Trades</h3>
      <div className="space-y-3">
        {trades.map(trade => (
          <div key={trade.id} className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {trade.type === 'BUY' ? (
                  <TrendingUp size={20} className="text-emerald-400" />
                ) : (
                  <TrendingDown size={20} className="text-red-400" />
                )}
                <span className="font-bold">{trade.symbol}</span>
                <span className={`text-sm px-2 py-1 rounded ${
                  trade.type === 'BUY' ? 'bg-emerald-900 text-emerald-300' : 'bg-red-900 text-red-300'
                }`}>
                  {trade.type}
                </span>
              </div>
              <span className={`font-bold ${trade.profit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                ${trade.profit.toFixed(2)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm text-slate-400">
              <div>Entry: {trade.entryPrice.toFixed(5)}</div>
              <div>Current: {trade.currentPrice.toFixed(5)}</div>
              <div>Volume: {trade.volume}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
