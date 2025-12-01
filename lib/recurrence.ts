import { eachDayOfInterval, addMonths, startOfMonth, endOfMonth, isSameDay, format, addDays } from "date-fns";

type EventModel = {
  id: number;
  title: string;
  description?: string | null;
  startDate: string | Date;
  endDate: string | Date;
  isRecurring: boolean;
  frequency?: string | null;
  daysOfWeek?: string | null; 
};

export function expandEventsForMonth(events: EventModel[], monthDate: Date) {
  const start = startOfMonth(monthDate);
  const end = endOfMonth(monthDate);
  const days = eachDayOfInterval({ start, end });

  const map: Record<string, EventModel[]> = {};

  const formatKey = (d: Date) => format(d, "yyyy-MM-dd");

  for (const day of days) {
    map[formatKey(day)] = [];
  }

  for (const ev of events) {
    const evStart = new Date(ev.startDate);
    const evEnd = new Date(ev.endDate);

    if (!ev.isRecurring) {
      const from = evStart;
      const to = evEnd;
      let cur = new Date(from);
      while (cur <= to) {
        const key = formatKey(cur);
        if (map[key]) map[key].push(ev);
        cur = addDays(cur, 1);
      }
    } else {
      const freq = ev.frequency;
      if (freq === "daily") {
        for (const day of days) {
          if (day >= evStart && day <= evEnd) {
            const key = formatKey(day);
            if (map[key]) map[key].push(ev);
          }
        }
      } else if (freq === "weekly") {
        const daysSelected = ev.daysOfWeek ? JSON.parse(ev.daysOfWeek) as string[] : [];
        const dayName = (d: Date) => format(d, "EEE"); 
        for (const day of days) {
          if (day >= evStart && day <= evEnd) {
            if (daysSelected.includes(dayName(day))) {
              const key = formatKey(day);
              if (map[key]) map[key].push(ev);
            }
          }
        }
      } else if (freq === "monthly") {
        const dateOfMonth = evStart.getUTCDate();
        for (const day of days) {
          if (day >= evStart && day <= evEnd) {
            if (day.getUTCDate() === dateOfMonth) {
              const key = formatKey(day);
              if (map[key]) map[key].push(ev);
            }
          }
        }
      }
    }
  }

  return map;
}
