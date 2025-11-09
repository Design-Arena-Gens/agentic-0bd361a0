import { LogEntry } from '@/types/trading'
import { AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react'

interface LogsPanelProps {
  logs: LogEntry[]
}

export default function LogsPanel({ logs }: LogsPanelProps) {
  const getLogIcon = (type: LogEntry['type']) => {
    switch (type) {
      case 'SUCCESS':
        return <CheckCircle size={16} className="text-emerald-400" />
      case 'ERROR':
        return <AlertCircle size={16} className="text-red-400" />
      case 'WARNING':
        return <AlertTriangle size={16} className="text-yellow-400" />
      default:
        return <Info size={16} className="text-blue-400" />
    }
  }

  const getLogColor = (type: LogEntry['type']) => {
    switch (type) {
      case 'SUCCESS':
        return 'text-emerald-300'
      case 'ERROR':
        return 'text-red-300'
      case 'WARNING':
        return 'text-yellow-300'
      default:
        return 'text-slate-300'
    }
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
      <h3 className="text-xl font-bold mb-4">Activity Logs</h3>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {logs.length === 0 ? (
          <p className="text-slate-400 text-center py-8">No activity yet</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} className="flex items-start gap-3 text-sm p-2 hover:bg-slate-900/50 rounded">
              <div className="mt-0.5">{getLogIcon(log.type)}</div>
              <div className="flex-1">
                <span className="text-slate-500 text-xs">
                  {log.timestamp.toLocaleTimeString()}
                </span>
                <p className={getLogColor(log.type)}>{log.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
