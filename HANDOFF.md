# Betslip Printer Handoff

## Current Goal

This prototype is a premium Stake-inspired betslip printer interaction. The printer is the hero: its embedded LED tells the state story, then one detailed printed ticket issues from the slot.

## Interaction Sequence

The app state is defined in `src/types.ts`:

1. `idle` -> LED shows `READY`
2. `processing` -> LED shows `PROCESSING`
3. `accepted` -> LED shows `ACCEPTED` for a short pause
4. `printing` -> LED shows `PRINTING` and the ticket reveal animation runs
5. `complete` -> LED shows `COMPLETE`, the full printed slip remains visible, and the button changes to `REBET`

`src/App.tsx` owns the timers:

- `processing` lasts 850ms
- `accepted` lasts 720ms
- `printing` lasts 4300ms
- `complete` stays until the user clicks `REBET`

## Important Design Rules

- State drama belongs on the printer LED only.
- Do not add status chips, toast messages, success banners, or overlays on the ticket.
- Keep exactly one printer, one LED display, one printed ticket instance, and one button.
- The ticket should print cleanly from the slot with no fade, duplicate ticket, final-card pop, or hidden copy.
- The ticket content should remain detailed and simple.
- The button is secondary. It should not cover the ticket or compete with the printer.

## Key Files

- `src/components/TicketPrinter.tsx`: printer body, LED, slot/mouth, print reveal animation, button placement.
- `src/components/PrintedTicket.tsx`: printed slip design and all ticket details.
- `src/components/PlaceBetButton.tsx`: button labels and disabled behavior.
- `src/components/BettingPanel.tsx`: subtle wrapper for the button.
- `src/App.tsx`: state transition timing.
- `scripts/inspect-media.mjs`: optional helper for extracting frames/contact sheets from reference media.
- `MEDIA_INSPECTION.md`: notes for using the media inspection helper.

## Cleanup Already Done

- Removed old `BetCard.tsx` because it contained unused prior UI: accepted/open badges, cashout panel, and an old bet card surface.
- Moved `NigeriaFlag` into `PrintedTicket.tsx`.
- Removed old replay/success-panel style behavior.
- Lightened dirty shadows around the ticket and kept contact shadow focused near the printer exit.

## Validation

Run:

```powershell
npm.cmd run build
```

The build passed before this handoff commit.
