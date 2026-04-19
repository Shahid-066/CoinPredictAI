import pandas as pd
import numpy as np
from xgboost import XGBClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
import ta

def add_features(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    df["rsi"]       = ta.momentum.RSIIndicator(df["close"]).rsi()
    df["macd"]      = ta.trend.MACD(df["close"]).macd_diff()
    df["ema20"]     = ta.trend.EMAIndicator(df["close"], window=20).ema_indicator()
    df["ema50"]     = ta.trend.EMAIndicator(df["close"], window=50).ema_indicator()
    df["bb_high"]   = ta.volatility.BollingerBands(df["close"]).bollinger_hband()
    df["bb_low"]    = ta.volatility.BollingerBands(df["close"]).bollinger_lband()
    df["bb_mid"]    = ta.volatility.BollingerBands(df["close"]).bollinger_mavg()
    df["atr"]       = ta.volatility.AverageTrueRange(df["high"], df["low"], df["close"]).average_true_range()
    df["returns"]   = df["close"].pct_change()
    df["vol_change"]= df["volume"].pct_change()
    df.dropna(inplace=True)
    return df

def create_labels(df: pd.DataFrame, threshold=0.01) -> pd.Series:
    future = df["close"].shift(-3)
    change = (future - df["close"]) / df["close"]
    labels = np.where(change > threshold, 2,
             np.where(change < -threshold, 0, 1))
    return pd.Series(labels, index=df.index)

FEATURES = ["rsi","macd","ema20","ema50","bb_high","bb_low","bb_mid","atr","returns","vol_change","volume"]

def train_model(df: pd.DataFrame):
    df = add_features(df)
    y  = create_labels(df)
    X  = df[FEATURES].iloc[:-3]
    y  = y.iloc[:-3]
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)
    model = XGBClassifier(
        n_estimators=200,
        max_depth=4,
        learning_rate=0.05,
        eval_metric="mlogloss"
    )
    model.fit(X_train, y_train)
    acc = model.score(X_test, y_test)
    print(f"Model accuracy: {acc:.2%}")
    return model, scaler

def predict_signal(df: pd.DataFrame, model, scaler) -> dict:
    df = add_features(df)
    latest   = df[FEATURES].iloc[-1:]
    X_scaled = scaler.transform(latest)
    pred     = model.predict(X_scaled)[0]
    proba    = model.predict_proba(X_scaled)[0]
    signal_map = {0:"SELL", 1:"HOLD", 2:"BUY"}
    cur  = df["close"].iloc[-1]
    rsi  = df["rsi"].iloc[-1]
    macd = df["macd"].iloc[-1]
    return {
        "signal":     signal_map[int(pred)],
        "confidence": round(float(max(proba)) * 100, 1),
        "price":      float(cur),
        "rsi":        round(float(rsi), 2),
        "macd":       round(float(macd), 4),
        "probabilities": {
            "sell": round(float(proba[0]) * 100, 1),
            "hold": round(float(proba[1]) * 100, 1),
            "buy":  round(float(proba[2]) * 100, 1),
        }
    }