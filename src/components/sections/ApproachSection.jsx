export default function ApproachSection() {
  return (
  <>
    <section
      className="hero-scroll-reveal py-16 sm:py-24 px-4 sm:px-6 bg-cream/60">
      <div
        className="max-w-5xl mx-auto">
        <div
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-terracotta mb-2.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-terracotta"></span>
            <span>The MBOOT approach</span>
          </span>
          <h2
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight"
            data-i18n="sec4_title">From business context to confident decisions.</h2>
          <p
            className="mt-3 text-muted text-sm sm:text-base"
            data-i18n="sec4_sub">MBOOT connects relevant information with AI assistance and supported actions, while keeping people in control of important business decisions.</p>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <div
            onClick={() => { window.openModal('demo') }}
            className="group cursor-pointer bg-[#F3F2EE] hover:bg-white rounded-[28px] p-6 sm:p-7 border border-stone-200/80 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
            <div>
              <div
                className="flex items-center justify-between gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-stone-300/90 bg-white/70 text-[11px] font-bold uppercase tracking-wider text-ink">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-terracotta"></span>
                  <span
                    data-i18n="trust1_tag">Business context</span>
                </span>
                <span
                  className="w-10 h-10 rounded-full bg-white border border-stone-200/80 flex items-center justify-center text-ink group-hover:bg-charcoal group-hover:text-white transition-colors shrink-0">
                  <i
                    data-lucide="arrow-up-right"
                    className="w-4 h-4"></i>
                </span>
              </div>
              <h3
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink leading-snug"
                data-i18n="trust1_title">Understand the business</h3>
              <p
                className="mt-2.5 text-xs sm:text-sm text-muted leading-relaxed"
                data-i18n="trust1_desc">The agent retrieves relevant information from business knowledge sources and connected applications configured for your workspace. Staff can review the context behind its responses.</p>
            </div>
            <div
              className="mt-6 rounded-[20px] overflow-hidden h-48 sm:h-52 relative bg-stone-200">
              <img
                src="/figure/df65c57bdb7b8beb905588bc1c901feb.jpg"
                onError={(event) => { event.currentTarget.src='https://placehold.co/600x400/E5DDD0/1C1B18?text=Sourced+Files' }}
                alt="Staff checking menu and policy documents"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
          <div
            onClick={() => { window.openModal('demo') }}
            className="group cursor-pointer bg-terracotta rounded-[28px] overflow-hidden relative min-h-[430px] flex flex-col justify-between shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
            <div
              className="relative w-[78%] h-56 sm:h-60 rounded-br-[36px] overflow-hidden shadow-md">
              <img
                src="/figure/be8f2090f9e87e418598c59c0cc2d15b.jpg"
                onError={(event) => { event.currentTarget.src='https://placehold.co/600x500/23201D/F7F3EB?text=Staged+Queue' }}
                alt="Owner and staff reviewing staged orders together"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div
              className="pointer-events-none absolute top-14 -right-6 w-24 h-14 rounded-full bg-terracotta"></div>
            <div
              className="pointer-events-none absolute top-36 right-12 w-28 h-12 rounded-full bg-terracotta -rotate-12"></div>
            <div
              className="pointer-events-none absolute top-48 left-12 w-24 h-12 rounded-full bg-terracotta rotate-12"></div>
            <div
              className="p-6 sm:p-7 pt-5 text-white relative z-10">
              <span
                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-white/40 bg-black/10 text-[11px] font-bold uppercase tracking-wider text-white mb-3.5">
                <span
                  data-i18n="trust2_tag">Prepared actions</span>
              </span>
              <div
                className="flex items-end justify-between gap-3">
                <div>
                  <h3
                    className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-snug"
                    data-i18n="trust2_title">Prepare the work</h3>
                  <p
                    className="mt-2 text-xs sm:text-sm text-white/90 leading-relaxed"
                    data-i18n="trust2_desc">For supported workflows, the agent can prepare responses and proposed business actions for staff review. Available actions depend on connected systems and configured permissions.</p>
                </div>
                <span
                  className="w-11 h-11 rounded-full bg-white text-ink flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                  <i
                    data-lucide="arrow-up-right"
                    className="w-5 h-5"></i>
                </span>
              </div>
            </div>
          </div>
          <div
            onClick={() => { window.openModal('demo') }}
            className="group cursor-pointer bg-[#F3F2EE] hover:bg-white rounded-[28px] p-6 sm:p-7 border border-stone-200/80 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
            <div>
              <div
                className="flex items-center justify-between gap-2 mb-5">
                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-stone-300/90 bg-white/70 text-[11px] font-bold uppercase tracking-wider text-ink">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                  <span
                    data-i18n="trust3_tag">Tap to sign & seal</span>
                </span>
                <span
                  className="w-10 h-10 rounded-full bg-white border border-stone-200/80 flex items-center justify-center text-ink group-hover:bg-charcoal group-hover:text-white transition-colors shrink-0">
                  <i
                    data-lucide="arrow-up-right"
                    className="w-4 h-4"></i>
                </span>
              </div>
              <h3
                className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink leading-snug"
                data-i18n="trust3_title">Keep people in control</h3>
              <p
                className="mt-2.5 text-xs sm:text-sm text-muted leading-relaxed"
                data-i18n="trust3_desc">Permission policies and approval steps help ensure that sensitive or business-changing actions remain under the authority of authorized people.</p>
            </div>
            <div
              className="mt-6 rounded-[20px] overflow-hidden h-48 sm:h-52 relative bg-emerald-900/10">
              <img
                src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=700&q=80"
                onError={(event) => { event.currentTarget.src='https://placehold.co/600x400/E5DDD0/1C1B18?text=Tap+to+Sign' }}
                alt="Owner approving and signing transactions on tablet"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
  );
}
