"use client";
import React, { useEffect, useState } from "react";
import EventForm from "@/components/EventForm";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function EditEventPage() {
  const params = useParams();
  const id = params.id as string;
  const [initial, setInitial] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`/api/events/${id}`);
        if (res.ok) {
          const data = await res.json();
          setInitial(data);
        } else {
          setError('Event not found');
        }
      } catch (err) {
        setError('Failed to load event');
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchEvent();
    }
  }, [id]);

  if (loading) return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6">
      <div className="bg-white p-6 rounded-md border border-slate-200 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-600 mx-auto mb-3"></div>
        <p className="text-slate-600 text-sm">Loading event...</p>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6">
      <div className="bg-white p-6 rounded-md border border-slate-200 text-center">
        <h2 className="text-lg font-medium text-slate-800 mb-2">Error</h2>
        <p className="text-slate-600 mb-4 text-sm">{error}</p>
        <Link href="/events" className="bg-slate-800 text-white px-4 py-2 rounded-md font-medium hover:bg-slate-900 transition-colors">
          Back to Events
        </Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6">
      <div className="bg-white p-4 rounded-md border border-slate-200 mb-6">
        <h1 className="text-lg sm:text-xl font-semibold text-slate-900 mb-1">Edit Event</h1>
        <p className="text-slate-600 text-sm">Update your event details</p>
      </div>
      <div className="bg-white rounded-md border border-slate-200">
        <EventForm initial={initial} mode="edit" id={Number(id)} />
      </div>
    </div>
  );
}
