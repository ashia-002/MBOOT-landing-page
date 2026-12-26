export default function FeaturesSection() {
  return (
  <>
    <section
      id="view-features"
      className="hidden pt-24 pb-20 px-4 sm:px-6">
      <div
        className="max-w-6xl mx-auto">
        <div
          className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            onClick={() => { window.switchView('overview') }}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-muted hover:text-ink transition-colors">
            <i
              data-lucide="arrow-left"
              className="w-4 h-4 text-terracotta"></i>
            <span>Back to Overview</span>
          </button>
          <span
            className="text-xs font-mono text-muted">Interactive Architecture Deck · Click any card to flip</span>
        </div>
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-14">
          <div
            className="lg:col-span-6 relative rounded-[28px] overflow-hidden min-h-[380px] sm:min-h-[430px] shadow-soft group">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1100&q=85"
              onError={(event) => { event.currentTarget.src='https://placehold.co/900x700/23201D/F7F3EB?text=MBOOT+Platform' }}
              alt="Modern hospitality and retail workspace"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30"></div>
            <div
              className="relative h-full p-7 sm:p-9 flex flex-col justify-between text-white">
              <div>
                <span
                  className="inline-block text-[11px] font-bold uppercase tracking-widest text-terracotta bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full mb-3">MBOOT PLATFORM CAPABILITIES</span>
                <h1
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] max-w-sm">Inside the MBOOT platform</h1>
              </div>
              <div>
                <div
                  className="flex flex-wrap gap-2 mb-4">
                  <span
                    className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold text-white">Separate Tenant Contexts</span>
                  <span
                    className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold text-white">Signed Approval Controls</span>
                  <span
                    className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold text-white">Connected Business Apps</span>
                  <span
                    className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold text-white">Human Review</span>
                </div>
                <p
                  className="text-xs sm:text-sm text-stone-200 leading-relaxed max-w-md">Six core areas covering the platform, governance, staff workspace, business knowledge, operations and public information pages. Actual availability depends on tenant configuration.</p>
              </div>
            </div>
          </div>
          <div
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <button
              onClick={() => { window.jumpToFeatureCard('A') }}
              className="text-left bg-[#EBF2FC] hover:brightness-[0.98] rounded-[28px] p-6 sm:p-7 flex flex-col justify-between transition-all border border-blue-200/50 group">
              <div
                className="w-10 h-10 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-2xs mb-8 group-hover:scale-105 transition-transform">
                <i
                  data-lucide="layers"
                  className="w-5 h-5"></i>
              </div>
              <div>
                <h2
                  className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">Modular Tenant Core</h2>
                <p
                  className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">Tenant-specific business context, roles, policies and access to enabled applications.</p>
              </div>
            </button>
            <button
              onClick={() => { window.jumpToFeatureCard('B') }}
              className="text-left bg-[#FDF0E8] hover:brightness-[0.98] rounded-[28px] p-6 sm:p-7 flex flex-col justify-between transition-all border border-orange-200/50 group">
              <div
                className="w-10 h-10 rounded-full bg-white text-terracotta flex items-center justify-center shadow-2xs mb-8 group-hover:scale-105 transition-transform">
                <i
                  data-lucide="shield-check"
                  className="w-5 h-5"></i>
              </div>
              <div>
                <h2
                  className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">Signed Governance</h2>
                <p
                  className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">Policy checks, role-based permissions, signed approval mechanisms and human review of agent-proposed changes.</p>
              </div>
            </button>
            <button
              onClick={() => { window.jumpToFeatureCard('E') }}
              className="text-left bg-[#EEF6E8] hover:brightness-[0.98] rounded-[28px] p-6 sm:p-7 flex flex-col justify-between transition-all border border-emerald-200/50 group">
              <div
                className="w-10 h-10 rounded-full bg-white text-emerald-700 flex items-center justify-center shadow-2xs mb-8 group-hover:scale-105 transition-transform">
                <i
                  data-lucide="landmark"
                  className="w-5 h-5"></i>
              </div>
              <div>
                <h2
                  className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">ERPNext Back Office</h2>
                <p
                  className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">ERPNext back-office applications and travel records, configured for the selected tenant.</p>
              </div>
            </button>
            <button
              onClick={() => { window.jumpToFeatureCard('B') }}
              className="text-left bg-[#F2F0FA] hover:brightness-[0.98] rounded-[28px] p-6 sm:p-7 flex flex-col justify-between transition-all border border-indigo-200/50 group">
              <div
                className="w-10 h-10 rounded-full bg-white text-indigo-600 flex items-center justify-center shadow-2xs mb-8 group-hover:scale-105 transition-transform">
                <i
                  data-lucide="wifi-off"
                  className="w-5 h-5"></i>
              </div>
              <div>
                <h2
                  className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">Human Review</h2>
                <p
                  className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">A browser-based workspace for staff, application access, AI assistance and human-reviewed approvals.</p>
              </div>
            </button>
          </div>
        </div>
        <div
          className="pt-4">
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-8 border-b border-stone-300/80">
            <div
              className="flex flex-wrap items-baseline gap-6 sm:gap-10">
              <div
                className="flex flex-col gap-1">
                <h2
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                  Explore
                  <span
                    className="text-terracotta">MBOOT</span>
                </h2>
                <p
                  className="text-sm text-muted">A closer look at the capabilities behind your business workspace.</p>
              </div>
              <div
                className="flex flex-wrap items-center gap-5 sm:gap-7 text-xs sm:text-sm"
                id="feature-filter-pills">
                <button
                  onClick={() => { window.filterFeatures('all') }}
                  data-group="all"
                  className="f-pill pb-2 border-b-2 border-ink font-semibold text-ink transition-all">All capabilities</button>
                <button
                  onClick={() => { window.filterFeatures('platform') }}
                  data-group="platform"
                  className="f-pill pb-2 border-b-2 border-transparent font-medium text-muted hover:text-ink transition-all">Platform & governance</button>
                <button
                  onClick={() => { window.filterFeatures('office') }}
                  data-group="office"
                  className="f-pill pb-2 border-b-2 border-transparent font-medium text-muted hover:text-ink transition-all">Business workspace</button>
              </div>
            </div>
            <div
              className="flex items-center gap-2.5">
              <div
                className="relative flex-1 sm:w-56">
                <i
                  data-lucide="search"
                  className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2"></i>
                <input
                  id="feature-search-input"
                  type="text"
                  onInput={(event) => { window.searchFeatures(event.target.value) }}
                  placeholder="Search capabilities, approvals, travel..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white border border-stone-300 text-xs text-ink placeholder:text-muted focus:outline-none focus:border-terracotta" />
              </div>
              <button
                onClick={() => { window.toggleFlipAllCards() }}
                id="btn-flip-all"
                className="shrink-0 px-3.5 py-1.5 rounded-full bg-white hover:bg-sand border border-stone-300 text-xs font-bold text-ink transition-all">Flip all</button>
            </div>
          </div>
          <div
            id="features-inventory-grid"
            className="capability-card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          </div>
          <div
            id="features-empty-state"
            className="hidden text-center py-16 bg-white rounded-card border border-stone-200 mt-4">
            <p
              className="text-base font-bold text-ink">No matching capabilities found</p>
            <p
              className="text-xs text-muted mt-1">Try clearing your search or viewing all capabilities.</p>
            <button
              onClick={() => { window.resetFeatureFilters() }}
              className="mt-4 px-4 py-2 rounded-full bg-charcoal text-white text-xs font-bold">Reset filters</button>
          </div>
        </div>
        <div
          className="mt-14 bg-charcoal text-white rounded-card p-6 sm:p-7 border border-stone-800 shadow-soft">
          <div
            className="flex items-start gap-3.5">
            <div
              className="w-9 h-9 rounded-xl bg-terracotta/20 text-terracotta flex items-center justify-center shrink-0 mt-0.5">
              <i
                data-lucide="info"
                className="w-5 h-5"></i>
            </div>
            <div>
              <h3
                className="text-sm sm:text-base font-extrabold text-white">Current Rollout & Illustration Transparency</h3>
              <p
                className="mt-1 text-xs sm:text-sm text-stone-300 leading-relaxed">
                We label every capability honestly. While the
                <span
                  className="text-white font-semibold">travel_core</span>
                vertical blueprint, ERPNext gateway, Desk inbox, and signed approval workflow are demonstrated, the following items are currently in active wiring or blueprint stage:
              </p>
              <div
                className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium">
                <span
                  className="px-2.5 py-1 rounded-full bg-white/10 text-amber-300 border border-white/10">Online booking and checkout (Not ready)</span>
                <span
                  className="px-2.5 py-1 rounded-full bg-white/10 text-amber-300 border border-white/10">Live AI response configuration (Deployment verification required)</span>
                <span
                  className="px-2.5 py-1 rounded-full bg-white/10 text-amber-300 border border-white/10">Android native build capture (In progress)</span>
                <span
                  className="px-2.5 py-1 rounded-full bg-white/10 text-amber-300 border border-white/10">TryPost, n8n, Nextcloud, Authentik & LiveKit unified portal wiring</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="mt-10 bg-sand rounded-banner p-8 text-center border border-stone-200/90">
          <h3
            className="text-2xl sm:text-3xl font-extrabold text-ink">Want to see how MBOOT could fit your business?</h3>
          <p
            className="mt-2 text-sm text-muted max-w-xl mx-auto">We scope the capabilities around your business and onboard using relevant menus, price lists, policies or brochures.</p>
          <button
            onClick={() => { window.openModal('booking') }}
            className="mt-5 bg-charcoal hover:bg-stone-800 text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-all shadow-xs">Book a free setup call</button>
        </div>
      </div>
    </section>
  </>
  );
}
