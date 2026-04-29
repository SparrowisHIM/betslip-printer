# Betslip Printer Prototype

A premium, Stake-inspired betslip printer interaction built with React, TypeScript, Tailwind CSS, and Framer Motion.

This is a visual/interaction prototype. The focus is the physical relationship between a printer mouth and a partially fed betslip: the ticket starts already seated in the slot, then continues printing downward as the printer LED tells the state story.

## What You Are Seeing

The prototype presents a single betting flow:

1. `MULTI BET` - the slip is loaded and partially visible at rest.
2. `PROCESSING` - the printer display uses a restrained text shimmer.
3. `ACCEPTED` - the display gives a short confirmation pulse.
4. `PRINTING` - a mechanical panel scan plays while the slip feeds out.
5. `COMPLETE` - the machine gives a soft final pulse and settles.

The ticket itself stays calm and realistic. It does not show success banners, status badges, popups, or extra state messaging. All state drama belongs on the embedded printer LED.

## Design Goals

- Preserve the feeling of one physical system: printer mouth, loaded slip, and printed ticket.
- Use one ticket element only, with no duplicate final card or opacity-based reveal.
- Make the mouth feel like a recessed channel that holds and feeds the slip.
- Keep the printed betslip dark, premium, readable, and physical.
- Keep the LED embedded and machine-like rather than flashy or web-loader-like.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React for supporting UI icons

## Run Locally

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Build for production:

```powershell
npm run build
```

Preview the production build:

```powershell
npm run preview
```

## Project Structure

- `src/App.tsx` - state timing for the printer sequence.
- `src/components/TicketPrinter.tsx` - printer body, LED behavior, mouth/slot, ticket reveal animation, and button placement.
- `src/components/PrintedTicket.tsx` - printed betslip content, material treatment, summary rows, icons, and physical edge.
- `src/styles.css` - global styles and the ticket serration mask.
- `src/data/mockBet.ts` - mock betting data used by the printed slip.
- `scripts/inspect-media.mjs` - optional reference-media frame extraction helper.
- `MEDIA_INSPECTION.md` - notes for inspecting screenshots/videos used as visual references.
- `HANDOFF.md` - implementation notes and constraints for future work.

## Reference Media

Some folders in this repo may contain extracted frames or inspection artifacts used during visual matching. They are not required to run the app; they exist to document and support the design iteration process.

## Notes

This project is an unofficial visual prototype made for interaction/design exploration. It is not affiliated with, endorsed by, or connected to Stake.

No license has been added yet. If you plan to reuse this work, add an explicit license first.
