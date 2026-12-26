export default function JourneySection() {
  return (
  <>
    <section
      id="how-it-works"
      className="hero-scroll-reveal py-16 sm:py-24 px-4 sm:px-6 bg-white/60 border-y border-stone-200/70 scroll-mt-20">
      <div
        className="max-w-5xl mx-auto">
        <div
          className="text-center max-w-2xl mx-auto">
          <h2
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink"
            data-i18n="sec5_title">From business context to reviewed action</h2>
          <p
            className="mt-3 text-base sm:text-lg text-muted"
            data-i18n="sec5_sub">A simple view of how staff use business information, AI assistance and human review. This is a workflow illustration, not an automated customer journey.</p>
          <div
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-2 bg-sand p-1.5 rounded-full border border-stone-200">
            <button
              onClick={() => { window.selectJourneyVertical('cafe') }}
              id="j-tab-cafe"
              className="j-v-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-charcoal text-white transition-all flex items-center gap-1.5">
              <span
                data-i18n="v_cafe_single">Café</span>
              <span
                className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/20 text-white font-medium">Illustration</span>
            </button>
            <button
              onClick={() => { window.selectJourneyVertical('restaurant') }}
              id="j-tab-restaurant"
              className="j-v-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-muted hover:text-ink transition-all flex items-center gap-1.5">
              <span
                data-i18n="v_restaurant_single">Restaurant</span>
              <span
                className="text-[10px] px-1.5 py-0.2 rounded-full bg-stone-300/70 text-ink font-medium">Illustration</span>
            </button>
            <button
              onClick={() => { window.selectJourneyVertical('travel') }}
              id="j-tab-travel"
              className="j-v-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-muted hover:text-ink transition-all flex items-center gap-1.5">
              <span
                data-i18n="v_travel">Travel</span>
              <span
                className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 font-semibold">Illustration</span>
            </button>
          </div>
        </div>
        <div
          id="journey-steps-container"
          className="journey-flow mt-12"
          aria-live="polite">

        </div>
      </div>
    </section>
  </>
  );
}
