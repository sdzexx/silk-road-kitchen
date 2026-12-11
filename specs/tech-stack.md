# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and make the app's data clear. |
| Framework | React Native with **Expo** | One codebase for Android and iPhone. |
| Navigation | Expo Router with file-based routes and tabs | It is part of the Expo project setup and supports the three main tabs. |
| Data | Mock menu items and tables in TypeScript files; dish photos bundled with the app | The MVP has no server. Local mock data makes the menu and table availability usable offline. |
| Saving bookings | `@react-native-async-storage/async-storage` | Save confirmed bookings and their pre-orders on the guest's device so they remain available after the app closes. |
| Styling | React Native `StyleSheet` | Use a warm, high-contrast palette, large readable text, and large buttons for guests who prefer simple controls. |

Use Expo's current project APIs and commands. Start development with `npx expo start`; use Expo's package installation guidance when adding an Expo-compatible native library.

## Data model

Use TypeScript types that follow the classes and relationships in `docs/uml/UML class, sequence diagrams.jpg`. Give every stored record a stable string ID. Store the booking confirmation number separately so it can be shown to the guest.

- **Customer**: `id`, `name`, `phone`.
- **Booking**: `id`, `confirmationNumber`, `customerId`, `tableId`, `date`, `time`, `guests`, `status`, and optional `preOrderId`. Status values are `confirmed` or `cancelled`.
- **Table**: `id`, `number`, `seats`. The table service checks that a table has enough seats and is not already reserved for the selected date and time.
- **MenuItem** (the diagram's Menu class): `id`, `name`, `category`, `priceUzs`, `prepMinutes`, and `photo`. The photo points to a bundled local image asset.
- **PreOrder**: `id`, `bookingId`, `items`, `prepMinutes`, `kitchenStartTime`, and `totalUzs`. `prepMinutes` and `totalUzs` are calculated from its items; the suggested kitchen start time is based on the booking time and preparation duration.
- **OrderItem**: `id`, `menuItemId`, and `quantity`. Its subtotal is the menu item's UZS price multiplied by quantity.

Use the relationships shown in the diagram: one customer can make many bookings; a booking uses one table and can have zero or one pre-order; a pre-order contains one or more order items; each order item refers to one menu item. A table can be reserved by many bookings at different date and time slots. Keep menu and table inventory as bundled mock data. Save confirmed bookings, cancellation status, and any pre-orders in AsyncStorage on the same device.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app, or press `w` to open the app in a web browser.

## What we are not using
- No backend server or shared database in the first version.
- No online payment provider, account system, or push notification service.
- No remote image service; menu photos are bundled with the app.
- No additional state-management, styling, or UI libraries beyond the choices above and the AsyncStorage package for local persistence.
