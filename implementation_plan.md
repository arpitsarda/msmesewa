# MSME Web Platform Implementation Plan

This document outlines the approach for building the comprehensive website tailored for Indian MSMEs. The platform will serve as a one-stop portal offering access to Government Schemes, Business Tools, and Guidebooks. 

## User Review Required

> [!IMPORTANT]
> **Tech Stack Selection:** I propose using **Next.js with React** to build this application. This is because Next.js offers excellent out-of-the-box support for SEO (Search Engine Optimization) and fast page loads, which are crucial for a content-heavy portal like this. We will use **Vanilla CSS** for styling (no Tailwind CSS, as per your preference) to implement a highly customized, premium design system featuring glassmorphism, rich gradients, and micro-animations.
>
> Please confirm if this tech stack is acceptable, or if you prefer a different setup (e.g., standard Vite + React, or pure HTML/JS).

## Open Questions

> [!WARNING]
> 1. **E-Visiting Card Maker Assets:** You mentioned users can select from "100 images". I will generate a few stunning placeholder backgrounds using AI to demonstrate the functionality. Is this acceptable for the initial version?
> 2. **Invoice Maker & Projected Financial Maker:** Do you have specific fields/formats in mind for the Invoice and Projected Financial makers, or should I implement industry-standard templates for these tools?
> 3. **Video Links in Guidebook:** Should I use placeholder video links (like YouTube placeholders) for the Guidebook sections (Udyam, GST, etc.) for now?

## Proposed Changes

We will build the application in `d:\Msmewebsite`.

### Core Setup & Architecture
- Initialize a new Next.js project.
- Setup a custom Design System using Vanilla CSS (CSS Variables) supporting Dark Mode, vibrant accents, and smooth glassmorphism effects.
- Implement responsive layout with a persistent navigation bar (Govt Schemes, Tools, Guidebooks, Finance, Tax & Certificate, Compliance, Growth).

### Government Schemes Section
- **Directory/List Page:** A dynamic grid supporting both List and Tile views.
- **Filters:** Sidebar or top bar for filtering schemes by Industry Type, State, and Trade Type.
- **Detail Pages:** Dynamic routing for each scheme detailing eligibility and benefits.
- **Eligibility Tool:** An interactive questionnaire on the detail page to determine eligibility.
- **Downloadables:** A mock download button for the official gazette/notification.

### Business Tools Section
- **EMI Calculator:** Interactive sliders/inputs for Loan Amount, ROI, and Tenure with a live-updating interactive chart or results panel.
- **OD Interest Calculator:** Inputs for Loan Amount, ROI, and Utilisation % with live-updating results.
- **E-Visiting Card Maker:** An interactive form that updates a visually appealing digital card in real-time, featuring custom backgrounds, social links, and a generated QR code.
- **Invoice Maker & Projected Financial Maker:** Form-based tools that generate a formatted, printable summary.
- **GST Calculator:** Quick calculation tool for adding/removing GST from base amounts.

### Guidebook Section
- A dedicated section featuring visually engaging cards for each guidebook topic (Udyam, GST, Bank selection, Export/Import, FSSAI).
- Integration of embedded video players or modal video popups for the educational content.

## Verification Plan

### Automated/Manual Testing
- **SEO & Accessibility:** Verify that all pages have appropriate title tags, meta descriptions, and semantic HTML (H1, etc.).
- **Responsiveness:** Test the UI across desktop, tablet, and mobile views to ensure the glassmorphism and animations perform smoothly without layout breaks.
- **Tool Logic:** Manually input test values into the EMI, OD, and GST calculators to verify mathematical accuracy.
- **Interactions:** Test the tile/list view toggle, scheme filters, and real-time updates in the E-Visiting card maker.
