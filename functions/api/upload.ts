/**
 * Cloudflare Pages 文件上传 API
 * 通过 Cloudflare Pages Direct Upload API 上传文件到 Pages 项目
 * 
 * 注意：由于 Cloudflare Pages 的限制，每次文件上传都会触发一次新的部署。
 * 这种方式适合低频率的文件上传场景。如果需要高频上传，建议使用 R2 存储。
 */

interface Env {
  CLOUDFLARE_ACCOUNT_ID: string;
  CLOUDFLARE_API_TOKEN: string;
  CLOUDFLARE_PROJECT_NAME: string;
  PAGES_URL?: string; // 可选：自定义 Pages URL，默认使用项目名称
}

interface UploadResponse {
  success: boolean;
  url?: string;
  message?: string;
  error?: string;
  deploymentId?: string;
}

// 辅助函数：将 ArrayBuffer 转换为 Base64
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { request, env } = context;

    // 检查必需的环境变量
    if (!env.CLOUDFLARE_ACCOUNT_ID || !env.CLOUDFLARE_API_TOKEN || !env.CLOUDFLARE_PROJECT_NAME) {
      return new Response(JSON.stringify({
        success: false,
        error: '缺少必要的环境变量配置'
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 解析上传的文件
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return new Response(JSON.stringify({
        success: false,
        error: '未找到上传的文件'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 生成文件名（保留原始文件名或使用时间戳）
    const timestamp = Date.now();
    const originalName = file.name;
    const fileName = `uploads/${timestamp}-${originalName}`;

    // 读取文件内容
    const fileContent = await file.arrayBuffer();
    const fileBase64 = arrayBufferToBase64(fileContent);
    
    // 准备上传到 Cloudflare Pages
    // 使用 Direct Upload API
    const apiBase = `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/pages/projects/${env.CLOUDFLARE_PROJECT_NAME}`;
    
    // 创建部署清单 - 包含要上传的文件
    const manifest = {
      [fileName]: fileBase64
    };

    // 创建新的部署并上传文件
    const deployResponse = await fetch(`${apiBase}/deployments`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.CLOUDFLARE_API_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        files: manifest
      })
    });

    if (!deployResponse.ok) {
      const errorData = await deployResponse.text();
      console.error('Cloudflare API Error:', errorData);
      return new Response(JSON.stringify({
        success: false,
        error: `上传失败: ${deployResponse.status} ${deployResponse.statusText}`,
        details: errorData
      }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const deployResult = await deployResponse.json();

    // 构建文件访问 URL
    const pagesUrl = env.PAGES_URL || `https://${env.CLOUDFLARE_PROJECT_NAME}.pages.dev`;
    const fileUrl = `${pagesUrl}/${fileName}`;

    return new Response(JSON.stringify({
      success: true,
      url: fileUrl,
      message: '文件上传成功',
      fileName: originalName,
      deploymentId: deployResult.result?.id
    } as UploadResponse), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });

  } catch (error) {
    console.error('Upload error:', error);
    return new Response(JSON.stringify({
      success: false,
      error: error instanceof Error ? error.message : '上传过程中发生错误'
    } as UploadResponse), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

// 处理 CORS 预检请求
export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    },
  });
};
