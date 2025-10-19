# Cloudflare Pages 文件上传 API

这个项目提供了一个简单的接口，可以通过前端直接上传文件到 Cloudflare Pages，并返回文件的下载链接。

## ⚠️ 重要提示

**在使用之前，请先阅读 [重要说明文档](./IMPORTANT_NOTES.md)！**

Cloudflare Pages 不是专门的文件存储服务。如果你需要高频率的文件上传或存储大量文件，强烈建议使用 **Cloudflare R2** 而不是 Pages。

本项目适合：
- 🟢 低频率文件上传（每天 < 10次）
- 🟢 小文件（< 5MB）
- 🟢 测试和学习用途

不适合：
- 🔴 高频率、高并发上传
- 🔴 大文件或大量文件存储
- 🔴 生产环境的关键业务

更多详情请查看：[IMPORTANT_NOTES.md](./IMPORTANT_NOTES.md)

## 功能特点

- ✅ 直接上传文件到 Cloudflare Pages（不使用 KV 或 R2）
- ✅ 自动生成文件访问链接
- ✅ 支持任意文件类型
- ✅ 现代化的拖拽上传界面
- ✅ CORS 支持，可从任何前端调用

## 项目结构

```
.
├── functions/
│   └── api/
│       └── upload.ts          # 文件上传 API 接口
├── public/
│   └── index.html             # 前端上传界面
├── wrangler.toml              # Cloudflare Pages 配置
├── package.json
└── README.md
```

## 环境变量配置

在部署前，需要在 Cloudflare Dashboard 中配置以下环境变量：

### 必需的环境变量：

1. **CLOUDFLARE_ACCOUNT_ID** - 你的 Cloudflare 账户 ID
   - 在 Cloudflare Dashboard 右侧可以找到
   
2. **CLOUDFLARE_API_TOKEN** - Cloudflare API Token
   - 创建方法：Dashboard → My Profile → API Tokens → Create Token
   - 需要以下权限：
     - Account > Cloudflare Pages > Edit

3. **CLOUDFLARE_PROJECT_NAME** - 你的 Pages 项目名称
   - 就是这个项目在 Cloudflare Pages 中的名称

### 可选的环境变量：

4. **PAGES_URL** - 自定义 Pages URL（可选）
   - 默认值：`https://{CLOUDFLARE_PROJECT_NAME}.pages.dev`
   - 如果你有自定义域名，可以设置这个变量

## 配置环境变量的方法

### 方法 1：通过 Cloudflare Dashboard

1. 登录 Cloudflare Dashboard
2. 进入 Pages → 选择你的项目
3. 进入 Settings → Environment variables
4. 添加上述环境变量

### 方法 2：通过 Wrangler CLI

```bash
# 设置环境变量（需要先部署项目）
wrangler pages secret put CLOUDFLARE_ACCOUNT_ID
wrangler pages secret put CLOUDFLARE_API_TOKEN
wrangler pages secret put CLOUDFLARE_PROJECT_NAME
```

## 安装依赖

```bash
npm install
```

## 本地开发

```bash
# 启动本地开发服务器
npm run dev
```

然后访问 `http://localhost:8788`

**注意**：本地开发时，需要设置环境变量。可以创建 `.dev.vars` 文件：

```bash
# .dev.vars
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_API_TOKEN=your_api_token
CLOUDFLARE_PROJECT_NAME=your_project_name
```

## 部署到 Cloudflare Pages

```bash
# 部署到 Cloudflare Pages
npm run deploy
```

## API 使用方法

### 端点

```
POST /api/upload
```

### 请求格式

使用 `multipart/form-data` 格式上传文件：

```javascript
const formData = new FormData();
formData.append('file', file); // file 是 File 对象

const response = await fetch('https://your-project.pages.dev/api/upload', {
  method: 'POST',
  body: formData
});

const result = await response.json();
```

### 响应格式

成功响应：
```json
{
  "success": true,
  "url": "https://your-project.pages.dev/uploads/1234567890-example.pdf",
  "message": "文件上传成功",
  "fileName": "example.pdf",
  "deploymentId": "deployment-id"
}
```

失败响应：
```json
{
  "success": false,
  "error": "错误信息"
}
```

## 前端示例

### JavaScript / Fetch API

```javascript
async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    
    if (data.success) {
      console.log('文件上传成功！');
      console.log('下载链接:', data.url);
      return data.url;
    } else {
      console.error('上传失败:', data.error);
    }
  } catch (error) {
    console.error('上传错误:', error);
  }
}

// 使用示例
const fileInput = document.querySelector('input[type="file"]');
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    uploadFile(file);
  }
});
```

### React 示例

```jsx
import { useState } from 'react';

function FileUpload() {
  const [uploading, setUploading] = useState(false);
  const [fileUrl, setFileUrl] = useState('');

  const handleUpload = async (file) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();
      
      if (data.success) {
        setFileUrl(data.url);
        alert('上传成功！');
      } else {
        alert('上传失败: ' + data.error);
      }
    } catch (error) {
      alert('上传错误: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) handleUpload(file);
        }}
        disabled={uploading}
      />
      {uploading && <p>上传中...</p>}
      {fileUrl && (
        <p>
          文件链接: <a href={fileUrl} target="_blank">{fileUrl}</a>
        </p>
      )}
    </div>
  );
}
```

### Vue 示例

```vue
<template>
  <div>
    <input
      type="file"
      @change="handleFileChange"
      :disabled="uploading"
    />
    <p v-if="uploading">上传中...</p>
    <p v-if="fileUrl">
      文件链接: <a :href="fileUrl" target="_blank">{{ fileUrl }}</a>
    </p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      uploading: false,
      fileUrl: ''
    };
  },
  methods: {
    async handleFileChange(event) {
      const file = event.target.files[0];
      if (!file) return;

      this.uploading = true;
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        });

        const data = await response.json();
        
        if (data.success) {
          this.fileUrl = data.url;
          alert('上传成功！');
        } else {
          alert('上传失败: ' + data.error);
        }
      } catch (error) {
        alert('上传错误: ' + error.message);
      } finally {
        this.uploading = false;
      }
    }
  }
};
</script>
```

## 工作原理

这个项目使用 Cloudflare Pages Functions 和 Cloudflare Pages Direct Upload API 来实现文件上传：

1. 前端将文件发送到 `/api/upload` 端点
2. Cloudflare Pages Function 接收文件
3. 使用 Cloudflare API 创建新的部署，将文件添加到 Pages 项目
4. 返回文件的访问 URL

文件存储在 Cloudflare Pages 中，可以直接通过 URL 访问。

## 注意事项

1. **文件大小限制**：Cloudflare Pages 有文件大小限制，单个文件最大 25MB
2. **部署频率**：每次上传都会创建一个新的部署，请注意 Cloudflare 的使用限制
3. **API Token 安全**：请妥善保管 API Token，不要在前端代码中暴露
4. **文件命名**：上传的文件会自动添加时间戳前缀，避免文件名冲突
5. **CORS**：API 已配置 CORS，支持跨域调用

## 获取 Cloudflare Account ID

1. 登录 Cloudflare Dashboard
2. 在右侧边栏可以看到 Account ID
3. 或者访问任意域名的 Overview 页面，URL 中包含 Account ID

## 创建 API Token

1. 登录 Cloudflare Dashboard
2. 点击右上角头像 → My Profile
3. 进入 API Tokens 选项卡
4. 点击 "Create Token"
5. 选择 "Create Custom Token"
6. 设置权限：
   - Account > Cloudflare Pages > Edit
7. 可以设置 IP 限制等安全选项
8. 创建后复制 Token（只显示一次）

## 故障排除

### 上传失败

1. 检查环境变量是否正确配置
2. 确认 API Token 有足够的权限
3. 查看 Cloudflare Dashboard 的日志
4. 检查文件大小是否超过限制

### 文件无法访问

1. 确认部署是否成功
2. 检查 PAGES_URL 环境变量是否正确
3. 等待几分钟让部署生效

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！
