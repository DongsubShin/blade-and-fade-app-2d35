# Blade & Fade — Product Requirements Document

**Version:** 1.0
**Date:** October 26, 2023
**Status:** Final Draft

---

## 0. Project Overview

### Product

**Name:** blade-and-fade-app
**Type:** Cross-platform Web Application (Mobile-responsive for Clients, Desktop-optimized for Shop Management)
**Deadline:** Q1 2024
**Status:** Requirements Phase

### Description

Blade & Fade is a premium barbershop management ecosystem designed specifically for high-volume shops. It replaces generic tools like Square Appointments with a tailored solution that handles complex commission structures for 8+ barbers, integrates a real-time digital walk-in queue alongside scheduled appointments, and drives retention through a custom loyalty program.

### Goals

1. **Seamless Hybrid Booking:** Unify scheduled appointments and walk-in traffic into a single, real-time master schedule.
2. **Automated Financials:** Eliminate manual spreadsheet work by automating commission tracking (service vs. product) for all 8 barbers.
3. **Client Retention:** Increase re-booking rates by 25% through automated SMS reminders and a "Fade Points" loyalty system.

### Target Audience

| Audience | Description |
|----------|-------------|
| **Primary** | **Clients:** Residents of Austin, TX looking for premium grooming with easy mobile booking. |
| **Secondary** | **Barbers:** Professional service providers needing to manage their own schedules and track earnings. |
| **Tertiary** | **Shop Owner:** Business manager focused on shop-wide analytics, payroll, and inventory. |

### User Types

| Type | DB Value | Description | Key Actions |
|------|----------|-------------|-------------|
| **Client** | `0` | End customer | Book appointments, join walk-in queue, track loyalty points. |
| **Barber** | `1` | Service Provider | Manage personal calendar, view commission, check-in clients. |
| **Admin** | `99` | Shop Owner/Manager | Full system access, payroll reports, inventory, global settings. |

### User Status

| Status | DB Value | Behavior |
|--------|----------|----------|
| **Active** | `0` | Full access to booking and profile features. |
| **Suspended** | `1` | Cannot book; show: "Please contact the shop regarding your account status." |
| **Withdrawn** | `2` | Data obfuscated; account scheduled for deletion after 30 days. |

### MVP Scope

**Included:**
- Real-time booking engine with barber-specific availability.
- Digital walk-in waitlist with SMS "Ready" notifications.
- Commission tracking module (Service % + Product %).
- Client CRM with haircut history and "Fade Points" loyalty.
- Stripe integration for no-show protection deposits.

**Excluded (deferred):**
- Multi-location support (Austin branch only for V1).
- Inventory auto-ordering (Manual tracking only).
- In-app chat between barber and client.

---

## 1. Terminology

### Core Concepts

| Term | Definition |
|------|------------|
| **Blade & Fade** | The unified brand and software platform for the Austin-based shop. |
| **Service** | A specific offering (e.g., Skin Fade, Beard Trim) with a set duration and price. |
| **Walk-in Queue** | A dynamic list of non-scheduled clients waiting for the next available barber. |
| **Fade Points** | The internal loyalty currency earned per dollar spent on services and products. |

### User Roles

| Role | Description |
|------|-------------|
| **Guest** | Unauthenticated user who can view services and the current waitlist time. |
| **Client** | Authenticated user who can book, pay, and view their personal history. |
| **Barber** | Staff member with access to their specific schedule and commission dashboard. |
| **Admin** | Owner with access to shop-wide financial data and staff management. |

### Status Values

| Enum | Values | Description |
|------|--------|-------------|
| **AppointmentStatus** | `PENDING`, `CONFIRMED`, `COMPLETED`, `NOSHOW`, `CANCELLED` | The lifecycle of a scheduled booking. |
| **QueueStatus** | `WAITING`, `IN_CHAIR`, `FINISHED`, `ABANDONED` | The lifecycle of a walk-in client. |
| **PaymentStatus** | `UNPAID`, `DEPOSIT_PAID`, `PAID_IN_FULL`, `REFUNDED` | Transactional state of a ticket. |

### Technical Terms

| Term | Definition |
|------|------------|
| **No-Show Protection** | A feature requiring a credit card on file or a non-refundable deposit for high-value services. |
| **Commission Split** | The percentage-based division of revenue between the shop and the barber (e.g., 60/40). |

---

## 2. System Modules

### Module 1 — Booking & Scheduling

Handles the complex logic of matching client requests with barber availability and station (chair) capacity.

#### Main Features

1. **Real-time Availability** — Dynamic calendar reflecting appointments and blocked time.
2. **Barber Selection** — Option to choose a specific barber or "Next Available."
3. **Buffer Management** — Automatic 5-10 minute cleanup windows between services.

#### Technical Flow

##### Appointment Booking Flow

1. User selects a Service and a Barber.
2. App queries the `Appointments` table and `BarberSchedules` to find open slots.
3. Backend (NestJS) reserves a 15-minute "soft-lock" on the slot via Redis.
4. User completes the booking (and pays deposit if required).
5. On success:
   - Record created in PostgreSQL with `CONFIRMED` status.
   - SMS sent via Twilio to Client and Barber.
6. On failure:
   - Error message: "This slot was just taken. Please select another time."

---

### Module 2 — Walk-in Queue Management

A digital alternative to the physical sign-in sheet, allowing clients to join the waitlist remotely or via an in-shop kiosk.

#### Main Features

1. **Wait Time Estimation** — Algorithm calculating wait based on average service time and barbers currently "In Chair."
2. **SMS Paging** — Automated text when the client is "On Deck" (2nd in line).

#### Technical Flow

1. Client enters name and phone number via the Kiosk/App.
2. System calculates `EstimatedStartTime` based on current `QueueStatus`.
3. When a Barber marks a previous client as `FINISHED`, the system moves the next `WAITING` client to `ON_DECK`.
4. On success:
   - SMS sent: "You're up next! Please head to the shop."
5. On failure:
   - If client doesn't check in within 5 mins, Barber marks as `ABANDONED`, and the next client is paged.

---

### Module 3 — Financials & Commission Tracking

Automates the calculation of barber earnings, including service splits and retail product bonuses.

#### Main Features

1. **Split Logic** — Configurable percentage per barber (e.g., Junior 50%, Senior 70%).
2. **Product Commission** — Flat rate or percentage for hair products sold at checkout.
3. **Daily Payout Reports** — Summary of gross vs. net earnings for the end-of-day reconciliation.

#### Technical Flow

1. Barber completes a service and adds a "Matte Clay" product to the ticket.
2. Backend calculates: `(ServicePrice * BarberService%) + (ProductPrice * BarberProduct%)`.
3. Transaction is logged in `CommissionLogs` table linked to the `AppointmentID`.

---

## 3. User Application (Client-Facing)

### 3.1 Page Architecture

**Stack:** React (Vite), React Router, Tailwind CSS, React Query.

#### Route Groups

| Group | Access |
|-------|--------|
| Public | Anyone (Landing, Waitlist View) |
| Auth | Unauthenticated (Login, Register) |
| Protected | Logged-in Clients (Booking, Profile, Loyalty) |

#### Page Map

**Public**
| Route | Page |
|-------|------|
| `/` | Home (Shop Info & Current Wait Time) |
| `/services` | Service Menu & Pricing |
| `/waitlist` | Public Waitlist View (First names only) |

**Auth**
| Route | Page |
|-------|------|
| `/login` | Login |
| `/register` | Register (Phone verification required) |

**Protected**
| Route | Page |
|-------|------|
| `/book` | Booking Wizard (Barber > Service > Time) |
| `/my-appointments` | Upcoming & Past Cuts |
| `/loyalty` | Fade Points Dashboard |
| `/profile` | Account Settings |

---

### 3.2 Feature List by Page

#### `/` — Home
- Hero section with "Book Now" and "Join Waitlist" CTAs.
- Real-time "Current Wait" ticker (e.g., "35 Minute Wait").
- Barber profiles with gallery links.

#### `/book` — Booking Wizard
- Step 1: Select Barber (includes "Next Available" option).
- Step 2: Select Service (with duration and price).
- Step 3: Date/Time picker (only shows valid slots).
- Step 4: Credit Card capture for no-show deposit.

#### `/loyalty` — Fade Points Dashboard
- Visual progress bar to next free haircut (1000 points = $25 credit).
- History of points earned per visit.
- Referral link to earn bonus points.

---

## 4. Admin Dashboard (Barber & Owner)

### 4.1 Page Architecture

**Access:** Barber or Admin role only.

| Route | Page |
|-------|------|
| `/admin` | Master Schedule (Calendar View) |
| `/admin/queue` | Queue Management (Drag & Drop) |
| `/admin/clients` | CRM / Client Database |
| `/admin/finance` | Commission & Sales Reports |
| `/admin/staff` | Barber Management (Admins only) |
| `/admin/settings` | Shop Configuration |

---

### 4.2 Feature List by Page

#### `/admin/queue` — Queue Management
- List of all active walk-ins.
- "Assign to Chair" button to move client to a specific barber.
- "Send SMS" manual override for custom updates.
- Toggle for "Accepting Walk-ins" (Global shop setting).

#### `/admin/finance` — Commission & Sales
- Date range filter for payroll (Weekly/Bi-weekly).
- Breakdown per barber: Total Sales, Tips, Shop Cut, Barber Cut.
- Export to CSV for QuickBooks integration.

#### `/admin/clients` — Client CRM
- Search by name or phone.
- View "Formula Notes" (e.g., "Used #2 guard on sides, tapered back").
- Flag "Problem Clients" (No-show history).

---

## 5. Tech Stack

### Architecture

The system follows a monorepo-ready structure with a decoupled frontend and backend.

```
blade-and-fade-app/
├── backend/    ← NestJS API (Node.js)
├── frontend/   ← React (Client App)
└── shared/     ← TypeScript interfaces and Enums
```

### Technologies

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| Backend | NestJS | 10.x | Modular API framework |
| Language | TypeScript | 5.x | Type safety across stack |
| ORM | TypeORM | 0.3.x | Database mapping |
| Database | PostgreSQL | 15 | Relational data store |
| Frontend | React | 18.x | UI Library |
| Routing | React Router | 6.x | Client-side navigation |
| State | TanStack Query | 5.x | Server state management |
| CSS | Tailwind CSS | 3.x | Utility-first styling |
| Build | Vite | 4.x | Fast development/bundling |

### Third-Party Integrations

| Service | Purpose |
|---------|---------|
| **Stripe** | Payment processing and card-on-file for deposits. |
| **Twilio** | SMS notifications for booking and walk-in queue. |
| **Cloudinary** | Hosting barber portfolio images and client profile photos. |
| **Google Maps API** | Address validation and shop location services. |

### Key Decisions

| Decision | Rationale |
|----------|-----------|
| **PostgreSQL** | Required for complex relational queries involving commissions and schedules. |
| **NestJS** | Provides a structured, scalable architecture for handling multiple business modules. |
| **Tailwind CSS** | Allows for rapid UI development that is inherently mobile-responsive. |

### Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Connection string for PostgreSQL. |
| `STRIPE_SECRET_KEY` | API key for payment processing. |
| `TWILIO_AUTH_TOKEN` | Credentials for SMS gateway. |
| `JWT_SECRET` | Secret key for user authentication tokens. |

---

## 6. Open Questions

| # | Question | Context / Impact | Owner | Status |
|:-:|----------|-----------------|-------|--------|
| 1 | **Square Migration?** | Do we need to import historical client data from Square Appointments? | Client | ⏳ Open |
| 2 | **Tip Handling?** | Are tips processed through the app or handled externally? Affects commission logic. | Client | ⏳ Open |
| 3 | **Kiosk Hardware?** | Will the shop use an iPad or a dedicated touch-screen for the walk-in queue? | PM | ⏳ Open |
| 4 | **Deposit Policy?** | What is the exact $ amount or % for the no-show deposit? | Client | ⏳ Open |