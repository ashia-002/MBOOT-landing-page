export default function FaqSection() {
  return (
  <>
    <section
      id="faq"
      className="hero-scroll-reveal py-16 sm:py-24 px-4 sm:px-6 scroll-mt-20">
      <div
        className="max-w-4xl mx-auto">
        <div
          className="bg-sand rounded-banner p-8 sm:p-12 text-center border border-stone-200/90 shadow-soft relative overflow-hidden">
          <div
            className="hero-glow-circle absolute inset-0 pointer-events-none"></div>
          <div
            className="relative max-w-xl mx-auto">
            <span
              className="inline-block px-3 py-1 rounded-full bg-white text-xs font-bold text-terracotta mb-4 shadow-2xs">Founding Pilot · Limited to 10 Businesses</span>
            <h2
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight"
              data-i18n="sec12_title">Be one of our first 10 businesses</h2>
            <p
              className="mt-4 text-sm sm:text-base text-muted leading-relaxed"
              data-i18n="sec12_sub">Done-for-you document setup, direct founder onboarding, and zero fake promises. Send us your menu or price list and we'll configure your workspace hands-on.</p>
            <div
              className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => { window.openModal('booking') }}
                className="w-full sm:w-auto bg-charcoal hover:bg-stone-800 text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full transition-all shadow-xs active:scale-95">
                <span
                  data-i18n="cta_primary">Book a free setup call</span>
              </button>
            </div>
          </div>
        </div>
        <div
          className="mt-14 max-w-2xl mx-auto">
          <h3
            className="text-2xl font-extrabold text-ink text-center mb-6"
            data-i18n="faq_heading">Common questions from owners</h3>
          <div
            className="space-y-3"
            id="faq-list">
            <div
              className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
              <button
                onClick={() => { window.toggleFaq(1) }}
                className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm sm:text-base text-ink">
                <span
                  data-i18n="faq1_q">How does pricing work, and can I start with only what I need?</span>
                <i
                  id="faq-icon-1"
                  data-lucide="plus"
                  className="w-4 h-4 text-terracotta shrink-0 transition-transform"></i>
              </button>
              <div
                id="faq-ans-1"
                className="hidden px-5 pb-4 text-sm text-muted leading-relaxed"
                data-i18n="faq1_a">Every module—Customer conversations, Accounting, POS, Storefront, Marketing, and Edge—can be switched on or off per business. Your pilot scope is agreed around the capabilities your team needs.</div>
            </div>
            <div
              className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
              <button
                onClick={() => { window.toggleFaq(2) }}
                className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm sm:text-base text-ink">
                <span
                  data-i18n="faq2_q">What happens at my counter when the internet goes down?</span>
                <i
                  id="faq-icon-2"
                  data-lucide="plus"
                  className="w-4 h-4 text-terracotta shrink-0 transition-transform"></i>
              </button>
              <div
                id="faq-ans-2"
                className="hidden px-5 pb-4 text-sm text-muted leading-relaxed"
                data-i18n="faq2_a">Offline order capture and field-device workflows are not currently verified for production use.</div>
            </div>
            <div
              className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
              <button
                onClick={() => { window.toggleFaq(3) }}
                className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm sm:text-base text-ink">
                <span
                  data-i18n="faq3_q">Does it support Bangla and Banglish customer messages?</span>
                <i
                  id="faq-icon-3"
                  data-lucide="plus"
                  className="w-4 h-4 text-terracotta shrink-0 transition-transform"></i>
              </button>
              <div
                id="faq-ans-3"
                className="hidden px-5 pb-4 text-sm text-muted leading-relaxed"
                data-i18n="faq3_a">Yes. Both your owner command bar and customer chat inbox support Bangla, English, Arabic, and everyday Banglish.</div>
            </div>
            <div
              className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
              <button
                onClick={() => { window.toggleFaq(4) }}
                className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm sm:text-base text-ink">
                <span
                  data-i18n="faq4_q">What happens when the AI is unsure or a customer asks for a refund?</span>
                <i
                  id="faq-icon-4"
                  data-lucide="plus"
                  className="w-4 h-4 text-terracotta shrink-0 transition-transform"></i>
              </button>
              <div
                id="faq-ans-4"
                className="hidden px-5 pb-4 text-sm text-muted leading-relaxed"
                data-i18n="faq4_a">The AI never guesses prices or issues refunds on its own. Unanswered questions hand over to your staff in one click, and any refund, discount, or credit-limit increase waits in your Approval queue for your signature.</div>
            </div>
            <div
              className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
              <button
                onClick={() => { window.toggleFaq(5) }}
                className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm sm:text-base text-ink">
                <span
                  data-i18n="faq5_q">Which verticals and features are live today versus in blueprint?</span>
                <i
                  id="faq-icon-5"
                  data-lucide="plus"
                  className="w-4 h-4 text-terracotta shrink-0 transition-transform"></i>
              </button>
              <div
                id="faq-ans-5"
                className="hidden px-5 pb-4 text-sm text-muted leading-relaxed"
                data-i18n="faq5_a">The Command Center and core agent capabilities are built. Integrations and live workflows must be configured and verified for each pilot. Online booking and production payment are not ready.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
  );
}
