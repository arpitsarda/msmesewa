"use client";

import React, { useState, useEffect } from 'react';

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(1000000);
  const [roi, setRoi] = useState<number>(8.5);
  const [tenure, setTenure] = useState<number>(60);
  const [emi, setEmi] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);

  useEffect(() => {
    // EMI Formula: P x R x (1+R)^N / [(1+R)^N-1]
    // where P = Principal, R = Rate per month, N = Tenure in months
    const r = roi / 12 / 100;
    if (r === 0 || tenure === 0) {
      setEmi(0);
      setTotalInterest(0);
      setTotalPayment(loanAmount);
      return;
    }
    const calculatedEmi = (loanAmount * r * Math.pow(1 + r, tenure)) / (Math.pow(1 + r, tenure) - 1);
    const emiRounded = Math.round(calculatedEmi);
    const totalPmt = emiRounded * tenure;
    
    setEmi(emiRounded);
    setTotalPayment(totalPmt);
    setTotalInterest(totalPmt - loanAmount);
  }, [loanAmount, roi, tenure]);

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '1000px' }}>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>EMI Calculator</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div className="input-group" style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label>Loan Amount (₹)</label>
              <span>₹{loanAmount.toLocaleString('en-IN')}</span>
            </div>
            <input 
              type="range" 
              min="50000" max="10000000" step="10000" 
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
              <label>Tenure (Months)</label>
              <span>{tenure} mo</span>
            </div>
            <input 
              type="range" 
              min="1" max="360" step="1" 
              value={tenure} 
              onChange={e => setTenure(Number(e.target.value))} 
              style={{ width: '100%', marginTop: '0.5rem', accentColor: 'var(--accent)' }}
            />
            <input 
              type="number" 
              className="input-control" 
              value={tenure} 
              onChange={e => setTenure(Number(e.target.value))}
              style={{ marginTop: '0.5rem' }}
            />
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1), rgba(6, 182, 212, 0.1))' }}>
          <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Monthly EMI</h3>
          <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '2rem' }}>
            ₹{emi.toLocaleString('en-IN')}
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--card-border)' }}>
              <span>Principal Amount</span>
              <span style={{ fontWeight: '600' }}>₹{loanAmount.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--card-border)' }}>
              <span>Total Interest</span>
              <span style={{ fontWeight: '600' }}>₹{totalInterest.toLocaleString('en-IN')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
              <span style={{ fontWeight: 'bold' }}>Total Payable Amount</span>
              <span style={{ fontWeight: 'bold', color: 'var(--secondary)' }}>₹{totalPayment.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
