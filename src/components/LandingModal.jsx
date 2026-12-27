export default function LandingModal() {
  return (
    <div id="app-modal" className="mboot-modal hidden" role="dialog" aria-modal="true" aria-labelledby="modal-booking-title">
      <div className="mboot-modal__dialog">
        <button
          type="button"
          onClick={() => window.closeModal()}
          className="mboot-modal__close"
          aria-label="Close modal"
        >
          <i data-lucide="x" aria-hidden="true"></i>
        </button>

        <div id="modal-booking-view">
          <h3 id="modal-booking-title" className="mboot-modal__title">Book a free setup call</h3>
          <span className="mboot-modal__badge" role="status">Founding Onboarding, First 10 Businesses</span>
          <p className="mboot-modal__sub">
            Tell us about your business. We will prepare a live walkthrough using your own menu, brochure, or price list.
          </p>

          <form onSubmit={(event) => window.submitBooking(event)} className="mboot-modal__form">
            <div className="mboot-field">
              <label htmlFor="booking-name">Your Name</label>
              <input id="booking-name" type="text" required placeholder="e.g. Rahim Uddin" />
            </div>

            <div className="mboot-modal__row">
              <div className="mboot-field">
                <label htmlFor="booking-business">Business Name</label>
                <input id="booking-business" type="text" required placeholder="e.g. North End Roasters" />
              </div>
              <div className="mboot-field">
                <label htmlFor="booking-type">Business Type</label>
                <select id="booking-type" required>
                  <option value="Cafe">Café</option>
                  <option value="Restaurant">Restaurant</option>
                  <option value="Travel">Travel Agency</option>
                  <option value="Retail">Retail / Wholesale</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="mboot-field">
              <label htmlFor="booking-whatsapp">WhatsApp Number</label>
              <input id="booking-whatsapp" type="tel" required placeholder="+880 17XX-XXXXXX" />
            </div>

            <button type="submit" className="mboot-btn mboot-btn--primary mboot-modal__submit">
              Confirm Free Setup Call
            </button>
          </form>

          <div id="booking-success" className="hidden mboot-modal__success" role="status" aria-live="polite">
            <i data-lucide="check-circle-2" aria-hidden="true"></i>
            <strong>Request received</strong>
            <p>Quazi will message you on WhatsApp shortly to schedule your setup call.</p>
          </div>
        </div>

        <div id="modal-demo-view" className="hidden">
          <h3 className="mboot-modal__title">How MBOOT works in 4 steps</h3>
          <span className="mboot-modal__badge" role="status">2-Minute Walkthrough</span>
          <p className="mboot-modal__sub">
            From incoming requests and business context to governed actions with your approval at the gate.
          </p>

          <div className="mboot-modal__steps">
            <div className="mboot-modal__step">
              <span className="mboot-modal__step-num">1</span>
              <div>
                <strong>Business context &amp; incoming requests</strong>
                <p>Customer conversations and team enquiries arrive in MBOOT Command Center grounded in your approved business records.</p>
              </div>
            </div>
            <div className="mboot-modal__step">
              <span className="mboot-modal__step-num">2</span>
              <div>
                <strong>MBOOT Core retrieves grounded context</strong>
                <p>Responses cite your exact menus, price lists, and policies rather than guessing prices or terms.</p>
              </div>
            </div>
            <div className="mboot-modal__step">
              <span className="mboot-modal__step-num">3</span>
              <div>
                <strong>Proposed change is staged for review</strong>
                <p>Orders, quotes, refunds, or record updates are prepared in the approvals queue for an authorized staff member.</p>
              </div>
            </div>
            <div className="mboot-modal__step">
              <span className="mboot-modal__step-num mboot-modal__step-num--final">4</span>
              <div>
                <strong>Authorized person approves the action</strong>
                <p>Once signed, the approved update flows directly into your connected ERPNext records with a complete audit trail.</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.openModal('booking')}
            className="mboot-btn mboot-btn--primary mboot-modal__demo-cta"
          >
            Book a free setup call for your business
          </button>
        </div>
      </div>
    </div>
  );
}
