// app/events/page.tsx
"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { format } from "date-fns/format";

type Event = {
  id: number;
  title: string;
  description: string | null;
  startDate: string;
  endDate: string;
  isRecurring: boolean;
  frequency: string | null;
  daysOfWeek: string | null;
};

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch('/api/events');
        if (res.ok) {
          const data = await res.json();
          setEvents(data);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchEvents();
  }, []);
  
  useEffect(() => {
    let filtered = events;
    
    if (searchTerm) {
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (event.description && event.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (dateFilter) {
      const filterDate = new Date(dateFilter);
      filtered = filtered.filter(event => {
        const startDate = new Date(event.startDate);
        const endDate = new Date(event.endDate);
        return filterDate >= startDate && filterDate <= endDate;
      });
    }
    
    setFilteredEvents(filtered);
  }, [events, searchTerm, dateFilter]);
  
  const generateICS = (events: Event[]) => {
    const icsHeader = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Recurring Events Calendar//EN',
      'CALSCALE:GREGORIAN'
    ].join('\r\n');
    
    const icsFooter = 'END:VCALENDAR';
    
    const icsEvents = events.map(event => {
      const startDate = new Date(event.startDate).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      const endDate = new Date(event.endDate).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      
      return [
        'BEGIN:VEVENT',
        `UID:${event.id}@recurring-events.com`,
        `DTSTAMP:${now}`,
        `DTSTART:${startDate}`,
        `DTEND:${endDate}`,
        `SUMMARY:${event.title}`,
        event.description ? `DESCRIPTION:${event.description}` : '',
        'END:VEVENT'
      ].filter(Boolean).join('\r\n');
    }).join('\r\n');
    
    return [icsHeader, icsEvents, icsFooter].join('\r\n');
  };
  
  const downloadICS = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDelete = async (eventId: number, eventTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${eventTitle}"? This action cannot be undone.`)) return;
    
    try {
      const res = await fetch(`/api/events/${eventId}`, { method: "DELETE" });
      if (res.ok) {
        setEvents(events.filter(ev => ev.id !== eventId));
      } else {
        alert('Failed to delete event');
      }
    } catch (error) {
      alert('Error deleting event');
    }
  };
  
  if (loading) return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading events...</p>
      </div>
    </div>
  );
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      <div className="bg-white p-4 sm:p-6 rounded-md border border-slate-200 mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-2">All Events</h1>
            <p className="text-slate-600 text-sm sm:text-base">Manage your events and schedule</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                const icsContent = generateICS(events);
                downloadICS(icsContent, 'events.ics');
              }}
              className="bg-slate-600 text-white px-4 py-2 rounded-md font-medium hover:bg-slate-700 transition-colors text-sm"
            >
              Export ICS
            </button>
            <Link href="/events/new" className="bg-slate-800 text-white px-4 py-2 rounded-md font-medium hover:bg-slate-900 transition-colors text-center text-sm">
              Create Event
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-md border border-slate-200 mb-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-slate-300 p-2 rounded-md focus:border-slate-500 focus:outline-none text-slate-900 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="border border-slate-300 p-2 rounded-md focus:border-slate-500 focus:outline-none text-slate-900 text-sm flex-1 sm:flex-none"
            />
            <button
              onClick={() => {
                setSearchTerm("");
                setDateFilter("");
              }}
              className="bg-slate-200 text-slate-700 px-3 py-2 rounded-md hover:bg-slate-300 transition-colors text-sm"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="bg-white p-8 rounded-md border border-slate-200 text-center">
          <h3 className="text-lg font-medium text-slate-700 mb-2">No events yet</h3>
          <p className="text-slate-500 mb-4">Create your first event to get started</p>
          <Link href="/events/new" className="bg-slate-800 text-white px-4 py-2 rounded-md font-medium hover:bg-slate-900 transition-colors">
            Create First Event
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEvents.map((ev: Event) => (
            <div key={ev.id} className="bg-white p-4 rounded-md border border-slate-200 hover:border-slate-300 transition-colors">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                    <h3 className="text-base sm:text-lg font-medium text-slate-900 truncate">{ev.title}</h3>
                    {ev.isRecurring && (
                      <span className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-sm self-start">
                        {ev.frequency}
                      </span>
                    )}
                  </div>
                  {ev.description && (
                    <p className="text-slate-600 mb-3 text-sm line-clamp-2">{ev.description}</p>
                  )}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs sm:text-sm text-slate-500">
                    <span>{format(new Date(ev.startDate), "MMM d, yyyy")}</span>
                    <span className="hidden sm:inline">→</span>
                    <span>{format(new Date(ev.endDate), "MMM d, yyyy")}</span>
                  </div>
                </div>
                <div className="flex flex-row sm:flex-col lg:flex-row gap-2 w-full sm:w-auto">
                  <Link 
                    href={`/events/${ev.id}`} 
                    className="bg-slate-100 text-slate-700 px-3 py-2 rounded-md text-xs sm:text-sm hover:bg-slate-200 transition-colors text-center flex-1 sm:flex-none"
                  >
                    View
                  </Link>
                  <Link 
                    href={`/events/${ev.id}/edit`} 
                    className="bg-slate-100 text-slate-700 px-3 py-2 rounded-md text-xs sm:text-sm hover:bg-slate-200 transition-colors text-center flex-1 sm:flex-none"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(ev.id, ev.title)}
                    className="bg-red-50 text-red-700 px-3 py-2 rounded-md text-xs sm:text-sm hover:bg-red-100 transition-colors flex-1 sm:flex-none"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
