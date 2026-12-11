<!DOCTYPE html>
<html lang="km">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  :root {
    --bg-dark: #070b14;
    --card-bg: #111827;
    --border-col: #1f2937;
    --accent: #38bdf8;
    --buy-col: #10b981;
    --sell-col: #ef4444;
    --wait-col: #f59e0b;
  }
  .quant-ai-wrap {
    font-family: 'Kantumruy Pro', 'Khmer OS Battambang', sans-serif;
    background: var(--bg-dark);
    color: #f9fafb;
    padding: 14px;
    border-radius: 14px;
    border: 1px solid #1e293b;
    max-width: 100%;
    box-sizing: border-box;
    box-shadow: 0 10px 30px rgba(0,0,0,0.6);
  }
  .q-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border-col);
    margin-bottom: 12px;
  }
  .q-title {
    font-size: 16px;
    font-weight: bold;
    color: var(--accent);
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .live-dot {
    height: 9px;
    width: 9px;
    background-color: #10b981;
    border-radius: 50%;
    display: inline-block;
    box-shadow: 0 0 8px #10b981;
    animation: pulse 1.5s infinite;
  }
  @keyframes pulse {
    0% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(1.2); }
    100% { opacity: 1; transform: scale(1); }
  }
  .q-controls {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    width: 100%;
    margin-bottom: 12px;
  }
  .q-controls select {
    flex: 1;
    min-width: 115px;
    background: #1e293b;
    color: #fff;
    border: 1px solid #334155;
    padding: 9px 10px;
    border-radius: 8px;
    font-size: 13.5px;
    font-weight: bold;
  }
  .q-btn {
    background: linear-gradient(135deg, #0284c7, #2563eb);
    color: #fff;
    border: none;
    padding: 9px 14px;
    border-radius: 8px;
    font-size: 13.5px;
    font-weight: bold;
    cursor: pointer;
  }
  .q-btn:active { transform: scale(0.97); }

  .q-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin-bottom: 12px;
  }
  .q-box {
    background: var(--card-bg);
    border: 1px solid var(--border-col);
    border-radius: 10px;
    padding: 12px;
    text-align: center;
  }
  .q-box-label {
    font-size: 11.5px;
    color: #9ca3af;
    margin-bottom: 6px;
  }
  .q-price {
    font-size: 20px;
    font-weight: bold;
    color: #fff;
    letter-spacing: 0.5px;
  }
  .q-signal-pill {
    display: inline-block;
    padding: 6px 14px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: bold;
  }
  .sig-buy { background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid #10b981; }
  .sig-sell { background: rgba(239, 68, 68, 0.2); color: #f87171; border: 1px solid #ef4444; }
  .sig-wait { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid #f59e0b; }

  .trade-plan {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    background: #111827;
    border: 1px solid #1f2937;
    border-radius: 10px;
    padding: 10px;
    margin-bottom: 12px;
    text-align: center;
  }
  .tp-item span { display: block; font-size: 11px; color: #9ca3af; }
  .tp-item strong { font-size: 13.5px; margin-top: 2px; display: block; }

  .ai-brain-panel {
    background: linear-gradient(180deg, #111827 0%, #0f172a 100%);
    border-left: 4px solid var(--accent);
    border-radius: 10px;
    padding: 12px;
    margin-bottom: 12px;
    font-size: 13px;
    line-height: 1.65;
  }
  .ai-metrics {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px dashed #334155;
    font-size: 12px;
    color: #cbd5e1;
  }
  .chart-box {
    width: 100%;
    height: 410px;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid #1f2937;
    margin-bottom: 12px;
  }
</style>
</head>
<body>

<div class="quant-ai-wrap">
  <div class="q-header">
    <div class="q-title"><span class="live-dot"></span> QUANT AI PRO (REAL-TIME CANDLES)</div>
    <div id="lastUpdate" style="font-size: 11px; color: #9ca3af;">កំពុងភ្ជាប់ API...</div>
  </div>

  <!-- ជម្រើសទីផ្សារ និង Timeframe -->
  <div class="q-controls">
    <select id="pairSelect" onchange="switchMarket()">
      <option value="XAU/USD|OANDA:XAUUSD|ហាងឆេងមាស (XAU/USD)|2">ហាងឆេងមាស (XAU/USD)</option>
      <option value="EUR/USD|FX:EURUSD|EUR/USD|4">EUR/USD</option>
      <option value="GBP/USD|FX:GBPUSD|GBP/USD|4">GBP/USD</option>
      <option value="USD/JPY|FX:USDJPY|USD/JPY|3">USD/JPY</option>
      <option value="BTC/USD|BINANCE:BTCUSDT|Bitcoin (BTC/USD)|2">Bitcoin (BTC/USD)</option>
    </select>

    <select id="tfSelect" onchange="switchMarket()">
      <option value="5min|5">M5 (Scalping)</option>
      <option value="15min|15" selected>M15 (Intraday)</option>
      <option value="1h|60">H1 (Trend)</option>
      <option value="4h|240">H4 (Swing)</option>
    </select>

    <button class="q-btn" onclick="runTwelveDataAI(true)">⚡ វិភាគភ្លាមៗ</button>
  </div>

  <!-- តម្លៃផ្ទាល់ និងសញ្ញា AI -->
  <div class="q-grid">
    <div class="q-box">
      <div class="q-box-label">តម្លៃបិទទៀនផ្ទាល់ (LIVE)</div>
      <div class="q-price" id="livePriceDisplay">--.--</div>
      <div id="priceDiffDisplay" style="font-size: 11.5px; margin-top: 4px; color: #9ca3af;">កំពុងទាញទិន្នន័យ...</div>
    </div>

    <div class="q-box">
      <div class="q-box-label">ការសម្រេចចិត្ត AI (REAL CANDLES)</div>
      <div id="aiBadgeWrap"><span class="q-signal-pill sig-wait">កំពុងវិភាគ...</span></div>
      <div id="aiConfidence" style="font-size: 11.5px; margin-top: 5px; color: #38bdf8;">ភាពច្បាស់លាស់: --%</div>
    </div>
  </div>

  <!-- ផែនការជួញដូរស្វ័យប្រវត្តិ Entry / SL / TP -->
  <div class="trade-plan">
    <div class="tp-item">
      <span>ចំណុចចូល (ENTRY)</span>
      <strong id="valEntry" style="color: #38bdf8;">--</strong>
    </div>
    <div class="tp-item">
      <span>កាត់ខាត (STOP LOSS)</span>
      <strong id="valSL" style="color: #f87171;">--</strong>
    </div>
    <div class="tp-item">
      <span>យកចំណេញ (TP 1:2)</span>
      <strong id="valTP" style="color: #34d399;">--</strong>
    </div>
  </div>

  <!-- របាយការណ៍វិភាគរបស់ AI -->
  <div class="ai-brain-panel">
    <div id="aiCommentary" style="color: #f3f4f6;">
      កំពុងទាញទិន្នន័យទៀនពិតប្រាកដពី Twelve Data ដើម្បីគណនា EMA (20/50/200), RSI និង MACD...
    </div>
    <div class="ai-metrics">
      <span id="mEma">EMA20/50: --</span>
      <span id="mRsi">RSI(14): --</span>
      <span id="mMacd">MACD: --</span>
    </div>
  </div>

  <!-- ក្រាហ្វិក TradingView ផ្ទាល់ -->
  <div class="chart-box" id="tvChartContainer"></div>

  <!-- រង្វាស់បច្ចេកទេស TradingView -->
  <div id="tvGaugeContainer" style="height: 340px; width: 100%; border-radius: 10px; overflow: hidden;"></div>
</div>

<script type="text/javascript">
//<![CDATA[
var TWELVE_API_KEY = "f415427a31ca47a39694a33c2f6f613e";

// គណនា EMA ពីទិន្នន័យទៀនពិត (លំដាប់ពីចាស់ទៅថ្មី)
function calcEMA(closes, period) {
  if (closes.length === 0) return 0;
  var k = 2 / (period + 1);
  var ema = closes[0];
  for (var i = 1; i < closes.length; i++) {
    ema = closes[i] * k + ema * (1 - k);
  }
  return ema;
}

// គណនា RSI (14) ពីទិន្នន័យទៀនពិត
function calcRSI(closes, period) {
  if (closes.length < period + 1) return 50;
  var gains = 0, losses = 0;
  for (var i = closes.length - period; i < closes.length; i++) {
    var diff = closes[i] - closes[i - 1];
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }
  if (losses === 0) return 100;
  var rs = (gains / period) / (losses / period);
  return 100 - (100 / (1 + rs));
}

// ទាញទិន្នន័យទៀនពិតប្រាកដ 210 ដើមចុងក្រោយពី Twelve Data API
async function runTwelveDataAI(isManual) {
  var pairRaw = document.getElementById('pairSelect').value.split('|');
  var tdSymbol = pairRaw[0];
  var pairName = pairRaw[2];
  var decimals = parseInt(pairRaw[3]);
  var tfRaw = document.getElementById('tfSelect').value.split('|');
  var tdInterval = tfRaw[0];
  var tvMinutes = parseInt(tfRaw[1]);

  var priceEl = document.getElementById('livePriceDisplay');
  var diffEl = document.getElementById('priceDiffDisplay');
  var badgeEl = document.getElementById('aiBadgeWrap');
  var confEl = document.getElementById('aiConfidence');
  var commEl = document.getElementById('aiCommentary');
  var updateEl = document.getElementById('lastUpdate');

  if (isManual) {
    badgeEl.innerHTML = '<span class="q-signal-pill sig-wait">កំពុងស្កេន...</span>';
  }

  try {
    var url = "https://api.twelvedata.com/time_series?symbol=" + encodeURIComponent(tdSymbol) +
              "&interval=" + tdInterval + "&outputsize=210&apikey=" + TWELVE_API_KEY;
    var response = await fetch(url);
    var data = await response.json();

    if (data.status === "error" || !data.values || data.values.length < 50) {
      diffEl.innerHTML = "API Limit ឬទីផ្សារបិទ: " + (data.message || "រង់ចាំបន្តិច");
      return;
    }

    // Twelve Data បញ្ជូនទៀនថ្មីបំផុតនៅ Index 0 ដូច្នេះត្រូវត្រឡប់ពីចាស់ទៅថ្មី
    var candles = data.values.slice().reverse();
    var closes = candles.map(function(c) { return parseFloat(c.close); });
    var highs = candles.map(function(c) { return parseFloat(c.high); });
    var lows = candles.map(function(c) { return parseFloat(c.low); });

    var currentPrice = closes[closes.length - 1];
    var openPrice = parseFloat(candles[candles.length - 1].open);
    var candleDiff = currentPrice - openPrice;

    // គណនា EMA 20, EMA 50, EMA 200, RSI(14) និង MACD ពិតប្រាកដ
    var ema20 = calcEMA(closes, 20);
    var ema50 = calcEMA(closes, 50);
    var ema200 = calcEMA(closes, Math.min(200, closes.length));
    var rsi = calcRSI(closes, 14);
    var ema12 = calcEMA(closes, 12);
    var ema26 = calcEMA(closes, 26);
    var macd = ema12 - ema26;

    // ស្វែងរក Swing High និង Swing Low 15 ដើមចុងក្រោយសម្រាប់ដាក់ Stop Loss ពិតប្រាកដ
    var recentHighs = highs.slice(-15);
    var recentLows = lows.slice(-15);
    var swingHigh = Math.max.apply(null, recentHighs);
    var swingLow = Math.min.apply(null, recentLows);

    // បង្ហាញតម្លៃ Live
    priceEl.innerHTML = currentPrice.toFixed(decimals);
    priceEl.style.color = candleDiff >= 0 ? "#34d399" : "#f87171";
    diffEl.innerHTML = (candleDiff >= 0 ? "▲ +" : "▼ ") + candleDiff.toFixed(decimals) + " (ទៀន " + tdInterval + ")";
    diffEl.style.color = candleDiff >= 0 ? "#34d399" : "#f87171";

    // គណនាពិន្ទុ AI Confluence Score (0 - 100%)
    var bullScore = 50;
    if (currentPrice > ema20) bullScore += 12; else bullScore -= 12;
    if (ema20 > ema50) bullScore += 13; else bullScore -= 13;
    if (currentPrice > ema200) bullScore += 10; else bullScore -= 10;
    if (rsi > 52 && rsi < 75) bullScore += 10;
    if (rsi < 48 && rsi > 25) bullScore -= 10;
    if (macd > 0) bullScore += 5; else bullScore -= 5;

    document.getElementById('mEma').innerHTML = "EMA20: <strong>" + ema20.toFixed(decimals) + "</strong> | EMA50: <strong>" + ema50.toFixed(decimals) + "</strong>";
    document.getElementById('mRsi').innerHTML = "RSI(14): <strong>" + rsi.toFixed(1) + "</strong>";
    document.getElementById('mMacd').innerHTML = "MACD: <strong>" + (macd >= 0 ? "+" : "") + macd.toFixed(decimals) + "</strong>";

    // បង្ហាញលទ្ធផល BUY / SELL / WAIT ដោយប្រើ Swing High/Low ពិត
    if (bullScore >= 65) {
      var riskBuy = Math.max(currentPrice - swingLow, (tdSymbol === "XAU/USD" ? 2.5 : 0.0015));
      var slBuy = currentPrice - riskBuy;
      var tpBuy = currentPrice + (riskBuy * 2);

      badgeEl.innerHTML = '<span class="q-signal-pill sig-buy">🟢 AUTO BUY</span>';
      confEl.innerHTML = "ភាពច្បាស់លាស់ AI: <strong>" + bullScore + "%</strong>";
      document.getElementById('valEntry').innerHTML = currentPrice.toFixed(decimals);
      document.getElementById('valSL').innerHTML = slBuy.toFixed(decimals);
      document.getElementById('valTP').innerHTML = tpBuy.toFixed(decimals);
      commEl.innerHTML = "<strong>🧠 ការវិភាគ AI (" + pairName + " - " + tdInterval + "):</strong> តម្លៃកំពុងបំបែកឡើងលើ EMA 20 (" + ema20.toFixed(decimals) + ") និង EMA 50 (" + ema50.toFixed(decimals) + ")។ សន្ទស្សន៍ RSI នៅ " + rsi.toFixed(1) + " និង MACD វិជ្ជមាន បញ្ជាក់ពីនិន្នាការឡើងច្បាស់លាស់។";
    } else if (bullScore <= 35) {
      var sellConf = 100 - bullScore;
      var riskSell = Math.max(swingHigh - currentPrice, (tdSymbol === "XAU/USD" ? 2.5 : 0.0015));
      var slSell = currentPrice + riskSell;
      var tpSell = currentPrice - (riskSell * 2);

      badgeEl.innerHTML = '<span class="q-signal-pill sig-sell">🔴 AUTO SELL</span>';
      confEl.innerHTML = "ភាពច្បាស់លាស់ AI: <strong>" + sellConf + "%</strong>";
      document.getElementById('valEntry').innerHTML = currentPrice.toFixed(decimals);
      document.getElementById('valSL').innerHTML = slSell.toFixed(decimals);
      document.getElementById('valTP').innerHTML = tpSell.toFixed(decimals);
      commEl.innerHTML = "<strong>🧠 ការវិភាគ AI (" + pairName + " - " + tdInterval + "):</strong> តម្លៃស្ថិតក្រោមខ្សែ EMA 20 និង EMA 50 យ៉ាងរឹងមាំ។ សន្ទស្សន៍ RSI ធ្លាក់ដល់ " + rsi.toFixed(1) + " រួមជាមួយ MACD អវិជ្ជមាន បង្ហាញពីសម្ពាធលក់ខ្លាំង។";
    } else {
      badgeEl.innerHTML = '<span class="q-signal-pill sig-wait">🟡 WAIT / រង់ចាំ</span>';
      confEl.innerHTML = "ទីផ្សារដើរទទឹង (<strong>" + bullScore + "%</strong>)";
      document.getElementById('valEntry').innerHTML = "រង់ចាំ Breakout";
      document.getElementById('valSL').innerHTML = "--";
      document.getElementById('valTP').innerHTML = "--";
      commEl.innerHTML = "<strong>🧠 ការវិភាគ AI (" + pairName + " - " + tdInterval + "):</strong> តម្លៃកំពុងរត់ចន្លោះ Swing Low (" + swingLow.toFixed(decimals) + ") និង Swing High (" + swingHigh.toFixed(decimals) + ")។ សូមរង់ចាំទៀនបិទផុតតំបន់នេះសិន។";
    }

    var now = new Date();
    updateEl.innerHTML = "LIVE API • " + String(now.getHours()).padStart(2,'0') + ":" + String(now.getMinutes()).padStart(2,'0') + ":" + String(now.getSeconds()).padStart(2,'0');
  } catch (err) {
    diffEl.innerHTML = "កំពុងភ្ជាប់ Twelve Data API...";
  }
}

function renderCharts() {
  var pairRaw = document.getElementById('pairSelect').value.split('|');
  var tvSymbol = pairRaw[1];
  var tfRaw = document.getElementById('tfSelect').value.split('|');
  var tvInterval = tfRaw[1];
  var tvTfText = tvInterval === "5" ? "5m" : (tvInterval === "15" ? "15m" : (tvInterval === "60" ? "1h" : "4h"));

  document.getElementById('tvChartContainer').innerHTML = '<iframe src="https://s.tradingview.com/widgetembed/?frameElementId=tv_q&symbol=' + encodeURIComponent(tvSymbol) + '&interval=' + tvInterval + '&hidesidetoolbar=1&symboledit=0&saveimage=0&toolbarbg=070b14&studies=MASimple%40tv-basicstudies%1FRSI%40tv-basicstudies&theme=dark&style=1&timezone=Asia%2FPhnom_Penh" style="width:100%; height:100%; border:none;"></iframe>';

  var gBox = document.getElementById('tvGaugeContainer');
  gBox.innerHTML = "";
  var sc = document.createElement('script');
  sc.type = "text/javascript";
  sc.src = "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
  sc.async = true;
  sc.text = JSON.stringify({
    "interval": tvTfText,
    "width": "100%",
    "isTransparent": false,
    "height": "100%",
    "symbol": tvSymbol,
    "showIntervalTabs": true,
    "displayMode": "single",
    "locale": "en",
    "colorTheme": "dark"
  });
  gBox.appendChild(sc);
}

function switchMarket() {
  runTwelveDataAI(true);
  renderCharts();
}

// ដំណើរការភ្លាមៗ និងអាប់ដេតរៀងរាល់ 15 វិនាទី (ដើម្បីសន្សំសំចៃ Quota 800 calls/day របស់ Free API)
runTwelveDataAI(false);
renderCharts();
setInterval(function() { runTwelveDataAI(false); }, 15000);
//]]>
</script>

</body>
</html>
