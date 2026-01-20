# CryptoTracker Design Guide

## Design Philosophy

### Visual Language
**Modern Financial Dashboard Aesthetic**: Clean, professional, and data-focused design that conveys trust and sophistication. The interface should feel like a premium trading terminal while remaining accessible to crypto newcomers.

### Color Palette
**Primary Colors**:
- **Deep Navy**: #1a1d29 (Primary background)
- **Slate Blue**: #2d3748 (Secondary background)
- **Cool Gray**: #4a5568 (Text secondary)
- **Pure White**: #ffffff (Primary text)

**Accent Colors**:
- **Crypto Green**: #00d395 (Positive changes, gains)
- **Alert Red**: #ff6b6b (Negative changes, losses)
- **Accent Blue**: #3b82f6 (Links, interactive elements)
- **Warning Amber**: #f59e0b (Alerts, notifications)

**Data Visualization Palette**:
- **Chart Primary**: #6366f1 (Main chart color)
- **Chart Secondary**: #8b5cf6 (Secondary data series)
- **Chart Tertiary**: #06b6d4 (Tertiary data series)
- **Grid Lines**: #374151 (Subtle grid for charts)

### Typography
**Primary Font**: Inter (Sans-serif)
- **Display**: Inter Bold 32px-48px (Page titles, major headings)
- **Heading**: Inter SemiBold 24px-32px (Section titles)
- **Body**: Inter Regular 16px (Main content)
- **Caption**: Inter Medium 14px (Labels, metadata)
- **Data**: Inter Mono 14px (Prices, numbers, addresses)

**Secondary Font**: JetBrains Mono (Monospace)
- **Code**: JetBrains Mono Regular 14px
- **Numbers**: JetBrains Mono Medium 16px (Price displays)

## Visual Effects

### Used Libraries
- **ECharts.js**: Advanced data visualization and interactive charts
- **Anime.js**: Smooth animations and transitions
- **p5.js**: Dynamic background effects and data particles
- **Pixi.js**: High-performance visual effects for market data
- **Splitting.js**: Text animation effects for headings
- **Typed.js**: Typewriter effects for dynamic content
- **Splide**: Smooth carousels for trending coins

### Animation Effects
**Text Effects**:
- **Typewriter Animation**: For live price updates and market data
- **Color Cycling**: For percentage changes (green/red transitions)
- **Split Letter Stagger**: For page title animations
- **Number Counter**: Animated counting for statistics

**Background Effects**:
- **Particle Network**: Subtle animated network connections
- **Data Flow**: Streaming data visualization background
- **Gradient Pulse**: Soft breathing effect on hero sections

**Interactive Effects**:
- **Hover Glow**: Subtle glow on interactive elements
- **Card Lift**: 3D lift effect on cryptocurrency cards
- **Chart Animations**: Smooth data transitions and loading states
- **Loading Shimmer**: Skeleton loading for data tables

### Header Effect
**Dynamic Market Ticker**: Horizontal scrolling ticker showing top cryptocurrency prices with real-time updates and color-coded changes.

**Navigation Glow**: Subtle backlighting on active navigation items with smooth transitions.

### Styling Approach
**Glassmorphism Elements**: Semi-transparent cards with backdrop blur for modern, layered interface design.

**Subtle Shadows**: Soft drop shadows for depth without overwhelming the data-focused interface.

**Rounded Corners**: 8px border radius for cards, 4px for buttons, creating a friendly yet professional appearance.

**Grid System**: 12-column responsive grid with consistent 24px gutters for perfect alignment.

### Data Visualization Style
**Chart Design**:
- Clean, minimal grid lines in subtle gray
- Smooth gradient fills for area charts
- High contrast for readability
- Interactive tooltips with detailed information
- Responsive design for all screen sizes

**Table Design**:
- Zebra striping for better readability
- Sortable columns with clear indicators
- Compact row height to maximize data density
- Sticky headers for easy navigation

### Mobile Considerations
**Responsive Breakpoints**:
- Desktop: 1200px+
- Tablet: 768px-1199px
- Mobile: 320px-767px

**Touch-Friendly Elements**: Minimum 44px touch targets for all interactive elements.

**Simplified Navigation**: Collapsible sidebar navigation for mobile devices.

**Optimized Charts**: Simplified chart views for smaller screens while maintaining data integrity.

# CryptoTracker Interaction Design

## Core Interactive Components

### 1. Real-Time Price Dashboard
**Main Interface**: Live cryptocurrency price listings with sortable columns
- **Price Ticker Table**: Sortable by price, market cap, volume, 24h change
- **Search & Filter**: Real-time search by coin name/symbol, filter by category (DeFi, NFT, Metaverse, etc.)
- **Favorite Toggle**: Star icon to add/remove coins from watchlist
- **Price Alerts**: Set custom price notifications with popup alerts
- **Time Range Selector**: 1H, 24H, 7D, 30D, 1Y price change views

### 2. Interactive Price Charts
**Advanced Charting Interface**: Professional trading view style charts
- **Chart Type Toggle**: Candlestick, Line, Area chart options
- **Technical Indicators**: Add/remove RSI, MACD, Bollinger Bands, Moving Averages
- **Timeframe Selector**: 1m, 5m, 15m, 1h, 4h, 1d, 1w intervals
- **Drawing Tools**: Trend lines, support/resistance levels
- **Zoom & Pan**: Mouse wheel zoom, click-drag navigation
- **Price Comparison**: Overlay multiple coins on same chart

### 3. Portfolio Manager
**Personal Investment Tracking**: Complete portfolio management system
- **Add Holdings**: Input coin, amount, purchase price, date
- **Portfolio Overview**: Total value, P&L, allocation pie chart
- **Transaction History**: Buy/sell log with editable entries
- **Performance Charts**: Portfolio value over time, individual coin performance
- **Export Data**: Download portfolio as CSV/PDF
- **Multi-Portfolio**: Create multiple portfolios (main, trading, long-term)

### 4. Market Analysis Tools
**Advanced Market Insights**: Professional trading analysis
- **Market Heatmap**: Visual representation of market performance
- **Fear & Greed Index**: Real-time market sentiment indicator
- **Top Movers**: Biggest gainers/losers with sparkline charts
- **Volume Leaders**: Highest trading volume coins
- **Market Correlation**: Compare coin performance relationships

## User Interaction Flows

### Dashboard Navigation
1. **Landing**: Overview of top cryptocurrencies with price changes
2. **Search**: Type coin name to filter results in real-time
3. **Sort**: Click column headers to sort by different metrics
4. **Details**: Click any coin to view detailed analysis page

### Portfolio Management
1. **Add Coin**: Search and select cryptocurrency from dropdown
2. **Input Details**: Enter amount, purchase price, date
3. **Track Performance**: View real-time P&L and allocation
4. **Manage Holdings**: Edit or remove existing positions

### Chart Analysis
1. **Select Coin**: Choose cryptocurrency from dropdown or table
2. **Customize View**: Select timeframe, indicators, chart type
3. **Technical Analysis**: Add drawing tools and indicators
4. **Compare Coins**: Overlay multiple cryptocurrencies

## Real-Time Features
- **Live Price Updates**: WebSocket connections for real-time price feeds
- **Price Alerts**: Browser notifications for custom price thresholds
- **Market News**: Live news feed integration
- **Social Sentiment**: Twitter/reddit sentiment analysis

## Data Persistence
- **Local Storage**: Save portfolio data, watchlists, chart preferences
- **Export/Import**: Backup portfolio data as JSON
- **Session Management**: Remember user preferences and layout

# CryptoTracker Project Outline

## File Structure

### HTML Pages (4 pages maximum)
1. **index.html** - Main Dashboard
   - Real-time cryptocurrency price listings
   - Market overview with top gainers/losers
   - Interactive search and filtering
   - Trending coins carousel
   - Market statistics summary

2. **coin-details.html** - Cryptocurrency Detail Page
   - Detailed coin information and statistics
   - Interactive price charts with technical indicators
   - Historical data visualization
   - Market sentiment analysis
   - Related coins and news

3. **portfolio.html** - Portfolio Management
   - Personal portfolio tracking interface
   - Add/remove holdings functionality
   - Portfolio performance charts
   - Asset allocation visualization
   - Transaction history log

4. **market-insights.html** - Market Analysis
   - Market heatmap visualization
   - Fear & Greed Index
   - Top movers and volume leaders
   - Market correlation analysis
   - News and social sentiment

### JavaScript Files
- **main.js** - Core application logic and data management
- **charts.js** - Chart configurations and data visualization
- **portfolio.js** - Portfolio management functionality
- **api.js** - API integration and data fetching

### Resource Files
- **resources/hero-crypto-trading.png** - Main hero image
- **resources/blockchain-network-bg.png** - Background pattern
- **resources/crypto-coins-collection.png** - Cryptocurrency icons
- **resources/dashboard-preview.png** - Dashboard preview
- **crypto_data.json** - Mock cryptocurrency data

## Page Sections and Functionality

### Index.html - Main Dashboard
1. **Navigation Bar**
   - Logo and site title
   - Navigation links to all pages
   - Search functionality
   - User account indicator

2. **Hero Section**
   - Dynamic background with particle effects
   - Market overview statistics
   - Call-to-action buttons
   - Live price ticker

3. **Market Overview**
   - Total market cap and volume
   - Bitcoin dominance percentage
   - Market sentiment indicators
   - Top categories by market cap

4. **Cryptocurrency Table**
   - Sortable price listings
   - Real-time price updates
   - Favorite/watchlist toggle
   - Quick buy/sell actions

5. **Trending Section**
   - Carousel of trending coins
   - Price change animations
   - Sparkline charts
   - Social media mentions

### Coin-details.html - Detail Page
1. **Coin Header**
   - Coin logo and basic info
   - Current price and 24h change
   - Market cap and volume
   - Add to watchlist button

2. **Price Chart Section**
   - Interactive candlestick/line charts
   - Time range selectors (1H, 24H, 7D, 30D, 1Y)
   - Technical indicators toggle
   - Drawing tools for analysis

3. **Market Data**
   - Detailed statistics table
   - Historical performance
   - Trading volume charts
   - Market dominance

4. **Analysis Tools**
   - Price prediction models
   - Sentiment analysis
   - Technical analysis summary
   - Correlation with other coins

### Portfolio.html - Portfolio Management
1. **Portfolio Summary**
   - Total portfolio value
   - Overall P&L with percentage
   - Asset allocation pie chart
   - Performance timeline

2. **Holdings Management**
   - Add new holding form
   - Current holdings table
   - Edit/remove holdings
   - Individual coin performance

3. **Transaction History**
   - Complete transaction log
   - Filter by date/type/coin
   - Export functionality
   - Transaction details modal

4. **Performance Analytics**
   - Portfolio value over time
   - Best/worst performing assets
   - Risk analysis metrics
   - Rebalancing suggestions

### Market-insights.html - Market Analysis
1. **Market Overview**
   - Heatmap of all cryptocurrencies
   - Fear & Greed Index gauge
   - Market momentum indicators
   - Global market statistics

2. **Top Movers**
   - Biggest gainers and losers
   - Volume leaders
   - New all-time highs
   - Trending social coins

3. **Analysis Tools**
   - Market correlation matrix
   - Sector performance comparison
   - Volatility analysis
   - Market cycle indicators

4. **News & Sentiment**
   - Latest crypto news feed
   - Social media sentiment
   - Influencer opinions
   - Market event calendar

## Interactive Components

### Real-time Data Updates
- WebSocket simulation for live price feeds
- Automatic table updates with animations
- Price change notifications
- Market alert system

### Chart Interactions
- Zoom and pan functionality
- Time range selection
- Indicator overlays
- Comparison tools
- Export chart images

### Portfolio Features
- Drag-and-drop asset management
- Real-time P&L calculations
- Performance tracking
- Risk assessment tools

### Search and Filtering
- Real-time coin search
- Category filtering
- Price range filters
- Market cap filters
- Advanced search options

## Technical Implementation

### Data Management
- Local storage for user preferences
- Session storage for temporary data
- Mock API responses for realistic data
- Data caching for performance

### Animation Libraries
- ECharts.js for advanced charts
- Anime.js for smooth transitions
- p5.js for background effects
- Pixi.js for high-performance visuals

### Responsive Design
- Mobile-first approach
- Flexible grid system
- Touch-friendly interactions
- Optimized chart views for mobile

### Performance Optimization
- Lazy loading for charts
- Data virtualization for large tables
- Efficient DOM updates
- Optimized asset loading
