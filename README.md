# UED100 Assessment 3 - Revised NetBank UI Prototype

Student: Prosper Illunga

Public prototype: https://prosperillunga-netizen.github.io/UED100-NetBank-Prototype/

## Run locally

Open `index.html` in a current web browser. No build step, server, account, login, network connection or external library is required.

## Project files

- `index.html` - semantic page structure and prototype content
- `styles.css` - responsive layout, interaction states and reduced-motion styles
- `script.js` - navigation, filtering, validation, dialog, feedback and countdown behaviours
- `assets/` - local SVG illustrations
- `evidence/` - matching before-and-after desktop screenshots used in the report

## Assessment 3 revisions

- Added a Savings quick action linked to the GoalSaver account in response to participant feedback.
- Preserved prominent Transfer and Pay someone actions because participants liked the simple transfer flow.
- Added Sign out inside the mobile navigation.
- Corrected the hamburger state animation and synchronised its accessible label when the menu closes.
- Added keyboard focus containment to the transfer confirmation dialog.
- Associated form errors with their controls and exposed progress values to assistive technologies.
- Replaced personal-looking names with clearly fictional demonstration data.
- Corrected the session wording and expiry behaviour so the description matches the prototype.
- Updated the interface and metadata for Assessment 3.

## Important limitation

This is an educational front-end simulation. It does not implement authentication, server-side validation, encryption, authorisation, payments or bank-grade session management. No real personal, login, account or payment data should be entered.
