"use client";

import React, { useState, useEffect } from 'react';

export default function ODCalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(5000000);
  const [roi, setRoi] = useState<number>(9.5);
  const [utilisation, setUtilisation] = useState<number>(50);
  const [monthlyInterest, setMonthlyInterest] = useState<number>(0);

  useEffect(() => {
    // OD Interest Formula: (Utilised Amount * Rate of Interest / 100) / 12
    const utilisedAmount = (loanAmount * utilisation) / 100;
    const interest = (utilisedAmount * roi / 100) / 12;
    setMonthlyInterest(Math.round(interest));
  }, [loanAmount, roi, utilisation]);

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '1000px' }}>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>OD Interest Calculator</h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>Calculate the monthly payable interest on your Overdraft (OD) or Cash Credit (CC) account based on your average utilisation.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div className="input-group" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label>Sanctioned Limit (₹)</label>
              <span>₹{loanAmount.toLocaleString('en-IN')}</span>
            </div>
            <input 
              type="range" 
              min="100000" max="50000000" step="50000" 
              value={loanAmount} 
              onChange={e => setLoanAmount(Number(e.target.value))} 
              style={{ width: '100%', marginTop: '0.5rem', accentColor: 'var(--primary)' }}
            />
            <input 
              type="number" 
              className="input-control" 
              value={loanAmount} 
              onChange={e => setLoanAmount(Number(e.target.value))}
              style={{ marginTop: '0.5rem' }}
            />
          </div>

          <div className="input-group" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label>Rate of Interest (p.a. %)</label>
              <span>{roi}%</span>
            </div>
            <input 
              type="range" 
              min="1" max="25" step="0.1" 
              value={roi} 
              onChange={e => setRoi(Number(e.target.value))} 
              style={{ width: '100%', marginTop: '0.5rem', accentColor: 'var(--secondary)' }}
            />
            <input 
              type="number" 
              className="input-control" 
              value={roi} 
              onChange={e => setRoi(Number(e.target.value))}
              style={{ marginTop: '0.5rem' }}
            />
          </div>

          <div className="input-group">
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label>Average Utilisation (%)</label>
              <span>{utilisation}%</span>
            </div>
            <input 
              type="range" 
              min="0" max="100" step="1" 
              value={utilisation} 
              onChange={e => setUtilisation(Number(e.target.value))} 
              style={{ width: '100%', marginTop: '0.5rem', accentColor: 'var(--accent)' }}
            />
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1), rgba(6, 182, 212, 0.1))' }}>
          <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Monthly Payable Interest</h3>
          <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '2rem' }}>
            ₹{monthlyInterest.toLocaleString('en-IN')}
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--card-border)' }}>
              <span>Utilised Amount</span>
              <span style={{ fontWeight: '600' }}>₹{((loanAmount * utilisation) / 100).toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
              <span>Unutilised Amount</span>
              <span style={{ fontWeight: '600' }}>₹{(loanAmount - ((loanAmount * utilisation) / 100)).toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
