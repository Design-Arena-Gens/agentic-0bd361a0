# AI Forex Trading Bot

Autonomous AI-powered Forex trading bot using Gemini AI and MetaTrader 5.

## Features

- **AI-Powered Analysis**: Uses Google Gemini AI for market analysis and trade decisions
- **MetaTrader 5 Integration**: Direct connection to your MT5 account
- **Autonomous Trading**: Takes trades automatically based on AI analysis
- **Risk Management**: Configurable risk per trade and daily loss limits
- **Real-time Dashboard**: Live performance tracking and trade monitoring
- **Multiple Currency Pairs**: Support for major forex pairs

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file:

```env
GEMINI_API_KEY=your_gemini_api_key_here
MT5_LOGIN=your_mt5_login
MT5_PASSWORD=your_mt5_password
MT5_SERVER=your_mt5_server
MT5_BRIDGE_URL=http://localhost:8000
```

### 3. Setup MT5 Bridge Server

The bot requires a Python bridge server to connect to MetaTrader 5:

```bash
cd mt5-bridge-server
pip install -r requirements.txt
python server.py
```

**Important**: The MT5 bridge server must run on a Windows machine with MetaTrader 5 installed.

### 4. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Configuration

### In the Dashboard:

1. **Gemini API Key**: Get from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. **MT5 Credentials**: Your broker login, password, and server
3. **Risk Settings**:
   - Max Risk Per Trade: 1-10% recommended
   - Max Daily Loss: 5-20% recommended
4. **Trading Pairs**: Select currency pairs to monitor

## How It Works

1. **Market Monitoring**: Bot continuously monitors selected currency pairs
2. **AI Analysis**: Gemini AI analyzes:
   - Price action patterns
   - Technical indicators (MA, RSI, MACD, Bollinger Bands)
   - Market sentiment and trends
3. **Trade Execution**: When high-confidence signals are detected:
   - Calculates optimal position size
   - Sets stop-loss and take-profit levels
   - Executes trade via MT5
4. **Risk Management**:
   - Monitors daily loss limits
   - Adjusts position sizes based on account balance
   - Automatically stops trading if limits reached

## Safety Features

- **Risk Limits**: Configurable per-trade and daily loss limits
- **Stop Loss**: Every trade has automatic stop-loss protection
- **Manual Override**: Can stop bot at any time
- **Trade Logs**: Complete audit trail of all decisions

## Important Notes

⚠️ **Risk Warning**: Forex trading involves significant risk. Only trade with capital you can afford to lose.

⚠️ **Demo First**: Test the bot thoroughly on a demo account before using real money.

⚠️ **Monitor Regularly**: While autonomous, you should regularly check the bot's performance.

## Architecture

- **Frontend**: Next.js 14 + React + TypeScript + Tailwind CSS
- **AI Engine**: Google Gemini AI API
- **Trading Bridge**: Python Flask server + MetaTrader5 library
- **Deployment**: Vercel (web app) + Local server (MT5 bridge)

## MT5 Bridge Server Setup (Windows)

The Python bridge must run on Windows with MT5 installed:

1. Install MetaTrader 5 from your broker
2. Ensure MT5 is logged in and running
3. Install Python 3.8+
4. Run the bridge server:
   ```bash
   cd mt5-bridge-server
   pip install -r requirements.txt
   python server.py
   ```
5. Server runs on `http://localhost:8000`

## License

MIT License - Use at your own risk

## Support

For issues and questions, please open a GitHub issue.
