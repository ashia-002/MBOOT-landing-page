export default function SecuritySection() {
  return (
    <section
      id="security"
      className="mboot-control-section hero-scroll-reveal py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto relative">
        <div className="mboot-control-glow mboot-control-glow-one"></div>
        <div className="mboot-control-glow mboot-control-glow-two"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#DDA06E] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#DDA06E]"></span>
              <span data-i18n="sec10_eyebrow">Plain-language safety</span>
            </span>
            <h2
              className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white"
              data-i18n="sec10_title"
            >
              You stay in control
            </h2>
            <p
              className="mt-4 text-stone-300 text-base sm:text-lg leading-relaxed max-w-xl"
              data-i18n="sec10_sub"
            >
              Clear permissions and human review help your team use AI assistance while keeping responsibility for business decisions.
            </p>
          </div>

          <button
            onClick={() => window.switchView('features')}
            className="relative z-10 self-start md:self-auto bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-all flex items-center gap-1.5"
          >
            <span data-i18n="sec10_arch_link">Explore full technical architecture</span>
            <i data-lucide="arrow-right" className="w-4 h-4 text-[#DDA06E]"></i>
          </button>
        </div>

        <div className="mboot-control-grid relative z-10">
          <article className="mboot-control-card mboot-control-card-dark mboot-control-card-one">
            <div className="mboot-control-visual mboot-visual-permissions mboot-visual-image">
              <img
                src="/figure/security-permissions.jpg"
                alt="Workspace permission settings showing allowed, review, and restricted actions"
                className="mboot-security-image"
                loading="lazy"
              />
            </div>
            <div className="mboot-control-card-copy">
              <h3 data-i18n="sec10_c1_title">Your approval limits</h3>
              <p data-i18n="sec10_c1_desc">
                Role permissions and approval policies determine which proposed actions require review. Exact coverage depends on the configured workflow.
              </p>
            </div>
          </article>

          <article className="mboot-control-card mboot-control-card-light mboot-control-card-two">
            <div className="mboot-control-visual mboot-visual-approval mboot-visual-image">
              <img
                src="/figure/security-human-review.jpg"
                alt="A team member reviewing a proposed business change before approval"
                className="mboot-security-image"
                loading="lazy"
              />
            </div>
            <div className="mboot-control-card-copy">
              <h3 data-i18n="sec10_c4_title">People make the decision</h3>
              <p data-i18n="sec10_c4_desc">
                Supported business changes are presented for an authorized person to review. Approval requirements depend on the action and configured policy.
              </p>
            </div>
          </article>

          <article className="mboot-control-card mboot-control-card-lime mboot-control-card-three">
            <div className="mboot-control-visual mboot-visual-record mboot-visual-image">
              <img
                src="/figure/security-traceability.jpg"
                alt="A digital activity log documenting proposals, approvals, and outcomes"
                className="mboot-security-image"
                loading="lazy"
              />
            </div>
            <div className="mboot-control-card-copy">
              <h3 data-i18n="sec10_c2_title">A record of governed actions</h3>
              <p data-i18n="sec10_c2_desc">
                The platform includes signed approval mechanisms and records for governed actions. Available audit details depend on the connected workflow.
              </p>
            </div>
          </article>

          <article className="mboot-control-card mboot-control-card-dark mboot-control-card-four">
            <div className="mboot-control-visual mboot-visual-tenants mboot-visual-image">
              <img
                src="/figure/security-tenant-context.jpg"
                alt="Separate business workspaces represented as independent tenant environments"
                className="mboot-security-image"
                loading="lazy"
              />
            </div>
            <div className="mboot-control-card-copy">
              <h3 data-i18n="sec10_c3_title">Each business has its own context</h3>
              <p data-i18n="sec10_c3_desc">
                MBOOT is designed around separate tenant contexts. Isolation and access controls must be verified for each production deployment.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
