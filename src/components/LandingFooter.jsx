export default function LandingFooter() {
  return (
  <>
    <footer
      className="border-t border-stone-200/80 py-10 px-4 sm:px-6 text-xs sm:text-sm text-muted">
      <div
        className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div
          className="flex items-center gap-2">
          <span
            className="font-extrabold text-ink text-base">
            MB
            <span
              className="text-terracotta">●</span>
            OT
          </span>
          <span>— Your business, booted.</span>
        </div>
        <div
          className="flex flex-wrap items-center justify-center gap-5">
          <button
            onClick={() => { window.switchView('overview') }}
            className="hover:text-ink">Overview</button>
          <button
            onClick={() => { window.switchView('features') }}
            className="hover:text-ink">Platform Explore MBOOT</button>
          <button
            onClick={() => { window.navigateToSection('security') }}
            className="hover:text-ink">Control & Trust</button>
          <button
            onClick={() => { window.openModal('booking') }}
            className="font-semibold text-terracotta hover:underline">Book setup call</button>
        </div>
      </div>
    </footer>
  </>
  );
}
