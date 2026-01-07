import { Database } from 'firebase/database';
import { createFirebaseProxy } from './FirebaseDevTools';

// Create a singleton proxy instance
let proxyInstance: ReturnType<typeof createFirebaseProxy> | null = null;

export const initializeFirebaseDevTools = (database: Database) => {
  if (!proxyInstance) {
    proxyInstance = createFirebaseProxy(database);
  }
  return proxyInstance;
};

export const getFirebaseProxy = () => {
  if (!proxyInstance) {
    throw new Error(
      'Firebase DevTools not initialized. Call initializeFirebaseDevTools first.',
    );
  }
  return proxyInstance;
};
