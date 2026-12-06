import { useCallback, useRef, useState } from 'react';

// =====================================================================
// 「レースのカーテンを左下から右上にめくるような」画面切り替えフック
//
// 仕組み：
//   1. 薄いレース柄のパネルがふわっとフェードインして画面を覆う（cover）
//   2. 覆っている間に目的のセクションへ瞬間スクロール（アニメ無し）
//   3. パネルが左下から右上に向かって斜めにめくれ上がり、中身を見せる（reveal）
//
// 1ページ内のアンカー移動だけなので、ルーティングは使わずCSSの
// opacity / clip-path だけで完結させている。prefers-reduced-motion の
// 場合はアニメーションをスキップして即ジャンプする。
// =====================================================================

export function useCurtainNav() {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'cover' | 'reveal'
  const pendingTarget = useRef(null);
  const isAnimating = useRef(false);

  const navigateTo = useCallback((targetId) => {
    const el = document.getElementById(targetId);
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || isAnimating.current) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      return;
    }

    isAnimating.current = true;
    pendingTarget.current = targetId;
    setPhase('cover');
  }, []);

  // CurtainOverlay側から呼ばれる：パネルのtransition完了時のハンドラ
  // coverフェーズ・revealフェーズとも opacity のtransitionだけを見る
  // （無関係なプロパティのtransitionendで誤発火しないようにガードする）
  const handlePanelTransitionEnd = useCallback(
    (e) => {
      if (phase === 'cover' && e.propertyName === 'opacity') {
        const el =
          pendingTarget.current &&
          document.getElementById(pendingTarget.current);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
        setPhase('reveal');
      } else if (phase === 'reveal' && e.propertyName === 'opacity') {
        setPhase('idle');
        isAnimating.current = false;
        pendingTarget.current = null;
      }
    },
    [phase],
  );

  return { phase, navigateTo, handlePanelTransitionEnd };
}
