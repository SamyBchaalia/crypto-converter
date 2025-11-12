import { useState, useEffect } from 'react'
import './App.css'

// Popular cryptocurrencies to support
const SUPPORTED_COINS = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum' },
  { id: 'tether', symbol: 'USDT', name: 'Tether' },
  { id: 'binancecoin', symbol: 'BNB', name: 'BNB' },
  { id: 'solana', symbol: 'SOL', name: 'Solana' },
  { id: 'ripple', symbol: 'XRP', name: 'XRP' },
  { id: 'cardano', symbol: 'ADA', name: 'Cardano' },
  { id: 'dogecoin', symbol: 'DOGE', name: 'Dogecoin' },
  { id: 'polkadot', symbol: 'DOT', name: 'Polkadot' },
  { id: 'usd-coin', symbol: 'USDC', name: 'USD Coin' },
];

function App() {
  // State for user inputs
  const [amount, setAmount] = useState('1');
  const [fromCoin, setFromCoin] = useState('bitcoin');
  const [toCoin, setToCoin] = useState('ethereum');

  // State for conversion result
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // State for coin prices
  const [prices, setPrices] = useState({});

  /**
   * Fetch current prices for all supported coins from CoinGecko API
   * CoinGecko provides free API access without requiring an API key
   */
  const fetchPrices = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get list of coin IDs to fetch
      const coinIds = SUPPORTED_COINS.map(coin => coin.id).join(',');

      // Fetch prices in USD from CoinGecko
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${coinIds}&vs_currencies=usd`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch prices');
      }

      const data = await response.json();
      setPrices(data);

      // Calculate conversion after fetching prices
      calculateConversion(data);

    } catch (err) {
      setError('Failed to fetch cryptocurrency prices. Please try again.');
      console.error('Error fetching prices:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Calculate the conversion between two cryptocurrencies
   * Uses USD as an intermediary currency for conversion
   */
  const calculateConversion = (priceData = prices) => {
    if (!priceData[fromCoin] || !priceData[toCoin]) {
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setResult(null);
      return;
    }

    // Convert: fromCoin -> USD -> toCoin
    const fromPriceUSD = priceData[fromCoin].usd;
    const toPriceUSD = priceData[toCoin].usd;

    const amountInUSD = amountNum * fromPriceUSD;
    const convertedAmount = amountInUSD / toPriceUSD;

    setResult({
      amount: convertedAmount,
      fromPriceUSD,
      toPriceUSD
    });
  };

  // Fetch prices on component mount and when coins change
  useEffect(() => {
    fetchPrices();
  }, [fromCoin, toCoin]);

  // Recalculate when amount changes
  useEffect(() => {
    if (Object.keys(prices).length > 0) {
      calculateConversion();
    }
  }, [amount]);

  /**
   * Handle amount input changes
   * Only allows valid numeric input
   */
  const handleAmountChange = (e) => {
    const value = e.target.value;
    // Allow empty string, numbers, and decimals
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  /**
   * Swap the from and to coins
   */
  const handleSwap = () => {
    setFromCoin(toCoin);
    setToCoin(fromCoin);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Crypto Converter</h1>
        <p className="subtitle">Convert between popular cryptocurrencies with live prices</p>

        <div className="converter-card">
          {/* Amount Input */}
          <div className="input-group">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="text"
              value={amount}
              onChange={handleAmountChange}
              placeholder="Enter amount"
              className="amount-input"
            />
          </div>

          {/* From Coin Selector */}
          <div className="input-group">
            <label htmlFor="from-coin">From</label>
            <select
              id="from-coin"
              value={fromCoin}
              onChange={(e) => setFromCoin(e.target.value)}
              className="coin-select"
            >
              {SUPPORTED_COINS.map(coin => (
                <option key={coin.id} value={coin.id}>
                  {coin.name} ({coin.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <button onClick={handleSwap} className="swap-button" title="Swap coins">
            ⇅
          </button>

          {/* To Coin Selector */}
          <div className="input-group">
            <label htmlFor="to-coin">To</label>
            <select
              id="to-coin"
              value={toCoin}
              onChange={(e) => setToCoin(e.target.value)}
              className="coin-select"
            >
              {SUPPORTED_COINS.map(coin => (
                <option key={coin.id} value={coin.id}>
                  {coin.name} ({coin.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Result Display */}
          <div className="result-section">
            {loading && <p className="loading">Loading prices...</p>}

            {error && <p className="error">{error}</p>}

            {result && !loading && !error && (
              <div className="result">
                <h2>{amount || '0'} {SUPPORTED_COINS.find(c => c.id === fromCoin)?.symbol} =</h2>
                <h1 className="result-amount">
                  {result.amount.toLocaleString('en-US', {
                    maximumFractionDigits: 8,
                    minimumFractionDigits: 2
                  })} {SUPPORTED_COINS.find(c => c.id === toCoin)?.symbol}
                </h1>

                <div className="price-info">
                  <p>1 {SUPPORTED_COINS.find(c => c.id === fromCoin)?.symbol} = ${result.fromPriceUSD.toLocaleString()}</p>
                  <p>1 {SUPPORTED_COINS.find(c => c.id === toCoin)?.symbol} = ${result.toPriceUSD.toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>

          {/* Refresh Button */}
          <button
            onClick={fetchPrices}
            disabled={loading}
            className="refresh-button"
          >
            {loading ? 'Refreshing...' : 'Refresh Prices'}
          </button>
        </div>

        <footer>
          <p>Powered by CoinGecko API</p>
        </footer>
      </div>
    </div>
  )
}

export default App
