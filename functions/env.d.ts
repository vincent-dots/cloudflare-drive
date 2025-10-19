/**
 * 环境变量类型定义
 */
interface Env {
  // Cloudflare 账户 ID
  CLOUDFLARE_ACCOUNT_ID: string;
  
  // Cloudflare API Token（需要 Pages 编辑权限）
  CLOUDFLARE_API_TOKEN: string;
  
  // Cloudflare Pages 项目名称
  CLOUDFLARE_PROJECT_NAME: string;
  
  // 可选：自定义 Pages URL
  PAGES_URL?: string;
}

/**
 * Pages Function 类型定义
 */
type PagesFunction<Env = unknown> = (context: {
  request: Request;
  env: Env;
  params: Record<string, string>;
  data: Record<string, unknown>;
  next: () => Promise<Response>;
  waitUntil: (promise: Promise<unknown>) => void;
}) => Response | Promise<Response>;
