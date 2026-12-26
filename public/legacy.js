
    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    refreshIcons();

    let currentView = 'overview';
    let currentLang = 'en';
    let currentVertical = 'cafe';
    let heroApproved = false;
    let offlineSynced = false;
    let activeFeatureGroup = 'all';
    let featureSearchQuery = '';
    let allCardsFlipped = false;

    // View Switching (Overview Landing Page <-> Complete Features A-L Page)
    function switchView(view) {
      currentView = view;
      const overviewEl = document.getElementById('view-overview');
      const featuresEl = document.getElementById('view-features');
      const btnOverview = document.getElementById('nav-view-overview');
      const btnFeatures = document.getElementById('nav-view-features');
      btnOverview.setAttribute('aria-current', view === 'overview' ? 'page' : 'false');
      btnFeatures.setAttribute('aria-current', view === 'features' ? 'page' : 'false');

      if (view === 'features') {
        overviewEl.classList.add('hidden');
        featuresEl.classList.remove('hidden');
        btnFeatures.className = "px-3 sm:px-3.5 py-1.5 rounded-full bg-charcoal text-white shadow-2xs transition-all flex items-center gap-1.5";
        btnOverview.className = "px-3 sm:px-3.5 py-1.5 rounded-full text-muted hover:text-ink transition-all";
        renderFeaturesInventory();
      } else {
        featuresEl.classList.add('hidden');
        overviewEl.classList.remove('hidden');
        btnOverview.className = "px-3 sm:px-3.5 py-1.5 rounded-full bg-charcoal text-white shadow-2xs transition-all";
        btnFeatures.className = "px-3 sm:px-3.5 py-1.5 rounded-full text-muted hover:text-ink transition-all flex items-center gap-1.5";
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
      refreshIcons();
    }

    // Navigate to an Overview section even if currently viewing Explore capabilities
    function navigateToSection(sectionId) {
      if (currentView !== 'overview') {
        switchView('overview');
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }

    // Complete  Capability details for the MBOOT platform
    const featureCategories = [
      {
        code: "A", group: "platform", eyebrow: "Foundation", shortTitle: "MBOOT Platform",
        title: "MBOOT Platform · Shared foundation",
        subtitle: "Business workspaces, tenant context and enabled applications",
        photo: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
        badge: "Platform Foundation",
        badgeClass: "bg-emerald-500/90 text-white",
        items: [
          { name: "Business-specific workspaces", desc: "MBOOT is designed to keep each organization in its own tenant context, with its own business information, users and enabled applications." },
          { name: "Shared platform services", desc: "A common platform brings the Command Center, agent capabilities and connected business applications into one workspace." },
          { name: "Tenant configuration", desc: "Branding, roles, policies and application access are configured for the organization. The exact setup is confirmed during deployment." },
          { name: "Connected applications", desc: "ERPNext and other separately deployed applications retain their own product names and are connected where the tenant setup supports them." }
        ]
      },
      {
        code: "B", group: "platform", eyebrow: "Governance", shortTitle: "Trust & approvals",
        title: "Trust, permissions and approvals",
        subtitle: "Policy checks, role-based access and human-reviewed actions",
        photo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
        badge: "Human Oversight",
        badgeClass: "bg-terracotta text-white",
        items: [
          { name: "Role-based permissions", desc: "Access is governed by the user's role and the permissions configured for the tenant." },
          { name: "Human approval for agent changes", desc: "The agent can prepare proposed business changes, but writes are held for an authorized person to approve." },
          { name: "Policy and safety checks", desc: "The core includes policy checks, prompt-injection scanning, private-data redaction and tools denied by default." },
          { name: "Signed approvals", desc: "The platform core includes signed approval mechanisms. The exact approval workflow is verified as part of deployment." }
        ]
      },
      {
        code: "C", group: "platform", eyebrow: "Workspace", shortTitle: "Command Center",
        title: "MBOOT Command Center",
        subtitle: "A central workspace for staff, agent access and approvals",
        photo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        badge: "Built · Deployment Checks Required",
        badgeClass: "bg-emerald-500/90 text-white",
        items: [
          { name: "Central workspace", desc: "A browser-based workspace brings tenant navigation, application access and staff tools together." },
          { name: "Approvals list", desc: "Staff can review proposed agent actions that require human approval." },
          { name: "AI assistant for staff", desc: "The MBOOT Agent helps staff work with available business context and records. Its available tools depend on the connected applications." },
          { name: "Voice and Desk entry points", desc: "The Command Center includes Call-now voice and Desk coverage in the documented build. External communication channels still require setup." }
        ]
      },
      {
        code: "D", group: "office", eyebrow: "Knowledge", shortTitle: "Business knowledge",
        title: "Business information and knowledge",
        subtitle: "Use approved business context to support staff answers",
        photo: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
        badge: "Configured Per Pilot",
        badgeClass: "bg-amber-500/90 text-white",
        items: [
          { name: "Business context", desc: "The agent can use information made available through the configured business systems to help staff answer questions." },
          { name: "Knowledge search", desc: "The platform includes a vector database for knowledge search. The source material and retrieval scope must be configured for each business." },
          { name: "Grounded responses", desc: "Responses should be based on available business information; unsupported questions should be handed to staff rather than treated as confirmed facts." }
        ]
      },
      {
        code: "E", group: "office", eyebrow: "Operations", shortTitle: "Business operations",
        title: "Business operations · ERPNext and travel workflows",
        subtitle: "Business records, travel packages, departures and bookings",
        photo: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80",
        badge: "Built · Tenant Setup Required",
        badgeClass: "bg-emerald-500/90 text-white",
        items: [
          { name: "ERPNext back office", desc: "ERPNext provides business records and back-office applications. Available functions depend on the tenant's installed apps and configuration." },
          { name: "Travel operations", desc: "The travel application includes packages, departures and booking records, with a deterministic quote engine and supporting travel documents." },
          { name: "Human-reviewed updates", desc: "Agent-proposed changes to business records are subject to the configured approval process." },
          { name: "No live payment claim", desc: "Payment adapters are sandbox-only. A production payment gateway and a complete online booking-to-payment journey are not currently ready." }
        ]
      },
      {
        code: "F", group: "office", eyebrow: "Web presence", shortTitle: "Business website",
        title: "Public business website",
        subtitle: "Present your services, offers and business information online",
        photo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
        badge: "Website Pages Built",
        badgeClass: "bg-emerald-500/90 text-white",
        items: [
          { name: "Public information pages", desc: "The documented website includes offers, services, contact and help pages." },
          { name: "Tenant-specific content", desc: "The public presence can present the business and its services in the context of the configured tenant." },
          { name: "Online booking and checkout", desc: "A complete customer booking and payment journey is not ready. Do not treat the current website as a live e-commerce checkout." }
        ]
      }
    ];
    function renderFeaturesInventory() {
      const grid = document.getElementById('features-inventory-grid');
      const emptyState = document.getElementById('features-empty-state');
      const q = featureSearchQuery.trim().toLowerCase();

      const filtered = featureCategories.filter(cat => {
        const matchesGroup = activeFeatureGroup === 'all' || cat.group === activeFeatureGroup;
        if (!matchesGroup) return false;
        if (!q) return true;
        const inTitle = cat.title.toLowerCase().includes(q) || cat.shortTitle.toLowerCase().includes(q) || cat.code.toLowerCase() === q;
        const inItems = cat.items.some(it => it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q));
        return inTitle || inItems;
      });

      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
      }

      emptyState.classList.add('hidden');
      grid.innerHTML = filtered.map(cat => {
        const matchingItems = q
          ? cat.items.filter(it => it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || cat.title.toLowerCase().includes(q))
          : cat.items;
        const autoFlipClass = (q.length > 0 || allCardsFlipped) ? 'is-flipped' : '';
        const displayNumber = String(featureCategories.indexOf(cat) + 1).padStart(2, '0');

        return `
          <div id="feature-card-${cat.code}" class="flip-scene capability-card capability-card-${cat.code} ${autoFlipClass}">
            <div class="flip-card-inner">

              <!-- FRONT FACE: compact editorial card inspired by the supplied reference -->
              <div onclick="toggleCardFlip('${cat.code}')" role="button" tabindex="0"
                   onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleCardFlip('${cat.code}')}"
                   aria-label="Explore ${cat.shortTitle}" class="flip-face flip-face-front cursor-pointer group select-none">
                <img
                  src="${cat.photo}"
                  onerror="this.src='https://placehold.co/600x760/23201D/F7F3EB?text=MBOOT'"
                  alt="${cat.title}"
                  class="w-full h-full object-cover object-center"
                />
                <div class="capability-image-wash"></div>
                <div class="capability-card-top">
                  <span class="capability-category">${cat.eyebrow}</span>
                  <span class="capability-arrow" aria-hidden="true">
                    <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                  </span>
                </div>
                <div class="capability-card-copy">
                  <p class="capability-card-index">${displayNumber} <span>/</span> ${cat.eyebrow}</p>
                  <h3 class="module-card-title">${cat.shortTitle}</h3>
                  <p class="module-card-description">${cat.subtitle}</p>
                  <span class="capability-explore-label">Explore <i data-lucide="arrow-up-right" class="w-3 h-3"></i></span>
                </div>
              </div>

              <!-- BACK FACE: detailed capability list; existing flip interaction retained -->
              <div class="flip-face flip-face-back bg-white border border-stone-200/90 p-4 sm:p-5 flex flex-col justify-between">
                <div class="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-stone-200/80 shrink-0">
                  <div>
                    <div class="text-[10px] font-semibold uppercase tracking-[0.12em] text-terracotta">${cat.eyebrow}</div>
                    <h3 class="text-sm sm:text-base font-semibold text-ink leading-snug mt-1.5 tracking-tight">
                      ${cat.title}
                    </h3>
                  </div>
                  <button onclick="toggleCardFlip('${cat.code}')" class="shrink-0 w-8 h-8 rounded-full bg-sand hover:bg-stone-200 text-ink flex items-center justify-center transition-colors" title="Flip back to image" aria-label="Flip back">
                    <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
                  </button>
                </div>

                <div class="overflow-y-auto pr-1 space-y-2.5 flex-1">
                  ${matchingItems.map(item => `
                    <div class="text-xs leading-relaxed flex items-start gap-2 bg-cream/70 rounded-xl p-2.5 border border-stone-200/60">
                      <span class="w-1.5 h-1.5 rounded-full bg-terracotta mt-1.5 shrink-0"></span>
                      <div>
                        <span class="font-bold text-ink">${item.name}.</span>
                        <span class="text-muted"> ${item.desc}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>

                <div class="pt-3 mt-2 border-t border-stone-200/70 flex items-center justify-between text-[11px] shrink-0">
                  <span class="font-semibold text-muted">${cat.items.length} capabilities</span>
                  <button onclick="toggleCardFlip('${cat.code}')" class="font-semibold text-terracotta hover:underline flex items-center gap-1">
                    <span>Back to image</span>
                    <i data-lucide="corner-up-left" class="w-3 h-3"></i>
                  </button>
                </div>
              </div>

            </div>
          </div>
        `;
      }).join('');

      refreshIcons();
    }

    function toggleCardFlip(code) {
      const card = document.getElementById(`feature-card-${code}`);
      if (card) {
        card.classList.toggle('is-flipped');
      }
    }

    function toggleFlipAllCards() {
      allCardsFlipped = !allCardsFlipped;
      const btn = document.getElementById('btn-flip-all');
      btn.textContent = allCardsFlipped ? 'Show photos' : 'Flip all';
      document.querySelectorAll('.flip-scene').forEach(card => {
        if (allCardsFlipped) {
          card.classList.add('is-flipped');
        } else {
          card.classList.remove('is-flipped');
        }
      });
    }

    function jumpToFeatureCard(code) {
      filterFeatures('all');
      setTimeout(() => {
        const card = document.getElementById(`feature-card-${code}`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.classList.add('is-flipped');
        }
      }, 60);
    }

    function filterFeatures(group) {
      activeFeatureGroup = group;
      document.querySelectorAll('.f-pill').forEach(btn => {
        if (btn.getAttribute('data-group') === group) {
          btn.className = "f-pill pb-2 border-b-2 border-ink font-extrabold text-ink transition-all";
        } else {
          btn.className = "f-pill pb-2 border-b-2 border-transparent font-medium text-muted hover:text-ink transition-all";
        }
      });
      renderFeaturesInventory();
    }

    function searchFeatures(val) {
      featureSearchQuery = val;
      renderFeaturesInventory();
    }

    function resetFeatureFilters() {
      featureSearchQuery = '';
      allCardsFlipped = false;
      document.getElementById('btn-flip-all').textContent = 'Flip all';
      document.getElementById('feature-search-input').value = '';
      filterFeatures('all');
    }

    // Plain, owner-to-owner dictionary (EN & Bangla)
    const i18n = {
      en: {
        nav_overview: "Overview",
        nav_menu: "Menu",
        nav_all_features: "Explore capabilities",
        nav_how: "How it works",
        nav_verticals: "Verticals",
        nav_pilot_faq: "Pilot & FAQ",
        cta_primary: "Book a free setup call",
        cta_secondary: "Watch the 2-minute demo",
        hero_pill: "Now onboarding our first 10 founding businesses",
        hero_title_1: "Your business,",
        hero_title_2: "booted.",
        hero_sub: "A business workspace with AI assistance grounded in available records. Your team stays in control of important decisions.",
        v_cafe: "Cafés",
        v_cafe_single: "Café",
        v_restaurant: "Restaurants",
        v_restaurant_single: "Restaurant",
        v_travel: "Travel",
        v_retail: "Retail",
        hero_replay: "Replay example",
        card_approval_label: "Owner Approval",
        btn_tap_sign: "Tap to Sign & Approve",
        receipt_signed: "Example approval completed",
        sec2_title: "Connect your business channels",
        int_website: "Your website",
        sec3_eyebrow: "A more connected way to run business",
        sec3_title: "Your business tools should work together.",
        sec3_body: "Businesses often rely on separate systems for customer conversations, documents, records and daily operations. MBOOT brings business information, AI assistance, staff workflows and connected applications into one workspace—helping teams work with better context and less fragmentation.",
        sec4_title: "From business context to confident decisions.",
        sec4_sub: "MBOOT connects relevant information with AI assistance and supported actions, while keeping people in control of important business decisions.",
        trust1_title: "Understand the business",
        trust1_desc: "The agent retrieves relevant information from business knowledge sources and connected applications configured for your workspace. Staff can review the context behind its responses.",
        trust1_tag: "Business context",
        trust2_title: "Prepare the work",
        trust2_desc: "For supported workflows, the agent can prepare responses and proposed business actions for staff review. Available actions depend on connected systems and configured permissions.",
        trust2_tag: "Prepared actions",
        trust3_title: "Keep people in control",
        trust3_desc: "Permission policies and approval steps help ensure that sensitive or business-changing actions remain under the authority of authorized people.",
        trust3_tag: "Human oversight",
        sec5_title: "From business context to reviewed action",
        sec5_sub: "See how staff use available business information, AI assistance and human review. This is a workflow illustration, not an automated customer journey.",
        sec6_title: "One workspace for essential work",
        sec6_sub: "MBOOT brings the core workspace, AI assistance and connected business applications together. Available capabilities depend on your deployment.",
        mod1_title: "Customer conversations",
        mod1_desc: "Bring staff conversations into a shared support workspace. Customer inboxes and messaging channels are enabled through account and channel configuration.",
        mod2_title: "Business records & travel",
        mod2_desc: "Manage business and travel records through ERPNext-connected workflows. Available processes depend on the configuration of each business workspace.",
        mod3_title: "Accounting & inventory",
        mod3_desc: "Access ERPNext accounting and inventory applications as part of the business environment. Live transaction synchronisation depends on tenant configuration.",
        mod4_title: "Point of sale (POS)",
        mod4_desc: "A POS workflow is documented in the Munchies HQ back-office demo environment. Availability for a live business is confirmed against its deployment.",
        mod5_title: "Business website",
        mod5_desc: "The public site includes business information and offer pages. Live catalogue sync, messaging handoff, booking and checkout require further integration.",
        mod6_title: "Social publishing",
        mod6_desc: "TryPost has a connector in code, but publishing requires an account and owner-provided access. It is not presented as an enabled MBOOT feature.",
        mod7_title: "MBOOT Mobile",
        mod7_desc: "A mobile companion for selected MBOOT workflows. Supported features and availability are confirmed with each release.",
        btn_explore_inventory: "Explore MBOOT capabilities",
        sec7_title: "Start with your business information.",
        sec7_sub: "Share a menu, price list or policy. Together, we confirm what information is in scope and how it will be reviewed before your pilot.",
        sec7_kicker: "Document-first onboarding",
        sec7_step1_title: "Share what you use",
        sec7_step1_desc: "Menu, price list or policy",
        sec7_step2_title: "Review it together",
        sec7_step2_desc: "Agree on the source of truth",
        sec7_step3_title: "Set your pilot scope",
        sec7_step3_desc: "Know what is ready before launch",
        sec7_demo_business: "North End Café · Menu",
        sec7_demo_flag: "Price differs",
        sec7_demo_prompt: "Choose which example source to use:",
        sec7_demo_source_a: "Approved menu",
        sec7_demo_source_b: "Onboarding notes",
        sec7_card_head: "A practical onboarding process",
        sec7_card_body: "Menus, price lists, brochures and policies can be reviewed during setup. Supported document processing and knowledge workflows are confirmed for each pilot.",
        sec8_title: "A mobile companion for MBOOT.",
        sec8_sub: "MBOOT Mobile extends selected platform experiences to a phone. Supported features and availability are confirmed with each release.",
        sec8_card_head: "Pilot scope is confirmed before launch",
        sec8_card_body: "Offline order capture, field-device pairing and later synchronisation are not currently offered as verified production capabilities.",
        btn_test_offline: "Replay illustrative preview",
        sec9_title: "Configured around your business",
        sec9_sub: "Language, currency, customer channels and operational workflows depend on the connected applications and the agreed deployment.",
        loc1_title: "Language-aware experience",
        loc1_desc: "The interface includes language-aware elements. Supported languages and AI response behaviour are confirmed for the selected deployment.",
        loc2_title: "Customer communication integrations",
        loc2_desc: "WhatsApp is not connected by default. Messaging channels, inbox routing and customer handoff require account setup and integration testing.",
        loc3_title: "Business-specific settings",
        loc3_desc: "Currency, business hours, roles and workflows are configured according to the tenant and connected back-office application.",
        sec10_eyebrow: "Plain-language safety",
        sec10_title: "You stay in control",
        sec10_sub: "Clear permissions and human review help your team use AI assistance while keeping responsibility for business decisions.",
        sec10_arch_link: "Explore full technical architecture",
        sec10_c1_title: "Your approval limits",
        sec10_c1_desc: "Role permissions and approval policies determine which proposed actions require review. Exact coverage depends on the configured workflow.",
        sec10_c2_title: "A record of every action",
        sec10_c2_desc: "The platform includes signed approval mechanisms and records for governed actions. The available audit details depend on the connected workflow.",
        sec10_c3_title: "Each business's data kept separate",
        sec10_c3_desc: "MBOOT is designed around separate tenant contexts. Isolation and access controls must be verified for each production deployment.",
        sec11_title: "Hi, I'm Quazi.",
        sec11_p1: "I built MBOOT to bring business information, staff workflows and AI assistance together without taking important decisions away from the people running the business.",
        sec11_p2: "MBOOT helps staff work with available business context and keeps proposed changes subject to human review. Integrations and live workflows are agreed and verified during each pilot.",
        sec11_stat1: "Owner sign-off on money moves",
        sec11_stat2: "Founding pilot cohort open now",
        sec11_role: "Founder, MBOOT · Dhaka",
        sec11_link: "Talk directly with me",
        sec12_title: "Start with a focused MBOOT pilot",
        sec12_sub: "We will agree on your business needs, connect the required applications and verify a focused set of workflows before expanding the scope.",
        faq_heading: "Common questions from owners",
        faq1_q: "Which features are available today?",
        faq1_a: "The Command Center and core agent capabilities are built. ERPNext travel records and public information pages exist in the documented environment. Integrations, tenant configuration and live workflows must be checked before a pilot.",
        faq2_q: "Can customers order and pay directly through the website?",
        faq2_a: "Not as a complete online journey today. The booking route is missing and a production payment gateway is not connected. Payment adapters are sandbox-only.",
        faq3_q: "Is WhatsApp or the customer inbox connected?",
        faq3_a: "No. Chat and WhatsApp inboxes still need real setup, and WhatsApp is not connected. Channel availability depends on account access and integration work.",
        faq4_q: "Can the AI change business records by itself?",
        faq4_a: "The agent is designed to prepare proposed changes for human review. An authorized person must approve agent business writes. Exact approval coverage depends on the configured workflow.",
        faq5_q: "Are mobile, offline and marketing automation features ready?",
        faq5_a: "No. Field-device pairing and production bundle signing are pending, reactive marketing workflows are templates whose runtime has not been verified, and social publishing needs account access. Do not treat these as ready production features.",
        sec3_statement_title: "One connected business environment.",
        sec3_stat1: "Workspace for business information and daily work",
        sec3_stat2: "Important decisions stay with authorized people",
        sec2_sub: "Bring customer conversations, social touchpoints and business systems into a more connected workflow.",
        sec2_note: "Available channels and integrations are configured with your accounts and agreed pilot scope.",
        mod1_tag: "Shared support workspace",
        mod2_tag: "Business operations",
        mod3_tag: "Connected application",
        mod4_tag: "Retail workflows",
        mod7_tag: "Mobile companion",
        sec10_c1_title: "Your approval limits",
        sec10_c1_desc: "Role permissions and approval policies determine which proposed actions require review. Exact coverage depends on the configured workflow.",
        sec10_c2_title: "A record of governed actions",
        sec10_c2_desc: "The platform includes signed approval mechanisms and records for governed actions. Available audit details depend on the connected workflow.",
        sec10_c3_title: "Each business has its own context",
        sec10_c3_desc: "MBOOT is designed around separate tenant contexts. Isolation and access controls must be verified for each production deployment.",
        sec10_c4_title: "People make the decision",
        sec10_c4_desc: "Supported business changes are presented for an authorized person to review. Approval requirements depend on the action and configured policy.",},
      bn: {
        nav_overview: "ওভারভিউ",
        nav_menu: "মেনু",
        nav_all_features: "প্ল্যাটফর্ম মডিউল",
        nav_how: "কীভাবে কাজ করে",
        nav_verticals: "ব্যবসার ধরন",
        nav_pilot_faq: "পাইলট ও প্রশ্নোত্তর",
        cta_primary: "ফ্রি সেটআপ কল বুক করুন",
        cta_secondary: "২ মিনিটের ডেমো দেখুন",
        hero_pill: "প্রথম ১০টি প্রতিষ্ঠাতা ব্যবসার অনবোর্ডিং চলছে",
        hero_title_1: "আপনার ব্যবসা,",
        hero_title_2: "বুটেড।",
        hero_sub: "ব্যবসার তথ্য ও সংযুক্ত রেকর্ডের ভিত্তিতে AI সহায়তাসহ একটি কর্মক্ষেত্র। গুরুত্বপূর্ণ সিদ্ধান্তের নিয়ন্ত্রণ থাকবে আপনার টিমের হাতে।",
        v_cafe: "ক্যাফে",
        v_cafe_single: "ক্যাফে",
        v_restaurant: "রেস্টুরেন্ট",
        v_restaurant_single: "রেস্টুরেন্ট",
        v_travel: "ট্রাভেল",
        v_retail: "রিটেইল",
        hero_replay: "আবার দেখুন",
        card_approval_label: "মালিকের অনুমোদন",
        btn_tap_sign: "ট্যাপ করে স্বাক্ষর ও অনুমোদন দিন",
        receipt_signed: "স্বাক্ষরিত রসিদ তৈরি হয়েছে",
        sec2_title: "আপনার ব্যবসার যোগাযোগমাধ্যম যুক্ত করুন",
        int_website: "আপনার ওয়েবসাইট",
        sec3_eyebrow: "ব্যবসা পরিচালনার আরও সংযুক্ত পদ্ধতি",
        sec3_title: "আপনার ব্যবসার টুলগুলো একসঙ্গে কাজ করা উচিত।",
        sec3_body: "অনেক ব্যবসায় গ্রাহকের কথোপকথন, নথি, রেকর্ড ও দৈনন্দিন কাজের জন্য আলাদা আলাদা সিস্টেম ব্যবহার করা হয়। MBOOT ব্যবসার তথ্য, AI সহায়তা, কর্মীদের কাজের ধারা এবং সংযুক্ত অ্যাপ্লিকেশনকে একটি কর্মক্ষেত্রে আনে—যাতে দলগুলো আরও প্রাসঙ্গিক তথ্য নিয়ে কম বিচ্ছিন্নতার মধ্যে কাজ করতে পারে।",
        sec4_title: "ব্যবসার প্রেক্ষাপট থেকে আত্মবিশ্বাসী সিদ্ধান্তে।",
        sec4_sub: "MBOOT প্রাসঙ্গিক তথ্য, AI সহায়তা এবং সমর্থিত কাজকে একত্র করে—গুরুত্বপূর্ণ ব্যবসায়িক সিদ্ধান্তের নিয়ন্ত্রণ মানুষের হাতেই রাখে।",
        trust1_title: "ব্যবসাকে বুঝুন",
        trust1_desc: "এজেন্ট আপনার কর্মক্ষেত্রে কনফিগার করা ব্যবসায়িক জ্ঞানভান্ডার ও সংযুক্ত অ্যাপ্লিকেশন থেকে প্রাসঙ্গিক তথ্য সংগ্রহ করে। কর্মীরা উত্তরের পেছনের তথ্যের প্রেক্ষাপট যাচাই করতে পারেন।",
        trust1_tag: "ব্যবসার প্রেক্ষাপট",
        trust2_title: "কাজের প্রস্তুতি নিন",
        trust2_desc: "সমর্থিত ওয়ার্কফ্লোতে এজেন্ট কর্মীদের পর্যালোচনার জন্য উত্তর ও প্রস্তাবিত ব্যবসায়িক কাজ প্রস্তুত করতে পারে। কী করা যাবে তা সংযুক্ত সিস্টেম ও নির্ধারিত অনুমতির ওপর নির্ভর করে।",
        trust2_tag: "প্রস্তুতকৃত কাজ",
        trust3_title: "নিয়ন্ত্রণ থাকুক মানুষের হাতে",
        trust3_desc: "অনুমতি নীতি ও অনুমোদন ধাপ নিশ্চিত করতে সহায়তা করে, যাতে সংবেদনশীল বা ব্যবসায়িক পরিবর্তনকারী কাজ অনুমোদিত ব্যক্তিদের কর্তৃত্বেই থাকে।",
        trust3_tag: "মানব তত্ত্বাবধান",
        sec5_title: "ব্যবসার তথ্য থেকে পর্যালোচিত সিদ্ধান্ত",
        sec5_sub: "কর্মীরা কীভাবে উপলব্ধ ব্যবসায়িক তথ্য, AI সহায়তা ও মানব পর্যালোচনা ব্যবহার করেন তা দেখুন। এটি একটি উদাহরণ, স্বয়ংক্রিয় গ্রাহক-যাত্রা নয়।",
        sec6_title: "প্রয়োজনীয় কাজের জন্য একটি কর্মক্ষেত্র",
        sec6_sub: "MBOOT মূল কর্মক্ষেত্র, AI সহায়তা এবং সংযুক্ত ব্যবসায়িক অ্যাপ্লিকেশনকে একত্র করে। সুবিধা ডিপ্লয়মেন্ট অনুযায়ী নির্ধারিত হয়।",
        mod1_title: "গ্রাহক কথোপকথন",
        mod1_desc: "কর্মীদের কথোপকথন একটি সমন্বিত সাপোর্ট কর্মক্ষেত্রে আনুন। গ্রাহক ইনবক্স ও মেসেজিং চ্যানেল অ্যাকাউন্ট এবং চ্যানেল কনফিগারেশনের মাধ্যমে চালু করা হয়।",
        mod2_title: "ব্যবসায়িক রেকর্ড ও ট্রাভেল",
        mod2_desc: "ERPNext-সংযুক্ত কর্মপ্রবাহের মাধ্যমে ব্যবসায়িক ও ট্রাভেল রেকর্ড পরিচালনা করুন। উপলভ্য প্রক্রিয়া প্রতিটি ব্যবসায়িক কর্মক্ষেত্রের কনফিগারেশনের ওপর নির্ভর করে।",
        mod3_title: "হিসাব ও ইনভেন্টরি",
        mod3_desc: "ব্যবসায়িক পরিবেশের অংশ হিসেবে ERPNext-এর হিসাবরক্ষণ ও ইনভেন্টরি অ্যাপ্লিকেশন ব্যবহার করুন। লাইভ লেনদেনের সমন্বয় টেন্যান্ট কনফিগারেশনের ওপর নির্ভর করে।",
        mod4_title: "পয়েন্ট অব সেল (POS)",
        mod4_desc: "Munchies HQ-এর ব্যাক-অফিস ডেমো পরিবেশে POS কর্মপ্রবাহ নথিভুক্ত রয়েছে। লাইভ ব্যবসায় এর ব্যবহার ডিপ্লয়মেন্ট অনুযায়ী নিশ্চিত করা হবে।",
        mod5_title: "ব্যবসায়িক ওয়েবসাইট",
        mod5_desc: "পাবলিক সাইটে ব্যবসার তথ্য ও অফার পেজ রয়েছে। লাইভ ক্যাটালগ, মেসেজিং, বুকিং ও চেকআউটের জন্য আরও ইন্টিগ্রেশন প্রয়োজন।",
        mod6_title: "সোশ্যাল পাবলিশিং",
        mod6_desc: "TryPost-এর কানেক্টর কোডে রয়েছে, তবে পোস্ট করতে অ্যাকাউন্ট ও মালিকের দেওয়া অ্যাক্সেস দরকার। এটিকে এখনই চালু MBOOT ফিচার হিসেবে দেখানো হচ্ছে না।",
        mod7_title: "MBOOT Mobile",
        mod7_desc: "MBOOT-এর নির্বাচিত কর্মপ্রবাহের জন্য একটি মোবাইল সহচর অ্যাপ। প্রতিটি রিলিজ অনুযায়ী সমর্থিত সুবিধা ও প্রাপ্যতা নিশ্চিত করা হবে।",
        btn_explore_inventory: "মূল প্ল্যাটফর্ম মডিউল দেখুন",
        sec7_title: "আপনার ব্যবসার তথ্য দিয়ে শুরু করুন।",
        sec7_sub: "মেনু, মূল্যতালিকা বা নীতিমালা শেয়ার করুন। পাইলটের আগে কোন তথ্য ব্যবহার হবে এবং কীভাবে পর্যালোচনা হবে, তা আমরা একসঙ্গে ঠিক করব।",
        sec7_kicker: "নথি দিয়ে অনবোর্ডিং",
        sec7_step1_title: "আপনার ব্যবহৃত নথি দিন",
        sec7_step1_desc: "মেনু, মূল্যতালিকা বা নীতিমালা",
        sec7_step2_title: "একসঙ্গে পর্যালোচনা করুন",
        sec7_step2_desc: "কোন তথ্যটি নির্ভরযোগ্য তা ঠিক করুন",
        sec7_step3_title: "পাইলটের পরিধি ঠিক করুন",
        sec7_step3_desc: "শুরুর আগে প্রস্তুত বিষয়গুলো জেনে নিন",
        sec7_demo_business: "নর্থ এন্ড ক্যাফে · মেনু",
        sec7_demo_flag: "দামে অমিল",
        sec7_demo_prompt: "কোন নমুনা তথ্যটি ব্যবহার করবেন:",
        sec7_demo_source_a: "অনুমোদিত মেনু",
        sec7_demo_source_b: "অনবোর্ডিং নোট",
        sec7_card_head: "বাস্তবসম্মত অনবোর্ডিং প্রক্রিয়া",
        sec7_card_body: "সেটআপের সময় মেনু, মূল্যতালিকা, ব্রোশিওর ও নীতিমালা পর্যালোচনা করা যেতে পারে। কোন ডকুমেন্ট প্রক্রিয়াকরণ ও নলেজ ওয়ার্কফ্লো সমর্থিত তা পাইলট অনুযায়ী নিশ্চিত করা হবে।",
        sec8_title: "MBOOT-এর জন্য একটি মোবাইল সহচর অভিজ্ঞতা।",
        sec8_sub: "MBOOT Mobile প্ল্যাটফর্মের নির্বাচিত অভিজ্ঞতাগুলো মোবাইলে নিয়ে আসে। প্রতিটি রিলিজ অনুযায়ী সমর্থিত সুবিধা ও প্রাপ্যতা নিশ্চিত করা হবে।",
        sec8_card_head: "লঞ্চের আগে পাইলটের পরিধি নিশ্চিত",
        sec8_card_body: "অফলাইন অর্ডার, ফিল্ড-ডিভাইস পেয়ারিং এবং পরে সিঙ্ক করার সুবিধা এখনো যাচাইকৃত প্রোডাকশন সক্ষমতা হিসেবে দেওয়া হচ্ছে না।",
        btn_test_offline: "উদাহরণটি আবার দেখুন",
        sec9_title: "আপনার ব্যবসা অনুযায়ী কনফিগার",
        sec9_sub: "ভাষা, মুদ্রা, গ্রাহক চ্যানেল ও কাজের ধারা সংযুক্ত অ্যাপ্লিকেশন এবং নির্ধারিত ডিপ্লয়মেন্টের ওপর নির্ভর করে।",
        loc1_title: "ভাষা-সচেতন অভিজ্ঞতা",
        loc1_desc: "ইন্টারফেসে ভাষা-সচেতন উপাদান রয়েছে। নির্বাচিত ডিপ্লয়মেন্টে কোন ভাষা ও AI উত্তর সমর্থিত তা নিশ্চিত করা হবে।",
        loc2_title: "গ্রাহক যোগাযোগ ইন্টিগ্রেশন",
        loc2_desc: "WhatsApp ডিফল্টভাবে সংযুক্ত নয়। মেসেজিং চ্যানেল, ইনবক্স রাউটিং ও গ্রাহক হ্যান্ডঅফের জন্য অ্যাকাউন্ট সেটআপ ও পরীক্ষা প্রয়োজন।",
        loc3_title: "ব্যবসাভিত্তিক সেটিংস",
        loc3_desc: "মুদ্রা, ব্যবসার সময়, ভূমিকা ও কাজের ধারা টেন্যান্ট এবং সংযুক্ত ব্যাক-অফিস অ্যাপ অনুযায়ী কনফিগার করা হয়।",
        sec10_eyebrow: "সহজ ভাষায় নিরাপত্তা",
        sec10_title: "নিয়ন্ত্রণ থাকুক আপনার হাতেই",
        sec10_sub: "স্পষ্ট অনুমতি ও মানব পর্যালোচনা টিমকে AI ব্যবহার করতে সাহায্য করে, তবে ব্যবসায়িক সিদ্ধান্তের দায়িত্ব মানুষের কাছেই থাকে।",
        sec10_arch_link: "সম্পূর্ণ টেকনিক্যাল আর্কিটেকচার দেখুন",
        sec10_c1_title: "আপনার অনুমোদনের সীমা",
        sec10_c1_desc: "কোন প্রস্তাবিত কাজ পর্যালোচনা দরকার তা ভূমিকা ও অনুমোদন নীতিমালা নির্ধারণ করে। নির্দিষ্ট কভারেজ কনফিগার করা ওয়ার্কফ্লোর ওপর নির্ভর করে।",
        sec10_c2_title: "প্রতিটি কাজের রেকর্ড",
        sec10_c2_desc: "প্ল্যাটফর্মে নিয়ন্ত্রিত কাজের জন্য স্বাক্ষরিত অনুমোদন ও রেকর্ড রাখার ব্যবস্থা রয়েছে। সংযুক্ত ওয়ার্কফ্লো অনুযায়ী অডিটের তথ্য ভিন্ন হতে পারে।",
        sec10_c3_title: "প্রতিটি ব্যবসার তথ্য আলাদা রাখা হয়",
        sec10_c3_desc: "MBOOT আলাদা টেন্যান্ট প্রসঙ্গ ধরে তৈরি। প্রতিটি প্রোডাকশন ডিপ্লয়মেন্টে আইসোলেশন ও অ্যাক্সেস কন্ট্রোল যাচাই করতে হবে।",
        sec11_title: "হ্যালো, আমি কাজী।",
        sec11_p1: "ব্যবসার তথ্য, কর্মীদের কাজ এবং AI সহায়তাকে একত্র করতে MBOOT তৈরি করেছি—যাতে ব্যবসা পরিচালনার গুরুত্বপূর্ণ সিদ্ধান্তের নিয়ন্ত্রণ আপনার হাতেই থাকে।",
        sec11_p2: "MBOOT কর্মীদের উপলব্ধ ব্যবসায়িক তথ্য নিয়ে কাজ করতে সাহায্য করে এবং প্রস্তাবিত পরিবর্তন মানব পর্যালোচনার অধীনে রাখে। প্রতিটি পাইলটে ইন্টিগ্রেশন ও লাইভ ওয়ার্কফ্লো নির্ধারণ ও যাচাই করা হয়।",
        sec11_stat1: "টাকার লেনদেনে মালিকের স্বাক্ষর",
        sec11_stat2: "প্রতিষ্ঠাতা পাইলট ব্যাচ চলছে",
        sec11_role: "প্রতিষ্ঠাতা, MBOOT · ঢাকা",
        sec11_link: "সরাসরি কথা বলুন",
        sec12_title: "একটি নির্দিষ্ট MBOOT পাইলট দিয়ে শুরু করুন",
        sec12_sub: "ব্যবসার প্রয়োজন নির্ধারণ, প্রয়োজনীয় অ্যাপ সংযোগ এবং সীমিত কিছু ওয়ার্কফ্লো যাচাই করে তারপর পরিধি বাড়ানো হবে।",
        faq_heading: "ব্যবসা মালিকদের সাধারণ প্রশ্ন",
        faq1_q: "আজ কোন ফিচারগুলো ব্যবহারযোগ্য?",
        faq1_a: "Command Center ও মূল agent সক্ষমতা তৈরি আছে। ডকুমেন্টেড পরিবেশে ERPNext ট্রাভেল রেকর্ড এবং পাবলিক তথ্যের পেজ রয়েছে। পাইলটের আগে ইন্টিগ্রেশন, টেন্যান্ট কনফিগারেশন ও লাইভ ওয়ার্কফ্লো যাচাই করতে হবে।",
        faq2_q: "ওয়েবসাইট থেকেই কি গ্রাহক বুকিং ও পেমেন্ট করতে পারবেন?",
        faq2_a: "সম্পূর্ণ অনলাইন প্রক্রিয়া এখনো সম্ভব নয়। বুকিং রুট অনুপস্থিত এবং প্রোডাকশন পেমেন্ট গেটওয়ে সংযুক্ত নয়। পেমেন্ট অ্যাডাপ্টারগুলো শুধু স্যান্ডবক্সে কাজ করে।",
        faq3_q: "WhatsApp বা গ্রাহক ইনবক্স কি সংযুক্ত?",
        faq3_a: "না। চ্যাট ও WhatsApp ইনবক্সের বাস্তব সেটআপ এখনো বাকি এবং WhatsApp সংযুক্ত নয়। চ্যানেলের ব্যবহার অ্যাকাউন্ট অ্যাক্সেস ও ইন্টিগ্রেশনের ওপর নির্ভর করে।",
        faq4_q: "AI কি নিজে ব্যবসায়িক রেকর্ড পরিবর্তন করতে পারে?",
        faq4_a: "Agent প্রস্তাবিত পরিবর্তন মানব পর্যালোচনার জন্য প্রস্তুত করে। ব্যবসায়িক রেকর্ডে Agent-এর পরিবর্তন অনুমোদিত ব্যক্তিকে অনুমোদন করতে হয়। নির্দিষ্ট নিয়ম কনফিগার করা ওয়ার্কফ্লোর ওপর নির্ভর করে।",
        faq5_q: "মোবাইল, অফলাইন ও মার্কেটিং অটোমেশন কি প্রস্তুত?",
        faq5_a: "না। ফিল্ড-ডিভাইস পেয়ারিং ও প্রোডাকশন বান্ডল সাইনিং বাকি, রিঅ্যাক্টিভ মার্কেটিং ওয়ার্কফ্লোর রানটাইম যাচাই হয়নি এবং সোশ্যাল পাবলিশিংয়ের জন্য অ্যাকাউন্ট অ্যাক্সেস দরকার। এগুলোকে প্রস্তুত প্রোডাকশন ফিচার হিসেবে ধরবেন না।",
        sec3_statement_title: "একটি সংযুক্ত ব্যবসায়িক পরিবেশ।",
        sec3_stat1: "ব্যবসার তথ্য ও দৈনন্দিন কাজের জন্য একটি কর্মক্ষেত্র",
        sec3_stat2: "গুরুত্বপূর্ণ সিদ্ধান্ত অনুমোদিত ব্যক্তিরাই নেন",
        sec2_sub: "গ্রাহকের কথোপকথন, সোশ্যাল মিডিয়া এবং ব্যবসায়িক সিস্টেমকে আরও সংযুক্ত কর্মপ্রবাহে আনুন।",
        sec2_note: "উপলভ্য চ্যানেল ও ইন্টিগ্রেশন আপনার অ্যাকাউন্ট এবং সম্মত পাইলট পরিধি অনুযায়ী কনফিগার করা হবে।",
        mod1_tag: "সমন্বিত সাপোর্ট কর্মক্ষেত্র",
        mod2_tag: "ব্যবসায়িক কার্যক্রম",
        mod3_tag: "সংযুক্ত অ্যাপ্লিকেশন",
        mod4_tag: "রিটেইল কার্যপ্রবাহ",
        mod7_tag: "মোবাইল সহচর অ্যাপ",
        sec10_c1_title: "আপনার অনুমোদনের সীমা",
        sec10_c1_desc: "ভূমিকা ও অনুমোদন নীতিমালা নির্ধারণ করে কোন প্রস্তাবিত কাজ পর্যালোচনা দরকার। নির্দিষ্ট কভারেজ কনফিগার করা ওয়ার্কফ্লোর ওপর নির্ভর করে।",
        sec10_c2_title: "নিয়ন্ত্রিত কাজের রেকর্ড",
        sec10_c2_desc: "প্ল্যাটফর্মে নিয়ন্ত্রিত কাজের জন্য স্বাক্ষরিত অনুমোদন ও রেকর্ড রাখার ব্যবস্থা রয়েছে। অডিটের তথ্য সংযুক্ত ওয়ার্কফ্লো অনুযায়ী ভিন্ন হতে পারে।",
        sec10_c3_title: "প্রতিটি ব্যবসার নিজস্ব প্রেক্ষাপট",
        sec10_c3_desc: "MBOOT আলাদা টেন্যান্ট প্রসঙ্গ ধরে তৈরি। প্রতিটি প্রোডাকশন ডিপ্লয়মেন্টে আইসোলেশন ও অ্যাক্সেস কন্ট্রোল যাচাই করতে হবে।",
        sec10_c4_title: "সিদ্ধান্ত নেন মানুষ",
        sec10_c4_desc: "সমর্থিত ব্যবসায়িক পরিবর্তন অনুমোদিত ব্যক্তির পর্যালোচনার জন্য উপস্থাপন করা হয়। অনুমোদনের প্রয়োজনীয়তা কাজ ও কনফিগার করা নীতির ওপর নির্ভর করে।",}
    };

    // Vertical-Specific Hero Scenarios
    const verticalScenarios = {
      cafe: {
        badge: "Illustrative café staff workflow",
        custName: "Example staff question",
        custTime: "Illustrative preview · Not connected",
        custMsg: "“Can you confirm the current menu information for this item?”",
        botReply: "Example response: MBOOT can help staff work with business information available in the configured workspace.",
        sourceDoc: "Example source: approved business information",
        appTitle: "Review a proposed change",
        appDesc: "An authorized person reviews proposed business changes before they are written to connected records.",
        diffOld: "Current record",
        diffNew: "Proposed update",
        diffRecord: "Illustrative only · No live record",
        receiptNote: "Illustrative interaction only — no live transaction or business record was created."
      },
      restaurant: {
        badge: "Illustrative restaurant staff workflow",
        custName: "Example staff question",
        custTime: "Illustrative preview · Not connected",
        custMsg: "“Where can I verify the current service and pricing information?”",
        botReply: "Example response: staff can check the available source information before responding.",
        sourceDoc: "Example source: configured business information",
        appTitle: "Review a proposed update",
        appDesc: "The approval process depends on the connected application and configured tenant policy.",
        diffOld: "Existing information",
        diffNew: "Proposed change",
        diffRecord: "Illustrative only · No live record",
        receiptNote: "Illustrative interaction only — no live transaction or business record was created."
      },
      travel: {
        badge: "Illustrative travel staff workflow",
        custName: "Example staff question",
        custTime: "Illustrative preview · Not connected",
        custMsg: "“Can you help me check the package and departure details?”",
        botReply: "Example response: staff can use available travel records and verify details in the source application.",
        sourceDoc: "Example source: travel business records",
        appTitle: "Review a proposed booking update",
        appDesc: "Booking and payment completion remain staff-managed; production payment integration is not ready.",
        diffOld: "Existing booking data",
        diffNew: "Proposed update",
        diffRecord: "Illustrative only · No live booking",
        receiptNote: "Illustrative interaction only — no live booking, payment or voucher was created."
      },
      retail: {
        badge: "Illustrative retail staff workflow",
        custName: "Example staff question",
        custTime: "Illustrative preview · Not connected",
        custMsg: "“Where can I check the current product and return information?”",
        botReply: "Example response: staff can review the available business information and handle the request.",
        sourceDoc: "Example source: configured business information",
        appTitle: "Review a proposed record change",
        appDesc: "Any supported agent write remains subject to the configured human approval process.",
        diffOld: "Existing record",
        diffNew: "Proposed update",
        diffRecord: "Illustrative only · No live record",
        receiptNote: "Illustrative interaction only — no live transaction or business record was created."
      }
    };

    // 6-Step Journey Data per Vertical
    const journeyData = {
      cafe: [
        { step: "1. Business context", title: "Provide information", desc: "The business shares approved menus, policies or service information during setup." },
        { step: "2. Staff request", title: "Ask the assistant", desc: "A staff member asks a question using the available business context." },
        { step: "3. Review sources", title: "Check the answer", desc: "The team reviews the information and confirms whether it answers the request." },
        { step: "4. Prepare a change", title: "Draft for review", desc: "Where supported, the assistant can prepare a proposed change for an authorized person." },
        { step: "5. Human decision", title: "Approve or reject", desc: "The authorized staff member decides whether the proposed action should proceed." },
        { step: "6. Record outcome", title: "Keep the team informed", desc: "The team checks the connected business record and completes any remaining manual steps." }
      ],
      restaurant: [
        { step: "1. Business context", title: "Share service details", desc: "Add the approved service, menu and operating information relevant to the tenant." },
        { step: "2. Staff request", title: "Ask the assistant", desc: "Staff use the Command Center to ask questions about available business information." },
        { step: "3. Review sources", title: "Verify the details", desc: "Staff check the source information before responding to a customer." },
        { step: "4. Prepare a change", title: "Stage a proposal", desc: "Supported agent actions are prepared for review rather than applied automatically." },
        { step: "5. Human decision", title: "Keep approval in hand", desc: "An authorized person reviews and approves or rejects the proposed change." },
        { step: "6. Record outcome", title: "Confirm the result", desc: "Staff verify the result in the connected application. Channel and POS setup are deployment-specific." }
      ],
      travel: [
        { step: "1. Business context", title: "Add travel records", desc: "The travel application contains package, departure and booking records." },
        { step: "2. Staff request", title: "Ask about a booking", desc: "Staff use the assistant to work with information available in connected business systems." },
        { step: "3. Review sources", title: "Check the details", desc: "Staff verify package, departure and booking information in the source application." },
        { step: "4. Prepare a change", title: "Prepare a proposal", desc: "Where supported, a proposed update is staged for an authorized staff member." },
        { step: "5. Human decision", title: "Approve or reject", desc: "Business changes remain subject to the configured human approval process." },
        { step: "6. Record outcome", title: "Complete staff steps", desc: "Staff verify the booking record and handle payment or customer follow-up separately." }
      ]
    };

    function setLanguage(lang) {
      currentLang = lang;
      const btnEn = document.getElementById('btn-lang-en');
      const btnBn = document.getElementById('btn-lang-bn');

      if (lang === 'en') {
        btnEn.className = "px-2.5 py-1 rounded-full bg-white text-ink shadow-xs transition-all";
        btnBn.className = "px-2.5 py-1 rounded-full text-muted hover:text-ink transition-all";
      } else {
        btnBn.className = "px-2.5 py-1 rounded-full bg-white text-ink shadow-xs transition-all";
        btnEn.className = "px-2.5 py-1 rounded-full text-muted hover:text-ink transition-all";
      }
      btnEn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
      btnBn.setAttribute('aria-pressed', lang === 'bn' ? 'true' : 'false');

      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang] && i18n[lang][key]) {
          el.textContent = i18n[lang][key];
        }
      });
    }

    function selectVertical(v) {
      currentVertical = v;
      const data = verticalScenarios[v];

      document.querySelectorAll('.hero-v-tab').forEach(btn => {
        btn.className = "hero-v-tab px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-stone-300 hover:text-white transition-all";
        btn.setAttribute('aria-pressed', 'false');
      });
      const activeHeroTab = document.getElementById(`hero-tab-${v}`);
      activeHeroTab.className = "hero-v-tab px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white text-ink shadow-xs transition-all";
      activeHeroTab.setAttribute('aria-pressed', 'true');

      document.getElementById('hero-scenario-badge').textContent = data.badge;
      document.getElementById('hero-cust-name').textContent = data.custName;
      document.getElementById('hero-cust-time').textContent = data.custTime;
      document.getElementById('hero-cust-msg').textContent = data.custMsg;
      document.getElementById('hero-bot-reply').textContent = data.botReply;
      document.getElementById('hero-source-doc').textContent = data.sourceDoc;
      document.getElementById('hero-approval-title').textContent = data.appTitle;
      document.getElementById('hero-approval-desc').textContent = data.appDesc;
      document.getElementById('hero-diff-old').textContent = data.diffOld;
      document.getElementById('hero-diff-new').textContent = data.diffNew;
      document.getElementById('hero-diff-record').textContent = data.diffRecord;
      document.getElementById('hero-receipt-note').textContent = data.receiptNote;

      resetHeroApproval();

      if (journeyData[v]) {
        selectJourneyVertical(v);
      }
    }

    function signHeroApproval() {
      if (heroApproved) return;
      heroApproved = true;

      const seal = document.getElementById('hero-agent-seal');
      const dot = document.getElementById('hero-seal-dot');
      const check = document.getElementById('hero-seal-check');
      const statusText = document.getElementById('hero-ring-status');

      seal.classList.add('signed');
      dot.classList.add('hidden');
      check.classList.remove('hidden');

      statusText.textContent = "Example reviewed";
      statusText.className = "mt-2.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 text-center";

      const badge = document.getElementById('hero-approval-badge');
      badge.textContent = "Example reviewed";
      badge.className = "px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold";

      document.getElementById('hero-sign-btn').classList.add('hidden');
      const receiptBox = document.getElementById('hero-receipt-box');
      receiptBox.classList.remove('hidden');

      const now = new Date();
      document.getElementById('hero-receipt-time').textContent = now.toTimeString().slice(0, 8);
    }

    function resetHeroApproval() {
      heroApproved = false;
      const seal = document.getElementById('hero-agent-seal');
      const dot = document.getElementById('hero-seal-dot');
      const check = document.getElementById('hero-seal-check');
      const statusText = document.getElementById('hero-ring-status');

      seal.classList.remove('signed');
      dot.classList.remove('hidden');
      check.classList.add('hidden');

      statusText.textContent = "Example · Awaiting review";
      statusText.className = "mt-2.5 text-[11px] font-bold uppercase tracking-wider text-terracotta text-center";

      const badge = document.getElementById('hero-approval-badge');
      badge.textContent = "Illustrative review";
      badge.className = "px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold";

      document.getElementById('hero-sign-btn').classList.remove('hidden');
      document.getElementById('hero-receipt-box').classList.add('hidden');
    }

    function selectJourneyVertical(v) {
      document.querySelectorAll('.j-v-tab').forEach(btn => {
        btn.className = "j-v-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-muted hover:text-ink transition-all flex items-center gap-1.5";
      });
      const activeBtn = document.getElementById(`j-tab-${v}`);
      if (activeBtn) {
        activeBtn.className = "j-v-tab px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-charcoal text-white transition-all flex items-center gap-1.5";
      }

      const container = document.getElementById('journey-steps-container');
      const steps = journeyData[v] || journeyData.cafe;

      const stageIcons = ["book-open", "message-circle", "file-search", "clipboard-list", "shield-check", "check-check"];
      container.innerHTML = `
        <svg class="journey-connectors" viewBox="0 0 1000 820" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <marker id="journey-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6" fill="none" stroke="#B77A4D" stroke-width="1.1"/>
            </marker>
          </defs>
          <path d="M430 112 C485 112 515 148 570 148" />
          <path d="M785 250 C785 285 785 315 785 350" />
          <path d="M570 465 C515 465 485 500 430 500" />
          <path d="M215 600 C215 635 215 665 215 700" />
          <path d="M430 760 C485 760 515 785 570 785" />
        </svg>
        <div class="journey-stage journey-stage-1">
          <span class="journey-stage-number">01</span>
          <span class="journey-stage-icon"><i data-lucide="${stageIcons[0]}"></i></span>
          <span class="journey-stage-kicker">${steps[0].step.replace(/^\\d+\\.\\s*/, '')}</span>
          <h3>${steps[0].title}</h3>
          <p>${steps[0].desc}</p>
        </div>
        <div class="journey-stage journey-stage-2">
          <span class="journey-stage-number">02</span>
          <span class="journey-stage-icon"><i data-lucide="${stageIcons[1]}"></i></span>
          <span class="journey-stage-kicker">${steps[1].step.replace(/^\\d+\\.\\s*/, '')}</span>
          <h3>${steps[1].title}</h3>
          <p>${steps[1].desc}</p>
        </div>
        <div class="journey-stage journey-stage-3">
          <span class="journey-stage-number">03</span>
          <span class="journey-stage-icon"><i data-lucide="${stageIcons[2]}"></i></span>
          <span class="journey-stage-kicker">${steps[2].step.replace(/^\\d+\\.\\s*/, '')}</span>
          <h3>${steps[2].title}</h3>
          <p>${steps[2].desc}</p>
        </div>
        <div class="journey-stage journey-stage-4">
          <span class="journey-stage-number">04</span>
          <span class="journey-stage-icon"><i data-lucide="${stageIcons[3]}"></i></span>
          <span class="journey-stage-kicker">${steps[3].step.replace(/^\\d+\\.\\s*/, '')}</span>
          <h3>${steps[3].title}</h3>
          <p>${steps[3].desc}</p>
        </div>
        <div class="journey-stage journey-stage-5 ${'journey-stage-review'}">
          <span class="journey-stage-number">05</span>
          <span class="journey-stage-icon"><i data-lucide="${stageIcons[4]}"></i></span>
          <span class="journey-stage-kicker">${steps[4].step.replace(/^\\d+\\.\\s*/, '')}</span>
          <h3>${steps[4].title}</h3>
          <p>${steps[4].desc}</p>
          <span class="journey-stage-foot">Human approval checkpoint</span>
        </div>
        <div class="journey-stage journey-stage-6">
          <span class="journey-stage-number">06</span>
          <span class="journey-stage-icon"><i data-lucide="${stageIcons[5]}"></i></span>
          <span class="journey-stage-kicker">${steps[5].step.replace(/^\\d+\\.\\s*/, '')}</span>
          <h3>${steps[5].title}</h3>
          <p>${steps[5].desc}</p>
        </div>
      `;
      refreshIcons();
    }

    // Section 7: ConflictCard Resolution Demo
    function resolveConflict(choice) {
      const optA = document.getElementById('conflict-opt-a');
      const optB = document.getElementById('conflict-opt-b');

      if (choice === 'A') {
        optA.className = "p-3 rounded-xl border-2 border-terracotta bg-terracottaLight/40 text-left transition-all";
        optB.className = "p-3 rounded-xl border border-stone-200 hover:border-stone-400 text-left transition-all";
        optA.setAttribute('aria-pressed', 'true');
        optB.setAttribute('aria-pressed', 'false');
      } else {
        optB.className = "p-3 rounded-xl border-2 border-terracotta bg-terracottaLight/40 text-left transition-all";
        optA.className = "p-3 rounded-xl border border-stone-200 hover:border-stone-400 text-left transition-all";
        optB.setAttribute('aria-pressed', 'true');
        optA.setAttribute('aria-pressed', 'false');
      }
    }

    // FAQ Accordion
    function toggleFaq(id) {
      const ans = document.getElementById(`faq-ans-${id}`);
      const icon = document.getElementById(`faq-icon-${id}`);
      const isHidden = ans.classList.contains('hidden');

      if (isHidden) {
        ans.classList.remove('hidden');
        icon.style.transform = 'rotate(45deg)';
      } else {
        ans.classList.add('hidden');
        icon.style.transform = 'rotate(0deg)';
      }
    }

    // Modal Controls
    function openModal(type) {
      const modal = document.getElementById('app-modal');
      const bookingView = document.getElementById('modal-booking-view');
      const demoView = document.getElementById('modal-demo-view');
      const successBox = document.getElementById('booking-success');

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      successBox.classList.add('hidden');

      if (type === 'demo') {
        bookingView.classList.add('hidden');
        demoView.classList.remove('hidden');
      } else {
        demoView.classList.add('hidden');
        bookingView.classList.remove('hidden');
      }
    }

    function closeModal() {
      const modal = document.getElementById('app-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function submitBooking(e) {
      e.preventDefault();
      document.getElementById('booking-success').classList.remove('hidden');
    }

    document.getElementById('app-modal').addEventListener('click', function(e) {
      if (e.target === this) {
        closeModal();
      }
    });

    // Initialize default journey timeline, feature inventory and English copy
    setLanguage('en');
    selectJourneyVertical('cafe');
    renderFeaturesInventory();

    // Smooth Down-to-Up Scroll Reveal & Gentle Image Parallax in Hero
    (function initHeroScrollAnimation() {
      const revealEls = document.querySelectorAll('.hero-scroll-reveal');
      const heroSection = document.getElementById('hero-section');
      const heroCopyBlock = document.getElementById('hero-copy-block');
      const heroBgPhoto = document.getElementById('hero-bg-photo');
      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        document.documentElement.classList.add('js-animate');
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
              setTimeout(() => {
                entry.target.classList.add('is-visible');
              }, index * 120);
            }
          });
        }, { threshold: 0.05 });

        revealEls.forEach((el) => observer.observe(el));

        // Failsafe: ensure hero content is always visible within 600ms
        setTimeout(() => {
          revealEls.forEach((el) => el.classList.add('is-visible'));
        }, 600);
      }

      // Continuous subtle upward glide of the text over the image as user scrolls down
      if (!prefersReducedMotion) window.addEventListener('scroll', () => {
        if (!heroSection || currentView !== 'overview') return;
        const scrollY = window.scrollY;
        const heroHeight = heroSection.offsetHeight;

        if (scrollY <= heroHeight) {
          const progress = Math.min(scrollY / heroHeight, 1);
          if (heroBgPhoto) {
            heroBgPhoto.style.transform = `translateY(${scrollY * 0.18}px) scale(${1 + progress * 0.04})`;
          }
          if (heroCopyBlock && heroCopyBlock.classList.contains('is-visible')) {
            heroCopyBlock.style.transform = `translateY(${-scrollY * 0.12}px)`;
          }
        }
      }, { passive: true });
    })();
  
