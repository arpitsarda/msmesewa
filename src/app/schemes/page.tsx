"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const schemesData = [
  { id: 'eclgs', name: 'Emergency Credit Line Guarantee Scheme (ECLGS)', industry: 'All', state: 'All', type: 'Credit', desc: '100% guarantee coverage for additional working capital term loans.' },
  { id: 'cgtmse', name: 'Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)', industry: 'Manufacturing/Service', state: 'All', type: 'Credit', desc: 'Collateral-free credit to the micro and small enterprise sector.' },
  { id: 'startup-india', name: 'Startup India Seed Fund Scheme', industry: 'Tech/Innovation', state: 'All', type: 'Funding', desc: 'Financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.' },
  { id: 'pmlupy', name: 'Pradhan Mantri Laghu Vyapari Maan-dhan Yojana', industry: 'Retail', state: 'All', type: 'Pension', desc: 'A voluntary and contributory pension scheme for shopkeepers, retail traders and self-employed persons.' },
  { id: 'export-subvention', name: 'Interest Equalization Scheme on Pre and Post Shipment Rupee Export Credit', industry: 'Export', state: 'All', type: 'Export', desc: 'Interest equalization on pre and post shipment rupee export credit.' },
];

export default function SchemesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterIndustry, setFilterIndustry] = useState('All');
  const [filterType, setFilterType] = useState('All');

  const filteredSchemes = schemesData.filter(scheme => {
    if (filterIndustry !== 'All' && scheme.industry !== filterIndustry && scheme.industry !== 'All') return false;
    if (filterType !== 'All' && scheme.type !== filterType) return false;
    return true;
  });

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Government Schemes</h1>
      
      <div className="filters glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div className="input-group" style={{ marginBottom: 0, flex: 1, minWidth: '200px' }}>
          <label>Industry Type</label>
          <select className="input-control" value={filterIndustry} onChange={e => setFilterIndustry(e.target.value)}>
            <option value="All">All Industries</option>
            <option value="Manufacturing/Service">Manufacturing & Services</option>
            <option value="Tech/Innovation">Tech/Innovation</option>
            <option value="Retail">Retail</option>
            <option value="Export">Export</option>
          </select>
        </div>
        
        <div className="input-group" style={{ marginBottom: 0, flex: 1, minWidth: '200px' }}>
          <label>Scheme Type</label>
          <select className="input-control" value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="All">All Types</option>
            <option value="Credit">Credit</option>
            <option value="Funding">Funding</option>
            <option value="Pension">Pension</option>
            <option value="Export">Export</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end', height: '100%' }}>
          <button 
            className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setViewMode('grid')}
            style={{ padding: '0.5rem 1rem' }}
          >
            Tile View
          </button>
          <button 
            className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setViewMode('list')}
            style={{ padding: '0.5rem 1rem' }}
          >
            List View
          </button>
        </div>
      </div>

      <div 
        className="schemes-container" 
        style={{ 
          display: viewMode === 'grid' ? 'grid' : 'flex', 
          flexDirection: viewMode === 'list' ? 'column' : 'row',
          gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(320px, 1fr))' : 'none',
          gap: '1.5rem' 
        }}
      >
        {filteredSchemes.map(scheme => (
          <Link href={`/schemes/${scheme.id}`} key={scheme.id} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="scheme-card glass-panel" style={{ 
              padding: '1.5rem', 
              transition: 'transform 0.2s', 
              cursor: 'pointer',
              display: viewMode === 'list' ? 'flex' : 'block',
              alignItems: 'center',
              gap: '2rem'
            }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>{scheme.name}</h3>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem', background: 'var(--bg-color)', borderRadius: '4px', border: '1px solid var(--card-border)' }}>{scheme.industry}</span>
                  <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem', background: 'var(--bg-color)', borderRadius: '4px', border: '1px solid var(--card-border)' }}>{scheme.type}</span>
                </div>
                <p className="text-muted" style={{ fontSize: '0.95rem' }}>{scheme.desc}</p>
              </div>
              {viewMode === 'list' && (
                <div style={{ flexShrink: 0 }}>
                  <span className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>View Details</span>
                </div>
              )}
            </div>
          </Link>
        ))}
        {filteredSchemes.length === 0 && (
          <p className="text-muted" style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '2rem' }}>No schemes found matching the selected filters.</p>
        )}
      </div>
      <style>{`
        .scheme-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px 0 rgba(0,0,0,0.1);
        }
      `}</style>
    </div>
  );
}
