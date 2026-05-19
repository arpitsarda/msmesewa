"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

// Mock data, in a real app this would be fetched from an API
const schemesDetailData: Record<string, any> = {
  eclgs: {
    name: 'Emergency Credit Line Guarantee Scheme (ECLGS)',
    desc: 'The ECLGS aims to provide 100% guarantee coverage to Banks and NBFCs to enable them to extend emergency credit facilities to Business Enterprises / MSMEs in view of COVID-19 to meet their additional term loan/additional working capital requirements.',
    benefits: ['100% guarantee coverage for additional working capital term loans', 'No guarantee fee', 'Interest rate capped at 9.25% for banks'],
    questions: [
      { id: 'q1', text: 'Are you an existing borrower on the books of the bank/FI as of Feb 29, 2020?', type: 'yesno' },
      { id: 'q2', text: 'Is your total outstanding credit less than or equal to Rs. 500 crore?', type: 'yesno' },
      { id: 'q3', text: 'Were your accounts classified as SMA-0, SMA-1, or standard as of Feb 29, 2020?', type: 'yesno' }
    ]
  },
  cgtmse: {
    name: 'Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)',
    desc: 'Availability of bank credit without the hassles of collaterals / third party guarantees would be a major source of support to the first generation entrepreneurs to realise their dream of setting up a unit of their own Micro and Small Enterprise (MSE).',
    benefits: ['Collateral-free credit up to Rs. 200 lakhs', 'Guarantee cover up to 85%', 'Rehabilitation assistance to sick units'],
    questions: [
      { id: 'q1', text: 'Is your business a Micro or Small Enterprise (MSE)?', type: 'yesno' },
      { id: 'q2', text: 'Are you seeking a loan without collateral or third-party guarantee?', type: 'yesno' },
      { id: 'q3', text: 'Is your business engaged in manufacturing or service sector (excluding retail trade, agriculture, etc.)?', type: 'yesno' }
    ]
  }
};

export default function SchemeDetail() {
  const params = useParams();
  const id = params?.id as string;
  const scheme = schemesDetailData[id] || { 
    name: 'Generic Scheme Details', 
    desc: 'Details for this scheme are currently being updated.',
    benefits: ['Benefit 1', 'Benefit 2'],
    questions: [{ id: 'q1', text: 'Are you a registered MSME?', type: 'yesno' }]
  };

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [eligibilityResult, setEligibilityResult] = useState<string | null>(null);

  const handleAnswer = (qId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [qId]: answer }));
  };

  const checkEligibility = () => {
    // Simple mock logic: if all answers are 'yes', they are eligible
    const allAnswered = scheme.questions.every((q: any) => answers[q.id]);
    if (!allAnswered) {
      setEligibilityResult('Please answer all questions to check eligibility.');
      return;
    }
    
    const allYes = scheme.questions.every((q: any) => answers[q.id] === 'yes');
    if (allYes) {
      setEligibilityResult('Great news! Based on your answers, you appear to be ELIGIBLE for this scheme.');
    } else {
      setEligibilityResult('Based on your answers, you might NOT be eligible. Please consult a professional for confirmation.');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '800px' }}>
      <Link href="/schemes" style={{ display: 'inline-block', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
        ← Back to Schemes
      </Link>
      
      <div className="glass-panel" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '1rem' }}>{scheme.name}</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.8' }}>{scheme.desc}</p>
        
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button className="btn btn-primary" onClick={() => alert('Downloading official gazette...')}>
            📄 Download Official Gazette
          </button>
        </div>

        <h3 style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Key Benefits</h3>
        <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem', color: 'var(--text-color)' }}>
          {scheme.benefits.map((benefit: string, idx: number) => (
            <li key={idx} style={{ marginBottom: '0.5rem' }}>{benefit}</li>
          ))}
        </ul>

        <h3 style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>Eligibility Check</h3>
        <div style={{ background: 'var(--bg-color)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--card-border)' }}>
          {scheme.questions.map((q: any) => (
            <div key={q.id} style={{ marginBottom: '1.5rem' }}>
              <p style={{ fontWeight: '500', marginBottom: '0.5rem' }}>{q.text}</p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input 
                    type="radio" 
                    name={q.id} 
                    value="yes" 
                    checked={answers[q.id] === 'yes'}
                    onChange={() => handleAnswer(q.id, 'yes')}
                  /> Yes
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input 
                    type="radio" 
                    name={q.id} 
                    value="no" 
                    checked={answers[q.id] === 'no'}
                    onChange={() => handleAnswer(q.id, 'no')}
                  /> No
                </label>
              </div>
            </div>
          ))}
          <button className="btn btn-primary" onClick={checkEligibility} style={{ marginTop: '1rem', width: '100%' }}>
            Check My Eligibility
          </button>

          {eligibilityResult && (
            <div style={{ 
              marginTop: '1.5rem', 
              padding: '1rem', 
              borderRadius: '8px', 
              backgroundColor: eligibilityResult.includes('ELIGIBLE') ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
              border: `1px solid ${eligibilityResult.includes('ELIGIBLE') ? 'var(--success)' : 'var(--accent)'}`,
              color: eligibilityResult.includes('ELIGIBLE') ? 'var(--success)' : 'var(--accent)',
              fontWeight: '500'
            }}>
              {eligibilityResult}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
