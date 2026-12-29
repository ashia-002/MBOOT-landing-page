import { ERPNextLogo, WhatsAppLogo, MessengerLogo, FacebookLogo } from '../BrandLogos';

export default function ModulesSection() {
  return (
    <section id="modules" className="mboot-section mboot-section--slate mboot-modules" aria-labelledby="modules-title">
      <div className="mboot-container">
        <header className="mboot-modules__heading">
          <h2 id="modules-title" className="mboot-heading-lg" data-i18n="sec6_title">
            One workspace for essential work
          </h2>
          <p className="mboot-lead" data-i18n="sec6_sub">
            MBOOT brings your core workspace, AI orchestration, and connected business applications together in one environment.
          </p>
        </header>

        {/* Layer 1: Architectural Flowchart + Live Command Center Product Widget */}
        <section className="mboot-arch" aria-labelledby="architecture-title">
          <div className="mboot-arch__intro">
            <div className="mboot-arch__intro-copy">
              <h3 id="architecture-title" data-i18n="architecture_title">
                MBOOT Platform: a multi-tenant business environment
              </h3>
              <p data-i18n="architecture_copy">
                Separate business workspaces share platform services while keeping their own context, users, roles, permissions and configuration.
              </p>
            </div>
            <span className="mboot-arch__platform-badge" data-i18n="architecture_platform_label">MBOOT Platform</span>
          </div>

          <div className="mboot-arch__schematic" aria-label="How MBOOT Platform, MBOOT Core, staff workspaces and connected systems relate">
            {/* Tier 1: Isolated Tenant Contexts */}
            <div className="mboot-arch__band mboot-arch__band--tenants">
              <div className="mboot-arch__band-meta">
                <span className="mboot-arch__role" data-i18n="architecture_tenant_step">Business context</span>
                <strong data-i18n="architecture_tenant_name">Tenant workspaces</strong>
                <p data-i18n="architecture_tenant_desc">
                  Business information, people, roles, permissions and settings for each organization, isolated inside its own tenant context.
                </p>
              </div>
              <div className="mboot-arch__tenant-list" aria-label="Tenant workspaces">
                <div className="mboot-arch__tenant-row">
                  <span className="mboot-arch__tenant-name">Inara Holidays</span>
                  <span className="mboot-arch__tenant-meta" data-i18n="arch_tenant_inara">Travel packages, departures, staff roles</span>
                </div>
                <div className="mboot-arch__tenant-row">
                  <span className="mboot-arch__tenant-name">Munchies HQ</span>
                  <span className="mboot-arch__tenant-meta" data-i18n="arch_tenant_munchies">Menus, shift pricing, outlet approvals</span>
                </div>
              </div>
            </div>

            {/* Flow Connector: Tenant workspaces -> MBOOT Core */}
            <div className="mboot-arch__connector mboot-arch__connector--single" aria-hidden="true">
              <span className="mboot-arch__flow-node">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3.5v9M4.75 9.25 8 12.5l3.25-3.25" />
                </svg>
              </span>
            </div>

            {/* Tier 2: Central Focal Layer — MBOOT Core */}
            <div className="mboot-arch__band mboot-arch__band--core">
              <div className="mboot-arch__core-head">
                <div>
                  <span className="mboot-arch__role mboot-arch__role--core" data-i18n="architecture_core_step">
                    Central orchestration &amp; policy layer
                  </span>
                  <strong className="mboot-arch__core-name">MBOOT Core</strong>
                </div>
                <p data-i18n="architecture_core_desc">
                  Internal intelligence and orchestration engine handling memory, retrieval, policy, permissions and integration services.
                </p>
              </div>

              <ul className="mboot-arch__core-ledger" aria-label="MBOOT Core responsibilities">
                <li data-i18n="arch_pill_memory">Memory &amp; context</li>
                <li data-i18n="arch_pill_retrieval">Knowledge retrieval</li>
                <li data-i18n="arch_pill_policy">Policy &amp; permissions</li>
                <li data-i18n="arch_pill_approval">Human approval gate</li>
                <li data-i18n="arch_pill_integrations">Integration services</li>
              </ul>
            </div>

            {/* Flow Connector: MBOOT Core -> Staff experience & Connected external systems */}
            <div className="mboot-arch__connector mboot-arch__connector--branch" aria-hidden="true">
              <span className="mboot-arch__branch-stem"></span>
              <div className="mboot-arch__branch-arms">
                <div className="mboot-arch__branch-arm mboot-arch__branch-arm--left">
                  <span className="mboot-arch__flow-node">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 3.5v9M4.75 9.25 8 12.5l3.25-3.25" />
                    </svg>
                  </span>
                </div>
                <div className="mboot-arch__branch-arm mboot-arch__branch-arm--right">
                  <span className="mboot-arch__flow-node">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 3.5v9M4.75 9.25 8 12.5l3.25-3.25" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            {/* Tier 3: Staff Surfaces (with actual Command Center widget) & Connected External Systems */}
            <div className="mboot-arch__outputs">
              <div className="mboot-arch__output mboot-arch__output--staff">
                <span className="mboot-arch__role" data-i18n="architecture_surface_step">Staff experience</span>

                <div className="mboot-arch__staff-grid">
                  <div className="mboot-arch__surface-copy">
                    <div className="mboot-arch__surface-item">
                      <strong>MBOOT Command Center</strong>
                      <p data-i18n="architecture_command_desc">
                        Browser-based workspace for staff, business context, AI assistance, and approval review.
                      </p>
                    </div>
                    <div className="mboot-arch__surface-item mboot-arch__surface-item--mobile">
                      <strong>MBOOT Mobile</strong>
                      <p data-i18n="architecture_mobile_desc">
                        Mobile companion extending daily workspace access and approvals to your phone.
                      </p>
                    </div>
                  </div>

                  {/* Plausible Dusk Command Center workspace preview */}
                  <div className="mboot-arch-screen" aria-label="Command Center operational view">
                    <div className="mboot-arch-screen__bar">
                      <strong>Command Center</strong>
                      <span>Inara Holidays</span>
                    </div>
                    <div className="mboot-arch-screen__nav" aria-hidden="true">
                      <span>Desk</span>
                      <span className="is-current">Approvals</span>
                      <span>Records</span>
                      <span>ERPNext</span>
                    </div>
                    <div className="mboot-arch-screen__rows">
                      <div className="mboot-arch-screen__row">
                        <div>
                          <span>Cox’s Bazar Group Quote</span>
                          <small>Prepared by MBOOT Core · Travel Policy</small>
                        </div>
                        <span className="mboot-arch-screen__state mboot-arch-screen__state--review">Awaiting review</span>
                      </div>
                      <div className="mboot-arch-screen__row">
                        <div>
                          <span>Departure Seat Allocation</span>
                          <small>Approved by Operations Lead</small>
                        </div>
                        <span className="mboot-arch-screen__state">Synced</span>
                      </div>
                      <div className="mboot-arch-screen__row">
                        <div>
                          <span>Cancellation Terms Reply</span>
                          <small>Cited from Approved Travel Policy</small>
                        </div>
                        <span className="mboot-arch-screen__state">Sent</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mboot-arch__output mboot-arch__output--external">
                <span className="mboot-arch__role" data-i18n="architecture_systems_label">Connected external systems</span>

                <div className="mboot-arch__external-brand">
                  <ERPNextLogo />
                  <div>
                    <strong>ERPNext</strong>
                    <span data-i18n="arch_erp_sub">Back-office records, accounting, stock &amp; POS</span>
                  </div>
                </div>

                <p data-i18n="architecture_systems_copy">
                  Back-office records inform staff work and receive authorized updates directly from your approved MBOOT workflows.
                </p>

                <div className="mboot-arch__channels" aria-label="Connected messaging channels">
                  <span><WhatsAppLogo /> WhatsApp</span>
                  <span><MessengerLogo /> Messenger</span>
                  <span><FacebookLogo /> Facebook</span>
                </div>

                <p className="mboot-arch__external-note" data-i18n="architecture_external_note">
                  External applications keep their own product identities and account ownership inside your workspace.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Layer 2: Unnumbered Ruled Capability Index */}
        <section className="mboot-capabilities-layer" aria-labelledby="capabilities-layer-title">
          <div className="mboot-capabilities-layer__head">
            <div>
              <h3 id="capabilities-layer-title" data-i18n="modules_layer2_title">Capabilities and workspace scope</h3>
              <p data-i18n="modules_layer2_sub">
                Enable the modules your team needs today and expand cleanly as your business grows.
              </p>
            </div>
            <button type="button" onClick={() => window.switchView('features')} className="mboot-text-action mboot-text-action--light">
              <span data-i18n="nav_all_features">Explore capabilities</span>
            </button>
          </div>

          <div className="mboot-module-group">
            <h4 className="mboot-module-group__title" data-i18n="modules_group_core">Core workspace &amp; operations</h4>
            <div className="mboot-module-index" aria-label="Core workspace and operational capabilities">
              <article className="mboot-module-row">
                <div className="mboot-module-row__title">
                  <h5 data-i18n="mod1_title">Customer conversations</h5>
                  <span className="mboot-module-row__tag" data-i18n="mod1_tag">Shared support workspace</span>
                </div>
                <p data-i18n="mod1_desc">
                  Bring customer enquiries and staff conversations into one shared Desk workspace with full context from your business records.
                </p>
              </article>

              <article className="mboot-module-row">
                <div className="mboot-module-row__title">
                  <h5 data-i18n="mod2_title">Business records &amp; travel</h5>
                  <span className="mboot-module-row__tag" data-i18n="mod2_tag">Business operations</span>
                </div>
                <p data-i18n="mod2_desc">
                  Manage orders, travel packages, departures, quotes, and booking records through ERPNext-connected workflows.
                </p>
              </article>

              <article className="mboot-module-row">
                <div className="mboot-module-row__title">
                  <h5 data-i18n="mod3_title">Accounting &amp; inventory</h5>
                  <span className="mboot-module-row__tag" data-i18n="mod3_tag">Connected application</span>
                </div>
                <p data-i18n="mod3_desc">
                  Keep accounting, stock levels, and invoices aligned with ERPNext inside your daily MBOOT business environment.
                </p>
              </article>

              <article className="mboot-module-row">
                <div className="mboot-module-row__title">
                  <h5 data-i18n="mod4_title">Point of sale (POS)</h5>
                  <span className="mboot-module-row__tag" data-i18n="mod4_tag">Retail workflows</span>
                </div>
                <p data-i18n="mod4_desc">
                  Run counter orders, receipts, and daily shift reconciliation connected directly to your back-office inventory and books.
                </p>
              </article>
            </div>
          </div>

          <div className="mboot-module-group">
            <h4 className="mboot-module-group__title" data-i18n="modules_group_extensions">Companion, web &amp; connected channels</h4>
            <div className="mboot-module-index" aria-label="Companion, web presence and connected channels">
              <article className="mboot-module-row">
                <div className="mboot-module-row__title">
                  <h5 data-i18n="mod7_title">MBOOT Mobile</h5>
                  <span className="mboot-module-row__tag" data-i18n="mod7_tag">Mobile companion</span>
                </div>
                <p data-i18n="mod7_desc">
                  Stay connected on the go with mobile access to staff updates, business context, and owner approvals.
                </p>
              </article>

              <article className="mboot-module-row">
                <div className="mboot-module-row__title">
                  <h5 data-i18n="mod5_title">Business website</h5>
                  <span className="mboot-module-row__tag" data-i18n="mod5_tag">Public presence</span>
                </div>
                <p data-i18n="mod5_desc">
                  Present your services, offers, contact details, and help pages online directly from your tenant workspace.
                </p>
              </article>

              <article className="mboot-module-row">
                <div className="mboot-module-row__title">
                  <h5 data-i18n="mod6_title">Social publishing</h5>
                  <span className="mboot-module-row__tag" data-i18n="mod6_tag">Connected channel</span>
                </div>
                <p data-i18n="mod6_desc">
                  Connect TryPost with your business accounts to coordinate announcements and social updates from your workspace.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
