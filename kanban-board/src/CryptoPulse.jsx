import React, { useState, useEffect, useMemo } from 'react';

// Custom Hook to isolate the "functional" logic of fetching
const useCryptoData = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        // Simulating a real API call (e.g., CoinGecko or Binance)
        const response = [
          { id: 'btc', name: 'Bitcoin', price: 64000 + Math.random() * 100, change: 2.5 },
          { id: 'eth', name: 'Ethereum', price: 3400 + Math.random() * 50, change: -1.2 },
          { id: 'sol', name: 'Solana', price: 140 + Math.random() * 10, change: 5.8 },
        ];
        setData(response);
      } catch (err) {
        setError("Failed to sync market.");
      }
    };

    const interval = setInterval(fetchPrices, 3000); // Poll every 3 seconds
    fetchPrices();

    return () => clearInterval(interval); // CRITICAL: Functional Cleanup
  }, []);

  return { data, error };
};

export default function CryptoPulse() {
  const { data, error } = useCryptoData();
  const [searchTerm, setSearchTerm] = useState("");

  // useMemo: Only re-filter if data or searchTerm changes
  const filteredCoins = useMemo(() => {
    return data.filter(coin => 
      coin.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  return (
    <div className="min-h-screen bg-[#080808] p-12 text-slate-200">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">MARKET PULSE</h1>
            <p className="text-slate-500 font-mono text-sm">Status: <span className="text-emerald-400 animate-pulse">● Live Feed</span></p>
          </div>
          <input 
            type="text"
            placeholder="Search assets..."
            className="bg-white/5 border border-white/10 rounded-full px-6 py-2 focus:outline-none focus:border-blue-500 transition-all backdrop-blur-md"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </header>

        {error && <div className="p-4 bg-red-500/20 text-red-400 rounded-xl border border-red-500/50">{error}</div>}

        <div className="grid gap-4">
          {filteredCoins.map(coin => (
            <div key={coin.id} className="bg-white/5 backdrop-blur-lg border border-white/5 p-5 rounded-2xl flex justify-between items-center hover:bg-white/10 transition-all group">
              <div>
                <h3 className="text-lg font-bold text-white">{coin.name}</h3>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{coin.id}</span>
              </div>
              <div className="text-right">
                <p className="text-xl font-mono text-white">${coin.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                <p className={`text-sm ${coin.change > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {coin.change > 0 ? '+' : ''}{coin.change}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}