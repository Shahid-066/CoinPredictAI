from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from data_fetcher import fetch_ohlcv, fetch_current_price
from signal_generator import initialize_models, get_signal

app = FastAPI(title="CoinPredict AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://localhost:5174"],
    allow_methods=["*"],
    allow_headers=["*"],
)

SYMBOLS = ["BTCUSDT","ETHUSDT","SOLUSDT","BNBUSDT","XRPUSDT"]

@app.on_event("startup")
async def startup():
    initialize_models(SYMBOLS)

@app.get("/")
def root():
    return {"status": "CoinPredict AI backend running"}

@app.get("/signal/{symbol}")
def get_signal_route(symbol: str):
    return get_signal(symbol.upper())

@app.get("/prices")
def get_all_prices():
    results = []
    for s in SYMBOLS:
        data = fetch_current_price(s)
        if data:
            results.append(data)
    return results

@app.get("/prices/{symbol}")
def get_prices(symbol: str):
    df = fetch_ohlcv(symbol.upper(), interval="1h", limit=48)
    if df is None:
        return {"error": "Failed to fetch"}
    return df.to_dict(orient="records")

@app.get("/signals/all")
def get_all_signals():
    results = []
    for s in SYMBOLS:
        result = get_signal(s)
        if "error" not in result:
            results.append(result)
    return results