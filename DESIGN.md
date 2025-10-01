# Remind design system

Use [the original frames](https://www.figma.com/design/8WMM9fNKfs9QYsaiGULmd3/Lembrete-de-Rem%C3%A9dio--Community-?node-id=3-377) for proportions at 390 × 844. The operating system supplies the status bar and home indicator.

## Color and type

Use [the Tailwind theme](tailwind.config.js) for values. The global CSS file loads NativeWind layers.

- Pair brand with pressed for primary actions. Pair accent with highlight for add actions and use accent for focused fields.
- Use ink for headings, body for descriptions and muted for placeholders. Use surface on forms, sky behind headers, panel on cards and tag on metadata.
- Use Nunito Sans heavy at 20 for titles and 16 for subheadings and buttons. Use label at 14 for field labels and regular at 16 for inputs, 14 for body copy and 12 for tags.

## Screen layout

Keep 32-point side insets and account for safe areas. Use flexible space before bottom actions. Let content scroll when the keyboard or larger text reduces the viewport. Wrap medication metadata when needed.

Use rounded top sheets, 12-point card corners, 8-point fields and pill buttons. Keep Lucide strokes at 1.5. Use the original SVGs for the wordmark and home illustrations.

Use native stack transitions and fade between screens with reduced motion. Keep virtualized cards still when cells mount during scrolling.
