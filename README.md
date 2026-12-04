# French Speaking Daily

Next.js landing page for the 90-minute live introduction workshop at INR 399.
Source offer: French workshop essentials.docx.

## Run

Run `pnpm dev` and open http://localhost:3000.
Run `pnpm build` to validate production.

## Before launch

1. Set the confirmed date and IST time in app/workshop.ts.
2. Add the live enrollmentUrl: a hosted payment page or registration form. Without it, enrollment stays closed and no payments are collected.
3. Set contactEmail to enable group enquiries.
4. Review the proposed teaching outline, final group size and school pricing.
5. Provide cancellation/refund terms, contact details and a privacy notice on the registration/payment page. Confirm the final payable price.
6. Configure checkout to collect participant name and email. Test booking and confirmation. This site does not automatically send meeting invitations.
7. Deploy this repository to a Next.js host. Localhost is not a public URL.

## Payment choices

Manual: registration form plus bank-account UPI QR/ID. Match transaction references against your bank or merchant app, then send the class link. Screenshots alone are not verification.

Hosted checkout: create a Razorpay or Cashfree payment page and add its HTTPS URL to enrollmentUrl. No payment secrets are needed in this repository. Provider activation/KYC is required.

Later automation: verified payment webhook, participant database and confirmation email. Do not mark bookings paid solely from a browser success redirect.

## Files

- app/page.tsx: landing page sections
- app/french-playground.tsx: interactive phrase preview
- app/workshop.ts: launch configuration
- app/globals.css: responsive styling

No participant data is stored. The name input only changes the local preview. Browser speech synthesis requires a suitable French voice. Reduced-motion preferences disable the typewriter animation.

No new runtime dependencies. Plain CSS replaces the unused Tailwind loader, avoiding child-process network requirements in restricted environments.
