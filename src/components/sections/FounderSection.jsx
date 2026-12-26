export default function FounderSection() {
  return (
  <>
    <section
      className="hero-scroll-reveal py-12 sm:py-16 px-4 sm:px-6">
      <div
        className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div
          className="md:col-span-8 bg-white rounded-banner p-7 sm:p-9 border border-stone-200/80 shadow-soft flex flex-col justify-between">
          <div>
            <h2
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-ink"
              data-i18n="sec11_title">Hi, I'm Quazi.</h2>
            <p
              className="mt-4 text-sm sm:text-base text-muted leading-relaxed"
              data-i18n="sec11_p1">I built MBOOT for real shop, café, restaurant, and travel owners who want automation without losing sleep or control over their cash drawer.</p>
            <p
              className="mt-3 text-sm sm:text-base text-muted leading-relaxed"
              data-i18n="sec11_p2">You shouldn't have to worry about a bot inventing prices or issuing unapproved refunds. MBOOT does the heavy lifting behind the scenes, and hands you the pen whenever money or commitments move.</p>
          </div>
          <div
            className="mt-6 pt-5 border-t border-stone-200/80 grid grid-cols-2 gap-4">
            <div>
              <p
                className="text-xl sm:text-2xl font-extrabold text-ink">100%</p>
              <p
                className="text-xs text-muted mt-0.5"
                data-i18n="sec11_stat1">Owner sign-off on money moves</p>
            </div>
            <div>
              <p
                className="text-xl sm:text-2xl font-extrabold text-terracotta">10 Spots</p>
              <p
                className="text-xs text-muted mt-0.5"
                data-i18n="sec11_stat2">Founding pilot cohort open now</p>
            </div>
          </div>
        </div>
        <div
          className="md:col-span-4 bg-sand rounded-banner p-7 border border-stone-200/80 flex flex-col items-center justify-center text-center">
          <div
            className="w-24 h-24 rounded-full bg-white border-4 border-terracotta flex items-center justify-center shadow-soft mb-4">
            <span
              className="text-2xl font-extrabold tracking-tight text-ink">
              MB
              <span
                className="text-terracotta">●</span>
              OT
            </span>
          </div>
          <p
            className="text-base font-extrabold text-ink">Quazi</p>
          <p
            className="text-xs font-medium text-muted mt-0.5"
            data-i18n="sec11_role">Founder, MBOOT · Dhaka</p>
          <button
            onClick={() => { window.openModal('booking') }}
            className="mt-5 text-xs font-bold text-terracotta hover:underline flex items-center gap-1">
            <span
              data-i18n="sec11_link">Talk directly with me</span>
            <i
              data-lucide="arrow-up-right"
              className="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    </section>
  </>
  );
}
