'use client';

import { useState } from 'react';
import Link from 'next/link';
import { getAllStates } from '@/lib/state-data';

interface Analysis {
  overassessedPercent: number;
  potentialSavings: number;
  annualTaxSavings: number;
  appealStrength: 'strong' | 'moderate' | 'weak';
  stateData: {
    state: string;
    abbr: string;
    appealDeadline: string;
    appealBody: string;
    evidenceTypes: string[];
    assessmentCycle: string;
    homesteadExemption: string | null;
    avgTaxRate: number;
    appealFee: string;
    successRate: string;
    statutes: string[];
    tips: string[];
  };
  recommendations: string[];
}

const states = getAllStates();

const conditionOptions = [
  'Foundation issues or cracks',
  'Roof damage or aging (15+ years)',
  'Water damage or flooding history',
  'Outdated electrical or plumbing',
  'Pest damage (termites, etc.)',
  'HVAC system needs replacement',
  'Structural settling or shifting',
  'Environmental issues (mold, asbestos)',
  'Unpermitted additions (may lower value)',
  'Poor drainage or grading',
  'Noise or traffic proximity',
  'Easement or zoning restrictions',
];

export default function AnalyzePage() {
  const [step, setStep] = useState<'form' | 'results'>('form');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // Form fields
  const [ownerName, setOwnerName] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [parcelNumber, setParcelNumber] = useState('');
  const [assessedValue, setAssessedValue] = useState('');
  const [estimatedMarketValue, setEstimatedMarketValue] = useState('');
  const [yearBuilt, setYearBuilt] = useState('');
  const [sqft, setSqft] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [propertyType, setPropertyType] = useState<string>('single-family');
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);

  // Comparable sales
  const [comps, setComps] = useState<Array<{address: string; salePrice: string; saleDate: string; sqft: string; notes: string}>>([]);

  const addComp = () => {
    setComps([...comps, { address: '', salePrice: '', saleDate: '', sqft: '', notes: '' }]);
  };

  const updateComp = (index: number, field: string, value: string) => {
    const updated = [...comps];
    updated[index] = { ...updated[index], [field]: value };
    setComps(updated);
  };

  const removeComp = (index: number) => {
    setComps(comps.filter((_, i) => i !== index));
  };

  const toggleCondition = (condition: string) => {
    setSelectedConditions(prev =>
      prev.includes(condition)
        ? prev.filter(c => c !== condition)
        : [...prev, condition]
    );
  };

  const handleAnalyze = async () => {
    if (!ownerName || !propertyAddress || !city || !state || !assessedValue || !estimatedMarketValue) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const propertyData = {
        ownerName,
        propertyAddress,
        city,
        state,
        zip,
        parcelNumber: parcelNumber || undefined,
        assessedValue: parseFloat(assessedValue.replace(/,/g, '')),
        estimatedMarketValue: parseFloat(estimatedMarketValue.replace(/,/g, '')),
        yearBuilt: yearBuilt ? parseInt(yearBuilt) : undefined,
        sqft: sqft ? parseInt(sqft.replace(/,/g, '')) : undefined,
        bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
        bathrooms: bathrooms ? parseFloat(bathrooms) : undefined,
        propertyType,
        conditionIssues: selectedConditions.length > 0 ? selectedConditions : undefined,
        comparableSales: comps.length > 0 ? comps.filter(c => c.address && c.salePrice).map(c => ({
          address: c.address,
          salePrice: parseFloat(c.salePrice.replace(/,/g, '')),
          saleDate: c.saleDate,
          sqft: c.sqft ? parseInt(c.sqft.replace(/,/g, '')) : undefined,
          notes: c.notes || undefined,
        })) : undefined,
      };

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(propertyData),
      });

      if (!res.ok) throw new Error('Analysis failed');
      const data = await res.json();
      setAnalysis(data);
      setStep('results');
    } catch (err) {
      console.error(err);
      alert('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGetAppealPackage = async () => {
    setCheckoutLoading(true);
    try {
      const propertyData = {
        ownerName,
        propertyAddress,
        city,
        state,
        zip,
        parcelNumber,
        assessedValue: parseFloat(assessedValue.replace(/,/g, '')),
        estimatedMarketValue: parseFloat(estimatedMarketValue.replace(/,/g, '')),
        propertyType,
        conditionIssues: selectedConditions,
        comparableSales: comps.filter(c => c.address && c.salePrice).map(c => ({
          address: c.address,
          salePrice: parseFloat(c.salePrice.replace(/,/g, '')),
          saleDate: c.saleDate,
        })),
      };

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyData, analysisData: analysis }),
      });

      if (!res.ok) throw new Error('Checkout failed');
      const { url } = await res.json();
      if (url) window.location.href = url;
    } catch (err) {
      console.error(err);
      alert('Checkout unavailable. The appeal package will be available soon.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleDownloadFreeSummary = () => {
    if (!analysis) return;
    const sd = analysis.stateData;
    const content = `PROPERTY TAX ASSESSMENT ANALYSIS
================================
Generated by TaxAppeal

Property: ${propertyAddress}, ${city}, ${state} ${zip}
Owner: ${ownerName}

ASSESSMENT COMPARISON
---------------------
Current Assessed Value: $${parseFloat(assessedValue.replace(/,/g, '')).toLocaleString()}
Estimated Market Value: $${parseFloat(estimatedMarketValue.replace(/,/g, '')).toLocaleString()}
Overassessed By: ${analysis.overassessedPercent.toFixed(1)}%
Appeal Strength: ${analysis.appealStrength.toUpperCase()}

POTENTIAL SAVINGS
-----------------
Annual Tax Savings: $${analysis.annualTaxSavings.toFixed(0)}
5-Year Savings: $${analysis.potentialSavings.toFixed(0)}

STATE INFORMATION: ${sd.state}
---------------------
Appeal Deadline: ${sd.appealDeadline}
Appeal Body: ${sd.appealBody}
Filing Fee: ${sd.appealFee}
Success Rate: ${sd.successRate}
Assessment Cycle: ${sd.assessmentCycle}
Homestead Exemption: ${sd.homesteadExemption || 'None statewide'}

Legal Citations: ${sd.statutes.join(', ')}

Evidence Types Accepted:
${sd.evidenceTypes.map(e => `  • ${e}`).join('\n')}

Tips:
${sd.tips.map(t => `  • ${t}`).join('\n')}

RECOMMENDATIONS
---------------
${analysis.recommendations.map(r => `• ${r}`).join('\n')}

---
For a professional appeal letter with legal citations, visit TaxAppeal.
Not legal advice. Consult a tax professional for your specific situation.
`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tax-appeal-analysis-${state}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (step === 'results' && analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
        <nav className="border-b border-slate-700/50 px-6 py-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🏠</span>
              <span className="text-xl font-bold">TaxAppeal</span>
            </Link>
            <button onClick={() => setStep('form')} className="text-slate-400 hover:text-white transition">
              ← Edit Details
            </button>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Strength Badge */}
          <div className="text-center mb-10">
            <div className={`inline-block px-6 py-2 rounded-full text-lg font-bold mb-4 ${
              analysis.appealStrength === 'strong' ? 'bg-emerald-500/20 border border-emerald-500/50 text-emerald-400' :
              analysis.appealStrength === 'moderate' ? 'bg-amber-500/20 border border-amber-500/50 text-amber-400' :
              'bg-slate-500/20 border border-slate-500/50 text-slate-400'
            }`}>
              {analysis.appealStrength === 'strong' ? '💪 Strong Case for Appeal' :
               analysis.appealStrength === 'moderate' ? '⚖️ Moderate Case for Appeal' :
               '📊 Weak Case for Appeal'}
            </div>
            <h1 className="text-4xl font-extrabold mb-2">Your Assessment Analysis</h1>
            <p className="text-slate-400">{propertyAddress}, {city}, {state} {zip}</p>
          </div>

          {/* Key Metrics */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-slate-400 text-sm mb-1">Overassessed By</div>
              <div className={`text-3xl font-extrabold ${
                analysis.overassessedPercent >= 10 ? 'text-red-400' :
                analysis.overassessedPercent >= 5 ? 'text-amber-400' :
                'text-slate-400'
              }`}>
                {analysis.overassessedPercent.toFixed(1)}%
              </div>
              <div className="text-slate-500 text-xs mt-1">
                ${(parseFloat(assessedValue.replace(/,/g, '')) - parseFloat(estimatedMarketValue.replace(/,/g, ''))).toLocaleString()} above market value
              </div>
            </div>
            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-slate-400 text-sm mb-1">Annual Tax Savings</div>
              <div className="text-3xl font-extrabold text-emerald-400">
                ${analysis.annualTaxSavings.toFixed(0)}
              </div>
              <div className="text-slate-500 text-xs mt-1">per year if appeal succeeds</div>
            </div>
            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-slate-400 text-sm mb-1">5-Year Savings</div>
              <div className="text-3xl font-extrabold text-emerald-400">
                ${analysis.potentialSavings.toFixed(0)}
              </div>
              <div className="text-slate-500 text-xs mt-1">projected total savings</div>
            </div>
          </div>

          {/* State-Specific Info */}
          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 mb-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              📍 {analysis.stateData.state} Appeal Guide
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-slate-400 text-sm">Appeal Deadline</div>
                <div className="font-medium text-amber-400">{analysis.stateData.appealDeadline}</div>
              </div>
              <div>
                <div className="text-slate-400 text-sm">Appeal Body</div>
                <div className="font-medium">{analysis.stateData.appealBody}</div>
              </div>
              <div>
                <div className="text-slate-400 text-sm">Filing Fee</div>
                <div className="font-medium text-emerald-400">{analysis.stateData.appealFee}</div>
              </div>
              <div>
                <div className="text-slate-400 text-sm">Success Rate</div>
                <div className="font-medium">{analysis.stateData.successRate}</div>
              </div>
              <div>
                <div className="text-slate-400 text-sm">Assessment Cycle</div>
                <div className="font-medium">{analysis.stateData.assessmentCycle}</div>
              </div>
              <div>
                <div className="text-slate-400 text-sm">Homestead Exemption</div>
                <div className="font-medium">{analysis.stateData.homesteadExemption || 'None statewide'}</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="text-slate-400 text-sm mb-2">Legal Citations</div>
              <div className="flex flex-wrap gap-2">
                {analysis.stateData.statutes.map((s, i) => (
                  <span key={i} className="bg-slate-700 text-slate-300 px-3 py-1 rounded text-sm font-mono">{s}</span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="text-slate-400 text-sm mb-2">Accepted Evidence Types</div>
              <ul className="space-y-1">
                {analysis.stateData.evidenceTypes.map((e, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-emerald-400">✓</span>
                    <span>{e}</span>
                  </li>
                ))}
              </ul>
            </div>

            {analysis.stateData.tips.length > 0 && (
              <div className="mt-6 bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
                <div className="text-amber-400 font-bold text-sm mb-2">💡 {analysis.stateData.state}-Specific Tips</div>
                <ul className="space-y-2">
                  {analysis.stateData.tips.map((t, i) => (
                    <li key={i} className="text-sm text-slate-300">{t}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 mb-8">
            <h2 className="text-xl font-bold mb-4">📋 Recommendations</h2>
            <ul className="space-y-3">
              {analysis.recommendations.map((r, i) => (
                <li key={i} className="flex gap-3 text-slate-300">
                  <span className="text-emerald-400 mt-1">→</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-emerald-900/20 border-2 border-emerald-500/50 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Get Your Professional Appeal Package</h2>
            <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
              Lawyer-quality appeal letter with {analysis.stateData.state} legal citations,
              comparable sales analysis template, evidence checklist, and step-by-step filing instructions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleGetAppealPackage}
                disabled={checkoutLoading}
                className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white px-8 py-4 rounded-xl text-lg font-bold transition shadow-lg shadow-emerald-500/25"
              >
                {checkoutLoading ? 'Loading...' : 'Get Appeal Package — $14.99 →'}
              </button>
              <button
                onClick={handleDownloadFreeSummary}
                className="border border-slate-500 hover:border-slate-400 text-slate-300 px-8 py-4 rounded-xl text-lg font-medium transition"
              >
                Download Free Summary
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              One-time payment. Saves $285+ vs hiring a lawyer. Not legal advice.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <nav className="border-b border-slate-700/50 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🏠</span>
            <span className="text-xl font-bold">TaxAppeal</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Analyze Your Assessment</h1>
        <p className="text-slate-400 mb-8">Enter your property details to see if you&apos;re overpaying.</p>

        {/* Property Info */}
        <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 mb-6">
          <h2 className="text-lg font-bold mb-4">Property Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-400 block mb-1">Owner Name *</label>
              <input
                type="text"
                value={ownerName}
                onChange={e => setOwnerName(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-1">Property Type</label>
              <select
                value={propertyType}
                onChange={e => setPropertyType(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="single-family">Single Family</option>
                <option value="condo">Condo</option>
                <option value="townhouse">Townhouse</option>
                <option value="multi-family">Multi-Family</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm text-slate-400 block mb-1">Property Address *</label>
              <input
                type="text"
                value={propertyAddress}
                onChange={e => setPropertyAddress(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                placeholder="123 Main Street"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-1">City *</label>
              <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                placeholder="Austin"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-slate-400 block mb-1">State *</label>
                <select
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="">Select</option>
                  {states.map(s => (
                    <option key={s.abbr} value={s.abbr}>{s.abbr} — {s.state}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm text-slate-400 block mb-1">ZIP</label>
                <input
                  type="text"
                  value={zip}
                  onChange={e => setZip(e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  placeholder="78701"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-1">Parcel/APN Number</label>
              <input
                type="text"
                value={parcelNumber}
                onChange={e => setParcelNumber(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                placeholder="Optional — from your tax bill"
              />
            </div>
          </div>
        </div>

        {/* Property Details */}
        <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 mb-6">
          <h2 className="text-lg font-bold mb-4">Property Details</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm text-slate-400 block mb-1">Year Built</label>
              <input
                type="text"
                value={yearBuilt}
                onChange={e => setYearBuilt(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                placeholder="1995"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-1">Square Feet</label>
              <input
                type="text"
                value={sqft}
                onChange={e => setSqft(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                placeholder="2,000"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-1">Bedrooms</label>
              <input
                type="text"
                value={bedrooms}
                onChange={e => setBedrooms(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                placeholder="3"
              />
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-1">Bathrooms</label>
              <input
                type="text"
                value={bathrooms}
                onChange={e => setBathrooms(e.target.value)}
                className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                placeholder="2"
              />
            </div>
          </div>
        </div>

        {/* Assessment Values */}
        <div className="bg-slate-800/60 border border-red-500/30 rounded-xl p-8 mb-6">
          <h2 className="text-lg font-bold mb-1">Assessment Values</h2>
          <p className="text-sm text-slate-400 mb-4">Find your assessed value on your property tax bill or county assessor website.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-slate-400 block mb-1">Current Assessed Value *</label>
              <div className="relative">
                <span className="absolute left-4 top-2.5 text-slate-400">$</span>
                <input
                  type="text"
                  value={assessedValue}
                  onChange={e => setAssessedValue(e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg pl-8 pr-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-red-500 text-lg"
                  placeholder="450,000"
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">From your tax bill or assessment notice</p>
            </div>
            <div>
              <label className="text-sm text-slate-400 block mb-1">Your Estimated Market Value *</label>
              <div className="relative">
                <span className="absolute left-4 top-2.5 text-slate-400">$</span>
                <input
                  type="text"
                  value={estimatedMarketValue}
                  onChange={e => setEstimatedMarketValue(e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg pl-8 pr-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-lg"
                  placeholder="380,000"
                />
              </div>
              <p className="text-xs text-slate-500 mt-1">What you think it would actually sell for (check Zillow, Redfin, recent sales)</p>
            </div>
          </div>
        </div>

        {/* Condition Issues */}
        <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 mb-6">
          <h2 className="text-lg font-bold mb-1">Property Condition Issues</h2>
          <p className="text-sm text-slate-400 mb-4">Select any issues that reduce your property&apos;s value. These strengthen your appeal.</p>
          <div className="grid md:grid-cols-2 gap-3">
            {conditionOptions.map(condition => (
              <label key={condition} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedConditions.includes(condition)}
                  onChange={() => toggleCondition(condition)}
                  className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-emerald-500 focus:ring-emerald-500"
                />
                <span className="text-sm text-slate-300 group-hover:text-white transition">{condition}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Comparable Sales */}
        <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-8 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold">Comparable Sales (Optional)</h2>
              <p className="text-sm text-slate-400">Add 3-5 recent sales of similar homes nearby. This is the strongest evidence for your appeal.</p>
            </div>
            <button
              onClick={addComp}
              className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition"
            >
              + Add Comp
            </button>
          </div>
          {comps.map((comp, i) => (
            <div key={i} className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-4 mb-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-300">Comparable #{i + 1}</span>
                <button onClick={() => removeComp(i)} className="text-slate-500 hover:text-red-400 text-sm">Remove</button>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={comp.address}
                  onChange={e => updateComp(i, 'address', e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  placeholder="Address"
                />
                <div className="relative">
                  <span className="absolute left-3 top-2 text-slate-400 text-sm">$</span>
                  <input
                    type="text"
                    value={comp.salePrice}
                    onChange={e => updateComp(i, 'salePrice', e.target.value)}
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-lg pl-7 pr-3 py-2 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    placeholder="Sale Price"
                  />
                </div>
                <input
                  type="text"
                  value={comp.saleDate}
                  onChange={e => updateComp(i, 'saleDate', e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  placeholder="Sale Date (e.g. Jan 2025)"
                />
                <input
                  type="text"
                  value={comp.sqft}
                  onChange={e => updateComp(i, 'sqft', e.target.value)}
                  className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  placeholder="Sq Ft (optional)"
                />
              </div>
            </div>
          ))}
          {comps.length === 0 && (
            <p className="text-slate-500 text-sm">No comparables added yet. Click &quot;+ Add Comp&quot; to add recent sales.</p>
          )}
        </div>

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white py-4 rounded-xl text-lg font-bold transition shadow-lg shadow-emerald-500/25"
        >
          {loading ? 'Analyzing...' : 'Analyze My Assessment — Free →'}
        </button>
        <p className="text-center text-sm text-slate-500 mt-3">
          Free analysis. No account required. Your data stays in your browser.
        </p>
      </div>
    </div>
  );
}
