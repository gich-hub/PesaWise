# PesaWise Project Documentation

## 🎯 Project Purpose
PesaWise is a smart, interactive investment advisory platform tailored specifically for the Kenyan market. It helps users compare various investment vehicles such as Money Market Funds (MMFs), Treasury Bonds, Nairobi Securities Exchange (NSE) Stocks, and Cryptocurrency. By leveraging AI-powered projections and data-driven insights, PesaWise solves the problem of financial ambiguity and decision paralysis, empowering Kenyans to make informed, confident wealth-building choices aligned with their personal financial goals and risk tolerance.

## 💡 Value Proposition
- **Localized Financial Context:** Specifically designed for the Kenyan economic landscape, featuring highly relevant local investment options like Kenyan MMFs and NSE Stocks.
- **AI-Powered Insights:** Utilizes advanced AI (Gemini) to provide personalized investment advice, risk analysis, and predictive growth projections based on user-specific financial inputs.
- **Interactive Scenario Planning:** Allows users to dynamically adjust their initial capital, monthly contributions, and time horizons to instantly visualize potential returns across different risk profiles.

## 👥 Stakeholder Relevance
- **Who this is built for (role/persona):** The Everyday Kenyan Investor, Young Professionals, and anyone looking to start or optimize their wealth-building journey in Kenya.
- **How they would use it day-to-day:** Users would input their available capital and monthly savings goals to compare how different strategies (e.g., safe MMFs vs. high-risk Crypto) would perform over time. They can use it to plan for major life events, retirement, or general wealth accumulation.
- **The outcome or value it drives for them:** It provides financial clarity, demystifies complex investment options, and helps users build long-term wealth by making data-backed decisions rather than relying on guesswork.
- **Any secondary stakeholders:** Financial Advisors and Financial Literacy Educators who can use the visual projections and AI insights as a teaching tool to demonstrate the power of compound interest and portfolio diversification to their clients or students.

---

## 🏗️ Architecture

### 1. Technical Stack
*   **Frontend Framework**: React 19 (via ESM/CDN for lightweight setup).
*   **Language**: TypeScript (Strict mode).
*   **Styling**: Tailwind CSS (CDN-based for rapid prototyping).
*   **Visualization**: Recharts (Composability and responsiveness).
*   **Icons**: Lucide React.
*   **AI/LLM**: Google GenAI SDK (`@google/genai`) connecting to Gemini 1.5 Flash.

### 2. Project Structure
```text
/
├── components/          # Reusable UI components
│   └── ProjectionChart.tsx  # Complex chart logic isolated here
├── services/            # External API integrations
│   └── geminiService.ts     # AI prompt engineering and API calls
├── constants.ts         # Static financial data (simulating a DB)
├── types.ts             # TypeScript interfaces for type safety
├── App.tsx              # Main controller and layout
└── index.tsx            # Entry point
```

### 3. Key Design Decisions

#### Client-Side Calculation Engine
**Decision**: We perform all financial projections (Compound Interest, Volatility) directly in the browser.
**Reasoning**: 
*   **Latency**: Instant feedback when moving sliders.
*   **Privacy**: User financial data (amounts) doesn't need to leave the client for basic math.
*   **Cost**: Reduces server compute load.

#### Google Gemini Integration
**Implementation**: `services/geminiService.ts`
**Pattern**: On-demand generation.
**Reasoning**: We do not pre-generate advice. We send the *specific* user state (Initial Amount + Strategy) to the LLM to get a hyper-personalized response (e.g., "With 100k in MMF, your tax implications are...").
**Model Choice**: `gemini-1.5-flash` for low latency and cost-effectiveness suitable for text generation.

#### Design System (The "Kenyan" Theme)
**Implementation**: `tailwind.config` in `index.html`.
**Colors**:
*   `kenya-green` (#1B5E20): Represents growth/land (Primary).
*   `kenya-amber` (#FFB300): Represents sunshine/opportunity (Secondary).
*   `kenya-blue` (#0277BD): Represents trust (Accent).
**Typography**: 
*   **Poppins**: Headings (Friendly, modern).
*   **Inter**: Body (High legibility for data).

### 4. Data Flow
1.  **User Input** (`App.tsx state`) -> Updates `inputs` object.
2.  **Calculation** (`ProjectionChart.tsx`) -> `useMemo` hook recalculates the projection array whenever `inputs` or `strategy` changes.
3.  **Visualization** -> Recharts renders the new array immediately.
4.  **AI Analysis** (Optional side effect) -> User clicks "Analyze" -> `geminiService` reads current state -> Returns markdown string -> Rendered in UI.

---

## 🗺️ Roadmap

### 1. Project Status
**Current Version:** 0.1.0 (MVP - Beta)
**Status:** Live & Functional

PesaWise is currently a client-side React application that allows Kenyan investors to simulate wealth growth across various asset classes. The core calculation engine and AI integration are operational.

#### ✅ What's Done & Working
*   **Core UI/UX**: Responsive dashboard with "Kenyan" color theme (Forest Green/Amber).
*   **Input Management**: Sliders and inputs for Initial Capital, Monthly Contribution, and Time Horizon (1-20 years).
*   **Strategy Engine**: 
    *   Database of 5 key strategies (MMF, Infrastructure Bonds, NSE Stocks, US Stocks, Bitcoin).
    *   Risk profiling logic (Low to Very High).
*   **Projection Visualization**: 
    *   Interactive Area Charts using `recharts`.
    *   Calculates 3 scenarios simultaneously: Conservative, Expected, and Optimistic.
*   **AI Integration**: 
    *   Connected to Google Gemini 1.5 Flash via `@google/genai`.
    *   "Analyze Strategy" button generates context-aware financial advice based on user inputs.

#### 🚧 In Progress
*   **Formula Refinement**: Currently using simplified annual compounding. Moving towards monthly compounding with inflation adjustment.
*   **Mobile Optimization**: Fine-tuning the chart tooltips for touch devices.

### 2. Future Roadmap

#### Phase 2: Portfolio Allocator (Next Up)
*   **Feature**: Allow users to split their capital (e.g., 50% MMF, 30% Stocks, 20% Crypto) rather than selecting a single strategy.
*   **Goal**: Visualize a "Weighted Average Return" and "Composite Risk Profile".

#### Phase 3: Real-time Market Data
*   **Integration**: Connect to APIs for live NSE stock prices and current CBK T-Bill rates.
*   **Goal**: Replace static `constants.ts` data with live market feeds.

#### Phase 4: User Accounts & Persistence
*   **Feature**: Save simulations and track actual portfolio performance vs projections.
*   **Tech**: Firebase Auth + Firestore.

#### Phase 5: Localization
*   **Feature**: Swahili language toggle (`i18n`).
*   **Goal**: Make financial literacy accessible to a wider Kenyan demographic.
