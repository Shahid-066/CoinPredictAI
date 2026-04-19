import requests
import pandas as pd

BINANCE_BASE = "https://api.binance.com/api/v3"

def fetch_ohlcv(symbol="BTCUSDT", interval="1h", limit=200):
    try:
        url = f"{BINANCE_BASE}/klines"
        params = {"symbol": symbol, "interval": interval, "limit": limit}
        res = requests.get(url, params=params, timeout=10)
        data = res.json()
        df = pd.DataFrame(data, columns=[
            "timestamp","open","high","low","close","volume",
            "close_time","quote_vol","trades","taker_buy_base",
            "taker_buy_quote","ignore"
        ])
        df["close"]     = df["close"].astype(float)
        df["open"]      = df["open"].astype(float)
        df["high"]      = df["high"].astype(float)
        df["low"]       = df["low"].astype(float)
        df["volume"]    = df["volume"].astype(float)
        df["timestamp"] = pd.to_datetime(df["timestamp"], unit="ms")
        return df[["timestamp","open","high","low","close","volume"]]
    except Exception as e:
        print(f"Error fetching {symbol}: {e}")
        return None

def fetch_current_price(symbol="BTCUSDT"):
    try:
        url = f"{BINANCE_BASE}/ticker/24hr"
        res = requests.get(url, params={"symbol": symbol}, timeout=10)
        data = res.json()
        return {
            "symbol":   symbol,
            "price":    float(data["lastPrice"]),
            "change":   float(data["priceChangePercent"]),
            "high":     float(data["highPrice"]),
            "low":      float(data["lowPrice"]),
            "volume":   float(data["volume"]),
            "quoteVol": float(data["quoteVolume"])
        }
    except Exception as e:
        print(f"Error fetching price for {symbol}: {e}")
        return None