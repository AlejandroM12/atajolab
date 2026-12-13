/**
 * Runs before first paint (inline in <head>) and decides whether scroll animations are on.
 * Off for: reduced motion, data saver and low-power devices (<= 2 cores or <= 2 GB).
 * A watchdog switches it off again if the motion controller never reports in, so content
 * can never stay hidden because a script failed.
 */
const script = `(function(){try{var d=document.documentElement,n=navigator;var r=matchMedia("(prefers-reduced-motion: reduce)").matches;var lite=(n.hardwareConcurrency&&n.hardwareConcurrency<=2)||(n.deviceMemory&&n.deviceMemory<=2)||(n.connection&&n.connection.saveData);if(r||lite){d.dataset.motion="off";if(lite)d.dataset.perf="lite";return}d.dataset.motion="on";setTimeout(function(){if(!window.__motionReady)d.dataset.motion="off"},4000)}catch(e){}})();`;

export function MotionScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
