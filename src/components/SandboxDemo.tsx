/**
 * 沙箱演示：渲染用户投稿的 codeSnippet（独立单文件 HTML）。
 *
 * 安全规则：
 * - 只走 iframe + srcDoc，绝不把投稿 HTML 直接插进本站页面。
 * - sandbox 只给 allow-scripts，不给同源权限：沙箱内的脚本拿不到
 *   本站的 DOM、cookie 与 localStorage，也跳不出沙箱。
 * - iframe 高度撑满父容器，父容器负责定高（例如详情页演示区 h-80）。
 */
export default function SandboxDemo({ code, title }: { code: string; title?: string }) {
  return (
    <iframe
      title={title ?? '效果演示'}
      sandbox="allow-scripts"
      srcDoc={code}
      className="h-full w-full border-0"
    />
  );
}
