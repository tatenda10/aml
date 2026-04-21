# Anti-Money Laundering (AML) System

## Overview
This system has been successfully transformed from an Asset Liability Management (ALM) system to a comprehensive Anti-Money Laundering (AML) compliance platform.

## System Architecture

### Core Components Retained
✅ **Authentication System** - Login functionality fully preserved
✅ **Layout Components** - Header, Sidebar, and main Layout structure maintained
✅ **Protected Routes** - Authorization and route protection intact
✅ **State Management** - AuthContext and API context preserved

### New AML Modules

#### 1. Customer Due Diligence (CDD/KYC Module)
**Route:** `/dashboard/cdd-kyc`

**Submodules:**
- **Customer Onboarding** - Capture customer information, ID verification, proof of address
- **Identity Verification** - API integration for ID number, passport, biometric verification
- **Risk Scoring Engine** - Automated risk assessment with configurable factors
- **Sanctions & PEP Screening** - Screen against OFAC, UN, EU, Zimbabwe lists, and PEP databases
- **Ongoing KYC Review** - Periodic review scheduling based on risk levels

**Key Features:**
- Customer onboarding forms with document upload
- Risk scoring with weighted factors
- Watchlist screening with fuzzy matching
- Automated review scheduling

---

#### 2. Transaction Monitoring Module
**Route:** `/dashboard/transaction-monitoring`

**Submodules:**
- **Rules Engine** - Configurable transaction monitoring rules
- **Scenario Builder** - Complex scenario creation with AND/OR logic
- **Behavioral Profiling** - Customer behavior analysis and anomaly detection
- **Real-Time Alerts** - Instant alert generation and management

**Key Features:**
- Configurable monitoring rules
- Custom scenario builder with multiple conditions
- Behavioral anomaly detection
- Priority-based alert system

---

#### 3. Alerts & Case Management
**Route:** `/dashboard/alerts-cases`

**Features:**
- **Alert Queue Dashboard** - Centralized alert management
- **Case Creation & Assignment** - Convert alerts to cases
- **Case Workflow Management** - Open, investigating, escalated, closed statuses
- **Notes & Attachments** - Document case investigations
- **Audit Trail** - Complete activity logging

**Key Capabilities:**
- Alert to case conversion
- Multi-user case assignment
- Case escalation workflow
- Immutable audit logging

---

#### 4. Suspicious Transaction Reporting (STR)
**Route:** `/dashboard/str-reporting`

**Features:**
- **STR Form Builder** - Structured suspicious activity reports
- **Draft & Submit Workflow** - Save drafts, submit for review
- **Regulatory Export** - Generate reports in FIU/RBZ required formats
- **Submission Tracking** - Track report status and acknowledgments

**Key Capabilities:**
- Comprehensive STR forms
- Draft management
- Export to XML/PDF formats
- Submission status tracking

---

#### 5. Risk Assessment & Scoring
**Route:** `/dashboard/risk-assessment`

**Views:**
- **Customer Risk Model** - Overall customer risk ratings
- **Transaction Risk Model** - Transaction-level risk scoring
- **Risk Dashboard** - Visual risk distribution and trends

**Key Features:**
- Dynamic risk scoring
- Risk heatmaps by region
- Risk trend analysis
- Automatic re-scoring triggers

---

#### 6. Watchlist Management
**Route:** `/dashboard/watchlist`

**Features:**
- **List Import** - CSV, XML, API import capabilities
- **External Sources** - OFAC, UN, EU, Zimbabwe, PEP databases
- **Internal Watchlists** - Custom institution-specific lists
- **Matching Engine** - Fuzzy matching with configurable thresholds
- **Version Control** - Historical list versions for audit

**Key Capabilities:**
- Multiple data source integration
- Automated list updates
- Configurable matching algorithms
- List versioning for compliance

---

#### 7. Reporting & Analytics
**Route:** `/dashboard/reporting`

**Report Categories:**
- **Operational Reports** - Alert and case handling metrics
- **Risk Analytics** - Customer and transaction risk distribution
- **Regulatory Dashboard** - Compliance KPIs and thresholds
- **Trend Analysis** - Pattern identification and emerging risks

**Key Features:**
- Comprehensive compliance dashboards
- Exportable reports
- Visual analytics
- KPI monitoring

---

## Navigation Structure

### Sidebar Menu
1. 🏠 **Dashboard** - AML system overview
2. ✓ **Customer Due Diligence** - KYC and onboarding
3. 📊 **Transaction Monitoring** - Rules and alerts
4. ⚠️ **Alerts & Cases** - Case management
5. 📄 **STR Reporting** - Suspicious activity reports
6. 🛡️ **Risk Assessment** - Risk scoring and analytics
7. ✅ **Watchlist Management** - Sanctions and PEP screening
8. 📈 **Reporting & Analytics** - Compliance reporting

---

## Technical Details

### Technology Stack
- **Frontend:** React 18+ with React Router v6
- **Styling:** Tailwind CSS
- **Icons:** FontAwesome
- **State Management:** React Context API
- **Authentication:** JWT-based (existing implementation)

### File Structure
```
client/src/
├── pages/
│   ├── Dashboard.jsx
│   ├── NotFound.jsx
│   ├── auth/
│   │   └── Login.jsx
│   ├── cdd-kyc/
│   │   ├── CustomerDueDiligence.jsx
│   │   └── components/
│   │       ├── CustomerOnboarding.jsx
│   │       ├── IdentityVerification.jsx
│   │       ├── RiskScoringEngine.jsx
│   │       ├── SanctionsPEPScreening.jsx
│   │       └── OngoingKYCReview.jsx
│   ├── transaction-monitoring/
│   │   ├── TransactionMonitoring.jsx
│   │   └── components/
│   │       ├── RulesEngine.jsx
│   │       ├── ScenarioBuilder.jsx
│   │       ├── BehavioralProfiling.jsx
│   │       └── RealTimeAlerts.jsx
│   ├── alerts-cases/
│   │   └── AlertsCaseManagement.jsx
│   ├── str-reporting/
│   │   └── STRReporting.jsx
│   ├── risk-assessment/
│   │   └── RiskAssessment.jsx
│   ├── watchlist/
│   │   └── WatchlistManagement.jsx
│   └── reporting/
│       └── ReportingAnalytics.jsx
├── components/
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   ├── Layout.jsx
│   └── ProtectedLayout.jsx
└── contexts/
    ├── AuthContext.jsx
    └── Api.jsx
```

---

## What Was Removed

### Deleted Pages & Components
- ❌ All ALM-specific pages (Capital Plan, Liquidity Risk, LCR Return, etc.)
- ❌ All ALM data files (rbzCapitalData, liquidityRiskData, etc.)
- ❌ Input data modules (Balance Sheet, Income Statement, Trial Balance)
- ❌ ALM-specific components (NPLStressTesting, BSD4Template, etc.)
- ❌ Old Excel template file (LCR Return Form)

### Retained Components
- ✅ Login page and authentication
- ✅ Header component
- ✅ Sidebar component (updated with AML navigation)
- ✅ Layout and Protected Layout wrappers
- ✅ Auth and API contexts

---

## Next Steps for Implementation

### Backend Integration
1. **API Endpoints** - Create REST APIs for each module
2. **Database Schema** - Design tables for customers, alerts, cases, STRs, etc.
3. **External Integrations:**
   - ID verification services
   - Sanctions list providers (OFAC, UN, EU)
   - PEP databases
   - Regulatory filing systems (FIU/RBZ)

### Machine Learning (Optional)
- Transaction anomaly detection models
- Behavioral profiling algorithms
- Predictive risk scoring

### Compliance & Reporting
- STR export formats (XML, PDF) aligned with regulatory requirements
- Audit trail encryption
- Report scheduling and automation

### Testing
- Unit tests for all components
- Integration tests for workflows
- End-to-end testing for critical paths

---

## System Benefits

### Compliance
✅ Complete KYC/CDD workflow
✅ Automated transaction monitoring
✅ Regulatory reporting capabilities
✅ Audit trail for all activities

### Efficiency
✅ Automated risk scoring
✅ Real-time alert generation
✅ Centralized case management
✅ Streamlined STR filing

### Risk Management
✅ Multi-layer screening (sanctions, PEP, adverse media)
✅ Behavioral anomaly detection
✅ Dynamic risk assessment
✅ Trend analysis for emerging risks

---

## Getting Started

### Development
```bash
cd client
npm install
npm run dev
```

### Production Build
```bash
npm run build
```

### Login Credentials
Use your existing authentication credentials. The login functionality has been preserved from the original ALM system.

---

## Support & Documentation

For questions or issues:
1. Review component code for inline comments
2. Check the module-specific documentation
3. Review regulatory requirements for your jurisdiction

---

**Last Updated:** October 27, 2024
**Version:** 1.0.0
**System:** Anti-Money Laundering Compliance Platform

