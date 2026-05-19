export default function Home() {
  const categories = [
    { title: "Govt Schemes", path: "/schemes", icon: "🏛️", desc: "Explore ECLGS, CGTMSE & more." },
    { title: "Tools", path: "/tools", icon: "🧰", desc: "EMI, OD Calculators & Invoice Maker." },
    { title: "Guidebooks", path: "/guidebooks", icon: "📚", desc: "Video guides on Udyam, GST, etc." },
    { title: "Finance", path: "/finance", icon: "💰", desc: "Find the best loan offers." },
    { title: "Tax & Certificate", path: "/tax", icon: "📄", desc: "Manage compliance easily." },
    { title: "Growth", path: "/growth", icon: "📈", desc: "Scale your business 10x." },
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '4rem 1.5rem' }}>
      <section className="hero" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Empowering Indian MSMEs</h1>
        <p className="text-muted" style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto 2rem' }}>
          Your one-stop destination for Government Schemes, essential Business Tools, and comprehensive Guidebooks to grow your business.
        </p>
        <div className="flex justify-center gap-4">
          <a href="/schemes" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>Explore Schemes</a>
          <a href="/tools" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>Use Tools</a>
        </div>
      </section>

      <section className="categories" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {categories.map((cat, idx) => (
          <a href={cat.path} key={idx} className="category-card glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.3s ease, box-shadow 0.3s ease', textDecoration: 'none', color: 'inherit' }}>
            <div style={{ fontSize: '3rem' }}>{cat.icon}</div>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>{cat.title}</h2>
            <p className="text-muted">{cat.desc}</p>
          </a>
        ))}
      </section>
      
      <style>{`
        .category-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 40px 0 rgba(79, 70, 229, 0.15);
        }
      `}</style>
    </div>
  );
}
