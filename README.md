# Crypto Converter

A clean, straightforward cryptocurrency converter built with React that allows users to instantly convert between popular cryptocurrencies using live price data from the CoinGecko API.

## Features

- **Real-time Price Data**: Fetches live cryptocurrency prices from CoinGecko API
- **10 Popular Cryptocurrencies**: Supports Bitcoin, Ethereum, Tether, BNB, Solana, XRP, Cardano, Dogecoin, Polkadot, and USD Coin
- **Instant Conversion**: See converted values in real-time as you type
- **Clean Interface**: Modern, user-friendly design with smooth animations
- **Swap Functionality**: Quickly swap between from/to currencies
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Price Information**: Displays current USD prices for selected cryptocurrencies

## Tech Stack

- **React** 18.x - UI library
- **Vite** - Build tool and development server
- **CoinGecko API** - Live cryptocurrency price data (no API key required)
- **CSS3** - Modern styling with CSS variables and animations

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16.x or higher)
- **npm** (comes with Node.js)

## Setup Instructions

### 1. Navigate to the project directory

```bash
cd crypto-converter
```

### 2. Install dependencies

```bash
npm install
```

This will install all necessary dependencies including React and Vite.

## Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will start at `http://localhost:5173` (default Vite port). The page will automatically reload when you make changes to the code.

You should see output similar to:
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open your browser and navigate to the URL shown in the terminal.

### Production Build

To create an optimized production build:

```bash
npm run build
```

This generates a `dist` folder with optimized static files ready for deployment.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## How to Use

1. **Enter Amount**: Type the amount you want to convert in the "Amount" field
2. **Select Source Cryptocurrency**: Choose the cryptocurrency you're converting from in the "From" dropdown
3. **Select Target Cryptocurrency**: Choose the cryptocurrency you're converting to in the "To" dropdown
4. **View Result**: The converted amount appears instantly below, along with current USD prices
5. **Swap Currencies**: Click the swap button (⇅) to quickly switch between from/to currencies
6. **Refresh Prices**: Click "Refresh Prices" to fetch the latest exchange rates

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/crypto-converter",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```js
export default defineConfig({
  plugins: [react()],
  base: '/crypto-converter/'
})
```

4. Deploy:
```bash
npm run deploy
```

## Project Structure

```
crypto-converter/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main application component
│   ├── App.css         # Application styles
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Project dependencies and scripts
├── vite.config.js      # Vite configuration
└── README.md           # This file
```

## Adding or Removing Cryptocurrencies

To modify the list of supported cryptocurrencies, edit the `SUPPORTED_COINS` array in `src/App.jsx`:

```javascript
const SUPPORTED_COINS = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin' },
  // Add more coins here
];
```

Find cryptocurrency IDs at: https://api.coingecko.com/api/v3/coins/list

## API Information

This application uses the free CoinGecko API:
- **Endpoint**: `https://api.coingecko.com/api/v3/simple/price`
- **Rate Limit**: 10-30 calls/minute (free tier)
- **No API Key Required**: Perfect for development and small projects
- **Documentation**: https://www.coingecko.com/en/api/documentation

## Performance

- **Load Time**: ~2 seconds for initial price fetch
- **Conversion Speed**: Instant (client-side calculation)
- **Bundle Size**: ~150KB (minified + gzipped)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### API Rate Limiting
If you see errors about rate limiting, wait a minute before refreshing prices again. The CoinGecko free API has rate limits of 10-30 calls per minute.

### CORS Errors
The CoinGecko API supports CORS, so you shouldn't see CORS errors. If you do, make sure you're making requests from `localhost` or a deployed domain.

### Port Already in Use
If port 5173 is already in use, Vite will automatically try the next available port. Check the terminal output for the actual port being used.

## Future Enhancements

Potential features for future versions:
- Historical price charts
- Favorite currency pairs
- Currency search/filtering
- Additional cryptocurrencies
- Conversion history
- Multiple currency conversions simultaneously
- Dark/light theme toggle
- Price alerts

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- [CoinGecko API](https://www.coingecko.com/) for providing free cryptocurrency price data
- [React](https://react.dev/) for the UI framework
- [Vite](https://vitejs.dev/) for the lightning-fast build tool

## Contact

For questions or feedback, please open an issue on the project repository.
