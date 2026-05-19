import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MSME Platform | One-stop for Indian MSMEs",
  description: "Comprehensive portal for Government Schemes, Business Tools, and Guidebooks for Indian MSMEs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <nav className="navbar glass-panel">
          <div className="container flex items-center justify-between">
            <div className="logo text-gradient" style={{ fontSize: "1.5rem", fontWeight: "bold" }}>MSME Connect</div>
            <div className="nav-links flex gap-4">
              <a href="/schemes" className="nav-link">Govt Schemes</a>
              <a href="/tools" className="nav-link">Tools</a>
              <a href="/guidebooks" className="nav-link">Guidebooks</a>
              <a href="/finance" className="nav-link">Finance</a>
            </div>
            <a href="/login" className="btn btn-primary">Login</a>
          </div>
        </nav>
        <main className="main-content">
          {children}
        </main>
        <footer className="footer glass-panel" style={{ marginTop: '4rem', padding: '2rem 0', textAlign: 'center' }}>
          <p className="text-muted">© 2026 MSME Connect. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
