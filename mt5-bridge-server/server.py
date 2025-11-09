"""
MetaTrader 5 Bridge Server
This Python server bridges the Next.js app with MetaTrader 5 terminal

Requirements:
pip install MetaTrader5 flask flask-cors
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import MetaTrader5 as mt5
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Store connection state
connected = False

@app.route('/connect', methods=['POST'])
def connect():
    global connected
    data = request.json

    login = int(data.get('login'))
    password = data.get('password')
    server = data.get('server')

    # Initialize MT5
    if not mt5.initialize():
        return jsonify({'success': False, 'error': 'MT5 initialization failed'})

    # Login
    authorized = mt5.login(login, password, server)

    if authorized:
        connected = True
        account_info = mt5.account_info()
        return jsonify({
            'success': True,
            'account': {
                'balance': account_info.balance,
                'equity': account_info.equity,
                'margin': account_info.margin,
                'free_margin': account_info.margin_free,
            }
        })
    else:
        return jsonify({'success': False, 'error': 'Login failed'})

@app.route('/account', methods=['GET'])
def get_account():
    if not connected:
        return jsonify({'error': 'Not connected'}), 400

    account_info = mt5.account_info()

    if account_info is None:
        return jsonify({'error': 'Failed to get account info'}), 500

    return jsonify({
        'balance': account_info.balance,
        'equity': account_info.equity,
        'margin': account_info.margin,
        'free_margin': account_info.margin_free,
        'profit': account_info.profit,
        'leverage': account_info.leverage,
        'currency': account_info.currency,
    })

@app.route('/market-data', methods=['GET'])
def get_market_data():
    if not connected:
        return jsonify({'error': 'Not connected'}), 400

    symbol = request.args.get('symbol', 'EURUSD')
    timeframe = request.args.get('timeframe', 'H1')
    bars = int(request.args.get('bars', 100))

    # Map timeframe
    tf_map = {
        'M1': mt5.TIMEFRAME_M1,
        'M5': mt5.TIMEFRAME_M5,
        'M15': mt5.TIMEFRAME_M15,
        'M30': mt5.TIMEFRAME_M30,
        'H1': mt5.TIMEFRAME_H1,
        'H4': mt5.TIMEFRAME_H4,
        'D1': mt5.TIMEFRAME_D1,
    }

    rates = mt5.copy_rates_from_pos(symbol, tf_map.get(timeframe, mt5.TIMEFRAME_H1), 0, bars)

    if rates is None:
        return jsonify({'error': 'Failed to get market data'}), 500

    data = []
    for rate in rates:
        data.append({
            'time': int(rate['time']),
            'open': float(rate['open']),
            'high': float(rate['high']),
            'low': float(rate['low']),
            'close': float(rate['close']),
            'volume': int(rate['tick_volume']),
        })

    return jsonify(data)

@app.route('/open-trade', methods=['POST'])
def open_trade():
    if not connected:
        return jsonify({'error': 'Not connected'}), 400

    data = request.json
    symbol = data.get('symbol')
    trade_type = data.get('type')  # 'BUY' or 'SELL'
    volume = float(data.get('volume'))
    stop_loss = float(data.get('stopLoss', 0))
    take_profit = float(data.get('takeProfit', 0))

    # Get current price
    tick = mt5.symbol_info_tick(symbol)
    if tick is None:
        return jsonify({'error': f'Failed to get {symbol} tick'}), 500

    price = tick.ask if trade_type == 'BUY' else tick.bid
    order_type = mt5.ORDER_TYPE_BUY if trade_type == 'BUY' else mt5.ORDER_TYPE_SELL

    request_data = {
        "action": mt5.TRADE_ACTION_DEAL,
        "symbol": symbol,
        "volume": volume,
        "type": order_type,
        "price": price,
        "sl": stop_loss,
        "tp": take_profit,
        "deviation": 20,
        "magic": 234000,
        "comment": "AI Trading Bot",
        "type_time": mt5.ORDER_TIME_GTC,
        "type_filling": mt5.ORDER_FILLING_IOC,
    }

    result = mt5.order_send(request_data)

    if result.retcode != mt5.TRADE_RETCODE_DONE:
        return jsonify({'error': f'Order failed: {result.retcode}'}), 500

    return jsonify({
        'success': True,
        'ticket': result.order,
        'price': result.price,
        'volume': result.volume,
    })

@app.route('/close-trade', methods=['POST'])
def close_trade():
    if not connected:
        return jsonify({'error': 'Not connected'}), 400

    data = request.json
    ticket = int(data.get('ticket'))

    # Get position
    position = mt5.positions_get(ticket=ticket)

    if position is None or len(position) == 0:
        return jsonify({'error': 'Position not found'}), 404

    position = position[0]

    # Close order
    close_type = mt5.ORDER_TYPE_SELL if position.type == mt5.ORDER_TYPE_BUY else mt5.ORDER_TYPE_BUY
    price = mt5.symbol_info_tick(position.symbol).bid if position.type == mt5.ORDER_TYPE_BUY else mt5.symbol_info_tick(position.symbol).ask

    request_data = {
        "action": mt5.TRADE_ACTION_DEAL,
        "symbol": position.symbol,
        "volume": position.volume,
        "type": close_type,
        "position": ticket,
        "price": price,
        "deviation": 20,
        "magic": 234000,
        "comment": "Close by AI Bot",
        "type_time": mt5.ORDER_TIME_GTC,
        "type_filling": mt5.ORDER_FILLING_IOC,
    }

    result = mt5.order_send(request_data)

    if result.retcode != mt5.TRADE_RETCODE_DONE:
        return jsonify({'error': f'Close failed: {result.retcode}'}), 500

    return jsonify({'success': True})

@app.route('/open-trades', methods=['GET'])
def get_open_trades():
    if not connected:
        return jsonify({'error': 'Not connected'}), 400

    positions = mt5.positions_get()

    if positions is None:
        return jsonify([])

    trades = []
    for pos in positions:
        trades.append({
            'ticket': pos.ticket,
            'symbol': pos.symbol,
            'type': 'BUY' if pos.type == mt5.ORDER_TYPE_BUY else 'SELL',
            'volume': pos.volume,
            'price_open': pos.price_open,
            'price_current': pos.price_current,
            'sl': pos.sl,
            'tp': pos.tp,
            'profit': pos.profit,
            'time': int(pos.time),
        })

    return jsonify(trades)

@app.route('/modify-trade', methods=['POST'])
def modify_trade():
    if not connected:
        return jsonify({'error': 'Not connected'}), 400

    data = request.json
    ticket = int(data.get('ticket'))
    stop_loss = float(data.get('stopLoss'))
    take_profit = float(data.get('takeProfit'))

    position = mt5.positions_get(ticket=ticket)

    if position is None or len(position) == 0:
        return jsonify({'error': 'Position not found'}), 404

    position = position[0]

    request_data = {
        "action": mt5.TRADE_ACTION_SLTP,
        "symbol": position.symbol,
        "sl": stop_loss,
        "tp": take_profit,
        "position": ticket,
    }

    result = mt5.order_send(request_data)

    if result.retcode != mt5.TRADE_RETCODE_DONE:
        return jsonify({'error': f'Modify failed: {result.retcode}'}), 500

    return jsonify({'success': True})

if __name__ == '__main__':
    print("Starting MT5 Bridge Server on http://localhost:8000")
    print("Make sure MetaTrader 5 terminal is running!")
    app.run(host='0.0.0.0', port=8000, debug=True)
