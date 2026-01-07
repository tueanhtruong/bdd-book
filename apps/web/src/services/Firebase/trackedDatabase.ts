'use client';

import { addFirebaseEvent } from '@planning-poker/devtools';
import {
  Database,
  DatabaseReference,
  off as firebaseOff,
  onValue as firebaseOnValue,
  push as firebasePush,
  ref as firebaseRef,
  remove as firebaseRemove,
  set as firebaseSet,
  update as firebaseUpdate,
} from 'firebase/database';

// Wrapped Firebase functions with logging
export const ref = (db: Database, path?: string): DatabaseReference => {
  return firebaseRef(db, path);
};

export const onValue = (
  reference: DatabaseReference,
  callback: (snapshot: any) => void,
  cancelCallback?: (error: Error) => void,
) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';

  addFirebaseEvent({
    type: 'onValue',
    path,
    status: 'success',
    message: 'Listener attached',
  });

  const wrappedCallback = (snapshot: any) => {
    addFirebaseEvent({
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
    addFirebaseEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message,
    });
    if (cancelCallback) cancelCallback(error);
  };

  return firebaseOnValue(reference, wrappedCallback, wrappedCancelCallback);
};

export const off = (
  reference: DatabaseReference,
  eventType?: any,
  callback?: any,
) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';

  addFirebaseEvent({
    type: 'detach',
    path,
    status: 'success',
    message: 'Listener detached',
  });

  return firebaseOff(reference, eventType, callback);
};

export const set = async (reference: DatabaseReference, value: any) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebaseSet(reference, value);
    const duration = Date.now() - startTime;

    addFirebaseEvent({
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

    addFirebaseEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message || 'Permission denied or network error',
      duration,
    });

    throw error;
  }
};

export const update = async (reference: DatabaseReference, values: any) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebaseUpdate(reference, values);
    const duration = Date.now() - startTime;

    addFirebaseEvent({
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

    addFirebaseEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message || 'Permission denied or network error',
      duration,
    });

    throw error;
  }
};

export const push = async (reference: DatabaseReference, value?: any) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebasePush(reference, value);
    const duration = Date.now() - startTime;

    addFirebaseEvent({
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

    addFirebaseEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message || 'Permission denied or network error',
      duration,
    });

    throw error;
  }
};

export const remove = async (reference: DatabaseReference) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebaseRemove(reference);
    const duration = Date.now() - startTime;

    addFirebaseEvent({
      type: 'remove',
      path,
      status: 'success',
      message: 'Data removed',
      duration,
    });

    return result;
  } catch (error: any) {
    const duration = Date.now() - startTime;

    addFirebaseEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message || 'Permission denied or network error',
      duration,
    });

    throw error;
  }
};

// Re-export other Firebase functions that don't need tracking
export {
  get,
  limitToLast,
  orderByChild,
  orderByKey,
  orderByValue,
  query,
} from 'firebase/database';
