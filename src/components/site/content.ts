/** All page content in one place. Facts come from Isar's resumes, repositories and research reports. */
const play = 'https://play.google.com/store/apps/details?id=';
export interface Link { label: string; href: string }

export const email = 'isar786ahmad@gmail.com';

export const chapters: { when: string; title: string; text: string; link?: [label: string, href: string] }[] = [
  { when: '2020', title: 'Electronics student', text: 'I joined Aliah University in Kolkata to study electronics and communication engineering.' },
  { when: 'March 2023', title: 'A stopwatch', text: 'I put a small Android stopwatch app on GitHub.', link: ['See the code', 'https://github.com/isar-hub/Stop-Watch'] },
  { when: 'April 2023', title: 'First job, still in college', text: 'One month later I was an Android developer at Nashbud, building posts, video uploads and stories for a social app.', link: ['Visit Nashbud', 'https://nashbud.com/'] },
  { when: '2024', title: 'Degree done, whole products', text: 'I moved to Redcat and built complete systems: the app, the server and the database behind it.' },
  { when: '2025', title: 'Code meets the market', text: 'At Fractal Street I built live market-data systems and led 5 engineers.', link: ['Visit Fractal Street', 'https://fractalstreet.com/'] },
  { when: '2026', title: 'CTO', text: 'I lead engineering at OmniMarketX, a prediction-market platform, from first version to public launch.', link: ['Visit OmniMarketX', 'https://www.omnimarketx.com/'] },
];

export const services = [
  { title: 'Trading and market-data platforms', text: 'Live price feeds, scanners, backtesting, paper trading, trade journals and order handling.', proof: 'Done at Fractal Street and OmniMarketX, and in ORVEX.' },
  { title: 'Real-time backends', text: 'APIs, WebSockets, event pipelines, databases, payments and cloud deployment.', proof: 'Go, Python and Node.js, running on AWS and Google Cloud.' },
  { title: 'Mobile and web apps', text: 'Android, iPhone and web apps, with the admin panel and server behind them.', proof: 'Wali Enterprises and FlashRide are live in the stores.' },
  { title: 'Technical leadership', text: 'Architecture, roadmap, code reviews, releases and leading a team of engineers.', proof: 'CTO at OmniMarketX. Led 5 engineers at Fractal Street.' },
];

export const jobs = [
  {
    company: 'OmniMarketX', role: 'Chief Technology Officer', dates: 'April 2026 to now',
    points: [
      'Lead technology for a prediction-market platform, from first version to public launch.',
      'Own the full life of a trade: markets, orders, positions, pricing, settlement and payout.',
      'Build backend services in Go, Python and Node.js, with PostgreSQL, Redis and WebSockets.',
      'Lead the wallet, sign-in, identity-check, deposit and payment integrations.',
      'Set architecture standards, and run design reviews, code reviews and releases.',
    ],
  },
  {
    company: 'Fractal Street', role: 'Senior Software Engineer, Quant Engineer', dates: 'April 2025 to April 2026',
    points: [
      'Led 5 engineers, from system design and sprint planning to production.',
      'Built the event-driven system that collects, stores and streams market data, with Kafka, FastAPI and AWS.',
      'Built live price streams that send each client only what they need, with profit and loss, win rate and drawdown.',
      'Built the data pipelines behind research, backtesting and paper trading.',
      'Owned deployment, scaling, monitoring and production incidents.',
    ],
  },
  {
    company: 'Redcat Hospitality', role: 'Android Developer', dates: 'July 2024 to March 2025',
    points: [
      'Built a stock and sales app with barcode scanning, which cut manual entry by 80%.',
      'Built a staff attendance system with GPS check-in, leave requests and notifications.',
      'Built the Node.js and MongoDB servers behind them.',
    ],
  },
  {
    company: 'Nashbud', role: 'Android Developer', dates: 'April 2023 to July 2024',
    points: [
      'Built posts, video uploads and stories for a social app, in Java and Kotlin.',
      'Worked on backend integration, debugging and production releases.',
    ],
  },
];

export const projects = [
  {
    name: 'FlashRide', look: 'flashride',
    screens: [
      { src: '/site/flashride-home.webp', alt: 'FlashRide home screen with pickup and destination' },
      { src: '/site/flashride-rides.webp', alt: 'FlashRide ride history with status filter' },
    ],
    problem: 'A ride company needed one app for riders and another for drivers, always in agreement about the same trip.',
    did: 'I worked on both apps up to release: live GPS tracking, driver matching, wallets, Google Maps routes and automatic fares.',
    result: 'Both apps are live on Google Play.',
    links: [{ label: 'Rider app', href: `${play}com.flashride.mightyrider` }, { label: 'Driver app', href: `${play}com.isar.flashride_driver` }] as Link[],
  },
  {
    name: 'Wali Enterprises', look: 'wali',
    screens: [
      { src: '/site/wali-track.webp', alt: 'Wali Enterprises order tracking screen' },
      { src: '/site/wali-pay.webp', alt: 'Wali Enterprises online payment screen' },
    ],
    problem: 'A cosmetics business wanted to sell through its own app.',
    did: 'I delivered the Android and iPhone apps and the server: products, orders, Razorpay payments, role-based admin panel and automatic deployment.',
    result: 'Live on Google Play and the App Store. I kept improving it for more than a year after the first version.',
    links: [{ label: 'Android', href: `${play}com.isar.waliEnterprises` }, { label: 'iPhone', href: 'https://apps.apple.com/us/app/wali-enterprises/id6743793702' }] as Link[],
  },
];

export const rounds = [
  { name: 'Rankings and company events', tests: 34, passed: 11 },
  { name: 'Dips, breakouts and sharp falls', tests: 19, passed: 2 },
  { name: 'Wider rankings, NIFTY timing, correlation', tests: 120, passed: 32 },
];

export const briefs = ['A trading platform', 'A mobile app', 'A web app', 'A backend', 'Something else'];

export const steps = [
  { title: 'Idea', text: 'Write down why it should work.' },
  { title: 'Rules', text: 'Turn it into exact rules that cannot be changed later.' },
  { title: 'Backtest', text: 'Run it on past data, with costs and pass marks set first.' },
  { title: 'Paper trade', text: 'Follow it live with no real money.' },
  { title: 'Order', text: 'Risk checks run, then a person approves it.' },
];

export const tools = [
  { name: 'Trading journal', text: 'Imports trades from the Dhan broker and reports win rate and profit and loss.' },
  { name: 'Auto Entry', text: 'A Go engine that follows live Kalshi prediction-market prices, with paper trading.' },
  { name: 'Gold strategy research', text: '8,688 settings tested on gold prices from 2020 to 2026.' },
  { name: 'NIFTY opening-range research', text: 'Breakout tests on the first minutes of the trading day, with custom TradingView indicators.' },
];

export const promises = [
  { title: 'I test before I trust', text: 'I threw out 128 of my own 173 trading tests because the evidence was not good enough. Your product gets the same honesty.' },
  { title: 'I plan for failure', text: 'When a broker does not answer, ORVEX checks before it acts, so an order is never sent blindly twice.' },
  { title: 'I stay after launch', text: 'The first Wali Enterprises code was written in December 2024. I was still improving it in July 2026.' },
];

export const skills = [
  { area: 'Languages', items: 'Go, Python, TypeScript, JavaScript, Java, Kotlin, Dart, SQL, C++' },
  { area: 'Backend', items: 'FastAPI, Go Fiber, Node.js, Express, WebSockets, REST APIs' },
  { area: 'Data', items: 'Kafka, Redis, PostgreSQL, MongoDB, MySQL, SQLite, Pandas, NumPy' },
  { area: 'Apps', items: 'React, Next.js, Flutter, Android, Electron' },
  { area: 'Cloud', items: 'AWS, Google Cloud, Docker, Nginx, GitHub Actions, Linux' },
  { area: 'Education', items: 'B.Tech, Electronics and Communication Engineering, Aliah University, 2020 to 2024' },
];

const github = 'https://github.com/isar-hub/';
export interface SmallProject { name: string; year: string; text: string; made: string; href?: string }

/** Shown on /small-projects/, newest first. */
export const smallProjects: SmallProject[] = [
  { name: 'Crypto strategy tester', year: '2026', text: 'Tests trading ideas on Delta Exchange price history, compares timeframes and writes a full report. It only reads public prices.', made: 'Python, Pine Script' },
  { name: 'KK Raksha Kavach', year: '2025', text: 'A personal safety app. One SOS button texts your location to the contacts you trust, and takes a photo.', made: 'Android, Kotlin, Firebase' },
  { name: 'Meme sharing app', year: '2024', text: 'Swipe through memes by category, double tap to like, and keep your favourites.', made: 'Android, Kotlin', href: `${github}MEMEShare_RedCat` },
  { name: 'Autoplay video feed', year: '2024', text: 'A scrolling list where the video on screen starts playing by itself, as in social apps.', made: 'Android, Java, ExoPlayer', href: `${github}AutoPlayRecyclerVIew` },
  { name: 'Wheelchair controller', year: '2023', text: 'A phone app that finds and pairs with a wheelchair over Bluetooth, to control it.', made: 'Android, Java, Bluetooth', href: `${github}Controller` },
  { name: 'Crypto prices app', year: '2023', text: 'Live coin listings and details from CoinMarketCap.', made: 'Android, Java, Retrofit' },
  { name: 'Visitor register', year: '2023', text: 'Replaces the paper book at the door: staff sign in and record visitors entering and leaving.', made: 'Android, Java, Retrofit' },
  { name: 'Stopwatch', year: '2023', text: 'Where it started. Start, hold and stop.', made: 'Android, Java', href: `${github}Stop-Watch` },
];
