export type MockupType =
  | "dashboard"
  | "chat"
  | "mobile"
  | "api"
  | "event"
  | "video"
  | "web"
  | "payment"
  | "ai";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  fullDescription?: string;
  features?: string[];
  tech: string[];
  gradient: string;
  accentColor: string;
  mockupType: MockupType;
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  images?: string[];
}

export const projects: Project[] = [
  {
    id: "pairfon",
    title: "Pairfon",
    tagline: "Cloud SMS Relay Platform",
    description:
      "Turn your Android phone into a cloud SMS gateway — no virtual numbers, no per-message fees. Send and receive texts from a web dashboard, CRM, or automation tool using your real SIM card.",
    fullDescription:
      "Pairfon is a full-stack cloud SMS relay platform that turns any Android phone into a programmable SMS gateway. Businesses install the Pairfon Android app, pair their device via QR code, and instantly gain the ability to send and receive SMS from their real phone number through a web dashboard, REST API, or any connected CRM.\n\nUnlike Twilio or virtual number services, Pairfon uses the user's actual SIM card — meaning zero per-message fees, full number ownership, and messages that come from a real, recognizable phone number. The platform supports multiple devices, dual-SIM selection, and automatic retry when devices go offline.\n\nThe web portal provides a complete SMS inbox with conversation threading, device management with real-time online/offline status, user and company management, API key generation, webhook configuration, and Stripe-powered subscription billing.\n\nNative integrations include GoHighLevel (custom SMS conversation provider), Zapier (trigger & action), Make.com (full module suite), and Pabbly Connect. A comprehensive REST API with webhook notifications enables any custom integration.",
    features: [
      "Web chat dashboard with conversation threading across multiple devices",
      "Android app with QR code pairing, dual-SIM support, and background SMS relay",
      "REST API with webhook notifications for inbound/outbound SMS",
      "Native GoHighLevel integration as a custom SMS conversation provider",
      "Zapier, Make.com, and Pabbly Connect integrations",
      "Multi-device management with real-time heartbeat monitoring",
      "Stripe subscription billing with multiple plan tiers",
      "Company and user management with role-based access",
      "Automatic message retry when devices reconnect",
      "Real-time device online/offline status tracking",
    ],
    tech: [
      "React",
      "Express",
      "PostgreSQL",
      "Kotlin",
      "Jetpack Compose",
      "Stripe",
      "Firebase",
    ],
    gradient: "from-blue-500 via-indigo-500 to-violet-600",
    accentColor: "#6366f1",
    mockupType: "chat",
    category: "Full-Stack SaaS",
    liveUrl: "https://pairfon.com/",
    images: [
      "/projects/pairfon/dashboard.png",
      "/projects/pairfon/chat.png",
      "/projects/pairfon/devices.png",
      "/projects/pairfon/integration.png",
      "/projects/pairfon/billing.png",
      "/projects/pairfon/app_home.jpeg",
    ],
  },
  {
    id: "agentrixo",
    title: "Agentrixo",
    tagline: "Real Estate Agency Intelligence Platform",
    description:
      "All-in-one SaaS for real estate agencies — automates commissions with flat/percent/tiered splits, tracks lead response times with SLA alerts, compares offers side-by-side on shareable links, ranks agents on a live leaderboard, screens tenants with AI risk scoring (0-100), and nurtures post-close referrals automatically.",
    fullDescription:
      "Agentrixo is a multi-tenant SaaS platform built specifically for real estate agencies that want to grow without the busywork. It provides six core modules that cover every critical workflow — from the moment a lead comes in to post-sale referral nurturing.\n\nThe Response Tracker monitors how fast agents respond to new leads across channels, with configurable SLA targets and automatic alerts when agents miss them. The Commission Calculator handles real-time splits supporting flat-rate, percentage, tiered, and custom override models with full audit trails.\n\nThe Offer Dashboard enables side-by-side comparison of purchase offers on shareable links so clients can make faster decisions. The Agent Leaderboard provides live performance rankings based on deals closed, revenue generated, and response times.\n\nThe AI-powered Tenant Screening system processes applications with risk scoring from 0-100, analyzing income, rental history, and employment stability for instant approve/review/decline recommendations. The Referral Nurture engine automates post-close follow-up campaigns with touch-points at 7, 30, and 90 days.\n\nThe entire platform is built as a Turborepo monorepo with a Next.js frontend, Express API, PostgreSQL database, Redis caching, BullMQ job queues, and a Python FastAPI microservice for AI scoring. Stripe handles subscription billing with three plan tiers.",
    features: [
      "Lead response speed tracking with SLA alerts and channel monitoring",
      "Commission calculator with flat, percentage, tiered, and custom split rules",
      "Side-by-side offer comparison dashboard with shareable public links",
      "Live agent leaderboard with weekly and monthly performance rankings",
      "AI tenant screening with 0-100 risk scoring and instant recommendations",
      "Post-close referral nurture with automated 7/30/90-day touch-points",
      "Multi-tenant architecture with role-based access (owner/admin/agent)",
      "Stripe subscription billing with three plan tiers and feature gating",
      "Public inquiry forms with round-robin agent assignment",
      "Turborepo monorepo with Next.js, Express, Python FastAPI, and Drizzle ORM",
    ],
    tech: ["Next.js", "Express", "PostgreSQL", "Redis", "Python", "FastAPI", "Stripe", "Drizzle ORM"],
    gradient: "from-violet-600 via-purple-600 to-fuchsia-500",
    accentColor: "#7c3aed",
    mockupType: "dashboard",
    category: "Full-Stack SaaS",
    liveUrl: "https://agentrixo.com/",
    images: [
      "/projects/agentrixo/website.png",
      "/projects/agentrixo/dashboard.png",
      "/projects/agentrixo/response-tracker.png",
      "/projects/agentrixo/commission.png",
      "/projects/agentrixo/leaderboard.png",
      "/projects/agentrixo/screening.png",
      "/projects/agentrixo/referral.png",
      "/projects/agentrixo/contacts.png",
      "/projects/agentrixo/leads.png",
      "/projects/agentrixo/forms.png",
    ],
  },
  {
    id: "bp-carelog",
    title: "BP CareLog",
    tagline: "Smart Blood Pressure Tracker",
    description:
      "Android app for monitoring blood pressure with intelligent reminders, ML trend analysis, sleep-aware notifications, and PDF report export. Supports Adult and Pregnant user profiles with different health thresholds.",
    fullDescription:
      "BP CareLog is a native Android application for tracking blood pressure readings with intelligent health monitoring. Users log systolic, diastolic, and pulse values with optional notes, and the app automatically classifies each reading based on medical thresholds specific to the user's profile type.\n\nThe app supports two user types — Adult and Pregnant — each with different blood pressure threshold ranges for health status classification. Visual indicators show status with color coding (green for normal, red for high), and a trend warning system alerts users to concerning patterns.\n\nThe reminder system uses Android's AlarmManager with configurable intervals (every 4/6/8/12 hours or daily). It includes a sleep mode with custom start/end times to prevent notifications during rest, and automatically reschedules reminders after device boot.\n\nUsers can generate PDF reports with customizable date ranges, including patient name, and share them with doctors via email or messaging. The entire app is built with Jetpack Compose for the UI, Room Database for persistence, Dagger Hilt for dependency injection, and Kotlin Coroutines with Flow for reactive state management.",
    features: [
      "Blood pressure logging with systolic, diastolic, pulse, and notes",
      "Automatic health classification based on Adult or Pregnant thresholds",
      "Trend analysis with visual charts showing readings over time",
      "Configurable reminders with sleep mode and boot-persistent scheduling",
      "PDF report generation with date ranges and doctor sharing",
      "Color-coded status indicators (normal, elevated, high, critical)",
      "MVVM architecture with Jetpack Compose and reactive state management",
      "Room Database with DAO pattern for persistent local storage",
      "Biometric authentication support for device security",
      "Material Design 3 theming with dark mode support",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Room DB", "Dagger Hilt", "Coroutines", "Material 3"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    accentColor: "#10b981",
    mockupType: "mobile",
    category: "Mobile App",
    images: [
      "/projects/bp-carelog/home.jpeg",
      "/projects/bp-carelog/add-reading.jpeg",
      "/projects/bp-carelog/history.jpeg",
      "/projects/bp-carelog/settings.jpeg",
      "/projects/bp-carelog/export.jpeg",
      "/projects/bp-carelog/pdf-report.jpeg",
      "/projects/bp-carelog/pdf-generated.jpeg",
    ],
  },
  {
    id: "singles-in-tampa",
    title: "Singles in Tampa",
    tagline: "In-Person Speed Dating Platform",
    description:
      "Full platform for curated in-person speed dating events in Tampa Bay — event creation, age-segmented ticketing, gender-balanced registration, and private mutual matching.",
    fullDescription:
      "Singles in Tampa is a complete event management platform built for in-person speed dating experiences in the Tampa Bay area. The platform handles every aspect of running curated dating events — from event creation and marketing to ticket sales, check-in, and post-event mutual matching.\n\nThe public-facing website features a dark, modern design with upcoming event listings, age-segmented registration, and a clear \"how it works\" flow. Each event shows venue, date, age range, price, and available spots with gender-balanced capacity limits.\n\nRegistered users get a personal dashboard showing curated events matching their age range and preferences, participation history, and profile management. The ticketing system generates QR-coded tickets with attendee details, event info, and venue — scannable at the door for fast check-in.\n\nAfter each event, the matching engine collects preferences from all attendees and privately connects mutual matches with each other's contact details. The entire backend integrates with GoHighLevel for CRM, email sequences, and event reminders.",
    features: [
      "Public event listing website with dark theme and modern design",
      "Age-segmented event creation with gender-balanced capacity limits",
      "User registration with email verification and profile management",
      "Personal dashboard with curated events matching user preferences",
      "Stripe-powered ticket purchasing with discount codes",
      "QR-coded digital tickets with attendee and event details",
      "Ticket scanner for fast event check-in at the door",
      "Post-event mutual matching engine with private notifications",
      "GoHighLevel integration for CRM, emails, and reminders",
      "Participation history tracking per user",
    ],
    tech: ["Node.js", "Express", "GoHighLevel", "Stripe", "React"],
    gradient: "from-pink-500 via-rose-500 to-red-500",
    accentColor: "#ec4899",
    mockupType: "event",
    category: "Web Platform",
    liveUrl: "https://singlesintampa.com/",
    images: [
      "/projects/singles-in-tampa/website.png",
      "/projects/singles-in-tampa/events.png",
      "/projects/singles-in-tampa/ticket.jpeg",
      "/projects/singles-in-tampa/scanner.jpeg",
      "/projects/singles-in-tampa/login.png",
      "/projects/singles-in-tampa/register.png",
      "/projects/singles-in-tampa/profile.png",
    ],
  },
  {
    id: "openclaw",
    title: "OpenClaw",
    tagline: "AI Assistant Platform",
    description:
      "Intelligent AI assistant built to handle complex conversations, provide contextual help, and automate tasks. Integrates with multiple AI providers for natural language understanding and response generation.",
    fullDescription:
      "OpenClaw is an AI assistant platform that orchestrates conversations across multiple LLM providers. It manages context, memory, and tool execution to deliver intelligent responses that go beyond simple Q&A.\n\nThe system features a context manager that maintains conversation state and memory across sessions, enabling coherent multi-turn interactions. It integrates with OpenAI's GPT models and supports tool/function calling for tasks like search, automation, and data retrieval.\n\nThe architecture uses a multi-provider orchestration layer that can route requests to different LLM backends based on the task type, cost optimization, or availability. WebSocket connections enable real-time streaming responses for a responsive chat experience.",
    features: [
      "Multi-provider LLM orchestration with intelligent routing",
      "Context and memory management across conversation sessions",
      "Tool/function calling for search, automation, and data tasks",
      "Real-time streaming responses via WebSockets",
      "Conversation history with persistent state management",
      "Configurable system prompts and behavior tuning",
    ],
    tech: ["Node.js", "OpenAI", "LLM APIs", "WebSockets", "React"],
    gradient: "from-cyan-400 via-blue-500 to-indigo-600",
    accentColor: "#3b82f6",
    mockupType: "ai",
    category: "AI / ML",
  },
  {
    id: "ghl-marketplace",
    title: "GHL Marketplace Apps",
    tagline: "GoHighLevel Integrations & Tools",
    description:
      "Suite of GoHighLevel marketplace applications — OAuth handler, bulk product sync, token management, and white-label support. Built for agencies to extend their GHL setup with custom automations and data flows.",
    fullDescription:
      "A complete toolkit for building and managing GoHighLevel marketplace applications. The core is an Express OAuth server that handles the full authorization code flow — receiving callbacks from GHL, exchanging codes for tokens, and persisting credentials in a JSON datastore.\n\nThe bulk product sync engine reads product definitions from CSV/JSON files and pushes them to the GHL Products API with the correct location-level tokens. It supports dry-run mode for validation before hitting the API.\n\nToken management includes automatic refresh, multi-location support, and a REST API for inspecting stored credentials. The system also provides install link management and scope discovery endpoints for development convenience.\n\nWhite-label support enables agencies to use custom domains for their GHL integrations, with separate install URLs for branded and white-labeled deployments.",
    features: [
      "OAuth 2.0 authorization code flow with automatic token exchange",
      "Bulk product creation from CSV/JSON with location-level tokens",
      "Token persistence with refresh support and multi-location management",
      "Dry-run mode for validating product data before API calls",
      "Install link management for standard and white-label deployments",
      "Scope discovery API for verifying OAuth permissions",
      "Health check endpoints for monitoring",
      "CLI helpers for common development tasks",
    ],
    tech: ["Express", "GoHighLevel API", "OAuth 2.0", "REST APIs", "Node.js"],
    gradient: "from-green-500 via-emerald-500 to-teal-500",
    accentColor: "#10b981",
    mockupType: "api",
    category: "Integrations",
  },
  {
    id: "chatbots",
    title: "AI Chatbots & Calling Bots",
    tagline: "Multi-Platform Conversational AI",
    description:
      "Built chatbots and AI-powered calling bots across every major platform — website widgets, WhatsApp, Facebook Messenger, GHL, and phone systems. Handles lead qualification, appointment booking, and customer support autonomously.",
    fullDescription:
      "A comprehensive suite of conversational AI agents deployed across every major communication channel. Each bot is built with natural language processing to understand user intent and take autonomous actions — qualifying leads, booking appointments, answering FAQs, and routing to human agents when needed.\n\nThe platform spans website chat widgets, WhatsApp Business API, Facebook Messenger, GoHighLevel built-in chat, and phone-based calling bots powered by Twilio. Each channel adapter normalizes incoming messages into a unified format that the AI engine processes.\n\nThe AI engine uses OpenAI's GPT models with custom system prompts, function calling for CRM lookups and appointment scheduling, and context management for multi-turn conversations. Calling bots handle voice interactions with speech-to-text, AI processing, and text-to-speech in real-time.\n\nAll bots feed data back into the client's CRM for lead tracking, conversation history, and follow-up automation.",
    features: [
      "Website chat widgets with real-time messaging",
      "WhatsApp Business API integration for automated conversations",
      "Facebook Messenger bot with rich media support",
      "GoHighLevel native chat integration",
      "Twilio-powered voice calling bots with speech processing",
      "AI-driven lead qualification with scoring",
      "Automated appointment booking and calendar sync",
      "Multi-turn context management across sessions",
      "Human handoff with full conversation history",
      "CRM data sync for lead tracking and follow-ups",
    ],
    tech: ["Node.js", "OpenAI", "Twilio", "WebSockets", "GoHighLevel", "Python"],
    gradient: "from-fuchsia-500 via-purple-500 to-violet-600",
    accentColor: "#d946ef",
    mockupType: "chat",
    category: "AI / ML",
  },
  {
    id: "data-driver",
    title: "Data Driver",
    tagline: "Data Ingestion & Processing Engine",
    description:
      "Automated data pipeline that handles CSV uploads, parsing, transformation, and syncing to Supabase. Includes a Playwright-powered bot for real-time data monitoring, cron-based scheduling for recurring imports, and a REST API for manual triggers.",
    fullDescription:
      "Data Driver is an automated ETL (Extract, Transform, Load) pipeline that ingests data from CSV files, validates and transforms it, then syncs to a Supabase database. It's designed for recurring data imports that need to run reliably without manual intervention.\n\nThe upload system accepts CSV files via a REST API, processes them through PapaParse for parsing, applies validation rules and transformations, then performs insert or upsert operations against Supabase tables.\n\nA Playwright-powered monitoring bot continuously watches external data sources for changes, triggering pipeline runs when new data is detected. Cron-based scheduling handles recurring imports on configurable intervals.\n\nThe system includes comprehensive logging with success/failure tracking, error reporting with upstream error payloads, and a status API for monitoring pipeline health.",
    features: [
      "CSV file upload and parsing with PapaParse",
      "Data validation and transformation pipeline",
      "Supabase insert and upsert operations",
      "Playwright bot for real-time data source monitoring",
      "Cron-based scheduling for recurring imports",
      "REST API for manual pipeline triggers",
      "Comprehensive logging with success/failure tracking",
      "Error reporting with detailed upstream payloads",
    ],
    tech: ["Express", "Supabase", "PostgreSQL", "Playwright", "PapaParse", "node-cron"],
    gradient: "from-sky-400 via-blue-500 to-indigo-500",
    accentColor: "#0ea5e9",
    mockupType: "api",
    category: "Backend",
  },
  {
    id: "video-creator",
    title: "GHL Video Creator",
    tagline: "AI Changelog-to-Shorts Pipeline",
    description:
      "Python automation that converts GoHighLevel changelog updates into ready-to-publish YouTube Shorts — scrapes content, generates scripts via OpenRouter LLMs, synthesizes voiceover with Speechma, and assembles the final video.",
    fullDescription:
      "An end-to-end automation pipeline that transforms GoHighLevel product changelog entries into polished YouTube Shorts — completely hands-off from scraping to final render.\n\nThe scraper monitors GHL's changelog for new updates and extracts the relevant content. This raw text is sent to OpenRouter's LLM API which generates a concise, engaging video script optimized for short-form content.\n\nThe script is then processed by Speechma's text-to-speech API to generate a natural-sounding voiceover. FFmpeg handles the final video assembly — combining the voiceover audio with templated visuals, text overlays, transitions, and branding elements into a vertical video formatted for YouTube Shorts.\n\nThe entire pipeline runs autonomously, producing publish-ready videos that previously required hours of manual work.",
    features: [
      "Automated GHL changelog scraping and content extraction",
      "AI script generation via OpenRouter LLM APIs",
      "Text-to-speech voiceover synthesis with Speechma",
      "FFmpeg video assembly with templated visuals and transitions",
      "Vertical video formatting optimized for YouTube Shorts",
      "Fully autonomous pipeline — zero manual intervention",
    ],
    tech: ["Python", "OpenRouter", "Speechma API", "FFmpeg", "Automation"],
    gradient: "from-red-500 via-orange-500 to-amber-400",
    accentColor: "#ef4444",
    mockupType: "video",
    category: "AI / ML",
  },
  {
    id: "tight-club",
    title: "Tight Club",
    tagline: "Booking & Product Management System",
    description:
      "Backend system for managing bookings and product inventory — Express API for appointment scheduling plus a CSV-driven bulk product creation pipeline for rapid catalog setup.",
    fullDescription:
      "Tight Club's backend handles two core business operations — appointment booking and product catalog management — through a unified Express API.\n\nThe booking system manages appointment slots, availability checking, and reservation creation. It supports configurable time slots, conflict detection, and booking confirmation workflows.\n\nThe product management module uses a CSV-driven bulk import pipeline. Operators upload product definitions in CSV format, the system parses and validates each entry, then creates products via external API calls with proper authentication and error handling.\n\nBoth modules share a unified admin API that provides a single interface for managing the entire business operation.",
    features: [
      "Appointment booking API with slot management",
      "Availability checking and conflict detection",
      "CSV-driven bulk product creation pipeline",
      "Product validation and error handling",
      "Unified admin API for all operations",
      "Configurable time slots and booking rules",
    ],
    tech: ["Express", "Node.js", "Axios", "CSV Processing"],
    gradient: "from-slate-400 via-zinc-500 to-neutral-600",
    accentColor: "#71717a",
    mockupType: "event",
    category: "Backend",
  },
  {
    id: "solar-tax-pros",
    title: "Solar Tax Pros",
    tagline: "Automated IRS PDF Forms Engine",
    description:
      "Backend system that programmatically generates, fills, and processes IRS tax forms as PDFs for solar energy credits. Handles form validation, field mapping, calculation logic, and bulk PDF generation for tax professionals.",
    fullDescription:
      "Solar Tax Pros' PDF engine automates the generation of IRS tax forms for solar energy credit claims. Tax professionals input client data, and the system handles everything from validation to final PDF output.\n\nThe pipeline starts with data validation against IRS rules — checking field requirements, value ranges, and cross-field dependencies. The calculation engine then computes solar energy credits, deductions, and carryover amounts based on current tax code.\n\nField mapping translates calculated values into the exact positions on IRS form templates (Form 5695 for solar credits, Form 1040, and supporting schedules). PDF-lib handles the actual form filling, flattening, and digital preparation.\n\nBulk generation mode processes multiple client files in a single run, producing a complete set of forms per client. The system outputs print-ready, IRS-compliant PDFs that tax professionals can file directly.",
    features: [
      "IRS form validation with field requirements and value range checks",
      "Solar energy credit calculation engine based on current tax code",
      "Automated field mapping to Form 5695, Form 1040, and schedules",
      "PDF generation with form filling and flattening via PDF-lib",
      "Bulk processing for multiple clients in a single run",
      "Print-ready, IRS-compliant PDF output",
      "Cross-field dependency validation",
      "Deduction and carryover amount calculations",
    ],
    tech: ["Node.js", "PDF.js", "PDF-lib", "IRS Forms", "Automation"],
    gradient: "from-yellow-400 via-amber-500 to-orange-500",
    accentColor: "#eab308",
    mockupType: "api",
    category: "Backend",
  },
  {
    id: "safepay",
    title: "Safepay QuickPay",
    tagline: "Payment Integration Form",
    description:
      "Secure checkout form built with Express and Safepay integration — handles payment token creation, transaction processing, and callback verification for seamless online payments.",
    fullDescription:
      "Safepay QuickPay is a payment processing integration that provides a secure checkout experience. The Express server handles the complete payment lifecycle — from form submission to transaction completion.\n\nThe checkout form collects card details and creates a payment token via the Safepay API. The server then processes the transaction, handles the callback verification to confirm payment status, and redirects users to a success or failure page.\n\nSecurity features include server-side token handling (card details never touch the application server), callback signature verification to prevent tampering, and HTTPS enforcement for all API communication.",
    features: [
      "Secure checkout form with card input fields",
      "Safepay API integration for token creation",
      "Server-side transaction processing",
      "Callback verification with signature validation",
      "Success/failure redirect handling",
      "Server-side token handling for PCI compliance",
    ],
    tech: ["Express", "Safepay API", "Node.js", "HTML/CSS"],
    gradient: "from-teal-400 via-cyan-500 to-blue-500",
    accentColor: "#14b8a6",
    mockupType: "payment",
    category: "Integrations",
  },
  {
    id: "imessage-api",
    title: "iMessage API",
    tagline: "Programmable iMessage & SMS Gateway",
    description:
      "REST API that turns any Mac into a programmable iMessage/SMS gateway. Send and receive messages programmatically with delivery tracking, webhook notifications, and a built-in management dashboard.",
    fullDescription:
      "iMessage API enables businesses and developers to send and receive iMessage and SMS programmatically through a clean REST API. It supports text, media, voice notes, and message effects.\n\nThe system provides full delivery tracking with status callbacks, real-time webhook notifications for incoming messages, and iMessage vs SMS detection. A built-in web dashboard handles configuration, monitoring, analytics, and conversation management.\n\nDesigned for reliability with message queuing, automatic retries, API key authentication, rate limiting, and comprehensive request logging.",
    features: [
      "Send and receive iMessage & SMS programmatically via REST API",
      "Delivery status tracking with real-time callbacks",
      "Incoming message notifications via webhooks",
      "Built-in dashboard for setup, monitoring, and analytics",
      "Media, voice notes, and 13+ message effect support",
      "iMessage vs SMS detection for any phone number",
      "API key authentication and rate limiting",
      "Message queuing with automatic retry handling",
      "Conversation management and search",
      "Request logging and analytics dashboard",
    ],
    tech: ["Node.js", "Express", "SQLite", "AppleScript", "Webhooks", "REST API"],
    gradient: "from-blue-400 via-indigo-500 to-purple-600",
    accentColor: "#6366f1",
    mockupType: "api",
    category: "Full-Stack SaaS",
  },
  {
    id: "call-api",
    title: "FaceTime Call API",
    tagline: "Make FaceTime Calls From Your Browser",
    description:
      "REST API that lets you initiate and control FaceTime calls directly from a browser. Features real-time two-way audio and video streaming, call status tracking, and a built-in web dialer interface.",
    fullDescription:
      "FaceTime Call API is a bridge that enables initiating and managing FaceTime calls programmatically through a REST API. Users can make FaceTime audio and video calls from any browser with real-time two-way communication.\n\nThe system provides a complete call lifecycle: dial a contact via API, track status (idle → dialing → active → ended), stream audio bidirectionally in real-time using WebSockets, and capture the FaceTime video feed live in the browser.\n\nA built-in web dialer provides a ready-to-use browser interface for making FaceTime calls without any integration work. For developers, the REST API and Socket.IO events enable custom integrations — trigger FaceTime calls from CRMs, chatbots, or automation workflows.\n\nThe video system captures the FaceTime window and streams it live to the browser, enabling remote participation. A webcam relay feature sends your browser camera feed into the FaceTime call as well.",
    features: [
      "Initiate FaceTime calls via REST API from any browser",
      "Real-time two-way audio streaming over WebSockets",
      "Live FaceTime video capture and streaming to browser",
      "Built-in web dialer interface — no setup needed",
      "Call status tracking: idle → dialing → active → ended",
      "Webcam relay — send browser camera into the FaceTime call",
      "Call duration tracking with real-time updates",
      "Socket.IO events for custom CRM/bot integrations",
      "Automatic audio device management and restoration",
      "CORS-enabled API for cross-origin access",
    ],
    tech: ["Node.js", "Express", "Socket.IO", "WebSockets", "REST API"],
    gradient: "from-green-400 via-emerald-500 to-teal-600",
    accentColor: "#10b981",
    mockupType: "api",
    category: "Full-Stack SaaS",
  },
  {
    id: "saas-dashboard",
    title: "SaaS Dashboard",
    tagline: "Open Source Full-Stack SaaS Starter",
    description:
      "Production-ready SaaS dashboard template built with Next.js, Prisma, and Tailwind CSS. Includes user management, analytics, project tracking, and role-based access control — ready for real-world use.",
    fullDescription:
      "A complete open-source SaaS dashboard starter that developers can fork and customize for their own products. Built with modern best practices: Next.js App Router, Prisma ORM for type-safe database queries, PostgreSQL for persistence, Tailwind CSS for styling, and TypeScript end-to-end.\n\nFeatures include user authentication, team management, project tracking with activity logs, analytics dashboards with charts, role-based permissions, and a responsive admin panel. The architecture is modular and scalable — add new features without breaking existing ones.\n\nPerfect as a starting point for indie hackers, startups, or agencies building their next SaaS. The code is clean, documented, and production-ready.",
    features: [
      "User authentication with secure session management",
      "Team and member management with role-based access",
      "Project tracking with activity logs and status",
      "Analytics dashboard with interactive charts",
      "Responsive admin panel with dark mode",
      "Prisma ORM with type-safe database queries",
      "Next.js App Router with server components",
      "Tailwind CSS component library",
    ],
    tech: ["Next.js", "Prisma", "Tailwind CSS", "TypeScript", "PostgreSQL"],
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    accentColor: "#8b5cf6",
    mockupType: "dashboard",
    category: "Open Source",
    githubUrl: "https://github.com/saif-ullah-k/saas-dashboard",
    images: ["/projects/saas-dashboard/cover.png"],
  },
  {
    id: "ecommerce-api",
    title: "E-Commerce API",
    tagline: "Open Source REST API for E-Commerce",
    description:
      "Production-grade e-commerce REST API built with Express.js, Prisma, and TypeScript. Full product catalog, order management, reviews, JWT authentication, and role-based access control.",
    fullDescription:
      "A complete open-source e-commerce backend ready for any frontend — React, Next.js, mobile apps, or third-party integrations. Built with Express.js, Prisma ORM, PostgreSQL, and TypeScript for end-to-end type safety.\n\nFeatures include a full product catalog with categories, order management with status tracking, customer reviews and ratings, shopping cart persistence, JWT-based authentication, and role-based access control (admin, customer, seller).\n\nThe API follows REST best practices with consistent response structures, proper HTTP status codes, request validation, error handling, and rate limiting. Every endpoint is documented and tested.\n\nPerfect for anyone building an e-commerce platform who wants a solid backend foundation without reinventing the wheel.",
    features: [
      "Full product catalog with categories and search",
      "Order management with status tracking",
      "Customer reviews and ratings",
      "Shopping cart with persistent storage",
      "JWT-based authentication and refresh tokens",
      "Role-based access control (admin, customer, seller)",
      "Request validation with Zod schemas",
      "Rate limiting and security headers",
    ],
    tech: ["Express.js", "Prisma", "TypeScript", "PostgreSQL", "JWT", "Zod"],
    gradient: "from-orange-400 via-amber-500 to-yellow-500",
    accentColor: "#f59e0b",
    mockupType: "api",
    category: "Open Source",
    githubUrl: "https://github.com/saif-ullah-k/ecommerce-api",
  },
  {
    id: "realtime-chat",
    title: "Realtime Chat",
    tagline: "Open Source Real-Time Chat App",
    description:
      "Real-time chat application built with React, Socket.io, and Node.js. Features multiple rooms, typing indicators, online user tracking, and instant message delivery.",
    fullDescription:
      "A complete real-time chat application showing how to build WebSocket-powered features properly. Built with React for the frontend, Socket.io for real-time communication, and Node.js with Express for the backend.\n\nUsers can join multiple chat rooms, send messages with instant delivery, see who's currently online, get typing indicators when others are typing, and view message history. Messages support text, emoji, and basic formatting.\n\nThe architecture demonstrates proper WebSocket patterns: room management, event-based messaging, connection lifecycle handling, reconnection logic, and clean state synchronization between clients.\n\nPerfect as a learning resource or starting point for building chat features into your own app — customer support widgets, community platforms, team collaboration tools, or multiplayer games.",
    features: [
      "Multiple chat rooms with join/leave",
      "Real-time message delivery via WebSockets",
      "Typing indicators when others are typing",
      "Online user tracking per room",
      "Message history with pagination",
      "Reconnection logic for dropped connections",
      "Clean React hooks-based state management",
      "Socket.io event-based architecture",
    ],
    tech: ["React", "Socket.io", "Node.js", "Express", "WebSockets"],
    gradient: "from-cyan-400 via-sky-500 to-blue-500",
    accentColor: "#06b6d4",
    mockupType: "chat",
    category: "Open Source",
    githubUrl: "https://github.com/saif-ullah-k/realtime-chat",
    images: ["/projects/realtime-chat/cover.png"],
  },
  {
    id: "task-manager-android",
    title: "Task Manager Android",
    tagline: "Open Source Android Task Manager",
    description:
      "Native Android task manager app built with Kotlin, Jetpack Compose, Room DB, and MVVM architecture. Follows Material 3 design guidelines with full offline support.",
    fullDescription:
      "A production-quality Android task manager app showcasing modern Android development patterns. Built with 100% Kotlin, Jetpack Compose for declarative UI, Room Database for persistence, and MVVM architecture for clean separation of concerns.\n\nUsers can create, edit, delete, and organize tasks with categories, priorities, due dates, and checklists. The app works fully offline with local SQLite storage via Room, and the reactive state flow ensures the UI always reflects current data.\n\nMaterial Design 3 theming provides dynamic colors, dark mode support, and smooth animations. The codebase demonstrates proper Android patterns: repository pattern, use cases, coroutines for async operations, StateFlow for reactive state, and dependency injection with Hilt.\n\nPerfect for developers learning modern Android or looking for a clean codebase to fork for their own apps.",
    features: [
      "Task creation with priority, due date, and categories",
      "Checklists and subtasks per parent task",
      "Full offline support with Room Database",
      "Material Design 3 with dynamic colors",
      "Dark mode and light mode",
      "MVVM architecture with clean separation",
      "Kotlin Coroutines and StateFlow for reactivity",
      "Dagger Hilt for dependency injection",
    ],
    tech: ["Kotlin", "Jetpack Compose", "Room DB", "Material 3", "MVVM", "Hilt"],
    gradient: "from-emerald-400 via-green-500 to-teal-500",
    accentColor: "#10b981",
    mockupType: "mobile",
    category: "Open Source",
    githubUrl: "https://github.com/saif-ullah-k/task-manager-android",
    images: ["/projects/task-manager-android/cover.png"],
  },
];

export const categories = [
  "All",
  "Full-Stack SaaS",
  "AI / ML",
  "Mobile App",
  "Web Platform",
  "Backend",
  "Integrations",
  "Open Source",
];

export const skills = {
  frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Jetpack Compose",
    "HTML/CSS",
    "Redux",
    "Material UI",
  ],
  backend: [
    "Node.js",
    "Express",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Supabase",
  ],
  mobile: [
    "Kotlin",
    "Jetpack Compose",
    "React Native",
    "Room DB",
    "Dagger Hilt",
    "Firebase",
    "FCM",
    "Biometrics",
  ],
  ai: [
    "OpenAI API",
    "LLM Integration",
    "Chatbots",
    "Calling Bots",
    "Playwright",
    "AI Scoring",
    "TensorFlow Lite",
    "Automation",
  ],
  devops: [
    "Docker",
    "AWS",
    "Vercel",
    "CI/CD",
    "Turborepo",
    "GitHub Actions",
    "Nginx",
    "Linux",
  ],
  integrations: [
    "GoHighLevel",
    "Stripe",
    "Twilio",
    "Zapier",
    "Make.com",
    "Safepay",
    "OAuth 2.0",
    "Webhooks",
  ],
};
