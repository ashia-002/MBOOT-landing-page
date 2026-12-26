export default function HeroSection() {
  return (
  <>
    <section
      id="hero-section"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-8 xl:px-12 overflow-hidden bg-[#082b3a] text-white">
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          id="hero-bg-photo"
          src="/figure/03761bc4132e9de0eda6d16754a72039.jpg"
          alt="Business owner managing orders and approvals"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-transform duration-300 ease-out" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-[#082b3a]/10 to-[#082b3a]/78"></div>
        <div
          className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#082b3a]/75 via-[#082b3a]/20 to-transparent"></div>
      </div>
      <div className="relative z-10 w-full max-w-[1460px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-24 items-center min-h-[78vh] pt-8 sm:pt-12">
      <div
        id="hero-copy-block"
        className="lg:col-span-5 w-full max-w-[520px] text-left relative z-10 py-8 sm:py-12 lg:py-0">
        <div
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3.5 py-1.5 text-xs font-semibold text-stone-200 mb-6">
          <span
            className="hero-pulse-dot"
            aria-hidden="true"></span>
          <span
            data-i18n="hero_pill">Now onboarding our first 10 founding businesses</span>
        </div>
        <h1
          className="text-4xl sm:text-6xl xl:text-[72px] font-extrabold tracking-tight text-white leading-[1.02] max-w-[560px] ml-0 mr-auto drop-shadow-xs">
          <span
            data-i18n="hero_title_1">Your business,</span>
          <span
            className="hero-accent-word"
            data-i18n="hero_title_2">booted.</span>
        </h1>
        <p
          className="mt-6 text-base sm:text-lg xl:text-xl text-white/90 max-w-[500px] ml-0 mr-auto leading-[1.65] font-normal"
          data-i18n="hero_sub">An AI team that answers customers, takes orders and keeps your books. Nothing moves your money without your signature.</p>
        <div
          className="mt-9 flex flex-col sm:flex-row items-start sm:items-center justify-start gap-3.5">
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
      </div>
      <div className="lg:col-span-7 relative w-full max-w-[700px] mx-auto pt-8 pb-2 lg:pt-6">
        <div className="hidden md:flex absolute -top-5 left-6 z-20 items-center gap-2 px-3 py-1 rounded-full bg-white/12 backdrop-blur-xl border border-white/20 text-[11px] font-medium text-white shadow-lg chip-float-1">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          <span>Business Context</span>
        </div>
        <div className="hidden md:flex absolute -top-5 right-6 z-20 items-center gap-2 px-3 py-1 rounded-full bg-white/12 backdrop-blur-xl border border-white/20 text-[11px] font-medium text-white shadow-lg chip-float-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
          <span>Human Review</span>
        </div>
        <div className="hidden xl:flex absolute top-[42%] -left-5 -translate-y-1/2 z-20 items-center gap-2 px-3 py-1 rounded-full bg-white/12 backdrop-blur-xl border border-white/20 text-[11px] font-medium text-white shadow-lg chip-float-3">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
          <span>Business Records</span>
        </div>
        <div className="hidden xl:flex absolute top-[42%] -right-5 -translate-y-1/2 z-20 items-center gap-2 px-3 py-1 rounded-full bg-white/12 backdrop-blur-xl border border-white/20 text-[11px] font-medium text-white shadow-lg chip-float-4">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
          <span>Human Review</span>
        </div>
      <div
        className="mboot-glass-showcase w-full max-w-[620px] mx-auto mt-0 rounded-banner p-3 sm:p-4 xl:p-5 relative z-10 shadow-lg">
        <span id="hero-scenario-badge" className="sr-only">Dhaka Café Counter</span>
        <span id="hero-cust-time" className="sr-only">Preview</span>
        <div
          className="flex items-center justify-end pb-2.5 mb-3 border-b border-white/15">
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
          className="grid grid-cols-1 lg:grid-cols-12 gap-2 xl:gap-2.5 items-stretch">
          <div
            className="lg:col-span-5 mboot-glass-panel mboot-glass-panel-left rounded-card p-3 xl:p-3.5 text-left min-w-0">
            <div
              className="flex items-center justify-between mb-3.5">
              <div
                className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                  <i
                    data-lucide="message-circle"
                    className="w-4 h-4"></i>
                </div>
                <div>
                  <p
                    className="text-[11px] font-bold text-ink"
                    id="hero-cust-name">Example customer enquiry</p>
                </div>
              </div>
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">MBOOT Workspace</span>
            </div>
            <div
              className="bg-sand/70 rounded-2xl rounded-tl-sm p-3 text-[13px] text-ink leading-relaxed mb-3">
              <p
                id="hero-cust-msg">“Can you confirm the menu item and current price?”</p>
            </div>
            <div
              className="bg-terracottaLight/60 border border-terracotta/20 rounded-2xl rounded-tr-sm p-3 text-xs text-ink leading-relaxed">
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
            className="lg:col-span-2 flex flex-col items-center justify-center py-2 min-w-0">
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
              className="seal-ring w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white border-4 border-terracotta flex flex-col items-center justify-center shadow-float relative">
              <span
                id="hero-seal-dot"
                className="w-3 h-3 rounded-full bg-terracotta agent-pupil"></span>
              <i
                id="hero-seal-check"
                data-lucide="check"
                className="w-5 h-5 text-white hidden"></i>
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
            className="lg:col-span-5 mboot-glass-panel mboot-glass-panel-approval rounded-card p-3 xl:p-3.5 text-left relative min-w-0">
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
              <span id="hero-approval-badge" className="sr-only">Review</span>
            </div>
            <h3
              id="hero-approval-title"
              className="text-sm font-bold text-ink">Review proposed change</h3>
            <p
              id="hero-approval-desc"
              className="text-[11px] leading-snug text-muted mt-1">A person reviews changes before they reach connected records.</p>
            <div
              className="mt-2.5 bg-cream rounded-xl p-2.5 border border-stone-200/80 space-y-1 text-[11px]">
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
              className="mt-3">
              <button
                id="hero-sign-btn"
                onClick={() => { window.signHeroApproval() }}
                className="w-full bg-charcoal hover:bg-stone-800 text-white font-semibold text-xs py-2.5 px-3 rounded-full transition-all flex items-center justify-center gap-2 shadow-xs active:scale-95">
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
      <div className="w-full flex justify-center">
        <div
          id="verticals-anchor"
          className="mt-5 !mx-auto !w-fit max-w-full inline-flex flex-nowrap items-center justify-center gap-1 bg-white/10 backdrop-blur-xl px-1.5 py-1 rounded-full border border-white/20 shadow-lg scroll-mt-24">
          <button
            onClick={() => { window.selectVertical('cafe') }}
            id="hero-tab-cafe"
            className="hero-v-tab px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-white text-ink shadow-xs transition-all">
            <span
              data-i18n="v_cafe">Cafés</span>
          </button>
          <button
            onClick={() => { window.selectVertical('restaurant') }}
            id="hero-tab-restaurant"
            className="hero-v-tab px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-stone-300 hover:text-white transition-all">
            <span
              data-i18n="v_restaurant">Restaurants</span>
          </button>
          <button
            onClick={() => { window.selectVertical('travel') }}
            id="hero-tab-travel"
            className="hero-v-tab px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-stone-300 hover:text-white transition-all">
            <span
              data-i18n="v_travel">Travel</span>
          </button>
          <button
            onClick={() => { window.selectVertical('retail') }}
            id="hero-tab-retail"
            className="hero-v-tab px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-stone-300 hover:text-white transition-all">
            <span
              data-i18n="v_retail">Retail</span>
          </button>
        </div>
      </div>
      </div>
      </div>
    </section>
  </>
  );
}
