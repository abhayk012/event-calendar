# @abhay-dev/event-calendar

A premium, highly customizable, and responsive event calendar for scheduling applications.

## Features

- **Month-View Navigation**: Effortlessly navigate through months and years.
- **Perfect Multi-day Continuity**: Multi-day events are rendered as seamless, unbroken bars across the grid.
- **Minimalist "Boxed" Design**: Elegant event cards with vibrant index squares and sleek dark mode support.
- **Responsive "Dot View"**: Automatically switches to a compact "Red Dot" view on mobile to keep the grid clean.
- **Built-in Theme Toggle**: Optional integrated toggle for switching between Light and Dark modes.
- **Multi-day Event Visualization**: Events spanning multiple days are assigned to lanes automatically to avoid overlap.
- **Status-Based Coloring**: Automatically color events based on their status (pending, success, rejected, etc.).
- **Dynamic Icons**: Automatic `type`-based icons (meeting, party, concert, food).
- **Avatar Support**: Display user avatars directly on event cards for meetings and bookings.

## Installation

```bash
npm install @abhay-dev/event-calendar
```

## Usage

```tsx
import { EventCalendar } from "@abhay-dev/event-calendar";

const events = [
  {
    id: "1",
    title: "Executive Sync",
    startDate: "2026-01-28",
    endDate: "2026-01-30",
    type: "meeting",
    status: "success",
  },
];

function App() {
  return <EventCalendar events={events} mode="dark" showThemeToggle={true} />;
}
```

## Props

| Prop              | Type                | Default     | Description                                                               |
| :---------------- | :------------------ | :---------- | :------------------------------------------------------------------------ |
| `events`          | `EventData[]`       | `[]`        | Array of event objects.                                                   |
| `mode`            | `'light' \| 'dark'` | `'light'`   | Theme mode for the calendar.                                              |
| `showThemeToggle` | `boolean`           | `false`     | Shows a built-in toggle for switching themes in the header.               |
| `theme`           | `string`            | `'#3B82F6'` | The primary color (Hex or Tailwind class like `red-600`).                 |
| `type`            | `string`            | `""`        | Global override for event types (meeting, party, booking, concert, food). |
| `statusColors`    | `object`            | `DEFAULT`   | Custom color mapping for different statuses.                              |
| `className`       | `string`            | `""`        | Additional CSS classes.                                                   |

## EventData Interface

```ts
interface EventData {
  id: string;
  title: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  type?: string; // 'meeting', 'booking', 'party', 'concert', 'food'
  status?: string; // 'pending', 'rejected', 'success', etc.
  avatar?: string; // URL for meeting/booking avatars.
  startTime?: string;
  endTime?: string;
}
```

## Responsive Behavior

- **Desktop (>= 768px)**: Shows full event bars with labels, icons, and multi-day continuity.
- **Mobile (< 768px)**: Hides bars and shows a small red dot on days with events. Clicking the date cell can still trigger `onCellClick`.

## License

MIT
