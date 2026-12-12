# Requirements — Dish details

## Purpose
Let guests open a dish from the Menu tab and see its key details before
returning to the menu.

## Scope

### Included
- Open a dish details screen when a guest taps a menu item.
- Show the selected dish's photo or local placeholder, name, price in UZS,
  and preparation time.
- Read the dish from the existing local menu data using its stable string ID.
- Provide a back action that returns to the Menu tab and preserves the selected
  tab.
- Use Expo Router and existing React Native components and `StyleSheet`.
- Keep the layout readable and free of overflow on Android, iPhone, and web.
- Handle an unknown dish ID with a clear not-found message and a way back.

### Excluded
- Quantity controls, pickup or delivery options, and adding a dish to a
  pre-order. These belong to later pre-order phases.
- Search, category filters, booking behavior, or changes to the menu data.
- Remote menu data, remote images, or new libraries.

## Decisions
- The current roadmap phase is **Phase 4 — Dish details**.
- Tapping a menu item opens details. Back returns to Menu.
- Details contain only the photo, name, UZS price, and preparation time.
- Use a simple Expo Router route that receives the selected menu item ID.
- Use the existing local menu data and existing Expo, React Native,
  TypeScript, and `StyleSheet` stack without adding dependencies.

## Context
- Phase 3 provides a category-grouped Menu tab and local `MenuItem` records
  with stable IDs and local photo data.
- The roadmap calls for the selected dish's photo, name, price, and preparation
  time, and for returning to the menu without losing the selected tab.
- The UML dish details sketch also depicts quantity and an add-to-pre-order
  action. Those controls remain out of this phase, consistent with the roadmap's
  later pre-order phases.
