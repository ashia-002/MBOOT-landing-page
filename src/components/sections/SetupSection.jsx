export default function SetupSection() {
  return (
  <>
    <section
      className="hero-scroll-reveal py-12 sm:py-16 px-4 sm:px-6 space-y-12">
      <div
        className="max-w-5xl mx-auto">
        <div
          className="bg-[#EAF5F1] rounded-banner p-6 sm:p-10 border border-[#D5E9E3] shadow-soft grid grid-cols-1 md:grid-cols-12 gap-8 xl:gap-12 items-center overflow-hidden">
          <div
            className="md:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 text-xs font-bold text-[#087E70] border border-white">
              <i data-lucide="files" className="w-3.5 h-3.5"></i>
              <span data-i18n="sec7_kicker">Document-first onboarding</span>
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold text-ink leading-tight"
              data-i18n="sec7_title">Start with your business information.</h2>
            <p
              className="text-sm text-muted leading-relaxed"
              data-i18n="sec7_sub">Share a menu, price list or policy. Together, we confirm what information is in scope and how it will be reviewed before your pilot.</p>
            <ol className="relative space-y-4 pl-1 pt-1">
              <li className="flex items-start gap-3">
                <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-[#087E70] shadow-sm">01</span>
                <div>
                  <p className="text-sm font-bold text-ink" data-i18n="sec7_step1_title">Share what you use</p>
                  <p className="mt-0.5 text-xs text-muted" data-i18n="sec7_step1_desc">Menu, price list or policy</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-[#087E70] shadow-sm">02</span>
                <div>
                  <p className="text-sm font-bold text-ink" data-i18n="sec7_step2_title">Review it together</p>
                  <p className="mt-0.5 text-xs text-muted" data-i18n="sec7_step2_desc">Agree on the source of truth</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-[#087E70] shadow-sm">03</span>
                <div>
                  <p className="text-sm font-bold text-ink" data-i18n="sec7_step3_title">Set your pilot scope</p>
                  <p className="mt-0.5 text-xs text-muted" data-i18n="sec7_step3_desc">Know what is ready before launch</p>
                </div>
              </li>
            </ol>
            <button
              onClick={() => { window.openModal('booking') }}
              className="bg-[#073B4C] hover:bg-[#0A5260] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-all inline-flex items-center gap-2 shadow-sm">
              <span
                data-i18n="cta_primary">Book a free setup call</span>
              <i
                data-lucide="arrow-right"
                className="w-4 h-4"></i>
            </button>
          </div>
          <div
            className="md:col-span-7 mboot-conflict-glass rounded-card p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted" data-i18n="sec7_demo_business">North End Café · Menu</p>
                <p className="mt-1 text-base font-extrabold text-ink">Cappuccino</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800 border border-amber-200/70">
                <i data-lucide="triangle-alert" className="w-3.5 h-3.5"></i>
                <span data-i18n="sec7_demo_flag">Price differs</span>
              </span>
            </div>
            <p className="text-xs font-semibold text-muted mb-2.5" data-i18n="sec7_demo_prompt">Choose which example source to use:</p>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <button
                onClick={() => { window.resolveConflict('A') }}
                id="conflict-opt-a"
                aria-pressed="true"
                className="p-3 rounded-xl border-2 border-terracotta bg-terracottaLight/40 text-left transition-all">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#087E70]" data-i18n="sec7_demo_source_a">Approved menu</span>
                  <i data-lucide="badge-check" className="w-4 h-4 text-[#087E70]"></i>
                </span>
                <span className="block font-mono text-lg font-extrabold text-ink mt-1">BDT 320</span>
              </button>
              <button
                onClick={() => { window.resolveConflict('B') }}
                id="conflict-opt-b"
                aria-pressed="false"
                className="p-3 rounded-xl border border-stone-200 hover:border-stone-400 text-left transition-all">
                <span
                  className="block text-[11px] font-bold text-muted" data-i18n="sec7_demo_source_b">Onboarding notes</span>
                <span
                  className="block font-mono text-lg font-extrabold text-ink mt-1">BDT 300</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
  );
}
