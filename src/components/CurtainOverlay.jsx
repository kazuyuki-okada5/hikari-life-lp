// 画面を覆うレース柄パネル。
//
// cover（閉じる）：ぼんやり→鮮明に opacity 0→1 で現れる（ソフトフォーカス）。
// reveal（開く）：鮮明→ぼんやりに opacity 1→0 で溶けるように消える（ソフトディゾルブ）。
const START_POLYGON = '0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 100%';
const DROP_SHADOW = 'drop-shadow(-14px 18px 28px rgba(91,131,72,0.16))';
const BLUR_PX = 10;

function styleForPhase(phase) {
  switch (phase) {
    case 'cover':
      return {
        opacity: 1,
        clipPath: `polygon(${START_POLYGON})`,
        filter: `${DROP_SHADOW} blur(0px)`,
        transition: 'opacity 500ms ease-out, filter 500ms ease-out',
      };
    case 'reveal':
      return {
        opacity: 0,
        clipPath: `polygon(${START_POLYGON})`,
        filter: `${DROP_SHADOW} blur(${BLUR_PX}px)`,
        transition: 'opacity 1300ms ease-in, filter 1300ms ease-in',
      };
    case 'idle':
    default:
      return {
        opacity: 0,
        clipPath: `polygon(${START_POLYGON})`,
        filter: `${DROP_SHADOW} blur(${BLUR_PX}px)`,
        transition: 'none',
      };
  }
}

export default function CurtainOverlay({ phase, onTransitionEnd }) {
  return (
    <div
      aria-hidden="true"
      onTransitionEnd={onTransitionEnd}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        pointerEvents: 'none',
        willChange: 'clip-path, opacity, filter',
        ...styleForPhase(phase),
      }}
    >
      {/* 柔らかいクリーム地 + レース風のドット柄 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 18% 18%, rgba(143,191,107,0.16) 0 2.5px, transparent 3px) 0 0/42px 42px, ' +
            'radial-gradient(circle at 18% 18%, rgba(143,191,107,0.16) 0 2.5px, transparent 3px) 21px 21px/42px 42px, ' +
            'linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(250,252,246,0.95) 55%, rgba(234,243,220,0.92) 100%)',
        }}
      />
    </div>
  );
}
