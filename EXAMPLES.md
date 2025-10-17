# Usage Examples

This document provides comprehensive examples demonstrating how to use the APIs, functions, and components in this project.

## Table of Contents

- [Getting Started](#getting-started)
- [Basic Examples](#basic-examples)
- [Advanced Examples](#advanced-examples)
- [Integration Examples](#integration-examples)
- [Error Handling Examples](#error-handling-examples)
- [Performance Optimization](#performance-optimization)
- [Real-World Use Cases](#real-world-use-cases)

---

## Getting Started

### Example 1: Reading the Test File

The simplest operation is reading the test file.

**Using Shell Commands:**

```bash
# Read the entire file
cat test

# Output:
# This is atest!
```

**Using Head/Tail:**

```bash
# Read first line
head -n 1 test

# Read with line numbers
cat -n test
# Output:
#      1  This is atest!
```

**Using Less for viewing:**

```bash
# Open in viewer
less test

# Search within the file
grep "test" test
```

---

## Basic Examples

### Example 2: File Content Validation

Verify that the file contains expected content.

**Bash Script:**

```bash
#!/bin/bash

# Read file content
content=$(cat test)

# Expected content
expected="This is atest!"

# Validate
if [ "$content" = "$expected" ]; then
    echo "✓ Content validation passed"
    exit 0
else
    echo "✗ Content validation failed"
    echo "Expected: $expected"
    echo "Got: $content"
    exit 1
fi
```

**JavaScript:**

```javascript
const fs = require('fs').promises;

async function validateTestFile() {
  try {
    // Read the file
    const content = await fs.readFile('test', 'utf8');
    
    // Expected content
    const expected = 'This is atest!\n';
    
    // Validate
    if (content === expected) {
      console.log('✓ Content validation passed');
      return true;
    } else {
      console.log('✗ Content validation failed');
      console.log('Expected:', expected);
      console.log('Got:', content);
      return false;
    }
  } catch (error) {
    console.error('Error reading file:', error);
    return false;
  }
}

// Run validation
validateTestFile();
```

**Python:**

```python
def validate_test_file():
    """Validate the test file content."""
    try:
        # Read the file
        with open('test', 'r') as f:
            content = f.read()
        
        # Expected content
        expected = 'This is atest!\n'
        
        # Validate
        if content == expected:
            print('✓ Content validation passed')
            return True
        else:
            print('✗ Content validation failed')
            print(f'Expected: {expected!r}')
            print(f'Got: {content!r}')
            return False
    except Exception as error:
        print(f'Error reading file: {error}')
        return False

# Run validation
validate_test_file()
```

---

### Example 3: File Statistics

Get detailed information about the test file.

**Bash:**

```bash
#!/bin/bash

echo "File Statistics for 'test'"
echo "=========================="
echo "Size: $(wc -c < test) bytes"
echo "Lines: $(wc -l < test) lines"
echo "Words: $(wc -w < test) words"
echo "Characters: $(wc -m < test) characters"
echo ""
echo "File permissions:"
ls -l test
echo ""
echo "Last modified:"
stat -c '%y' test 2>/dev/null || stat -f '%Sm' test
```

**Node.js:**

```javascript
const fs = require('fs').promises;
const path = require('path');

async function getFileStats() {
  try {
    const filePath = 'test';
    
    // Get file stats
    const stats = await fs.stat(filePath);
    
    // Read content for additional info
    const content = await fs.readFile(filePath, 'utf8');
    
    const info = {
      path: path.resolve(filePath),
      size: stats.size,
      lines: content.split('\n').length,
      words: content.split(/\s+/).filter(Boolean).length,
      characters: content.length,
      created: stats.birthtime,
      modified: stats.mtime,
      accessed: stats.atime,
      isFile: stats.isFile(),
      isDirectory: stats.isDirectory(),
      permissions: stats.mode.toString(8).slice(-3)
    };
    
    console.log('File Statistics:');
    console.log('================');
    Object.entries(info).forEach(([key, value]) => {
      console.log(`${key}: ${value}`);
    });
    
    return info;
  } catch (error) {
    console.error('Error getting file stats:', error);
    throw error;
  }
}

getFileStats();
```

---

## Advanced Examples

### Example 4: File Watcher

Monitor the test file for changes.

**Node.js with fs.watch:**

```javascript
const fs = require('fs');
const path = require('path');

class FileWatcher {
  constructor(filePath) {
    this.filePath = filePath;
    this.watcher = null;
    this.lastContent = null;
  }
  
  async start() {
    try {
      // Read initial content
      this.lastContent = await fs.promises.readFile(this.filePath, 'utf8');
      console.log(`Started watching: ${this.filePath}`);
      console.log(`Initial content: ${this.lastContent}`);
      
      // Watch for changes
      this.watcher = fs.watch(this.filePath, async (eventType, filename) => {
        if (eventType === 'change') {
          await this.handleChange();
        }
      });
    } catch (error) {
      console.error('Error starting watcher:', error);
      throw error;
    }
  }
  
  async handleChange() {
    try {
      const newContent = await fs.promises.readFile(this.filePath, 'utf8');
      
      if (newContent !== this.lastContent) {
        console.log('\n📝 File changed!');
        console.log('Old content:', this.lastContent);
        console.log('New content:', newContent);
        console.log(`Change detected at: ${new Date().toISOString()}`);
        
        this.lastContent = newContent;
      }
    } catch (error) {
      console.error('Error handling change:', error);
    }
  }
  
  stop() {
    if (this.watcher) {
      this.watcher.close();
      console.log('Stopped watching file');
    }
  }
}

// Usage
const watcher = new FileWatcher('test');
watcher.start();

// Stop after 60 seconds (for example)
setTimeout(() => {
  watcher.stop();
  process.exit(0);
}, 60000);
```

---

### Example 5: Batch File Processing

Process multiple files including the test file.

**Python:**

```python
import os
import hashlib
from pathlib import Path
from typing import List, Dict, Any

class FileProcessor:
    """Process and analyze multiple files."""
    
    def __init__(self, file_paths: List[str]):
        self.file_paths = file_paths
        self.results = []
    
    def process_all(self) -> List[Dict[str, Any]]:
        """Process all files and return results."""
        for file_path in self.file_paths:
            result = self.process_file(file_path)
            self.results.append(result)
        return self.results
    
    def process_file(self, file_path: str) -> Dict[str, Any]:
        """Process a single file."""
        try:
            path = Path(file_path)
            
            # Read content
            with open(path, 'r') as f:
                content = f.read()
            
            # Calculate hash
            file_hash = hashlib.sha256(content.encode()).hexdigest()
            
            # Get file stats
            stats = path.stat()
            
            return {
                'path': str(path.absolute()),
                'name': path.name,
                'size': stats.st_size,
                'lines': len(content.splitlines()),
                'hash': file_hash,
                'content_preview': content[:50],
                'success': True,
                'error': None
            }
        except Exception as e:
            return {
                'path': file_path,
                'success': False,
                'error': str(e)
            }
    
    def generate_report(self) -> str:
        """Generate a summary report."""
        report = ["File Processing Report", "=" * 50, ""]
        
        for idx, result in enumerate(self.results, 1):
            report.append(f"File {idx}: {result['path']}")
            if result['success']:
                report.append(f"  Size: {result['size']} bytes")
                report.append(f"  Lines: {result['lines']}")
                report.append(f"  Hash: {result['hash'][:16]}...")
                report.append(f"  Preview: {result['content_preview']!r}")
            else:
                report.append(f"  Error: {result['error']}")
            report.append("")
        
        return "\n".join(report)

# Usage
processor = FileProcessor(['test'])
results = processor.process_all()

# Print report
print(processor.generate_report())

# Access individual results
for result in results:
    if result['success']:
        print(f"✓ Processed: {result['name']}")
    else:
        print(f"✗ Failed: {result['path']} - {result['error']}")
```

---

## Integration Examples

### Example 6: REST API Integration

Create a simple API to serve file contents.

**Express.js:**

```javascript
const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Get file content
app.get('/api/file/:filename', async (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, filename);
    
    // Security check - prevent directory traversal
    if (!filePath.startsWith(__dirname)) {
      return res.status(400).json({ error: 'Invalid file path' });
    }
    
    // Check if file exists
    await fs.access(filePath);
    
    // Read file
    const content = await fs.readFile(filePath, 'utf8');
    const stats = await fs.stat(filePath);
    
    res.json({
      filename,
      content,
      size: stats.size,
      modified: stats.mtime,
      lines: content.split('\n').length
    });
  } catch (error) {
    if (error.code === 'ENOENT') {
      res.status(404).json({ error: 'File not found' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Validate file content
app.post('/api/validate', async (req, res) => {
  try {
    const { filename, expectedContent } = req.body;
    
    if (!filename || !expectedContent) {
      return res.status(400).json({ 
        error: 'filename and expectedContent are required' 
      });
    }
    
    const content = await fs.readFile(filename, 'utf8');
    const isValid = content === expectedContent;
    
    res.json({
      valid: isValid,
      filename,
      message: isValid ? 'Content matches' : 'Content does not match'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Usage examples:
// curl http://localhost:3000/api/file/test
// curl -X POST http://localhost:3000/api/validate \
//   -H "Content-Type: application/json" \
//   -d '{"filename":"test","expectedContent":"This is atest!\n"}'
```

---

### Example 7: React Component

Display file content in a React application.

**React Component:**

```jsx
import React, { useState, useEffect } from 'react';
import './FileViewer.css';

function FileViewer({ filename = 'test' }) {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadFile();
  }, [filename]);

  const loadFile = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/file/${filename}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setContent(data.content);
      setStats({
        size: data.size,
        modified: new Date(data.modified),
        lines: data.lines
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadFile();
  };

  if (loading) {
    return (
      <div className="file-viewer loading">
        <div className="spinner">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="file-viewer error">
        <h3>Error Loading File</h3>
        <p>{error}</p>
        <button onClick={handleRefresh}>Retry</button>
      </div>
    );
  }

  return (
    <div className="file-viewer">
      <div className="file-header">
        <h2>{filename}</h2>
        <button onClick={handleRefresh} className="refresh-btn">
          🔄 Refresh
        </button>
      </div>

      {stats && (
        <div className="file-stats">
          <span>Size: {stats.size} bytes</span>
          <span>Lines: {stats.lines}</span>
          <span>Modified: {stats.modified.toLocaleString()}</span>
        </div>
      )}

      <div className="file-content">
        <pre>
          <code>{content}</code>
        </pre>
      </div>
    </div>
  );
}

export default FileViewer;

// Usage in App.js:
// import FileViewer from './components/FileViewer';
// 
// function App() {
//   return (
//     <div className="App">
//       <h1>File Viewer Demo</h1>
//       <FileViewer filename="test" />
//     </div>
//   );
// }
```

---

## Error Handling Examples

### Example 8: Comprehensive Error Handling

Handle various error scenarios gracefully.

**TypeScript:**

```typescript
import * as fs from 'fs/promises';

enum ErrorType {
  FILE_NOT_FOUND = 'FILE_NOT_FOUND',
  PERMISSION_DENIED = 'PERMISSION_DENIED',
  INVALID_CONTENT = 'INVALID_CONTENT',
  UNKNOWN = 'UNKNOWN'
}

interface FileResult<T> {
  success: boolean;
  data?: T;
  error?: {
    type: ErrorType;
    message: string;
    originalError?: Error;
  };
}

class FileReader {
  async readFile(filePath: string): Promise<FileResult<string>> {
    try {
      const content = await fs.readFile(filePath, 'utf8');
      return {
        success: true,
        data: content
      };
    } catch (error) {
      return this.handleError(error);
    }
  }

  async readFileWithValidation(
    filePath: string,
    validator: (content: string) => boolean
  ): Promise<FileResult<string>> {
    const result = await this.readFile(filePath);
    
    if (!result.success) {
      return result;
    }

    if (!validator(result.data!)) {
      return {
        success: false,
        error: {
          type: ErrorType.INVALID_CONTENT,
          message: 'File content failed validation'
        }
      };
    }

    return result;
  }

  private handleError(error: any): FileResult<string> {
    if (error.code === 'ENOENT') {
      return {
        success: false,
        error: {
          type: ErrorType.FILE_NOT_FOUND,
          message: 'File does not exist',
          originalError: error
        }
      };
    }

    if (error.code === 'EACCES') {
      return {
        success: false,
        error: {
          type: ErrorType.PERMISSION_DENIED,
          message: 'Permission denied',
          originalError: error
        }
      };
    }

    return {
      success: false,
      error: {
        type: ErrorType.UNKNOWN,
        message: error.message || 'Unknown error occurred',
        originalError: error
      }
    };
  }
}

// Usage
async function example() {
  const reader = new FileReader();

  // Example 1: Simple read
  const result1 = await reader.readFile('test');
  if (result1.success) {
    console.log('Content:', result1.data);
  } else {
    console.error('Error:', result1.error?.message);
  }

  // Example 2: Read with validation
  const result2 = await reader.readFileWithValidation(
    'test',
    (content) => content.includes('test')
  );

  if (result2.success) {
    console.log('Valid content:', result2.data);
  } else {
    console.error('Validation failed:', result2.error?.type);
  }

  // Example 3: Handle different error types
  const result3 = await reader.readFile('nonexistent.txt');
  if (!result3.success) {
    switch (result3.error?.type) {
      case ErrorType.FILE_NOT_FOUND:
        console.log('File not found - creating default file');
        break;
      case ErrorType.PERMISSION_DENIED:
        console.log('Permission denied - check file permissions');
        break;
      default:
        console.log('Unknown error occurred');
    }
  }
}

example();
```

---

## Performance Optimization

### Example 9: Caching File Contents

Implement caching to improve performance.

**JavaScript with Cache:**

```javascript
const fs = require('fs').promises;

class CachedFileReader {
  constructor(ttl = 60000) { // TTL in milliseconds
    this.cache = new Map();
    this.ttl = ttl;
  }

  async readFile(filePath) {
    // Check cache first
    const cached = this.cache.get(filePath);
    
    if (cached && Date.now() - cached.timestamp < this.ttl) {
      console.log(`Cache hit for: ${filePath}`);
      return cached.content;
    }

    // Cache miss - read from file
    console.log(`Cache miss for: ${filePath}`);
    const content = await fs.readFile(filePath, 'utf8');
    
    // Update cache
    this.cache.set(filePath, {
      content,
      timestamp: Date.now()
    });

    return content;
  }

  invalidate(filePath) {
    this.cache.delete(filePath);
    console.log(`Cache invalidated for: ${filePath}`);
  }

  clearCache() {
    this.cache.clear();
    console.log('Cache cleared');
  }

  getCacheSize() {
    return this.cache.size;
  }

  getCacheStats() {
    return {
      size: this.cache.size,
      entries: Array.from(this.cache.keys())
    };
  }
}

// Usage
async function demo() {
  const reader = new CachedFileReader(5000); // 5 second TTL

  // First read - cache miss
  console.time('First read');
  await reader.readFile('test');
  console.timeEnd('First read');

  // Second read - cache hit
  console.time('Second read');
  await reader.readFile('test');
  console.timeEnd('Second read');

  // Show cache stats
  console.log('Cache stats:', reader.getCacheStats());

  // Invalidate cache
  reader.invalidate('test');

  // Third read - cache miss after invalidation
  console.time('Third read');
  await reader.readFile('test');
  console.timeEnd('Third read');
}

demo();
```

---

## Real-World Use Cases

### Example 10: Configuration File Manager

Manage configuration using the test file as an example.

**Complete Application:**

```javascript
const fs = require('fs').promises;
const EventEmitter = require('events');

class ConfigManager extends EventEmitter {
  constructor(configPath) {
    super();
    this.configPath = configPath;
    this.config = null;
    this.watcher = null;
  }

  async load() {
    try {
      const content = await fs.readFile(this.configPath, 'utf8');
      this.config = this.parse(content);
      this.emit('loaded', this.config);
      return this.config;
    } catch (error) {
      this.emit('error', error);
      throw error;
    }
  }

  parse(content) {
    // Simple parser - extend for JSON, YAML, etc.
    return {
      raw: content,
      lines: content.split('\n').filter(Boolean),
      metadata: {
        loadedAt: new Date().toISOString(),
        size: content.length
      }
    };
  }

  async watch() {
    const { watch } = require('fs');
    
    this.watcher = watch(this.configPath, async (eventType) => {
      if (eventType === 'change') {
        console.log('Config file changed, reloading...');
        try {
          await this.load();
          this.emit('reloaded', this.config);
        } catch (error) {
          this.emit('error', error);
        }
      }
    });
  }

  stopWatching() {
    if (this.watcher) {
      this.watcher.close();
      this.watcher = null;
    }
  }

  get(key) {
    return this.config?.[key];
  }

  getAll() {
    return this.config;
  }
}

// Usage
async function main() {
  const config = new ConfigManager('test');

  // Set up event listeners
  config.on('loaded', (data) => {
    console.log('✓ Config loaded:', data);
  });

  config.on('reloaded', (data) => {
    console.log('✓ Config reloaded:', data);
  });

  config.on('error', (error) => {
    console.error('✗ Config error:', error.message);
  });

  // Load configuration
  await config.load();

  // Access configuration
  console.log('Raw content:', config.get('raw'));
  console.log('Lines:', config.get('lines'));

  // Watch for changes
  config.watch();

  // Keep process running
  console.log('Watching for config changes... Press Ctrl+C to exit');
}

main().catch(console.error);
```

---

## Summary

These examples demonstrate:

- ✅ Basic file operations
- ✅ Advanced error handling
- ✅ Performance optimization with caching
- ✅ Real-time file watching
- ✅ REST API integration
- ✅ React UI components
- ✅ Batch processing
- ✅ Configuration management

For more information, see:
- [API Documentation](./API.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [README](./README.md)

---

**Last Updated**: 2025-10-17  
**Version**: 1.0.0
