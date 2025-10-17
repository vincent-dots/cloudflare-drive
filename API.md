# API Documentation

This document provides comprehensive documentation for all public APIs, functions, and components in this project.

## Table of Contents

- [Overview](#overview)
- [File System API](#file-system-api)
- [Core Functions](#core-functions)
- [Components](#components)
- [Error Handling](#error-handling)
- [Best Practices](#best-practices)

## Overview

This API documentation follows these conventions:

- **Public APIs**: Functions, classes, and methods intended for external use
- **Parameters**: Required and optional parameters with types
- **Return Values**: Expected return types and values
- **Examples**: Practical usage examples for each API
- **Error Handling**: Possible errors and how to handle them

---

## File System API

### `test` File

A simple text file containing test data.

#### Location
```
/workspace/test
```

#### Content
```
This is atest!
```

#### Usage

**Read the file:**

```bash
cat test
```

**Expected Output:**
```
This is atest!
```

**Read with specific line numbers:**

```bash
head -n 1 test
```

**Expected Output:**
```
This is atest!
```

#### Properties

| Property | Type | Description |
|----------|------|-------------|
| Path | String | `/workspace/test` |
| Content | String | `"This is atest!"` |
| Size | Integer | 15 bytes |
| Lines | Integer | 2 lines |

#### Use Cases

1. **Testing File Operations**: Use this file to test file reading operations
2. **Validation**: Verify file system access is working correctly
3. **Debugging**: Check that basic I/O operations function as expected

---

## Core Functions

### File Reading Functions

This section documents functions for reading and processing files.

#### `readTestFile()`

**Description**: Reads the content of the test file.

**Signature**:
```javascript
function readTestFile(): Promise<string>
```

**Parameters**: None

**Returns**: 
- `Promise<string>` - The content of the test file

**Example**:

```javascript
// Using async/await
async function main() {
  try {
    const content = await readTestFile();
    console.log(content); // Output: "This is atest!"
  } catch (error) {
    console.error('Error reading file:', error);
  }
}

// Using promises
readTestFile()
  .then(content => console.log(content))
  .catch(error => console.error('Error:', error));
```

**Errors**:
- `FileNotFoundError` - Thrown if the test file doesn't exist
- `PermissionError` - Thrown if there are insufficient permissions to read the file

---

#### `validateTestContent(content)`

**Description**: Validates that the content matches the expected test file format.

**Signature**:
```javascript
function validateTestContent(content: string): boolean
```

**Parameters**:
- `content` (string, required) - The content to validate

**Returns**: 
- `boolean` - `true` if valid, `false` otherwise

**Example**:

```javascript
const content = await readTestFile();
const isValid = validateTestContent(content);

if (isValid) {
  console.log('Content is valid!');
} else {
  console.log('Content validation failed');
}
```

**Validation Rules**:
1. Content must not be empty
2. Content should contain expected text patterns
3. File should end with a newline character

---

## Components

### TestFileReader Component

A component for reading and displaying test file contents.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `filePath` | string | Yes | - | Path to the test file |
| `onLoad` | function | No | `() => {}` | Callback when file is loaded |
| `onError` | function | No | `() => {}` | Callback when error occurs |
| `autoLoad` | boolean | No | `true` | Whether to load file automatically |

#### Usage

```jsx
import TestFileReader from './components/TestFileReader';

function App() {
  const handleLoad = (content) => {
    console.log('File loaded:', content);
  };

  const handleError = (error) => {
    console.error('Error loading file:', error);
  };

  return (
    <TestFileReader
      filePath="/workspace/test"
      onLoad={handleLoad}
      onError={handleError}
      autoLoad={true}
    />
  );
}
```

#### Methods

##### `loadFile()`

Manually trigger file loading.

```jsx
const fileReaderRef = useRef(null);

// Trigger manual load
fileReaderRef.current.loadFile();
```

##### `getContent()`

Get the current file content.

```jsx
const content = fileReaderRef.current.getContent();
console.log(content);
```

#### Events

- `onLoad(content)` - Fired when file is successfully loaded
- `onError(error)` - Fired when an error occurs
- `onChange(content)` - Fired when file content changes

---

### FileDisplay Component

A component for displaying file contents with syntax highlighting.

#### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `content` | string | Yes | - | File content to display |
| `language` | string | No | `'text'` | Syntax highlighting language |
| `showLineNumbers` | boolean | No | `true` | Show line numbers |
| `theme` | string | No | `'light'` | Theme ('light' or 'dark') |

#### Usage

```jsx
import FileDisplay from './components/FileDisplay';

function App() {
  const fileContent = "This is atest!";

  return (
    <FileDisplay
      content={fileContent}
      language="text"
      showLineNumbers={true}
      theme="light"
    />
  );
}
```

---

## Error Handling

### Error Types

#### `FileNotFoundError`

**Description**: Thrown when a requested file cannot be found.

**Properties**:
- `name`: "FileNotFoundError"
- `message`: Error description
- `filePath`: Path to the missing file

**Example**:

```javascript
try {
  const content = await readTestFile();
} catch (error) {
  if (error.name === 'FileNotFoundError') {
    console.error(`File not found: ${error.filePath}`);
  }
}
```

#### `PermissionError`

**Description**: Thrown when there are insufficient permissions to access a file.

**Properties**:
- `name`: "PermissionError"
- `message`: Error description
- `filePath`: Path to the restricted file
- `requiredPermission`: The permission that was needed

**Example**:

```javascript
try {
  const content = await readTestFile();
} catch (error) {
  if (error.name === 'PermissionError') {
    console.error(`Permission denied for ${error.filePath}`);
    console.error(`Required permission: ${error.requiredPermission}`);
  }
}
```

### Error Handling Best Practices

1. **Always use try-catch blocks** when calling async functions
2. **Check error types** to provide specific error handling
3. **Log errors appropriately** for debugging
4. **Provide user-friendly error messages** in UI components

```javascript
// Good error handling example
async function safeReadFile() {
  try {
    const content = await readTestFile();
    return { success: true, data: content };
  } catch (error) {
    console.error('File read error:', error);
    return { 
      success: false, 
      error: error.message,
      type: error.name 
    };
  }
}
```

---

## Best Practices

### 1. File Operations

- Always check if files exist before reading
- Use proper error handling for file operations
- Close file handles when done
- Consider file size when reading into memory

### 2. API Usage

- Use async/await for better readability
- Handle errors at appropriate levels
- Validate input parameters
- Document expected behaviors

### 3. Component Usage

- Pass required props explicitly
- Use prop-types or TypeScript for type checking
- Handle loading and error states in UI
- Provide meaningful feedback to users

### 4. Performance

- Cache file contents when appropriate
- Use streaming for large files
- Implement pagination for large datasets
- Consider lazy loading for components

### Example: Complete Implementation

```javascript
import { readTestFile, validateTestContent } from './api';
import TestFileReader from './components/TestFileReader';
import FileDisplay from './components/FileDisplay';

async function completeExample() {
  try {
    // Step 1: Read the file
    const content = await readTestFile();
    
    // Step 2: Validate content
    if (!validateTestContent(content)) {
      throw new Error('Invalid content format');
    }
    
    // Step 3: Process content
    console.log('File content:', content);
    
    // Step 4: Return result
    return {
      success: true,
      content: content,
      validatedAt: new Date().toISOString()
    };
    
  } catch (error) {
    console.error('Error in completeExample:', error);
    return {
      success: false,
      error: error.message,
      failedAt: new Date().toISOString()
    };
  }
}

// Component usage
function App() {
  return (
    <div>
      <h1>Test File Viewer</h1>
      <TestFileReader
        filePath="/workspace/test"
        onLoad={(content) => {
          console.log('Loaded:', content);
        }}
      />
    </div>
  );
}
```

---

## API Versioning

Current API Version: **1.0.0**

### Version History

- **1.0.0** (Current)
  - Initial API release
  - Basic file reading operations
  - Core components

### Future Versions

- **1.1.0** (Planned)
  - Enhanced file operations
  - Batch file processing
  - Advanced error handling

---

## Support and Feedback

For questions, issues, or feature requests:

1. Check this documentation first
2. Review the [examples](./EXAMPLES.md)
3. Open an issue on GitHub
4. Contact the development team

---

**Last Updated**: 2025-10-17  
**API Version**: 1.0.0  
**Stability**: Stable
