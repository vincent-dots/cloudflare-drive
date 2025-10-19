# ⚠️ 重要说明

## 关于使用 Cloudflare Pages 存储文件的限制

在使用这个项目之前，请务必了解以下重要信息：

### 🚨 Cloudflare Pages 不是文件存储服务

Cloudflare Pages 是一个**静态网站托管平台**，不是设计用来做动态文件存储的。它有以下限制：

1. **每次上传触发完整部署**
   - 每上传一个文件，都会创建一个新的完整站点部署
   - 部署过程需要时间（通常几秒到几分钟）
   - 这不适合高频率的文件上传场景

2. **部署频率限制**
   - Cloudflare 对部署频率有限制
   - 频繁部署可能会触发速率限制
   - 免费计划有每月部署次数限制

3. **文件大小限制**
   - 单个文件最大 25MB
   - 整个项目最大 25MB（所有文件总和）
   - 这限制了可以上传的文件类型和数量

4. **部署替换问题**
   - 每次部署可能会替换之前的文件
   - 需要小心处理，避免覆盖现有内容
   - 不适合需要保留历史文件的场景

### ✅ 推荐的替代方案

如果你需要**真正的文件存储功能**，强烈建议使用以下服务：

#### 1. **Cloudflare R2 存储**（推荐）

R2 是 Cloudflare 的对象存储服务，专门设计用于文件存储：

**优势：**
- ✅ 专门用于文件存储
- ✅ 无限存储空间
- ✅ 无出站流量费用
- ✅ 高性能、低延迟
- ✅ 完整的 S3 兼容 API
- ✅ 可以直接通过 Pages/Workers 访问
- ✅ 支持大文件（最大 5TB）

**使用方式：**
```javascript
// 在 Pages Functions 中使用 R2
export async function onRequestPost({ request, env }) {
  const formData = await request.formData();
  const file = formData.get('file');
  
  // 上传到 R2
  await env.MY_BUCKET.put(fileName, file.stream());
  
  // 返回 R2 公共 URL
  const url = `https://your-bucket.r2.dev/${fileName}`;
  return Response.json({ success: true, url });
}
```

#### 2. **Cloudflare KV 存储**

KV 适合存储小文件（< 25MB）：

**优势：**
- ✅ 全球边缘节点缓存
- ✅ 极低延迟
- ✅ 简单易用

**限制：**
- ❌ 单个值最大 25MB
- ❌ 写入操作较慢
- ❌ 有存储和操作次数限制

#### 3. **其他第三方服务**

- **AWS S3** - 最成熟的对象存储
- **Backblaze B2** - 成本友好的存储方案
- **Cloudinary** - 专门的图片/视频存储
- **Uploadcare** - 文件上传和CDN服务

### 🎯 本项目适用场景

这个项目**仅适合**以下特定场景：

1. **低频率上传**
   - 每天只有几次文件上传
   - 不是实时、高并发的上传需求

2. **小文件**
   - 文件大小 < 10MB
   - 总文件数量有限

3. **静态内容**
   - 上传后很少修改
   - 不需要频繁更新

4. **测试/演示用途**
   - 用于概念验证
   - 学习 Cloudflare Pages API

### 📚 为什么创建这个项目？

这个项目主要用于：

1. **教育目的** - 演示如何使用 Cloudflare Pages API
2. **特殊需求** - 某些场景确实需要通过 Pages 分发文件
3. **简单场景** - 不需要复杂存储服务的轻量级需求

### 🔄 迁移到 R2 的建议

如果你发现 Pages 不适合你的需求，可以轻松迁移到 R2：

1. **创建 R2 Bucket**
   ```bash
   wrangler r2 bucket create my-files
   ```

2. **绑定到 Pages 项目**
   在 `wrangler.toml` 中添加：
   ```toml
   [[r2_buckets]]
   binding = "MY_FILES"
   bucket_name = "my-files"
   ```

3. **修改上传代码**
   替换 Pages API 调用为 R2 操作

4. **配置公共访问**
   ```bash
   wrangler r2 bucket public-url my-files enable
   ```

### 💡 总结

| 特性 | Cloudflare Pages | Cloudflare R2 | Cloudflare KV |
|------|-----------------|---------------|---------------|
| 设计用途 | 静态网站托管 | 对象存储 | 键值存储 |
| 文件大小 | 最大 25MB | 最大 5TB | 最大 25MB |
| 上传速度 | 慢（需要部署） | 快 | 中等 |
| 适合高频上传 | ❌ 否 | ✅ 是 | ✅ 是 |
| 成本 | 低/免费 | 低（无出站费用） | 低 |
| 全球 CDN | ✅ | ✅ | ✅ |
| 推荐用途 | 静态网站 | 文件存储 | 配置/小数据 |

### ⚡ 快速决策指南

**使用 Cloudflare Pages（本项目）如果：**
- ✅ 每天上传 < 10 次
- ✅ 文件很小（< 5MB）
- ✅ 仅用于测试/学习

**使用 Cloudflare R2 如果：**
- ✅ 需要真正的文件存储
- ✅ 高频上传
- ✅ 大文件支持
- ✅ 生产环境使用

**使用 Cloudflare KV 如果：**
- ✅ 存储配置数据
- ✅ 小文件（< 1MB）
- ✅ 需要全球低延迟读取

### 📖 相关资源

- [Cloudflare Pages 文档](https://developers.cloudflare.com/pages/)
- [Cloudflare R2 文档](https://developers.cloudflare.com/r2/)
- [Cloudflare KV 文档](https://developers.cloudflare.com/kv/)
- [Cloudflare Pages API](https://developers.cloudflare.com/api/operations/pages-deployment-create-deployment)

---

**如果你理解并接受这些限制，欢迎继续使用本项目！** 🚀

如果你需要更强大的文件存储解决方案，请考虑使用 Cloudflare R2。
