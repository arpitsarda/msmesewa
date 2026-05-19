"use client";

import React, { useState } from 'react';

export default function ProjectedFinancialMaker() {
  const [data, setData] = useState({
    year1Rev: 5000000,
    year1Exp: 3500000,
    growthRateRev: 15, // %
    growthRateExp: 10, // %
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({ ...data, [e.target.name]: Number(e.target.value) });
  };

  const projections = [];
  let currentRev = data.year1Rev;
  let currentExp = data.year1Exp;

  for (let i = 1; i <= 5; i++) {
    const profit = currentRev - currentExp;
    const margin = (profit / currentRev) * 100;
    
    projections.push({
      year: `Year ${i}`,
      revenue: currentRev,
      expenses: currentExp,
      profit: profit,
      margin: margin.toFixed(2),
    });

    // Calculate next year
    currentRev = currentRev * (1 + data.growthRateRev / 100);
    currentExp = currentExp * (1 + data.growthRateExp / 100);
  }

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '1000px' }}>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Projected Financial Maker</h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>Quickly project your revenue, expenses, and profit margins for the next 5 years based on assumed growth rates.</p>
      
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Initial Assumptions (Year 1)</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div className="input-group">
            <label>Year 1 Revenue (₹)</label>
            <input type="number" name="year1Rev" className="input-control" value={data.year1Rev} onChange={handleInputChange} />
          </div>
          <div className="input-group">
            <label>Year 1 Expenses (₹)</label>
            <input type="number" name="year1Exp" className="input-control" value={data.year1Exp} onChange={handleInputChange} />
          </div>
          <div className="input-group">
            <label>Revenue Growth Rate (% / yr)</label>
            <input type="number" name="growthRateRev" className="input-control" value={data.growthRateRev} onChange={handleInputChange} />
          </div>
          <div className="input-group">
            <label>Expense Growth Rate (% / yr)</label>
            <input type="number" name="growthRateExp" className="input-control" value={data.growthRateExp} onChange={handleInputChange} />
          </div>
        </div>
      </div>

      <div className="glass-panel print-area" style={{ padding: '2rem', backgroundColor: 'var(--card-bg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h3 style={{ margin: 0 }}>5-Year Financial Projection</h3>
          <button className="btn btn-outline no-print" onClick={() => window.print()}>Print Report</button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'right' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--card-border)' }}>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Metric</th>
                {projections.map(p => <th key={p.year} style={{ padding: '1rem' }}>{p.year}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <td style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold' }}>Revenue (₹)</td>
                {projections.map(p => <td key={p.year} style={{ padding: '1rem', color: 'var(--success)' }}>{Math.round(p.revenue).toLocaleString('en-IN')}</td>)}
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <td style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold' }}>Expenses (₹)</td>
                {projections.map(p => <td key={p.year} style={{ padding: '1rem', color: 'var(--danger)' }}>{Math.round(p.expenses).toLocaleString('en-IN')}</td>)}
              </tr>
              <tr style={{ borderBottom: '2px solid var(--card-border)', background: 'rgba(0,0,0,0.05)' }}>
                <td style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold', fontSize: '1.1rem' }}>Net Profit (₹)</td>
                {projections.map(p => <td key={p.year} style={{ padding: '1rem', fontWeight: 'bold', fontSize: '1.1rem', color: 'var(--primary)' }}>{Math.round(p.profit).toLocaleString('en-IN')}</td>)}
              </tr>
              <tr>
                <td style={{ padding: '1rem', textAlign: 'left', fontWeight: 'bold' }}>Profit Margin (%)</td>
                {projections.map(p => <td key={p.year} style={{ padding: '1rem' }}>{p.margin}%</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-area, .print-area * {
            visibility: visible;
          }
          .print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 2rem !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
