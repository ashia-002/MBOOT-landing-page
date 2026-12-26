export default function LandingModal() {
  return (
  <>
    <div
      id="app-modal"
      className="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-charcoal/60 backdrop-blur-xs">
      <div
        className="bg-white rounded-banner max-w-lg w-full p-6 sm:p-8 shadow-float border border-stone-200 relative">
        <button
          onClick={() => { window.closeModal() }}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-sand flex items-center justify-center text-ink hover:bg-stone-200"
          aria-label="Close modal">
          <i
            data-lucide="x"
            className="w-4 h-4"></i>
        </button>
        <div
          id="modal-booking-view">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full bg-terracottaLight text-terracotta text-xs font-bold mb-2">Founding Pilot · First 10 Businesses</span>
          <h3
            className="text-2xl font-extrabold text-ink">Book a free setup call</h3>
          <p
            className="text-sm text-muted mt-1">Tell us about your business. We'll prepare a live walkthrough using your own menu, brochure, or price list.</p>
          <form
            onSubmit={(event) => { window.submitBooking(event) }}
            className="mt-5 space-y-3.5">
            <div>
              <label
                className="block text-xs font-bold text-ink mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Rahim Uddin"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-terracotta" />
            </div>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  className="block text-xs font-bold text-ink mb-1">Business Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. North End Roasters"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-terracotta" />
              </div>
              <div>
                <label
                  className="block text-xs font-bold text-ink mb-1">Business Type</label>
                <select
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-terracotta">
                  <option
                    value="Cafe">Café</option>
                  <option
                    value="Restaurant">Restaurant</option>
                  <option
                    value="Travel">Travel Agency</option>
                  <option
                    value="Retail">Retail / Wholesale</option>
                  <option
                    value="Other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label
                className="block text-xs font-bold text-ink mb-1">WhatsApp Number</label>
              <input
                type="tel"
                required
                placeholder="+880 17XX-XXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-terracotta" />
            </div>
            <button
              type="submit"
              className="w-full bg-charcoal hover:bg-stone-800 text-white font-semibold text-sm py-3 rounded-full transition-all mt-2">Confirm Free Setup Call</button>
          </form>
          <div
            id="booking-success"
            className="hidden mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
            <i
              data-lucide="check-circle-2"
              className="w-8 h-8 text-emerald-600 mx-auto mb-2"></i>
            <p
              className="font-bold text-emerald-900 text-sm">Request received!</p>
            <p
              className="text-xs text-emerald-700 mt-1">Quazi will message you on WhatsApp shortly to schedule your setup call.</p>
          </div>
        </div>
        <div
          id="modal-demo-view"
          className="hidden">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full bg-sand text-ink text-xs font-bold mb-2">2-Minute Walkthrough · DEMO</span>
          <h3
            className="text-xl font-extrabold text-ink">How MBOOT works in 4 steps</h3>
          <p
            className="text-xs text-muted mt-1">From customer chat to verified books—with your signature at the gate.</p>
          <div
            className="mt-4 bg-charcoal text-white rounded-2xl p-5 space-y-3.5 text-xs">
            <div
              className="flex items-start gap-3">
              <span
                className="w-6 h-6 rounded-full bg-terracotta text-white font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
              <div>
                <p
                  className="font-bold text-white">Customer messages on WhatsApp</p>
                <p
                  className="text-stone-300 mt-0.5">Enquiries arrive in MBOOT Workspace in Bangla, English, or Banglish.</p>
              </div>
            </div>
            <div
              className="flex items-start gap-3">
              <span
                className="w-6 h-6 rounded-full bg-terracotta text-white font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
              <div>
                <p
                  className="font-bold text-white">Bot replies with cited document source</p>
                <p
                  className="text-stone-300 mt-0.5">Quotes exact prices and policies from your uploaded files—never guesses.</p>
              </div>
            </div>
            <div
              className="flex items-start gap-3">
              <span
                className="w-6 h-6 rounded-full bg-terracotta text-white font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
              <div>
                <p
                  className="font-bold text-white">Order or refund is staged in queue</p>
                <p
                  className="text-stone-300 mt-0.5">Drafts the ledger entry and sends an ApprovalDiffCard to your phone.</p>
              </div>
            </div>
            <div
              className="flex items-start gap-3">
              <span
                className="w-6 h-6 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center shrink-0 mt-0.5">4</span>
              <div>
                <p
                  className="font-bold text-white">You tap to sign & issue receipt</p>
                <p
                  className="text-stone-300 mt-0.5">Books update, voucher sends, and a permanent receipt is saved.</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => { window.openModal('booking') }}
            className="mt-5 w-full bg-charcoal hover:bg-stone-800 text-white font-semibold text-sm py-3 rounded-full transition-all">Book a free setup call for your business</button>
        </div>
      </div>
    </div>
  </>
  );
}
