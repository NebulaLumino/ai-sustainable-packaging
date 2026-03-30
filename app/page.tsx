'use client';

import { useState } from 'react';

export default function SustainablePackagingPage() {
  const [company, setCompany] = useState('');
  const [productType, setProductType] = useState('Food & Beverage');
  const [goal, setGoal] = useState('Eliminate single-use plastics');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!company.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [{
            role: 'user',
            content: `You are an expert in sustainable packaging and ocean plastic reduction. Generate a comprehensive sustainable packaging guide and ocean plastic reduction strategy.

**Company:** ${company}
**Product Category:** ${productType}
**Sustainability Goal:** ${goal}

Generate a detailed guide including:
1. Current packaging footprint assessment
2. Sustainable packaging materials comparison:
   - Recycled cardboard and paper
   - Bioplastics (PLA, PHA, cellulose-based)
   - Ocean-recovered and ocean-bound plastic
   - Mushroom-based and agricultural waste packaging
   - Glass, aluminum, and refillable systems
3. Packaging design optimization for recyclability/compostability
4. Extended Producer Responsibility (EPR) compliance
5. Ocean plastic reduction strategy:
   - Partnership opportunities with ocean cleanup initiatives
   - Supply chain plastic audit
   - Microplastic prevention measures
6. Labeling and consumer communication (How2Recycle, compostability certifications)
7. Supply chain transition plan
8. Cost analysis and premium pricing strategy
9. Life Cycle Assessment (LCA) summary
10. Retail and e-commerce packaging requirements
11. Government regulations and extended producer responsibility laws
12. Progress tracking KPIs and reduction targets
13. Timeline and pilot program recommendations

Format in clean markdown with comparison tables, checklists, and structured sections.`
          }],
          max_tokens: 2500,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || 'No output generated.');
    } catch {
      setOutput('Error generating guide. Please try again.');
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-pink-400 mb-2">
            🌊 AI Sustainable Packaging & Ocean Plastic Guide
          </h1>
          <p className="text-gray-400 text-sm">
            Generate comprehensive sustainable packaging strategies and ocean plastic reduction plans.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-200">Company Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Company / Brand Name</label>
              <input
                type="text"
                value={company}
                onChange={e => setCompany(e.target.value)}
                placeholder="e.g., OceanBev Beverages"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-pink-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Product Category</label>
                <select
                  value={productType}
                  onChange={e => setProductType(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-pink-500"
                >
                  <option>Food & Beverage</option>
                  <option>Personal Care / Cosmetics</option>
                  <option>E-commerce / Retail</option>
                  <option>Pharmaceuticals</option>
                  <option>Electronics</option>
                  <option>Household Products</option>
                  <option>Apparel / Fashion</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Sustainability Goal</label>
                <select
                  value={goal}
                  onChange={e => setGoal(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-pink-500"
                >
                  <option>Eliminate single-use plastics</option>
                  <option>Achieve 50% recycled content</option>
                  <option>100% recyclable packaging</option>
                  <option>Compostable packaging transition</option>
                  <option>Ocean plastic integration</option>
                  <option>Zero-waste packaging system</option>
                </select>
              </div>
            </div>

            <button
              onClick={generate}
              disabled={loading || !company.trim()}
              className={`w-full py-3 rounded-lg font-semibold text-sm transition-all ${
                loading || !company.trim()
                  ? 'bg-pink-800/40 text-pink-300 cursor-not-allowed'
                  : 'bg-pink-600 hover:bg-pink-500 text-white'
              }`}
            >
              {loading ? '⏳ Generating Guide...' : '🌊 Generate Packaging Guide'}
            </button>
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-200">Packaging Guide</h2>
              {output && (
                <button
                  onClick={() => navigator.clipboard.writeText(output)}
                  className="text-xs text-pink-400 hover:text-pink-300"
                >
                  📋 Copy
                </button>
              )}
            </div>
            <div className="bg-gray-900 rounded-lg p-4 min-h-80 max-h-[600px] overflow-y-auto">
              {output ? (
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                  {output}
                </pre>
              ) : (
                <div className="text-gray-500 text-sm flex items-center justify-center h-40">
                  Your packaging guide will appear here...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
