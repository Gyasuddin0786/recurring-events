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
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading event...</p>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-8 rounded-lg shadow text-center">
        <div className="text-6xl mb-4">Error</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
        <p className="text-gray-600 mb-4">{error}</p>
        <Link href="/events" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
          Back to Events
        </Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-4 rounded-md border border-slate-200 mb-6">
        <h1 className="text-xl font-semibold text-slate-900 mb-1">Edit Event</h1>
        <p className="text-slate-600 text-sm">Update your event details</p>
      </div>
      <div className="bg-white rounded-md border border-slate-200">
        <EventForm initial={initial} mode="edit" id={Number(id)} />
      </div>
    </div>
  );
}
