
"use client";

import { useEffect, useRef, useState } from "react";
import {
  createChart,
  ColorType,
  CandlestickSeries,
} from "lightweight-charts";

const stocks = [
  { symbol: "RELIANCE", name: "Reliance Industries", price: "1,548.20", change: "+1.42%", positive: true },
  { symbol: "TCS", name: "Tata Consultancy", price: "3,412.80", change: "-0.64%", positive: false },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: "982.50", change: "+0.85%", positive: true },
  { symbol: "INFY", name: "Infosys", price: "1,625.40", change: "+1.12%", positive: true },
  { symbol: "ITC", name: "ITC Limited", price: "412.75", change: "-0.32%", positive: false },
];

function StockChart() {
  const chartContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartContainer.current) return;

    const chart = createChart(chartContainer.current, {
      width: chartContainer.current.clientWidth,
      height: 340,
      layout: {
        background: { type: ColorType.Solid, color: "#0b1220" },
        textColor: "#94a3b8",
      },
      grid: {
        vertLines: { color: "#172235" },
        horzLines: { color: "#172235" },
      },
      rightPriceScale: { borderColor: "#263449" },
      timeScale: { borderColor: "#263449" },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderVisible: false,
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    });

    candleSeries.setData([
      { time: "2026-12-01", open: 1450, high: 1490, low: 1435, close: 1475 },
      { time: "2026-12-02", open: 1475, high: 1510, low: 1460, close: 1495 },
      { time: "2026-12-03", open: 1495, high: 1505, low: 1450, close: 1465 },
      { time: "2026-12-04", open: 1465, high: 1480, low: 1440, close: 1470 },
      { time: "2026-12-05", open: 1470, high: 1530, low: 1460, close: 1515 },
      { time: "2026-12-08", open: 1515, high: 1545, low: 1490, close: 1525 },
      { time: "2026-12-09", open: 1525, high: 1550, low: 1505, close: 1510 },
      { time: "2026-12-10", open: 1510, high: 1565, low: 1500, close: 1548 },
    ]);

    chart.timeScale().fitContent();

    const observer = new ResizeObserver(() => {
      if (chartContainer.current) {
        chart.applyOptions({ width: chartContainer.current.clientWidth });
      }
    });

    observer.observe(chartContainer.current);

    return () => {
      observer.disconnect();
      chart.remove();
    };
  }, []);

  return <div ref={chartContainer} className="w-full" />;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [balance, setBalance] = useState(1000000);
  const [quantity, setQuantity] = useState("1");
  const [selectedStock, setSelectedStock] = useState("RELIANCE");
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState<string[]>([]);

  const buyStock = () => {
    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty <= 0) return;
    const message = `BUY ${qty} ${selectedStock}`;
    setOrders((previous) => [message, ...previous]);
  };

  const filteredStocks = stocks.filter((stock) =>
    stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
    stock.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#080e19] text-slate-200">
      <div className="flex min-h-screen">
        <aside className="hidden w-60 shrink-0 border-r border-slate-800 bg-[#0b1220] p-5 md:block">
          <div className="mb-10 text-2xl font-bold tracking-tight text-white">
            Paper<span className="text-emerald-400">Trade</span>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Workspace
          </p>

          {["Overview", "Markets", "Watchlist", "Portfolio", "Orders"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`mb-2 w-full rounded-lg px-4 py-3 text-left text-sm transition ${
                activeTab === tab
                  ? "bg-emerald-500/10 font-semibold text-emerald-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}

          <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
            <p className="text-xs text-slate-500">Trading mode</p>
            <p className="mt-2 font-semibold text-emerald-400">Demo account</p>
            <p className="mt-1 text-xs text-slate-500">Simulated prices and orders</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-5 py-5 md:px-8">
            <div>
              <h1 className="text-xl font-semibold text-white">Market Overview</h1>
              <p className="mt-1 text-xs text-slate-500">Your virtual trading terminal</p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm">
              <span className="text-slate-400">Account </span>
              <span className="font-semibold text-emerald-400">DEMO</span>
            </div>
          </header>

          <div className="space-y-6 p-5 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-[#0d1726] p-5">
                <p className="text-sm text-slate-400">Virtual balance</p>
                <p className="mt-3 text-2xl font-bold text-white">
                  ₹{balance.toLocaleString("en-IN")}
                </p>
                <p className="mt-2 text-xs text-slate-500">Starting capital: ₹10,00,000</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0d1726] p-5">
                <p className="text-sm text-slate-400">Total portfolio value</p>
                <p className="mt-3 text-2xl font-bold text-white">₹10,00,000</p>
                <p className="mt-2 text-xs text-slate-500">No positions opened yet</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0d1726] p-5">
                <p className="text-sm text-slate-400">Today's P&L</p>
                <p className="mt-3 text-2xl font-bold text-emerald-400">₹0.00</p>
                <p className="mt-2 text-xs text-slate-500">0.00% return</p>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
              <div className="min-w-0 rounded-xl border border-slate-800 bg-[#0b1220] p-5">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold text-white">RELIANCE</p>
                    <p className="text-xs text-slate-500">Reliance Industries · NSE</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-white">₹1,548.20</p>
                    <p className="text-sm text-emerald-400">+1.42%</p>
                  </div>
                </div>

                <div className="mb-4 flex gap-2">
                  {["1D", "1W", "1M", "1Y"].map((period) => (
                    <button key={period} className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300 hover:bg-emerald-500/20">
                      {period}
                    </button>
                  ))}
                </div>

                <StockChart />

                <p className="mt-3 text-center text-xs text-amber-400">
                  Illustrative sample chart · Not live market data
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0b1220] p-5">
                <h2 className="mb-4 font-semibold text-white">Place an order</h2>
                <label className="mb-2 block text-xs text-slate-400">Stock</label>
                <select
                  value={selectedStock}
                  onChange={(event) => setSelectedStock(event.target.value)}
                  className="mb-4 w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm text-white"
                >
                  {stocks.map((stock) => (
                    <option key={stock.symbol} value={stock.symbol}>{stock.symbol}</option>
                  ))}
                </select>

                <label className="mb-2 block text-xs text-slate-400">Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  className="mb-5 w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm text-white"
                />

                <button
                  onClick={buyStock}
                  className="w-full rounded-lg bg-emerald-500 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  Buy (Demo)
                </button>

                <p className="mt-3 text-center text-xs text-slate-500">
                  Orders are currently simulated.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0b1220] p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold text-white">Market Watch</h2>
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search stocks..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm sm:w-56"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-xs text-slate-500">
                    <tr>
                      <th className="pb-3">Symbol</th>
                      <th className="pb-3">Company</th>
                      <th className="pb-3 text-right">Price</th>
                      <th className="pb-3 text-right">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStocks.map((stock) => (
                      <tr key={stock.symbol} className="border-t border-slate-800">
                        <td className="py-4 font-semibold text-white">{stock.symbol}</td>
                        <td className="py-4 text-slate-400">{stock.name}</td>
                        <td className="py-4 text-right text-white">₹{stock.price}</td>
                        <td className={`py-4 text-right ${stock.positive ? "text-emerald-400" : "text-red-400"}`}>
                          {stock.change}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredStocks.length === 0 && (
                  <p className="py-5 text-center text-sm text-slate-500">No matching stocks found.</p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0b1220] p-5">
              <h2 className="mb-3 font-semibold text-white">Recent orders</h2>
              {orders.length === 0 ? (
                <p className="text-sm text-slate-500">No demo orders placed yet.</p>
              ) : (
                orders.map((order, index) => (
                  <p key={index} className="border-t border-slate-800 py-3 text-sm text-emerald-400">
                    {order} · Simulated
                  </p>
                ))
              )}
            </div>

            <p className="pb-4 text-center text-xs text-slate-600">
              PaperTrade is an educational demo. Prices and orders are simulated, not live.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
