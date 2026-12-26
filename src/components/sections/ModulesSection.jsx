export default function ModulesSection() {
  return (
  <>
    <section
      id="modules"
      className="hero-scroll-reveal py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div
        className="max-w-5xl mx-auto">
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12">
          <div
            className="md:col-span-6">
            <h2
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight"
              data-i18n="sec6_title">One system, not seven apps</h2>
          </div>
          <div
            className="md:col-span-6 md:text-right">
            <p
              className="text-sm sm:text-base text-muted max-w-md md:ml-auto leading-relaxed"
              data-i18n="sec6_sub">Start with the capabilities your business needs. Expand your workspace as your operations grow.</p>
          </div>
        </div>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-9 pt-4">
          <article
            className="relative mt-3 min-h-[250px] rounded-[24px] bg-[#F5F1EA] border border-[#EAE4D9] px-6 pt-9 pb-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(38,31,22,0.08)]">
            <div
              className="absolute -top-5 left-6 w-12 h-12 rounded-2xl bg-[#D9F2E8] text-[#176B50] flex items-center justify-center shadow-sm -rotate-6">
              <i
                data-lucide="messages-square"
                className="w-6 h-6"></i>
            </div>
            <span
              className="inline-flex text-[11px] font-semibold text-[#39735F] bg-white/80 border border-white px-3 py-1 rounded-full mb-5"
              data-i18n="mod1_tag">Shared support workspace</span>
            <h3
              className="text-lg font-bold tracking-tight text-ink"
              data-i18n="mod1_title">Customer conversations</h3>
            <p
              className="mt-2.5 text-sm text-muted leading-relaxed"
              data-i18n="mod1_desc">Bring staff conversations into a shared support workspace. Customer inboxes and messaging channels are enabled through account and channel configuration.</p>
          </article>
          <article
            className="relative mt-3 min-h-[250px] rounded-[24px] bg-[#F5F1EA] border border-[#EAE4D9] px-6 pt-9 pb-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(38,31,22,0.08)]">
            <div
              className="absolute -top-5 left-6 w-12 h-12 rounded-2xl bg-[#F8DDEB] text-[#A13F70] flex items-center justify-center shadow-sm rotate-3">
              <i
                data-lucide="calendar-check"
                className="w-6 h-6"></i>
            </div>
            <span
              className="inline-flex text-[11px] font-semibold text-[#8D526C] bg-white/80 border border-white px-3 py-1 rounded-full mb-5"
              data-i18n="mod2_tag">Business operations</span>
            <h3
              className="text-lg font-bold tracking-tight text-ink"
              data-i18n="mod2_title">Business records & travel</h3>
            <p
              className="mt-2.5 text-sm text-muted leading-relaxed"
              data-i18n="mod2_desc">Manage business and travel records through ERPNext-connected workflows. Available processes depend on the configuration of each business workspace.</p>
          </article>
          <article
            className="relative mt-3 min-h-[250px] rounded-[24px] bg-[#F5F1EA] border border-[#EAE4D9] px-6 pt-9 pb-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(38,31,22,0.08)]">
            <div
              className="absolute -top-5 left-6 w-12 h-12 rounded-2xl bg-[#DCDDFB] text-[#4546A5] flex items-center justify-center shadow-sm -rotate-3">
              <i
                data-lucide="landmark"
                className="w-6 h-6"></i>
            </div>
            <span
              className="inline-flex text-[11px] font-semibold text-[#5555A0] bg-white/80 border border-white px-3 py-1 rounded-full mb-5"
              data-i18n="mod3_tag">Connected application</span>
            <h3
              className="text-lg font-bold tracking-tight text-ink"
              data-i18n="mod3_title">Accounting & inventory</h3>
            <p
              className="mt-2.5 text-sm text-muted leading-relaxed"
              data-i18n="mod3_desc">Access ERPNext accounting and inventory applications as part of the business environment. Live transaction synchronisation depends on tenant configuration.</p>
          </article>
          <article
            className="relative mt-3 min-h-[250px] rounded-[24px] bg-[#F5F1EA] border border-[#EAE4D9] px-6 pt-9 pb-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(38,31,22,0.08)]">
            <div
              className="absolute -top-5 left-6 w-12 h-12 rounded-2xl bg-[#FBE6B5] text-[#986018] flex items-center justify-center shadow-sm rotate-6">
              <i
                data-lucide="store"
                className="w-6 h-6"></i>
            </div>
            <span
              className="inline-flex text-[11px] font-semibold text-[#94611F] bg-white/80 border border-white px-3 py-1 rounded-full mb-5"
              data-i18n="mod4_tag">Retail workflows</span>
            <h3
              className="text-lg font-bold tracking-tight text-ink"
              data-i18n="mod4_title">Point of sale (POS)</h3>
            <p
              className="mt-2.5 text-sm text-muted leading-relaxed"
              data-i18n="mod4_desc">A POS workflow is documented in the Munchies HQ back-office demo environment. Availability for a live business is confirmed against its deployment.</p>
          </article>
          <article
            className="relative mt-3 min-h-[250px] rounded-[24px] bg-[#F5F1EA] border border-[#EAE4D9] px-6 pt-9 pb-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(38,31,22,0.08)]">
            <div
              className="absolute -top-5 left-6 w-12 h-12 rounded-2xl bg-[#E6DDF8] text-[#65449A] flex items-center justify-center shadow-sm -rotate-6">
              <i
                data-lucide="smartphone"
                className="w-6 h-6"></i>
            </div>
            <span
              className="inline-flex text-[11px] font-semibold text-[#694D91] bg-white/80 border border-white px-3 py-1 rounded-full mb-5"
              data-i18n="mod7_tag">Mobile companion</span>
            <h3
              className="text-lg font-bold tracking-tight text-ink"
              data-i18n="mod7_title">MBOOT Mobile</h3>
            <p
              className="mt-2.5 text-sm text-muted leading-relaxed"
              data-i18n="mod7_desc">MBOOT Mobile is being developed as a companion app for selected platform capabilities on the go. Supported features will be introduced as releases are verified.</p>
          </article>
        </div>
      </div>
    </section>
  </>
  );
}
