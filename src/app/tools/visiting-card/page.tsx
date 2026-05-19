"use client";

import React, { useState } from 'react';

const backgrounds = [
  'linear-gradient(135deg, #4f46e5, #06b6d4)', // Default
  'linear-gradient(135deg, #1e293b, #0f172a)', // Dark
  'linear-gradient(135deg, #ec4899, #f43f5e)', // Pink/Red
  'linear-gradient(135deg, #10b981, #059669)', // Green
  'linear-gradient(135deg, #f59e0b, #d97706)', // Orange
];

export default function VisitingCardMaker() {
  const [formData, setFormData] = useState({
    name: 'Rahul Sharma',
    lob: 'CEO & Founder - MSME Tech',
    whatsapp: '+91 9876543210',
    email: 'rahul@example.com',
    location: 'Mumbai, India',
    website: 'www.msmetech.in',
    linkedin: 'linkedin.com/in/rahulsharma',
    twitter: '@rahul_msme',
    instagram: '@rahul.msme',
    facebook: 'fb.com/rahul.msme',
    appLink: 'play.google.com/store/apps/details?id=com.msmetech',
  });
  const [bgIndex, setBgIndex] = useState(0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // VCard format for QR
  const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:${formData.name}
ORG:${formData.lob}
TEL;TYPE=WORK,VOICE:${formData.whatsapp}
EMAIL;TYPE=PREF,INTERNET:${formData.email}
URL:${formData.website}
END:VCARD`;

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(vCardData)}`;

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem', maxWidth: '1200px' }}>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>E-Visiting Card Maker</h1>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        
        {/* Form Section */}
        <div className="glass-panel" style={{ padding: '2rem', flex: '1 1 400px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Enter Your Details</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>Full Name</label>
              <input type="text" name="name" className="input-control" value={formData.name} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>Line of Business (LOB) / Title</label>
              <input type="text" name="lob" className="input-control" value={formData.lob} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>WhatsApp Number</label>
              <input type="text" name="whatsapp" className="input-control" value={formData.whatsapp} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>Email Address</label>
              <input type="email" name="email" className="input-control" value={formData.email} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>Location</label>
              <input type="text" name="location" className="input-control" value={formData.location} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>Website</label>
              <input type="text" name="website" className="input-control" value={formData.website} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>LinkedIn ID</label>
              <input type="text" name="linkedin" className="input-control" value={formData.linkedin} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>Twitter Handle</label>
              <input type="text" name="twitter" className="input-control" value={formData.twitter} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>Instagram Handle</label>
              <input type="text" name="instagram" className="input-control" value={formData.instagram} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem' }}>
              <label>Facebook Handle</label>
              <input type="text" name="facebook" className="input-control" value={formData.facebook} onChange={handleInputChange} />
            </div>
            <div className="input-group" style={{ marginBottom: '0.5rem', gridColumn: '1 / -1' }}>
              <label>App Link</label>
              <input type="text" name="appLink" className="input-control" value={formData.appLink} onChange={handleInputChange} />
            </div>
          </div>

          <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Select Background</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {backgrounds.map((bg, idx) => (
              <div 
                key={idx} 
                onClick={() => setBgIndex(idx)}
                style={{ 
                  width: '50px', height: '50px', borderRadius: '8px', 
                  background: bg, cursor: 'pointer',
                  border: bgIndex === idx ? '3px solid white' : 'none',
                  boxShadow: bgIndex === idx ? '0 0 0 2px var(--primary)' : 'none'
                }}
              />
            ))}
          </div>
        </div>

        {/* Preview Section */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Live Preview</h3>
          
          <div 
            className="card-preview"
            style={{ 
              width: '100%', maxWidth: '400px', 
              aspectRatio: '9/16',
              background: backgrounds[bgIndex],
              borderRadius: '16px',
              padding: '2rem',
              color: 'white',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Glass decoration */}
            <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', filter: 'blur(20px)' }} />
            
            <div style={{ textAlign: 'center', marginBottom: '2rem', zIndex: 1 }}>
              <h2 style={{ fontSize: '2rem', marginBottom: '0.2rem', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>{formData.name || 'Your Name'}</h2>
              <p style={{ opacity: 0.9, fontSize: '1rem' }}>{formData.lob || 'Line of Business'}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem', zIndex: 1 }}>
              <div style={{ padding: '0.5rem', background: 'white', borderRadius: '12px' }}>
                <img src={qrUrl} alt="QR Code" width="120" height="120" style={{ display: 'block' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.8rem 1rem', fontSize: '0.9rem', zIndex: 1 }}>
              {formData.whatsapp && <><span title="WhatsApp">📱</span><span>{formData.whatsapp}</span></>}
              {formData.email && <><span title="Email">✉️</span><span>{formData.email}</span></>}
              {formData.location && <><span title="Location">📍</span><span>{formData.location}</span></>}
              {formData.website && <><span title="Website">🌐</span><span>{formData.website}</span></>}
              
              <div style={{ gridColumn: '1 / -1', marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center', fontSize: '1.2rem' }}>
                {formData.linkedin && <span title={formData.linkedin}>in</span>}
                {formData.twitter && <span title={formData.twitter}>𝕏</span>}
                {formData.instagram && <span title={formData.instagram}>ig</span>}
                {formData.facebook && <span title={formData.facebook}>fb</span>}
              </div>
            </div>
            
          </div>
          
          <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => alert('Download functionality would capture this div as an image.')}>
            Download Digital Card
          </button>
        </div>

      </div>
    </div>
  );
}
