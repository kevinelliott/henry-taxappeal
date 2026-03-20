// 50-state property tax appeal data
// Sources: State revenue departments, county assessor offices

export interface StateAppealData {
  state: string;
  abbr: string;
  appealDeadline: string; // description of deadline
  appealBody: string; // who you appeal to
  evidenceTypes: string[];
  assessmentCycle: string; // how often properties are reassessed
  homesteadExemption: string | null;
  avgTaxRate: number; // per $100 of assessed value
  appealFee: string;
  successRate: string; // estimated success rate for appeals
  statutes: string[]; // relevant legal citations
  tips: string[];
}

export const stateData: Record<string, StateAppealData> = {
  AL: {
    state: "Alabama",
    abbr: "AL",
    appealDeadline: "Within 30 days of notice of assessed value (typically by March 1)",
    appealBody: "County Board of Equalization",
    evidenceTypes: ["Recent comparable sales", "Independent appraisal", "Photos of property condition issues", "Construction cost data"],
    assessmentCycle: "Every 4 years (varies by county)",
    homesteadExemption: "Up to $4,000 of assessed value for primary residence",
    avgTaxRate: 0.41,
    appealFee: "Free",
    successRate: "~35% of appeals result in reduction",
    statutes: ["Ala. Code § 40-7-25", "Ala. Code § 40-3-1 et seq."],
    tips: ["Alabama assesses at 10% of fair market value for homesteads", "Class III property (owner-occupied residential) gets the lowest rate"]
  },
  AK: {
    state: "Alaska",
    abbr: "AK",
    appealDeadline: "30 days after assessment notice (varies by borough)",
    appealBody: "Borough Board of Equalization",
    evidenceTypes: ["Comparable sales", "Appraisal report", "Property condition documentation"],
    assessmentCycle: "Annually",
    homesteadExemption: "First $150,000 of assessed value for seniors/disabled",
    avgTaxRate: 1.19,
    appealFee: "Free in most boroughs",
    successRate: "~30% success rate",
    statutes: ["AS 29.45.190", "AS 29.45.210"],
    tips: ["No state income tax — property taxes are a primary revenue source", "Appeal to borough first, then Superior Court"]
  },
  AZ: {
    state: "Arizona",
    abbr: "AZ",
    appealDeadline: "Within 60 days of notice of value (typically by April 18)",
    appealBody: "County Assessor, then State Board of Equalization",
    evidenceTypes: ["Comparable sales within 1 mile", "Appraisal", "Photos showing condition", "Income/expense data for rental"],
    assessmentCycle: "Annually (physical inspection every 4-5 years)",
    homesteadExemption: "No traditional homestead exemption; Proposition 117 caps value growth at 5%/year",
    avgTaxRate: 0.62,
    appealFee: "Free at county level; $25 at state board",
    successRate: "~40% of petitions result in reduction",
    statutes: ["A.R.S. § 42-16051 et seq.", "A.R.S. § 42-11054"],
    tips: ["Arizona uses Limited Property Value (LPV) which caps growth at 5%/year", "Full Cash Value vs LPV — appeal the Full Cash Value"]
  },
  CA: {
    state: "California",
    abbr: "CA",
    appealDeadline: "July 2 – November 30 for regular assessment; within 60 days for supplemental",
    appealBody: "County Assessment Appeals Board",
    evidenceTypes: ["Comparable sales", "Independent appraisal", "Income approach (rentals)", "Cost approach", "Market decline evidence"],
    assessmentCycle: "Proposition 13: base year value + max 2%/year increase; reassessed on sale/new construction",
    homesteadExemption: "$7,000 of assessed value ($70 annual savings)",
    avgTaxRate: 0.74,
    appealFee: "Free in most counties",
    successRate: "~50-60% of appeals result in reduction in decline markets",
    statutes: ["Cal. Rev. & Tax. Code § 51", "Cal. Rev. & Tax. Code § 1603", "Proposition 8 (temporary decline in value)"],
    tips: [
      "Prop 13 limits increases to 2%/year — but you can appeal for DECREASES when market drops",
      "Proposition 8 allows temporary reduction below Prop 13 base — powerful in market downturns",
      "File by November 30 — no exceptions",
      "Los Angeles County alone processes 100,000+ appeals in bad years"
    ]
  },
  CO: {
    state: "Colorado",
    abbr: "CO",
    appealDeadline: "June 1 – June 15 (15-day window after Notice of Valuation)",
    appealBody: "County Board of Equalization, then State Board of Assessment Appeals",
    evidenceTypes: ["Comparable sales (18-month study period)", "Appraisal", "Property condition issues", "Income approach"],
    assessmentCycle: "Every 2 years (odd years)",
    homesteadExemption: "50% of first $200,000 of value for seniors 65+",
    avgTaxRate: 0.51,
    appealFee: "Free at county; $25 at state board",
    successRate: "~45% result in reduction",
    statutes: ["C.R.S. § 39-5-122", "C.R.S. § 39-8-106"],
    tips: ["Colorado uses a strict 18-month data study period — only sales in that window count", "Residential assessment rate is 6.765% of actual value (one of lowest in US)"]
  },
  CT: {
    state: "Connecticut",
    abbr: "CT",
    appealDeadline: "February 20 after the Grand List date (October 1)",
    appealBody: "Board of Assessment Appeals",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property inspection report", "Construction defects"],
    assessmentCycle: "Every 5 years (revaluation required by statute)",
    homesteadExemption: "Varies by municipality; $10,000-$50,000 for veterans/seniors",
    avgTaxRate: 2.14,
    appealFee: "Free",
    successRate: "~35% success rate",
    statutes: ["Conn. Gen. Stat. § 12-111", "Conn. Gen. Stat. § 12-117a"],
    tips: ["Connecticut has some of the highest property taxes in the nation", "Assessment at 70% of fair market value", "After board appeal, can go to Superior Court within 2 months"]
  },
  FL: {
    state: "Florida",
    abbr: "FL",
    appealDeadline: "Within 25 days of TRIM notice (typically August-September)",
    appealBody: "Value Adjustment Board (VAB)",
    evidenceTypes: ["Comparable sales", "Appraisal", "Cost approach", "Income approach", "Photos"],
    assessmentCycle: "Annually (January 1 assessment date)",
    homesteadExemption: "Up to $50,000 of assessed value + Save Our Homes cap (3%/year or CPI)",
    avgTaxRate: 0.89,
    appealFee: "$15",
    successRate: "~55% of VAB petitions result in reduction",
    statutes: ["Fla. Stat. § 194.011", "Fla. Stat. § 193.155 (Save Our Homes)"],
    tips: [
      "Save Our Homes caps annual increases at 3% or CPI (whichever is lower) — VERY powerful",
      "Portability: you can transfer up to $500K of SOH benefit to a new FL home",
      "TRIM notice is the trigger — file within 25 days or lose your right for the year",
      "VAB hearings are informal — you present to a special magistrate"
    ]
  },
  GA: {
    state: "Georgia",
    abbr: "GA",
    appealDeadline: "Within 45 days of assessment notice",
    appealBody: "County Board of Tax Assessors, then Board of Equalization",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property condition evidence", "Income/expense data"],
    assessmentCycle: "Annually (January 1 assessment date)",
    homesteadExemption: "$2,000 of assessed value statewide; additional local exemptions vary",
    avgTaxRate: 0.92,
    appealFee: "Free",
    successRate: "~40% success rate",
    statutes: ["O.C.G.A. § 48-5-311", "O.C.G.A. § 48-5-299"],
    tips: ["Georgia assesses at 40% of fair market value", "You can choose arbitration, Board of Equalization, or hearing officer"]
  },
  IL: {
    state: "Illinois",
    abbr: "IL",
    appealDeadline: "30 days after publication of township assessment (varies by county; Cook County has its own schedule)",
    appealBody: "County Board of Review; Cook County Board of Review",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property condition photos", "Income data", "Equity comparables"],
    assessmentCycle: "Every 4 years (Cook County triennial by district)",
    homesteadExemption: "$10,000 reduction in EAV (Cook County); $6,000 elsewhere",
    avgTaxRate: 2.27,
    appealFee: "Free",
    successRate: "~40-50% in Cook County",
    statutes: ["35 ILCS 200/16-35", "35 ILCS 200/16-55"],
    tips: [
      "Illinois has the second-highest property taxes nationally",
      "Cook County uses different levels of assessment for residential (10%) vs commercial (25%)",
      "After Board of Review, appeal to Property Tax Appeal Board (PTAB) or Circuit Court",
      "Homeowner exemption + Senior exemption can stack"
    ]
  },
  MA: {
    state: "Massachusetts",
    abbr: "MA",
    appealDeadline: "Within 30 days of actual (not estimated) tax bill — typically February 1",
    appealBody: "Local Board of Assessors, then Appellate Tax Board",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property condition", "Cost to cure defects"],
    assessmentCycle: "Annually (certification every 3 years by DOR)",
    homesteadExemption: "$125,000 equity protection (not tax exemption); various local exemptions for seniors/veterans",
    avgTaxRate: 1.23,
    appealFee: "Free at local level; $25-65 at Appellate Tax Board",
    successRate: "~30% success rate",
    statutes: ["M.G.L. c. 59 § 59", "M.G.L. c. 58A"],
    tips: ["Must file abatement with local assessors FIRST — cannot skip to ATB", "30-day deadline is strict and runs from mailing of actual bill"]
  },
  NJ: {
    state: "New Jersey",
    abbr: "NJ",
    appealDeadline: "April 1 (or January 15 in non-revaluation years for some counties)",
    appealBody: "County Tax Board, then Tax Court of New Jersey",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property inspection", "Income/expense statements"],
    assessmentCycle: "Varies; many municipalities haven't revalued in 10-20 years",
    homesteadExemption: "Homestead Benefit Program (income-based rebate, not exemption)",
    avgTaxRate: 2.49,
    appealFee: "$25-150 depending on assessment amount",
    successRate: "~50% of appeals result in reduction",
    statutes: ["N.J.S.A. 54:3-21", "N.J.S.A. 54:51A-1"],
    tips: [
      "New Jersey has the HIGHEST property taxes in the nation (avg $8,885/year)",
      "Common Level Range — if your assessment exceeds the CLR, you have a strong case",
      "Many municipalities are decades overdue for revaluation — creates gross inequities",
      "Tax Court allows de novo review — fresh look at the evidence"
    ]
  },
  NY: {
    state: "New York",
    abbr: "NY",
    appealDeadline: "Grievance Day — 4th Tuesday in May (varies by jurisdiction; NYC: January 15 - March 15)",
    appealBody: "Board of Assessment Review; NYC: Tax Commission",
    evidenceTypes: ["Comparable sales", "Appraisal", "Income/expense data", "Photos of property condition", "STAR exemption documentation"],
    assessmentCycle: "Varies widely — some municipalities haven't reassessed in 50+ years",
    homesteadExemption: "STAR: $30,000 exemption; Enhanced STAR (65+): market value exemption varies",
    avgTaxRate: 1.72,
    appealFee: "Free at Board of Assessment Review",
    successRate: "~45% success rate (higher in NYC)",
    statutes: ["RPTL § 524", "RPTL § 706", "RPTL § 720"],
    tips: [
      "Equalization rates vary wildly — a 50% equalization rate means your assessed value should be half market value",
      "NYC uses a different system with 4 tax classes and caps on annual increases",
      "If your municipality hasn't reassessed in decades, comparable assessment equity arguments are powerful",
      "Small Claims Assessment Review (SCAR) available for 1-3 family homes — simplified, no lawyer needed"
    ]
  },
  TX: {
    state: "Texas",
    abbr: "TX",
    appealDeadline: "May 15 or within 30 days of notice, whichever is later",
    appealBody: "Appraisal Review Board (ARB)",
    evidenceTypes: ["Comparable sales", "Independent appraisal", "Equity comparables (unequal appraisal)", "Photos of condition issues", "Repair estimates"],
    assessmentCycle: "Annually (January 1 appraisal date)",
    homesteadExemption: "$100,000 for school taxes + 20% of appraised value; 10% annual increase cap",
    avgTaxRate: 1.80,
    appealFee: "Free",
    successRate: "~60-70% of protests result in reduction (Texas is very protest-friendly)",
    statutes: ["Tex. Tax Code § 41.41", "Tex. Tax Code § 42.01", "Tex. Tax Code § 23.23 (10% cap)"],
    tips: [
      "Texas has NO state income tax — property taxes are the #1 revenue source and are HIGH",
      "You can protest EVERY YEAR and many Texans do",
      "Unequal appraisal argument: your home is assessed higher than comparable nearby homes (equity)",
      "10% homestead cap limits annual appraised value increase — claim it immediately",
      "ARB hearing is informal — bring 5 comparable sales and photos of any issues",
      "If you disagree with ARB, binding arbitration costs $500 (refundable if you win 'substantially')"
    ]
  },
  WA: {
    state: "Washington",
    abbr: "WA",
    appealDeadline: "Within 60 days of assessment notice (typically July 1)",
    appealBody: "County Board of Equalization",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property condition documentation", "Income/expense data"],
    assessmentCycle: "Annually (physical inspection every 4-6 years)",
    homesteadExemption: "Seniors/disabled: income-based exemption up to $75,000 of assessed value",
    avgTaxRate: 1.03,
    appealFee: "Free",
    successRate: "~35% success rate",
    statutes: ["RCW 84.48.010", "RCW 84.08.130"],
    tips: ["No state income tax — property taxes + sales tax are primary revenue", "1% annual levy limit restricts how fast total property tax revenue can grow"]
  },
  PA: {
    state: "Pennsylvania",
    abbr: "PA",
    appealDeadline: "Varies by county (typically August 1 - October 1)",
    appealBody: "County Board of Assessment Appeals",
    evidenceTypes: ["Comparable sales", "Appraisal", "Common Level Ratio analysis", "Property condition"],
    assessmentCycle: "Varies — some counties haven't reassessed since the 1970s",
    homesteadExemption: "Varies by school district; Act 50 allows up to $18,000",
    avgTaxRate: 1.58,
    appealFee: "$25-40 depending on county",
    successRate: "~40% success rate",
    statutes: ["72 P.S. § 5020-518.1", "53 Pa.C.S. § 8844"],
    tips: [
      "Pennsylvania's Common Level Ratio (CLR) is KEY — it adjusts old assessments to current market",
      "If your assessment divided by CLR exceeds fair market value, you have a strong case",
      "Many PA counties are decades behind on reassessment — creates massive inequities",
      "Philadelphia uses its own system (OPA) separate from county rules"
    ]
  },
  OH: {
    state: "Ohio",
    abbr: "OH",
    appealDeadline: "January 1 - March 31 of the year following revaluation",
    appealBody: "County Board of Revision",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property condition evidence", "Income approach"],
    assessmentCycle: "Every 6 years with triennial updates",
    homesteadExemption: "$25,000 of market value for 65+ or disabled",
    avgTaxRate: 1.56,
    appealFee: "Free",
    successRate: "~45% success rate",
    statutes: ["ORC § 5715.19", "ORC § 5717.01"],
    tips: ["Ohio assesses at 35% of market value", "Complaints must be filed within the strict filing window", "After Board of Revision, appeal to Board of Tax Appeals or Common Pleas Court"]
  },
  MI: {
    state: "Michigan",
    abbr: "MI",
    appealDeadline: "March Board of Review meeting (typically second Monday in March)",
    appealBody: "Local Board of Review, then Michigan Tax Tribunal",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property condition photos", "Construction cost data"],
    assessmentCycle: "Annually (Proposal A caps taxable value increases at inflation or 5%)",
    homesteadExemption: "Principal Residence Exemption: exempt from 18-mill school operating tax",
    avgTaxRate: 1.54,
    appealFee: "Free at Board of Review; $50+ at Tax Tribunal",
    successRate: "~40% success rate",
    statutes: ["MCL 211.30", "MCL 205.731 et seq."],
    tips: ["Proposal A caps taxable value growth at CPI or 5% — but assessed value (SEV) can jump on sale", "Uncap on transfer: taxable value resets to 50% of market value when property sells", "Must attend March Board of Review FIRST before Tax Tribunal"]
  },
  NC: {
    state: "North Carolina",
    abbr: "NC",
    appealDeadline: "Within 30 days of assessment notice during revaluation year",
    appealBody: "County Board of Equalization and Review",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property condition", "Income approach"],
    assessmentCycle: "Every 4-8 years (counties choose; minimum every 8 years)",
    homesteadExemption: "$25,000 or 50% of appraised value (whichever greater) for 65+ or disabled with income under $36,700",
    avgTaxRate: 0.84,
    appealFee: "Free",
    successRate: "~35% success rate",
    statutes: ["N.C.G.S. § 105-322", "N.C.G.S. § 105-290"],
    tips: ["North Carolina assesses at 100% of market value", "Revaluation years are the critical time to appeal — between revaluations, values rarely change"]
  },
  VA: {
    state: "Virginia",
    abbr: "VA",
    appealDeadline: "Varies by locality — typically within 30 days of assessment notice or by April 15",
    appealBody: "Local Board of Equalization",
    evidenceTypes: ["Comparable sales", "Appraisal", "Property condition", "Income data"],
    assessmentCycle: "Every 1-4 years depending on locality",
    homesteadExemption: "Varies by locality; many offer exemptions for 65+ or disabled",
    avgTaxRate: 0.82,
    appealFee: "Free",
    successRate: "~35% success rate",
    statutes: ["Va. Code § 58.1-3379", "Va. Code § 58.1-3984"],
    tips: ["Virginia has widely varying rates by locality — Fairfax County vs rural areas can differ 3x", "Assessment must reflect fair market value as of January 1"]
  },
  // Remaining states with summary data
  AR: { state: "Arkansas", abbr: "AR", appealDeadline: "3rd Monday in August", appealBody: "County Equalization Board", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 3-5 years", homesteadExemption: "$350 tax credit for homestead", avgTaxRate: 0.62, appealFee: "Free", successRate: "~30%", statutes: ["A.C.A. § 26-27-317"], tips: ["Assessment at 20% of market value"] },
  DE: { state: "Delaware", abbr: "DE", appealDeadline: "Varies by county (typically April-May)", appealBody: "County Board of Assessment Review", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Rarely — some counties haven't since 1980s", homesteadExemption: "None statewide; county programs for seniors", avgTaxRate: 0.57, appealFee: "Free", successRate: "~35%", statutes: ["9 Del.C. § 8311"], tips: ["Delaware has some of the lowest property taxes nationally"] },
  HI: { state: "Hawaii", abbr: "HI", appealDeadline: "Within 30 days of assessment notice", appealBody: "County Board of Review", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "$100,000-$160,000 depending on county and age", avgTaxRate: 0.28, appealFee: "Free", successRate: "~25%", statutes: ["HRS § 246-36"], tips: ["Lowest effective tax rate in the US despite high home values"] },
  ID: { state: "Idaho", abbr: "ID", appealDeadline: "4th Monday in June", appealBody: "County Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "50% of value up to $125,000 for primary residence", avgTaxRate: 0.69, appealFee: "Free", successRate: "~35%", statutes: ["Idaho Code § 63-501A"], tips: ["Idaho home values have surged — many assessments are inflated"] },
  IN: { state: "Indiana", abbr: "IN", appealDeadline: "June 15 for most counties", appealBody: "County Property Tax Assessment Board of Appeals", evidenceTypes: ["Comparable sales", "Appraisal", "Property condition"], assessmentCycle: "Annually with trending", homesteadExemption: "60% of first $45,000 + 35% of remainder (capped)", avgTaxRate: 0.85, appealFee: "Free", successRate: "~40%", statutes: ["IC 6-1.1-15"], tips: ["Indiana caps property tax at 1% of assessed value for homesteads"] },
  IA: { state: "Iowa", abbr: "IA", appealDeadline: "April 2 - April 30", appealBody: "Local Board of Review", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 2 years", homesteadExemption: "$4,850 of taxable value", avgTaxRate: 1.57, appealFee: "Free", successRate: "~35%", statutes: ["Iowa Code § 441.37"], tips: ["Iowa rollback adjusts assessed value — residential is ~55% of market value"] },
  KS: { state: "Kansas", abbr: "KS", appealDeadline: "Within 30 days of notice (typically March 15)", appealBody: "County Appraiser, then Board of Tax Appeals", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "Income-based refund program for low-income homeowners", avgTaxRate: 1.41, appealFee: "Free", successRate: "~35%", statutes: ["K.S.A. § 79-1606"], tips: ["Kansas assesses residential at 11.5% of appraised value"] },
  KY: { state: "Kentucky", abbr: "KY", appealDeadline: "Within 1 year of assessment", appealBody: "County PVA Conference, then County Board of Assessment Appeals", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 4 years", homesteadExemption: "$46,350 for 65+ or disabled", avgTaxRate: 0.86, appealFee: "Free", successRate: "~35%", statutes: ["KRS § 133.120"], tips: ["Kentucky assesses at 100% fair cash value"] },
  LA: { state: "Louisiana", abbr: "LA", appealDeadline: "Within 15 days of assessment list publication (typically August-September)", appealBody: "Parish Board of Review, then Louisiana Tax Commission", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 4 years", homesteadExemption: "First $7,500 of assessed value (worth ~$75,000 market value)", avgTaxRate: 0.55, appealFee: "Free", successRate: "~30%", statutes: ["La. R.S. 47:1992"], tips: ["Louisiana assesses at 10% of fair market value — generous homestead exemption"] },
  ME: { state: "Maine", abbr: "ME", appealDeadline: "Within 185 days of commitment of taxes", appealBody: "Local Board of Assessment Review", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Varies by municipality", homesteadExemption: "$25,000 for primary residence", avgTaxRate: 1.36, appealFee: "Free", successRate: "~30%", statutes: ["36 M.R.S.A. § 841"], tips: ["Maine has high property taxes relative to income"] },
  MD: { state: "Maryland", abbr: "MD", appealDeadline: "Within 45 days of assessment notice", appealBody: "Supervisor of Assessments, then Property Tax Assessment Appeals Board", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 3 years (triennial cycle with phase-in)", homesteadExemption: "Homestead Tax Credit caps annual assessment increase at 10%", avgTaxRate: 1.09, appealFee: "Free", successRate: "~40%", statutes: ["Md. Tax-Property Code § 14-502"], tips: ["Maryland phases in reassessment increases over 3 years — smooths tax shocks"] },
  MN: { state: "Minnesota", abbr: "MN", appealDeadline: "April 30 (for Open Book meetings) or by filing with Tax Court by April 30", appealBody: "Local Board of Appeal and Equalization, then Tax Court", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "Market Value Homestead Credit (up to ~$304,000 assessed value)", avgTaxRate: 1.12, appealFee: "Free at local level", successRate: "~35%", statutes: ["Minn. Stat. § 274.01"], tips: ["Minnesota's Homestead Market Value Exclusion provides significant tax reduction"] },
  MS: { state: "Mississippi", abbr: "MS", appealDeadline: "Within 15 days after Board of Supervisors meets (typically April)", appealBody: "County Board of Supervisors", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 4 years", homesteadExemption: "First $7,500 of assessed value", avgTaxRate: 0.81, appealFee: "Free", successRate: "~30%", statutes: ["Miss. Code § 27-35-133"], tips: ["Mississippi assesses at 10% of true value for homesteads"] },
  MO: { state: "Missouri", abbr: "MO", appealDeadline: "Before the first Monday in July of the reassessment year", appealBody: "County Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 2 years (odd years)", homesteadExemption: "Tax credit (not exemption) for seniors 65+ based on income", avgTaxRate: 0.97, appealFee: "Free", successRate: "~35%", statutes: ["RSMo § 138.060"], tips: ["Missouri assesses residential at 19% of market value"] },
  MT: { state: "Montana", abbr: "MT", appealDeadline: "Within 30 days of assessment notice", appealBody: "County Tax Appeal Board", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 2 years", homesteadExemption: "None statewide; property tax assistance for low-income", avgTaxRate: 0.84, appealFee: "Free", successRate: "~30%", statutes: ["MCA § 15-7-102"], tips: ["Montana has no sales tax — property taxes are a significant revenue source"] },
  NE: { state: "Nebraska", abbr: "NE", appealDeadline: "June 1 - June 30", appealBody: "County Board of Equalization, then Tax Equalization and Review Commission", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "Income-based exemption for 65+ or disabled", avgTaxRate: 1.73, appealFee: "Free at county; $25 at TERC", successRate: "~40%", statutes: ["Neb. Rev. Stat. § 77-1502"], tips: ["Nebraska has high property taxes — appeals are worth the effort"] },
  NV: { state: "Nevada", abbr: "NV", appealDeadline: "January 15", appealBody: "County Board of Equalization, then State Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually (by county assessor)", homesteadExemption: "Property tax abatement caps increases at 3% (primary) or 8% (other)", avgTaxRate: 0.60, appealFee: "Free", successRate: "~35%", statutes: ["NRS 361.356", "NRS 361.357"], tips: ["Nevada's abatement caps annual tax BILL increases at 3% for primary residences"] },
  NH: { state: "New Hampshire", abbr: "NH", appealDeadline: "March 1 (or within 30 days of final tax bill)", appealBody: "Local Board of Tax and Land Appeals or Superior Court", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 5 years", homesteadExemption: "None statewide; local options available", avgTaxRate: 2.18, appealFee: "$65 at BTLA", successRate: "~35%", statutes: ["RSA 76:16", "RSA 71-B:16"], tips: ["No income or sales tax — property taxes are extremely high (2nd in nation)"] },
  NM: { state: "New Mexico", abbr: "NM", appealDeadline: "Within 30 days of Notice of Valuation", appealBody: "County Valuation Protests Board", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 2 years for residential", homesteadExemption: "$2,000 head-of-family exemption; $4,000 for veterans", avgTaxRate: 0.80, appealFee: "Free", successRate: "~35%", statutes: ["NMSA § 7-38-24"], tips: ["New Mexico assesses at 33.3% of market value"] },
  ND: { state: "North Dakota", abbr: "ND", appealDeadline: "Before first Monday in April (for city) or June (for county)", appealBody: "City/County Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "Income-based credit for homeowners", avgTaxRate: 0.98, appealFee: "Free", successRate: "~30%", statutes: ["NDCC § 57-23"], tips: ["North Dakota assesses at 50% of true and full value for residential"] },
  OK: { state: "Oklahoma", abbr: "OK", appealDeadline: "Before 2nd Monday in April (informal); formal by April 30", appealBody: "County Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "$1,000 of assessed value (first $7,143 of market value)", avgTaxRate: 0.90, appealFee: "Free", successRate: "~35%", statutes: ["68 O.S. § 2876"], tips: ["Oklahoma assesses at 11-14% of fair market value"] },
  OR: { state: "Oregon", abbr: "OR", appealDeadline: "January 1 - December 31 petitions accepted; BOPTA hearing by March 15", appealBody: "County Board of Property Tax Appeals (BOPTA), then Oregon Tax Court", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually (Measure 50 limits assessed value growth to 3%/year)", homesteadExemption: "None; Measure 50 compressed tax rates provide de facto cap", avgTaxRate: 0.97, appealFee: "Free at BOPTA; $50-250 at Tax Court", successRate: "~40%", statutes: ["ORS 309.100", "ORS 305.275"], tips: ["Measure 50 caps assessed value growth at 3%/year — but Real Market Value can far exceed this"] },
  RI: { state: "Rhode Island", abbr: "RI", appealDeadline: "Within 90 days of first tax payment due date", appealBody: "Local Tax Assessor, then District Court", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 9 years with interim updates every 3 years", homesteadExemption: "Varies by municipality; $15,000-$34,600", avgTaxRate: 1.63, appealFee: "Free at local level", successRate: "~35%", statutes: ["R.I.G.L. § 44-5-26"], tips: ["Rhode Island has high property taxes — appeal is worth the effort"] },
  SC: { state: "South Carolina", abbr: "SC", appealDeadline: "Within 90 days of assessment notice in reassessment year", appealBody: "County Assessor, then County Board of Assessment Appeals", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 5 years", homesteadExemption: "First $50,000 of fair market value exempt from school operating tax", avgTaxRate: 0.57, appealFee: "Free", successRate: "~35%", statutes: ["S.C. Code § 12-60-2510"], tips: ["SC assesses owner-occupied residential at 4% vs 6% for other properties — claim legal residence status"] },
  SD: { state: "South Dakota", abbr: "SD", appealDeadline: "3rd Monday in March (county equalization); appeal to circuit court within 30 days after", appealBody: "County Director of Equalization, then Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "Sales tax on food reduction + property tax relief for 65+ (income-based)", avgTaxRate: 1.31, appealFee: "Free", successRate: "~30%", statutes: ["SDCL § 10-11-22"], tips: ["No state income tax — property taxes are a primary revenue source"] },
  TN: { state: "Tennessee", abbr: "TN", appealDeadline: "During the equalization period (typically May-June of reappraisal year)", appealBody: "County Board of Equalization, then State Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Every 4-6 years depending on county", homesteadExemption: "Tax freeze for 65+ with income under $42,440", avgTaxRate: 0.71, appealFee: "Free", successRate: "~35%", statutes: ["T.C.A. § 67-5-1407"], tips: ["Tennessee assesses residential at 25% of appraised value"] },
  UT: { state: "Utah", abbr: "UT", appealDeadline: "September 15 (or within 45 days of notice, whichever is later)", appealBody: "County Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "45% reduction in fair market value for primary residence", avgTaxRate: 0.63, appealFee: "Free", successRate: "~35%", statutes: ["Utah Code § 59-2-1004"], tips: ["Utah's 45% residential exemption is very generous — make sure you're receiving it"] },
  VT: { state: "Vermont", abbr: "VT", appealDeadline: "Within 14 days of Grand List lodging (typically April)", appealBody: "Local Board of Civil Authority, then Director of Property Valuation and Review", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Varies — many towns haven't reappraised in decades", homesteadExemption: "Income-based; state funds education tax reduction", avgTaxRate: 1.90, appealFee: "Free", successRate: "~30%", statutes: ["32 V.S.A. § 4461"], tips: ["Vermont has high property taxes; education taxes are statewide"] },
  WV: { state: "West Virginia", abbr: "WV", appealDeadline: "February 1 - February 20", appealBody: "County Commission sitting as Board of Equalization and Review", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Ongoing with equalization", homesteadExemption: "$20,000 of assessed value for 65+ or disabled", avgTaxRate: 0.58, appealFee: "Free", successRate: "~30%", statutes: ["W.Va. Code § 11-3-24"], tips: ["West Virginia assesses at 60% of market value for Class II (residential)"] },
  WI: { state: "Wisconsin", abbr: "WI", appealDeadline: "Within 30 days of assessment notice (typically during Open Book or Board of Review)", appealBody: "Board of Review", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually (varies; full revaluation cycles differ)", homesteadExemption: "Lottery and Gaming Credit + School Levy Tax Credit (applied automatically)", avgTaxRate: 1.85, appealFee: "Free", successRate: "~35%", statutes: ["Wis. Stat. § 70.47"], tips: ["Wisconsin requires assessment at full value — if your assessment exceeds market value, you have a case"] },
  WY: { state: "Wyoming", abbr: "WY", appealDeadline: "May 1 - June 1 of assessment year", appealBody: "County Board of Equalization", evidenceTypes: ["Comparable sales", "Appraisal"], assessmentCycle: "Annually", homesteadExemption: "Veteran exemption: $3,000 of assessed value", avgTaxRate: 0.61, appealFee: "Free", successRate: "~30%", statutes: ["Wyo. Stat. § 39-13-109"], tips: ["Wyoming assesses residential at 9.5% of fair market value — no income tax state"] },
  DC: { state: "District of Columbia", abbr: "DC", appealDeadline: "April 1 (for real property)", appealBody: "DC Office of Administrative Hearings, Real Property Tax Appeals Commission", evidenceTypes: ["Comparable sales", "Appraisal", "Income approach"], assessmentCycle: "Annually", homesteadExemption: "$84,000 of assessed value + 10% assessment cap", avgTaxRate: 0.56, appealFee: "Free", successRate: "~40%", statutes: ["D.C. Code § 47-825.01a"], tips: ["DC's 10% assessment cap is powerful — make sure your homestead deduction is applied"] },
};

// Helper to get all states sorted
export function getAllStates(): StateAppealData[] {
  return Object.values(stateData).sort((a, b) => a.state.localeCompare(b.state));
}

// Get state by abbreviation
export function getState(abbr: string): StateAppealData | undefined {
  return stateData[abbr.toUpperCase()];
}

// National averages for comparison
export const nationalAverages = {
  avgPropertyTax: 2471, // per year (2023 Census data)
  avgAssessedValueAccuracy: 0.65, // 65% of assessments within 10% of market value
  avgAppealSuccessRate: 0.40, // 40% of appeals result in reduction
  avgReduction: 0.10, // 10% average reduction when successful
  totalHomeowners: 85_000_000,
  overassessedEstimate: 0.35, // ~35% of properties overassessed
};
