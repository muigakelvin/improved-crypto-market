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