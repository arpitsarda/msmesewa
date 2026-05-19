"use client";

import React, { useState, useEffect } from 'react';

export default function GSTCalculator() {
  const [baseAmount, setBaseAmount] = useState<number>(10000);
  const [gstRate, setGstRate] = useState<number>(18);
  const [calcType, setCalcType] = useState<'add' | 'remove'>('add');
  const [gstAmount, setGstAmount] = useState<number>(0);
  const [totalAmount, setTotalAmount] = useState<number>(0);

  useEffect(() => {
    if (calcType === 'add') {
      const gst = (baseAmount * gstRate) / 100;
      setGstAmount(gst);
      setTotalAmount(baseAmount + gst);
    } else {
      const original = baseAmount / (1 + (gstRate / 100));
      const gst = baseAmount - original;
      setGstAmount(gst);
      setTotalAmount(original);
    }
  }, [baseAmount, gstRate, calcType]);

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '1000px' }}>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>GST Calculator</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              className={`btn ${calcType === 'add' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setCalcType('add')}
              style={{ flex: 1 }}
            >
              Add GST (Exclusive)
            </button>
            <button 
              className={`btn ${calcType === 'remove' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setCalcType('remove')}
              style={{ flex: 1 }}
            >
              Remove GST (Inclusive)
            </button>
          </div>

          <div className="input-group" style={{ marginBottom: '1.5rem' }}>
            <label>{calcType === 'add' ? 'Base Amount (₹)' : 'Total Amount (₹)'}</label>
            <input 
              type="number" 
              className="input-control" 
              value={baseAmount} 
              onChange={e => setBaseAmount(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>GST Rate (%)</label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
              {[0, 5, 12, 18, 28].map(rate => (
                <button
                  key={rate}
                  className={`btn ${gstRate === rate ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setGstRate(rate)}
                  style={{ padding: '0.5rem 1rem', minWidth: '60px' }}
                >
                  {rate}%
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 182, 212, 0.1))' }}>
          <h3 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
            {calcType === 'add' ? 'Total Amount (with GST)' : 'Base Amount (without GST)'}
          </h3>
          <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '2rem' }}>
            ₹{totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--card-border)' }}>
              <span>CGST ({(gstRate/2)}%)</span>
              <span style={{ fontWeight: '600' }}>₹{(gstAmount / 2).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid var(--card-border)' }}>
              <span>SGST ({(gstRate/2)}%)</span>
              <span style={{ fontWeight: '600' }}>₹{(gstAmount / 2).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
              <span style={{ fontWeight: 'bold' }}>Total GST</span>
              <span style={{ fontWeight: 'bold', color: 'var(--accent)' }}>₹{gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
