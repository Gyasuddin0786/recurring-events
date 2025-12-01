"use client";
import React from "react";
import EventForm from "@/components/EventForm";
import { useSearchParams } from "next/navigation";

export default function NewEventPage() {
  const params = useSearchParams();
  const date = params?.get("date");
  const initial = date ? { startDate: date, endDate: date } : undefined;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6">
      <div className="bg-white p-4 rounded-md border border-slate-200 mb-6">
        <h1 className="text-lg sm:text-xl font-semibold text-slate-900 mb-1">Create New Event</h1>
        <p className="text-slate-600 text-sm">Fill in the details to create your event</p>
      </div>
      <div className="bg-white rounded-md border border-slate-200">
        <EventForm initial={initial} mode="create" />
      </div>
    </div>
  );
}
