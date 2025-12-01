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
  const [loading, setLoading] = useState(true);
  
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
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-md border border-slate-200 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 mb-2">All Events</h1>
            <p className="text-slate-600">Manage your events and schedule</p>
          </div>
          <Link href="/events/new" className="bg-slate-800 text-white px-4 py-2 rounded-md font-medium hover:bg-slate-900 transition-colors">
            Create Event
          </Link>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="bg-white p-8 rounded-md border border-slate-200 text-center">
          <h3 className="text-lg font-medium text-slate-700 mb-2">No events yet</h3>
          <p className="text-slate-500 mb-4">Create your first event to get started</p>
          <Link href="/events/new" className="bg-slate-800 text-white px-4 py-2 rounded-md font-medium hover:bg-slate-900 transition-colors">
            Create First Event
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((ev: Event) => (
            <div key={ev.id} className="bg-white p-4 rounded-md border border-slate-200 hover:border-slate-300 transition-colors">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-medium text-slate-900">{ev.title}</h3>
                    {ev.isRecurring && (
                      <span className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-sm">
                        {ev.frequency}
                      </span>
                    )}
                  </div>
                  {ev.description && (
                    <p className="text-slate-600 mb-3 text-sm">{ev.description}</p>
                  )}
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span>{format(new Date(ev.startDate), "MMM d, yyyy")}</span>
                    <span>→</span>
                    <span>{format(new Date(ev.endDate), "MMM d, yyyy")}</span>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Link 
                    href={`/events/${ev.id}`} 
                    className="bg-slate-100 text-slate-700 px-3 py-2 rounded-md text-sm hover:bg-slate-200 transition-colors"
                  >
                    View
                  </Link>
                  <Link 
                    href={`/events/${ev.id}/edit`} 
                    className="bg-slate-100 text-slate-700 px-3 py-2 rounded-md text-sm hover:bg-slate-200 transition-colors"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(ev.id, ev.title)}
                    className="bg-red-50 text-red-700 px-3 py-2 rounded-md text-sm hover:bg-red-100 transition-colors"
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
