'use client';

import React, { useEffect, useState } from 'react';

export interface DevToolsProps {
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  defaultOpen?: boolean;
}

export const DevTools: React.FC<DevToolsProps> = ({
  position = 'bottom-right',
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [env, setEnv] = useState<Record<string, string>>({});

  useEffect(() => {
    // Get environment variables that are exposed to the client (NEXT_PUBLIC_*)
    const publicEnv: Record<string, string> = {};
    Object.keys(process.env).forEach((key) => {
      if (key.startsWith('NEXT_PUBLIC_')) {
        publicEnv[key] = process.env[key] || '';
      }
    });
    setEnv(publicEnv);
  }, []);

  const positionStyles: Record<string, React.CSSProperties> = {
    'bottom-right': { bottom: 20, right: 20 },
    'bottom-left': { bottom: 20, left: 20 },
    'top-right': { top: 20, right: 20 },
    'top-left': { top: 20, left: 20 },
  };

  if (process.env.NODE_ENV === 'production') {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        zIndex: 99999,
        ...positionStyles[position],
      }}
    >
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: 50,
            height: 50,
            fontSize: 20,
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-label="Open DevTools"
        >
          🛠️
        </button>
      ) : (
        <div
          style={{
            backgroundColor: 'white',
            border: '1px solid #e0e0e0',
            borderRadius: 8,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            width: 350,
            maxHeight: 500,
            overflow: 'auto',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              backgroundColor: '#0070f3',
              color: 'white',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTopLeftRadius: 8,
              borderTopRightRadius: 8,
            }}
          >
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>
              DevTools
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                border: 'none',
                fontSize: 20,
                cursor: 'pointer',
                padding: 0,
                width: 24,
                height: 24,
              }}
              aria-label="Close DevTools"
            >
              ✕
            </button>
          </div>

          <div style={{ padding: 16 }}>
            <section style={{ marginBottom: 20 }}>
              <h4
                style={{
                  margin: '0 0 12px 0',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#333',
                }}
              >
                Environment
              </h4>
              <div
                style={{
                  backgroundColor: '#f5f5f5',
                  padding: 8,
                  borderRadius: 4,
                  fontSize: 12,
                  color: '#666',
                }}
              >
                <div>
                  <strong>NODE_ENV:</strong> {process.env.NODE_ENV}
                </div>
              </div>
            </section>

            <section style={{ marginBottom: 20 }}>
              <h4
                style={{
                  margin: '0 0 12px 0',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#333',
                }}
              >
                Public Environment Variables
              </h4>
              <div
                style={{
                  backgroundColor: '#f5f5f5',
                  padding: 8,
                  borderRadius: 4,
                  fontSize: 11,
                  maxHeight: 200,
                  overflow: 'auto',
                }}
              >
                {Object.keys(env).length > 0 ? (
                  Object.entries(env).map(([key, value]) => (
                    <div
                      key={key}
                      style={{
                        marginBottom: 8,
                        paddingBottom: 8,
                        borderBottom: '1px solid #e0e0e0',
                      }}
                    >
                      <div style={{ fontWeight: 600, color: '#0070f3' }}>
                        {key}
                      </div>
                      <div
                        style={{
                          color: '#666',
                          wordBreak: 'break-all',
                          marginTop: 4,
                        }}
                      >
                        {value}
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ color: '#999', fontStyle: 'italic' }}>
                    No public environment variables found
                  </div>
                )}
              </div>
            </section>

            <section>
              <h4
                style={{
                  margin: '0 0 12px 0',
                  fontSize: 14,
                  fontWeight: 600,
                  color: '#333',
                }}
              >
                Quick Info
              </h4>
              <div
                style={{
                  backgroundColor: '#f5f5f5',
                  padding: 8,
                  borderRadius: 4,
                  fontSize: 12,
                  color: '#666',
                }}
              >
                <div style={{ marginBottom: 4 }}>
                  <strong>Window Size:</strong> {window.innerWidth} x{' '}
                  {window.innerHeight}
                </div>
                <div>
                  <strong>User Agent:</strong>{' '}
                  {navigator.userAgent.substring(0, 50)}...
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};
