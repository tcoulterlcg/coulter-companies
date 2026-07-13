export const metadata = {
  title: 'Coulter Companies — A Private Holding Company · Downtown Tampa',
  description: 'Coulter Companies acquires, builds, and operates software products designed to last decades — not quarters. Based in Downtown Tampa.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, fontFamily: "'Inter', system-ui, sans-serif", background: '#070B14', color: '#F4F1EA' }}>
        {children}
      </body>
    </html>
  )
}
