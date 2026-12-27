export default function JourneySection() {
  return (
    <section id="how-it-works" className="mboot-section mboot-section--paper mboot-journey" aria-labelledby="journey-title">
      <div className="mboot-container">
        <header className="mboot-journey__heading">
          <h2 id="journey-title" className="mboot-heading-lg" data-i18n="sec5_title">
            From business context to reviewed action
          </h2>
          <p className="mboot-lead" data-i18n="sec5_sub">
            Follow how one request moves from counter context and AI preparation to signed human approval and updated business records.
          </p>
        </header>

        <div className="mboot-journey__controls">
          <span className="mboot-journey__control-label" data-i18n="journey_choose_example">
            Choose a business workflow
          </span>
          <div className="mboot-choice-rail" role="group" aria-label="Choose a business workflow">
            <button type="button" onClick={() => window.selectJourneyVertical('cafe')} id="j-tab-cafe" className="j-v-tab" aria-pressed="true">
              <span data-i18n="v_cafe_single">Café</span>
            </button>
            <button type="button" onClick={() => window.selectJourneyVertical('restaurant')} id="j-tab-restaurant" className="j-v-tab" aria-pressed="false">
              <span data-i18n="v_restaurant_single">Restaurant</span>
            </button>
            <button type="button" onClick={() => window.selectJourneyVertical('travel')} id="j-tab-travel" className="j-v-tab" aria-pressed="false">
              <span data-i18n="v_travel">Travel</span>
            </button>
            <button type="button" onClick={() => window.selectJourneyVertical('retail')} id="j-tab-retail" className="j-v-tab" aria-pressed="false">
              <span data-i18n="v_retail">Retail</span>
            </button>
          </div>
        </div>

        <div id="journey-steps-container" className="mboot-journey__steps" aria-live="polite" aria-relevant="all"></div>
      </div>
    </section>
  );
}
