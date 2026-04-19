"use client";

import { useState, useEffect, useMemo } from "react";
import { getAllSignals, getPrices } from "@/lib/api";

const FALLBACK = [
  { symbol:"BTC/USDT", short:"BTC", price:83240, change:+2.14, high:84100, low:81200, rsi:58.4, vol:"28.3B", signal:"BUY",  conf:84.2 },
  { symbol:"ETH/USDT", short:"ETH", price:3812,  change:-1.05, high:3900,  low:3750,  rsi:44.1, vol:"12.1B", signal:"HOLD", conf:70.6 },
  { symbol:"SOL/USDT", short:"SOL", price:142.5, change:+3.77, high:148,   low:136,   rsi:67.8, vol:"4.2B",  signal:"BUY",  conf:78.9 },
  { symbol:"BNB/USDT", short:"BNB", price:584,   change:-0.43, high:592,   low:578,   rsi:49.3, vol:"1.9B",  signal:"HOLD", conf:61.2 },
  { symbol:"XRP/USDT", short:"XRP", price:0.624, change:-2.88, high:0.65,  low:0.60,  rsi:38.2, vol:"3.8B",  signal:"SELL", conf:72.5 },
]

const MARKET_STATS = [
  { label:"Total Market Cap", value:"$2.94T", change:"+1.8%",  up:true  },
  { label:"24H Volume",       value:"$186B",  change:"+12.4%", up:true  },
  { label:"BTC Dominance",    value:"54.2%",  change:"-0.3%",  up:false },
  { label:"Active Cryptos",   value:"14,832", change:"+24",    up:true  },
  { label:"Fear & Greed",     value:"72",     change:"Greed",  up:true  },
  { label:"Gas (Gwei)",       value:"18",     change:"-4.2%",  up:false },
]

function fmt(n: number) {
  if (!n) return "0"
  if (n >= 1e9) return (n/1e9).toFixed(1)+"B"
  if (n >= 1e6) return (n/1e6).toFixed(1)+"M"
  if (n < 10)   return n.toFixed(3)
  if (n < 1000) return n.toFixed(1)
  return n.toLocaleString("en-US",{maximumFractionDigits:0})
}

function genPrices(base: number, n=48) {
  const pts=[]
  let p=base*0.97
  for(let i=0;i<n;i++){
    p+=(Math.random()-0.48)*base*0.005
    p=Math.max(p,base*0.88)
    pts.push(p)
  }
  pts[pts.length-1]=base
  return pts
}

function PriceChart({ coin }: { coin: typeof FALLBACK[0] }) {
  const prices = useMemo(() => genPrices(coin.price), [coin.short])
  const W=600,H=200,pad={t:10,b:20,l:8,r:8}
  const iW=W-pad.l-pad.r,iH=H-pad.t-pad.b
  const minP=Math.min(...prices),maxP=Math.max(...prices)
  const xS=(i:number)=>pad.l+(i/(prices.length-1))*iW
  const yS=(p:number)=>pad.t+iH-((p-minP)/(maxP-minP))*iH
  const pts=prices.map((p,i)=>`${xS(i)},${yS(p)}`).join(" ")
  const areaBot=`${xS(prices.length-1)},${H-pad.b} ${xS(0)},${H-pad.b}`
  const colorVal=coin.signal==="BUY"?"#00e5a0":coin.signal==="SELL"?"#ff4b6e":"#f5a623"
  return (
    <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colorVal} stopOpacity="0.25"/>
          <stop offset="100%" stopColor={colorVal} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={`${pts} ${areaBot}`} fill="url(#ag)"/>
      <polyline points={pts} fill="none" stroke={colorVal} strokeWidth="2" strokeLinecap="round"/>
      <circle cx={xS(prices.length-1)} cy={yS(prices[prices.length-1])} r="4" fill={colorVal}/>
      <circle cx={xS(prices.length-1)} cy={yS(prices[prices.length-1])} r="8" fill={colorVal} fillOpacity="0.2"/>
      <text x={W-pad.r} y={yS(maxP)+4} fill="#6b6b80" fontSize="10" textAnchor="end" fontFamily="monospace">${fmt(maxP)}</text>
      <text x={W-pad.r} y={yS(minP)-4} fill="#6b6b80" fontSize="10" textAnchor="end" fontFamily="monospace">${fmt(minP)}</text>
    </svg>
  )
}

export default function Dashboard() {
  const [coins, setCoins] = useState(FALLBACK)
  const [active, setActive] = useState(0)
  const [interval, setIntervalTab] = useState("1H")
  const coin = coins[active]



// Replace your existing useEffect with this:
useEffect(() => {
  async function load() {
    try {
      const data = await getAllSignals();
      if (data?.length > 0) {
        setCoins(data.map((d: any) => ({
          symbol: d.symbol.replace("USDT", "/USDT"),
          short:  d.symbol.replace("USDT", ""),
          price:  d.price,
          change: d.change ?? 0,
          high:   d.high ?? 0,
          low:    d.low ?? 0,
          rsi:    d.rsi ?? 0,
          vol:    d.volume ? fmt(d.volume) : "—",
          signal: d.signal,
          conf:   d.confidence,
        })))
      }
    } catch(e) {
      console.log("Backend offline, using fallback data")
    }
  }
  load()
  // Refresh every 30 seconds
  const id = setInterval(load, 30000)
  return () => clearInterval(id)
}, [])

  const signalColor = coin.signal==="BUY"?"text-emerald-400":coin.signal==="SELL"?"text-red-400":"text-amber-400"
  const signalBg    = coin.signal==="BUY"?"bg-emerald-500/5 border-emerald-500/30":coin.signal==="SELL"?"bg-red-500/5 border-red-500/30":"bg-amber-500/5 border-amber-500/30"

  return (
    <div>
      {/* Ticker */}
      <div className="overflow-hidden bg-white/5 border border-white/10 rounded-xl px-0 py-2.5 mb-5">
        <div className="flex gap-8 animate-[ticker_30s_linear_infinite] w-max px-5">
          {[...coins,...coins].map((c,i)=>(
            <div key={i} className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-mono text-xs font-bold">{c.short}</span>
              <span className="font-mono text-xs">${fmt(c.price)}</span>
              <span className={`font-mono text-xs ${c.change>=0?"text-emerald-400":"text-red-400"}`}>
                {c.change>=0?"+":""}{parseFloat(String(c.change)).toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Market Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-5">
        {MARKET_STATS.map((s,i)=>(
          <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-[10px] text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
            <div className="text-base font-bold font-mono">{s.value}</div>
            <div className={`text-xs font-mono mt-0.5 ${s.up?"text-emerald-400":"text-red-400"}`}>{s.change}</div>
          </div>
        ))}
      </div>

      {/* Coin Tabs */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {coins.map((c,i)=>(
          <button key={c.short}
            onClick={()=>setActive(i)}
            className={`px-4 py-2 rounded-lg text-xs font-mono font-bold border transition-all ${
              i===active?"bg-violet-600 border-violet-600 text-white":"bg-white/5 border-white/10 text-white/50 hover:text-white"
            }`}
          >{c.short}</button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-4 mb-4">
        {/* Signal Panel */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-5">
          <div>
            <div className="text-xs text-white/40 font-mono mb-1">{coin.symbol}</div>
            <div className="flex items-baseline gap-3">
              <div className="text-3xl font-bold">${fmt(coin.price)}</div>
              <div className={`text-sm font-mono ${coin.change>=0?"text-emerald-400":"text-red-400"}`}>
                {coin.change>=0?"+":""}{parseFloat(String(coin.change)).toFixed(2)}%
              </div>
            </div>
          </div>

          <div className={`${signalBg} border rounded-xl p-6 text-center relative overflow-hidden`}>
            <div className="text-[10px] tracking-[0.2em] uppercase text-white/40 mb-2">ML Signal</div>
            <div className={`text-5xl font-bold tracking-tight ${signalColor}`}>{coin.signal}</div>
            <div className="text-xs text-white/40 font-mono mt-2">Confidence: {coin.conf}%</div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-white/40 mb-1.5">
              <span>Confidence</span><span>{coin.conf}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all duration-700 ${
                coin.signal==="BUY"?"bg-emerald-400":coin.signal==="SELL"?"bg-red-400":"bg-amber-400"
              }`} style={{width:`${coin.conf}%`}}/>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              {l:"24H HIGH", v:`$${fmt(coin.high)}`},
              {l:"24H LOW",  v:`$${fmt(coin.low)}`},
              {l:"RSI",      v:String(coin.rsi)},
              {l:"VOLUME",   v:coin.vol},
            ].map((s,i)=>(
              <div key={i} className="bg-white/5 rounded-lg p-3 border border-white/5">
                <div className="text-[10px] text-white/40 uppercase tracking-wider mb-1">{s.l}</div>
                <div className="text-sm font-bold font-mono">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart + Signals */}
        <div className="flex flex-col gap-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className="flex justify-between items-center mb-4">
              <div className="font-semibold">{coin.symbol} — Price Chart</div>
              <div className="flex gap-1">
                {["1H","4H","1D"].map(iv=>(
                  <button key={iv}
                    onClick={()=>setIntervalTab(iv)}
                    className={`px-3 py-1 rounded-md text-xs font-mono border transition-all ${
                      interval===iv?"bg-violet-600 border-violet-600":"bg-white/5 border-white/10 text-white/40"
                    }`}
                  >{iv}</button>
                ))}
              </div>
            </div>
            <PriceChart coin={coin}/>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className="font-semibold mb-3">Live ML Signals</div>
            <div className="flex flex-col gap-2">
              {coins.map((c,i)=>(
                <div key={i} onClick={()=>setActive(i)}
                  className="flex items-center gap-3 p-2.5 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-all"
                >
                  <span className="text-xs font-mono font-bold bg-white/10 px-2 py-1 rounded">{c.short}</span>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${
                    c.signal==="BUY"?"bg-emerald-500/10 text-emerald-400":
                    c.signal==="SELL"?"bg-red-500/10 text-red-400":"bg-amber-500/10 text-amber-400"
                  }`}>{c.signal}</span>
                  <span className="text-xs font-mono">${fmt(c.price)}</span>
                  <span className="text-xs font-mono text-white/40 ml-auto">Conf: {c.conf}%</span>
                  <span className={`text-xs font-mono ${c.change>=0?"text-emerald-400":"text-red-400"}`}>
                    {c.change>=0?"+":""}{parseFloat(String(c.change)).toFixed(2)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {coins.map((c,i)=>(
          <div key={c.short} onClick={()=>setActive(i)}
            className={`bg-white/5 border rounded-xl p-4 cursor-pointer transition-all hover:-translate-y-0.5 ${
              i===active?"border-violet-500":"border-white/10"
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono font-bold">{c.short}/USDT</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                c.signal==="BUY"?"bg-emerald-500/10 text-emerald-400":
                c.signal==="SELL"?"bg-red-500/10 text-red-400":"bg-amber-500/10 text-amber-400"
              }`}>{c.signal}</span>
            </div>
            <div className="text-lg font-bold">${fmt(c.price)}</div>
            <div className="text-[10px] text-white/40 font-mono mt-1">
              Conf: {c.conf}% · {parseFloat(String(c.change)).toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}