'use client';

import { get, ref, set } from 'firebase/database';
import { database } from '../database';

export type ApplicationConfig = {
  cards?: string[];
  emojis?: string[];
  path?: string;
  [key: string]: any;
};

export const upsertConfig = async (config: ApplicationConfig) => {
  await set(ref(database, config.path ?? `config`), config);
};

export const getConfig = async () => {
  try {
    const snapshot = await get(ref(database, `config`));
    if (snapshot.exists()) {
      return snapshot.val() as ApplicationConfig;
    }
    return null;
  } catch (error) {
    console.error(error);
    return null;
  }
};
