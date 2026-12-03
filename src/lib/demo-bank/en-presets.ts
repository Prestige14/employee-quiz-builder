import type { DemoPresetBank, PresetKey } from "./types";

export const EN_DEMO_BANKS: Record<PresetKey, DemoPresetBank> = {
  agent_skills: {
    title: "2025 Property Agent Excellence & Digital Mastery",
    description:
      "Evaluates 99 Group and Rumah123 property professionals on digital listing optimization, consultative negotiation, CRM analytics, and transaction compliance.",
    questions: [
      {
        difficulty: "Junior",
        category: "Digital Listing Optimization",
        question:
          "When publishing a residential listing on Rumah123, which headline structure typically drives higher qualified click-through rates from high-intent buyers?",
        options: [
          {
            id: "A",
            text: "ALL-CAPS urgency slogans with multiple exclamation marks and vague pricing",
          },
          {
            id: "B",
            text: "Property type, key differentiator (e.g., corner unit or near MRT), district, and verified legal status",
          },
          {
            id: "C",
            text: "Only the developer brand name without mentioning bedrooms, land area, or location",
          },
          {
            id: "D",
            text: "Copying the exact template title used across twenty other listings in the city",
          },
        ],
        correctOptionId: "B",
        explanation:
          "High-intent property searchers scan for location, unit attributes, and legal certainty such as SHM status. Clear, descriptive titles attract qualified leads and improve portal search relevance, whereas ALL-CAPS clickbait reduces trust.",
      },
      {
        difficulty: "Junior",
        category: "Digital Listing Optimization",
        question:
          "Why does uploading landscape, well-lit photos plus a floor plan (denah) outperform uploading only exterior facade shots?",
        options: [
          {
            id: "A",
            text: "Floor plans allow buyers to evaluate room flow and spatial fit before booking a viewing, reducing wasted site visits",
          },
          {
            id: "B",
            text: "Portals automatically hide listings that contain fewer than 50 photos regardless of quality",
          },
          {
            id: "C",
            text: "Floor plans legally replace the need for a physical site measurement by BPN",
          },
          {
            id: "D",
            text: "Exterior-only photos are banned under Indonesian advertising law",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Visual transparency helps prospective buyers self-qualify based on layout, natural light, and room proportions. This leads to higher-intent inquiries and more productive on-site viewings.",
      },
      {
        difficulty: "Mid",
        category: "PropTech & CRM Analytics",
        question:
          "A Rumah123 inquiry arrives via WhatsApp at 10:15 AM from a buyer asking about KPR eligibility for a Rp 1.8B townhouse. What is the best first-response practice?",
        options: [
          {
            id: "A",
            text: "Wait 48 hours to batch-reply to all weekly leads at once",
          },
          {
            id: "B",
            text: "Send only a PDF price list with no follow-up question",
          },
          {
            id: "C",
            text: "Respond within minutes confirming unit availability, asking 2 concise discovery questions (budget/timeline), and offering viewing slots",
          },
          {
            id: "D",
            text: "Ask the buyer to submit a signed PPJB before sharing the exact street cluster",
          },
        ],
        correctOptionId: "C",
        explanation:
          "Speed-to-lead strongly correlates with viewing conversion in digital property portals. Combining a fast response with brief consultative discovery and concrete viewing options keeps momentum high without overwhelming the buyer.",
      },
      {
        difficulty: "Mid",
        category: "PropTech & CRM Analytics",
        question:
          "An agent gets 120 listing views in two weeks on Rumah123 but only 1 inquiry. Which diagnostic step should the agent take first?",
        options: [
          {
            id: "A",
            text: "Delete the listing and create five duplicate listings with different phone numbers",
          },
          {
            id: "B",
            text: "Audit price competitiveness against similar nearby comps, verify certificate/tax clarity, and refresh the lead photo and description CTA",
          },
          {
            id: "C",
            text: "Increase the asking price by 20% to signal luxury positioning",
          },
          {
            id: "D",
            text: "Disable WhatsApp inquiries and accept phone calls only after midnight",
          },
        ],
        correctOptionId: "B",
        explanation:
          "High impressions/views paired with low inquiry conversion usually point to a mismatch in asking price versus comparable units, unclear property specs, or weak visual trust. Duplicating listings hurts quality scores and frustrates users.",
      },
      {
        difficulty: "Senior",
        category: "PropTech & CRM Analytics",
        question:
          "How should a top-performing agency team in 2025 segment leads inside their CRM to maximize closing velocity?",
        options: [
          {
            id: "A",
            text: "By alphabetical order of the buyer's first name",
          },
          {
            id: "B",
            text: "By buyer readiness (timeline, financing pre-approval/cash readiness, preferred submarket) with tailored follow-up cadences",
          },
          {
            id: "C",
            text: "Only keeping buyers who commit on the first phone call and deleting everyone else",
          },
          {
            id: "D",
            text: "Sending identical daily broadcast promos to both end-users and institutional investors",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Property purchase cycles in Indonesia often span weeks to months. Segmenting by financing readiness, urgency, and submarket lets agents prioritize hot KPR-ready buyers while nurturing mid-term prospects with relevant market updates.",
      },
      {
        difficulty: "Junior",
        category: "Client Advisory & Negotiation",
        question:
          "During a first discovery call, a buyer says they 'just want a nice house in South Jakarta under Rp 3 billion.' What consultative question adds the most clarity?",
        options: [
          {
            id: "A",
            text: "'Do you prefer paying in cash today or tomorrow?'",
          },
          {
            id: "B",
            text: "'Which matters most for your daily routine: proximity to MRT/offices, school access, number of bedrooms, or move-in readiness?'",
          },
          {
            id: "C",
            text: "'Why haven't you bought a house yet this year?'",
          },
          {
            id: "D",
            text: "'Can you share your bank PIN so I can verify your savings?'",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Clarifying trade-offs between commute access, layout requirements, and condition turns a broad budget statement into an actionable shortlist. It positions the agent as a trusted advisor rather than a passive door-opener.",
      },
      {
        difficulty: "Mid",
        category: "Client Advisory & Negotiation",
        question:
          "A seller insists on listing their secondary home 25% above recent closed transactions in the same cluster. What is the most effective advisory approach?",
        options: [
          {
            id: "A",
            text: "Present Comparative Market Analysis (CMA) data showing active competition, recent closed comps, and how overpricing extends days-on-market",
          },
          {
            id: "B",
            text: "Agree verbally, then secretly tell buyers they can offer 30% below asking without informing the seller",
          },
          {
            id: "C",
            text: "Refuse to communicate any buyer feedback for 90 days",
          },
          {
            id: "D",
            text: "Post the listing at a lower price without the seller's knowledge",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Objective CMA evidence—comparing active portal supply and realistic transaction benchmarks—helps sellers align expectations without feeling confronted. Misrepresenting prices to either party violates agency ethics.",
      },
      {
        difficulty: "Senior",
        category: "Client Advisory & Negotiation",
        question:
          "When a buyer and seller are Rp 100 million apart on a Rp 2.5B home, which creative negotiation lever often bridges the gap without simply cutting price?",
        options: [
          {
            id: "A",
            text: "Skipping the PPAT and using an informal handwritten receipt to save fees",
          },
          {
            id: "B",
            text: "Structuring terms around payment timeline (faster cash/KPR DP), inclusion of semi-furnished fixtures, or agreed handover/tax responsibility clarity",
          },
          {
            id: "C",
            text: "Under-declaring the AJB price below NJOP to evade statutory taxes",
          },
          {
            id: "D",
            text: "Telling both parties the deal is closed at different prices",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Value-creating trade-offs—such as faster down-payment certainty, flexible handover timing, or retaining built-in AC/kitchen sets—frequently bridge modest price gaps legally and cleanly.",
      },
      {
        difficulty: "Mid",
        category: "Client Advisory & Negotiation",
        question:
          "Why is pre-qualifying a buyer's KPR readiness before multi-property touring an essential 2025 agent skill?",
        options: [
          {
            id: "A",
            text: "It ensures buyers target homes aligned with realistic bank appraisal, DP capacity, and SLIK OJK standing, preventing late-stage deal collapse",
          },
          {
            id: "B",
            text: "Because agents legally approve or reject KPR loans on behalf of Bank Indonesia",
          },
          {
            id: "C",
            text: "It eliminates the need for buyers to pay BPHTB upon AJB signing",
          },
          {
            id: "D",
            text: "So agents can charge buyers a non-refundable consultation fee before showing listings",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Late KPR rejections due to debt-service ratio limits or SLIK OJK records waste weeks for buyers, sellers, and agents. Early financial alignment keeps the pipeline realistic and improves closing rates.",
      },
      {
        difficulty: "Junior",
        category: "Compliance & Market Ethics",
        question:
          "Before promoting a secondary property as 'Ready to Transact (SHM Clear)', what minimum document verification should an ethical agent perform with the owner?",
        options: [
          {
            id: "A",
            text: "No verification is needed; verbal assurance from a neighbor is sufficient",
          },
          {
            id: "B",
            text: "Review copies of the land certificate (SHM/SHGB), latest PBB-P2 receipt, owner KTP/family card, and confirm whether the certificate is currently pledged to a bank",
          },
          {
            id: "C",
            text: "Only check the property's Instagram geotag",
          },
          {
            id: "D",
            text: "Wait until after the buyer transfers 100% of the purchase price to the agent's personal account",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Confirming basic ownership documents, active PBB status, and any existing bank mortgage (hak tanggungan) prevents double-booking, hidden encumbrances, and compliance disputes later at the PPAT.",
      },
      {
        difficulty: "Mid",
        category: "Compliance & Market Ethics",
        question:
          "Under professional brokerage standards (such as AREBI) and 99 Group listing policies, how must a verified listing represent property specs?",
        options: [
          {
            id: "A",
            text: "Use AI-edited photos that remove adjacent high-voltage towers or narrow access roads",
          },
          {
            id: "B",
            text: "Provide accurate land/building area (LT/LB), genuine photos of the actual unit, transparent status, and authorized marketing consent",
          },
          {
            id: "C",
            text: "Publish sold-out 'bait' listings at 40% below market to collect phone numbers",
          },
          {
            id: "D",
            text: "List a unit as SHM even when it is still an unsplit developer PPJB",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Authentic specs, real imagery, and owner authorization protect portal trust, reduce buyer churn, and prevent regulatory or platform penalties caused by bait-and-switch tactics.",
      },
      {
        difficulty: "Senior",
        category: "Compliance & Market Ethics",
        question:
          "When co-broking a transaction with an agent from another brokerage, what single step prevents 90% of commission disputes?",
        options: [
          {
            id: "A",
            text: "Agreeing verbally in passing after the AJB is signed",
          },
          {
            id: "B",
            text: "Executing a written co-broking agreement beforehand specifying commission split, client registration/protection window, and fee disbursement triggers",
          },
          {
            id: "C",
            text: "Refusing to disclose the buyer's name until the bank disburses KPR funds",
          },
          {
            id: "D",
            text: "Asking the buyer to pay both agents double the standard commission",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Documenting the co-broke split, buyer registration log, and payout trigger prior to joint viewings ensures clarity for both principal offices and protects client service continuity.",
      },
      {
        difficulty: "Senior",
        category: "Digital Listing Optimization",
        question:
          "In 2025, short-form vertical video tours (Reels/TikTok/Shorts) are increasingly paired with portal listings. What makes a property walkthrough video convert viewers into serious inquiries?",
        options: [
          {
            id: "A",
            text: "Three minutes of loud music with zero price, location, or layout context",
          },
          {
            id: "B",
            text: "Opening with a clear hook (district, price range, key lifestyle benefit), steady room-by-room flow, natural light, and a direct CTA back to the verified listing",
          },
          {
            id: "C",
            text: "Filming exclusively inside the agent's car while driving",
          },
          {
            id: "D",
            text: "Hiding the bedroom and kitchen so viewers are forced to call",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Short-form video captures attention at the top of the funnel, while structured storytelling—district, price band, spatial flow, and verified listing link—turns passive viewers into pre-qualified leads.",
      },
      {
        difficulty: "Mid",
        category: "Digital Listing Optimization",
        question:
          "How should an agent handle a listing's price and availability status on Rumah123 immediately after a binding booking fee (tanda jadi) or PPJB is signed?",
        options: [
          {
            id: "A",
            text: "Leave it active for six more months as an 'always available' lead magnet",
          },
          {
            id: "B",
            text: "Update the listing status promptly (e.g., under offer/sold) and redirect active inquiries transparently to comparable available inventory",
          },
          {
            id: "C",
            text: "Raise the listing price by 50% so nobody calls",
          },
          {
            id: "D",
            text: "Tell callers the unit is still free and collect a second tanda jadi",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Promptly updating sold or under-offer inventory keeps portal data trustworthy and lets the agent ethically pivot inquiries toward similar active units.",
      },
      {
        difficulty: "Junior",
        category: "PropTech & CRM Analytics",
        question:
          "Which post-viewing habit most consistently improves an agent's closing ratio across a 30-day pipeline?",
        options: [
          {
            id: "A",
            text: "Sending a structured recap message within 24 hours summarizing unit pros/cons discussed, KPR simulation or legal docs, and proposing a clear next step",
          },
          {
            id: "B",
            text: "Waiting for the buyer to call back if they remember the agent's name",
          },
          {
            id: "C",
            text: "Deleting the viewing notes immediately after leaving the house",
          },
          {
            id: "D",
            text: "Messaging the buyer every two hours asking if they transferred a deposit yet",
          },
        ],
        correctOptionId: "A",
        explanation:
          "A thoughtful 24-hour recap reinforces key value points, answers financing or legal questions while impressions are fresh, and establishes a low-pressure next milestone.",
      },
    ],
  },

  jakarta_market: {
    title: "Jakarta & Jabodetabek Property Market Insights",
    description:
      "Assesses understanding of Jakarta submarket shifts, TOD infrastructure catalysts, macroeconomic KPR drivers, and primary vs secondary supply-demand dynamics.",
    questions: [
      {
        difficulty: "Junior",
        category: "Jakarta Submarket & TOD Trends",
        question:
          "Which major transit infrastructure network has most directly strengthened residential demand in eastern and southern Jabodetabek corridors such as Bekasi, Cibubur, and Dukuh Atas?",
        options: [
          {
            id: "A",
            text: "Inter-island ferry terminals in Kepulauan Seribu",
          },
          {
            id: "B",
            text: "LRT Jabodebek integrated with MRT Jakarta and TransJakarta hubs",
          },
          {
            id: "C",
            text: "Cargo-only rail spurs inside Tanjung Priok port",
          },
          {
            id: "D",
            text: "Toll-free bicycle lanes in North Jakarta",
          },
        ],
        correctOptionId: "B",
        explanation:
          "LRT Jabodebek's connection of Bekasi and Cibubur into Dukuh Atas—linking with MRT Jakarta, KRL, and TransJakarta—has boosted Transit-Oriented Development (TOD) interest along those stations.",
      },
      {
        difficulty: "Mid",
        category: "Jakarta Submarket & TOD Trends",
        question:
          "In Rumah123 market tracking across Greater Jakarta, why do buyers targeting mid-sized landed houses frequently look at satellite townships like BSD City, Alam Sutera, or Bekasi/Depok?",
        options: [
          {
            id: "A",
            text: "Central Jakarta has banned all residential land sales to Indonesian citizens",
          },
          {
            id: "B",
            text: "High land prices inside core Jakarta push end-users seeking larger floor area, family amenities, and green clusters toward connected suburban townships",
          },
          {
            id: "C",
            text: "Satellite townships are exempt from BPHTB and PBB taxes nationwide",
          },
          {
            id: "D",
            text: "Suburban houses automatically grant diplomatic immunity",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Core Jakarta's land scarcity and high per-square-meter prices make landed family homes expensive, driving middle-to-upper-middle end-users toward master-planned Jabodetabek townships with toll and rail access.",
      },
      {
        difficulty: "Senior",
        category: "Jakarta Submarket & TOD Trends",
        question:
          "When evaluating an apartment near an MRT station in South Jakarta versus a non-transit tower 4 km away, what structural advantage typically supports the TOD asset?",
        options: [
          {
            id: "A",
            text: "Zero monthly IPL (service charge) mandated by the city",
          },
          {
            id: "B",
            text: "Stronger tenant depth from CBD commuters and expatriates, supporting higher occupancy resilience and lower commute-driven vacancy",
          },
          {
            id: "C",
            text: "Guaranteed 15% annual net rental yield backed by the municipality",
          },
          {
            id: "D",
            text: "Automatic conversion from SHMSRS to landed SHM after five years",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Walkable MRT/LRT access widens the pool of white-collar and expat tenants who prioritize predictable commute times, aiding occupancy stability even when broader apartment supply is competitive.",
      },
      {
        difficulty: "Junior",
        category: "Macroeconomics & KPR Incentives",
        question:
          "How does a sustained reduction in Bank Indonesia's benchmark policy rate (BI-Rate) typically influence the Jakarta residential market over subsequent quarters?",
        options: [
          {
            id: "A",
            text: "It forces all developers to halt primary project launches",
          },
          {
            id: "B",
            text: "It lowers bank funding costs over time, enabling more competitive floating/promotional KPR rates and improving buyer borrowing capacity",
          },
          {
            id: "C",
            text: "It increases statutory BPHTB tax rates from 5% to 15%",
          },
          {
            id: "D",
            text: "It eliminates the need for SLIK OJK credit checks",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Since the majority of Indonesian residential purchases rely on KPR financing, lower policy rates gradually ease mortgage interest burdens and expand affordability for first-time and upgrader buyers.",
      },
      {
        difficulty: "Mid",
        category: "Macroeconomics & KPR Incentives",
        question:
          "What has been the primary purpose of the Indonesian government's PPN DTP (Pajak Pertambahan Nilai Ditanggung Pemerintah) incentive for residential property?",
        options: [
          {
            id: "A",
            text: "To subsidize VAT on qualifying ready-stock new homes from registered developers, stimulating primary housing absorption and supply chain activity",
          },
          {
            id: "B",
            text: "To exempt secondary cash transactions between individuals from PPh Final",
          },
          {
            id: "C",
            text: "To replace municipal building permits (PBG) for commercial warehouses",
          },
          {
            id: "D",
            text: "To abolish notary/PPAT fees in DKI Jakarta",
          },
        ],
        correctOptionId: "A",
        explanation:
          "PPN DTP covers government-borne VAT (up to statutory price caps and handover deadlines) on qualifying ready-to-occupy primary units, accelerating inventory clearance for developers and lowering upfront costs for buyers.",
      },
      {
        difficulty: "Senior",
        category: "Macroeconomics & KPR Incentives",
        question:
          "Why does Bank Indonesia's relaxed Loan-to-Value / Financing-to-Value (LTV/FTV) macroprudential policy matter differently to a first-time buyer versus a cash-rich investor?",
        options: [
          {
            id: "A",
            text: "Relaxed LTV/FTV allows qualifying banks to offer up to 100% financing (0% DP) for eligible borrowers, lowering the upfront cash barrier for income-strong buyers",
          },
          {
            id: "B",
            text: "LTV/FTV caps cash buyers at purchasing only one property per decade",
          },
          {
            id: "C",
            text: "LTV/FTV determines the maximum height of high-rise towers in SCBD",
          },
          {
            id: "D",
            text: "Relaxed LTV/FTV forces banks to waive all interest charges for 10 years",
          },
        ],
        correctOptionId: "A",
        explanation:
          "A higher LTV/FTV ceiling reduces the mandatory down-payment hurdle—especially helpful for salaried professionals with strong monthly cash flow but limited accumulated savings—while cash buyers remain unaffected by mortgage caps.",
      },
      {
        difficulty: "Junior",
        category: "Primary vs Secondary Dynamics",
        question:
          "What is a key difference between buying a primary (developer-new) unit versus a secondary (resale) home in Jakarta?",
        options: [
          {
            id: "A",
            text: "Primary units always come with an immediate SHM on day one of booking",
          },
          {
            id: "B",
            text: "Primary purchases involve developer pricing/promo schemes (and often PPN), whereas secondary purchases allow price negotiation with an individual owner and immediate physical inspection of the exact neighborhood",
          },
          {
            id: "C",
            text: "Secondary homes cannot be financed with KPR from Indonesian banks",
          },
          {
            id: "D",
            text: "Only primary homes require an AJB before ownership transfers",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Primary projects offer structured developer payment plans, fresh warranties, and tax promos like PPN DTP, while secondary homes let buyers inspect established neighborhood conditions, negotiate directly, and often step into existing split certificates.",
      },
      {
        difficulty: "Mid",
        category: "Primary vs Secondary Dynamics",
        question:
          "Why can Jakarta's secondary apartment market sometimes trade at a discount per square meter compared to newly launched primary towers nearby?",
        options: [
          {
            id: "A",
            text: "Secondary apartments are legally prohibited from being rented out",
          },
          {
            id: "B",
            text: "Older building age, existing owner urgency, unbundled renovation needs, and abundant competing resale supply often create pricing flexibility versus developer launch pricing",
          },
          {
            id: "C",
            text: "Banks refuse to value secondary strata units above Rp 100 million",
          },
          {
            id: "D",
            text: "Secondary apartments have zero land rights under Indonesian law",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Developers price new launches around current land/construction costs and marketing promos, whereas secondary pricing reflects real-time resale liquidity, building upkeep, and individual seller motivation.",
      },
      {
        difficulty: "Senior",
        category: "Primary vs Secondary Dynamics",
        question:
          "A Jakarta developer holds unsold ready-stock apartments launched four years ago. Which commercial strategy most effectively clears aged inventory without destroying brand price integrity?",
        options: [
          {
            id: "A",
            text: "Abandoning building maintenance so service charges drop",
          },
          {
            id: "B",
            text: "Bundling move-in-ready furnishings, leveraging applicable PPN DTP/KPR bank subsidies, and targeting corporate/rent-to-own demand via verified portal campaigns",
          },
          {
            id: "C",
            text: "Doubling the published list price while stopping all agent commissions",
          },
          {
            id: "D",
            text: "Converting residential strata units into unpermitted industrial factories",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Value-added bundles (turnkey interior, subsidized KPR rates, waived AJB/BPHTB promos) preserve headline price benchmarks for earlier buyers while improving real buyer affordability.",
      },
      {
        difficulty: "Junior",
        category: "Rental Yield & Buyer Demand",
        question:
          "In Jakarta real estate, how is gross annual rental yield calculated for an investment property?",
        options: [
          {
            id: "A",
            text: "(Monthly rent / Property price) x 100",
          },
          {
            id: "B",
            text: "(Annual gross rental income / Total property acquisition price) x 100",
          },
          {
            id: "C",
            text: "(Annual PBB tax / NJOP) x 100",
          },
          {
            id: "D",
            text: "(Down payment / Total KPR tenor in months) x 100",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Gross rental yield divides 12 months of rental income by the total purchase price. Senior advisors also subtract IPL, maintenance, vacancy, and income tax (PPh Final sewa) to estimate net yield.",
      },
      {
        difficulty: "Mid",
        category: "Rental Yield & Buyer Demand",
        question:
          "When comparing South Jakarta landed homes versus CBD strata apartments for an investor seeking steady cash flow, what expense must be carefully modeled for apartments?",
        options: [
          {
            id: "A",
            text: "Monthly IPL (Iuran Pengelolaan Lingkungan) and sinking fund charges, which directly reduce net rental yield during vacant months",
          },
          {
            id: "B",
            text: "Agricultural land conversion fees charged monthly to condo owners",
          },
          {
            id: "C",
            text: "Mandatory developer royalty of 50% on every rent check",
          },
          {
            id: "D",
            text: "Weekly land boundary re-certification fees from BPN",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Strata apartments carry recurring IPL and sinking fund obligations paid per square meter regardless of occupancy, making realistic expense and vacancy modeling critical for net yield accuracy.",
      },
      {
        difficulty: "Senior",
        category: "Rental Yield & Buyer Demand",
        question:
          "An investor compares two Rp 3B Jakarta properties: Asset X yields 6.5% gross rent in a maturing TOD corridor with high office/university footfall, while Asset Y yields 3.5% gross in an oversupplied luxury enclave. What is the key risk-adjusted insight?",
        options: [
          {
            id: "A",
            text: "Asset Y guarantees faster resale solely because its ticket size is luxury",
          },
          {
            id: "B",
            text: "Asset X offers stronger cash-flow coverage against KPR/holding costs and deeper tenant liquidity, whereas Asset Y relies heavily on speculative capital appreciation",
          },
          {
            id: "C",
            text: "Asset X is penalized with higher BPHTB because its yield exceeds 5%",
          },
          {
            id: "D",
            text: "Luxury enclaves never experience vacancy or service charge increases",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Higher tenant demand depth around transit, offices, and campuses cushions holding costs and improves resale liquidity, whereas low-yield oversupplied segments can tie up capital if price growth stagnates.",
      },
      {
        difficulty: "Mid",
        category: "Jakarta Submarket & TOD Trends",
        question:
          "Which buyer profile predominantly drives demand for Rp 1B–Rp 2.5B compact landed houses and 2BR apartments in Greater Jakarta?",
        options: [
          {
            id: "A",
            text: "End-user young families and millennial/Gen-Z dual-income households prioritizing affordability and daily commute practicality",
          },
          {
            id: "B",
            text: "Sovereign wealth funds acquiring single suburban bedrooms",
          },
          {
            id: "C",
            text: "Foreign tourists purchasing short-term weekend villas without residency",
          },
          {
            id: "D",
            text: "Heavy logistics operators looking for container depots",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Portal search demand in the Rp 1B–Rp 2.5B sweet spot is consistently anchored by urban end-users balancing mortgage affordability with proximity to toll roads, commuter stations, and schools.",
      },
      {
        difficulty: "Senior",
        category: "Primary vs Secondary Dynamics",
        question:
          "In Jakarta's high-end South Jakarta submarkets (e.g., Kemang, Pondok Indah, Senopati), why is 'land value per sqm' often emphasized more than building depreciation in secondary valuations?",
        options: [
          {
            id: "A",
            text: "Because municipal zoning makes core prime land essentially irreplaceable, so buyers often price old houses near land value plus redevelopment potential",
          },
          {
            id: "B",
            text: "Because buildings in South Jakarta never require renovation or structural upkeep",
          },
          {
            id: "C",
            text: "Because PBB tax is calculated exclusively on furniture value",
          },
          {
            id: "D",
            text: "Because South Jakarta properties are exempt from AJB requirements",
          },
        ],
        correctOptionId: "A",
        explanation:
          "In supply-constrained prime districts, land scarcity drives long-term value; older structures may be priced largely on lot dimensions, frontage, zoning (KDB/KLB), and road width.",
      },
      {
        difficulty: "Junior",
        category: "Macroeconomics & KPR Incentives",
        question:
          "What does a rising 'Price Index' alongside moderate inquiry growth on a property portal like Rumah123 generally signal to an advisor?",
        options: [
          {
            id: "A",
            text: "Asking prices are firming up, making accurate pricing comps and KPR affordability checks essential so buyers don't get priced out or overpay",
          },
          {
            id: "B",
            text: "That all property transactions in Indonesia have stopped completely",
          },
          {
            id: "C",
            text: "That SHM certificates have expired nationwide",
          },
          {
            id: "D",
            text: "That agents should stop publishing prices on listings",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Monitoring portal price indices alongside demand signals helps advisors distinguish between aspirational seller price hikes and districts backed by genuine buyer absorption.",
      },
    ],
  },

  kpr_legal: {
    title: "KPR Financing & Indonesian Property Legalities",
    description:
      "Tests practical mastery of Indonesian land titles (SHM, HGB, SHMSRS), transaction deeds (PPJB, AJB), taxes (BPHTB, PPh Final), and KPR underwriting.",
    questions: [
      {
        difficulty: "Junior",
        category: "Land Certificates (SHM & HGB)",
        question:
          "Which Indonesian land title represents the strongest, most complete, hereditary ownership right available only to individual Indonesian citizens (WNI)?",
        options: [
          {
            id: "A",
            text: "SHGB (Sertifikat Hak Guna Bangunan)",
          },
          {
            id: "B",
            text: "SHM (Sertifikat Hak Milik)",
          },
          {
            id: "C",
            text: "Hak Pakai atas tanah sewa sementara",
          },
          {
            id: "D",
            text: "PPJB (Perjanjian Pengikatan Jual Beli)",
          },
        ],
        correctOptionId: "B",
        explanation:
          "Under UUPA No. 5/1960, Hak Milik (SHM) is the highest, unlimited, and hereditary land ownership right for WNI individuals. SHGB grants the right to build/own structures for a renewable fixed term.",
      },
      {
        difficulty: "Junior",
        category: "Land Certificates (SHM & HGB)",
        question:
          "Why do many newly launched developer cluster houses initially carry an SHGB (Sertifikat Hak Guna Bangunan) rather than an SHM?",
        options: [
          {
            id: "A",
            text: "Because corporate legal entities (PT developers) cannot hold SHM under Indonesian agrarian law; buyers can typically upgrade residential SHGB to SHM after handover",
          },
          {
            id: "B",
            text: "Because SHGB properties are permanently illegal to mortgage with KPR",
          },
          {
            id: "C",
            text: "Because SHM only exists for high-rise office skyscrapers",
          },
          {
            id: "D",
            text: "Because SHGB exempts the homeowner from paying PBB forever",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Limited liability companies (PT) hold land under HGB rather than HM. Once a qualifying WNI end-user takes title to a residential house, they can apply to upgrade HGB to SHM at the BPN land office.",
      },
      {
        difficulty: "Mid",
        category: "Land Certificates (SHM & HGB)",
        question:
          "When buying an apartment unit in Jakarta, what ownership certificate is issued to the individual unit owner?",
        options: [
          {
            id: "A",
            text: "SHMSRS (Sertifikat Hak Milik atas Satuan Rumah Susun / Strata Title)",
          },
          {
            id: "B",
            text: "Girik / Letter C",
          },
          {
            id: "C",
            text: "HGU (Hak Guna Usaha) for plantation estates",
          },
          {
            id: "D",
            text: "SIPPT only",
          },
        ],
        correctOptionId: "A",
        explanation:
          "SHMSRS (Strata Title) certifies ownership over an individual apartment unit along with proportional rights to shared common areas, facilities, and underlying land (tanah bersama).",
      },
      {
        difficulty: "Junior",
        category: "Deeds & Legalities (PPJB & AJB)",
        question:
          "What is the key legal distinction between a PPJB and an AJB in an Indonesian property purchase?",
        options: [
          {
            id: "A",
            text: "PPJB is a preliminary binding sale agreement before all conditions/payments are settled, whereas AJB (Akta Jual Beli) is the authentic deed executed before a PPAT that legally transfers title",
          },
          {
            id: "B",
            text: "PPJB immediately changes the name on the SHM at BPN without any PPAT involvement",
          },
          {
            id: "C",
            text: "AJB is optional and only used for rental leases under 1 year",
          },
          {
            id: "D",
            text: "PPJB is issued by commercial banks while AJB is issued by the tax office",
          },
        ],
        correctOptionId: "A",
        explanation:
          "A PPJB records mutual commitments while installments, split certificates, or taxes are pending. Full legal transfer (balik nama) requires executing the AJB before an authorized PPAT after taxes are settled.",
      },
      {
        difficulty: "Mid",
        category: "Deeds & Legalities (PPJB & AJB)",
        question:
          "Before signing an AJB and releasing closing funds, why does a PPAT conduct 'Pengecekan Sertifikat' at the local BPN office?",
        options: [
          {
            id: "A",
            text: "To confirm the certificate is authentic, free of disputes/seizures (sita/blokir), and matches BPN's official land book records",
          },
          {
            id: "B",
            text: "To estimate how much furniture is inside the house",
          },
          {
            id: "C",
            text: "To calculate the agent's marketing budget on social media",
          },
          {
            id: "D",
            text: "To convert a residential SHM into an industrial HGU automatically",
          },
        ],
        correctOptionId: "A",
        explanation:
          "BPN certificate verification ensures the physical SHM/SHGB matches official registry entries and has no legal blocks, active court seizures, or undisclosed encumbrances before ownership transfers.",
      },
      {
        difficulty: "Senior",
        category: "Deeds & Legalities (PPJB & AJB)",
        question:
          "A secondary seller's SHM is still physically held by Bank A as KPR collateral (Hak Tanggungan), and the buyer is paying via KPR from Bank B. How is this transaction safely executed?",
        options: [
          {
            id: "A",
            text: "Through a coordinated Take-Over / Roya and simultaneous AJB + SKMHT/APHT process supervised by a bank-partner PPAT",
          },
          {
            id: "B",
            text: "By asking the seller to forge a duplicate SHM without notifying Bank A",
          },
          {
            id: "C",
            text: "By transferring the entire purchase price directly to the seller's personal wallet before Bank A releases the mortgage",
          },
          {
            id: "D",
            text: "Such properties can never be sold until 30 years after loan payoff",
          },
        ],
        correctOptionId: "A",
        explanation:
          "In a bank take-over / payoff transaction, the PPAT coordinates outstanding payoff to Bank A, obtains the Roya letter clearing the prior Hak Tanggungan at BPN, and registers the new AJB and Bank B's mortgage cleanly.",
      },
      {
        difficulty: "Junior",
        category: "Property Taxes (BPHTB & PPh)",
        question:
          "In a standard Indonesian property sale, which party is legally responsible for paying BPHTB versus PPh Final (2.5%)?",
        options: [
          {
            id: "A",
            text: "The buyer pays BPHTB (acquisition duty) and the seller pays PPh Final (transfer income tax)",
          },
          {
            id: "B",
            text: "The seller pays both BPHTB and PPh Final, while the buyer pays zero taxes",
          },
          {
            id: "C",
            text: "The property agent pays BPHTB out of their commission",
          },
          {
            id: "D",
            text: "The PPAT pays both taxes using municipal funds",
          },
        ],
        correctOptionId: "A",
        explanation:
          "By statute, the buyer bears BPHTB (Bea Perolehan Hak atas Tanah dan Bangunan), while the seller bears PPh Final on the transfer of land/building rights—both validated prior to AJB execution.",
      },
      {
        difficulty: "Mid",
        category: "Property Taxes (BPHTB & PPh)",
        question:
          "Suppose a buyer purchases a home for Rp 1,500,000,000 (higher than NJOP) in a municipality where NPOPTKP is Rp 80,000,000 and the BPHTB rate is 5%. What is the BPHTB payable?",
        options: [
          {
            id: "A",
            text: "Rp 75,000,000",
          },
          {
            id: "B",
            text: "Rp 71,000,000",
          },
          {
            id: "C",
            text: "Rp 37,500,000",
          },
          {
            id: "D",
            text: "Rp 80,000,000",
          },
        ],
        correctOptionId: "B",
        explanation:
          "BPHTB is calculated as 5% x (NPOP - NPOPTKP). Using Rp 1,500,000,000 minus Rp 80,000,000 = Rp 1,420,000,000; 5% of Rp 1,420,000,000 equals Rp 71,000,000.",
      },
      {
        difficulty: "Senior",
        category: "Property Taxes (BPHTB & PPh)",
        question:
          "Why is an agent advising a seller and buyer to sign an AJB at an artificially understated price below market value creating severe legal and financial risk?",
        options: [
          {
            id: "A",
            text: "It constitutes tax evasion risk (BPHTB/PPh under-reporting), exposes parties to tax authority reassessment/penalties, and undermines legal proof of actual price paid if a dispute arises",
          },
          {
            id: "B",
            text: "Because BPN automatically doubles the land area when the AJB price is lower",
          },
          {
            id: "C",
            text: "Because understated prices shorten the KPR tenor to 1 year",
          },
          {
            id: "D",
            text: "It forces the buyer to convert SHM back into Girik",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Regional tax agencies (Bapenda) and DJP validate transaction values against NJOP and market benchmarks; under-declaring values creates audit penalties, delays AJB validation, and weakens buyer protection.",
      },
      {
        difficulty: "Junior",
        category: "KPR Financing & Regulations",
        question:
          "During KPR underwriting, what does the bank primarily evaluate through SLIK OJK?",
        options: [
          {
            id: "A",
            text: "The buyer's historical credit track record, active debt obligations, and collectibility status (Kol 1–Kol 5)",
          },
          {
            id: "B",
            text: "Whether the house's exterior paint matches neighborhood guidelines",
          },
          {
            id: "C",
            text: "The developer's social media follower count",
          },
          {
            id: "D",
            text: "The exact commute distance to Soekarno-Hatta airport",
          },
        ],
        correctOptionId: "A",
        explanation:
          "SLIK OJK (formerly BI Checking) shows every applicant's loan, credit card, and paylater repayment history. Unresolved arrears (Kol 3–5) commonly trigger KPR rejections until settled and cleared.",
      },
      {
        difficulty: "Mid",
        category: "KPR Financing & Regulations",
        question:
          "A buyer agrees to buy a secondary house for Rp 2.0 billion with a 20% down payment plan, but the bank's independent appraisal values the house at Rp 1.75 billion. What happens to the KPR loan ceiling?",
        options: [
          {
            id: "A",
            text: "The bank typically caps financing based on the lower appraisal value (Rp 1.75B), meaning the buyer must cover the resulting cash shortfall in addition to standard DP",
          },
          {
            id: "B",
            text: "The seller is legally forced to refund 100% of past PBB taxes",
          },
          {
            id: "C",
            text: "The bank automatically lends Rp 2.5 billion to compensate",
          },
          {
            id: "D",
            text: "The buyer's BPHTB drops to zero automatically",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Banks underwrite collateral against appraised market value rather than agreed transaction price. When appraisal comes in below purchase price, the buyer must top up equity or renegotiate price.",
      },
      {
        difficulty: "Senior",
        category: "KPR Financing & Regulations",
        question:
          "What practical risk must an advisor clearly explain to a KPR borrower selecting a '2-year low fixed rate' promotional mortgage?",
        options: [
          {
            id: "A",
            text: "Once the fixed period expires, the loan shifts to a floating rate tied to market benchmarks, which can significantly raise monthly installments—plus early-payoff penalties may apply",
          },
          {
            id: "B",
            text: "The property's SHM automatically reverts to the bank after year two even if paid on time",
          },
          {
            id: "C",
            text: "Fixed-rate KPR loans prohibit homeowners from living in the property",
          },
          {
            id: "D",
            text: "After year two, the borrower must pay BPHTB a second time",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Payment shock when moving from promo fixed rates to floating rates (often higher by several percentage points) is a major borrower risk. Stress-testing Debt-Service Ratio (DSR) at floating rates is essential.",
      },
      {
        difficulty: "Mid",
        category: "KPR Financing & Regulations",
        question:
          "In Indonesia, how does KPR Syariah (e.g., Murabahah or Musyarakah Mutanaqisah) fundamentally differ from conventional KPR?",
        options: [
          {
            id: "A",
            text: "Instead of charging compounding floating interest, KPR Syariah uses Sharia-compliant sale/partnership contracts with transparent margin or rental-share schedules",
          },
          {
            id: "B",
            text: "KPR Syariah requires no down payment, no income verification, and no collateral certificate",
          },
          {
            id: "C",
            text: "KPR Syariah can only be used for commercial warehouses outside Java",
          },
          {
            id: "D",
            text: "KPR Syariah transfers ownership without an AJB or PPAT",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Sharia mortgages avoid interest (riba) via contracts such as Murabahah (fixed agreed margin, giving installment certainty across the tenor) or MMQ, while still requiring income checks, appraisal, and formal collateral registration.",
      },
      {
        difficulty: "Senior",
        category: "Deeds & Legalities (PPJB & AJB)",
        question:
          "A buyer is purchasing a pre-owned home from a married seller whose SHM is under one spouse's name, acquired during marriage with no prenuptial agreement. Whose consent is required at AJB signing?",
        options: [
          {
            id: "A",
            text: "Both spouses (persetujuan suami/istri), because property acquired during marriage without separation of assets is joint marital property (harta bersama)",
          },
          {
            id: "B",
            text: "Only the spouse whose name is printed on the SHM",
          },
          {
            id: "C",
            text: "Only the property agent and the neighborhood RT head",
          },
          {
            id: "D",
            text: "No consent is needed if the property price is below Rp 5 billion",
          },
        ],
        correctOptionId: "A",
        explanation:
          "Under Indonesian marriage and agrarian practice, selling harta bersama requires formal spousal consent before the PPAT. Missing spousal consent can render an AJB vulnerable to legal challenge.",
      },
      {
        difficulty: "Junior",
        category: "Property Taxes (BPHTB & PPh)",
        question:
          "Aside from the down payment and BPHTB, which closing costs should a first-time KPR buyer budget for?",
        options: [
          {
            id: "A",
            text: "Bank provision & admin fees, appraisal fee, life & fire insurance, and PPAT/notary fees (AJB, balik nama, APHT)",
          },
          {
            id: "B",
            text: "Only the seller's PPh Final and annual developer shareholder dividends",
          },
          {
            id: "C",
            text: "No additional fees exist once the booking fee is paid",
          },
          {
            id: "D",
            text: "A mandatory 20% municipal luxury surcharge on all homes",
          },
        ],
        correctOptionId: "A",
        explanation:
          "KPR buyers commonly underestimate non-DP closing costs (typically several percent of the property/loan value) covering bank administration, appraisal, insurance, BPHTB, and PPAT/mortgage deed registration.",
      },
    ],
  },
};
