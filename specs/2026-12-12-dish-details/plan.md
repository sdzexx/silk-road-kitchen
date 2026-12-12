# Plan — Dish details

## 1. Add details navigation
- Make each menu item row respond to a tap.
- Push a simple Expo Router dish route and pass the selected item's stable ID.
- Keep the Menu tab route underneath the details route so back returns to the
  same menu screen and tab.

## 2. Build the dish details screen
- Look up the item in the existing local menu data by route ID.
- Reuse the existing local photo or placeholder rendering pattern.
- Show the photo, dish name, formatted UZS price, and preparation time.
- Show a clear not-found state with a back action for an unknown ID.
- Use existing React Native components and `StyleSheet`; do not add libraries.

## 3. Review the Phase 4 result
- Follow the checks in `validation.md` on Android, iPhone, and web.
- Confirm the selected menu item and displayed data match, and that back returns
  to Menu.
- Keep quantity, ordering, and unrelated menu behavior outside this phase.

## Route outline
- Add a route such as `src/app/dish/[id].tsx` and register it with the root
  Expo Router stack if required by the app's routing setup.
- Navigate to the route from the Menu tab with the item's ID, then resolve the
  item from the existing `menuItems` list.
