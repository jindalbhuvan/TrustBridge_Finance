import { ClientProfile, PortfolioAsset, CorporateFinancials } from "./types";

// Standard demo clients for wealth managers to pick instantly
export const DEMO_CLIENTS: Array<{ label: string; profile: ClientProfile; portfolio: PortfolioAsset[] }> = [
  {
    label: "Marcus Sterling (High Net Worth - Aggressive Growth)",
    profile: {
      name: "Marcus Sterling",
      age: 42,
      riskLevel: "High",
      duration: 10,
      desiredReturn: 14.5,
      netWorth: 25000000,
      capital: 25000000,
      clientType: "hni",
      objective: "Capital appreciation",
      objectives: "Aggressive wealth compounding over an economic cycle, targeting AI technology expansion and premium private placements.",
      liquidityNeeds: "Low",
      constraints: "High liquid requirements for venture capital commitments within 18 months."
    },
    portfolio: [
      {
        id: "p1",
        ticker: "AAPL",
        assetName: "Apple Inc. Equity",
        assetClass: "Equity - US",
        weight: 35,
        historicalReturn: 16.2,
        benchmarkReturn: 11.5,
        beta: 1.15,
        stdDev: 18.4
      },
      {
        id: "p2",
        ticker: "NVDA",
        assetName: "NVIDIA Corp. High-Beta",
        assetClass: "Equity - US",
        weight: 25,
        historicalReturn: 32.8,
        benchmarkReturn: 11.5,
        beta: 1.72,
        stdDev: 34.2
      },
      {
        id: "p3",
        ticker: "TSLA",
        assetName: "Tesla Motors Disruptive",
        assetClass: "Equity - US",
        weight: 15,
        historicalReturn: 21.5,
        benchmarkReturn: 11.5,
        beta: 1.48,
        stdDev: 29.8
      },
      {
        id: "p4",
        ticker: "GLD",
        assetName: "SPDR Gold Trust Futures",
        assetClass: "Alternatives/Commodities",
        weight: 15,
        historicalReturn: 8.5,
        benchmarkReturn: 6.2,
        beta: 0.12,
        stdDev: 12.0
      },
      {
        id: "p5",
        ticker: "CASH_USD",
        assetName: "Treasury Bills & Cash",
        assetClass: "Liquid Cash",
        weight: 10,
        historicalReturn: 4.8,
        benchmarkReturn: 4.2,
        beta: 0.0,
        stdDev: 0.5
      }
    ]
  },
  {
    label: "Lady Amanda Sinclair (Conservative Capital Preservation)",
    profile: {
      name: "Lady Amanda Sinclair",
      age: 68,
      riskLevel: "Low",
      duration: 5,
      desiredReturn: 6.0,
      netWorth: 45000000,
      capital: 45000000,
      clientType: "hni",
      objective: "Income generation",
      objectives: "Preserving generational wealth and funding annual family educational foundation distributions ($2M/year).",
      liquidityNeeds: "High",
      constraints: "Strict protection of principal; zero appetite for maximum drawdowns exceeding 12%."
    },
    portfolio: [
      {
        id: "p1",
        ticker: "US_TREASURY",
        assetName: "US 10Y Inflation-Linked Bonds",
        assetClass: "Fixed Income",
        weight: 45,
        historicalReturn: 4.5,
        benchmarkReturn: 4.0,
        beta: 0.15,
        stdDev: 4.2
      },
      {
        id: "p2",
        ticker: "AAPL",
        assetName: "Apple Dividend-Paying Equity",
        assetClass: "Equity - US",
        weight: 15,
        historicalReturn: 12.4,
        benchmarkReturn: 11.5,
        beta: 1.15,
        stdDev: 18.4
      },
      {
        id: "p3",
        ticker: "SWISS_BOND",
        assetName: "Swiss National Bank AAA Bond",
        assetClass: "Fixed Income",
        weight: 25,
        historicalReturn: 3.2,
        benchmarkReturn: 2.8,
        beta: 0.08,
        stdDev: 2.5
      },
      {
        id: "p4",
        ticker: "IAU",
        assetName: "iShares Gold Bullion Trust",
        assetClass: "Alternatives/Commodities",
        weight: 10,
        historicalReturn: 8.1,
        benchmarkReturn: 6.2,
        beta: 0.12,
        stdDev: 12.0
      },
      {
        id: "p5",
        ticker: "FED_CASH",
        assetName: "Federal Cash Liquidity Node",
        assetClass: "Liquid Cash",
        weight: 5,
        historicalReturn: 4.5,
        benchmarkReturn: 4.2,
        beta: 0.0,
        stdDev: 0.2
      }
    ]
  },
  {
    label: "Deepika Iyer (Balanced Global Diversified Portfolio)",
    profile: {
      name: "Deepika Iyer",
      age: 35,
      riskLevel: "Medium",
      duration: 12,
      desiredReturn: 11.0,
      netWorth: 12500000,
      capital: 12500000,
      clientType: "hni",
      objective: "Capital appreciation",
      objectives: "Steady international capital accumulation targeting green power assets and consumer demand plays.",
      liquidityNeeds: "Medium",
      constraints: "Wishes to limit fossil fuel exposures; requires moderate liquidity buffers."
    },
    portfolio: [
      {
        id: "p1",
        ticker: "RELIANCE",
        assetName: "Reliance Industries Bluechip",
        assetClass: "Equity - Global",
        weight: 30,
        historicalReturn: 14.8,
        benchmarkReturn: 12.0,
        beta: 1.05,
        stdDev: 19.5
      },
      {
        id: "p2",
        ticker: "GLOBAL_ETF",
        assetName: "Vanguard MSCI World ETF",
        assetClass: "Equity - Global",
        weight: 30,
        historicalReturn: 10.5,
        benchmarkReturn: 9.8,
        beta: 1.0,
        stdDev: 15.2
      },
      {
        id: "p3",
        ticker: "EM_CORP_DEBT",
        assetName: "Emerging Markets High-Grade Debt",
        assetClass: "Fixed Income",
        weight: 20,
        historicalReturn: 6.8,
        benchmarkReturn: 6.0,
        beta: 0.35,
        stdDev: 7.2
      },
      {
        id: "p4",
        ticker: "DIVER_ALT",
        assetName: "Commodities & Real Asset Node",
        assetClass: "Alternatives/Commodities",
        weight: 15,
        historicalReturn: 9.2,
        benchmarkReturn: 7.0,
        beta: 0.25,
        stdDev: 11.4
      },
      {
        id: "p5",
        ticker: "LIQ_INR",
        assetName: "Liquid Money Market Funds",
        assetClass: "Liquid Cash",
        weight: 5,
        historicalReturn: 5.5,
        benchmarkReturn: 4.8,
        beta: 0.0,
        stdDev: 0.4
      }
    ]
  }
];

// Presets for corporate financial statement inputs (DCF Model Setup)
export const CORPORATE_PRESETS: Record<string, { companyName: string; financials: CorporateFinancials }> = {
  AAPL: {
    companyName: "Apple Inc. (AAPL - Tech Hardware & Systems)",
    financials: {
      revenue: 385000,
      growthRate: 6.5,
      ebitMargin: 30.2,
      taxRate: 15.0,
      capexAndNwcPct: 3.5,
      wacc: 8.2,
      terminalGrowth: 2.5,
      debtScale: 109000,
      sharesOutstanding: 15300
    }
  },
  NVDA: {
    companyName: "NVIDIA Corporation (NVDA - AI Hardware & Computing)",
    financials: {
      revenue: 96000,
      growthRate: 25.0,
      ebitMargin: 54.5,
      taxRate: 13.0,
      capexAndNwcPct: 5.0,
      wacc: 10.5,
      terminalGrowth: 3.0,
      debtScale: 9000,
      sharesOutstanding: 24500
    }
  },
  TSLA: {
    companyName: "Tesla, Inc. (TSLA - Electric Vehicles & Energy)",
    financials: {
      revenue: 96800,
      growthRate: 14.0,
      ebitMargin: 11.2,
      taxRate: 12.0,
      capexAndNwcPct: 7.0,
      wacc: 9.8,
      terminalGrowth: 2.8,
      debtScale: 5000,
      sharesOutstanding: 3180
    }
  },
  RELIANCE: {
    companyName: "Reliance Industries (RELIANCE - Refineries, Retail, Green Energy)",
    financials: {
      revenue: 110000,
      growthRate: 11.0,
      ebitMargin: 18.2,
      taxRate: 25.0,
      capexAndNwcPct: 6.2,
      wacc: 9.2,
      terminalGrowth: 3.5,
      debtScale: 32000,
      sharesOutstanding: 6760
    }
  }
};

// Simulated Real-Time Global Index Performance & News Streams
export const MARKET_INDICES = [
  { name: "S&P 500", ticker: "^GSPC", price: "5,432.12", change: "+1.24%", isPositive: true },
  { name: "MSCI World Index", ticker: "URTH", price: "3,592.50", change: "+0.85%", isPositive: true },
  { name: "Nasdaq 100", ticker: "^NDX", price: "18,912.40", change: "+1.92%", isPositive: true },
  { name: "Nifty 50", ticker: "^NSEI", price: "23,450.80", change: "-0.32%", isPositive: false },
  { name: "Bloomberg Aggregate Bond", ticker: "AGG", price: "98.45", change: "+0.14%", isPositive: true },
  { name: "CBOE Volatility VIX", ticker: "^VIX", price: "13.85", change: "-4.50%", isPositive: false }
];

export const NEWS_STREAM = [
  {
    source: "Bloomberg Wealth",
    title: "Global Bond Yields Rebound as Central Bank Reassesses Core Deflation Timelines",
    sentiment: 0.35,
    timestamp: "10 mins ago",
    impact: "Positive for Fixed Income duration plays; helps anchor risk-free return rates."
  },
  {
    source: "Financial Times",
    title: "AI Infrastructure Scale-up Accelerates with Record Multi-Billion Data Center Capex Claims",
    sentiment: 0.85,
    timestamp: "45 mins ago",
    impact: "High-beta technology multipliers gain tactical tailwinds; raises hardware projections."
  },
  {
    source: "CNBC",
    title: "Geopolitical Corridor Friction Flares: Commodities Traders Boost Hedging Options",
    sentiment: -0.65,
    timestamp: "2 hours ago",
    impact: "Increases systematic portfolio beta threats; gold allocations gain defensive alpha."
  },
  {
    source: "Reuters",
    title: "Global Supply Metrics Normalize to Pre-Inflation Curve as Shipping Containers Clear",
    sentiment: 0.50,
    timestamp: "4 hours ago",
    impact: "Defuses inflation pressures; allows consumer cyclical margins to strengthen."
  }
];

// CFA Formula glossary cards
export const CFA_FORMULAS = [
  {
    name: "Capital Asset Pricing Model (CAPM)",
    formula: "E(R_i) = R_f + \\beta_i \\times (E(R_m) - R_f)",
    description: "Determines the theoretically appropriate required rate of return of an asset, scaling by its systematic market sensitivity (Beta) multiplied by the equity risk premium.",
    insights: "Crucial for establishing the cost of equity (Re) when discounting private valuation cashflows."
  },
  {
    name: "Weighted Average Cost of Capital (WACC)",
    formula: "WACC = (E/V \\times R_e) + (D/V \\times R_d \\times [1 - T])",
    description: "The average rate of return a company is expected to pay to all its security holders to finance its assets. Serves as the standard hurdle rate/discount factor in corporate finance models.",
    insights: "Taxes create an interest tax shield, lowering corporate WACC and lifting DCF target prices."
  },
  {
    name: "Sharpe Ratio",
    formula: "Sharpe = (R_p - R_f) / \\sigma_p",
    description: "Evaluates the historical or forward-looking excess return generated per unit of total risk (Standard Deviation).",
    insights: "A Sharpe ratio above 1.0 means the wealth manager is generating superior risk-adjusted returns."
  },
  {
    name: "Jensen's Alpha",
    formula: "\\alpha_p = R_p - [R_f + \\beta_p \\times (R_m - R_f)]",
    description: "Quantifies the surplus active return earned on a portfolio over and above the return predicted by the Capital Asset Pricing Model.",
    insights: "A positive Alpha represents authentic wealth manager skill in picking or timing assets."
  },
  {
    name: "Value at Risk (95% Parametric)",
    formula: "VaR_{95\\%} = 1.645 \\times \\sigma_p \\times V",
    description: "Fiduciary threshold estimating the threshold portfolio loss that will not be exceeded with a 95% confidence rating during a defined time window.",
    insights: "Essential for risk disclosure reports among pension plans and corporate sovereign wealth operations."
  }
];
