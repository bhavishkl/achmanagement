# Active Context: Hospital Management System

## Current State

**Application Status**: ✅ Fully Functional Hospital OPD/IPD Registration & Billing System

A complete hospital management system with separate OPD and IPD patient registration, itemized billing with advance payment tracking, and comprehensive patient records management.

## Recently Completed

- [x] Database schema with 7 tables (patients, OPD/IPD registrations, bills, bill items, advance payments, patient attenders)
- [x] OPD patient registration with attender information
- [x] IPD patient registration with ward and admission details
- [x] Patient list and detailed profile pages
- [x] Itemized billing system with rate and quantity
- [x] Advance payment tracking with auto-adjustment to balance
- [x] Draft and final bill types
- [x] Payment history tracking
- [x] Comprehensive navigation and layout
- [x] Tailwind CSS styling throughout

## Current Structure

| File/Directory | Purpose | Status |
|----------------|---------|--------|
| `src/db/schema.ts` | Database schema (7 tables) | ✅ Complete |
| `src/db/index.ts` | Database client | ✅ Complete |
| `src/app/page.tsx` | Dashboard home page | ✅ Complete |
| `src/app/layout.tsx` | Root layout with navigation | ✅ Complete |
| `src/app/opd/register/page.tsx` | OPD registration form | ✅ Complete |
| `src/app/ipd/register/page.tsx` | IPD registration form | ✅ Complete |
| `src/app/patients/page.tsx` | Patient list | ✅ Complete |
| `src/app/patients/[id]/page.tsx` | Patient profile | ✅ Complete |
| `src/app/billing/page.tsx` | Billing dashboard | ✅ Complete |
| `src/app/billing/create/page.tsx` | Create bill form | ✅ Complete |
| `src/app/billing/[id]/page.tsx` | Bill details & payments | ✅ Complete |
| `src/app/api/billing/create/route.ts` | Bill creation API | ✅ Complete |

## Database Schema

### Tables
1. **patients** - Patient information (registration no, name, sex, age, contact, address)
2. **opdRegistrations** - OPD registration records (hospital, doctor, date)
3. **ipdRegistrations** - IPD registration records (hospital, doctor, ward, admission date)
4. **patientAttenders** - Attender information (name, relationship, contact)
5. **bills** - Bill records (type, amounts, balance)
6. **billItems** - Itemized bill entries (name, rate, quantity, amount)
7. **advancePayments** - Payment history (amount, method, date, notes)

## Key Features

### Patient Registration
- **OPD Registration**: Outpatient registration with doctor and hospital details
- **IPD Registration**: Inpatient registration with ward and admission date/time
- **Attender Information**: Optional attender details with relationship
- **Auto-generated Registration Numbers**: OPD{timestamp} or IPD{timestamp}

### Billing System
- **Itemized Billing**: Add multiple items with rate, quantity, and description
- **Draft Bills**: Save bills as drafts before finalizing
- **Final Bills**: Finalize bills to make them official
- **Advance Payments**: Record advance payments with payment method
- **Auto-adjustment**: Balance automatically calculated from total - advance paid
- **Payment History**: Track all advance payments with dates and methods

### Patient Management
- **Patient List**: View all registered patients with search capability
- **Patient Profile**: Complete patient details with all registrations, attenders, and bills
- **Registration History**: View all OPD and IPD registrations for a patient

### Billing Dashboard
- **Summary Cards**: Total bills, draft bills, final bills, total outstanding
- **Bill List**: All bills with patient info, amounts, and status
- **Bill Details**: Complete bill view with items, payments, and actions

## Current Focus

The hospital management system is fully functional with all core features implemented:
- ✅ Patient registration (OPD/IPD)
- ✅ Itemized billing
- ✅ Advance payment tracking
- ✅ Draft/Final bill workflow
- ✅ Patient profiles
- ✅ Attender information

## Navigation Structure

```
Home (/)
├── OPD Registration (/opd/register)
├── IPD Registration (/ipd/register)
├── Patients (/patients)
│   └── Patient Profile (/patients/[id])
│       └── Create Bill (/billing/create?patientId=[id])
└── Billing (/billing)
    └── Bill Details (/billing/[id])
```

## Session History

| Date | Changes |
|------|---------|
| Initial | Template created with base setup |
| 2026-02-13 | Complete hospital OPD/IPD registration and billing system with database |
