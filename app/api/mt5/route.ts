import { NextRequest, NextResponse } from 'next/server'
import { MT5Bridge } from '@/lib/mt5-bridge'

export async function POST(request: NextRequest) {
  try {
    const { action, bridgeUrl, login, password, server, ...params } = await request.json()

    const bridge = new MT5Bridge(bridgeUrl, login, password, server)

    switch (action) {
      case 'connect':
        const connected = await bridge.connect()
        return NextResponse.json({ success: connected })

      case 'getAccount':
        const account = await bridge.getAccountInfo()
        return NextResponse.json(account)

      case 'getMarketData':
        const data = await bridge.getMarketData(params.symbol, params.timeframe, params.bars)
        return NextResponse.json(data)

      case 'openTrade':
        const trade = await bridge.openTrade(
          params.symbol,
          params.type,
          params.volume,
          params.stopLoss,
          params.takeProfit
        )
        return NextResponse.json(trade)

      case 'closeTrade':
        const closed = await bridge.closeTrade(params.ticket)
        return NextResponse.json({ success: closed })

      case 'getOpenTrades':
        const trades = await bridge.getOpenTrades()
        return NextResponse.json(trades)

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    console.error('MT5 API error:', error)
    return NextResponse.json({ error: 'MT5 operation failed' }, { status: 500 })
  }
}
