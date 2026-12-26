export default function SecuritySection() {
  return (
  <>
    <section
      id="security"
      className="mboot-control-section hero-scroll-reveal py-16 sm:py-24 px-4 sm:px-6">
      <div
        className="max-w-6xl mx-auto relative">
        <div
          className="mboot-control-glow mboot-control-glow-one"></div>
        <div
          className="mboot-control-glow mboot-control-glow-two"></div>
        <div
          className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div
            className="max-w-2xl">
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#DDA06E] mb-3">
              <span
                className="w-2 h-2 rounded-full bg-[#DDA06E]"></span>
              <span
                data-i18n="sec10_eyebrow">Plain-language safety</span>
            </span>
            <h2
              className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white"
              data-i18n="sec10_title">You stay in control</h2>
            <p
              className="mt-4 text-stone-300 text-base sm:text-lg leading-relaxed max-w-xl"
              data-i18n="sec10_sub">Clear permissions and human review help your team use AI assistance while keeping responsibility for business decisions.</p>
          </div>
          <button
            onClick={() => { window.switchView('features') }}
            className="relative z-10 self-start md:self-auto bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-all flex items-center gap-1.5">
            <span
              data-i18n="sec10_arch_link">Explore full technical architecture</span>
            <i
              data-lucide="arrow-right"
              className="w-4 h-4 text-[#DDA06E]"></i>
          </button>
        </div>
        <div
          className="mboot-control-grid relative z-10">
          <article
            className="mboot-control-card mboot-control-card-dark mboot-control-card-one">
            <div
              className="mboot-control-visual mboot-visual-permissions">
              <div
                className="mboot-visual-topline">
                <span>WORKSPACE POLICY</span>
                <span
                  className="mboot-visual-dot"></span>
              </div>
              <div
                className="mboot-permission-row">
                <span
                  className="mboot-mini-icon">↗</span>
                <span>View business information</span>
                <b>Allowed</b>
              </div>
              <div
                className="mboot-permission-row">
                <span
                  className="mboot-mini-icon">✎</span>
                <span>Prepare a change</span>
                <b>Review</b>
              </div>
              <div
                className="mboot-permission-row">
                <span
                  className="mboot-mini-icon">⌁</span>
                <span>Restricted action</span>
                <b>Limited</b>
              </div>
            </div>
            <div
              className="mboot-control-card-copy">
              <span
                className="mboot-control-index">01 / PERMISSIONS</span>
              <h3
                data-i18n="sec10_c1_title">Your approval limits</h3>
              <p
                data-i18n="sec10_c1_desc">Role permissions and approval policies determine which proposed actions require review. Exact coverage depends on the configured workflow.</p>
            </div>
          </article>
          <article
            className="mboot-control-card mboot-control-card-light mboot-control-card-two">
            <div
              className="mboot-control-visual mboot-visual-approval">
              <div
                className="mboot-approval-window">
                <div
                  className="mboot-approval-heading">
                  <span
                    className="mboot-approval-shield">✓</span>
                  <span>PROPOSED CHANGE</span>
                </div>
                <div
                  className="mboot-approval-line wide"></div>
                <div
                  className="mboot-approval-line"></div>
                <div
                  className="mboot-approval-status">
                  <span></span>
                  Awaiting authorized review
                </div>
                <div
                  className="mboot-approval-actions">
                  <i>Review</i>
                  <i>Approve / Reject</i>
                </div>
              </div>
            </div>
            <div
              className="mboot-control-card-copy">
              <span
                className="mboot-control-index">02 / HUMAN REVIEW</span>
              <h3
                data-i18n="sec10_c4_title">People make the decision</h3>
              <p
                data-i18n="sec10_c4_desc">Supported business changes are presented for an authorized person to review. Approval requirements depend on the action and configured policy.</p>
            </div>
          </article>
          <article
            className="mboot-control-card mboot-control-card-lime mboot-control-card-three">
            <div
              className="mboot-control-visual mboot-visual-record">
              <div
                className="mboot-record-paper">
                <div
                  className="mboot-record-head">
                  <span>ACTIVITY RECORD</span>
                  <span>•••</span>
                </div>
                <div
                  className="mboot-record-entry">
                  <i></i>
                  <span>
                    <b>Proposal prepared</b>
                    <small>Action details recorded</small>
                  </span>
                </div>
                <div
                  className="mboot-record-entry">
                  <i></i>
                  <span>
                    <b>Approval captured</b>
                    <small>Authorized decision</small>
                  </span>
                </div>
                <div
                  className="mboot-record-entry">
                  <i></i>
                  <span>
                    <b>Outcome noted</b>
                    <small>Workflow record</small>
                  </span>
                </div>
              </div>
            </div>
            <div
              className="mboot-control-card-copy">
              <span
                className="mboot-control-index">03 / TRACEABILITY</span>
              <h3
                data-i18n="sec10_c2_title">A record of governed actions</h3>
              <p
                data-i18n="sec10_c2_desc">The platform includes signed approval mechanisms and records for governed actions. Available audit details depend on the connected workflow.</p>
            </div>
          </article>
          <article
            className="mboot-control-card mboot-control-card-dark mboot-control-card-four">
            <div
              className="mboot-control-visual mboot-visual-tenants">
              <div
                className="mboot-tenant-orbit"></div>
              <div
                className="mboot-tenant-box tenant-a">
                <span>01</span>
                <b>Business A</b>
                <small>Private workspace</small>
              </div>
              <div
                className="mboot-tenant-box tenant-b">
                <span>02</span>
                <b>Business B</b>
                <small>Private workspace</small>
              </div>
              <div
                className="mboot-tenant-box tenant-c">
                <span>03</span>
                <b>Business C</b>
                <small>Private workspace</small>
              </div>
            </div>
            <div
              className="mboot-control-card-copy">
              <span
                className="mboot-control-index">04 / TENANT CONTEXT</span>
              <h3
                data-i18n="sec10_c3_title">Each business has its own context</h3>
              <p
                data-i18n="sec10_c3_desc">MBOOT is designed around separate tenant contexts. Isolation and access controls must be verified for each production deployment.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </>
  );
}
