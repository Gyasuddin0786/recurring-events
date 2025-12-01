"use client";
import Link from "next/link";

export default function CalendarCell({ 
  dateStr, 
  dateNum, 
  events, 
  isCurrentMonth = true, 
  hasEvents = false 
}: { 
  dateStr: string; 
  dateNum: number; 
  events: any[];
  isCurrentMonth?: boolean;
  hasEvents?: boolean;
}) {
  const cellBgClass = hasEvents 
    ? "bg-blue-50 border-blue-200" 
    : "bg-white border-slate-200";
  
  const dateTextClass = isCurrentMonth 
    ? (hasEvents ? "text-blue-900 font-semibold" : "text-slate-800 font-medium")
    : "text-slate-400";

  return (
    <div className={`border p-2 sm:p-3 calendar-cell min-h-[80px] sm:min-h-[120px] hover:bg-slate-50 transition-colors ${cellBgClass}`}>
      <div className="flex justify-between items-start mb-1 sm:mb-2">
        <span className={`text-xs sm:text-sm ${dateTextClass}`}>{dateNum}</span>
        <Link 
          href={`/events/new?date=${dateStr}`} 
          className="text-xs text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 px-1 sm:px-2 py-1 rounded-sm transition-colors"
        >
          +
        </Link>
      </div>
      <div className="space-y-1">
        {events.slice(0, 1).map((ev: any) => (
          <Link 
            key={ev.id} 
            href={`/events/${ev.id}`} 
            className="block text-xs bg-indigo-100 text-indigo-800 rounded-sm px-1 sm:px-2 py-1 hover:bg-indigo-200 transition-colors font-medium truncate"
            title={ev.title}
          >
            {ev.title}
          </Link>
        ))}
        <div className="hidden sm:block">
          {events.slice(1, 2).map((ev: any) => (
            <Link 
              key={ev.id} 
              href={`/events/${ev.id}`} 
              className="block text-xs bg-indigo-100 text-indigo-800 rounded-sm px-2 py-1 hover:bg-indigo-200 transition-colors font-medium"
            >
              {ev.title}
            </Link>
          ))}
        </div>
        {events.length > 1 && (
          <div className="text-xs text-indigo-600 font-medium">
            <span className="sm:hidden">+{events.length - 1}</span>
            <span className="hidden sm:inline">+{events.length - 2} more</span>
          </div>
        )}
      </div>
    </div>
  );
}
