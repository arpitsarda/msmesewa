"use client";

import React, { useState } from 'react';

const guidebooks = [
  { 
    id: 'udyam', 
    title: 'Udyam Registration Process', 
    desc: 'Learn how to register your MSME on the Udyam portal step-by-step to avail government benefits.',
    videoId: 'M7lc1UVf-VE' // Placeholder YouTube ID
  },
  { 
    id: 'gst', 
    title: 'GST Registration Guide', 
    desc: 'A comprehensive guide on who needs GST, how to register, and what documents are required.',
    videoId: 'M7lc1UVf-VE'
  },
  { 
    id: 'bank', 
    title: 'How to Choose the Right Bank', 
    desc: 'Understand the factors to consider when selecting a banking partner for your MSME.',
    videoId: 'M7lc1UVf-VE'
  },
  { 
    id: 'export', 
    title: 'Export Import (IEC) License', 
    desc: 'Complete tutorial on applying for your Importer Exporter Code (IEC) to trade globally.',
    videoId: 'M7lc1UVf-VE'
  },
  { 
    id: 'fssai', 
    title: 'FSSAI License for Food Business', 
    desc: 'Essential steps to obtain your FSSAI registration/license for food-related MSMEs.',
    videoId: 'M7lc1UVf-VE'
  }
];

export default function GuidebooksPage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '1200px' }}>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Business Guidebooks</h1>
      <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '800px' }}>
        Watch expert video tutorials to help you navigate through essential registrations, compliance, and growth strategies for your business.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
        {guidebooks.map((guide) => (
          <div key={guide.id} className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', background: '#000' }}>
              {activeVideo === guide.id ? (
                <iframe 
                  src={`https://www.youtube.com/embed/${guide.videoId}?autoplay=1`}
                  title={guide.title}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                />
              ) : (
                <div 
                  style={{ 
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
                    background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.8), rgba(6, 182, 212, 0.8))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                  onClick={() => setActiveVideo(guide.id)}
                >
                  <div style={{ 
                    width: '60px', height: '60px', background: 'white', borderRadius: '50%', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)', transition: 'transform 0.2s'
                  }} className="play-btn">
                    <div style={{ width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: '15px solid var(--primary)', marginLeft: '5px' }} />
                  </div>
                </div>
              )}
            </div>
            
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>{guide.title}</h3>
              <p className="text-muted" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{guide.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .play-btn:hover {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}
