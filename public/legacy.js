(function initMbootLanding() {
  document.documentElement.classList.add('js');

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  refreshIcons();

  let currentView = 'overview';
  let currentLang = 'en';
  let currentVertical = 'cafe';
  let currentJourneyVertical = 'cafe';
  let heroApproved = false;
  let activeFeatureGroup = 'all';
  let featureSearchQuery = '';
  let allCardsExpanded = false;
  let activeApproachIndex = 0;
  let selectedConflictChoice = null;

  // Header scroll state (transparent over hero -> Dusk smoked glass once scrolled)
  function updateHeaderScrollState() {
    const header = document.getElementById('site-header');
    if (!header) return;
    const hero = document.getElementById('hero-section');
    const heroPastTop = hero ? hero.getBoundingClientRect().top < -28 : window.scrollY > 28;
    const isScrolled = window.scrollY > 28 || heroPastTop;
    header.classList.toggle('is-scrolled', isScrolled);
    header.classList.toggle('is-features-view', currentView === 'features');
  }

  window.addEventListener('scroll', updateHeaderScrollState, { passive: true });
  const heroElForHeader = document.getElementById('hero-section');
  if (heroElForHeader && 'IntersectionObserver' in window) {
    const headerObserver = new IntersectionObserver(
      () => updateHeaderScrollState(),
      { threshold: [0, 0.2, 0.5, 0.9, 1] }
    );
    headerObserver.observe(heroElForHeader);
  }
  updateHeaderScrollState();

  // View Switching (Overview Landing Page <-> Explore Capabilities A-F)
  function switchView(view) {
    currentView = view;
    const overviewEl = document.getElementById('view-overview');
    const featuresEl = document.getElementById('view-features');
    const btnOverview = document.getElementById('nav-view-overview');
    const btnFeatures = document.getElementById('nav-view-features');

    if (btnOverview) {
      btnOverview.classList.toggle('is-active', view === 'overview');
      btnOverview.setAttribute('aria-current', view === 'overview' ? 'page' : 'false');
    }
    if (btnFeatures) {
      btnFeatures.classList.toggle('is-active', view === 'features');
      btnFeatures.setAttribute('aria-current', view === 'features' ? 'page' : 'false');
    }

    if (view === 'features') {
      overviewEl.classList.add('hidden');
      featuresEl.classList.remove('hidden');
      renderFeaturesInventory();
    } else {
      featuresEl.classList.add('hidden');
      overviewEl.classList.remove('hidden');
    }

    updateHeaderScrollState();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshIcons();
  }

  function navigateToSection(sectionId) {
    if (currentView !== 'overview') {
      switchView('overview');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Approach Tour interactive stage selector
  const approachMetaKeys = [
    { titleKey: 'trust1_title', tagKey: 'trust1_tag' },
    { titleKey: 'trust2_title', tagKey: 'trust2_tag' },
    { titleKey: 'trust3_title', tagKey: 'trust3_tag' }
  ];

  function selectApproachStage(index) {
    activeApproachIndex = index;
    [0, 1, 2].forEach((i) => {
      const stageBtn = document.getElementById(`approach-stage-${i}`);
      const photoEl = document.getElementById(`approach-photo-${i}`);
      const active = i === index;
      if (stageBtn) {
        stageBtn.classList.toggle('is-active', active);
        stageBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      }
      if (photoEl) {
        photoEl.classList.toggle('is-visible', active);
      }
    });

    const previewTitle = document.getElementById('approach-preview-title');
    const previewTag = document.getElementById('approach-preview-tag');
    const meta = approachMetaKeys[index];
    if (meta && i18n[currentLang]) {
      if (previewTitle && i18n[currentLang][meta.titleKey]) {
        previewTitle.textContent = i18n[currentLang][meta.titleKey];
        previewTitle.setAttribute('data-i18n', meta.titleKey);
      }
      if (previewTag && i18n[currentLang][meta.tagKey]) {
        previewTag.textContent = i18n[currentLang][meta.tagKey];
        previewTag.setAttribute('data-i18n', meta.tagKey);
      }
    }
  }

  // Complete Capability details A-F organized into chapters (distinct local imagery per card)
  const featureChapters = [
    {
      group: 'platform',
      title: 'Chapter 01: Platform foundation, governance & staff workspace',
      meta: 'Areas A, B and C'
    },
    {
      group: 'office',
      title: 'Chapter 02: Business knowledge, operations & web presence',
      meta: 'Areas D, E and F'
    }
  ];

  const featureChaptersBn = [
    {
      group: 'platform',
      title: 'অধ্যায় ০১: প্ল্যাটফর্ম ভিত্তি, গভর্ন্যান্স ও কর্মীদের কর্মক্ষেত্র',
      meta: 'ক্ষেত্র A, B ও C'
    },
    {
      group: 'office',
      title: 'অধ্যায় ০২: ব্যবসায়িক জ্ঞান, কার্যক্রম ও ওয়েব উপস্থিতি',
      meta: 'ক্ষেত্র D, E ও F'
    }
  ];

  const featureCategories = [
    {
      code: 'A',
      group: 'platform',
      eyebrow: 'Foundation',
      shortTitle: 'MBOOT Platform',
      title: 'MBOOT Platform: Shared foundation',
      subtitle: 'Business workspaces, tenant context and enabled applications',
      photo: '/figure/journey/travel-2.jpg',
      items: [
        { name: 'Business-specific workspaces', desc: 'Each organization runs in its own isolated tenant context with its own business information, users, and enabled applications.' },
        { name: 'Shared platform services', desc: 'A unified platform brings the Command Center, AI orchestration, and connected business applications into one workspace.' },
        { name: 'Tenant configuration', desc: 'Branding, roles, policies, and application access are tailored around how your business operates.' },
        { name: 'Connected applications', desc: 'ERPNext and external business applications retain their own identities while integrating directly into your tenant workspace.' }
      ]
    },
    {
      code: 'B',
      group: 'platform',
      eyebrow: 'Governance',
      shortTitle: 'Trust & approvals',
      title: 'Trust, permissions and approvals',
      subtitle: 'Policy checks, role-based access and human-reviewed actions',
      photo: '/figure/security-permissions.jpg',
      items: [
        { name: 'Role-based permissions', desc: "Every team member's access is governed by their assigned role and workspace permission policies." },
        { name: 'Human approval for agent changes', desc: 'MBOOT prepares proposed business updates and holds consequential writes for an authorized person to approve.' },
        { name: 'Policy and safety checks', desc: 'MBOOT Core enforces policy checks, prompt-injection scanning, private-data redaction, and deny-by-default tool access.' },
        { name: 'Signed approvals', desc: 'Signed approval records maintain a verifiable audit trail of every authorized business decision.' }
      ]
    },
    {
      code: 'C',
      group: 'platform',
      eyebrow: 'Workspace',
      shortTitle: 'Command Center',
      title: 'MBOOT Command Center',
      subtitle: 'A central workspace for staff, agent access and approvals',
      photo: '/figure/journey/cafe-5.jpg',
      items: [
        { name: 'Central workspace', desc: 'A browser-based command hub brings tenant navigation, connected applications, and daily staff tools together.' },
        { name: 'Approvals queue', desc: 'Managers and owners review, approve, or reject staged operational actions in one clear view.' },
        { name: 'AI assistant for staff', desc: 'The MBOOT Agent helps staff search records, answer questions, and prepare updates from your live business context.' },
        { name: 'Voice and Desk entry points', desc: 'Built-in Call-now voice and Desk support channels keep team communication and customer requests in one place.' }
      ]
    },
    {
      code: 'D',
      group: 'office',
      eyebrow: 'Knowledge',
      shortTitle: 'Business knowledge',
      title: 'Business information and knowledge',
      subtitle: 'Use approved business context to support staff answers',
      photo: '/figure/journey/retail-2.jpg',
      items: [
        { name: 'Business context', desc: 'MBOOT uses your menus, price lists, policies, and connected records so staff get accurate answers immediately.' },
        { name: 'Knowledge search', desc: 'Built-in vector retrieval searches your approved business documents and surfaces the exact source reference.' },
        { name: 'Grounded responses', desc: 'Every reply stays anchored to your verified records, handing edge cases directly to staff rather than guessing.' }
      ]
    },
    {
      code: 'E',
      group: 'office',
      eyebrow: 'Operations',
      shortTitle: 'Business operations',
      title: 'Business operations: ERPNext and travel workflows',
      subtitle: 'Business records, travel packages, departures and bookings',
      photo: '/figure/journey/restaurant-4.jpg',
      items: [
        { name: 'ERPNext back office', desc: 'Manage accounting, inventory, sales orders, and business records directly through your connected ERPNext apps.' },
        { name: 'Travel operations', desc: 'Run travel packages, departures, deterministic quotes, booking records, and supporting travel documents in one place.' },
        { name: 'Human-reviewed updates', desc: 'Every agent-prepared change to financial or operational records passes through your approval gate before posting.' },
        { name: 'Unified counter & POS', desc: 'Coordinate daily orders, receipts, and shift reconciliation alongside your back-office inventory and books.' }
      ]
    },
    {
      code: 'F',
      group: 'office',
      eyebrow: 'Web presence',
      shortTitle: 'Business website',
      title: 'Public business website',
      subtitle: 'Present your services, offers and business information online',
      photo: '/figure/journey/retail-1.jpg',
      items: [
        { name: 'Public information pages', desc: 'Showcase your services, seasonal offers, contact details, and help resources directly to customers online.' },
        { name: 'Tenant-specific content', desc: 'Keep your public pages aligned with your workspace branding, offerings, and operating details.' },
        { name: 'Direct enquiry handoff', desc: 'Route customer enquiries from your website straight into your team workspace with full business context.' }
      ]
    }
  ];

  const featureCategoriesBn = [
    {
      code: 'A',
      group: 'platform',
      eyebrow: 'ভিত্তি',
      shortTitle: 'MBOOT প্ল্যাটফর্ম',
      title: 'MBOOT প্ল্যাটফর্ম: সমন্বিত ভিত্তি',
      subtitle: 'ব্যবসাভিত্তিক কর্মক্ষেত্র, টেন্যান্ট প্রেক্ষাপট ও সক্রিয় অ্যাপ্লিকেশন',
      photo: '/figure/journey/travel-2.jpg',
      items: [
        { name: 'ব্যবসাভিত্তিক আলাদা কর্মক্ষেত্র', desc: 'প্রতিটি প্রতিষ্ঠান নিজস্ব ব্যবসায়িক তথ্য, ব্যবহারকারী ও সক্রিয় অ্যাপ্লিকেশনসহ আলাদা টেন্যান্ট প্রসঙ্গে পরিচালিত হয়।' },
        { name: 'সমন্বিত প্ল্যাটফর্ম সেবা', desc: 'একটি ঐক্যবদ্ধ প্ল্যাটফর্ম Command Center, AI অর্কেস্ট্রেশন ও সংযুক্ত ব্যবসায়িক অ্যাপ্লিকেশনকে এক কর্মক্ষেত্রে নিয়ে আসে।' },
        { name: 'টেন্যান্ট কনফিগারেশন', desc: 'ব্র্যান্ডিং, ভূমিকা, নীতিমালা এবং অ্যাপ্লিকেশন অ্যাক্সেস আপনার ব্যবসার কাজের ধরন অনুযায়ী সাজানো হয়।' },
        { name: 'সংযুক্ত অ্যাপ্লিকেশন', desc: 'ERPNext এবং বাহ্যিক ব্যবসায়িক অ্যাপ্লিকেশনগুলো নিজস্ব পরিচয় বজায় রেখেই সরাসরি আপনার টেন্যান্ট কর্মক্ষেত্রে যুক্ত হয়।' }
      ]
    },
    {
      code: 'B',
      group: 'platform',
      eyebrow: 'গভর্ন্যান্স',
      shortTitle: 'বিশ্বাস ও অনুমোদন',
      title: 'বিশ্বাস, অনুমতি ও অনুমোদন',
      subtitle: 'নীতিমালা যাচাই, ভূমিকাভিত্তিক অ্যাক্সেস ও মানুষের পর্যালোচিত সিদ্ধান্ত',
      photo: '/figure/security-permissions.jpg',
      items: [
        { name: 'ভূমিকাভিত্তিক অনুমতি', desc: 'প্রতিটি টিম সদস্যের অ্যাক্সেস তাদের নির্ধারিত ভূমিকা এবং কর্মক্ষেত্রের অনুমতি নীতিমালা দ্বারা নিয়ন্ত্রিত হয়।' },
        { name: 'এজেন্টের পরিবর্তনে মানব অনুমোদন', desc: 'MBOOT প্রস্তাবিত ব্যবসায়িক আপডেট প্রস্তুত করে এবং গুরুত্বপূর্ণ পরিবর্তন কার্যকর করার আগে অনুমোদিত ব্যক্তির স্বাক্ষরের জন্য অপেক্ষায় রাখে।' },
        { name: 'নীতি ও নিরাপত্তা যাচাই', desc: 'MBOOT Core নীতিমালা যাচাই, প্রম্পট-ইনজেকশন স্ক্যানিং, ব্যক্তিগত তথ্য সুরক্ষা এবং ডিফল্ট-বাই-ডিনাই টুল অ্যাক্সেস নিশ্চিত করে।' },
        { name: 'স্বাক্ষরিত অনুমোদন রেকর্ড', desc: 'স্বাক্ষরিত অনুমোদন রেকর্ড প্রতিটি অনুমোদিত ব্যবসায়িক সিদ্ধান্তের যাচাইযোগ্য অডিট লগ সংরক্ষণ করে।' }
      ]
    },
    {
      code: 'C',
      group: 'platform',
      eyebrow: 'কর্মক্ষেত্র',
      shortTitle: 'কমান্ড সেন্টার',
      title: 'MBOOT Command Center',
      subtitle: 'কর্মী, AI সহায়তা ও অনুমোদন পর্যালোচনার কেন্দ্রীয় কর্মক্ষেত্র',
      photo: '/figure/journey/cafe-5.jpg',
      items: [
        { name: 'কেন্দ্রীয় কর্মক্ষেত্র', desc: 'একটি ব্রাউজারভিত্তিক কমান্ড হাব টেন্যান্ট নেভিগেশন, সংযুক্ত অ্যাপ্লিকেশন ও দৈনন্দিন কর্মীদের টুলগুলোকে একত্রে রাখে।' },
        { name: 'অনুমোদন তালিকা', desc: 'ম্যানেজার ও মালিকেরা এক স্পষ্ট দৃশ্যেই প্রস্তুতকৃত কার্যক্রম পর্যালোচনা, অনুমোদন বা প্রত্যাখ্যান করতে পারেন।' },
        { name: 'কর্মীদের জন্য AI সহকারী', desc: 'MBOOT Agent কর্মীদের লাইভ ব্যবসায়িক প্রেক্ষাপট থেকে রেকর্ড খুঁজতে, উত্তর তৈরি করতে এবং আপডেট প্রস্তুত করতে সাহায্য করে।' },
        { name: 'ভয়েস ও ডেস্ক চ্যানেল', desc: 'বিল্ট-ইন কল-নাউ ভয়েস ও ডেস্ক সাপোর্ট চ্যানেল টিমের যোগাযোগ এবং গ্রাহকের অনুরোধকে এক জায়গায় রাখে।' }
      ]
    },
    {
      code: 'D',
      group: 'office',
      eyebrow: 'জ্ঞানভান্ডার',
      shortTitle: 'ব্যবসায়িক জ্ঞান',
      title: 'ব্যবসায়িক তথ্য ও জ্ঞানভান্ডার',
      subtitle: 'কর্মীদের সঠিক উত্তরের জন্য অনুমোদিত ব্যবসায়িক তথ্য ব্যবহার করুন',
      photo: '/figure/journey/retail-2.jpg',
      items: [
        { name: 'ব্যবসার প্রেক্ষাপট', desc: 'MBOOT আপনার মেনু, মূল্যতালিকা, নীতিমালা ও সংযুক্ত রেকর্ড ব্যবহার করে, যাতে কর্মীরা তাৎক্ষণিক সঠিক উত্তর পান।' },
        { name: 'জ্ঞান অনুসন্ধান', desc: 'বিল্ট-ইন ভেক্টর সার্চ আপনার অনুমোদিত ব্যবসায়িক নথি খুঁজে সঠিক উৎস রেফারেন্সসহ তথ্য দেখায়।' },
        { name: 'উৎসনির্ভর উত্তর', desc: 'প্রতিটি উত্তর আপনার যাচাইকৃত রেকর্ডের ওপর ভিত্তি করে তৈরি হয় এবং জটিল ক্ষেত্রে অনুমান না করে সরাসরি কর্মীদের কাছে হস্তান্তর করে।' }
      ]
    },
    {
      code: 'E',
      group: 'office',
      eyebrow: 'কার্যক্রম',
      shortTitle: 'ব্যবসায়িক কার্যক্রম',
      title: 'ব্যবসায়িক কার্যক্রম: ERPNext ও ট্রাভেল কর্মপ্রবাহ',
      subtitle: 'ব্যবসায়িক রেকর্ড, ট্রাভেল প্যাকেজ, যাত্রা ও বুকিং ব্যবস্থাপনা',
      photo: '/figure/journey/restaurant-4.jpg',
      items: [
        { name: 'ERPNext ব্যাক অফিস', desc: 'আপনার সংযুক্ত ERPNext অ্যাপের মাধ্যমে সরাসরি হিসাবরক্ষণ, ইনভেন্টরি, সেলস অর্ডার ও ব্যবসায়িক রেকর্ড পরিচালনা করুন।' },
        { name: 'ট্রাভেল কার্যক্রম', desc: 'ট্রাভেল প্যাকেজ, যাত্রা, নির্ভুল কোটেশন, বুকিং রেকর্ড ও প্রয়োজনীয় ভ্রমণ নথি এক জায়গা থেকেই পরিচালনা করুন।' },
        { name: 'মানব পর্যালোচিত আপডেট', desc: 'আর্থিক বা পরিচালন রেকর্ডে এজেন্টের প্রতিটি প্রস্তাবিত পরিবর্তন পোস্ট হওয়ার আগে আপনার অনুমোদন ধাপ অতিক্রম করে।' },
        { name: 'সমন্বিত কাউন্টার ও POS', desc: 'ব্যাক-অফিস ইনভেন্টরি ও হিসাবের সাথে দৈনিক অর্ডার, রসিদ এবং শিফট হিসাব মিলানো সমন্বয় করুন।' }
      ]
    },
    {
      code: 'F',
      group: 'office',
      eyebrow: 'ওয়েব উপস্থিতি',
      shortTitle: 'ব্যবসায়িক ওয়েবসাইট',
      title: 'পাবলিক ব্যবসায়িক ওয়েবসাইট',
      subtitle: 'অনলাইনে আপনার সেবা, অফার ও ব্যবসার তথ্য উপস্থাপন করুন',
      photo: '/figure/journey/retail-1.jpg',
      items: [
        { name: 'পাবলিক তথ্য পেজ', desc: 'অনলাইনে সরাসরি গ্রাহকদের সামনে আপনার সেবা, সিজনাল অফার, যোগাযোগের তথ্য ও সহায়তা পেজ তুলে ধরুন।' },
        { name: 'টেন্যান্টভিত্তিক কনটেন্ট', desc: 'আপনার পাবলিক পেজগুলো কর্মক্ষেত্রের ব্র্যান্ডিং, অফার ও পরিচালন তথ্যের সাথে সামঞ্জস্যপূর্ণ রাখুন।' },
        { name: 'সরাসরি অনুসন্ধান হস্তান্তর', desc: 'ওয়েবসাইট থেকে আসা গ্রাহকদের প্রশ্ন পূর্ণ ব্যবসায়িক প্রেক্ষাপটসহ সরাসরি আপনার টিমের কর্মক্ষেত্রে পাঠান।' }
      ]
    }
  ];

  function getFeatureStrings() {
    return i18n[currentLang] || i18n.en;
  }

  function renderCapabilityCard(cat, q) {
    const langStrings = getFeatureStrings();
    const matchingItems = q
      ? cat.items.filter(
          (it) =>
            it.name.toLowerCase().includes(q) ||
            it.desc.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
        )
      : cat.items;
    const itemsToRender = matchingItems.length > 0 ? matchingItems : cat.items;
    const isExpanded = q.length > 0 || allCardsExpanded;
    const expandedClass = isExpanded ? 'is-expanded' : '';
    const cueLabel = isExpanded ? langStrings.cap_hide_details : langStrings.cap_explore_details;
    const itemPunct = currentLang === 'bn' ? '।' : '.';

    return `
      <article id="feature-card-${cat.code}" class="capability-card ${expandedClass}">
        <button
          type="button"
          class="capability-card__trigger"
          onclick="toggleCardFlip('${cat.code}')"
          aria-expanded="${isExpanded ? 'true' : 'false'}"
          aria-controls="feature-details-${cat.code}"
        >
          <span class="capability-card__media">
            <img src="${cat.photo}" alt="" loading="lazy" decoding="async" />
          </span>

          <span class="capability-card__body">
            <span class="capability-card-top">
              <span class="capability-category">${langStrings.cap_area_prefix} ${cat.code} &mdash; ${cat.eyebrow}</span>
              <span class="capability-card-open">
                <span class="capability-card-open-label">${cueLabel}</span>
                <i data-lucide="chevron-down" aria-hidden="true"></i>
              </span>
            </span>

            <span class="capability-card__stage">
              <span class="capability-card__head-group">
                <span class="capability-card-title">${cat.shortTitle}</span>
                <span class="capability-card-subtitle">${cat.subtitle}</span>
              </span>

              <span id="feature-details-${cat.code}" class="capability-card__drawer">
                <span class="capability-card__drawer-inner">
                  <ul class="capability-detail-list">
                    ${itemsToRender.map((item) => `<li><strong>${item.name}${itemPunct}</strong> ${item.desc}</li>`).join('')}
                  </ul>
                </span>
              </span>
            </span>
          </span>
        </button>
      </article>
    `;
  }

  function renderFeaturesInventory() {
    const grid = document.getElementById('features-inventory-grid');
    const emptyState = document.getElementById('features-empty-state');
    if (!grid || !emptyState) return;
    const q = featureSearchQuery.trim().toLowerCase();
    const activeCategories = currentLang === 'bn' ? featureCategoriesBn : featureCategories;
    const activeChapters = currentLang === 'bn' ? featureChaptersBn : featureChapters;

    const filtered = activeCategories.filter((cat, idx) => {
      const matchesGroup = activeFeatureGroup === 'all' || cat.group === activeFeatureGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      const enCat = featureCategories[idx] || cat;
      const inTitle =
        cat.title.toLowerCase().includes(q) ||
        cat.shortTitle.toLowerCase().includes(q) ||
        cat.subtitle.toLowerCase().includes(q) ||
        cat.eyebrow.toLowerCase().includes(q) ||
        cat.code.toLowerCase() === q ||
        enCat.title.toLowerCase().includes(q) ||
        enCat.shortTitle.toLowerCase().includes(q);
      const inItems =
        cat.items.some((it) => it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q)) ||
        enCat.items.some((it) => it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q));
      return inTitle || inItems;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');

    const chaptersHtml = activeChapters
      .map((chapter) => {
        const chapterItems = filtered.filter((cat) => cat.group === chapter.group);
        if (chapterItems.length === 0) return '';
        return `
          <div class="capability-chapter">
            <div class="capability-chapter__head">
              <h3 class="capability-chapter__title">${chapter.title}</h3>
              <span class="capability-chapter__meta">${chapter.meta}</span>
            </div>
            <div class="capability-chapter__list">
              ${chapterItems.map((cat) => renderCapabilityCard(cat, q)).join('')}
            </div>
          </div>
        `;
      })
      .join('');

    grid.innerHTML = chaptersHtml;
    refreshIcons();
  }

  function setCardExpanded(card, expanded) {
    if (!card) return;
    const langStrings = getFeatureStrings();
    card.classList.toggle('is-expanded', expanded);
    const trigger = card.querySelector('.capability-card__trigger');
    if (trigger) trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    const label = card.querySelector('.capability-card-open-label');
    if (label) label.textContent = expanded ? langStrings.cap_hide_details : langStrings.cap_explore_details;
  }

  function toggleCardFlip(code) {
    const card = document.getElementById(`feature-card-${code}`);
    if (!card) return;
    const nextExpanded = !card.classList.contains('is-expanded');
    setCardExpanded(card, nextExpanded);

    const cards = [...document.querySelectorAll('.capability-card')];
    const allOpen = cards.length > 0 && cards.every((c) => c.classList.contains('is-expanded'));
    allCardsExpanded = allOpen;
    const langStrings = getFeatureStrings();
    const btn = document.getElementById('btn-flip-all');
    if (btn) btn.textContent = allCardsExpanded ? langStrings.cap_collapse_all : langStrings.cap_expand_all;
  }

  function toggleFlipAllCards() {
    allCardsExpanded = !allCardsExpanded;
    const langStrings = getFeatureStrings();
    const btn = document.getElementById('btn-flip-all');
    if (btn) btn.textContent = allCardsExpanded ? langStrings.cap_collapse_all : langStrings.cap_expand_all;
    document.querySelectorAll('.capability-card').forEach((card) => {
      setCardExpanded(card, allCardsExpanded);
    });
  }

  function jumpToFeatureCard(code) {
    filterFeatures('all');
    setTimeout(() => {
      const card = document.getElementById(`feature-card-${code}`);
      if (card) {
        setCardExpanded(card, true);
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  }

  function filterFeatures(group) {
    activeFeatureGroup = group;
    document.querySelectorAll('.f-pill').forEach((btn) => {
      const active = btn.getAttribute('data-group') === group;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderFeaturesInventory();
  }

  function searchFeatures(val) {
    featureSearchQuery = val;
    renderFeaturesInventory();
  }

  function resetFeatureFilters() {
    featureSearchQuery = '';
    allCardsExpanded = false;
    const langStrings = getFeatureStrings();
    const expandBtn = document.getElementById('btn-flip-all');
    if (expandBtn) expandBtn.textContent = langStrings.cap_expand_all;
    const searchInput = document.getElementById('feature-search-input');
    if (searchInput) searchInput.value = '';
    filterFeatures('all');
  }

  // Complete, consistent English & Bangla dictionary
  const i18n = {
    en: {
      nav_tagline: 'Business operating environment',
      nav_overview: 'Overview',
      nav_menu: 'Menu',
      nav_all_features: 'Explore capabilities',
      nav_how: 'How it works',
      nav_workspace: 'Workspace',
      nav_verticals: 'Verticals',
      nav_control: 'Control',
      nav_pilot_faq: 'Pilot & FAQ',
      cta_primary: 'Book a free setup call',
      cta_secondary: 'Watch the 2-minute demo',
      hero_pill: 'Now onboarding our first 10 founding businesses',
      hero_title_1: 'Your business,',
      hero_title_2: 'booted.',
      hero_sub: 'A business workspace with AI assistance grounded in your records. Your team stays in control of every important decision.',
      hero_desk_request: 'Desk request',
      hero_statusbar_core: 'MBOOT Core: context retrieval, policy check, owner approval gate',
      hero_statusbar_mode: 'Interactive workspace preview',
      v_cafe: 'Cafés',
      v_cafe_single: 'Café',
      v_restaurant: 'Restaurants',
      v_restaurant_single: 'Restaurant',
      v_travel: 'Travel',
      v_retail: 'Retail',
      hero_replay: 'Replay',
      hero_cited: 'Source',
      hero_diff_before: 'Before',
      hero_diff_proposed: 'Proposed',
      hero_diff_record_label: 'Record',
      hero_status_awaiting: 'Awaiting approval',
      hero_status_reviewed: 'Signed & approved',
      hero_badge_review: 'Pending sign-off',
      card_approval_label: 'Owner Approval',
      btn_tap_sign: 'Tap to Sign & Approve',
      receipt_signed: 'Signed & Approved',
      sec2_title: 'Connect your business channels',
      sec2_sub: 'Bring customer conversations, social touchpoints and business systems into a single connected workflow.',
      sec2_group_channels: 'Customer channels',
      sec2_group_backoffice: 'Connected back office',
      sec2_note: 'Your business channels and ERPNext accounts connect directly into MBOOT while retaining their own identities and access controls.',
      int_website: 'Your website',
      sec3_title: 'Your business tools should work together',
      sec3_statement_title: 'One connected business environment.',
      sec3_body: 'Businesses often rely on separate systems for customer conversations, documents, records and daily operations. MBOOT brings business information, AI assistance, staff workflows and connected applications into one workspace, helping teams work with better context and less fragmentation.',
      sec3_stat1: 'Workspace for business information and daily work',
      sec3_stat2: 'Important decisions stay with authorized people',
      connected_photo_caption: 'Business information, people and daily work in one view',
      sec3_one_label: 'One',
      sec3_people_label: 'People',
      sec4_title: 'How MBOOT works alongside your team',
      sec4_sub: 'MBOOT connects your business records with AI preparation and daily operations, keeping every consequential decision under human review.',
      trust1_title: 'Understand the business',
      trust1_desc: 'MBOOT retrieves relevant information from your business knowledge sources and connected applications so staff can review the exact source behind every response.',
      trust1_tag: 'Business context',
      trust2_title: 'Prepare the work',
      trust2_desc: 'The assistant drafts customer replies, quotes, and business record updates for your team to review before anything is finalized.',
      trust2_tag: 'Prepared actions',
      trust3_title: 'Keep people in control',
      trust3_desc: 'Role permissions and signed approval steps ensure sensitive or business-changing operations remain strictly under authorized human sign-off.',
      trust3_tag: 'Human oversight',
      sec5_title: 'From business context to reviewed action',
      sec5_sub: 'Follow how one request moves from counter context and AI preparation to signed human approval and updated business records.',
      journey_choose_example: 'Choose a business workflow',
      journey_human_checkpoint: 'Human approval checkpoint',
      sec6_title: 'One workspace for essential work',
      sec6_sub: 'MBOOT brings your core workspace, AI orchestration, and connected business applications together in one environment.',
      architecture_platform_label: 'MBOOT Platform',
      architecture_title: 'MBOOT Platform: a multi-tenant business environment',
      architecture_copy: 'Separate business workspaces share platform services while keeping their own context, users, roles, permissions and configuration.',
      architecture_tenant_step: 'Business context',
      architecture_tenant_name: 'Tenant workspaces',
      architecture_tenant_desc: 'Business information, people, roles, permissions and settings for each organization, isolated inside its own tenant context.',
      arch_tenant_inara: 'Travel packages, departures, staff roles',
      arch_tenant_munchies: 'Menus, shift pricing, outlet approvals',
      architecture_core_step: 'Central orchestration & policy layer',
      architecture_core_desc: 'Internal intelligence and orchestration engine handling memory, retrieval, policy, permissions and integration services.',
      arch_pill_memory: 'Memory & context',
      arch_pill_retrieval: 'Knowledge retrieval',
      arch_pill_policy: 'Policy & permissions',
      arch_pill_approval: 'Human approval gate',
      arch_pill_integrations: 'Integration services',
      architecture_surface_step: 'Staff experience',
      architecture_command_desc: 'Browser-based workspace for staff, business context, AI assistance, and approval review.',
      architecture_mobile_desc: 'Mobile companion extending daily workspace access and approvals to your phone.',
      architecture_systems_label: 'Connected external systems',
      arch_erp_sub: 'Back-office records, accounting, stock & POS',
      architecture_systems_copy: 'Back-office records inform staff work and receive authorized updates directly from your approved MBOOT workflows.',
      architecture_external_note: 'External applications keep their own product identities and account ownership inside your workspace.',
      modules_layer2_title: 'Capabilities and workspace scope',
      modules_layer2_sub: 'Enable the modules your team needs today and expand cleanly as your business grows.',
      modules_group_core: 'Core workspace & operations',
      modules_group_extensions: 'Companion, web & connected channels',
      mod1_tag: 'Shared support workspace',
      mod1_title: 'Customer conversations',
      mod1_desc: 'Bring customer enquiries and staff conversations into one shared Desk workspace with full context from your business records.',
      mod2_tag: 'Business operations',
      mod2_title: 'Business records & travel',
      mod2_desc: 'Manage orders, travel packages, departures, quotes, and booking records through ERPNext-connected workflows.',
      mod3_tag: 'Connected application',
      mod3_title: 'Accounting & inventory',
      mod3_desc: 'Keep accounting, stock levels, and invoices aligned with ERPNext inside your daily MBOOT business environment.',
      mod4_tag: 'Retail workflows',
      mod4_title: 'Point of sale (POS)',
      mod4_desc: 'Run counter orders, receipts, and daily shift reconciliation connected directly to your back-office inventory and books.',
      mod5_tag: 'Public presence',
      mod5_title: 'Business website',
      mod5_desc: 'Present your services, offers, contact details, and help pages online directly from your tenant workspace.',
      mod6_tag: 'Connected channel',
      mod6_title: 'Social publishing',
      mod6_desc: 'Connect TryPost with your business accounts to coordinate announcements and social updates from your workspace.',
      mod7_tag: 'Mobile companion',
      mod7_title: 'MBOOT Mobile',
      mod7_desc: 'Stay connected on the go with mobile access to staff updates, business context, and owner approvals.',
      sec7_title: 'Start with your business information',
      sec7_sub: 'Share a menu, price list or policy. Together, we organize your source of truth and configure your workspace around how you operate.',
      sec7_step1_title: 'Share what you use',
      sec7_step1_desc: 'Menu, price list or policy',
      sec7_step2_title: 'Review it together',
      sec7_step2_desc: 'Agree on the source of truth',
      sec7_step3_title: 'Launch your workspace',
      sec7_step3_desc: 'Go live with verified records',
      sec7_demo_business: 'North End Café, Menu',
      sec7_demo_flag: 'Price differs',
      sec7_flag_confirmed: 'Source confirmed',
      sec7_demo_prompt: 'Choose the source of truth for your workspace:',
      sec7_demo_source_a: 'Approved menu',
      sec7_demo_source_b: 'Onboarding notes',
      sec7_resolved_a: 'Confirmed: MBOOT Core will cite Approved menu (BDT 320) across staff replies and POS.',
      sec7_resolved_b: 'Confirmed: MBOOT Core will cite Onboarding notes (BDT 300) across staff replies and POS.',
      setup_example_qualifier: 'Your team confirms the authoritative price and policy before MBOOT uses it across daily workflows.',
      sec9_title: 'Configured around your business',
      sec9_sub: 'Bangla and English, local currency, shift-based business hours, reconciliation and customer communication channels shaped around how you operate.',
      local_photo_caption: 'Configured around the way each business works',
      loc1_title: 'Bangla & English experience',
      loc1_desc: 'Work naturally across Bangla, English, and everyday bilingual team conversations throughout your workspace.',
      loc2_title: 'Customer communication channels',
      loc2_desc: 'Connect your WhatsApp, Messenger, and web enquiries into one organized inbox with direct handoff to your team.',
      loc3_title: 'Local currency, business hours & reconciliation',
      loc3_desc: 'Configured for BDT (৳) or your local currency, shift-based business hours, and opening/closing cash drawer reconciliation.',
      sec10_title: 'You stay in control',
      sec10_sub: 'Clear permissions and human review help your team use AI assistance while keeping full responsibility for business decisions.',
      sec10_arch_link: 'Review permissions & governance',
      security_photo_caption: 'Important business decisions remain with authorized people',
      sec10_c1_title: 'Your approval limits',
      sec10_c1_desc: 'Role permissions and approval policies govern which actions staff can run directly and which require manager or owner sign-off.',
      sec10_c2_title: 'A record of governed actions',
      sec10_c2_desc: 'Signed approvals and activity logs keep a clear, traceable record of every reviewed change across your workspace.',
      sec10_c3_title: 'Each business has its own context',
      sec10_c3_desc: 'Every business operates inside its own isolated tenant context with dedicated data, users, roles, and access boundaries.',
      sec10_c4_title: 'People make the decision',
      sec10_c4_desc: 'Proposed business changes are staged clearly for an authorized person to review, approve, or reject before they take effect.',
      sec11_title: 'Hi, I’m Quazi.',
      sec11_p1: 'I built MBOOT to bring business information, staff workflows and AI assistance together without taking important decisions away from the people running the business.',
      sec11_p2: 'MBOOT helps your team work from verified business records while keeping every consequential change subject to your sign-off.',
      sec11_commit1_title: 'Owner sign-off',
      sec11_stat1: 'Every financial or record-changing update passes through authorized review',
      founder_pilot_count: '10 founding businesses',
      sec11_stat2: 'Hands-on onboarding cohort configured directly around your records',
      sec11_role: 'Founder, MBOOT, Dhaka',
      sec11_link: 'Talk directly with me',
      faq_pilot_label: 'Founding onboarding, limited to 10 businesses',
      sec12_title: 'Launch your MBOOT workspace',
      sec12_sub: 'We configure your workspace hands-on using your menus, price lists, policies, and connected business applications.',
      faq_heading: 'Common questions from owners',
      faq1_q: 'How do we start, and can we enable only the modules we need?',
      faq1_a: 'Yes. MBOOT is modular by design. You can begin with the Command Center, business knowledge, and ERPNext workflows your team uses every day, then add additional channels and modules whenever you are ready.',
      faq2_q: 'Can the AI change business records or issue refunds by itself?',
      faq2_a: 'No. MBOOT Core prepares proposed replies and record changes, then holds sensitive updates in your Approvals queue until an authorized person signs off.',
      faq3_q: 'Does MBOOT support Bangla, English, and local currency?',
      faq3_a: 'Yes. Your workspace supports Bangla and English alongside BDT (৳) or your local currency, shift-based operating hours, and daily opening/closing reconciliation.',
      faq4_q: 'How does MBOOT connect with ERPNext and our channels?',
      faq4_a: 'MBOOT connects directly to your ERPNext back office and business communication channels while keeping every external system under your own account ownership and tenant isolation.',
      faq5_q: 'How long does onboarding take with our menus or price lists?',
      faq5_a: 'Book a free setup call and share your existing menus, brochures, price lists, or policies. We review them together, confirm your authoritative sources, and get your team running hands-on.',
      cap_back: 'Back to Overview',
      cap_title: 'Inside the MBOOT platform',
      cap_lead: 'Six connected areas bringing together your multi-tenant workspace, governance, staff tools, business knowledge, back-office operations, and public web presence.',
      cap_jump_a: 'MBOOT Platform',
      cap_jump_b: 'Governance & Approvals',
      cap_jump_c: 'Command Center',
      cap_jump_d: 'Business Knowledge',
      cap_jump_e: 'ERPNext & Operations',
      cap_jump_f: 'Business Website',
      cap_browser_title: 'Explore MBOOT',
      cap_browser_sub: 'A closer look at the capabilities behind your business workspace.',
      cap_filter_all: 'All capabilities',
      cap_filter_platform: 'Platform & governance',
      cap_filter_office: 'Business workspace',
      cap_search_label: 'Search MBOOT capabilities',
      cap_search_placeholder: 'Search capabilities, travel...',
      cap_expand_all: 'Expand all',
      cap_collapse_all: 'Collapse all',
      cap_explore_details: 'Explore details',
      cap_hide_details: 'Hide details',
      cap_area_prefix: 'Area',
      cap_empty_title: 'No matching capabilities found',
      cap_empty_sub: 'Try clearing your search or viewing all capabilities.',
      cap_reset_filters: 'Reset filters',
      cap_close_title: 'Want to see how MBOOT fits your business?',
      cap_close_desc: 'We configure the workspace around your business and onboard using your menus, price lists, policies, or brochures.',
      footer_tagline: 'Your business, booted.',
      footer_control: 'Control & Trust'
    },
    bn: {
      nav_tagline: 'ব্যবসায়িক অপারেটিং পরিবেশ',
      nav_overview: 'ওভারভিউ',
      nav_menu: 'মেনু',
      nav_all_features: 'প্ল্যাটফর্ম সক্ষমতা',
      nav_how: 'কীভাবে কাজ করে',
      nav_workspace: 'কর্মক্ষেত্র',
      nav_verticals: 'ব্যবসার ধরন',
      nav_control: 'নিয়ন্ত্রণ',
      nav_pilot_faq: 'অনবোর্ডিং ও প্রশ্নোত্তর',
      cta_primary: 'ফ্রি সেটআপ কল বুক করুন',
      cta_secondary: '২ মিনিটের ডেমো দেখুন',
      hero_pill: 'প্রথম ১০টি প্রতিষ্ঠাতা ব্যবসার অনবোর্ডিং চলছে',
      hero_title_1: 'আপনার ব্যবসা,',
      hero_title_2: 'বুটেড।',
      hero_sub: 'আপনার ব্যবসার রেকর্ডের ভিত্তিতে AI সহায়তাসহ একটি কর্মক্ষেত্র। প্রতিটি গুরুত্বপূর্ণ সিদ্ধান্তের নিয়ন্ত্রণ থাকবে আপনার টিমের হাতে।',
      hero_desk_request: 'ডেস্ক অনুরোধ',
      hero_statusbar_core: 'MBOOT Core: তথ্য অনুসন্ধান, নীতি যাচাই, মালিকের অনুমোদন',
      hero_statusbar_mode: 'ইন্টারেক্টিভ কর্মক্ষেত্র প্রিভিউ',
      v_cafe: 'ক্যাফে',
      v_cafe_single: 'ক্যাফে',
      v_restaurant: 'রেস্টুরেন্ট',
      v_restaurant_single: 'রেস্টুরেন্ট',
      v_travel: 'ট্রাভেল',
      v_retail: 'রিটেইল',
      hero_replay: 'আবার দেখুন',
      hero_cited: 'উৎস',
      hero_diff_before: 'আগে',
      hero_diff_proposed: 'প্রস্তাবিত',
      hero_diff_record_label: 'রেকর্ড',
      hero_status_awaiting: 'অনুমোদনের অপেক্ষায়',
      hero_status_reviewed: 'স্বাক্ষরিত ও অনুমোদিত',
      hero_badge_review: 'স্বাক্ষরের অপেক্ষায়',
      card_approval_label: 'মালিকের অনুমোদন',
      btn_tap_sign: 'ট্যাপ করে স্বাক্ষর ও অনুমোদন দিন',
      receipt_signed: 'স্বাক্ষরিত ও অনুমোদিত',
      sec2_title: 'আপনার ব্যবসার যোগাযোগমাধ্যম যুক্ত করুন',
      sec2_sub: 'গ্রাহকের কথোপকথন, সোশ্যাল মিডিয়া এবং ব্যবসায়িক সিস্টেমকে একটি সংযুক্ত কর্মপ্রবাহে আনুন।',
      sec2_group_channels: 'গ্রাহক চ্যানেল',
      sec2_group_backoffice: 'সংযুক্ত ব্যাক অফিস',
      sec2_note: 'আপনার ব্যবসায়িক চ্যানেল ও ERPNext অ্যাকাউন্টগুলো নিজস্ব পরিচয় ও অ্যাক্সেস নিয়ন্ত্রণ বজায় রেখেই সরাসরি MBOOT-এর সাথে যুক্ত হয়।',
      int_website: 'আপনার ওয়েবসাইট',
      sec3_title: 'আপনার ব্যবসার টুলগুলো একসঙ্গে কাজ করা উচিত',
      sec3_statement_title: 'একটি সংযুক্ত ব্যবসায়িক পরিবেশ।',
      sec3_body: 'অনেক ব্যবসায় গ্রাহকের কথোপকথন, নথি, রেকর্ড ও দৈনন্দিন কাজের জন্য আলাদা আলাদা সিস্টেম ব্যবহার করা হয়। MBOOT ব্যবসার তথ্য, AI সহায়তা, কর্মীদের কাজের ধারা এবং সংযুক্ত অ্যাপ্লিকেশনকে একটি কর্মক্ষেত্রে আনে, যাতে দলগুলো আরও প্রাসঙ্গিক তথ্য নিয়ে কম বিচ্ছিন্নতার মধ্যে কাজ করতে পারে।',
      sec3_stat1: 'ব্যবসার তথ্য ও দৈনন্দিন কাজের জন্য একটি কর্মক্ষেত্র',
      sec3_stat2: 'গুরুত্বপূর্ণ সিদ্ধান্ত অনুমোদিত ব্যক্তিরাই নেন',
      connected_photo_caption: 'একই দৃশ্যে ব্যবসার তথ্য, মানুষ ও দৈনন্দিন কাজ',
      sec3_one_label: 'একটি',
      sec3_people_label: 'মানুষ',
      sec4_title: 'আপনার টিমের সাথে MBOOT কীভাবে কাজ করে',
      sec4_sub: 'MBOOT আপনার ব্যবসার রেকর্ড, AI প্রস্তুতি এবং দৈনন্দিন কার্যক্রমকে একত্র করে, এবং প্রতিটি গুরুত্বপূর্ণ সিদ্ধান্ত মানুষের পর্যালোচনায় রাখে।',
      trust1_title: 'ব্যবসাকে বুঝুন',
      trust1_desc: 'MBOOT আপনার ব্যবসায়িক জ্ঞানভান্ডার ও সংযুক্ত অ্যাপ্লিকেশন থেকে প্রাসঙ্গিক তথ্য সংগ্রহ করে, যাতে কর্মীরা প্রতিটি উত্তরের সঠিক উৎস দেখতে পারেন।',
      trust1_tag: 'ব্যবসার প্রেক্ষাপট',
      trust2_title: 'কাজের প্রস্তুতি নিন',
      trust2_desc: 'সহকারী গ্রাহকের উত্তর, কোটেশন এবং ব্যবসায়িক রেকর্ডের আপডেট খসড়া করে রাখে, যাতে চূড়ান্ত হওয়ার আগে আপনার টিম পর্যালোচনা করতে পারে।',
      trust2_tag: 'প্রস্তুতকৃত কাজ',
      trust3_title: 'নিয়ন্ত্রণ থাকুক মানুষের হাতে',
      trust3_desc: 'ভূমিকাভিত্তিক অনুমতি ও স্বাক্ষরিত অনুমোদন ধাপ নিশ্চিত করে, যাতে সংবেদনশীল বা ব্যবসা-পরিবর্তনকারী কাজ অনুমোদিত ব্যক্তির স্বাক্ষর ছাড়া না হয়।',
      trust3_tag: 'মানব তত্ত্বাবধান',
      sec5_title: 'ব্যবসার তথ্য থেকে পর্যালোচিত সিদ্ধান্ত',
      sec5_sub: 'একটি অনুরোধ কীভাবে কাউন্টারের প্রেক্ষাপট ও AI প্রস্তুতি থেকে স্বাক্ষরিত অনুমোদন এবং আপডেট করা রেকর্ডে পৌঁছায় তা দেখুন।',
      journey_choose_example: 'একটি ব্যবসায়িক কর্মপ্রবাহ বেছে নিন',
      journey_human_checkpoint: 'মানব অনুমোদনের ধাপ',
      sec6_title: 'প্রয়োজনীয় কাজের জন্য একটি কর্মক্ষেত্র',
      sec6_sub: 'MBOOT আপনার মূল কর্মক্ষেত্র, AI অর্কেস্ট্রেশন এবং সংযুক্ত ব্যবসায়িক অ্যাপ্লিকেশনগুলোকে এক পরিবেশে নিয়ে আসে।',
      architecture_platform_label: 'MBOOT Platform',
      architecture_title: 'MBOOT Platform: একটি মাল্টি-টেন্যান্ট ব্যবসায়িক পরিবেশ',
      architecture_copy: 'আলাদা ব্যবসায়িক কর্মক্ষেত্রগুলো নিজস্ব প্রেক্ষাপট, ব্যবহারকারী, ভূমিকা, অনুমতি ও কনফিগারেশন বজায় রেখে প্ল্যাটফর্ম সেবা ব্যবহার করে।',
      architecture_tenant_step: 'ব্যবসার প্রেক্ষাপট',
      architecture_tenant_name: 'টেন্যান্ট কর্মক্ষেত্র',
      architecture_tenant_desc: 'প্রতিটি প্রতিষ্ঠানের ব্যবসার তথ্য, মানুষ, ভূমিকা, অনুমতি ও সেটিংস নিজস্ব টেন্যান্ট প্রসঙ্গে আলাদা রাখা হয়।',
      arch_tenant_inara: 'ট্রাভেল প্যাকেজ, যাত্রা, কর্মীদের ভূমিকা',
      arch_tenant_munchies: 'মেনু, শিফট মূল্য, আউটলেট অনুমোদন',
      architecture_core_step: 'কেন্দ্রীয় অর্কেস্ট্রেশন ও নীতি স্তর',
      architecture_core_desc: 'অভ্যন্তরীণ ইন্টেলিজেন্স ও অর্কেস্ট্রেশন ইঞ্জিন, যা মেমোরি, তথ্য অনুসন্ধান, নীতি, অনুমতি ও ইন্টিগ্রেশন সেবা পরিচালনা করে।',
      arch_pill_memory: 'মেমোরি ও প্রেক্ষাপট',
      arch_pill_retrieval: 'তথ্য অনুসন্ধান',
      arch_pill_policy: 'নীতি ও অনুমতি',
      arch_pill_approval: 'মানব অনুমোদন ধাপ',
      arch_pill_integrations: 'ইন্টিগ্রেশন সেবা',
      architecture_surface_step: 'কর্মীদের অভিজ্ঞতা',
      architecture_command_desc: 'কর্মী, ব্যবসার প্রেক্ষাপট, AI সহায়তা ও অনুমোদন পর্যালোচনার জন্য ব্রাউজারভিত্তিক কর্মক্ষেত্র।',
      architecture_mobile_desc: 'দৈনন্দিন কর্মক্ষেত্রের তথ্য ও অনুমোদন সরাসরি ফোনে নিয়ে আসা মোবাইল সহচর অ্যাপ।',
      architecture_systems_label: 'সংযুক্ত বাহ্যিক সিস্টেম',
      arch_erp_sub: 'ব্যাক-অফিস রেকর্ড, হিসাব, স্টক ও POS',
      architecture_systems_copy: 'ব্যাক-অফিস রেকর্ড কর্মীদের কাজে সহায়তা করে এবং অনুমোদিত MBOOT কর্মপ্রবাহ থেকে সরাসরি আপডেট গ্রহণ করে।',
      architecture_external_note: 'বাহ্যিক অ্যাপ্লিকেশনগুলোর নিজস্ব পরিচয় ও অ্যাকাউন্ট মালিকানা আপনার কর্মক্ষেত্রে অক্ষুণ্ণ থাকে।',
      modules_layer2_title: 'সক্ষমতা ও কর্মক্ষেত্রের পরিধি',
      modules_layer2_sub: 'আজ আপনার টিমের প্রয়োজনীয় মডিউলগুলো চালু করুন এবং ব্যবসা বাড়ার সাথে সাথে সহজেই পরিসর বাড়ান।',
      modules_group_core: 'মূল কর্মক্ষেত্র ও কার্যক্রম',
      modules_group_extensions: 'সহচর অ্যাপ, ওয়েব ও সংযুক্ত চ্যানেল',
      mod1_tag: 'সমন্বিত সাপোর্ট কর্মক্ষেত্র',
      mod1_title: 'গ্রাহক কথোপকথন',
      mod1_desc: 'ব্যবসায়িক রেকর্ডের সম্পূর্ণ প্রেক্ষাপটসহ গ্রাহকের প্রশ্ন ও কর্মীদের কথোপকথন একটি সমন্বিত ডেস্ক কর্মক্ষেত্রে আনুন।',
      mod2_tag: 'ব্যবসায়িক কার্যক্রম',
      mod2_title: 'ব্যবসায়িক রেকর্ড ও ট্রাভেল',
      mod2_desc: 'ERPNext-সংযুক্ত কর্মপ্রবাহের মাধ্যমে অর্ডার, ট্রাভেল প্যাকেজ, যাত্রা, কোটেশন ও বুকিং রেকর্ড পরিচালনা করুন।',
      mod3_tag: 'সংযুক্ত অ্যাপ্লিকেশন',
      mod3_title: 'হিসাব ও ইনভেন্টরি',
      mod3_desc: 'আপনার দৈনন্দিন MBOOT ব্যবসায়িক পরিবেশের ভেতরেই ERPNext-এর সাথে হিসাব, স্টক ও ইনভয়েস সমন্বিত রাখুন।',
      mod4_tag: 'রিটেইল কার্যপ্রবাহ',
      mod4_title: 'পয়েন্ট অব সেল (POS)',
      mod4_desc: 'ব্যাক-অফিস ইনভেন্টরি ও হিসাবের সাথে সরাসরি যুক্ত কাউন্টার অর্ডার, রসিদ এবং দৈনিক শিফট হিসাব মিলানো পরিচালনা করুন।',
      mod5_tag: 'পাবলিক উপস্থিতি',
      mod5_title: 'ব্যবসায়িক ওয়েবসাইট',
      mod5_desc: 'আপনার টেন্যান্ট কর্মক্ষেত্র থেকে সরাসরি অনলাইনে সেবা, অফার, যোগাযোগ ও সহায়তা পেজ উপস্থাপন করুন।',
      mod6_tag: 'সংযুক্ত চ্যানেল',
      mod6_title: 'সোশ্যাল পাবলিশিং',
      mod6_desc: 'আপনার কর্মক্ষেত্র থেকেই ঘোষণা ও সোশ্যাল আপডেট সমন্বয় করতে ব্যবসায়িক অ্যাকাউন্টে TryPost সংযুক্ত করুন।',
      mod7_tag: 'মোবাইল সহচর অ্যাপ',
      mod7_title: 'MBOOT Mobile',
      mod7_desc: 'কর্মীদের আপডেট, ব্যবসার তথ্য এবং মালিকের অনুমোদনে মোবাইল অ্যাক্সেসের মাধ্যমে সবসময় সংযুক্ত থাকুন।',
      sec7_title: 'আপনার ব্যবসার তথ্য দিয়ে শুরু করুন',
      sec7_sub: 'মেনু, মূল্যতালিকা বা নীতিমালা শেয়ার করুন। আমরা একসঙ্গে আপনার মূল তথ্যসূত্র সাজিয়ে আপনার কাজের ধরন অনুযায়ী কর্মক্ষেত্র তৈরি করি।',
      sec7_step1_title: 'আপনার ব্যবহৃত নথি দিন',
      sec7_step1_desc: 'মেনু, মূল্যতালিকা বা নীতিমালা',
      sec7_step2_title: 'একসঙ্গে পর্যালোচনা করুন',
      sec7_step2_desc: 'কোন তথ্যটি নির্ভরযোগ্য তা ঠিক করুন',
      sec7_step3_title: 'কর্মক্ষেত্র চালু করুন',
      sec7_step3_desc: 'যাচাইকৃত রেকর্ড নিয়ে শুরু করুন',
      sec7_demo_business: 'নর্থ এন্ড ক্যাফে, মেনু',
      sec7_demo_flag: 'দামে অমিল',
      sec7_flag_confirmed: 'উৎস নিশ্চিত',
      sec7_demo_prompt: 'আপনার কর্মক্ষেত্রের জন্য সঠিক তথ্যসূত্র বেছে নিন:',
      sec7_demo_source_a: 'অনুমোদিত মেনু',
      sec7_demo_source_b: 'অনবোর্ডিং নোট',
      sec7_resolved_a: 'নিশ্চিত হয়েছে: MBOOT Core কর্মীদের উত্তর ও POS-এ অনুমোদিত মেনু (৩২০ টাকা) ব্যবহার করবে।',
      sec7_resolved_b: 'নিশ্চিত হয়েছে: MBOOT Core কর্মীদের উত্তর ও POS-এ অনবোর্ডিং নোট (৩০০ টাকা) ব্যবহার করবে।',
      setup_example_qualifier: 'দৈনন্দিন কাজে ব্যবহারের আগে আপনার টিম চূড়ান্ত মূল্য ও নীতিমালা নিশ্চিত করে।',
      sec9_title: 'আপনার ব্যবসা অনুযায়ী কনফিগার',
      sec9_sub: 'বাংলা ও ইংরেজি, স্থানীয় মুদ্রা, শিফটভিত্তিক ব্যবসায়িক সময়, হিসাব মিলানো এবং গ্রাহক যোগাযোগ চ্যানেল আপনার কাজের ধরন অনুযায়ী সাজানো।',
      local_photo_caption: 'প্রতিটি ব্যবসা যেভাবে কাজ করে, সেই অনুযায়ী কনফিগার করা',
      loc1_title: 'বাংলা ও ইংরেজি অভিজ্ঞতা',
      loc1_desc: 'আপনার সম্পূর্ণ কর্মক্ষেত্রে বাংলা, ইংরেজি এবং দৈনন্দিন দ্বিভাষিক কথোপকথনে স্বাচ্ছন্দ্যে কাজ করুন।',
      loc2_title: 'গ্রাহক যোগাযোগ চ্যানেল',
      loc2_desc: 'আপনার WhatsApp, Messenger এবং ওয়েব অনুসন্ধানগুলো একটি গোছানো ইনবক্সে সংযুক্ত করে টিমের কাছে সহজে হস্তান্তর করুন।',
      loc3_title: 'স্থানীয় মুদ্রা, ব্যবসার সময় ও হিসাব মিলানো',
      loc3_desc: 'BDT (৳) বা আপনার স্থানীয় মুদ্রা, শিফটভিত্তিক ব্যবসার সময় এবং ওপেনিং/ক্লোজিং ক্যাশ ড্রয়ার হিসাব মিলানোর জন্য প্রস্তুত।',
      sec10_title: 'নিয়ন্ত্রণ থাকুক আপনার হাতেই',
      sec10_sub: 'স্পষ্ট অনুমতি ও মানব পর্যালোচনা টিমকে AI ব্যবহার করতে সাহায্য করে, এবং ব্যবসায়িক সিদ্ধান্তের পূর্ণ দায়িত্ব মানুষের কাছেই থাকে।',
      sec10_arch_link: 'অনুমতি ও গভর্ন্যান্স দেখুন',
      security_photo_caption: 'গুরুত্বপূর্ণ ব্যবসায়িক সিদ্ধান্ত অনুমোদিত ব্যক্তিরাই নেন',
      sec10_c1_title: 'আপনার অনুমোদনের সীমা',
      sec10_c1_desc: 'ভূমিকাভিত্তিক অনুমতি ও অনুমোদন নীতিমালা ঠিক করে কোন কাজ কর্মীরা সরাসরি করবেন এবং কোনটিতে মালিকের স্বাক্ষর লাগবে।',
      sec10_c2_title: 'নিয়ন্ত্রিত কাজের রেকর্ড',
      sec10_c2_desc: 'স্বাক্ষরিত অনুমোদন ও কার্যকলাপের লগ আপনার কর্মক্ষেত্রের প্রতিটি পর্যালোচিত পরিবর্তনের স্পষ্ট ও যাচাইযোগ্য রেকর্ড রাখে।',
      sec10_c3_title: 'প্রতিটি ব্যবসার নিজস্ব প্রেক্ষাপট',
      sec10_c3_desc: 'প্রতিটি ব্যবসা নিজস্ব তথ্য, ব্যবহারকারী, ভূমিকা ও নিরাপত্তা সীমাসহ সম্পূর্ণ আলাদা টেন্যান্ট প্রসঙ্গে পরিচালিত হয়।',
      sec10_c4_title: 'সিদ্ধান্ত নেন মানুষ',
      sec10_c4_desc: 'প্রস্তাবিত ব্যবসায়িক পরিবর্তন কার্যকর হওয়ার আগে অনুমোদিত ব্যক্তির পর্যালোচনা, অনুমোদন বা প্রত্যাখ্যানের জন্য স্পষ্টভাবে উপস্থাপন করা হয়।',
      sec11_title: 'হ্যালো, আমি কাজী।',
      sec11_p1: 'ব্যবসার তথ্য, কর্মীদের কাজ এবং AI সহায়তাকে একত্র করতে MBOOT তৈরি করেছি, যাতে ব্যবসা পরিচালনার গুরুত্বপূর্ণ সিদ্ধান্তের নিয়ন্ত্রণ আপনার হাতেই থাকে।',
      sec11_p2: 'MBOOT আপনার টিমকে যাচাইকৃত ব্যবসায়িক রেকর্ড নিয়ে কাজ করতে সাহায্য করে এবং প্রতিটি গুরুত্বপূর্ণ পরিবর্তন আপনার স্বাক্ষরের অধীনে রাখে।',
      sec11_commit1_title: 'মালিকের স্বাক্ষর',
      sec11_stat1: 'প্রতিটি আর্থিক বা রেকর্ড পরিবর্তনকারী আপডেট অনুমোদিত পর্যালোচনার মধ্য দিয়ে যায়',
      founder_pilot_count: '১০টি প্রতিষ্ঠাতা ব্যবসা',
      sec11_stat2: 'আপনার ব্যবসার রেকর্ডের ভিত্তিতে হাতে-কলমে অনবোর্ডিং ব্যাচ',
      sec11_role: 'প্রতিষ্ঠাতা, MBOOT, ঢাকা',
      sec11_link: 'সরাসরি কথা বলুন',
      faq_pilot_label: 'প্রতিষ্ঠাতা অনবোর্ডিং, ১০টি ব্যবসার জন্য',
      sec12_title: 'আপনার MBOOT কর্মক্ষেত্র চালু করুন',
      sec12_sub: 'আপনার মেনু, মূল্যতালিকা, নীতিমালা এবং সংযুক্ত ব্যবসায়িক অ্যাপ্লিকেশন দিয়ে আমরা হাতে-কলমে কর্মক্ষেত্র কনফিগার করি।',
      faq_heading: 'ব্যবসা মালিকদের সাধারণ প্রশ্ন',
      faq1_q: 'কীভাবে শুরু করব, এবং শুধু প্রয়োজনীয় মডিউলগুলো কি চালু করা যাবে?',
      faq1_a: 'হ্যাঁ। MBOOT সম্পূর্ণ মডিউলার। আপনি Command Center, ব্যবসায়িক জ্ঞান ও ERPNext কর্মপ্রবাহ দিয়ে শুরু করে পরে প্রয়োজনমতো নতুন চ্যানেল ও মডিউল যুক্ত করতে পারেন।',
      faq2_q: 'AI কি নিজে ব্যবসায়িক রেকর্ড পরিবর্তন বা রিফান্ড দিতে পারে?',
      faq2_a: 'না। MBOOT Core প্রস্তাবিত উত্তর ও রেকর্ডের পরিবর্তন তৈরি করে এবং অনুমোদিত ব্যক্তির স্বাক্ষর না হওয়া পর্যন্ত অনুমোদন তালিকায় অপেক্ষায় রাখে।',
      faq3_q: 'MBOOT কি বাংলা, ইংরেজি এবং স্থানীয় মুদ্রা সমর্থন করে?',
      faq3_a: 'হ্যাঁ। আপনার কর্মক্ষেত্র বাংলা ও ইংরেজির পাশাপাশি BDT (৳) বা স্থানীয় মুদ্রা, শিফটভিত্তিক ব্যবসার সময় এবং দৈনিক ওপেনিং/ক্লোজিং হিসাব মিলানো সমর্থন করে।',
      faq4_q: 'MBOOT কীভাবে ERPNext ও আমাদের চ্যানেলগুলোর সাথে যুক্ত হয়?',
      faq4_a: 'MBOOT প্রতিটি বাহ্যিক সিস্টেমের নিজস্ব অ্যাকাউন্ট মালিকানা ও টেন্যান্ট বিচ্ছিন্নতা বজায় রেখেই আপনার ERPNext ব্যাক-অফিস ও যোগাযোগ চ্যানেলের সাথে সরাসরি সংযুক্ত হয়।',
      faq5_q: 'আমাদের মেনু বা মূল্যতালিকা দিয়ে অনবোর্ডিং করতে কত সময় লাগে?',
      faq5_a: 'একটি ফ্রি সেটআপ কল বুক করে আপনার মেনু, ব্রোশিওর, মূল্যতালিকা বা নীতিমালা শেয়ার করুন। আমরা একসঙ্গে যাচাই করে হাতে-কলমে আপনার টিমকে চালু করে দিই।',
      cap_back: 'ওভারভিউতে ফিরুন',
      cap_title: 'MBOOT প্ল্যাটফর্মের ভেতরে',
      cap_lead: 'ছয়টি সংযুক্ত ক্ষেত্র, যা আপনার মাল্টি-টেন্যান্ট কর্মক্ষেত্র, গভর্ন্যান্স, কর্মীদের টুল, ব্যবসায়িক জ্ঞান, ব্যাক-অফিস অপারেশন এবং পাবলিক ওয়েব উপস্থিতিকে একত্র করে।',
      cap_jump_a: 'MBOOT প্ল্যাটফর্ম',
      cap_jump_b: 'গভর্ন্যান্স ও অনুমোদন',
      cap_jump_c: 'কমান্ড সেন্টার',
      cap_jump_d: 'ব্যবসায়িক জ্ঞান',
      cap_jump_e: 'ERPNext ও কার্যক্রম',
      cap_jump_f: 'ব্যবসায়িক ওয়েবসাইট',
      cap_browser_title: 'MBOOT ঘুরে দেখুন',
      cap_browser_sub: 'আপনার ব্যবসায়িক কর্মক্ষেত্রের পেছনের সক্ষমতাগুলো আরও কাছ থেকে দেখুন।',
      cap_filter_all: 'সব সক্ষমতা',
      cap_filter_platform: 'প্ল্যাটফর্ম ও গভর্ন্যান্স',
      cap_filter_office: 'ব্যবসায়িক কর্মক্ষেত্র',
      cap_search_label: 'MBOOT সক্ষমতা খুঁজুন',
      cap_search_placeholder: 'সক্ষমতা, ট্রাভেল বা অনুমোদন খুঁজুন...',
      cap_expand_all: 'সবগুলো খুলুন',
      cap_collapse_all: 'সবগুলো বন্ধ করুন',
      cap_explore_details: 'বিস্তারিত দেখুন',
      cap_hide_details: 'বিস্তারিত লুকান',
      cap_area_prefix: 'ক্ষেত্র',
      cap_empty_title: 'কোনো মিল পাওয়া যায়নি',
      cap_empty_sub: 'অনুসন্ধান মুছে ফেলুন অথবা সব সক্ষমতা দেখুন।',
      cap_reset_filters: 'ফিল্টার রিসেট করুন',
      cap_close_title: 'দেখতে চান MBOOT আপনার ব্যবসার সাথে কীভাবে মানিয়ে নেয়?',
      cap_close_desc: 'আমরা আপনার ব্যবসার ধরন অনুযায়ী কর্মক্ষেত্র সাজাই এবং আপনার মেনু, মূল্যতালিকা, নীতিমালা বা ব্রোশিওর দিয়ে অনবোর্ডিং সম্পন্ন করি।',
      footer_tagline: 'আপনার ব্যবসা, বুটেড।',
      footer_control: 'নিয়ন্ত্রণ ও বিশ্বাস'
    }
  };

  // Vertical-Specific Hero Scenarios (EN & BN)
  const verticalScenarios = {
    cafe: {
      badge: 'Dhaka Café Counter',
      custName: 'Counter Staff',
      custTime: 'WhatsApp, Just now',
      custMsg: '“Confirm the Iced Oat Latte price and stage today’s seasonal special update.”',
      botReply: 'Iced Oat Latte is BDT 320 on your approved menu. I have prepared the seasonal price update for owner sign-off.',
      sourceDoc: 'Approved Café Menu',
      appTitle: 'Update Daily Menu Item',
      appDesc: 'Review the prepared update before MBOOT Core writes it to your connected ERPNext item list.',
      diffOld: 'BDT 320',
      diffNew: 'BDT 350 (Seasonal)',
      diffRecord: 'ERPNext POS Item',
      receiptNote: 'Approval recorded and synced with your ERPNext POS item list.'
    },
    restaurant: {
      badge: 'Dhaka Kitchen & Dining',
      custName: 'Floor Manager',
      custTime: 'Command Center, Just now',
      custMsg: '“Prepare a private dinner quote for 12 guests using our current catering rates.”',
      botReply: 'Catering set menu is BDT 1,540 per guest including service. Draft quote prepared for manager approval.',
      sourceDoc: 'Approved Catering Rate Sheet',
      appTitle: 'Approve Group Booking Quote',
      appDesc: 'Review the staged quote before issuing it to the guest and logging the order in ERPNext.',
      diffOld: 'Draft enquiry',
      diffNew: 'BDT 18,480 (12 guests)',
      diffRecord: 'ERPNext Sales Order',
      receiptNote: 'Signed quote confirmed and logged in ERPNext Sales Orders.'
    },
    travel: {
      badge: 'Inara Holidays',
      custName: 'Travel Desk',
      custTime: 'Desk Inbox, Just now',
      custMsg: '“Check availability for the Cox’s Bazar 3-night departure and stage 4 seats.”',
      botReply: '6 seats remain on the Friday departure at BDT 14,500 per traveller. Reservation update staged for sign-off.',
      sourceDoc: 'Cox’s Bazar Package Sheet',
      appTitle: 'Confirm Departure Reservation',
      appDesc: 'Verify seat allocation and quoted fare before committing the booking update to travel records.',
      diffOld: '4 seats held',
      diffNew: 'Booking #IH-204 confirmed',
      diffRecord: 'ERPNext Travel Core',
      receiptNote: 'Booking #IH-204 confirmed and recorded in ERPNext Travel Core.'
    },
    retail: {
      badge: 'Munchies HQ',
      custName: 'Store Supervisor',
      custTime: 'Counter Desk, Just now',
      custMsg: '“Check return eligibility for order #MH-812 and stage the store credit.”',
      botReply: 'Order #MH-812 is within your 7-day return policy. Store credit of BDT 1,200 is staged for owner approval.',
      sourceDoc: 'Approved Store Return Policy',
      appTitle: 'Approve Store Credit Issue',
      appDesc: 'Review the credit note amount before MBOOT Core posts it to your ERPNext ledger.',
      diffOld: 'Order #MH-812 paid',
      diffNew: 'BDT 1,200 store credit',
      diffRecord: 'ERPNext Credit Note',
      receiptNote: 'Credit note signed and posted to your ERPNext accounting ledger.'
    }
  };

  const verticalScenariosBn = {
    cafe: {
      badge: 'ঢাকা ক্যাফে কাউন্টার',
      custName: 'কাউন্টার কর্মী',
      custTime: 'WhatsApp, এইমাত্র',
      custMsg: '“আইসড ওট লাতের দাম নিশ্চিত করুন এবং আজকের সিজনাল স্পেশাল আপডেট প্রস্তুত করুন।”',
      botReply: 'অনুমোদিত মেনু অনুযায়ী আইসড ওট লাতের দাম ৩২০ টাকা। মালিকের স্বাক্ষরের জন্য সিজনাল মূল্য আপডেট প্রস্তুত করা হয়েছে।',
      sourceDoc: 'অনুমোদিত ক্যাফে মেনু',
      appTitle: 'দৈনিক মেনু আইটেম আপডেট',
      appDesc: 'আপনার সংযুক্ত ERPNext আইটেম তালিকায় লেখার আগে প্রস্তুতকৃত আপডেটটি পর্যালোচনা করুন।',
      diffOld: '৩২০ টাকা',
      diffNew: '৩৫০ টাকা (সিজনাল)',
      diffRecord: 'ERPNext POS আইটেম',
      receiptNote: 'অনুমোদন সংরক্ষিত হয়েছে এবং ERPNext POS আইটেম তালিকায় সমন্বয় হয়েছে।'
    },
    restaurant: {
      badge: 'ঢাকা কিচেন ও ডাইনিং',
      custName: 'ফ্লোর ম্যানেজার',
      custTime: 'Command Center, এইমাত্র',
      custMsg: '“বর্তমান ক্যাটারিং রেট অনুযায়ী ১২ জন অতিথির প্রাইভেট ডিনার কোটেশন প্রস্তুত করুন।”',
      botReply: 'ক্যাটারিং সেট মেনু জনপ্রতি ১,৫৪০ টাকা। ম্যানেজারের অনুমোদনের জন্য খসড়া কোটেশন প্রস্তুত করা হয়েছে।',
      sourceDoc: 'অনুমোদিত ক্যাটারিং রেট শিট',
      appTitle: 'গ্রুপ বুকিং কোটেশন অনুমোদন',
      appDesc: 'অতিথিকে পাঠানোর ও ERPNext-এ অর্ডার নথিভুক্ত করার আগে কোটেশনটি যাচাই করুন।',
      diffOld: 'খসড়া অনুসন্ধান',
      diffNew: '১৮,৪৮০ টাকা (১২ অতিথি)',
      diffRecord: 'ERPNext সেলস অর্ডার',
      receiptNote: 'স্বাক্ষরিত কোটেশন নিশ্চিত হয়েছে এবং ERPNext সেলস অর্ডারে যুক্ত হয়েছে।'
    },
    travel: {
      badge: 'Inara Holidays',
      custName: 'ট্রাভেল ডেস্ক',
      custTime: 'ডেস্ক ইনবক্স, এইমাত্র',
      custMsg: '“কক্সবাজার ৩ রাতের যাত্রায় সিট যাচাই করুন এবং ৪টি সিট বুকিংয়ের জন্য প্রস্তুত করুন।”',
      botReply: 'শুক্রবারের যাত্রায় জনপ্রতি ১৪,৫০০ টাকায় ৬টি সিট ফাঁকা আছে। অনুমোদনের জন্য বুকিং আপডেট প্রস্তুত করা হয়েছে।',
      sourceDoc: 'কক্সবাজার প্যাকেজ শিট',
      appTitle: 'যাত্রার রিজার্ভেশন নিশ্চিত করুন',
      appDesc: 'ট্রাভেল রেকর্ডে চূড়ান্ত করার আগে সিট বরাদ্দ ও ভাড়া যাচাই করুন।',
      diffOld: '৪টি সিট হোল্ড',
      diffNew: 'বুকিং #IH-204 নিশ্চিত',
      diffRecord: 'ERPNext ট্রাভেল কোর',
      receiptNote: 'বুকিং #IH-204 নিশ্চিত হয়েছে এবং ERPNext ট্রাভেল কোরে নথিভুক্ত হয়েছে।'
    },
    retail: {
      badge: 'Munchies HQ',
      custName: 'স্টোর সুপারভাইজার',
      custTime: 'কাউন্টার ডেস্ক, এইমাত্র',
      custMsg: '“অর্ডার #MH-812 এর রিটার্ন নীতিমালা যাচাই করুন এবং স্টোর ক্রেডিট প্রস্তুত করুন।”',
      botReply: 'অর্ডার #MH-812 আপনার ৭ দিনের রিটার্ন নীতির আওতায় আছে। মালিকের অনুমোদনের জন্য ১,২০০ টাকা স্টোর ক্রেডিট প্রস্তুত হয়েছে।',
      sourceDoc: 'অনুমোদিত স্টোর রিটার্ন নীতিমালা',
      appTitle: 'স্টোর ক্রেডিট অনুমোদন করুন',
      appDesc: 'ERPNext লেজারে পোস্ট করার আগে ক্রেডিট নোটের পরিমাণ পর্যালোচনা করুন।',
      diffOld: 'অর্ডার #MH-812 পরিশোধিত',
      diffNew: '১,২০০ টাকা স্টোর ক্রেডিট',
      diffRecord: 'ERPNext ক্রেডিট নোট',
      receiptNote: 'ক্রেডিট নোট স্বাক্ষরিত হয়েছে এবং আপনার ERPNext লেজারে পোস্ট হয়েছে।'
    }
  };

  // 24 Distinct Local Industry Photographs for Journey (4 industries x 6 stages — zero reuse)
  const journeyVisualsByVertical = {
    cafe: [
      { src: '/figure/journey/cafe-1.jpg', alt: 'Roastery coffee bins and counter context prepared for service' },
      { src: '/figure/journey/cafe-2.jpg', alt: 'Barista pulling espresso at the café counter during service' },
      { src: '/figure/journey/cafe-3.jpg', alt: 'Fresh almond croissant plated at a wooden café table' },
      { src: '/figure/journey/cafe-4.jpg', alt: 'Seasonal matcha latte prepared with rosetta art' },
      { src: '/figure/journey/cafe-5.jpg', alt: 'Café owner reviewing prepared updates on a laptop by the window' },
      { src: '/figure/journey/cafe-6.jpg', alt: 'Finished cappuccino served at the table after menu sync' }
    ],
    restaurant: [
      { src: '/figure/journey/restaurant-1.jpg', alt: 'Warm dining room and bar prepared before evening service' },
      { src: '/figure/journey/restaurant-2.jpg', alt: 'Laid dining table beneath an arched window ready for guests' },
      { src: '/figure/journey/restaurant-3.jpg', alt: 'Kitchen cooks preparing fresh ingredients at the station' },
      { src: '/figure/journey/restaurant-4.jpg', alt: 'Chef hands plating dishes along the steel kitchen pass' },
      { src: '/figure/journey/restaurant-5.jpg', alt: 'Finished dessert course checked prior to guest service' },
      { src: '/figure/journey/restaurant-6.jpg', alt: 'Evening dining service running smoothly across the restaurant floor' }
    ],
    travel: [
      { src: '/figure/journey/travel-1.jpg', alt: 'Boutique resort suite included in curated travel packages' },
      { src: '/figure/journey/travel-2.jpg', alt: 'Travel agency desk where staff review client enquiries' },
      { src: '/figure/journey/travel-3.jpg', alt: 'Sunlit coastal terrace representing verified destination inventory' },
      { src: '/figure/journey/travel-4.jpg', alt: 'International airport terminal at dusk ahead of scheduled departure' },
      { src: '/figure/journey/travel-5.jpg', alt: 'Hotel courtyard pool confirmed for group accommodation allocation' },
      { src: '/figure/journey/travel-6.jpg', alt: 'Aircraft wing at golden hour reflecting confirmed travel itinerary' }
    ],
    retail: [
      { src: '/figure/journey/retail-1.jpg', alt: 'Modern retail shop shelves and counter organized for daily trade' },
      { src: '/figure/journey/retail-2.jpg', alt: 'Shop floor shelves stocked for customer product enquiries' },
      { src: '/figure/journey/retail-3.jpg', alt: 'Handcrafted ceramics arranged cleanly across inventory shelves' },
      { src: '/figure/journey/retail-4.jpg', alt: 'Shop staff preparing a custom customer order at the counter' },
      { src: '/figure/journey/retail-5.jpg', alt: 'Store owner reviewing inventory and order adjustments at the workbench' },
      { src: '/figure/journey/retail-6.jpg', alt: 'Stacked silk textiles reconciled cleanly in retail inventory' }
    ]
  };

  // 6-Step Journey Data per Vertical (EN & BN — all 4 verticals)
  const journeyData = {
    cafe: [
      { step: 'Business context', title: 'Connect your menu & policies', desc: 'Your café uploads its approved menu, pricing, and operating policies into your MBOOT tenant workspace.' },
      { step: 'Staff request', title: 'Ask the assistant', desc: 'A counter staff member asks a pricing, allergen, or daily special question inside Command Center.' },
      { step: 'Review sources', title: 'Verify cited context', desc: 'MBOOT surfaces the exact menu item and policy line so staff answer with zero guesswork.' },
      { step: 'Prepare a change', title: 'Draft the update', desc: 'When a price adjustment or refund is needed, MBOOT Core stages the proposed record update.' },
      { step: 'Human decision', title: 'Approve or reject', desc: 'The owner or manager reviews the before-and-after diff and signs off before anything changes.' },
      { step: 'Recorded outcome', title: 'Sync counter & books', desc: 'Approved updates write directly to your connected ERPNext POS records with a complete audit trail.' }
    ],
    restaurant: [
      { step: 'Business context', title: 'Organize service & catering rates', desc: 'Store dining menus, private catering packages, and shift schedules in one authoritative workspace.' },
      { step: 'Staff request', title: 'Handle floor enquiries', desc: 'Floor managers check group dining terms, rates, and availability inside Command Center.' },
      { step: 'Review sources', title: 'Verify quoted prices', desc: 'Staff inspect the exact rate sheet before sharing catering or event figures with guests.' },
      { step: 'Prepare a change', title: 'Stage quotes & orders', desc: 'MBOOT prepares booking quotes and sales order updates for management review.' },
      { step: 'Human decision', title: 'Sign off before posting', desc: 'An authorized manager approves discounts, catering quotes, or ledger adjustments.' },
      { step: 'Recorded outcome', title: 'Keep books aligned', desc: 'Approved orders and shift totals stay synchronized with ERPNext accounting and POS records.' }
    ],
    travel: [
      { step: 'Business context', title: 'Centralize travel packages', desc: 'Keep itineraries, departures, seat inventory, and booking policies unified in your travel workspace.' },
      { step: 'Staff request', title: 'Check live departures', desc: 'Travel agents query packages, fares, and booking records directly inside Command Center.' },
      { step: 'Review sources', title: 'Confirm fares & terms', desc: 'Agents verify deterministic quotes and cancellation rules directly from approved travel sheets.' },
      { step: 'Prepare a change', title: 'Draft reservations', desc: 'MBOOT Core prepares seat allocations, booking updates, and itinerary replies for supervisor review.' },
      { step: 'Human decision', title: 'Authorize the booking', desc: 'An authorized travel lead signs off on seat confirmations, fare changes, or refunds.' },
      { step: 'Recorded outcome', title: 'Commit travel records', desc: 'Signed booking updates post directly to ERPNext Travel Core with traceable approval history.' }
    ],
    retail: [
      { step: 'Business context', title: 'Unify catalog & return rules', desc: 'Bring product catalogs, store pricing, and return policies into one isolated tenant workspace.' },
      { step: 'Staff request', title: 'Answer stock & order queries', desc: 'Counter staff check item availability, bundle pricing, or customer order eligibility in seconds.' },
      { step: 'Review sources', title: 'Check inventory & policy', desc: 'MBOOT cites current stock counts and exact return rules directly from your approved records.' },
      { step: 'Prepare a change', title: 'Stage credit notes & updates', desc: 'When a return, discount, or stock adjustment is requested, MBOOT Core drafts the ERPNext entry.' },
      { step: 'Human decision', title: 'Owner or manager sign-off', desc: 'The store manager reviews the credit note or stock change and approves it at the gate.' },
      { step: 'Recorded outcome', title: 'Reconcile counter & ledger', desc: 'Signed credit notes and stock updates sync cleanly with ERPNext POS and accounting.' }
    ]
  };

  const journeyDataBn = {
    cafe: [
      { step: 'ব্যবসার প্রেক্ষাপট', title: 'মেনু ও নীতিমালা যুক্ত করুন', desc: 'আপনার ক্যাফে অনুমোদিত মেনু, মূল্যতালিকা ও পরিচালন নীতিমালা MBOOT টেন্যান্ট কর্মক্ষেত্রে সংরক্ষণ করে।' },
      { step: 'কর্মীর অনুরোধ', title: 'সহকারীর কাছে জানতে চান', desc: 'কাউন্টার কর্মী Command Center-এ দাম, উপকরণ বা দৈনিক স্পেশাল নিয়ে তাৎক্ষণিক প্রশ্ন করেন।' },
      { step: 'উৎস পর্যালোচনা', title: 'উৎসসহ উত্তর যাচাই করুন', desc: 'MBOOT সঠিক মেনু ও নীতিমালা দেখিয়ে দেয়, যাতে কর্মীরা কোনো অনুমান ছাড়াই উত্তর দিতে পারেন।' },
      { step: 'পরিবর্তন প্রস্তুত', title: 'আপডেট খসড়া করুন', desc: 'দাম পরিবর্তন বা রিফান্ডের প্রয়োজন হলে MBOOT Core প্রস্তাবিত রেকর্ড আপডেট প্রস্তুত করে রাখে।' },
      { step: 'মানব সিদ্ধান্ত', title: 'অনুমোদন বা প্রত্যাখ্যান', desc: 'মালিক বা ম্যানেজার আগের ও প্রস্তাবিত পরিবর্তন যাচাই করে স্বাক্ষরের মাধ্যমে অনুমোদন দেন।' },
      { step: 'ফলাফল নথিভুক্ত', title: 'কাউন্টার ও হিসাবে সমন্বয়', desc: 'অনুমোদিত আপডেট পূর্ণ অডিট লগসহ সরাসরি আপনার সংযুক্ত ERPNext রেকর্ডে যুক্ত হয়ে যায়।' }
    ],
    restaurant: [
      { step: 'ব্যবসার প্রেক্ষাপট', title: 'সেবা ও ক্যাটারিং রেট সাজান', desc: 'ডাইনিং মেনু, প্রাইভেট ক্যাটারিং প্যাকেজ ও শিফট সময়সূচি একটি কর্মক্ষেত্রে সংরক্ষণ করুন।' },
      { step: 'কর্মীর অনুরোধ', title: 'দ্রুত অনুসন্ধান সামলান', desc: 'ফ্লোর ম্যানেজাররা Command Center-এ গ্রুপ বুকিং, রেট ও নীতিমালা মুহূর্তেই যাচাই করেন।' },
      { step: 'উৎস পর্যালোচনা', title: 'সঠিক মূল্য নিশ্চিত করুন', desc: 'অতিথিদের কোটেশন দেওয়ার আগে কর্মীরা উৎস নথি থেকে সঠিক তথ্য যাচাই করে নেন।' },
      { step: 'পরিবর্তন প্রস্তুত', title: 'কোটেশন ও অর্ডার প্রস্তুত করুন', desc: 'ম্যানেজমেন্ট পর্যালোচনার জন্য MBOOT বুকিং কোটেশন ও সেলস অর্ডার আপডেট খসড়া করে।' },
      { step: 'মানব সিদ্ধান্ত', title: 'অনুমোদনের নিয়ন্ত্রণ রাখুন', desc: 'ডিসকাউন্ট, ক্যাটারিং কোটেশন বা লেজার পরিবর্তনে অনুমোদিত ম্যানেজার স্বাক্ষর করেন।' },
      { step: 'ফলাফল নথিভুক্ত', title: 'ব্যাক-অফিস হিসাব হালনাগাদ', desc: 'অনুমোদিত অর্ডার ও শিফটের হিসাব ERPNext অ্যাকাউন্টিং ও POS রেকর্ডের সাথে সমন্বিত থাকে।' }
    ],
    travel: [
      { step: 'ব্যবসার প্রেক্ষাপট', title: 'ট্রাভেল প্যাকেজ একত্র করুন', desc: 'প্যাকেজ, যাত্রা, সিট ইনভেন্টরি এবং বুকিং নীতিমালা আপনার ট্রাভেল কর্মক্ষেত্রে সমন্বিত রাখুন।' },
      { step: 'কর্মীর অনুরোধ', title: 'যাত্রার তথ্য যাচাই করুন', desc: 'এজেন্টরা Command Center থেকেই প্যাকেজ, ভাড়া ও বুকিং স্ট্যাটাস তাৎক্ষণিক দেখেন।' },
      { step: 'উৎস পর্যালোচনা', title: 'ভাড়া ও শর্ত যাচাই করুন', desc: 'কর্মীরা ট্রাভেল রেকর্ড থেকে নির্ভুল কোটেশন ও বাতিল নীতিমালা সরাসরি মিলিয়ে নেন।' },
      { step: 'পরিবর্তন প্রস্তুত', title: 'রিজার্ভেশন প্রস্তুত করুন', desc: 'সুপারভাইজারের পর্যালোচনার জন্য MBOOT Core বুকিং আপডেট ও ভ্রমণসূচি প্রস্তুত করে রাখে।' },
      { step: 'মানব সিদ্ধান্ত', title: 'অনুমোদন বা প্রত্যাখ্যান', desc: 'অনুমোদিত ট্রাভেল লিড সিট নিশ্চিতকরণ, ভাড়া সমন্বয় বা রিফান্ড অনুমোদন করেন।' },
      { step: 'ফলাফল নথিভুক্ত', title: 'ট্রাভেল রেকর্ড চূড়ান্ত করুন', desc: 'স্বাক্ষরিত বুকিং আপডেট সরাসরি ERPNext ট্রাভেল কোরে সমন্বয় হয় এবং পূর্ণ রেকর্ড সংরক্ষিত থাকে।' }
    ],
    retail: [
      { step: 'ব্যবসার প্রেক্ষাপট', title: 'ক্যাটালগ ও রিটার্ন নীতি একত্র করুন', desc: 'পণ্য তালিকা, স্টোর মূল্য এবং রিটার্ন নীতিমালা আপনার নিজস্ব টেন্যান্ট কর্মক্ষেত্রে সাজিয়ে রাখুন।' },
      { step: 'কর্মীর অনুরোধ', title: 'স্টক ও অর্ডার যাচাই করুন', desc: 'কাউন্টার কর্মীরা মুহূর্তেই পণ্যের স্টক, মূল্য বা অর্ডারের রিটার্ন যোগ্যতা যাচাই করেন।' },
      { step: 'উৎস পর্যালোচনা', title: 'ইনভেন্টরি ও নীতি মিলিয়ে দেখুন', desc: 'MBOOT অনুমোদিত রেকর্ড থেকে বর্তমান স্টক ও সঠিক রিটার্ন শর্ত দেখিয়ে দেয়।' },
      { step: 'পরিবর্তন প্রস্তুত', title: 'ক্রেডিট নোট ও আপডেট খসড়া করুন', desc: 'রিটার্ন, ডিসকাউন্ট বা স্টক সমন্বয়ের জন্য MBOOT Core ERPNext এন্ট্রি প্রস্তুত করে রাখে।' },
      { step: 'মানব সিদ্ধান্ত', title: 'ম্যানেজারের স্বাক্ষর ও অনুমোদন', desc: 'স্টোর ম্যানেজার ক্রেডিট নোট বা স্টক পরিবর্তন যাচাই করে অনুমোদন দেন।' },
      { step: 'ফলাফল নথিভুক্ত', title: 'কাউন্টার ও লেজার সমন্বয়', desc: 'স্বাক্ষরিত ক্রেডিট নোট ও স্টক আপডেট সরাসরি ERPNext POS ও হিসাবে সমন্বিত হয়।' }
    ]
  };

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    document.documentElement.setAttribute('data-lang', lang);

    const btnEn = document.getElementById('btn-lang-en');
    const btnBn = document.getElementById('btn-lang-bn');
    if (btnEn) {
      btnEn.classList.toggle('is-active', lang === 'en');
      btnEn.setAttribute('aria-pressed', lang === 'en' ? 'true' : 'false');
    }
    if (btnBn) {
      btnBn.classList.toggle('is-active', lang === 'bn');
      btnBn.setAttribute('aria-pressed', lang === 'bn' ? 'true' : 'false');
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang] && i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (i18n[lang] && i18n[lang][key]) {
        el.setAttribute('placeholder', i18n[lang][key]);
      }
    });

    const expandAllBtn = document.getElementById('btn-flip-all');
    if (expandAllBtn && i18n[lang]) {
      expandAllBtn.textContent = allCardsExpanded ? i18n[lang].cap_collapse_all : i18n[lang].cap_expand_all;
    }

    if (selectedConflictChoice) {
      applyConflictConfirmationCopy(selectedConflictChoice);
    }

    selectApproachStage(activeApproachIndex);
    applyHeroScenarioContent(currentVertical);
    selectJourneyVertical(currentJourneyVertical);
    renderFeaturesInventory();
  }

  function applyHeroScenarioContent(v) {
    const dict = currentLang === 'bn' ? verticalScenariosBn : verticalScenarios;
    const data = dict[v] || verticalScenarios[v];
    if (!data) return;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText('hero-scenario-badge', data.badge);
    setText('hero-cust-name', data.custName);
    setText('hero-cust-time', data.custTime);
    setText('hero-cust-msg', data.custMsg);
    setText('hero-bot-reply', data.botReply);
    setText('hero-source-doc', data.sourceDoc);
    setText('hero-approval-title', data.appTitle);
    setText('hero-approval-desc', data.appDesc);
    setText('hero-diff-old', data.diffOld);
    setText('hero-diff-new', data.diffNew);
    setText('hero-diff-record', data.diffRecord);
    setText('hero-receipt-note', data.receiptNote);

    const statusText = document.getElementById('hero-ring-status');
    const badge = document.getElementById('hero-approval-badge');
    const langStrings = i18n[currentLang] || i18n.en;
    if (statusText) {
      statusText.textContent = heroApproved ? langStrings.hero_status_reviewed : langStrings.hero_status_awaiting;
    }
    if (badge) {
      badge.textContent = heroApproved ? langStrings.hero_status_reviewed : langStrings.hero_badge_review;
    }
  }

  function selectVertical(v) {
    currentVertical = v;
    if (!verticalScenarios[v]) return;

    document.querySelectorAll('.hero-v-tab').forEach((btn) => {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-pressed', 'false');
    });
    const activeHeroTab = document.getElementById(`hero-tab-${v}`);
    if (activeHeroTab) {
      activeHeroTab.classList.add('is-active');
      activeHeroTab.setAttribute('aria-pressed', 'true');
    }

    const ws = document.getElementById('hero-demo-workspace');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (ws && !reduced) {
      ws.classList.add('is-switching');
      setTimeout(() => {
        resetHeroApproval();
        applyHeroScenarioContent(v);
        ws.classList.remove('is-switching');
      }, 110);
    } else {
      resetHeroApproval();
      applyHeroScenarioContent(v);
    }

    if (journeyData[v]) {
      selectJourneyVertical(v);
    }
  }

  function signHeroApproval() {
    if (heroApproved) return;
    heroApproved = true;

    const langStrings = i18n[currentLang] || i18n.en;
    const seal = document.getElementById('hero-agent-seal');
    const dot = document.getElementById('hero-seal-dot');
    const check = document.getElementById('hero-seal-check');
    const statusText = document.getElementById('hero-ring-status');
    const badge = document.getElementById('hero-approval-badge');
    const signBtn = document.getElementById('hero-sign-btn');
    const receiptBox = document.getElementById('hero-receipt-box');
    const receiptTime = document.getElementById('hero-receipt-time');

    if (seal) seal.classList.add('is-signed');
    if (dot) dot.classList.add('hidden');
    if (check) check.classList.remove('hidden');

    if (statusText) {
      statusText.textContent = langStrings.hero_status_reviewed;
      statusText.classList.add('is-signed');
    }

    if (badge) {
      badge.textContent = langStrings.hero_status_reviewed;
      badge.classList.add('is-signed');
    }

    if (signBtn) signBtn.classList.add('hidden');
    if (receiptBox) receiptBox.classList.remove('hidden');

    if (receiptTime) {
      const now = new Date();
      receiptTime.textContent = now.toTimeString().slice(0, 8);
    }

    refreshIcons();
  }

  function resetHeroApproval() {
    heroApproved = false;
    const langStrings = i18n[currentLang] || i18n.en;
    const seal = document.getElementById('hero-agent-seal');
    const dot = document.getElementById('hero-seal-dot');
    const check = document.getElementById('hero-seal-check');
    const statusText = document.getElementById('hero-ring-status');
    const badge = document.getElementById('hero-approval-badge');
    const signBtn = document.getElementById('hero-sign-btn');
    const receiptBox = document.getElementById('hero-receipt-box');

    if (seal) seal.classList.remove('is-signed');
    if (dot) dot.classList.remove('hidden');
    if (check) check.classList.add('hidden');

    if (statusText) {
      statusText.textContent = langStrings.hero_status_awaiting;
      statusText.classList.remove('is-signed');
    }

    if (badge) {
      badge.textContent = langStrings.hero_badge_review;
      badge.classList.remove('is-signed');
    }

    if (signBtn) signBtn.classList.remove('hidden');
    if (receiptBox) receiptBox.classList.add('hidden');
  }

  // Coral-inspired editorial Journey: clean sticky photograph (ZERO HUD overlays) + continuous ruled stages
  let journeyMounted = false;
  let journeyActiveStageIndex = 0;
  let journeyManualLockUntil = 0;
  let journeyCachedBounds = [];
  let journeyRafId = 0;

  function mountJourneyDom(steps, visuals, checkpointText) {
    const container = document.getElementById('journey-steps-container');
    if (!container) return;

    container.innerHTML = `<div class="journey-experience">
      <figure class="journey-visual" data-active-step="1" aria-label="Workflow photographs">
        <div class="journey-visual__frame">
          ${visuals
            .map(
              (img, idx) =>
                `<img class="journey-visual__image${idx === 0 ? ' is-visible' : ''}" src="${img.src}" alt="${img.alt}" decoding="async"${idx > 0 ? ' aria-hidden="true"' : ''} />`
            )
            .join('')}
        </div>
      </figure>
      <ol class="journey-ledger">
        ${steps
          .map(
            (step, index) => `
          <li class="journey-stage journey-stage-${index + 1}${index === 4 ? ' journey-stage-review' : ''}${index === 0 ? ' is-active' : ''}"${index === 0 ? ' aria-current="step"' : ''} data-journey-index="${index}" tabindex="0">
            <span class="journey-stage-dot" aria-hidden="true"><i></i></span>
            <div class="journey-stage-copy">
              <span class="journey-stage-kicker">${step.step}</span>
              <h3>${step.title}</h3>
              <p>${step.desc}</p>
              ${index === 4 ? `<span class="journey-stage-foot" data-i18n="journey_human_checkpoint">${checkpointText}</span>` : ''}
            </div>
          </li>`
          )
          .join('')}
      </ol>
    </div>`;

    const stageItems = [...container.querySelectorAll('.journey-stage')];
    const visual = container.querySelector('.journey-visual');
    const imageLayers = [...container.querySelectorAll('.journey-visual__image')];

    const setJourneyStage = (index) => {
      if (index === journeyActiveStageIndex) return;
      journeyActiveStageIndex = index;

      stageItems.forEach((item, itemIndex) => {
        const active = itemIndex === index;
        item.classList.toggle('is-active', active);
        if (active) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });

      imageLayers.forEach((img, imgIndex) => {
        const active = imgIndex === index;
        img.classList.toggle('is-visible', active);
        if (active) img.removeAttribute('aria-hidden');
        else img.setAttribute('aria-hidden', 'true');
      });

      if (visual) visual.dataset.activeStep = String(index + 1);
    };

    const measureStageBounds = () => {
      const scrollY = window.scrollY;
      journeyCachedBounds = stageItems.map((el) => {
        const rect = el.getBoundingClientRect();
        return { top: rect.top + scrollY, bottom: rect.bottom + scrollY };
      });
    };
    measureStageBounds();

    const evaluateScrollStage = () => {
      journeyRafId = 0;
      if (currentView !== 'overview') return;
      if (Date.now() < journeyManualLockUntil) return;
      if (window.matchMedia('(max-width: 52rem)').matches) return;
      if (!journeyCachedBounds.length) measureStageBounds();

      const focalDocY = window.scrollY + window.innerHeight * 0.44;
      const hysteresis = 36;
      const first = journeyCachedBounds[0];
      const last = journeyCachedBounds[journeyCachedBounds.length - 1];

      if (focalDocY <= first.top) {
        setJourneyStage(0);
        return;
      }
      if (focalDocY >= last.bottom) {
        setJourneyStage(journeyCachedBounds.length - 1);
        return;
      }

      const current = journeyCachedBounds[journeyActiveStageIndex];
      if (focalDocY >= current.top - hysteresis && focalDocY <= current.bottom + hysteresis) {
        return;
      }

      let bestIndex = journeyActiveStageIndex;
      let bestDistance = Infinity;
      for (let i = 0; i < journeyCachedBounds.length; i++) {
        const b = journeyCachedBounds[i];
        if (focalDocY >= b.top && focalDocY <= b.bottom) {
          bestIndex = i;
          break;
        }
        const center = (b.top + b.bottom) * 0.5;
        const dist = Math.abs(center - focalDocY);
        if (dist < bestDistance) {
          bestDistance = dist;
          bestIndex = i;
        }
      }
      setJourneyStage(bestIndex);
    };

    const scheduleScrollCheck = () => {
      if (!journeyRafId) {
        journeyRafId = window.requestAnimationFrame(evaluateScrollStage);
      }
    };

    const handleResize = () => {
      measureStageBounds();
      scheduleScrollCheck();
    };

    window.addEventListener('scroll', scheduleScrollCheck, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('load', handleResize, { once: true });

    const activateManualStage = (index) => {
      journeyManualLockUntil = Date.now() + 550;
      setJourneyStage(index);
      const isDesktopOrTablet = !window.matchMedia('(max-width: 52rem)').matches;
      if (isDesktopOrTablet && stageItems[index]) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        stageItems[index].scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'center'
        });
      }
    };

    stageItems.forEach((item) => {
      const idx = Number(item.dataset.journeyIndex);
      item.addEventListener('click', () => activateManualStage(idx));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activateManualStage(idx);
        }
      });
    });

    container._measureJourneyBounds = measureStageBounds;
    journeyMounted = true;
    scheduleScrollCheck();
  }

  function selectJourneyVertical(v) {
    currentJourneyVertical = journeyData[v] ? v : 'cafe';
    document.querySelectorAll('.j-v-tab').forEach((btn) => {
      btn.setAttribute('aria-pressed', 'false');
    });
    const activeBtn = document.getElementById(`j-tab-${currentJourneyVertical}`);
    if (activeBtn) {
      activeBtn.setAttribute('aria-pressed', 'true');
    }

    const container = document.getElementById('journey-steps-container');
    if (!container) return;
    const steps =
      (currentLang === 'bn' ? journeyDataBn[currentJourneyVertical] : journeyData[currentJourneyVertical]) ||
      journeyData.cafe;
    const visuals = journeyVisualsByVertical[currentJourneyVertical] || journeyVisualsByVertical.cafe;
    const checkpointText = (i18n[currentLang] && i18n[currentLang].journey_human_checkpoint) || 'Human approval checkpoint';

    if (!journeyMounted) {
      mountJourneyDom(steps, visuals, checkpointText);
      return;
    }

    // Update in place — preserves scroll position and avoids DOM teardown flash
    const imageLayers = container.querySelectorAll('.journey-visual__image');
    visuals.forEach((img, idx) => {
      if (imageLayers[idx]) {
        imageLayers[idx].src = img.src;
        imageLayers[idx].alt = img.alt;
      }
    });

    const stageItems = container.querySelectorAll('.journey-stage');
    steps.forEach((step, idx) => {
      const item = stageItems[idx];
      if (!item) return;
      const kicker = item.querySelector('.journey-stage-kicker');
      const heading = item.querySelector('h3');
      const desc = item.querySelector('p');
      const foot = item.querySelector('.journey-stage-foot');
      if (kicker) kicker.textContent = step.step;
      if (heading) heading.textContent = step.title;
      if (desc) desc.textContent = step.desc;
      if (foot) foot.textContent = checkpointText;
    });

    if (typeof container._measureJourneyBounds === 'function') {
      container._measureJourneyBounds();
    }
  }

  // Setup Section: Interactive Source Resolution with real confirmation state
  function applyConflictConfirmationCopy(choice) {
    const langStrings = i18n[currentLang] || i18n.en;
    const flag = document.getElementById('conflict-status-flag');
    const warnIcon = document.getElementById('conflict-icon-warn');
    const okIcon = document.getElementById('conflict-icon-ok');
    const flagText = document.getElementById('conflict-status-text');
    const note = document.getElementById('conflict-status-note');
    if (flag) flag.classList.add('is-confirmed');
    if (warnIcon) warnIcon.classList.add('hidden');
    if (okIcon) okIcon.classList.remove('hidden');
    if (flagText) flagText.textContent = langStrings.sec7_flag_confirmed;
    if (note) {
      note.textContent = choice === 'B' ? langStrings.sec7_resolved_b : langStrings.sec7_resolved_a;
    }
    refreshIcons();
  }

  function resolveConflict(choice) {
    selectedConflictChoice = choice;
    const optA = document.getElementById('conflict-opt-a');
    const optB = document.getElementById('conflict-opt-b');
    if (!optA || !optB) return;

    const pickA = choice === 'A';
    optA.classList.toggle('is-selected', pickA);
    optB.classList.toggle('is-selected', !pickA);
    optA.setAttribute('aria-pressed', pickA ? 'true' : 'false');
    optB.setAttribute('aria-pressed', pickA ? 'false' : 'true');

    applyConflictConfirmationCopy(choice);
  }

  // FAQ Accordion — smooth grid-template-rows reveal synced with + icon
  function toggleFaq(id) {
    const drawer = document.getElementById(`faq-ans-${id}`);
    const button = document.querySelector(`[aria-controls="faq-ans-${id}"]`);
    if (!drawer) return;
    const item = drawer.closest('.mboot-faq__item');
    const willOpen = item ? !item.classList.contains('is-open') : true;
    if (item) item.classList.toggle('is-open', willOpen);
    if (button) button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  // Modal Controls + smooth enter/exit + Escape key & focus restoration
  let lastModalTrigger = null;

  function openModal(type) {
    lastModalTrigger = document.activeElement;
    const modal = document.getElementById('app-modal');
    const bookingView = document.getElementById('modal-booking-view');
    const demoView = document.getElementById('modal-demo-view');
    const successBox = document.getElementById('booking-success');
    if (!modal) return;

    modal.classList.remove('hidden');
    if (successBox) successBox.classList.add('hidden');

    if (type === 'demo') {
      if (bookingView) bookingView.classList.add('hidden');
      if (demoView) demoView.classList.remove('hidden');
    } else {
      if (demoView) demoView.classList.add('hidden');
      if (bookingView) bookingView.classList.remove('hidden');
    }

    requestAnimationFrame(() => modal.classList.add('is-open'));
    const closeBtn = modal.querySelector('.mboot-modal__close');
    if (closeBtn) closeBtn.focus();
    refreshIcons();
  }

  function closeModal() {
    const modal = document.getElementById('app-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(
      () => {
        modal.classList.add('hidden');
      },
      reduced ? 0 : 180
    );
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
  }

  function submitBooking(e) {
    e.preventDefault();
    const successBox = document.getElementById('booking-success');
    if (successBox) successBox.classList.remove('hidden');
    refreshIcons();
  }

  const modalEl = document.getElementById('app-modal');
  if (modalEl) {
    modalEl.addEventListener('click', function (e) {
      if (e.target === this) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('app-modal');
      if (modal && !modal.classList.contains('hidden')) {
        closeModal();
      }
    }
  });

  // Expose handlers on window for React JSX bindings
  window.switchView = switchView;
  window.navigateToSection = navigateToSection;
  window.selectApproachStage = selectApproachStage;
  window.setLanguage = setLanguage;
  window.selectVertical = selectVertical;
  window.signHeroApproval = signHeroApproval;
  window.resetHeroApproval = resetHeroApproval;
  window.selectJourneyVertical = selectJourneyVertical;
  window.resolveConflict = resolveConflict;
  window.toggleFaq = toggleFaq;
  window.openModal = openModal;
  window.closeModal = closeModal;
  window.submitBooking = submitBooking;
  window.toggleCardFlip = toggleCardFlip;
  window.toggleFlipAllCards = toggleFlipAllCards;
  window.jumpToFeatureCard = jumpToFeatureCard;
  window.filterFeatures = filterFeatures;
  window.searchFeatures = searchFeatures;
  window.resetFeatureFilters = resetFeatureFilters;

  // Initialize page state
  setLanguage('en');
  selectVertical('cafe');
  selectApproachStage(0);
  renderFeaturesInventory();
  refreshIcons();
})();
