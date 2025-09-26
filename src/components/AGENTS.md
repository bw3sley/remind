# UI components

Keep shared primitives in `ui/` and screen-specific components directly in this folder. Refer to [DESIGN.md](../../DESIGN.md) for visual rules.

- Keep each composed family in one file. Use Tailwind Variants for shared states and Tailwind Merge for class overrides.
- Compose Button.Root with Button.Icon and Button.Text. Use primary, secondary, icon or ghost. Give icon-only actions an accessible label.
- Compose Input.Root with Label, Control and Error. Put Field and optional ToggleVisibility inside Control. The password variant owns visibility. Set invalid from form errors and keep form validation outside the primitive.
- Keep Checkbox controlled and expose its checked state to accessibility services.
