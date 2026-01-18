# BDDBook Active File Refactoring Summary

## Overview

Removed `activeFileId` state from the context and implemented a new behavior where the **last file in the `openFiles` array** is considered the active/focused file.

## Changes Made

### 1. **context.tsx** - Removed `activeFileId` State

#### Removed from Interface:

- `activeFileId: string`
- `setActiveFileId: (id: string) => void`

#### Updated `selectFile()` Function:

**Before:**

```tsx
const existingFile = openFiles.find((f) => f.id === node.id);
if (existingFile) {
  setActiveFileId(node.id); // Just switch tabs
} else {
  // Open new file
  setOpenFiles([...openFiles, newFile]);
  setActiveFileId(node.id);
}
```

**After:**

```tsx
const existingFileIndex = openFiles.findIndex((f) => f.id === node.id);
if (existingFileIndex !== -1) {
  // Move existing file to the end (make it active)
  const updatedFiles = [...openFiles];
  const [existingFile] = updatedFiles.splice(existingFileIndex, 1);
  updatedFiles.push(existingFile);
  setOpenFiles(updatedFiles);
} else {
  // Add new file to the end (make it active)
  setOpenFiles([...openFiles, newFile]);
}
```

#### Simplified `closeFile()` Function:

**Before:**

```tsx
const fileIndex = openFiles.findIndex((f) => f.id === fileId);
const newOpenFiles = openFiles.filter((f) => f.id !== fileId);
setOpenFiles(newOpenFiles);

if (activeFileId === fileId) {
  if (newOpenFiles.length > 0) {
    const newActiveIndex = fileIndex > 0 ? fileIndex - 1 : 0;
    setActiveFileId(newOpenFiles[newActiveIndex].id);
  } else {
    setActiveFileId('');
  }
}
```

**After:**

```tsx
const newOpenFiles = openFiles.filter((f) => f.id !== fileId);
setOpenFiles(newOpenFiles);
// No need to manage active file - it's always the last one
```

### 2. **FileExplorer.tsx** - Use Last File as Active

#### Added Active File Derivation:

```tsx
const {
  openFiles, // Added this
  searchTerm,
  setSearchTerm,
  treeData,
  // ... other props
} = useBDDBook();

// The active file is the last file in the openFiles array
const activeFileId =
  openFiles.length > 0 ? openFiles[openFiles.length - 1].id : null;
```

#### Updated Interface:

```tsx
interface TreeNodeItemProps {
  activeFileId: string | null; // Changed from string to string | null
  // ... other props
}
```

### 3. **FileEditorSection.tsx** - Show Only Active File

#### Before (showed all open files):

```tsx
return (
  <Stack gap={6}>
    {openFiles.map((file) => (
      <Box key={file.id}>{/* Editor for each file */}</Box>
    ))}
  </Stack>
);
```

#### After (shows only the active file):

```tsx
const activeFile = openFiles.length > 0 ? openFiles[openFiles.length - 1] : null;

if (!activeFile) {
  return <EmptyState />;
}

return (
  <Box>
    {/* Single editor for active file */}
    <BDDEditor value={activeFile.content} ... />
  </Box>
);
```

## New Behavior

### ✅ Clicking a File in Explorer:

1. **File not open**: Opens the file and adds it to the end of `openFiles` array (becomes active)
2. **File already open**: Moves it to the end of the array (becomes active/focused)

### ✅ File Highlighting:

- Only the **last file** in the `openFiles` array is highlighted in the file explorer
- This always matches what's displayed in the editor

### ✅ Closing Files:

- Simply removes the file from the array
- If you close the active file (last one), the previous file automatically becomes active
- No additional state management needed

### ✅ Editor Display:

- Always shows only the active file (last in array)
- Single editor view instead of stacked editors
- Cleaner, more focused UI

## Benefits

1. **Simpler State Management**: No separate `activeFileId` state to sync
2. **Implicit Active File**: The position in the array determines which file is active
3. **Automatic Focus Switching**: Closing a file automatically focuses the previous one
4. **Cleaner Code**: Less state management logic, fewer potential bugs
5. **Better UX**: Click any file to immediately focus it, whether it's already open or not

## Technical Notes

- The active file is determined by: `openFiles[openFiles.length - 1]`
- Array manipulation uses `splice()` to reorder files when focusing an existing file
- All operations maintain immutability with proper React state updates
- The pattern follows a "most recently used" (MRU) stack behavior
