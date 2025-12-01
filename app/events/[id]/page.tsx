"use client";
import React, { useEffect, useState } from "react";
import { format } from "date-fns/format";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function EventDetail() {
  const params = useParams();
  const router = useRouter();
  const [ev, setEv] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`/api/events/${params.id}`);
        if (res.ok) {
          const event = await res.json();
          setEv(event);
        }
      } catch (error) {
        console.error('Error fetching event:', error);
      } finally {
        setLoading(false);
      }
    };
    
    if (params.id) {
      fetchEvent();
    }
  }, [params.id]);
  
  if (loading) return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-md border border-slate-200 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-600 mx-auto mb-3"></div>
        <p className="text-slate-600 text-sm">Loading event...</p>
      </div>
    </div>
  );
  
  if (!ev) return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-md border border-slate-200 text-center">
        <h2 className="text-lg font-medium text-slate-800 mb-2">Event Not Found</h2>
        <p className="text-slate-600 mb-4 text-sm">The event you're looking for doesn't exist.</p>
        <Link href="/events" className="bg-slate-800 text-white px-4 py-2 rounded-md font-medium hover:bg-slate-900 transition-colors">
          Back to Events
        </Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-md border border-slate-200 overflow-hidden">
        <div className="bg-slate-800 text-white p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h1 className="text-2xl font-semibold mb-2">{ev.title}</h1>
              {ev.description && (
                <p className="text-slate-300 text-sm">{ev.description}</p>
              )}
            </div>
            {ev.isRecurring && (
              <span className="bg-slate-700 text-slate-200 px-3 py-1 rounded-md text-sm">
                {ev.frequency}
              </span>
            )}
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-50 p-4 rounded-md">
              <h3 className="font-medium text-slate-700 mb-2">Start Date</h3>
              <p className="text-slate-800">{format(new Date(ev.startDate), "MMM d, yyyy")}</p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-md">
              <h3 className="font-medium text-slate-700 mb-2">End Date</h3>
              <p className="text-slate-800">{format(new Date(ev.endDate), "MMM d, yyyy")}</p>
            </div>
          </div>
          
          {ev.isRecurring && (
            <div className="bg-slate-50 p-4 rounded-md mb-6">
              <h3 className="font-medium text-slate-700 mb-2">Recurring Details</h3>
              <p className="text-slate-800 text-sm">
                <span className="font-medium">Frequency:</span> {ev.frequency}
                {ev.daysOfWeek && (
                  <span className="ml-4">
                    <span className="font-medium">Days:</span> {JSON.parse(ev.daysOfWeek).join(", ")}
                  </span>
                )}
              </p>
            </div>
          )}
          
          <div className="flex gap-3">
            <Link 
              href={`/events/${ev.id}/edit`} 
              className="flex-1 bg-slate-800 text-white px-4 py-3 rounded-md font-medium hover:bg-slate-900 transition-colors text-center text-sm"
            >
              Edit Event
            </Link>
            <form onSubmit={async (e) => {
              e.preventDefault();
              if (!confirm("Are you sure you want to delete this event? This action cannot be undone.")) return;
              const res = await fetch(`/api/events/${ev.id}`, { method: "DELETE" });
              if (res.ok) router.push("/events");
            }} className="flex-1">
              <button 
                type="submit" 
                className="w-full bg-red-600 text-white px-4 py-3 rounded-md font-medium hover:bg-red-700 transition-colors text-sm"
              >
                Delete Event
              </button>
            </form>
          </div>
          
          <div className="mt-4">
            <Link 
              href="/events" 
              className="text-slate-600 hover:text-slate-800 font-medium text-sm"
            >
              Back to All Events
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
