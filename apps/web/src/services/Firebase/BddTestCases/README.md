# BDD Test Cases Service & Hooks Documentation

This document provides comprehensive documentation for the BDD Test Cases Firebase service and React Query hooks.

## Table of Contents

- [Data Structure](#data-structure)
- [Firebase Service Functions](#firebase-service-functions)
- [React Query Hooks](#react-query-hooks)
- [Usage Examples](#usage-examples)

## Data Structure

### BddTestCaseType

```typescript
type BddTestCaseType = {
  id: string; // Unique identifier
  name: string; // Test case name
  content: string; // Gherkin feature content
  category?: string; // Optional category (e.g., "API", "E2E", "Advanced")
  description?: string; // Optional description
  userId: string; // Owner's user ID
  createdAt: number; // Timestamp when created
  updatedAt: number; // Timestamp when last updated
  tags?: string[]; // Optional tags for categorization
  isFavorite?: boolean; // Whether marked as favorite
};
```

## Firebase Service Functions

Located in: `/services/Firebase/BddTestCases/bddTestCases.ts`

### CRUD Operations

#### `createTestCase(testCase)`

Creates a new BDD test case in Firebase.

**Parameters:**

- `testCase`: `Omit<BddTestCaseType, 'createdAt' | 'updatedAt'>`

**Returns:** `Promise<boolean>`

**Example:**

```typescript
import { createTestCase } from '@/services';

const newTestCase = {
  id: 'unique-id',
  name: 'Login Feature',
  content: 'Feature: User Login\n  Scenario: ...',
  userId: 'user-123',
  category: 'Authentication',
  tags: ['login', 'security'],
};

const success = await createTestCase(newTestCase);
```

#### `getTestCase(id)`

Retrieves a single test case by ID.

**Parameters:**

- `id`: `string`

**Returns:** `Promise<BddTestCaseType | null>`

**Example:**

```typescript
import { getTestCase } from '@/services';

const testCase = await getTestCase('test-case-id');
if (testCase) {
  console.log(testCase.name);
}
```

#### `updateTestCase(id, updates)`

Updates an existing test case.

**Parameters:**

- `id`: `string`
- `updates`: `Partial<Omit<BddTestCaseType, 'id' | 'createdAt' | 'userId'>>`

**Returns:** `Promise<boolean>`

**Example:**

```typescript
import { updateTestCase } from '@/services';

const success = await updateTestCase('test-case-id', {
  name: 'Updated Login Feature',
  content: 'Feature: Enhanced User Login\n...',
  tags: ['login', 'security', 'mfa'],
});
```

#### `deleteTestCase(id)`

Deletes a test case.

**Parameters:**

- `id`: `string`

**Returns:** `Promise<boolean>`

**Example:**

```typescript
import { deleteTestCase } from '@/services';

const success = await deleteTestCase('test-case-id');
```

### Query Operations

#### `getUserTestCases(userId)`

Gets all test cases for a specific user, sorted by most recently updated.

**Parameters:**

- `userId`: `string`

**Returns:** `Promise<BddTestCaseType[]>`

#### `getLatestTestCases(limit)`

Gets the most recent test cases across all users.

**Parameters:**

- `limit`: `number` (default: 10)

**Returns:** `Promise<BddTestCaseType[]>`

#### `searchTestCases(userId, searchTerm)`

Searches test cases by name, content, description, or tags.

**Parameters:**

- `userId`: `string`
- `searchTerm`: `string`

**Returns:** `Promise<BddTestCaseType[]>`

#### `getTestCasesByCategory(userId, category)`

Gets test cases filtered by category.

**Parameters:**

- `userId`: `string`
- `category`: `string`

**Returns:** `Promise<BddTestCaseType[]>`

#### `getFavoriteTestCases(userId)`

Gets all favorite test cases for a user.

**Parameters:**

- `userId`: `string`

**Returns:** `Promise<BddTestCaseType[]>`

### Real-time Operations

#### `watchTestCase(id, callback)`

Watches a test case for real-time updates.

**Parameters:**

- `id`: `string`
- `callback`: `(testCase: BddTestCaseType | null) => void`

**Returns:** Unsubscribe function

**Example:**

```typescript
import { watchTestCase } from '@/services';

const unsubscribe = watchTestCase('test-case-id', (testCase) => {
  if (testCase) {
    console.log('Test case updated:', testCase);
  }
});

// Clean up when done
unsubscribe();
```

#### `watchUserTestCases(userId, callback)`

Watches all test cases for a user in real-time.

**Parameters:**

- `userId`: `string`
- `callback`: `(testCases: BddTestCaseType[]) => void`

**Returns:** Unsubscribe function

### Utility Operations

#### `toggleFavorite(id, isFavorite)`

Toggles the favorite status of a test case.

**Parameters:**

- `id`: `string`
- `isFavorite`: `boolean`

**Returns:** `Promise<boolean>`

## React Query Hooks

Located in: `/hooks/bddTestCases/`

### Mutation Hooks

#### `useCreateTestCase(options?)`

Hook for creating a new test case.

**Returns:**

```typescript
{
  create: (testCase: CreateTestCasePayload) => void;
  createAsync: (testCase: CreateTestCasePayload) => Promise<boolean>;
  isPending: boolean;
  error: Error | null;
  data: boolean | undefined;
  reset: () => void;
}
```

**Example:**

```tsx
import { useCreateTestCase } from '@/hooks';

function MyComponent() {
  const { create, isPending } = useCreateTestCase({
    onSuccess: () => {
      console.log('Test case created!');
    },
  });

  const handleCreate = () => {
    create({
      id: generateId(),
      name: 'New Test',
      content: 'Feature: ...',
      userId: currentUserId,
    });
  };

  return (
    <button onClick={handleCreate} disabled={isPending}>
      Create
    </button>
  );
}
```

#### `useUpdateTestCase(options?)`

Hook for updating a test case.

**Returns:**

```typescript
{
  update: (payload: { id: string; updates: Partial<BddTestCaseType> }) => void;
  updateAsync: (payload) => Promise<boolean>;
  isPending: boolean;
  error: Error | null;
  data: boolean | undefined;
  reset: () => void;
}
```

#### `useDeleteTestCase(options?)`

Hook for deleting a test case.

**Returns:**

```typescript
{
  delete: (id: string) => void;
  deleteAsync: (id: string) => Promise<boolean>;
  isPending: boolean;
  error: Error | null;
  data: boolean | undefined;
  reset: () => void;
}
```

#### `useToggleFavorite(options?)`

Hook for toggling favorite status.

**Returns:**

```typescript
{
  toggle: (payload: { id: string; isFavorite: boolean }) => void;
  toggleAsync: (payload) => Promise<boolean>;
  isPending: boolean;
  error: Error | null;
  data: boolean | undefined;
  reset: () => void;
}
```

### Query Hooks

#### `useTestCase(id, options?)`

Hook for fetching a single test case.

**Returns:**

```typescript
{
  testCase: BddTestCaseType | null | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  isRefetching: boolean;
}
```

#### `useUserTestCases(userId, options?)`

Hook for fetching all test cases for a user.

**Returns:**

```typescript
{
  testCases: BddTestCaseType[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  isRefetching: boolean;
}
```

#### `useLatestTestCases(limit?, options?)`

Hook for fetching latest test cases.

#### `useSearchTestCases(userId, searchTerm, options?)`

Hook for searching test cases.

#### `useTestCasesByCategory(userId, category, options?)`

Hook for fetching test cases by category.

#### `useFavoriteTestCases(userId, options?)`

Hook for fetching favorite test cases.

### Real-time Hooks

#### `useWatchTestCase(id)`

Hook for watching a test case in real-time.

**Returns:**

```typescript
{
  testCase: BddTestCaseType | null;
  isLoading: boolean;
  error: Error | null;
}
```

**Example:**

```tsx
import { useWatchTestCase } from '@/hooks';

function TestCaseViewer({ id }: { id: string }) {
  const { testCase, isLoading } = useWatchTestCase(id);

  if (isLoading) return <div>Loading...</div>;
  if (!testCase) return <div>Not found</div>;

  return <div>{testCase.name}</div>;
}
```

#### `useWatchUserTestCases(userId)`

Hook for watching all user test cases in real-time.

**Returns:**

```typescript
{
  testCases: BddTestCaseType[];
  isLoading: boolean;
  error: Error | null;
}
```

## Usage Examples

### Example 1: Save Current Editor Content

```tsx
import { useCreateTestCase } from '@/hooks';
import { generateShortID } from '@/hooks';
import { useState } from 'react';

function BDDEditor() {
  const [content, setContent] = useState('');
  const { create, isPending } = useCreateTestCase({
    onSuccess: () => {
      alert('Test case saved!');
    },
  });

  const handleSave = () => {
    create({
      id: generateShortID(),
      name: 'My Test Case',
      content: content,
      userId: 'current-user-id',
      category: 'API',
      tags: ['test', 'api'],
    });
  };

  return (
    <div>
      <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      <button onClick={handleSave} disabled={isPending}>
        {isPending ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
}
```

### Example 2: List User's Test Cases

```tsx
import { useUserTestCases, useDeleteTestCase } from '@/hooks';

function TestCaseList({ userId }: { userId: string }) {
  const { testCases, isLoading } = useUserTestCases(userId);
  const { delete: deleteTestCase } = useDeleteTestCase({
    onSuccess: () => {
      // Refetch will happen automatically if using query invalidation
    },
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {testCases.map((tc) => (
        <div key={tc.id}>
          <h3>{tc.name}</h3>
          <p>{tc.description}</p>
          <button onClick={() => deleteTestCase(tc.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
```

### Example 3: Real-time Collaboration

```tsx
import { useWatchTestCase, useUpdateTestCase } from '@/hooks';
import { useEffect, useState } from 'react';

function CollaborativeEditor({ testCaseId }: { testCaseId: string }) {
  const { testCase, isLoading } = useWatchTestCase(testCaseId);
  const { update } = useUpdateTestCase();
  const [localContent, setLocalContent] = useState('');

  // Sync remote changes to local state
  useEffect(() => {
    if (testCase) {
      setLocalContent(testCase.content);
    }
  }, [testCase]);

  const handleSave = () => {
    update({
      id: testCaseId,
      updates: { content: localContent },
    });
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <textarea
        value={localContent}
        onChange={(e) => setLocalContent(e.target.value)}
      />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}
```

### Example 4: Search with Debouncing

```tsx
import { useSearchTestCases } from '@/hooks';
import { useState, useEffect } from 'react';

function SearchTestCases({ userId }: { userId: string }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { testCases, isLoading } = useSearchTestCases(userId, debouncedTerm);

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search test cases..."
      />
      {isLoading && <div>Searching...</div>}
      {testCases.map((tc) => (
        <div key={tc.id}>{tc.name}</div>
      ))}
    </div>
  );
}
```

## Query Invalidation

When using mutation hooks, you may want to invalidate related queries:

```tsx
import { useCreateTestCase } from '@/hooks';
import { useQueryClient } from '@tanstack/react-query';

function MyComponent() {
  const queryClient = useQueryClient();

  const { create } = useCreateTestCase({
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['userTestCases'] });
      queryClient.invalidateQueries({ queryKey: ['latestTestCases'] });
    },
  });

  // ... rest of component
}
```

## Firebase Database Structure

```
firebase-realtime-database/
└── bddTestCases/
    ├── test-case-id-1/
    │   ├── id: "test-case-id-1"
    │   ├── name: "Login Feature"
    │   ├── content: "Feature: User Login..."
    │   ├── userId: "user-123"
    │   ├── category: "Authentication"
    │   ├── description: "Test login functionality"
    │   ├── tags: ["login", "security"]
    │   ├── isFavorite: true
    │   ├── createdAt: 1704067200000
    │   └── updatedAt: 1704153600000
    └── test-case-id-2/
        └── ...
```

## Notes

- All timestamps are in milliseconds (Unix epoch)
- The `userId` field is required for all test cases to enable filtering by user
- Real-time hooks (`useWatch*`) automatically clean up listeners when unmounted
- Query hooks have built-in caching and stale time configuration
- All mutation hooks support both callback-style (`mutate`) and promise-style (`mutateAsync`)
