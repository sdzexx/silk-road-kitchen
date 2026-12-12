# Plan — Menu list

## 1. Prepare local menu data
- Define a readable TypeScript `MenuItem` type with stable string IDs,
  category, UZS price, preparation minutes, and a structured photo field.
- Add representative Silk Road Kitchen dishes across Starters / Appetizers,
  Mains, Sides, Drinks, and Desserts, with realistic prices and preparation
  times. Include some dishes with approximately 45–60 minutes of preparation.
- Use simple local photo placeholders that can later be replaced with bundled
  image assets. Keep all menu data and placeholders local to the app.

## 2. Build the grouped menu screen
- Replace the Menu tab placeholder with a list sourced from the local TypeScript
  data.
- Group dishes by category and show each dish's name, local photo placeholder,
  UZS price, and preparation time or other agreed metadata.
- Follow the menu wireframe's readable item rows and the app's existing
  React Native `StyleSheet` approach. Do not add search, category filters, or
  dish detail navigation in this phase.

## 3. Review the Phase 3 result
- Follow the checks in `validation.md` on Android and iPhone layouts.
- Confirm menu content renders from local data without network access and the
  screen remains within the roadmap scope.
- Keep implementation straightforward and use only libraries already listed
  in `specs/tech-stack.md`.
