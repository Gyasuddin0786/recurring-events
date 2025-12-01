"use client";
import React, { useEffect, useState } from "react";
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, format, addMonths, subMonths } from "date-fns";
import CalendarCell from "./CalendarCell";

type EventModel = any;

export default function Calendar({ events }: { events: EventModel[] }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [grid, setGrid] = useState<any[]>([]);

  useEffect(() => {
    buildGrid();
  }, [currentMonth, events]);

  const buildGrid = () => {
    const startMonth = startOfMonth(currentMonth);
    const endMonth = endOfMonth(currentMonth);
    const startDate = startOfWeek(startMonth, { weekStartsOn: 1 }); // Monday start
    const endDate = endOfWeek(endMonth, { weekStartsOn: 1 });
    const rows: any[] = [];
    let day = startDate;
    while (day <= endDate) {
      const week: any[] = [];
      for (let i = 0; i < 7; i++) {
        const key = format(day, "yyyy-MM-dd");
        const dayNum = Number(format(day, "d"));
        const dayEvents = events.filter((ev) => {
          const evStart = new Date(ev.startDate);
          const evEnd = new Date(ev.endDate);
          const currentDay = new Date(day);
          
          // Set time to start of day for accurate comparison
          evStart.setHours(0, 0, 0, 0);
          evEnd.setHours(23, 59, 59, 999);
          currentDay.setHours(0, 0, 0, 0);
          
          if (!ev.isRecurring) {
            return currentDay >= evStart && currentDay <= evEnd;
          } else {
            if (ev.frequency === "daily") {
              return currentDay >= evStart && currentDay <= evEnd;
            } else if (ev.frequency === "weekly") {
              const days = ev.daysOfWeek ? JSON.parse(ev.daysOfWeek) : [];
              const dayName = format(currentDay, "EEE");
              return currentDay >= evStart && currentDay <= evEnd && days.includes(dayName);
            } else if (ev.frequency === "monthly") {
              return currentDay >= evStart && currentDay <= evEnd && evStart.getDate() === currentDay.getDate();
            }
          }
          return false;
        });

        const isCurrentMonth = day >= startMonth && day <= endMonth;
        const hasEvents = dayEvents.length > 0;
        week.push({ key, dateNum: dayNum, events: dayEvents, isCurrentMonth, hasEvents });
        day = addDays(day, 1);
      }
      rows.push(week);
    }
    setGrid(rows);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-md border border-slate-200 gap-4">
        <div className="flex gap-2 items-center">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="px-3 py-2 bg-slate-700 text-white rounded-md hover:bg-slate-800 transition-colors text-sm">← Prev</button>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="px-3 py-2 bg-slate-700 text-white rounded-md hover:bg-slate-800 transition-colors text-sm">Next →</button>
        </div>
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 text-center">{format(currentMonth, "MMMM yyyy")}</h2>
        <div className="hidden sm:block" />
      </div>

      <div className="bg-white rounded-md border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-7 gap-0 bg-slate-50">
          {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d, i) => (
            <div key={d} className="p-2 sm:p-3 text-center font-medium text-slate-700 border-r border-slate-200 last:border-r-0 text-xs sm:text-sm">
              <span className="hidden sm:inline">{["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"][i]}</span>
              <span className="sm:hidden">{d}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-rows-[repeat(6,minmax(0,1fr))] gap-0">
          {grid.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 gap-0">
              {week.map((cell: any) => (
                <CalendarCell 
                  key={cell.key} 
                  dateStr={cell.key} 
                  dateNum={cell.dateNum} 
                  events={cell.events}
                  isCurrentMonth={cell.isCurrentMonth}
                  hasEvents={cell.hasEvents}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
