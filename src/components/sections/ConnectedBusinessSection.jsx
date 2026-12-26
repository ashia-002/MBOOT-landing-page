export default function ConnectedBusinessSection() {
  return (
  <>
    <section
      className="hero-scroll-reveal py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div
        className="max-w-5xl mx-auto">
        <div
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span
            className="inline-block text-xs font-bold uppercase tracking-widest text-terracotta mb-2.5"
            data-i18n="sec3_eyebrow">A more connected way to run business</span>
          <h2
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight"
            data-i18n="sec3_title">Your business tools should work together.</h2>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          <div
            className="md:col-span-4 flex flex-col gap-4 sm:gap-5">
            <div
              className="bg-[#C7C2F8] rounded-[26px] p-6 sm:p-7 flex flex-col justify-between min-h-[155px] shadow-2xs">
              <p
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">One</p>
              <p
                className="text-xs sm:text-sm font-medium text-ink/85 mt-3 leading-snug"
                data-i18n="sec3_stat1">Workspace for business information and daily work</p>
            </div>
            <div
              className="rounded-[26px] overflow-hidden h-56 sm:h-64 shadow-2xs group">
              <img
                src="/figure/48494d0560bc7ca8fcd7a30f8700df33.jpg"
                onError={(event) => { event.currentTarget.src='https://placehold.co/600x500/EFE9DD/1C1B18?text=Counter+POS' }}
                alt="Café and shop team working together at the counter"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
          <div
            className="md:col-span-4 rounded-[26px] overflow-hidden min-h-[340px] sm:min-h-[420px] shadow-2xs group">
            <img
              src="/figure/356bd17d230c0e8618211baaf2a3be5b.jpg"
              onError={(event) => { event.currentTarget.src='https://placehold.co/600x800/EFE9DD/1C1B18?text=Business+Owner' }}
              alt="Business owner reviewing daily operations on laptop"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div
            className="md:col-span-4 flex flex-col gap-4 sm:gap-5">
            <div
              className="rounded-[26px] overflow-hidden h-56 sm:h-64 shadow-2xs group">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
                onError={(event) => { event.currentTarget.src='https://placehold.co/600x500/EFE9DD/1C1B18?text=Team+Sync' }}
                alt="Business partners reviewing customer orders"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div
              className="bg-[#FBE6A2] rounded-[26px] p-6 sm:p-7 flex flex-col justify-between min-h-[155px] shadow-2xs">
              <p
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">People</p>
              <p
                className="text-xs sm:text-sm font-medium text-ink/85 mt-3 leading-snug"
                data-i18n="sec3_stat2">Important decisions stay with authorized people</p>
            </div>
          </div>
        </div>
        <div
          className="mt-12 sm:mt-14 pt-8 border-t border-stone-200/80 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div
            className="md:col-span-5">
            <h3
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink leading-snug"
              data-i18n="sec3_statement_title">One connected business environment.</h3>
          </div>
          <div
            className="md:col-span-7">
            <p
              className="text-sm sm:text-base text-muted leading-relaxed"
              data-i18n="sec3_body">Businesses often rely on separate systems for customer conversations, documents, records and daily operations. MBOOT brings business information, AI assistance, staff workflows and connected applications into one workspace—helping teams work with better context and less fragmentation.</p>
          </div>
        </div>
      </div>
    </section>
  </>
  );
}
