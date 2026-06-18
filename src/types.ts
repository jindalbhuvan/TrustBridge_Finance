export interface ClientProfile {
  id?: string;
  name: string;
  age?: number;
  clientType: "pension funds" | "Sovereign Wealth Funds" | "Insurance Companies" | "corporation" | "hni" | "Family Office" | "Retail Investor" | string;
  capital: number; // Absolute amount of money they have
  netWorth: number; // Backwards compatibility for portfolio values
  objective: "Capital preservation" | "Income generation" | "Capital appreciation" | "Retirement planning" | string;
  objectives: string; // String description for insights prompting
  desiredReturn: number; // Required return percentage
  riskLevel: "Low" | "Medium" | "Moderate" | "High";
  duration: number; // Investment horizon in years
  liquidityNeeds: "Low" | "Medium" | "High" | string;
  constraints?: string; // Legal and regulatory constraints
  homeCountry?: string;
  liquidityAmount?: number;
  selectedConstraints?: string[];
  customConsiderations?: string;
  inflationRate?: number;
  inflationDuration?: number;
  interestRiskDegree?: string;
  interestRateForecast?: string;
  countryFocusMode?: string;
  homeCountryName?: string;
  foreignCountryName?: string;
  sectorConstraintName?: string;
  sectorConstraintPercent?: number;
  largeCapAmount?: number;
  indexConstraintName?: string;
}

export interface PortfolioAsset {
  id: string;
  ticker: string;
  assetName: string;
  assetClass: "Equity - US" | "Equity - Global" | "Fixed Income" | "Alternatives/Commodities" | "Liquid Cash";
  weight: number; // percentage (e.g., 40 for 40%)
  historicalReturn: number; // in %
  benchmarkReturn: number; // in %
  beta: number; // systematic risk measure (CFA)
  stdDev: number; // total volatility measure (CFA)
}

export interface MacroParameters {
  inflation: number; // in %
  expectedNiftyReturn: number; // expected market return (e.g. 12%)
  riskFreeRate: number; // US Treasury or sovereign yield (e.g. 4.2%)
}

export interface CorporateFinancials {
  revenue: number; // base year revenue
  growthRate: number; // expected revenue growth %
  ebitMargin: number; // operating margin %
  taxRate: number; // corporate tax %
  capexAndNwcPct: number; // capital spending and working capital change as % of revenue
  wacc: number; // weighted average cost of capital % (CFA Discount Rate)
  terminalGrowth: number; // long-term growth rate %
  debtScale: number; // net debt amount
  sharesOutstanding: number; // shares count in millions
}

export interface AIInsightsResponse {
  portfolioVaR: string;
  riskSummary: string;
  insights: string[];
  rebalancingAction: string;
  diversificationStrategy: string;
  recommendedAllocation: Array<{
    assetClass: string;
    current: number;
    recommended: number;
    explanation: string;
  }>;
}
