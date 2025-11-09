import axios from 'axios'

export class MT5Bridge {
  private baseUrl: string
  private login: string
  private password: string
  private server: string

  constructor(bridgeUrl: string, login: string, password: string, server: string) {
    this.baseUrl = bridgeUrl
    this.login = login
    this.password = password
    this.server = server
  }

  async connect(): Promise<boolean> {
    try {
      const response = await axios.post(`${this.baseUrl}/connect`, {
        login: this.login,
        password: this.password,
        server: this.server,
      })
      return response.data.success
    } catch (error) {
      console.error('MT5 connection error:', error)
      return false
    }
  }

  async getAccountInfo(): Promise<any> {
    try {
      const response = await axios.get(`${this.baseUrl}/account`)
      return response.data
    } catch (error) {
      console.error('Get account info error:', error)
      return null
    }
  }

  async getMarketData(symbol: string, timeframe: string, bars: number): Promise<any[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/market-data`, {
        params: { symbol, timeframe, bars },
      })
      return response.data
    } catch (error) {
      console.error('Get market data error:', error)
      return []
    }
  }

  async openTrade(
    symbol: string,
    type: 'BUY' | 'SELL',
    volume: number,
    stopLoss: number,
    takeProfit: number
  ): Promise<any> {
    try {
      const response = await axios.post(`${this.baseUrl}/open-trade`, {
        symbol,
        type,
        volume,
        stopLoss,
        takeProfit,
      })
      return response.data
    } catch (error) {
      console.error('Open trade error:', error)
      return null
    }
  }

  async closeTrade(ticket: number): Promise<boolean> {
    try {
      const response = await axios.post(`${this.baseUrl}/close-trade`, {
        ticket,
      })
      return response.data.success
    } catch (error) {
      console.error('Close trade error:', error)
      return false
    }
  }

  async getOpenTrades(): Promise<any[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/open-trades`)
      return response.data
    } catch (error) {
      console.error('Get open trades error:', error)
      return []
    }
  }

  async modifyTrade(
    ticket: number,
    stopLoss: number,
    takeProfit: number
  ): Promise<boolean> {
    try {
      const response = await axios.post(`${this.baseUrl}/modify-trade`, {
        ticket,
        stopLoss,
        takeProfit,
      })
      return response.data.success
    } catch (error) {
      console.error('Modify trade error:', error)
      return false
    }
  }
}
