'use client';

import {
  Database,
  off,
  onValue,
  push,
  ref,
  remove,
  set,
  update,
} from 'firebase/database';
import React, { useCallback, useEffect, useState } from 'react';

export interface FirebaseEvent {
  id: string;
  timestamp: number;
  type:
    | 'onValue'
    | 'set'
    | 'update'
    | 'push'
    | 'remove'
    | 'error'
    | 'disconnect'
    | 'detach';
  path: string;
  status: 'success' | 'error' | 'pending';
  message?: string;
  data?: any;
  duration?: number;
}

export interface FirebaseDevToolsProps {
  database: Database;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  defaultOpen?: boolean;
  maxEvents?: number;
}

let eventCounter = 0;
const generateEventId = () => `event-${Date.now()}-${++eventCounter}`;

// Global event store for monitoring
const eventStore: FirebaseEvent[] = [];
const eventListeners = new Set<(events: FirebaseEvent[]) => void>();

const addEvent = (event: Omit<FirebaseEvent, 'id' | 'timestamp'>) => {
  const newEvent: FirebaseEvent = {
    ...event,
    id: generateEventId(),
    timestamp: Date.now(),
  };
  eventStore.unshift(newEvent);
  if (eventStore.length > 1000) eventStore.pop();
  eventListeners.forEach((listener) => listener([...eventStore]));
};

// Allow external code to add events (from trackedDatabase.ts)
export const addFirebaseEvent = addEvent;

// Proxy wrapper for Firebase operations
export const createFirebaseProxy = (database: Database) => {
  const originalRef = ref;
  const originalSet = set;
  const originalUpdate = update;
  const originalPush = push;
  const originalRemove = remove;
  const originalOnValue = onValue;
  const originalOff = off;

  const activeListeners = new Map<string, Set<Function>>();

  return {
    ref: (db: Database, path?: string) => {
      return originalRef(db, path);
    },

    onValue: (
      reference: any,
      callback: any,
      cancelCallbackOrOptions?: any,
      options?: any,
    ) => {
      const path = reference._path?.toString() || 'unknown';
      const listenerId = generateEventId();

      addEvent({
        type: 'onValue',
        path,
        status: 'success',
        message: 'Listener attached',
      });

      if (!activeListeners.has(path)) {
        activeListeners.set(path, new Set());
      }
      activeListeners.get(path)?.add(callback);

      const wrappedCallback = (snapshot: any) => {
        addEvent({
          type: 'onValue',
          path,
          status: 'success',
          message: 'Data received',
          data: snapshot.exists()
            ? { exists: true, keys: Object.keys(snapshot.val() || {}).length }
            : { exists: false },
        });
        callback(snapshot);
      };

      const wrappedCancelCallback = (error: Error) => {
        addEvent({
          type: 'error',
          path,
          status: 'error',
          message: error.message,
        });
        if (typeof cancelCallbackOrOptions === 'function') {
          cancelCallbackOrOptions(error);
        }
      };

      return originalOnValue(
        reference,
        wrappedCallback,
        wrappedCancelCallback,
        options,
      );
    },

    off: (reference: any, eventType?: any, callback?: any) => {
      const path = reference._path?.toString() || 'unknown';

      addEvent({
        type: 'detach',
        path,
        status: 'success',
        message: 'Listener detached',
      });

      if (callback && activeListeners.has(path)) {
        activeListeners.get(path)?.delete(callback);
      }

      return originalOff(reference, eventType as any, callback);
    },

    set: async (reference: any, value: any) => {
      const path = reference._path?.toString() || 'unknown';
      const startTime = Date.now();

      try {
        const result = await originalSet(reference, value);
        const duration = Date.now() - startTime;

        addEvent({
          type: 'set',
          path,
          status: 'success',
          message: 'Data written',
          duration,
          data: { size: JSON.stringify(value).length },
        });

        return result;
      } catch (error: any) {
        const duration = Date.now() - startTime;

        addEvent({
          type: 'error',
          path,
          status: 'error',
          message: error.message || 'Permission denied or network error',
          duration,
        });

        throw error;
      }
    },

    update: async (reference: any, values: any) => {
      const path = reference._path?.toString() || 'unknown';
      const startTime = Date.now();

      try {
        const result = await originalUpdate(reference, values);
        const duration = Date.now() - startTime;

        addEvent({
          type: 'update',
          path,
          status: 'success',
          message: 'Data updated',
          duration,
          data: { fields: Object.keys(values).length },
        });

        return result;
      } catch (error: any) {
        const duration = Date.now() - startTime;

        addEvent({
          type: 'error',
          path,
          status: 'error',
          message: error.message || 'Permission denied or network error',
          duration,
        });

        throw error;
      }
    },

    push: async (reference: any, value?: any) => {
      const path = reference._path?.toString() || 'unknown';
      const startTime = Date.now();

      try {
        const result = await originalPush(reference, value);
        const duration = Date.now() - startTime;

        addEvent({
          type: 'push',
          path: `${path}/${result.key}`,
          status: 'success',
          message: 'Data pushed',
          duration,
          data: { key: result.key },
        });

        return result;
      } catch (error: any) {
        const duration = Date.now() - startTime;

        addEvent({
          type: 'error',
          path,
          status: 'error',
          message: error.message || 'Permission denied or network error',
          duration,
        });

        throw error;
      }
    },

    remove: async (reference: any) => {
      const path = reference._path?.toString() || 'unknown';
      const startTime = Date.now();

      try {
        const result = await originalRemove(reference);
        const duration = Date.now() - startTime;

        addEvent({
          type: 'remove',
          path,
          status: 'success',
          message: 'Data removed',
          duration,
        });

        return result;
      } catch (error: any) {
        const duration = Date.now() - startTime;

        addEvent({
          type: 'error',
          path,
          status: 'error',
          message: error.message || 'Permission denied or network error',
          duration,
        });

        throw error;
      }
    },
  };
};

const positionStyles: Record<string, React.CSSProperties> = {
  'bottom-right': { bottom: 20, right: 20 },
  'bottom-left': { bottom: 20, left: 20 },
  'top-right': { top: 20, right: 20 },
  'top-left': { top: 20, left: 20 },
};

const getEventColor = (event: FirebaseEvent) => {
  switch (event.type) {
    case 'onValue':
      return '#0070f3';
    case 'set':
      return '#10b981';
    case 'update':
      return '#f59e0b';
    case 'push':
      return '#8b5cf6';
    case 'remove':
      return '#ef4444';
    case 'error':
      return '#dc2626';
    case 'disconnect':
      return '#6b7280';
    case 'detach':
      return '#64748b';
    default:
      return '#6b7280';
  }
};

const getEventIcon = (type: string) => {
  switch (type) {
    case 'onValue':
      return '👁️';
    case 'set':
      return '✅';
    case 'update':
      return '✏️';
    case 'push':
      return '➕';
    case 'remove':
      return '🗑️';
    case 'error':
      return '❌';
    case 'disconnect':
      return '🔌';
    case 'detach':
      return '🔓';
    default:
      return '📊';
  }
};
// Allow external subscription to events
export const subscribeToDevToolsEvents = (
  listener: (events: FirebaseEvent[]) => void,
) => {
  eventListeners.add(listener);
  listener([...eventStore]); // Send current events immediately
  return () => eventListeners.delete(listener);
};

export const FirebaseDevTools: React.FC<FirebaseDevToolsProps> = ({
  database,
  position = 'bottom-right',
  defaultOpen = false,
  maxEvents = 100,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [events, setEvents] = useState<FirebaseEvent[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    const listener = (newEvents: FirebaseEvent[]) => {
      setEvents(newEvents.slice(0, maxEvents));
    };
    eventListeners.add(listener);
    listener([...eventStore]); // Initialize with current events
    return () => {
      eventListeners.delete(listener);
    };
  }, [maxEvents]);

  // Monitor connection state
  useEffect(() => {
    if (!database) return;

    const connectedRef = ref(database, '.info/connected');
    const unsubscribe = onValue(connectedRef, (snapshot: any) => {
      console.log('🚀 ~ FirebaseDevTools ~ snapshot:', snapshot.val());
      if (snapshot.val() === true) {
        addEvent({
          type: 'onValue',
          path: '.info/connected',
          status: 'success',
          message: 'Connected to Firebase',
        });
      } else {
        addEvent({
          type: 'disconnect',
          path: '.info/connected',
          status: 'error',
          message: 'Disconnected from Firebase',
        });
      }
    });

    return () => unsubscribe();
  }, [database]);

  const clearEvents = useCallback(() => {
    eventStore.length = 0;
    setEvents([]);
  }, []);

  const filteredEvents = events.filter((event) => {
    if (filter !== 'all' && event.type !== filter) return false;
    if (
      searchTerm &&
      !event.path.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false;
    }
    return true;
  });
  console.log('🚀 ~ FirebaseDevTools ~ events:', events);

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
            backgroundColor: '#f97316',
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
          aria-label="Open Firebase DevTools"
        >
          🔥
        </button>
      ) : (
        <div
          style={{
            backgroundColor: 'white',
            border: '1px solid #e0e0e0',
            borderRadius: 8,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            width: 450,
            maxHeight: 600,
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: '#f97316',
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
              🔥 Firebase DevTools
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
              aria-label="Close Firebase DevTools"
            >
              ✕
            </button>
          </div>

          {/* Controls */}
          <div
            style={{ padding: '12px 16px', borderBottom: '1px solid #e0e0e0' }}
          >
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                style={{
                  flex: 1,
                  padding: '6px 8px',
                  border: '1px solid #d1d5db',
                  borderRadius: 4,
                  fontSize: 12,
                }}
              >
                <option value="all">All Events ({events.length})</option>
                <option value="onValue">onValue</option>
                <option value="set">set</option>
                <option value="update">update</option>
                <option value="push">push</option>
                <option value="remove">remove</option>
                <option value="error">errors</option>
                <option value="disconnect">disconnect</option>
                <option value="detach">detach</option>
              </select>
              <button
                onClick={clearEvents}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: 4,
                  fontSize: 12,
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                Clear
              </button>
            </div>
            <input
              type="text"
              placeholder="Filter by path..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '6px 8px',
                border: '1px solid #d1d5db',
                borderRadius: 4,
                fontSize: 12,
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* Events List */}
          <div
            style={{
              flex: 1,
              overflow: 'auto',
              padding: '8px',
            }}
          >
            {filteredEvents.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: 40,
                  color: '#9ca3af',
                  fontSize: 14,
                }}
              >
                No events yet. Start using Firebase!
              </div>
            ) : (
              filteredEvents.map((event) => (
                <div
                  key={event.id}
                  style={{
                    backgroundColor:
                      event.status === 'error' ? '#fee2e2' : '#f9fafb',
                    border: `1px solid ${
                      event.status === 'error' ? '#fecaca' : '#e5e7eb'
                    }`,
                    borderRadius: 6,
                    padding: 10,
                    marginBottom: 8,
                    fontSize: 11,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: 6,
                    }}
                  >
                    <div
                      style={{ display: 'flex', alignItems: 'center', gap: 6 }}
                    >
                      <span>{getEventIcon(event.type)}</span>
                      <span
                        style={{
                          fontWeight: 600,
                          color: getEventColor(event),
                          textTransform: 'uppercase',
                        }}
                      >
                        {event.type}
                      </span>
                    </div>
                    <span style={{ color: '#6b7280', fontSize: 10 }}>
                      {new Date(event.timestamp).toLocaleTimeString()}
                    </span>
                  </div>

                  <div
                    style={{
                      color: '#374151',
                      fontFamily: 'monospace',
                      marginBottom: 4,
                      wordBreak: 'break-all',
                    }}
                  >
                    {event.path}
                  </div>

                  {event.message && (
                    <div
                      style={{
                        color: '#6b7280',
                        fontSize: 10,
                        marginBottom: 4,
                      }}
                    >
                      {event.message}
                    </div>
                  )}

                  {event.duration !== undefined && (
                    <div style={{ color: '#059669', fontSize: 10 }}>
                      Duration: {event.duration}ms
                    </div>
                  )}

                  {event.data && (
                    <div
                      style={{
                        marginTop: 6,
                        padding: 6,
                        backgroundColor: 'white',
                        borderRadius: 4,
                        fontSize: 10,
                        color: '#4b5563',
                      }}
                    >
                      {JSON.stringify(event.data, null, 2)}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer Stats */}
          <div
            style={{
              padding: '8px 16px',
              borderTop: '1px solid #e0e0e0',
              backgroundColor: '#f9fafb',
              fontSize: 11,
              color: '#6b7280',
              borderBottomLeftRadius: 8,
              borderBottomRightRadius: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Total Events: {events.length}</span>
              <span>
                Errors: {events.filter((e) => e.status === 'error').length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
