# 快速开始指南

这个指南将帮助你快速部署并使用文件上传 API。

## 📋 前提条件

1. 一个 Cloudflare 账户
2. 已安装 Node.js (v16+)
3. 已安装 npm 或 yarn

## 🚀 部署步骤

### 第一步：安装依赖

```bash
npm install
```

### 第二步：获取 Cloudflare 凭证

#### 2.1 获取 Account ID

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 在右侧边栏查看 **Account ID**
3. 复制并保存

#### 2.2 创建 API Token

1. 点击右上角头像 → **My Profile**
2. 选择 **API Tokens** 选项卡
3. 点击 **Create Token**
4. 选择 **Create Custom Token**
5. 配置权限：
   - **Account** → **Cloudflare Pages** → **Edit**
6. 点击 **Continue to summary**
7. 点击 **Create Token**
8. **重要**：复制 Token（只显示一次！）

### 第三步：本地开发（可选）

#### 3.1 创建本地环境变量文件

```bash
cp .dev.vars.example .dev.vars
```

#### 3.2 编辑 `.dev.vars` 文件

```bash
CLOUDFLARE_ACCOUNT_ID=你的账户ID
CLOUDFLARE_API_TOKEN=你的API_Token
CLOUDFLARE_PROJECT_NAME=file-upload-pages
```

#### 3.3 启动本地开发服务器

```bash
npm run dev
```

访问：http://localhost:8788

### 第四步：部署到 Cloudflare Pages

#### 4.1 首次部署

```bash
npm run deploy
```

如果是第一次部署，会提示你创建项目。按照提示操作即可。

#### 4.2 配置环境变量

部署后，需要在 Cloudflare Dashboard 中配置环境变量：

1. 进入 [Cloudflare Dashboard](https://dash.cloudflare.com)
2. 选择 **Pages** → 你的项目
3. 进入 **Settings** → **Environment variables**
4. 添加以下变量：

| 变量名 | 值 | 说明 |
|--------|-----|------|
| `CLOUDFLARE_ACCOUNT_ID` | 你的账户 ID | 必需 |
| `CLOUDFLARE_API_TOKEN` | 你的 API Token | 必需 |
| `CLOUDFLARE_PROJECT_NAME` | 你的项目名称 | 必需，就是 Pages 项目的名称 |
| `CLOUDFLARE_PAGES_URL` | https://your-project.pages.dev | 可选，默认使用项目名称 |

5. 点击 **Save**

#### 4.3 重新部署

配置环境变量后，需要重新部署：

```bash
npm run deploy
```

或者在 Dashboard 中点击 **Retry deployment**。

## ✅ 验证部署

### 1. 访问前端界面

打开浏览器，访问：
```
https://your-project.pages.dev
```

你应该看到一个上传界面。

### 2. 测试文件上传

1. 点击或拖拽文件到上传区域
2. 选择一个文件
3. 点击"开始上传"按钮
4. 等待上传完成
5. 你会看到文件的下载链接

### 3. 测试 API 调用

```bash
curl -X POST \
  https://your-project.pages.dev/api/upload \
  -F "file=@/path/to/your/file.pdf"
```

## 🎯 使用 API

### 基本用法

```javascript
const formData = new FormData();
formData.append('file', file); // file 是 File 对象

const response = await fetch('https://your-project.pages.dev/api/upload', {
  method: 'POST',
  body: formData
});

const result = await response.json();
console.log('文件链接:', result.url);
```

## 📝 常见问题

### Q: 上传失败，提示"缺少必要的环境变量配置"

**A**: 确保在 Cloudflare Dashboard 中正确配置了所有环境变量，并重新部署了项目。

### Q: 文件上传后无法访问

**A**: 等待几分钟让 Cloudflare 部署生效。每次上传都会创建一个新的部署。

### Q: 本地开发时无法上传

**A**: 确保创建了 `.dev.vars` 文件并填入了正确的凭证。

### Q: API Token 权限不足

**A**: 确保 API Token 有 **Cloudflare Pages Edit** 权限。

### Q: 文件大小限制是多少？

**A**: Cloudflare Pages 单个文件最大 25MB。

## 📚 更多文档

- [完整文档](./README.md)
- [API 使用示例](./examples/api-usage.md)
- [外部调用示例](./examples/upload-example.html)

## 🆘 获取帮助

如果遇到问题：

1. 检查 Cloudflare Dashboard 的日志
2. 查看浏览器控制台的错误信息
3. 确认环境变量配置正确
4. 查看 [Cloudflare Pages 文档](https://developers.cloudflare.com/pages/)

## 🎉 部署成功！

现在你可以：

1. 使用前端界面上传文件
2. 在你的网站中集成上传 API
3. 通过 API 编程上传文件

祝你使用愉快！ 🚀
