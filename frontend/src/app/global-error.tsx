'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, fontFamily: 'sans-serif' }}>
          <section style={{ maxWidth: 520, textAlign: 'center' }}>
            <p style={{ color: '#FF6A00', fontWeight: 700, textTransform: 'uppercase' }}>Application error</p>
            <h1 style={{ fontSize: 40, lineHeight: 1.1, margin: '12px 0' }}>HelioLabs needs a quick refresh.</h1>
            <p style={{ color: '#666666', marginBottom: 24 }}>
              A required page component failed to load. Try again to rebuild the screen.
            </p>
            <button
              onClick={reset}
              style={{
                background: '#FF6A00',
                color: '#FFFFFF',
                border: 0,
                borderRadius: 8,
                padding: '12px 20px',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Try again
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}
