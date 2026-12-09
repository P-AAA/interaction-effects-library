import { Component, Suspense, useEffect, useRef, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';

/** 演示区轻量占位：加载前 / 未进入视口时显示，保持高度不跳动 */
function DemoPlaceholder({ failed = false }: { failed?: boolean }) {
  return (
    <div className="flex h-full items-center justify-center">
      <span className="text-xs text-neutral-300">
        {failed ? '演示加载失败，刷新页面再试' : '演示加载中…'}
      </span>
    </div>
  );
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  failed: boolean;
}

/**
 * 兜底：演示 chunk 加载失败（比如网络问题）时只显示失败提示，
 * 不让错误冒泡导致整页卸载。
 */
class DemoErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  componentDidCatch(): void {
    // 失败只影响这一个演示位，不做上报
  }

  render(): ReactNode {
    if (this.state.failed) return <DemoPlaceholder failed />;
    return this.props.children;
  }
}

interface LazyDemoProps {
  /** 演示组件（数据里的 demoComponent，已由 React.lazy 包成按需加载） */
  demo: ComponentType;
  /** eager：详情页大演示，立即加载，不等进入视口 */
  eager?: boolean;
}

/**
 * 演示按需挂载：
 * - 列表卡片：只在滚动到附近（上下各预留 200px）时才加载对应 chunk 并渲染，
 *   没看到的卡片只留轻量占位，首页 / 分类页不再一次挂几十个实时演示；
 * - 加载出来后常驻，不再卸载；chunk 有浏览器缓存，回来不再重新下载。
 */
export default function LazyDemo({ demo: Demo, eager = false }: LazyDemoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className="h-full">
      {visible ? (
        <DemoErrorBoundary>
          <Suspense fallback={<DemoPlaceholder />}>
            <Demo />
          </Suspense>
        </DemoErrorBoundary>
      ) : (
        <DemoPlaceholder />
      )}
    </div>
  );
}
