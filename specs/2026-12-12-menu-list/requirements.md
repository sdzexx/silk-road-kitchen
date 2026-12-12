# Requirements — Menu list

## Purpose
Let guests browse Silk Road Kitchen's dishes and see their categories, prices
in UZS, and preparation times using menu data bundled with the app.

## Scope

### Included
- Define local TypeScript menu data with stable string IDs, names, categories,
  UZS prices, preparation minutes, and structured photo fields.
- Include representative dishes across Starters / Appetizers, Mains, Sides,
  Drinks, and Desserts. Use realistic UZS prices and preparation times; include
  some longer preparation times around 45–60 minutes for future pre-order
  eligibility work.
- Use simple local photo placeholders for this phase. Structure each photo
  field so a local bundled image can replace the placeholder cleanly later.
- Show menu items grouped by category, including each item's name, photo or
  placeholder, UZS price, and preparation time or other relevant metadata.
- Keep menu data and imagery local so the menu works without a network
  connection.
- Use existing React Native components and `StyleSheet`. Do not add libraries.
- Keep the screen readable and free of overflow on Android and iPhone layouts.

### Excluded
- Search and category filter chips.
- Dish detail screens or navigation to dish details (a later roadmap slice).
- Pre-order selection, quantity controls, or booking behavior.
- Remote menu data, image loading, or backend services.
- Final restaurant photography or final dish photography.

## Decisions
- The current roadmap phase is **Phase 3 — Menu list**.
- Use representative Silk Road Kitchen dishes in the five agreed categories:
  Starters / Appetizers, Mains, Sides, Drinks, and Desserts.
- Choose realistic sample UZS prices and preparation times, with several dishes
  taking approximately 45–60 minutes to prepare.
- Represent photos with simple local placeholders and keep the photo field
  ready for bundled assets. Do not block this phase on missing photos.
- Keep the feature focused on the roadmap's grouped menu list. Search, filter
  chips, and dish details are outside this phase.
- Use the project's existing Expo, React Native, TypeScript, and `StyleSheet`
  stack without additional dependencies.

## Context
- Phase 1 provides Home, Menu, and My Bookings tabs; the Menu tab currently
  displays a placeholder screen.
- The roadmap calls for TypeScript mock menu data and category-grouped menu
  items with photos, names, and UZS prices, rendered without a network
  connection.
- The menu wireframe shows a search field and category chips, but those are
  deferred so Phase 3 stays within its agreed roadmap scope. Dish details are
  also a later phase.
- The UML class diagram identifies menu name, category, price, and preparation
  time. `specs/tech-stack.md` adds stable IDs and a bundled local photo field.
- Longer preparation times support the later two-hour pre-order rule; this
  phase only displays the menu metadata and does not implement that rule.
