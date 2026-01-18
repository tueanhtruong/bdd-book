# Read-Only Template Files Implementation

## Overview

Implemented readonly functionality for all template files under the "Templates" folder, preventing users from editing template content while still allowing them to view and copy the content.

## Changes Made

### 1. Type Definitions (`types.ts`)

#### Added Properties

- `TreeNode.readonly?: boolean` - Marks a file or folder as readonly
- `OpenFile.readonly?: boolean` - Marks an open file as readonly

### 2. Context Updates (`context.tsx`)

#### Tree Data Structure

- Marked all template folders and files with `readonly: true`
  - Templates folder and all subfolders (Getting Started, API, E2E, Advanced)
  - All 6 template files (Basic Feature, Blank, API Testing, E2E Testing, Data Table Example, Background Example)
- "My Test Cases" folder remains editable (no readonly flag)

#### selectFile Function

- Now passes `readonly` flag from TreeNode to OpenFile when opening files
- Preserves readonly status throughout the file lifecycle

### 3. File Editor Section (`FileEditorSection.tsx`)

#### Tab Bar Visual Indicators

- **Lock icon (🔒)**: Displays for readonly files instead of regular file icon
- **Color coding**: Yellow color for readonly file icons vs green for editable files
- **Unsaved changes**: Only shown for non-readonly files (readonly files can't be modified)

#### Readonly Warning Banner

- Yellow banner at top of editor when readonly file is active
- Message: "🔒 This is a template file and cannot be edited. Copy the content to create your own test case."
- Provides clear user guidance

#### File Header Modifications

- **READ-ONLY Badge**: Yellow badge displayed next to file path for readonly files
- **Save Button**: Hidden for readonly files (since they can't be saved)
- **Copy Button**: Always visible (allows copying template content)
- **Save Button State**: Disabled when no changes exist (for editable files)

#### Input Fields (Name & Description)

- **Disabled state**: Both inputs disabled for readonly files
- **Visual feedback**: Gray background for disabled inputs
- **Cursor change**: "not-allowed" cursor for readonly inputs
- **No hover effects**: Hover border color remains static for readonly inputs

#### Editor Component

- **readOnly prop**: Passed to BDDEditor component based on file's readonly status
- Monaco editor enforces readonly mode (prevents typing, pasting, etc.)

### 4. File Explorer (`FileExplorer.tsx`)

#### File Display

- **Lock icon (🔒)**: Shows for readonly files instead of regular file icon
- **Color coding**: Yellow color for readonly files vs green for editable files
- **"Template" Badge**: Small yellow badge next to filename for readonly files
- **No context menu**: Delete option hidden for readonly files (can't be deleted)

#### Folder Display

- **No context menu**: Entire context menu (New File, New Folder, Delete) hidden for readonly folders
- Prevents users from modifying template folder structure

## Visual Indicators Summary

### File Explorer

| File Type       | Icon      | Badge      | Context Menu            |
| --------------- | --------- | ---------- | ----------------------- |
| Editable File   | 📄 Green  | None       | Delete option           |
| Readonly File   | 🔒 Yellow | "Template" | Hidden                  |
| Editable Folder | 📁 Blue   | None       | New File/Folder, Delete |
| Readonly Folder | 📁 Blue   | None       | Hidden                  |

### Tab Bar

| File Type     | Icon      | Unsaved Indicator          |
| ------------- | --------- | -------------------------- |
| Editable File | 📄 Green  | Orange dot (•) if modified |
| Readonly File | 🔒 Yellow | Never shown                |

### Editor Header

| File Type     | Warning Banner | Badge       | Save Button | Inputs   |
| ------------- | -------------- | ----------- | ----------- | -------- |
| Editable File | Hidden         | None        | Visible     | Enabled  |
| Readonly File | Yellow warning | "READ-ONLY" | Hidden      | Disabled |

## User Experience

### Opening Template Files

1. User clicks template file in explorer
2. File opens with lock icon in tab
3. Yellow warning banner appears
4. "READ-ONLY" badge visible in header
5. Name/Description inputs are disabled
6. Editor is in readonly mode (can't type)

### Attempting to Edit

- **Typing**: Blocked by Monaco editor
- **Pasting**: Blocked by Monaco editor
- **Name change**: Input is disabled
- **Description change**: Input is disabled
- **Delete**: No delete option available

### Copying Template Content

1. Open template file
2. Click "Copy" button (always available)
3. Content copied to clipboard
4. Create new file in "My Test Cases"
5. Paste content to start editing

## Technical Benefits

### Data Integrity

- Templates cannot be accidentally modified or deleted
- Original template content is always preserved
- Users can't corrupt template structure

### Clear User Intent

- Obvious visual indicators prevent confusion
- Warning message guides users to correct workflow
- Consistent readonly behavior across all interfaces

### Maintainability

- Readonly flag is simple boolean property
- Easy to mark additional files/folders as readonly in future
- Centralized readonly logic in component rendering

## Future Enhancements (Optional)

1. **"Create from Template" Button**

   - Add quick action to copy template to "My Test Cases"
   - Auto-open new file for editing

2. **Template Versioning**

   - Track template versions
   - Allow users to see what changed

3. **Custom Templates**

   - Allow users to create their own readonly templates
   - Separate "My Templates" folder

4. **Readonly Permissions**

   - Role-based access control
   - Some users can edit templates, others can't

5. **Template Categories**
   - More granular organization
   - Tags/filters for templates
