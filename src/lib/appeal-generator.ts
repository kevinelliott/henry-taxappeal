import { StateAppealData, getState } from './state-data';

export interface PropertyInfo {
  ownerName: string;
  propertyAddress: string;
  city: string;
  state: string; // abbreviation
  zip: string;
  parcelNumber?: string;
  assessedValue: number;
  estimatedMarketValue: number;
  yearBuilt?: number;
  sqft?: number;
  bedrooms?: number;
  bathrooms?: number;
  propertyType: 'single-family' | 'condo' | 'townhouse' | 'multi-family';
  conditionIssues?: string[];
  comparableSales?: ComparableSale[];
}

export interface ComparableSale {
  address: string;
  salePrice: number;
  saleDate: string;
  sqft?: number;
  bedrooms?: number;
  notes?: string;
}

export interface AppealAnalysis {
  overassessedPercent: number;
  potentialSavings: number;
  annualTaxSavings: number;
  appealStrength: 'strong' | 'moderate' | 'weak';
  stateData: StateAppealData;
  recommendations: string[];
}

export function analyzeAssessment(info: PropertyInfo): AppealAnalysis | null {
  const stateInfo = getState(info.state);
  if (!stateInfo) return null;

  const overassessedAmount = info.assessedValue - info.estimatedMarketValue;
  const overassessedPercent = overassessedAmount > 0 
    ? (overassessedAmount / info.estimatedMarketValue) * 100 
    : 0;

  const annualTaxSavings = overassessedAmount > 0 
    ? (overassessedAmount * stateInfo.avgTaxRate) / 100 
    : 0;

  const potentialSavings = annualTaxSavings * 5; // 5-year projection

  let appealStrength: 'strong' | 'moderate' | 'weak';
  const recommendations: string[] = [];

  if (overassessedPercent >= 15) {
    appealStrength = 'strong';
    recommendations.push(`Your property appears overassessed by ${overassessedPercent.toFixed(1)}% — well above the typical 10% threshold that assessors and appeal boards consider significant.`);
    recommendations.push(`At ${stateInfo.state}'s average tax rate, you could save approximately $${annualTaxSavings.toFixed(0)} per year.`);
  } else if (overassessedPercent >= 5) {
    appealStrength = 'moderate';
    recommendations.push(`Your property appears overassessed by ${overassessedPercent.toFixed(1)}%. While not extreme, this is worth appealing — especially with supporting evidence.`);
  } else {
    appealStrength = 'weak';
    recommendations.push(`Your property appears to be assessed within 5% of market value. An appeal may not yield significant savings, but you can still file if you have strong comparable sales data.`);
  }

  // State-specific recommendations
  recommendations.push(`In ${stateInfo.state}, appeals go to: ${stateInfo.appealBody}`);
  recommendations.push(`Deadline: ${stateInfo.appealDeadline}`);
  
  if (stateInfo.appealFee === "Free") {
    recommendations.push(`Good news: there's no fee to file an appeal in ${stateInfo.state}.`);
  } else {
    recommendations.push(`Filing fee: ${stateInfo.appealFee}`);
  }

  if (info.conditionIssues && info.conditionIssues.length > 0) {
    recommendations.push(`You've identified ${info.conditionIssues.length} condition issue(s) — document these with photos and repair estimates. Physical condition problems are strong evidence for reduced value.`);
  }

  if (info.comparableSales && info.comparableSales.length >= 3) {
    recommendations.push(`You have ${info.comparableSales.length} comparable sales — excellent. Three or more comps is the gold standard for appeal evidence.`);
  } else {
    recommendations.push(`Try to gather 3-5 comparable sales within 1 mile of your property, sold in the last 6-12 months, with similar size and features.`);
  }

  return {
    overassessedPercent,
    potentialSavings,
    annualTaxSavings,
    appealStrength,
    stateData: stateInfo,
    recommendations,
  };
}

export function generateAppealLetter(info: PropertyInfo, analysis: AppealAnalysis): string {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const stateInfo = analysis.stateData;

  let letter = `${today}

${info.ownerName}
${info.propertyAddress}
${info.city}, ${info.state} ${info.zip}

${stateInfo.appealBody}
RE: Property Tax Assessment Appeal
Property: ${info.propertyAddress}, ${info.city}, ${info.state} ${info.zip}
${info.parcelNumber ? `Parcel Number: ${info.parcelNumber}` : ''}
Assessment Year: ${new Date().getFullYear()}

Dear Members of the ${stateInfo.appealBody},

I am writing to formally appeal the assessed value of my property located at ${info.propertyAddress}, ${info.city}, ${info.state} ${info.zip}. I believe the current assessment of $${info.assessedValue.toLocaleString()} significantly exceeds the property's fair market value and respectfully request a reduction.

CURRENT ASSESSMENT vs. FAIR MARKET VALUE

The current assessed value is: $${info.assessedValue.toLocaleString()}
Based on my analysis of comparable sales, market conditions, and the property's actual condition, I believe the fair market value is: $${info.estimatedMarketValue.toLocaleString()}
This represents an overassessment of approximately ${analysis.overassessedPercent.toFixed(1)}%.

`;

  // Add comparable sales section if provided
  if (info.comparableSales && info.comparableSales.length > 0) {
    letter += `COMPARABLE SALES ANALYSIS

The following recently sold properties are comparable to mine in location, size, age, and features:

`;
    info.comparableSales.forEach((comp, i) => {
      letter += `${i + 1}. ${comp.address}
   Sale Price: $${comp.salePrice.toLocaleString()}
   Sale Date: ${comp.saleDate}
   ${comp.sqft ? `Size: ${comp.sqft.toLocaleString()} sq ft` : ''}
   ${comp.notes ? `Notes: ${comp.notes}` : ''}

`;
    });

    const avgPrice = info.comparableSales.reduce((sum, c) => sum + c.salePrice, 0) / info.comparableSales.length;
    letter += `The average sale price of these comparable properties is $${avgPrice.toLocaleString()}, which supports a fair market value significantly below the current assessment of $${info.assessedValue.toLocaleString()}.

`;
  }

  // Add condition issues
  if (info.conditionIssues && info.conditionIssues.length > 0) {
    letter += `PROPERTY CONDITION FACTORS

The following condition issues negatively impact the property's market value and do not appear to be reflected in the current assessment:

`;
    info.conditionIssues.forEach((issue, i) => {
      letter += `${i + 1}. ${issue}\n`;
    });
    letter += `
I have attached photographic documentation and/or repair estimates for these issues. These factors should be considered in determining fair market value.

`;
  }

  // Legal citations
  letter += `LEGAL BASIS

This appeal is filed pursuant to ${stateInfo.statutes.join(' and ')}, which provides property owners the right to challenge assessed values that exceed fair market value.

`;

  // State-specific additions
  if (stateInfo.tips.length > 0) {
    letter += `Under ${stateInfo.state} law, ${stateInfo.tips[0].toLowerCase().startsWith('no') ? stateInfo.tips[0] : stateInfo.tips[0].charAt(0).toLowerCase() + stateInfo.tips[0].slice(1)}

`;
  }

  letter += `REQUESTED ACTION

Based on the comparable sales data, property condition analysis, and applicable law, I respectfully request that the assessed value be reduced from $${info.assessedValue.toLocaleString()} to $${info.estimatedMarketValue.toLocaleString()}, which more accurately reflects the property's fair market value.

I am prepared to present additional evidence at a hearing if requested. Please contact me to schedule a hearing or to discuss this appeal.

Respectfully submitted,


____________________________
${info.ownerName}
${info.propertyAddress}
${info.city}, ${info.state} ${info.zip}

Enclosures:
- Comparable sales data
${info.conditionIssues && info.conditionIssues.length > 0 ? '- Property condition photographs and repair estimates\n' : ''}- Property tax assessment notice
- Any additional supporting documentation
`;

  return letter;
}
