# API 使用示例

## 基本信息

- **端点**: `POST /api/upload`
- **Content-Type**: `multipart/form-data`
- **认证**: 不需要（已在服务端配置）

## 快速开始

### 1. 原生 JavaScript

```javascript
async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('https://your-project.pages.dev/api/upload', {
    method: 'POST',
    body: formData
  });

  const data = await response.json();
  return data;
}

// 使用方式
const fileInput = document.querySelector('input[type="file"]');
fileInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  const result = await uploadFile(file);
  
  if (result.success) {
    console.log('文件链接:', result.url);
  }
});
```

### 2. Axios

```javascript
import axios from 'axios';

async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await axios.post(
      'https://your-project.pages.dev/api/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error('上传失败:', error);
    throw error;
  }
}
```

### 3. jQuery

```javascript
function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  $.ajax({
    url: 'https://your-project.pages.dev/api/upload',
    type: 'POST',
    data: formData,
    processData: false,
    contentType: false,
    success: function(data) {
      if (data.success) {
        console.log('文件链接:', data.url);
      }
    },
    error: function(xhr, status, error) {
      console.error('上传失败:', error);
    }
  });
}
```

### 4. Node.js (使用 node-fetch)

```javascript
import fetch from 'node-fetch';
import FormData from 'form-data';
import fs from 'fs';

async function uploadFile(filePath) {
  const formData = new FormData();
  formData.append('file', fs.createReadStream(filePath));

  const response = await fetch('https://your-project.pages.dev/api/upload', {
    method: 'POST',
    body: formData
  });

  const data = await response.json();
  return data;
}

// 使用
uploadFile('./example.pdf').then(result => {
  if (result.success) {
    console.log('文件链接:', result.url);
  }
});
```

### 5. Python (使用 requests)

```python
import requests

def upload_file(file_path):
    url = 'https://your-project.pages.dev/api/upload'
    
    with open(file_path, 'rb') as f:
        files = {'file': f}
        response = requests.post(url, files=files)
    
    return response.json()

# 使用
result = upload_file('example.pdf')
if result['success']:
    print(f"文件链接: {result['url']}")
```

### 6. cURL

```bash
curl -X POST \
  https://your-project.pages.dev/api/upload \
  -F "file=@/path/to/your/file.pdf" \
  -H "Content-Type: multipart/form-data"
```

## 响应格式

### 成功响应

```json
{
  "success": true,
  "url": "https://your-project.pages.dev/uploads/1234567890-example.pdf",
  "message": "文件上传成功",
  "fileName": "example.pdf",
  "deploymentId": "abc123def456"
}
```

### 失败响应

```json
{
  "success": false,
  "error": "错误信息描述"
}
```

## 错误处理

```javascript
async function uploadFileWithErrorHandling(file) {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('https://your-project.pages.dev/api/upload', {
      method: 'POST',
      body: formData
    });

    // 检查 HTTP 状态
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // 检查业务逻辑错误
    if (!data.success) {
      throw new Error(data.error || '上传失败');
    }

    return data;

  } catch (error) {
    console.error('上传出错:', error);
    
    // 根据不同错误类型进行处理
    if (error.name === 'TypeError') {
      alert('网络错误，请检查网络连接');
    } else {
      alert('上传失败: ' + error.message);
    }
    
    throw error;
  }
}
```

## 进度跟踪

使用 XMLHttpRequest 实现上传进度：

```javascript
function uploadFileWithProgress(file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('file', file);

    // 上传进度
    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        const percentComplete = (e.loaded / e.total) * 100;
        onProgress(percentComplete);
      }
    });

    // 完成
    xhr.addEventListener('load', () => {
      if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        resolve(data);
      } else {
        reject(new Error(`上传失败: ${xhr.status}`));
      }
    });

    // 错误
    xhr.addEventListener('error', () => {
      reject(new Error('网络错误'));
    });

    xhr.open('POST', 'https://your-project.pages.dev/api/upload');
    xhr.send(formData);
  });
}

// 使用
uploadFileWithProgress(file, (progress) => {
  console.log(`上传进度: ${progress.toFixed(2)}%`);
}).then(result => {
  console.log('上传完成:', result);
});
```

## 批量上传

```javascript
async function uploadMultipleFiles(files) {
  const results = [];
  
  for (const file of files) {
    try {
      const result = await uploadFile(file);
      results.push({ file: file.name, result });
    } catch (error) {
      results.push({ file: file.name, error: error.message });
    }
  }
  
  return results;
}

// 并行上传
async function uploadMultipleFilesParallel(files) {
  const promises = files.map(file => uploadFile(file));
  return await Promise.allSettled(promises);
}
```

## 常见问题

### 1. CORS 错误

如果遇到 CORS 错误，确保：
- API 已正确配置 CORS 头（已在代码中配置）
- 使用正确的 URL（不要用 localhost 的 URL）

### 2. 文件大小限制

- Cloudflare Pages 单个文件限制：25MB
- 如需上传大文件，考虑分片上传

### 3. 上传超时

对于大文件，可以设置更长的超时时间：

```javascript
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 60000); // 60秒

try {
  const response = await fetch(url, {
    method: 'POST',
    body: formData,
    signal: controller.signal
  });
  clearTimeout(timeoutId);
} catch (error) {
  if (error.name === 'AbortError') {
    console.error('上传超时');
  }
}
```

## 安全建议

1. **文件类型验证**：在前端和后端都验证文件类型
2. **文件大小验证**：限制文件大小
3. **速率限制**：考虑添加速率限制
4. **文件名清理**：后端已自动处理文件名

```javascript
// 前端验证示例
function validateFile(file) {
  // 检查文件大小 (25MB)
  const maxSize = 25 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error('文件大小不能超过 25MB');
  }

  // 检查文件类型（可选）
  const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('不支持的文件类型');
  }

  return true;
}
```
