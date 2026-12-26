export default function LocalBusinessSection() {
  return (
  <>
    <section
      className="hero-scroll-reveal py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div
        className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        <div
          className="lg:col-span-6 space-y-5">
          <h2
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight"
            data-i18n="sec9_title">Built for how you really sell</h2>
          <p
            className="text-sm sm:text-base text-muted leading-relaxed"
            data-i18n="sec9_sub">Bangla and English, Customer communication integrations, local currency, and shift-based business hours.</p>
          <div
            className="space-y-3.5 pt-2">
            <div
              className="flex items-start gap-3">
              <div
                className="w-5 h-5 rounded-full bg-terracotta/15 text-terracotta flex items-center justify-center shrink-0 mt-0.5">
                <i
                  data-lucide="check"
                  className="w-3.5 h-3.5"></i>
              </div>
              <div>
                <span
                  className="text-sm font-bold text-ink"
                  data-i18n="loc1_title">Bangla, English & Banglish</span>
                <span
                  className="text-xs sm:text-sm text-muted">
                  —
                  <span
                    data-i18n="loc1_desc">Run your command bar and customer replies in Bangla, English, Arabic, or everyday Banglish chat.</span>
                </span>
              </div>
            </div>
            <div
              className="flex items-start gap-3">
              <div
                className="w-5 h-5 rounded-full bg-terracotta/15 text-terracotta flex items-center justify-center shrink-0 mt-0.5">
                <i
                  data-lucide="check"
                  className="w-3.5 h-3.5"></i>
              </div>
              <div>
                <span
                  className="text-sm font-bold text-ink"
                  data-i18n="loc2_title">Customer communication integrations</span>
                <span
                  className="text-xs sm:text-sm text-muted">
                  —
                  <span
                    data-i18n="loc2_desc">WhatsApp is not connected by default. Messaging channels and inbox routing require account setup and integration testing.</span>
                </span>
              </div>
            </div>
            <div
              className="flex items-start gap-3">
              <div
                className="w-5 h-5 rounded-full bg-terracotta/15 text-terracotta flex items-center justify-center shrink-0 mt-0.5">
                <i
                  data-lucide="check"
                  className="w-3.5 h-3.5"></i>
              </div>
              <div>
                <span
                  className="text-sm font-bold text-ink"
                  data-i18n="loc3_title">BDT (৳) & shift reconciliation</span>
                <span
                  className="text-xs sm:text-sm text-muted">
                  —
                  <span
                    data-i18n="loc3_desc">Configured for BDT (৳) or your local currency, business hours, and opening/closing cash drawer reconciliation.</span>
                </span>
              </div>
            </div>
          </div>
          <div
            className="pt-3">
            <button
              onClick={() => { window.openModal('booking') }}
              className="bg-charcoal hover:bg-stone-800 text-white text-xs sm:text-sm font-semibold pl-6 pr-3 py-2.5 rounded-full transition-all inline-flex items-center gap-3 shadow-xs active:scale-95">
              <span
                data-i18n="cta_primary">Book a free setup call</span>
              <span
                className="w-7 h-7 rounded-full bg-white text-ink flex items-center justify-center">
                <i
                  data-lucide="arrow-right"
                  className="w-3.5 h-3.5"></i>
              </span>
            </button>
          </div>
        </div>
        <div
          className="lg:col-span-6">
          <div
            className="rounded-[28px] overflow-hidden h-[340px] sm:h-[420px] shadow-soft border border-stone-200/70 group">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=85"
              onError={(event) => { event.currentTarget.src='https://placehold.co/800x600/EFE9DD/1C1B18?text=Local+Business+Counter' }}
              alt="Local café and retail team serving customers"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
      </div>
    </section>
  </>
  );
}
