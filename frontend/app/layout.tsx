import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mi Tienda FLT - Tu Tienda de Confianza 🇻🇪",
  description: "Tienda en línea - Envío a toda Venezuela",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <nav style={{ 
          background: 'white', 
          borderBottom: '1px solid #e5e7eb', 
          padding: '1rem 0'
        }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <a href="/" style={{ textDecoration: 'none', color: '#111827', fontWeight: '800', fontSize: '1.25rem' }}>
                Mi Tienda FLT 🇻🇪
              </a>
              <p style={{ margin: 0, fontSize: '0.75rem', color: '#6b7280' }}>Tu Tienda de Confianza</p>
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <a href="/" style={{ textDecoration: 'none', color: '#374151', fontSize: '0.875rem' }}>Catálogo</a>
              <a href="/login" style={{ 
                textDecoration: 'none', 
                background: '#2563eb', 
                color: 'white', 
                padding: '0.5rem 1rem', 
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: '600'
              }}>
                Admin Login
              </a>
            </div>
          </div>
        </nav>

        {children}

        <footer style={{ 
          background: 'white', 
          borderTop: '1px solid #e5e7eb', 
          padding: '4rem 0',
          marginTop: '5rem',
          textAlign: 'center'
        }}>
          <div className="container">
            <h2 style={{ fontWeight: '800' }}>Mi Tienda FLT 🇻🇪</h2>
            <p style={{ color: '#6b7280' }}>© 2026 Todos los derechos reservados. Precios en USD.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
