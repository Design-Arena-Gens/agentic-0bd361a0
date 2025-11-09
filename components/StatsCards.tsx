import { TradingStats } from '@/types/trading'
import { TrendingUp, Target, DollarSign, Activity } from 'lucide-react'

interface StatsCardsProps {
  stats: TradingStats
  isRunning: boolean
}

export default function StatsCards({ stats, isRunning }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
          <Activity size={16} />
          <span className="text-xs">Total Trades</span>
        </div>
        <p className="text-2xl font-bold">{stats.totalTrades}</p>
      </div>

      <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
          <Target size={16} />
          <span className="text-xs">Win Rate</span>
        </div>
        <p className="text-2xl font-bold text-emerald-400">{stats.winRate.toFixed(1)}%</p>
      </div>

      <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
          <DollarSign size={16} />
          <span className="text-xs">Total Profit</span>
        </div>
        <p className={`text-2xl font-bold ${stats.totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          ${stats.totalProfit.toFixed(2)}
        </p>
      </div>

      <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
          <TrendingUp size={16} />
          <span className="text-xs">Daily P&L</span>
        </div>
        <p className={`text-2xl font-bold ${stats.dailyProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          ${stats.dailyProfit.toFixed(2)}
        </p>
      </div>
    </div>
  )
}
