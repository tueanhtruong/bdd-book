'use client';

import { TreeNode } from '@/modules';
import { get, query, ref, set } from 'firebase/database';
import { database } from '../database';

export type BddTestCaseType = TreeNode & {
  createdAt: number;
  updatedAt: number;
};

/**
 * Create a new BDD test case
 */
export const upsertTestCase = async (
  testCase: Omit<BddTestCaseType, 'createdAt' | 'updatedAt'>[],
  userId: string,
): Promise<boolean> => {
  const now = Date.now();
  const newTestCase = testCase.map((tc) => ({
    createdAt: now,
    ...tc,
    updatedAt: now,
  }));

  return await set(ref(database, `bddTestCases/${userId}`), newTestCase)
    .then(() => true)
    .catch((error) => {
      console.error('Error creating test case:', error);
      return false;
    });
};

/**
 * Get all test cases for a user
 */
export const getUserTestCases = async (
  userId: string,
): Promise<BddTestCaseType[]> => {
  const testCasesRef = ref(database, `bddTestCases/${userId}`);
  const q = query(testCasesRef);
  const snapshot = await get(q);

  if (snapshot.exists()) {
    return snapshot.val();
  }
  return [];
};
