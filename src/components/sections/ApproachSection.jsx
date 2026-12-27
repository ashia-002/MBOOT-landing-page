export default function ApproachSection() {
  const handleStageActivate = (index) => {
    if (window.selectApproachStage) {
      window.selectApproachStage(index);
    }
  };

  return (
    <section className="mboot-section mboot-section--well mboot-approach" aria-labelledby="approach-title">
      <div className="mboot-container">
        <header className="mboot-approach__heading">
          <h2 id="approach-title" className="mboot-heading-lg" data-i18n="sec4_title">
            How MBOOT works alongside your team
          </h2>
          <p className="mboot-lead" data-i18n="sec4_sub">
            MBOOT connects your business records with AI preparation and daily operations, keeping every consequential decision under human review.
          </p>
        </header>

        <div className="mboot-approach__tour">
          <div className="mboot-approach__list" role="group" aria-label="MBOOT three-stage operating progression">
            <button
              type="button"
              id="approach-stage-0"
              className="mboot-approach__stage is-active"
              aria-pressed="true"
              onMouseEnter={() => handleStageActivate(0)}
              onFocus={() => handleStageActivate(0)}
              onClick={() => handleStageActivate(0)}
            >
              <span className="mboot-approach__num num" aria-hidden="true">01</span>
              <span className="mboot-approach__body">
                <span className="mboot-approach__head-line">
                  <span className="mboot-approach__title" data-i18n="trust1_title">Understand the business</span>
                  <span className="mboot-approach__tag" data-i18n="trust1_tag">Business context</span>
                </span>
                <span className="mboot-approach__desc" data-i18n="trust1_desc">
                  MBOOT retrieves relevant information from your business knowledge sources and connected applications so staff can review the exact source behind every response.
                </span>
              </span>
            </button>

            <button
              type="button"
              id="approach-stage-1"
              className="mboot-approach__stage"
              aria-pressed="false"
              onMouseEnter={() => handleStageActivate(1)}
              onFocus={() => handleStageActivate(1)}
              onClick={() => handleStageActivate(1)}
            >
              <span className="mboot-approach__num num" aria-hidden="true">02</span>
              <span className="mboot-approach__body">
                <span className="mboot-approach__head-line">
                  <span className="mboot-approach__title" data-i18n="trust2_title">Prepare the work</span>
                  <span className="mboot-approach__tag" data-i18n="trust2_tag">Prepared actions</span>
                </span>
                <span className="mboot-approach__desc" data-i18n="trust2_desc">
                  The assistant drafts customer replies, quotes, and business record updates for your team to review before anything is finalized.
                </span>
              </span>
            </button>

            <button
              type="button"
              id="approach-stage-2"
              className="mboot-approach__stage"
              aria-pressed="false"
              onMouseEnter={() => handleStageActivate(2)}
              onFocus={() => handleStageActivate(2)}
              onClick={() => handleStageActivate(2)}
            >
              <span className="mboot-approach__num num" aria-hidden="true">03</span>
              <span className="mboot-approach__body">
                <span className="mboot-approach__head-line">
                  <span className="mboot-approach__title" data-i18n="trust3_title">Keep people in control</span>
                  <span className="mboot-approach__tag" data-i18n="trust3_tag">Human oversight</span>
                </span>
                <span className="mboot-approach__desc" data-i18n="trust3_desc">
                  Role permissions and signed approval steps ensure sensitive or business-changing operations remain strictly under authorized human sign-off.
                </span>
              </span>
            </button>
          </div>

          <figure className="mboot-approach__preview" aria-live="polite">
            <div className="mboot-approach__photo-wrap">
              <img
                id="approach-photo-0"
                className="mboot-approach__photo is-visible"
                src="/figure/be8f2090f9e87e418598c59c0cc2d15b.jpg"
                alt="Staff members reviewing business documents together beside a window"
                decoding="async"
              />
              <img
                id="approach-photo-1"
                className="mboot-approach__photo"
                src="/figure/c4ac89ca921c2b6fab4dff82ff4b6daa.jpg"
                alt="Two business owners reviewing proposed actions on a laptop"
                decoding="async"
              />
              <img
                id="approach-photo-2"
                className="mboot-approach__photo"
                src="/figure/security-human-review.jpg"
                alt="An authorized team member reviewing a decision on a tablet"
                decoding="async"
              />
            </div>

            <figcaption className="mboot-approach__preview-foot">
              <div className="mboot-approach__preview-caption">
                <strong id="approach-preview-title" data-i18n="trust1_title">Understand the business</strong>
                <span id="approach-preview-tag" data-i18n="trust1_tag">Business context</span>
              </div>
              <button type="button" onClick={() => window.openModal('demo')} className="mboot-text-action">
                <span data-i18n="cta_secondary">Watch the 2-minute demo</span>
              </button>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
