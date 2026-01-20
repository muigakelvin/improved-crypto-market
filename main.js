// CryptoTracker Main JavaScript File

// Cryptocurrency data
const cryptoData = [
    {
        id: "bitcoin",
        name: "Bitcoin",
        symbol: "BTC",
        rank: 1,
        price: 84367.24,
        marketCap: 1843603936670,
        volume24h: 45678901234,
        change24h: 2.34,
        change7d: 8.92,
        circulatingSupply: 21876543,
        totalSupply: 21000000,
        maxSupply: 21000000,
        category: "Layer 1",
        tags: ["Store of Value", "Digital Gold", "Peer-to-Peer"],
        sparkline: [82000, 83500, 84100, 83800, 84400, 84367]
    },
    {
        id: "ethereum",
        name: "Ethereum",
        symbol: "ETH",
        rank: 2,
        price: 3245.67,
        marketCap: 389949180272,
        volume24h: 23456789012,
        change24h: 1.87,
        change7d: 5.43,
        circulatingSupply: 120345678,
        totalSupply: 120345678,
        maxSupply: null,
        category: "Smart Contract Platform",
        tags: ["Smart Contracts", "DeFi", "NFTs", "DApps"],
        sparkline: [3180, 3210, 3230, 3220, 3250, 3245]
    },
    {
        id: "tether",
        name: "Tether USDt",
        symbol: "USDT",
        rank: 3,
        price: 1.00,
        marketCap: 98765432109,
        volume24h: 65432109876,
        change24h: 0.01,
        change7d: -0.02,
        circulatingSupply: 98765432109,
        totalSupply: 98765432109,
        maxSupply: null,
        category: "Stablecoin",
        tags: ["Stablecoin", "USD Pegged", "Payment"],
        sparkline: [1.00, 1.00, 1.00, 1.00, 1.00, 1.00]
    },
    {
        id: "binance-coin",
        name: "BNB",
        symbol: "BNB",
        rank: 4,
        price: 612.34,
        marketCap: 87654321098,
        volume24h: 1234567890,
        change24h: -1.23,
        change7d: 3.45,
        circulatingSupply: 143274567,
        totalSupply: 200000000,
        maxSupply: 200000000,
        category: "Exchange Token",
        tags: ["Exchange Token", "Utility Token", "Binance"],
        sparkline: [620, 618, 615, 614, 613, 612]
    },
    {
        id: "solana",
        name: "Solana",
        symbol: "SOL",
        rank: 5,
        price: 198.45,
        marketCap: 76543210987,
        volume24h: 3456789012,
        change24h: 4.56,
        change7d: 12.78,
        circulatingSupply: 386543210,
        totalSupply: 533451234,
        maxSupply: null,
        category: "Layer 1",
        tags: ["High Speed", "Low Fees", "DeFi", "NFTs"],
        sparkline: [185, 190, 195, 192, 196, 198]
    },
    {
        id: "xrp",
        name: "XRP",
        symbol: "XRP",
        rank: 6,
        price: 0.89,
        marketCap: 65432109876,
        volume24h: 2345678901,
        change24h: -2.34,
        change7d: 1.56,
        circulatingSupply: 73456789012,
        totalSupply: 100000000000,
        maxSupply: 100000000000,
        category: "Payment Token",
        tags: ["Cross Border Payments", "Banking", "Ripple"],
        sparkline: [0.91, 0.90, 0.89, 0.88, 0.89, 0.89]
    },
    {
        id: "cardano",
        name: "Cardano",
        symbol: "ADA",
        rank: 7,
        price: 0.76,
        marketCap: 54321098765,
        volume24h: 1234567890,
        change24h: 1.23,
        change7d: 4.32,
        circulatingSupply: 71456789012,
        totalSupply: 45000000000,
        maxSupply: 45000000000,
        category: "Layer 1",
        tags: ["Proof of Stake", "Academic Research", "Smart Contracts"],
        sparkline: [0.74, 0.75, 0.75, 0.76, 0.76, 0.76]
    },
    {
        id: "dogecoin",
        name: "Dogecoin",
        symbol: "DOGE",
        rank: 8,
        price: 0.34,
        marketCap: 43210987654,
        volume24h: 987654321,
        change24h: 6.78,
        change7d: 15.23,
        circulatingSupply: 127109876543,
        totalSupply: 127109876543,
        maxSupply: null,
        category: "Meme Coin",
        tags: ["Meme", "Community", "Tipping"],
        sparkline: [0.31, 0.32, 0.33, 0.33, 0.34, 0.34]
    },
    {
        id: "avalanche",
        name: "Avalanche",
        symbol: "AVAX",
        rank: 9,
        price: 45.67,
        marketCap: 32109876543,
        volume24h: 876543210,
        change24h: 3.45,
        change7d: 7.89,
        circulatingSupply: 703456789,
        totalSupply: 720000000,
        maxSupply: 720000000,
        category: "Layer 1",
        tags: ["High Throughput", "DeFi", "Subnets"],
        sparkline: [43, 44, 44, 45, 45, 45]
    },
    {
        id: "chainlink",
        name: "Chainlink",
        symbol: "LINK",
        rank: 10,
        price: 21.34,
        marketCap: 21098765432,
        volume24h: 765432109,
        change24h: 2.89,
        change7d: 6.54,
        circulatingSupply: 987654321,
        totalSupply: 1000000000,
        maxSupply: 1000000000,
        category: "Oracle",
        tags: ["Oracle", "Data Feeds", "DeFi"],
        sparkline: [20.5, 20.8, 21.0, 21.1, 21.2, 21.34]
    },
    {
        id: "uniswap",
        name: "Uniswap",
        symbol: "UNI",
        rank: 11,
        price: 5.72,
        marketCap: 3610000000,
        volume24h: 419000000,
        change24h: 1.15,
        change7d: 4.32,
        circulatingSupply: 630330000,
        totalSupply: 1000000000,
        maxSupply: 1000000000,
        category: "DeFi",
        tags: ["DEX", "Governance", "AMM"],
        sparkline: [5.6, 5.65, 5.68, 5.7, 5.71, 5.72]
    },
    {
        id: "aave",
        name: "AAVE",
        symbol: "AAVE",
        rank: 12,
        price: 201.63,
        marketCap: 3080000000,
        volume24h: 5525000000,
        change24h: 4.12,
        change7d: 8.76,
        circulatingSupply: 15280000,
        totalSupply: 16000000,
        maxSupply: 16000000,
        category: "DeFi",
        tags: ["Lending", "Borrowing", "Flash Loans"],
        sparkline: [195, 197, 199, 200, 201, 201.63]
    },
    {
        id: "polygon",
        name: "Polygon",
        symbol: "MATIC",
        rank: 13,
        price: 1.23,
        marketCap: 19876543210,
        volume24h: 654321098,
        change24h: 2.45,
        change7d: 5.67,
        circulatingSupply: 16123456789,
        totalSupply: 10000000000,
        maxSupply: 10000000000,
        category: "Layer 2",
        tags: ["Scaling", "Ethereum", "DeFi"],
        sparkline: [1.20, 1.21, 1.22, 1.22, 1.23, 1.23]
    },
    {
        id: "polkadot",
        name: "Polkadot",
        symbol: "DOT",
        rank: 14,
        price: 8.91,
        marketCap: 18765432109,
        volume24h: 543210987,
        change24h: 1.67,
        change7d: 3.21,
        circulatingSupply: 2109876543,
        totalSupply: 1400000000,
        maxSupply: null,
        category: "Layer 1",
        tags: ["Interoperability", "Parachains", "Web3"],
        sparkline: [8.7, 8.8, 8.85, 8.88, 8.9, 8.91]
    },
    {
        id: "litecoin",
        name: "Litecoin",
        symbol: "LTC",
        rank: 15,
        price: 98.76,
        marketCap: 17654321098,
        volume24h: 432109876,
        change24h: -0.89,
        change7d: 2.34,
        circulatingSupply: 178765432,
        totalSupply: 84000000,
        maxSupply: 84000000,
        category: "Payment Token",
        tags: ["Digital Silver", "Fast Transactions", "Payments"],
        sparkline: [99.5, 99.2, 99.0, 98.9, 98.8, 98.76]
    },
    {
        id: "stellar",
        name: "Stellar",
        symbol: "XLM",
        rank: 16,
        price: 0.45,
        marketCap: 16543210987,
        volume24h: 321098765,
        change24h: 1.45,
        change7d: 3.67,
        circulatingSupply: 36754321098,
        totalSupply: 50000000000,
        maxSupply: null,
        category: "Payment Token",
        tags: ["Cross Border Payments", "Financial Inclusion", "IBM Partnership"],
        sparkline: [0.44, 0.44, 0.45, 0.45, 0.45, 0.45]
    },
    {
        id: "vechain",
        name: "VeChain",
        symbol: "VET",
        rank: 17,
        price: 0.12,
        marketCap: 15432109876,
        volume24h: 210987654,
        change24h: 3.21,
        change7d: 7.45,
        circulatingSupply: 128654321098,
        totalSupply: 86753090000,
        maxSupply: 86753090000,
        category: "Supply Chain",
        tags: ["Supply Chain", "IoT", "Enterprise"],
        sparkline: [0.11, 0.115, 0.118, 0.119, 0.12, 0.12]
    },
    {
        id: "filecoin",
        name: "Filecoin",
        symbol: "FIL",
        rank: 18,
        price: 8.34,
        marketCap: 14321098765,
        volume24h: 198765432,
        change24h: 2.67,
        change7d: 5.89,
        circulatingSupply: 1716543210,
        totalSupply: 2000000000,
        maxSupply: 2000000000,
        category: "Storage",
        tags: ["Decentralized Storage", "IPFS", "Data Storage"],
        sparkline: [8.1, 8.2, 8.25, 8.3, 8.32, 8.34]
    },
    {
        id: "tron",
        name: "TRON",
        symbol: "TRX",
        rank: 19,
        price: 0.23,
        marketCap: 13210987654,
        volume24h: 876543210,
        change24h: 1.78,
        change7d: 4.23,
        circulatingSupply: 57432109876,
        totalSupply: 100000000000,
        maxSupply: null,
        category: "Layer 1",
        tags: ["Entertainment", "Content Creation", "High TPS"],
        sparkline: [0.22, 0.225, 0.228, 0.229, 0.23, 0.23]
    },
    {
        id: "uniswap",
        name: "Uniswap",
        symbol: "UNI",
        rank: 20,
        price: 5.72,
        marketCap: 3610000000,
        volume24h: 419000000,
        change24h: 1.15,
        change7d: 4.32,
        circulatingSupply: 630330000,
        totalSupply: 1000000000,
        maxSupply: 1000000000,
        category: "DeFi",
        tags: ["DEX", "Governance", "AMM"],
        sparkline: [5.6, 5.65, 5.68, 5.7, 5.71, 5.72]
    }
];

// Global variables
let currentData = [...cryptoData];
let watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
let sortDirection = 'desc';
let currentSort = 'marketCap';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    initTypewriter();
    initParticleBackground();
    populateCryptoTable();
    initTrendingCarousel();
    initSearchFunctionality();
    initSortingFunctionality();
    initRealTimeUpdates();
    initScrollAnimations();
}

// Typewriter effect for hero text
function initTypewriter() {
    const typed = new Typed('#typed-text', {
        strings: [
            'Track Crypto Markets',
            'Manage Your Portfolio',
            'Analyze Market Trends',
            'Real-time Data'
        ],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
}

// Particle background animation
function initParticleBackground() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    
    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1,
            opacity: Math.random() * 0.5 + 0.2
        };
    }
    
    function initParticles() {
        particles = [];
        for (let i = 0; i < 50; i++) {
            particles.push(createParticle());
        }
    }
    
    function updateParticles() {
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;
        });
    }
    
    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(59, 130, 246, ${particle.opacity})`;
            ctx.fill();
        });
        
        // Draw connections
        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 * (1 - distance / 100)})`;
                    ctx.stroke();
                }
            });
        });
    }
    
    function animate() {
        updateParticles();
        drawParticles();
        requestAnimationFrame(animate);
    }
    
    resizeCanvas();
    initParticles();
    animate();
    
    window.addEventListener('resize', () => {
        resizeCanvas();
        initParticles();
    });
}

// Populate cryptocurrency table
function populateCryptoTable() {
    const tbody = document.getElementById('cryptoTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    currentData.forEach((coin, index) => {
        const row = document.createElement('tr');
        row.className = 'table-row border-b border-gray-700';
        
        const changeClass = coin.change24h >= 0 ? 'crypto-green' : 'crypto-red';
        const changeSymbol = coin.change24h >= 0 ? '+' : '';
        
        const isInWatchlist = watchlist.includes(coin.id);
        
        row.innerHTML = `
            <td class="py-4 px-2">${coin.rank}</td>
            <td class="py-4 px-2">
                <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-xs font-bold">
                        ${coin.symbol.substring(0, 2)}
                    </div>
                    <div>
                        <div class="font-semibold">${coin.name}</div>
                        <div class="text-gray-400 text-sm">${coin.symbol}</div>
                    </div>
                </div>
            </td>
            <td class="py-4 px-2 text-right mono font-semibold">
                $${coin.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </td>
            <td class="py-4 px-2 text-right ${changeClass} mono font-semibold">
                ${changeSymbol}${coin.change24h.toFixed(2)}%
            </td>
            <td class="py-4 px-2 text-right mono">
                $${(coin.marketCap / 1000000000).toFixed(2)}B
            </td>
            <td class="py-4 px-2 text-right mono">
                $${(coin.volume24h / 1000000000).toFixed(2)}B
            </td>
            <td class="py-4 px-2 text-center">
                <canvas id="sparkline-${coin.id}" class="sparkline"></canvas>
            </td>
            <td class="py-4 px-2 text-center">
                <div class="flex space-x-2 justify-center">
                    <button onclick="toggleWatchlist('${coin.id}')" 
                            class="p-2 rounded-lg hover:bg-gray-700 transition-colors ${isInWatchlist ? 'crypto-amber' : 'text-gray-400'}">
                        ★
                    </button>
                    <button onclick="viewCoinDetails('${coin.id}')" 
                            class="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition-colors">
                        View
                    </button>
                </div>
            </td>
        `;
        
        tbody.appendChild(row);
        
        // Draw sparkline chart
        setTimeout(() => {
            drawSparkline(coin);
        }, 100);
    });
    
    // Animate table rows
    anime({
        targets: '.table-row',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(50),
        duration: 600,
        easing: 'easeOutQuart'
    });
}

// Draw sparkline chart
function drawSparkline(coin) {
    const canvas = document.getElementById(`sparkline-${coin.id}`);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = 100;
    const height = canvas.height = 40;
    
    const data = coin.sparkline;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;
    
    ctx.clearRect(0, 0, width, height);
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, coin.change24h >= 0 ? 'rgba(0, 211, 149, 0.3)' : 'rgba(255, 107, 107, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    
    // Draw area chart
    ctx.beginPath();
    ctx.moveTo(0, height);
    
    data.forEach((value, index) => {
        const x = (index / (data.length - 1)) * width;
        const y = height - ((value - min) / range) * height * 0.8;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Draw line
    ctx.beginPath();
    data.forEach((value, index) => {
        const x = (index / (data.length - 1)) * width;
        const y = height - ((value - min) / range) * height * 0.8;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.strokeStyle = coin.change24h >= 0 ? '#00d395' : '#ff6b6b';
    ctx.lineWidth = 2;
    ctx.stroke();
}

// Initialize trending carousel
function initTrendingCarousel() {
    const trendingCoins = cryptoData.slice(0, 8);
    const carouselList = document.getElementById('trendingList');
    
    if (!carouselList) return;
    
    trendingCoins.forEach(coin => {
        const slide = document.createElement('li');
        slide.className = 'splide__slide';
        
        const changeClass = coin.change24h >= 0 ? 'crypto-green' : 'crypto-red';
        const changeSymbol = coin.change24h >= 0 ? '+' : '';
        
        slide.innerHTML = `
            <div class="glass-effect p-6 rounded-xl mx-2 hover-glow cursor-pointer" onclick="viewCoinDetails('${coin.id}')">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-3">
                        <div class="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-sm font-bold">
                            ${coin.symbol.substring(0, 2)}
                        </div>
                        <div>
                            <h4 class="font-semibold">${coin.name}</h4>
                            <p class="text-gray-400 text-sm">${coin.symbol}</p>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="mono font-semibold">$${coin.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        <p class="${changeClass} text-sm mono">${changeSymbol}${coin.change24h.toFixed(2)}%</p>
                    </div>
                </div>
                <canvas id="trending-sparkline-${coin.id}" class="w-full h-16"></canvas>
            </div>
        `;
        
        carouselList.appendChild(slide);
        
        // Draw trending sparkline
        setTimeout(() => {
            drawTrendingSparkline(coin);
        }, 100);
    });
    
    // Initialize Splide carousel
    const splide = new Splide('#trendingCarousel', {
        type: 'loop',
        perPage: 4,
        perMove: 1,
        gap: '1rem',
        autoplay: true,
        interval: 3000,
        breakpoints: {
            1024: { perPage: 3 },
            768: { perPage: 2 },
            640: { perPage: 1 }
        }
    });
    
    splide.mount();
}

// Draw trending sparkline (larger version)
function drawTrendingSparkline(coin) {
    const canvas = document.getElementById(`trending-sparkline-${coin.id}`);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = 64;
    
    const data = coin.sparkline;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;
    
    ctx.clearRect(0, 0, width, height);
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, coin.change24h >= 0 ? 'rgba(0, 211, 149, 0.3)' : 'rgba(255, 107, 107, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    
    // Draw area chart
    ctx.beginPath();
    ctx.moveTo(0, height);
    
    data.forEach((value, index) => {
        const x = (index / (data.length - 1)) * width;
        const y = height - ((value - min) / range) * height * 0.8;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Draw line
    ctx.beginPath();
    data.forEach((value, index) => {
        const x = (index / (data.length - 1)) * width;
        const y = height - ((value - min) / range) * height * 0.8;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.strokeStyle = coin.change24h >= 0 ? '#00d395' : '#ff6b6b';
    ctx.lineWidth = 3;
    ctx.stroke();
}

// Search functionality
function initSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        
        if (query === '') {
            currentData = [...cryptoData];
        } else {
            currentData = cryptoData.filter(coin => 
                coin.name.toLowerCase().includes(query) ||
                coin.symbol.toLowerCase().includes(query) ||
                coin.category.toLowerCase().includes(query)
            );
        }
        
        populateCryptoTable();
    });
}

// Sorting functionality
function initSortingFunctionality() {
    const sortByPrice = document.getElementById('sortByPrice');
    const sortByChange = document.getElementById('sortByChange');
    const sortByVolume = document.getElementById('sortByVolume');
    
    if (sortByPrice) {
        sortByPrice.addEventListener('click', () => sortData('price'));
    }
    if (sortByChange) {
        sortByChange.addEventListener('click', () => sortData('change24h'));
    }
    if (sortByVolume) {
        sortByVolume.addEventListener('click', () => sortData('volume24h'));
    }
}

// Sort data function
function sortData(field) {
    if (currentSort === field) {
        sortDirection = sortDirection === 'desc' ? 'asc' : 'desc';
    } else {
        sortDirection = 'desc';
        currentSort = field;
    }
    
    currentData.sort((a, b) => {
        let aValue = a[field];
        let bValue = b[field];
        
        if (field === 'marketCap') {
            aValue = a.marketCap;
            bValue = b.marketCap;
        }
        
        if (sortDirection === 'desc') {
            return bValue - aValue;
        } else {
            return aValue - bValue;
        }
    });
    
    populateCryptoTable();
}

// Real-time updates simulation
function initRealTimeUpdates() {
    setInterval(() => {
        // Simulate price updates
        cryptoData.forEach(coin => {
            const change = (Math.random() - 0.5) * 0.02; // ±1% change
            coin.price *= (1 + change);
            coin.change24h += (Math.random() - 0.5) * 0.1;
            
            // Update sparkline data
            coin.sparkline.shift();
            coin.sparkline.push(coin.price);
        });
        
        // Update table if showing real-time data
        if (document.getElementById('cryptoTableBody')) {
            populateCryptoTable();
        }
    }, 5000); // Update every 5 seconds
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [30, 0],
                    duration: 800,
                    easing: 'easeOutQuart'
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animation
    document.querySelectorAll('.glass-effect').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Utility functions
function formatNumber(num) {
    if (num >= 1e9) {
        return (num / 1e9).toFixed(2) + 'B';
    } else if (num >= 1e6) {
        return (num / 1e6).toFixed(2) + 'M';
    } else if (num >= 1e3) {
        return (num / 1e3).toFixed(2) + 'K';
    }
    return num.toFixed(2);
}

function toggleWatchlist(coinId) {
    const index = watchlist.indexOf(coinId);
    if (index > -1) {
        watchlist.splice(index, 1);
    } else {
        watchlist.push(coinId);
    }
    
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    populateCryptoTable();
    
    // Show notification
    showNotification(
        index > -1 ? 'Removed from watchlist' : 'Added to watchlist',
        index > -1 ? 'warning' : 'success'
    );
}

function viewCoinDetails(coinId) {
    // Store selected coin in localStorage
    const coin = cryptoData.find(c => c.id === coinId);
    localStorage.setItem('selectedCoin', JSON.stringify(coin));
    
    // Navigate to coin details page
    window.location.href = 'coin-details.html';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg text-white transition-all duration-300 transform translate-x-full`;
    
    switch (type) {
        case 'success':
            notification.classList.add('bg-green-600');
            break;
        case 'warning':
            notification.classList.add('bg-yellow-600');
            break;
        case 'error':
            notification.classList.add('bg-red-600');
            break;
        default:
            notification.classList.add('bg-blue-600');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function scrollToMarket() {
    const marketSection = document.getElementById('market');
    if (marketSection) {
        marketSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Export functions for global access
window.toggleWatchlist = toggleWatchlist;
window.viewCoinDetails = viewCoinDetails;
window.scrollToMarket = scrollToMarket;