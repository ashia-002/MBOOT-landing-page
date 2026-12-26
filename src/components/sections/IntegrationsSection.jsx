export default function IntegrationsSection() {
  return (
  <>
    <section
      className="hero-scroll-reveal py-12 sm:py-14 px-4 sm:px-6 border-y border-stone-200/70 bg-white/80">
      <div
        className="max-w-5xl mx-auto text-center">
        <p
          className="text-[11px] sm:text-xs font-semibold tracking-[0.16em] text-muted mb-2"
          data-i18n="sec2_title">Connect your business channels</p>
        <p
          className="max-w-2xl mx-auto text-sm sm:text-base text-muted leading-relaxed mb-8"
          data-i18n="sec2_sub">Bring customer conversations, social touchpoints and business systems into a more connected workflow.</p>
        <div
          className="flex flex-wrap items-center justify-center gap-x-9 gap-y-6 sm:gap-x-12">
          <div
            className="inline-flex items-center gap-2.5 text-ink/85"
            aria-label="WhatsApp integration">
            <img
              src="https://cdn.simpleicons.org/whatsapp/25D366"
              alt="WhatsApp"
              className="w-6 h-6 object-contain"
              loading="lazy" />
            <span
              className="text-sm sm:text-base font-semibold">WhatsApp</span>
          </div>
          <div
            className="inline-flex items-center gap-2.5 text-ink/85"
            aria-label="Messenger integration">
            <img
              src="https://cdn.simpleicons.org/messenger/0084FF"
              alt="Messenger"
              className="w-6 h-6 object-contain"
              loading="lazy" />
            <span
              className="text-sm sm:text-base font-semibold">Messenger</span>
          </div>
          <div
            className="inline-flex items-center gap-2.5 text-ink/85"
            aria-label="Facebook integration">
            <img
              src="https://cdn.simpleicons.org/facebook/0866FF"
              alt="Facebook"
              className="w-6 h-6 object-contain"
              loading="lazy" />
            <span
              className="text-sm sm:text-base font-semibold">Facebook</span>
          </div>
          <div
            className="inline-flex items-center gap-2.5 text-ink/85">
            <span
              className="w-6 h-6 rounded-md bg-stone-100 flex items-center justify-center text-terracotta">
              <i
                data-lucide="globe-2"
                className="w-4 h-4"></i>
            </span>
            <span
              className="text-sm sm:text-base font-semibold"
              data-i18n="int_website">Your website</span>
          </div>
          <div
            className="inline-flex items-center gap-2.5 text-ink/85"
            aria-label="ERPNext business system">
            <span
              className="w-6 h-6 rounded-md bg-[#1685C7] text-white flex items-center justify-center text-[10px] font-extrabold">E</span>
            <span
              className="text-sm sm:text-base font-semibold">ERPNext</span>
          </div>
        </div>
        <p
          className="mt-7 text-[11px] sm:text-xs text-muted/90"
          data-i18n="sec2_note">Available channels and integrations are configured with your accounts and agreed pilot scope.</p>
      </div>
    </section>
  </>
  );
}
