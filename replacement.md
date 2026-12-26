export default function HeroSection() {
  return (
  <>
    <section
      id="hero-section"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-hidden bg-[#121210] text-white">
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          id="hero-bg-photo"
          src="/figure/1b65ac4244e6e5a53e0c8cca0ddeea12.jpg"
          onError={(event) => { event.currentTarget.src='https://placehold.co/1600x900/142B3D/EAF3FA?text=MBOOT' }}
          alt="Business owner managing orders and approvals"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90 transition-transform duration-300 ease-out" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-transparent"></div>
        <div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-[#121210]/35 to-[#121210]/90"></div>
        <div
          className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#121210]/90 via-[#121210]/65 to-transparent"></div>
      </div>
      <div
        id="hero-copy-block"
        className="hero-scroll-reveal max-w-5xl mx-auto text-center relative z-10 pt-10 sm:pt-20">
        <div
          className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/90 absolute -top-6 left-10 chip-float-1">
          <span
            className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <span>Business Context</span>
        </div>
        <div
          className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/90 absolute -top-4 right-12 chip-float-2">
          <span
            className="w-2.5 h-2.5 rounded-full bg-terracotta"></span>
          <span>Human Review</span>
        </div>
        <div
          className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/90 absolute top-28 left-2 chip-float-3">
          <span
            className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
          <span>Business Records</span>
        </div>
        <div
          className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white/90 absolute top-32 right-4 chip-float-4">
          <span
            className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
          <span>Human Review</span>
        </div>
        <div
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5 text-xs font-semibold text-stone-200 mb-6">
          <span
            className="hero-pulse-dot"
            aria-hidden="true"></span>
          <span
            data-i18n="hero_pill">Now onboarding our first 10 founding businesses</span>
        </div>
        <h1
          className="text-4xl sm:text-6xl md:text-[64px] font-extrabold tracking-tight text-white leading-[1.08] max-w-3xl mx-auto drop-shadow-xs">
          <span
            data-i18n="hero_title_1">Your business,</span>
          <span
            className="hero-accent-word"
            data-i18n="hero_title_2">booted.</span>
        </h1>
        <p
          className="mt-5 text-base sm:text-lg md:text-xl text-stone-300 max-w-2xl mx-auto leading-relaxed font-normal"
          data-i18n="hero_sub">An AI team that answers customers, takes orders and keeps your books. Nothing moves your money without your signature.</p>
        <div
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={() => { window.openModal('booking') }}
            className="w-full sm:w-auto bg-terracotta hover:bg-orange-600 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full transition-all shadow-soft active:scale-95 flex items-center justify-center gap-2">
            <span
              data-i18n="cta_primary">Book a free setup call</span>
            <i
              data-lucide="arrow-right"
              className="w-4 h-4"></i>
          </button>
          <button
            onClick={() => { window.openModal('demo') }}
            className="w-full sm:w-auto bg-white/12 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-all flex items-center justify-center gap-2">
            <i
              data-lucide="play-circle"
              className="w-4 h-4 text-terracotta"></i>
            <span
              data-i18n="cta_secondary">Watch the 2-minute demo</span>
          </button>
        </div>
        <div
          id="verticals-anchor"
          className="mt-10 inline-flex flex-wrap items-center justify-center gap-1.5 bg-white/10 backdrop-blur-md p-1.5 rounded-full border border-white/15 scroll-mt-24">
          <button
            onClick={() => { window.selectVertical('cafe') }}
            id="hero-tab-cafe"
            className="hero-v-tab px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-ink shadow-xs transition-all">
            <span
              data-i18n="v_cafe">Cafés</span>
          </button>
          <button
            onClick={() => { window.selectVertical('restaurant') }}
            id="hero-tab-restaurant"
            className="hero-v-tab px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-stone-300 hover:text-white transition-all">
            <span
              data-i18n="v_restaurant">Restaurants</span>
          </button>
          <button
            onClick={() => { window.selectVertical('travel') }}
            id="hero-tab-travel"
            className="hero-v-tab px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-stone-300 hover:text-white transition-all">
            <span
              data-i18n="v_travel">Travel</span>
          </button>
          <button
            onClick={() => { window.selectVertical('retail') }}
            id="hero-tab-retail"
            className="hero-v-tab px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-stone-300 hover:text-white transition-all">
            <span
              data-i18n="v_retail">Retail</span>
          </button>
        </div>
      </div>
      <div
        className="hero-scroll-reveal mboot-glass-showcase max-w-5xl mx-auto mt-8 rounded-banner p-4 sm:p-7 md:p-9 relative z-10">
        <div
          className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-stone-300/60">
          <div
            className="flex items-center gap-2">
            <span
              className="px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[11px] font-bold tracking-wider uppercase">Illustrative preview</span>
            <span
              id="hero-scenario-badge"
              className="text-xs sm:text-sm font-semibold text-ink">Dhaka Café Counter · Illustrative Approval Example</span>
          </div>
          <button
            onClick={() => { window.resetHeroApproval() }}
            className="text-xs font-semibold text-terracotta hover:underline flex items-center gap-1">
            <i
              data-lucide="rotate-ccw"
              className="w-3.5 h-3.5"></i>
            <span
              data-i18n="hero_replay">Replay example</span>
          </button>
        </div>
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div
            className="lg:col-span-5 mboot-glass-panel mboot-glass-panel-left rounded-card p-5 text-left">
            <div
              className="flex items-center justify-between mb-3.5">
              <div
                className="flex items-center gap-2.5">
                <div
                  className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                  <i
                    data-lucide="message-circle"
                    className="w-4 h-4"></i>
                </div>
                <div>
                  <p
                    className="text-xs font-bold text-ink"
                    id="hero-cust-name">Example customer enquiry</p>
                  <p
                    className="text-[11px] text-muted"
                    id="hero-cust-time">Illustrative preview</p>
                </div>
              </div>
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">MBOOT Workspace</span>
            </div>
            <div
              className="bg-sand/70 rounded-2xl rounded-tl-sm p-3.5 text-sm text-ink leading-relaxed mb-3">
              <p
                id="hero-cust-msg">“Can you confirm the menu item and current price?”</p>
            </div>
            <div
              className="bg-terracottaLight/60 border border-terracotta/20 rounded-2xl rounded-tr-sm p-3.5 text-xs sm:text-sm text-ink leading-relaxed">
              <p
                id="hero-bot-reply">Illustrative response: the assistant checks available business information and prepares a proposal for staff review.</p>
              <div
                className="mt-2.5 pt-2 border-t border-terracotta/15 flex items-center justify-between text-[11px] font-semibold text-terracotta">
                <span
                  className="flex items-center gap-1">
                  <i
                    data-lucide="file-text"
                    className="w-3.5 h-3.5"></i>
                  <span
                    id="hero-source-doc">Example source: approved business information</span>
                </span>
                <span>Cited</span>
              </div>
            </div>
          </div>
          <div
            className="lg:col-span-2 flex flex-col items-center justify-center py-2">
            <div
              className="flex flex-wrap lg:flex-col items-center justify-center gap-1.5 mb-2.5">
              <span
                className="chip-float-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-stone-200/90 text-[10px] font-bold text-ink shadow-2xs">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Desk Inbox
              </span>
              <span
                className="chip-float-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-stone-200/90 text-[10px] font-bold text-ink shadow-2xs">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                Business Context
              </span>
            </div>
            <div
              id="hero-agent-seal"
              className="seal-ring w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white border-4 border-terracotta flex flex-col items-center justify-center shadow-float relative">
              <span
                id="hero-seal-dot"
                className="w-4 h-4 rounded-full bg-terracotta agent-pupil"></span>
              <i
                id="hero-seal-check"
                data-lucide="check"
                className="w-7 h-7 text-white hidden"></i>
            </div>
            <div
              className="flex flex-wrap lg:flex-col items-center justify-center gap-1.5 mt-2.5">
              <span
                className="chip-float-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-stone-200/90 text-[10px] font-bold text-ink shadow-2xs">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                ERPNext Records
              </span>
              <span
                className="chip-float-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-stone-200/90 text-[10px] font-bold text-ink shadow-2xs">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                Approval Policy
              </span>
            </div>
            <p
              id="hero-ring-status"
              className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-terracotta text-center">Example · Awaiting review</p>
          </div>
          <div
            className="lg:col-span-5 mboot-glass-panel mboot-glass-panel-approval rounded-card p-5 text-left relative">
            <div
              className="flex items-center justify-between mb-3">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta">
                <i
                  data-lucide="shield-check"
                  className="w-4 h-4"></i>
                <span
                  data-i18n="card_approval_label">Owner Approval</span>
              </span>
              <span
                id="hero-approval-badge"
                className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">Illustrative review</span>
            </div>
            <h3
              id="hero-approval-title"
              className="text-base font-bold text-ink">Review proposed business change</h3>
            <p
              id="hero-approval-desc"
              className="text-xs text-muted mt-1">An authorized person reviews proposed changes before they are written to connected business records.</p>
            <div
              className="mt-3.5 bg-cream rounded-xl p-3 border border-stone-200/80 space-y-1.5 text-xs">
              <div
                className="flex justify-between">
                <span
                  className="text-muted"
                  id="hero-diff-label-1">Before:</span>
                <span
                  className="font-mono font-semibold text-ink line-through"
                  id="hero-diff-old">Example value</span>
              </div>
              <div
                className="flex justify-between">
                <span
                  className="text-muted"
                  id="hero-diff-label-2">Proposed:</span>
                <span
                  className="font-mono font-bold text-ink"
                  id="hero-diff-new">Example proposal</span>
              </div>
              <div
                className="flex justify-between">
                <span
                  className="text-muted">Record:</span>
                <span
                  className="font-mono font-medium text-ink"
                  id="hero-diff-record">Illustrative example · Not a live record</span>
              </div>
            </div>
            <div
              className="mt-4">
              <button
                id="hero-sign-btn"
                onClick={() => { window.signHeroApproval() }}
                className="w-full bg-charcoal hover:bg-stone-800 text-white font-semibold text-sm py-3 px-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-xs active:scale-95">
                <i
                  data-lucide="pen-tool"
                  className="w-4 h-4 text-terracotta"></i>
                <span
                  data-i18n="btn_tap_sign">Review example approval</span>
              </button>
              <div
                id="hero-receipt-box"
                className="hidden bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900">
                <div
                  className="flex items-center justify-between font-bold text-emerald-800">
                  <span
                    className="flex items-center gap-1.5">
                    <i
                      data-lucide="badge-check"
                      className="w-4 h-4 text-emerald-600"></i>
                    <span
                      data-i18n="receipt_signed">Example approval completed</span>
                  </span>
                  <span
                    id="hero-receipt-time"
                    className="font-mono text-[11px]">16:43:08</span>
                </div>
                <p
                  className="mt-1 text-emerald-700"
                  id="hero-receipt-note">Illustrative interaction only — no live transaction was created.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
  );
}
