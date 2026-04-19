from data_fetcher import fetch_ohlcv, fetch_current_price
from ml_model import train_model, predict_signal

_models = {}

def initialize_models(symbols=["BTCUSDT","ETHUSDT","SOLUSDT","BNBUSDT","XRPUSDT"]):
    print("Training models...")
    for symbol in symbols:
        print(f"  Training {symbol}...")
        df = fetch_ohlcv(symbol, limit=500)
        if df is not None and len(df) > 100:
            model, scaler = train_model(df)
            _models[symbol] = (model, scaler)
            print(f"  {symbol} done ✓")
        else:
            print(f"  {symbol} failed - not enough data")
    print("All models ready!")

def get_signal(symbol="BTCUSDT"):
    if symbol not in _models:
        return {"error": f"{symbol} model not loaded"}
    df = fetch_ohlcv(symbol, limit=200)
    if df is None:
        return {"error": "Failed to fetch data"}
    model, scaler = _models[symbol]
    result = predict_signal(df, model, scaler)
    result["symbol"] = symbol
    price_data = fetch_current_price(symbol)
    if price_data:
        result["change"] = price_data["change"]
        result["high"]   = price_data["high"]
        result["low"]    = price_data["low"]
        result["volume"] = price_data["volume"]
    return result