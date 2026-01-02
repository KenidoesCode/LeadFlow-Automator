# Automation Flow – Global Lead Response & Follow-up System

This document explains the end-to-end automation flow implemented in the
**Global Lead Response & Follow-up Automation** project.

The goal of this system is to ensure that no lead is missed, every enquiry
receives a timely response, and follow-ups happen automatically without
manual intervention.

---

## High-Level Architecture

The system follows a simple event-driven architecture:

**Form Submission → Data Storage → Automated Actions → State Updates**

Each step is intentionally kept lightweight and reliable.

---

## Step-by-Step Flow

### 1. Lead Capture

- A user submits a Google Form containing:
  - Name
  - Email address
  - Requirement / message
- Google Forms automatically records the response in a connected
  Google Sheet.
- The Google Sheet acts as a lightweight CRM and single source of truth.

---

### 2. Trigger: Form Submission

- A Google Apps Script trigger listens for the
  **On form submit** event.
- When a new response is submitted, the trigger invokes the
  `sendAutoReply` function.
- An event object containing the submitted form data is passed
  to the function.

---

### 3. Instant Acknowledgement (Auto Reply)

- The `sendAutoReply` function:
  - Validates that the trigger event exists
  - Extracts the email address and name from the form response
  - Sends an immediate acknowledgement email to the lead
- This ensures the lead is informed that their enquiry has been received
  without any manual effort.

---

### 4. Lead State Initialization

- Each new lead is marked with:
  - `Status = New`
  - `Processed = No`
- These fields are used to control follow-up logic and prevent
  duplicate communication.

---

### 5. Trigger: Time-Based Scheduler

- A time-driven trigger runs the `followUpLeads` function
  at a fixed interval (hourly).
- This trigger does not depend on form submission and operates
  independently in the background.

---

### 6. Follow-Up Evaluation

For each row in the Google Sheet, the system checks:

- Is an email address present?
- Is the lead still marked as `New`?
- Has the lead already been processed?
- Is a valid submission timestamp available?
- Has the defined follow-up interval (24 hours) passed?

Only leads that satisfy **all conditions** are eligible for follow-up.

---

### 7. Automated Follow-Up

- If a lead qualifies:
  - A follow-up email is sent automatically
  - `Status` is updated to `Followed-Up`
  - `Last_Follow_Up` timestamp is recorded
  - `Processed` is set to `Yes`

This ensures that each lead receives exactly one follow-up email.

---

### 8. Idempotency and Safety

- The `Processed` flag ensures the system is safe to re-run.
- Even if the follow-up function executes multiple times,
  no duplicate emails are sent.
- All actions are conditional and defensive by design.

---

### 9. Manual Lead Classification (Learning Phase)

- For learning and validation purposes, lead classification is performed manually.
- The requirement text is reviewed and categorized into:
  - Pricing
  - Service
  - Urgent
  - General
- This step simulates how AI-assisted decision-making fits into
  real automation pipelines before full automation is introduced.

---

## Design Principles

- **Simplicity over complexity**
- **Reliability over speed**
- **Explicit state tracking**
- **Safe failure over silent errors**
- **Manual-first, automate-later approach**

These principles mirror real-world production automation systems.

---

## Summary

This automation flow demonstrates how a complete, reliable system can be
built using minimal tools and clear logic.

The project emphasizes understanding **how automation works internally**,
rather than relying on black-box tools, making it suitable as both a learning
artifact and a foundation for future production systems.
