import Link from 'next/link';

export default function ToolsPage() {
  const toolsList = [
    { name: 'EMI Calculator', path: '/tools/emi-calculator', icon: '🔢', desc: 'Calculate your monthly payable loan amount.' },
    { name: 'OD Interest Calculator', path: '/tools/od-calculator', icon: '📊', desc: 'Calculate monthly payable interest on Overdraft.' },
    { name: 'E-Visiting Card Maker', path: '/tools/visiting-card', icon: '🪪', desc: 'Generate a professional digital visiting card with QR.' },
    { name: 'Invoice Maker', path: '/tools/invoice-maker', icon: '🧾', desc: 'Create and download professional invoices.' },
    { name: 'Projected Financial Maker', path: '/tools/projected-financial', icon: '📈', desc: 'Build basic financial projections.' },
    { name: 'GST Calculator', path: '/tools/gst-calculator', icon: '%️⃣', desc: 'Calculate GST additions or deductions easily.' },
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Business Tools</h1>
      <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '3rem' }}>Free, easy-to-use tools designed to help MSMEs manage their finances, operations, and networking.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {toolsList.map((tool, idx) => (
          <Link href={tool.path} key={idx} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="glass-panel" style={{ padding: '2rem', transition: 'transform 0.3s', cursor: 'pointer', height: '100%' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{tool.icon}</div>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{tool.name}</h2>
              <p className="text-muted">{tool.desc}</p>
            </div>
          </Link>
        ))}
      </div>
      <style>{`
        .glass-panel:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px 0 rgba(6, 182, 212, 0.15);
        }
      `}</style>
    </div>
  );
}
