# Align Link-Vault2 with the Link Vault Figma file

## Goal

Make the Link-Vault2 production app follow the referenced Link Vault design: the desktop/mobile light and dark workspace, modal patterns, and five centered authentication screens. Preserve the existing bookmark, collection, settings, route, and guest-workspace behavior where it does not conflict with the Figma layout.

## Implementation tasks

1. **Restore the Figma authentication composition**
   - Add one shared AuthScreen component based on the existing Link-Vault Figma-oriented screen implementation.
   - Keep the five independent route page modules and Formik state handling.
   - Remove the split-panel AuthLayout and its helper components; use the centered 448px auth composition, card, social row, OTP state, and recovery flow.
   - Keep authentication front-end only. Do not connect APIs or real account/session behavior, and do not add Yup validation.

2. **Align the workspace shell with the design hierarchy**
   - Remove the extra guest-account panel from the sidebar so the brand row leads directly into Smart Views and Collections as in the Figma desktop frame.
   - Keep the existing grid/list, search, sort, theme toggle, bookmark actions, collections, and settings.

3. **Keep responsive and modal design foundations**
   - Retain the workspace CSS, design tokens, bookmark/collection cards, link modal, collection modal, and settings modal where they already match the Link-Vault reference implementation.
   - Tune auth dimensions against the available Figma node measurements: 448px centered content, 382px inner form width, 42px fields, 44px primary actions, and 48×56px OTP inputs.

4. **Documentation and verification**
   - Update the architecture and README to describe the centered auth screens and routes.
   - Verify all routes and run the production build through the linked Vercel deployment.
   - Note that Figma screenshot access is rate-limited in this session, so visual pixel-diff verification cannot be performed here.
