/* ------------------------------------------------------------
   PORTFOLIO CONFIGURATION
   Centralized config for portrait photo, contact details,
   projects, professional certifications, and internships.
------------------------------------------------------------ */
window.PORTFOLIO_CONFIG = {
  // Hero transparent cutout photograph (original preserved at assets/images/shubham-original.jpg)
  photo: "assets/shubham-sunil-pawar-it-support-engineer.png",
  photoWebp: "assets/shubham-sunil-pawar-it-support-engineer.webp",
  photoPlaceholderPath: "assets/shubham-sunil-pawar-it-support-engineer.png",

  // Contact details
  email: "pawarshubhamsunil17@gmail.com",
  phone: "+919518909346",
  phoneDisplay: "+91 95189 09346",
  whatsappMessage:
    "Hello Shubham, I visited your portfolio and would like to connect with you regarding a professional opportunity.",
  emailSubject: "Professional Enquiry – Shubham Pawar",
  emailBody:
    "Hello Shubham,\n\nI visited your portfolio and would like to connect with you regarding a professional opportunity.\n\nBest regards,",
  linkedin: "https://www.linkedin.com/in/shubham-pawar-61a67a387",
  linkedinMessage:
    "Hello Shubham, I visited your portfolio and would like to connect with you regarding a professional opportunity.",
  github: "https://github.com/shubham2006-tech",

  // Resume download path
  resume: "assets/Shubham_Pawar_Resume.pdf",

  // Optional Formspree endpoint (leaves empty -> prefilled mailto fallback)
  formEndpoint: "",

  // Project profiles (strictly factual, based on portfolio content and assets/projects/tarang-drishti.png).
  // No demo URLs, source URLs, or placeholder links are included.
  projects: {
    tarangdrishti: {
      id: "tarangdrishti",
      pageUrl: "projects/tarang-drishti/",
      category: "Networking & Sensing · Featured Project",
      title: "Tarang Drishti — Wi-Fi CSI Person Detection",
      subtitle: "Multi-ESP32 Wi-Fi sensing for contactless, camera-free human presence detection and spatial visualization.",
      badge: "Avishkar Competition Prize Winner · BAMU",
      image: "assets/projects/tarang-drishti-wifi-csi-person-detection.png",
      imageWebp: "assets/projects/tarang-drishti-wifi-csi-person-detection.webp",
      imageAlt: "Tarang Drishti multi-ESP32 Wi-Fi CSI person detection architecture diagram showing a Wi-Fi router, three ESP32-S3 nodes, 3D human sensing volume, and real-time visualization",
      imageCaption: "Tarang Drishti concept & multi-ESP32 Wi-Fi sensing architecture diagram (click to zoom).",
      tags: ["Wi-Fi CSI", "ESP32-S3", "Networking", "Signal Analysis"],
      overview:
        "Tarang Drishti is a networking and wireless sensing project that detects human presence by analysing changes in Wi-Fi Channel State Information (CSI). Rather than relying on cameras, infrared sensors, or wearables, the concept reads how human movement disturbs indoor radio-frequency signals between a Wi-Fi router and ESP32-S3 receivers.",
      problem:
        "Conventional presence detection approaches typically depend on optical cameras—raising privacy concerns in indoor environments—or wearable tags that users must carry. Exploring standard Wi-Fi infrastructure enables contactless sensing without visual recording.",
      objectives: [
        "Detect human presence indoors using ambient Wi-Fi Channel State Information (CSI).",
        "Eliminate the need for cameras or wearable devices for privacy-first sensing.",
        "Use multiple ESP32 nodes alongside a standard Wi-Fi router for spatial sensing coverage.",
        "Present signal-derived presence information through a clear real-time visualization concept."
      ],
      howItWorks:
        "Indoor Wi-Fi signals travel from a router across multiple paths before reaching receiver nodes. When a person enters or moves through the room, their body alters those multipath signal characteristics. By capturing CSI data across three spatially separated ESP32-S3 nodes positioned around the area and analysing the resulting disturbance, the system identifies presence and maps sensing intensity in a visualization view.",
      workflow: [
        { step: "01", title: "Wi-Fi Router", desc: "Transmits standard indoor wireless signals across the monitored room." },
        { step: "02", title: "3 × ESP32-S3 Nodes", desc: "Three receiver nodes (ESP32-1, ESP32-2, ESP32-3) capture Wi-Fi CSI disturbance from multiple angles." },
        { step: "03", title: "CSI Signal Analysis", desc: "Changes in channel state characteristics caused by human movement are analysed to distinguish disturbance patterns." },
        { step: "04", title: "3D Sensing & Visualization", desc: "Processed sensing output is represented as spatial presence intensity in a real-time visualization display." }
      ],
      techGroups: [
        { label: "Hardware", items: ["ESP32-S3", "Multi-node setup (3 × ESP32)", "Wi-Fi Router"] },
        { label: "Networking & Sensing", items: ["Wi-Fi CSI (Channel State Information)", "802.11 RF Multipath Concept"] },
        { label: "Software Focus", items: ["Signal Analysis", "Real-Time Visualization"] }
      ],
      features: [
        "Camera-free, contactless human presence detection",
        "No wearables or carried tags required",
        "Uses Wi-Fi Channel State Information (CSI) rather than visual video feeds",
        "Multi-ESP32 node topology (ESP32-1, ESP32-2, ESP32-3) around the sensing zone",
        "Spatial intensity representation aimed at 3D human sensing visualization"
      ],
      implementation:
        "Built around the ESP32-S3 hardware platform paired with a standard Wi-Fi router to capture CSI frames across indoor space. The concept diagram illustrates a three-receiver room layout feeding a signal analysis stage and visualization output.",
      outcomes: [
        "Earned prize recognition at the Avishkar competition, BAMU.",
        "Demonstrated practical integration of computer networking concepts with applied software and embedded hardware."
      ],
      futureScope: [
        "Refine multi-node calibration and environmental robustness across different room layouts.",
        "Explore richer 3D visualization and real-time classification capabilities using collected CSI datasets."
      ]
    },

    billing: {
      id: "billing",
      pageUrl: "projects/smart-billing-software/",
      category: "Desktop Application",
      title: "Smart Billing Software",
      subtitle: "Desktop billing application built with Python and SQLite for GST invoicing, inventory, and sales tracking.",
      badge: "",
      image: "",
      imageWebp: "",
      imageAlt: "",
      tags: ["Python", "SQLite"],
      overview:
        "Smart Billing Software is a desktop application focused on core retail billing operations—combining GST invoice generation, inventory tracking, and sales record management inside a lightweight local database setup.",
      problem:
        "Small retail workflows often rely on manual paper bills or disconnected spreadsheets, making it difficult to prepare consistent GST invoices, monitor stock levels, and review historical sales records reliably.",
      objectives: [
        "Provide a straightforward desktop tool for generating GST invoices.",
        "Keep inventory and product stock records organized in a local database.",
        "Track completed sales transactions cleanly for day-to-day visibility."
      ],
      howItWorks:
        "Users manage products and stock locally through the Python desktop interface, with all billing, GST invoice details, and sales records persisted in an embedded SQLite database for reliable offline access without requiring an external database server.",
      workflow: [
        { step: "01", title: "Inventory Setup", desc: "Products and available stock quantities are stored and updated in SQLite." },
        { step: "02", title: "Billing & GST Invoicing", desc: "Line items are selected to generate structured GST invoices." },
        { step: "03", title: "Stock & Sales Update", desc: "Completed invoices update sales tracking and inventory records." },
        { step: "04", title: "Sales Tracking", desc: "Stored transaction history supports routine sales review." }
      ],
      techGroups: [
        { label: "Language", items: ["Python"] },
        { label: "Database", items: ["SQLite (Local Embedded Storage)"] },
        { label: "Domain", items: ["GST Invoicing", "Inventory Management", "Sales Tracking"] }
      ],
      features: [
        "GST-formatted invoice workflow",
        "Local inventory tracking and management",
        "Sales history and tracking records",
        "Offline-capable desktop architecture backed by SQLite"
      ],
      implementation:
        "Engineered as a desktop application in Python paired with SQLite so records stay self-contained on the local machine with minimal setup overhead.",
      outcomes: [],
      futureScope: [
        "Add automated database backup/export options and expanded sales summary views.",
        "Support customizable invoice templates and barcode scanner workflows."
      ]
    },

    sugarcane: {
      id: "sugarcane",
      pageUrl: "projects/sugarcane-factory-management-system/",
      category: "Web Application",
      title: "Sugarcane Factory Management System",
      subtitle: "Web-based management system using PHP and MySQL for registration, payments, and operational reporting.",
      badge: "",
      image: "",
      imageWebp: "",
      imageAlt: "",
      tags: ["PHP", "MySQL"],
      overview:
        "The Sugarcane Factory Management System is a web-based operational platform designed to digitize registration, payment tracking, and reporting workflows using PHP and MySQL.",
      problem:
        "Managing registrations, payment records, and reporting manually across paper registers creates administrative overhead and increases the risk of misplaced records or delayed status lookups.",
      objectives: [
        "Centralize registration records in a structured relational database.",
        "Maintain accurate payment tracking linked to registered entries.",
        "Provide web-accessible operational reports for routine administration."
      ],
      howItWorks:
        "Server-side PHP logic processes registration forms, payment updates, and reporting queries against a MySQL database, presenting clean structured views through standard web browsers.",
      workflow: [
        { step: "01", title: "Registration", desc: "New records are captured through web forms and persisted in MySQL." },
        { step: "02", title: "Payment Records", desc: "Payment entries are logged and associated with registered records." },
        { step: "03", title: "Database Management", desc: "Structured relational tables maintain consistency across records." },
        { step: "04", title: "Reporting", desc: "PHP queries compile operational summaries and status reports." }
      ],
      techGroups: [
        { label: "Backend", items: ["PHP"] },
        { label: "Database", items: ["MySQL"] },
        { label: "Core Workflows", items: ["Registration", "Payment Tracking", "Reporting"] }
      ],
      features: [
        "Structured registration management",
        "Centralized payment record tracking",
        "Web-based operational reporting",
        "Relational MySQL backend for persistent storage"
      ],
      implementation:
        "Developed using PHP on the server side connected to MySQL, organizing operational data into dedicated tables supporting registration, payments, and reporting queries.",
      outcomes: [],
      futureScope: [
        "Introduce role-based access controls for administrative staff.",
        "Add downloadable report exports (CSV/PDF) and enhanced filtering."
      ]
    },

    shopmate: {
      id: "shopmate",
      pageUrl: "projects/shopmate-billing-system/",
      category: "Mobile Application",
      title: "ShopMate Billing System",
      subtitle: "Hybrid mobile billing application using JavaScript, Cordova, and SQLite for invoicing, inventory, and customers.",
      badge: "",
      image: "",
      imageWebp: "",
      imageAlt: "",
      tags: ["JavaScript", "Cordova", "SQLite"],
      overview:
        "ShopMate Billing System is a mobile billing application designed to support quick invoicing, inventory management, and customer tracking directly on mobile devices.",
      problem:
        "Small shopkeepers and mobile sellers need a portable billing workflow that stays accessible right on a phone without depending on a dedicated desktop workstation.",
      objectives: [
        "Deliver quick mobile invoicing through a responsive interface.",
        "Manage product inventory directly from a mobile device.",
        "Maintain organized customer records locally using SQLite."
      ],
      howItWorks:
        "Built as a hybrid mobile app with JavaScript packaged via Apache Cordova, ShopMate stores billing, inventory, and customer data locally inside SQLite on the device.",
      workflow: [
        { step: "01", title: "Product & Customer Records", desc: "Inventory items and customer details are maintained in local SQLite storage." },
        { step: "02", title: "Mobile Invoicing", desc: "Shopkeepers create bills directly through the touch-friendly mobile UI." },
        { step: "03", title: "Inventory Updates", desc: "Billing activity ties back to tracked inventory quantities." },
        { step: "04", title: "Local Persistence", desc: "Cordova bridges the JavaScript interface to on-device SQLite storage." }
      ],
      techGroups: [
        { label: "Frontend / App Logic", items: ["JavaScript"] },
        { label: "Mobile Runtime", items: ["Apache Cordova"] },
        { label: "Local Database", items: ["SQLite"] }
      ],
      features: [
        "Mobile-first billing workflow",
        "On-device inventory management",
        "Customer management records",
        "Offline-friendly local SQLite storage via Cordova"
      ],
      implementation:
        "Implemented with JavaScript inside Apache Cordova to package web-based UI workflows into a mobile application backed by SQLite for local persistence.",
      outcomes: [],
      futureScope: [
        "Add optional cloud sync and receipt sharing features.",
        "Extend reporting views for daily and monthly summaries."
      ]
    }
  },

  // Ordered certificate categories shown in "Certifications & Professional Credentials"
  certificateCategories: [
    "Networking & IT",
    "Cybersecurity",
    "Software Development",
    "Professional Training & Industry Certifications"
  ],

  // Real uploaded professional certificates ONLY (verified directly from each document).
  // Sensitive personal identifiers (e.g., DOB / APAAR ID) are intentionally omitted from card text.
  certificates: [
    /* 1. Networking & IT */
    {
      id: "field-technician-nsdc",
      category: "Networking & IT",
      title: "Field Technician Computing & Peripherals",
      issuer: "NSDC / Skill India Digital Hub (SIDH)",
      type: "Certificate of Participation",
      date: "Oct 16, 2025",
      note: "Online skilling course covering computing hardware and peripherals (1 hr 51 min).",
      file: "assets/certificates/field-technician-computing-peripherals-nsdc.jpg"
    },
    {
      id: "iot-network-specialist",
      category: "Networking & IT",
      title: "IoT-Network Specialist Certificate Programme",
      issuer: "Reliance Foundation Skilling Academy",
      type: "Certificate of Completion",
      date: "18 Dec 2025",
      note: "Certificate programme in IoT networking foundations.",
      metaDetail: "Certificate ID: RFSA000348053",
      file: "assets/certificates/iot-network-specialist-reliance.jpg"
    },
    {
      id: "linux-programming-hub",
      category: "Networking & IT",
      title: "Linux Certification Course",
      issuer: "Programming Hub",
      type: "Certificate of Completion",
      date: "20 Feb 2025",
      note: "Foundations of Linux systems and command-line usage.",
      metaDetail: "Certificate ID: 38c14cde3c088a5",
      file: "assets/certificates/linux-certification-programming-hub.jpg"
    },

    /* 2. Cybersecurity */
    {
      id: "tata-cybersecurity-forage",
      category: "Cybersecurity",
      title: "Cybersecurity Analyst Job Simulation",
      issuer: "TATA / Forage",
      type: "Certificate of Completion",
      date: "Oct 16, 2025",
      note: "Practical tasks in IAM fundamentals, strategy assessment, and platform integration.",
      file: "assets/certificates/tata-cybersecurity-analyst-forage.jpg"
    },
    {
      id: "security-analyst-reliance",
      category: "Cybersecurity",
      title: "Security Analyst Certificate Programme",
      issuer: "Reliance Foundation Skilling Academy",
      type: "Certificate of Completion",
      date: "18 Dec 2025",
      note: "Certificate programme covering core security analyst fundamentals.",
      metaDetail: "Certificate ID: RFSA000348553",
      file: "assets/certificates/security-analyst-reliance.jpg"
    },

    /* 3. Software Development */
    {
      id: "cs250-python-saylor",
      category: "Software Development",
      title: "CS250: Python for Data Science",
      issuer: "Saylor Academy",
      type: "Certificate of Achievement",
      date: "Dec 11, 2025",
      note: "Achievement certificate in Python programming for data science.",
      metaDetail: "Certificate ID: 8912872389SP",
      file: "assets/certificates/cs250-python-data-science-saylor.jpg"
    },
    {
      id: "java-programming-hub",
      category: "Software Development",
      title: "Java Certification Course",
      issuer: "Programming Hub",
      type: "Certificate of Completion",
      date: "03 Feb 2025",
      note: "Core Java programming concepts and fundamentals.",
      metaDetail: "Certificate ID: 73de749fab32ff6",
      file: "assets/certificates/java-certification-programming-hub.jpg"
    },
    {
      id: "javascript-programming-hub",
      category: "Software Development",
      title: "JavaScript Certification Course",
      issuer: "Programming Hub",
      type: "Certificate of Completion",
      date: "03 Feb 2025",
      note: "Core JavaScript language fundamentals for web development.",
      metaDetail: "Certificate ID: 63de7ea4116fc09",
      file: "assets/certificates/javascript-certification-programming-hub.jpg"
    },

    /* 4. Professional Training & Industry Certifications */
    {
      id: "microsoft-ncvet-soar-ai",
      category: "Professional Training & Industry Certifications",
      title: "SOAR - AI to be Aware",
      issuer: "Microsoft (Recognised by NCVET / Skill India)",
      type: "Certificate for Skill Competency",
      date: "16 Oct 2025",
      note: "Skill competency assessment in AI awareness (20 hours · NSQF Level 2).",
      file: "assets/certificates/microsoft-ncvet-soar-ai.jpg"
    },
    {
      id: "deloitte-data-analytics-forage",
      category: "Professional Training & Industry Certifications",
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte / Forage",
      type: "Certificate of Completion",
      date: "Oct 15, 2025",
      note: "Practical simulation tasks in data analysis and forensic technology.",
      file: "assets/certificates/deloitte-data-analytics-forage.jpg"
    }
  ],

  // Clean unified Experience & Internship entries (strictly factual, matched to actual documents).
  // No document thumbnails are shown on the main page; documents open inside "View Details".
  experiences: [
    {
      id: "tech-solutions",
      kind: "IT Support",
      monogram: "TS",
      company: "Tech Solutions and Services",
      location: "Waluj MIDC, Chhatrapati Sambhajinagar",
      position: "Online and Onsite IT Support Provider",
      duration: "Jan 2024 – Mar 2026",
      referenceId: "",
      shortDesc: "Delivered remote (AnyDesk) and onsite IT support for Windows, computer hardware, software, and MS Office issues.",
      responsibilities: [
        "Delivered online support (using remote tools such as AnyDesk) and onsite support to computer and laptop users.",
        "Diagnosed and resolved Windows operating system issues along with hardware and software problems.",
        "Handled laptop hardware faults and helped users with Microsoft Word, Excel and PowerPoint."
      ],
      skills: ["Windows Troubleshooting", "Laptop & PC Hardware", "AnyDesk", "MS Office", "Onsite & Remote Support"],
      offerLetter: null,
      completionCertificate: null,
      supportingDocs: []
    },
    {
      id: "developers-arena",
      kind: "Internship",
      monogram: "DA",
      company: "The Developers Arena",
      location: "Remote",
      position: "Web Development Intern",
      duration: "10 Jul 2025 – 09 Jan 2026 (6 months)",
      referenceId: "Certificate ID: CERT-202603-EMP20250710-212",
      shortDesc: "Remote 6-month web development internship focused on debugging, training modules, and client-facing web applications.",
      responsibilities: [
        "Debugged and deployed responsive web applications for real client-facing use cases.",
        "Worked in a collaborative team to identify and fix issues.",
        "Completed training modules, project tasks, and regular evaluations during the 6-month remote program."
      ],
      skills: ["Web Development", "Responsive UI", "Debugging", "Team Collaboration"],
      offerLetter: {
        docType: "Offer of Internship (PDF · 2 pages)",
        date: "10 Jul 2025",
        file: "assets/internships/developers-arena/offer-letter.pdf"
      },
      completionCertificate: {
        docType: "Certificate of Internship Completion",
        date: "09 Jan 2026",
        file: "assets/internships/developers-arena/completion-certificate.jpg"
      },
      supportingDocs: []
    },
    {
      id: "cognifyz",
      kind: "Internship",
      monogram: "CT",
      company: "Cognifyz Technologies",
      location: "Nagpur, Maharashtra (Remote)",
      position: "Software Development Intern",
      duration: "October 2025 – November 2025",
      referenceId: "Intern ID: CTI/A1/C236117",
      shortDesc: "Software development internship involving coding, debugging, testing, code reviews, and team communication.",
      responsibilities: [
        "Took part in debugging, testing, and code reviews.",
        "Explained and justified technical decisions to the team, building clear communication and documentation habits."
      ],
      skills: ["Software Development", "Debugging & Testing", "Code Reviews", "Documentation"],
      offerLetter: {
        docType: "Internship Offer Letter",
        date: "20 Oct 2025",
        file: "assets/internships/cognifyz/offer-letter.png"
      },
      completionCertificate: {
        docType: "Internship Completion Certificate",
        date: "26 Nov 2025",
        file: "assets/internships/cognifyz/completion-certificate.jpg"
      },
      supportingDocs: []
    },
    {
      id: "inlighnx",
      kind: "Internship",
      monogram: "IG",
      company: "InLighnX Global Pvt. Ltd.",
      location: "Bengaluru, Karnataka",
      position: "Full Stack Development Intern",
      duration: "10 Mar 2025 – 10 Jun 2025 (3 months)",
      referenceId: "Intern ID: ITID0237",
      shortDesc: "Three-month full stack internship building web, Android, authentication, and backend API applications.",
      responsibilities: [
        "Built web and Android applications including an advanced calculator, attendance calculator, and digital clock using Java/Kotlin, HTML, CSS, and JavaScript.",
        "Developed responsive frontend UIs for an e-commerce website and Amazon clone using React.js and HTML/CSS.",
        "Created real-time chat and medical agency full-stack apps using React, Node.js, MongoDB, and JWT authentication.",
        "Built productivity tools including a React to-do list app with local storage and a personal portfolio website."
      ],
      skills: ["React.js", "Node.js", "MongoDB", "JWT", "Java / Kotlin", "HTML / CSS / JS"],
      offerLetter: {
        docType: "Internship Offer Letter (INLIGHN TECH)",
        date: "10 Mar 2025",
        file: "assets/internships/inlighnx/offer-letter.jpg"
      },
      completionCertificate: {
        docType: "Certificate of Internship 2025",
        date: "10 Jun 2025",
        file: "assets/internships/inlighnx/completion-certificate.jpg"
      },
      supportingDocs: [
        {
          docType: "Experience Letter (PDF)",
          date: "12 Jun 2025",
          note: "Issued by InLighnX Global Pvt. Ltd. detailing project contributions",
          file: "assets/internships/inlighnx/experience-letter.pdf"
        }
      ]
    },
    {
      id: "humming-byte",
      kind: "Internship",
      monogram: "HB",
      company: "Humming Byte Technologies Pvt. Ltd.",
      location: "Nashik, Maharashtra",
      position: "IT Support Intern",
      duration: "Start Date: 21 October 2026",
      referenceId: "Joining Letter · PDF",
      shortDesc: "Selected for the IT Support internship program (10 AM – 5 PM, 6 working days per week).",
      responsibilities: [
        "Selected for the IT Support internship program confirmed via official Joining Letter dated 21 October 2026.",
        "Target-based schedule: 10 AM – 5 PM, 6 working days per week."
      ],
      skills: ["IT Support", "Technical Operations"],
      offerLetter: {
        docType: "Internship Joining Letter (PDF)",
        date: "21 Oct 2026",
        file: "assets/internships/humming-byte/joining-letter.pdf"
      },
      completionCertificate: null,
      supportingDocs: []
    }
  ],
};
