export default function SecuritySection() {
  const openGovernanceCapabilities = () => {
    window.switchView('features');
    setTimeout(() => {
      if (window.jumpToFeatureCard) window.jumpToFeatureCard('B');
    }, 90);
  };

  return (
    <section id="security" className="mboot-section mboot-section--slate mboot-control" aria-labelledby="control-title">
      <div className="mboot-container">
        <header className="mboot-control__heading">
          <h2 id="control-title" className="mboot-heading-lg" data-i18n="sec10_title">
            You stay in control
          </h2>
          <div className="mboot-control__intro">
            <p className="mboot-lead" data-i18n="sec10_sub">
              Clear permissions and human review help your team use AI assistance while keeping full responsibility for business decisions.
            </p>
            <button type="button" onClick={openGovernanceCapabilities} className="mboot-text-action mboot-text-action--light">
              <span data-i18n="sec10_arch_link">Review permissions &amp; governance</span>
            </button>
          </div>
        </header>

        <div className="mboot-control__layout">
          <figure className="mboot-editorial-photo mboot-control__lead-image">
            <div className="mboot-editorial-photo__frame">
              <img
                src="/figure/security-human-review.jpg"
                alt="An authorized staff member reviewing business records on a tablet"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption data-i18n="security_photo_caption">
              Important business decisions remain with authorized people
            </figcaption>
          </figure>

          <div className="mboot-control__principles">
            <article className="mboot-control__principle">
              <h3 data-i18n="sec10_c1_title">Your approval limits</h3>
              <p data-i18n="sec10_c1_desc">
                Role permissions and approval policies govern which actions staff can run directly and which require manager or owner sign-off.
              </p>
            </article>

            <article className="mboot-control__principle">
              <h3 data-i18n="sec10_c4_title">People make the decision</h3>
              <p data-i18n="sec10_c4_desc">
                Proposed business changes are staged clearly for an authorized person to review, approve, or reject before they take effect.
              </p>
            </article>

            <article className="mboot-control__principle">
              <h3 data-i18n="sec10_c2_title">A record of governed actions</h3>
              <p data-i18n="sec10_c2_desc">
                Signed approvals and activity logs keep a clear, traceable record of every reviewed change across your workspace.
              </p>
            </article>

            <article className="mboot-control__principle">
              <h3 data-i18n="sec10_c3_title">Each business has its own context</h3>
              <p data-i18n="sec10_c3_desc">
                Every business operates inside its own isolated tenant context with dedicated data, users, roles, and access boundaries.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
