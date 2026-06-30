// ===== DETAILED SOLUTIONS DATABASE =====
const solutionsDb = {
  edms: {
    num: "01",
    icon: `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    title: "Electronic Document Management",
    subtitle: "Digitalization of document management & workflow automation",
    desc: "Digitalize your office document workflows completely. Streamline indexing, storage, version control, and search with intelligent EDMS solutions that eliminate physical paperwork and security risks.",
    features: [
      "Document Digitalization & OCR indexing",
      "Automated Approval Workflows",
      "Secure Role-Based Cloud Access",
      "Full Version Control & Audit Trail"
    ],
    steps: [
      { t: "1. Document Mapping", d: "Auditing paper/digital storage and access patterns." },
      { t: "2. System Configuration", d: "Setting up taxonomies, meta fields, and permissions." },
      { t: "3. Pipeline Setup", d: "Configuring OCR engines and workflow automation routes." },
      { t: "4. Ingestion & Training", d: "Migrating existing files and training administration staff." }
    ],
    tech: ["EDMS Engine", "Cloud Storage", "OCR", "Node.js", "React", "PostgreSQL"],
    cases: [
      "Digitized over 100,000 files for a logistics firm, reducing search times by 90%.",
      "Automated financial document approvals reducing cycle times from weeks to hours.",
      "Implemented secure HIPAA-compliant storage for healthcare records."
    ]
  },
  school: {
    num: "02",
    icon: `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    title: "School Management System",
    subtitle: "Efficient collaboration and academic administration",
    desc: "A comprehensive, web-based School ERP platform designed to manage all educational processes: student registrations, class scheduling, attendance tracking, grading systems, and communication between teachers, parents, and students.",
    features: [
      "Student Information & Academic Registry",
      "Attendance Tracking & Automated Alerts",
      "Online Exam & Grading Management",
      "Parent-Teacher Communication Portal"
    ],
    steps: [
      { t: "1. Scope Gathering", d: "Analyzing academic calendar, grade systems, and staff workflow." },
      { t: "2. Database Design", d: "Structuring student, class, teacher, and subject tables." },
      { t: "3. Portal Implementation", d: "Building responsive dashboards for parents, teachers, and admins." },
      { t: "4. Beta Testing & Rollout", d: "Simulating scheduling conflicts and launching the portal." }
    ],
    tech: ["React", "PHP/Laravel", "MySQL", "Firebase", "REST APIs", "Android & iOS Apps"],
    cases: [
      "Deployed at a leading private academy with 2,000+ students, improving communication rates.",
      "Integrated online fees payment gateway, reducing cash transactions by 80%.",
      "Automated timetable scheduling eliminating double-booking issues."
    ]
  },
  erp: {
    num: "03",
    icon: `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    title: "Enterprise Resource Planning",
    subtitle: "Unified control over operations, finance, and logistics",
    desc: "Power your business with an integrated ERP solution. Bring inventory tracking, accounting, order processing, HR, and analytics together under a single, user-friendly platform custom-tailored for small to medium enterprises.",
    features: [
      "Real-time Inventory & Warehouse Tracking",
      "Financial Ledger & Automated Accounting",
      "Purchase, Sales & Billing Pipelines",
      "Robust MIS Reporting & KPI Dashboards"
    ],
    steps: [
      { t: "1. Process Audit", d: "Mapping all business operations from supply chain to accounting." },
      { t: "2. Blueprinting", d: "Designing module interactions, data flows, and dashboard parameters." },
      { t: "3. Custom Development", d: "Coding features tailored to local tax regulations and inventory rules." },
      { t: "4. Data Migration & Go-Live", d: "Importing legacy ledger data and initiating live transactions." }
    ],
    tech: ["Node.js", "React", "PostgreSQL", "Docker", "AWS", "Python"],
    cases: [
      "Configured a custom ERP for a regional manufacturing company, centralizing operations.",
      "Integrated multi-currency finance module, reducing month-end closing time by 60%.",
      "Implemented real-time stock notifications saving thousands in inventory costs."
    ]
  },
  crm: {
    num: "04",
    icon: `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
    title: "CRM Solutions",
    subtitle: "Unlock the power of customer relationships",
    desc: "Bring your sales team onto a unified platform that makes lead capturing, deal tracking, email automation, and customer support seamless. Build lasting loyalty with data-driven relationship management.",
    features: [
      "Lead Capture & Sales Pipeline Kanban",
      "Automated Email & Contact Sequences",
      "Customer Interaction History Logs",
      "Comprehensive Sales Performance Reports"
    ],
    steps: [
      { t: "1. Sales Workflow Map", d: "Defining sales stages, lead sources, and communication templates." },
      { t: "2. Dashboard Customization", d: "Configuring deal metrics, pipelines, and notifications." },
      { t: "3. Email Integration", d: "Hooking up SMTP, IMAP, and third-party newsletter tools." },
      { t: "4. Team Onboarding", d: "Setting up user roles, quotas, and training sales reps." }
    ],
    tech: ["React", "Express", "MongoDB", "TailwindCSS", "SendGrid API", "Webhooks"],
    cases: [
      "Optimized customer acquisition pipelines, boosting sales conversion by 22%.",
      "Created automated lead scoring systems for a real estate agency.",
      "Unified support tickets and sales logs into one central history dashboard."
    ]
  },
  pos: {
    num: "05",
    icon: `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
    title: "Point of Sales System",
    subtitle: "Streamlined retail billing and inventory syncing",
    desc: "A lightning-fast billing software built for retail, startups, and hospitality. Run transactions on desktop or mobile, print receipts instantly, track daily sales, and keep inventory synchronized in real time.",
    features: [
      "Fast Touchscreen Billing Interface",
      "Barcode Scanning & Receipt Printing",
      "Offline Transaction Backup Support",
      "Direct ERP & Accounting Integration"
    ],
    steps: [
      { t: "1. Hardware Profiling", d: "Testing barcode scanners, thermal printers, and drawer cash drawers." },
      { t: "2. Interface Design", d: "Ensuring item lookup and checkout flows require minimal clicks." },
      { t: "3. Offline Mode Build", d: "Designing local SQLite database to prevent connection drops." },
      { t: "4. Store Installation", d: "Setting up hardware, configuring products, and training staff." }
    ],
    tech: ["Electron", "React", "SQLite", "Node.js", "WebSockets", "Thermal Print APIs"],
    cases: [
      "Deployed POS across 5 retail stores with real-time central warehouse syncing.",
      "Reduced average customer billing time from minutes to under 15 seconds.",
      "Implemented hybrid offline checkout safeguarding transactions during network outages."
    ]
  },
  webdesign: {
    num: "06",
    icon: `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    title: "Web Design & Development",
    subtitle: "A beautiful, premium digital front door for your business",
    desc: "Your website is your voice. We design and build modern, responsive, and blazing-fast websites that build credibility, rank highly on Google, engage visitors, and convert them into paying customers.",
    features: [
      "High-End Visual Layouts & Motion Design",
      "Fully Responsive Mobile-First Coding",
      "SEO Optimization & Schema Markup",
      "Easy Content Management (CMS) Integration"
    ],
    steps: [
      { t: "1. Wireframing & Moodboards", d: "Visualizing layout options, typography, and color schemes in Figma." },
      { t: "2. Frontend Development", d: "Writing clean, semantic HTML5, CSS3, and JavaScript." },
      { t: "3. Content Ingestion", d: "Formatting text copy, optimising images, and preparing pages." },
      { t: "4. Optimization & Launch", d: "Auditing page speed, testing links, and going live on server node." }
    ],
    tech: ["HTML5/CSS3", "JavaScript", "React", "WordPress", "Figma", "TailwindCSS"],
    cases: [
      "Designed corporate website for consulting firm, increasing inquiries by 40%.",
      "Developed lightweight brand landing pages reaching 98/100 Lighthouse performance score.",
      "Created dynamic blog and portfolio site with custom admin control panel."
    ]
  },
  ecommerce: {
    num: "07",
    icon: `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>`,
    title: "E-Commerce Development",
    subtitle: "Build a highly secure and scalable online store",
    desc: "Take your shop online. We develop robust e-commerce web applications with integrated payment gateways, discount management, order status tracking, and seamless inventory synchronization.",
    features: [
      "Secure Checkout & Payment Gateway Integration",
      "Product Catalog & Variant Management",
      "Discount Engine & Coupon Codes",
      "Order Dispatch & Customer Email Notifications"
    ],
    steps: [
      { t: "1. Catalog Architecture", d: "Structuring product categories, attributes, and tags." },
      { t: "2. Payment Integration", d: "Setting up SSL gateways securely." },
      { t: "3. Cart & Checkout Build", d: "Coding responsive shopping cart and coupon workflows." },
      { t: "4. Order Sync Configuration", d: "Hooking up delivery notifications and administrative dashboard." }
    ],
    tech: ["WooCommerce", "Shopify API", "Next.js", "Node.js", "Stripe SDK", "PostgreSQL"],
    cases: [
      "Launched a multi-category store managing 5,000+ active product variants.",
      "Integrated secure local payment gateways, increasing online payment adoption by 50%.",
      "Automated stock alerts, reducing out-of-stock orders by 90%."
    ]
  },
  robotics: {
    num: "08",
    icon: `<svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M12 11V3"/><circle cx="12" cy="3" r="1"/><path d="M7 14h.01M17 14h.01M7 18h10"/></svg>`,
    title: "Robotics & Automation",
    subtitle: "Bridging the gap between software and hardware",
    desc: "Pioneer future-ready automation with custom robotics and IoT solutions. We build smart sensor systems, program microcontrollers, design telemetry pipelines, and construct industrial automations that increase safety and efficiency.",
    features: [
      "Microcontroller Programming & IoT Integration",
      "Industrial Telemetry & Sensor Monitoring",
      "Automated Machine Workflows",
      "Custom Hardware-to-Software Control APIs"
    ],
    steps: [
      { t: "1. Engineering Scope", d: "Reviewing physical assembly, electrical, and telemetry constraints." },
      { t: "2. Controller Programming", d: "Writing embedded code and setting up sensor input loops." },
      { t: "3. Dashboard Connectivity", d: "Configuring IoT gateways to send data to cloud dashboards." },
      { t: "4. Stress Test", d: "Running physical machinery under heavy loads and verifying safety triggers." }
    ],
    tech: ["Arduino/ESP32", "Raspberry Pi", "C/C++", "Python", "MQTT Protocols", "WebSockets"],
    cases: [
      "Designed IoT temperature telemetry system for pharmaceutical cold storage.",
      "Programmed PLC controls automating packaging assembly line.",
      "Built custom web console monitoring real-time sensor metrics remotely."
    ]
  }
};;

// ===== MODAL INJECTION & INITIALIZATION =====
function initSolutionModal() {
  if (document.getElementById('sol-modal-overlay')) return;

  // Create overlay element
  const overlay = document.createElement('div');
  overlay.className = 'sol-modal-overlay';
  overlay.id = 'sol-modal-overlay';
  
  overlay.innerHTML = `
    <div class="sol-modal-card">
      <button class="sol-modal-close" id="sol-modal-close" aria-label="Close modal">✕</button>
      <div class="sol-modal-header">
        <div class="sol-modal-header-icon" id="sol-modal-icon"></div>
        <div class="sol-modal-header-info">
          <h2 id="sol-modal-title">Solution Title</h2>
          <div class="sol-modal-subtitle" id="sol-modal-subtitle">Subtitle</div>
        </div>
        <div class="sol-modal-num" id="sol-modal-num">01</div>
      </div>
      <div class="sol-modal-body">
        <div class="sol-modal-left">
          <p class="sol-modal-desc" id="sol-modal-desc">Description goes here...</p>
          
          <div class="sol-modal-section-title">Core Capabilities</div>
          <ul class="sol-modal-features" id="sol-modal-features"></ul>
          
          <div class="sol-modal-section-title">Implementation Workflow</div>
          <div class="sol-modal-timeline" id="sol-modal-steps"></div>
        </div>
        
        <div class="sol-modal-right-section">
          <div class="sol-modal-tech-box">
            <div class="sol-modal-section-title">Technology Stack</div>
            <div class="sol-modal-tech-pills" id="sol-modal-tech"></div>
          </div>
          
          <div class="sol-modal-cases-box">
            <div class="sol-modal-section-title">Key Engagements</div>
            <div class="sol-modal-cases-list" id="sol-modal-cases"></div>
          </div>
          
          <div class="sol-modal-cta-box">
            <p>Ready to leverage this tech for your business?</p>
            <a href="index.html#contact" class="sol-modal-cta-btn" id="sol-modal-cta">Get Started <span>→</span></a>
          </div>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  const closeBtn = overlay.querySelector('#sol-modal-close');
  
  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
  });
  
  window.openSolutionModal = function(key) {
    const data = solutionsDb[key];
    if (!data) return;
    
    // Fill content
    overlay.querySelector('#sol-modal-icon').innerHTML = data.icon;
    overlay.querySelector('#sol-modal-title').textContent = data.title;
    overlay.querySelector('#sol-modal-subtitle').textContent = data.subtitle;
    overlay.querySelector('#sol-modal-num').textContent = data.num;
    overlay.querySelector('#sol-modal-desc').textContent = data.desc;
    
    // Update CTA link target to match current page context
    const ctaBtn = overlay.querySelector('#sol-modal-cta');
    const isSolutionsPage = window.location.pathname.includes('solutions.html');
    ctaBtn.setAttribute('href', isSolutionsPage ? 'index.html#contact' : '#contact');
    ctaBtn.addEventListener('click', closeModal);
    
    // Features
    const featsEl = overlay.querySelector('#sol-modal-features');
    featsEl.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
    
    // Steps
    const stepsEl = overlay.querySelector('#sol-modal-steps');
    stepsEl.innerHTML = data.steps.map(s => `
      <div class="sol-modal-step">
        <div class="sol-modal-step-title">${s.t}</div>
        <div class="sol-modal-step-desc">${s.d}</div>
      </div>
    `).join('');
    
    // Tech pills
    const techEl = overlay.querySelector('#sol-modal-tech');
    techEl.innerHTML = data.tech.map(t => `<span class="sol-modal-tech-pill">${t}</span>`).join('');
    
    // Cases
    const casesEl = overlay.querySelector('#sol-modal-cases');
    casesEl.innerHTML = data.cases.map(c => `<div class="sol-modal-case-item">${c}</div>`).join('');
    
    // Show
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  // Attach click listener globally to trigger the modal when elements with data-sol are clicked
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sol]');
    if (btn) {
      e.preventDefault();
      const key = btn.getAttribute('data-sol');
      window.openSolutionModal(key);
    }
  });
}

// Auto-initialize when ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSolutionModal);
} else {
  initSolutionModal();
}
