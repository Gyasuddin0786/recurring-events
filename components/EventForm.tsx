"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Props = {
  initial?: any;
  mode?: "create" | "edit";
  id?: number;
};

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function EventForm({ initial, mode = "create", id }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [startDate, setStartDate] = useState(
    initial?.startDate ? new Date(initial.startDate).toISOString().slice(0, 10) : ""
  );
  const [endDate, setEndDate] = useState(
    initial?.endDate ? new Date(initial.endDate).toISOString().slice(0, 10) : ""
  );
  const [isRecurring, setIsRecurring] = useState(!!initial?.isRecurring);
  const [frequency, setFrequency] = useState(initial?.frequency || "daily");
  const [daysOfWeek, setDaysOfWeek] = useState<string[]>(
    initial?.daysOfWeek ? JSON.parse(initial.daysOfWeek) : []
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      setError("Start date must be before or same as end date");
    } else setError(null);
  }, [startDate, endDate]);

  const toggleWeekday = (d: string) => {
    setDaysOfWeek((prev) => (prev.includes(d) ? prev.filter((p) => p !== d) : [...prev, d]));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !startDate || !endDate) {
      setError("Please fill required fields");
      return;
    }
    setLoading(true);
    try {
      const body = {
        title,
        description,
        startDate,
        endDate,
        isRecurring,
        frequency: isRecurring ? frequency : null,
        daysOfWeek: isRecurring && frequency === "weekly" ? daysOfWeek : null,
      };
      if (mode === "create") {
        await fetch("/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      } else {
        await fetch(`/api/events/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      }
      router.push("/events");
    } catch (err) {
      console.error(err);
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4 p-4 sm:p-6">
      {error && <div className="bg-red-50 border border-red-200 text-red-800 px-3 py-2 rounded-md text-sm">{error}</div>}
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Event Title *</label>
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          className="w-full border border-slate-300 p-2 sm:p-3 rounded-md focus:border-slate-500 focus:outline-none transition-colors text-slate-900" 
          placeholder="Enter event title"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          rows={3} 
          className="w-full border border-slate-300 p-2 sm:p-3 rounded-md focus:border-slate-500 focus:outline-none transition-colors text-slate-900" 
          placeholder="Enter event description (optional)"
        />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Start Date *</label>
          <input 
            type="date" 
            value={startDate} 
            onChange={(e) => setStartDate(e.target.value)} 
            className="w-full border border-slate-300 p-2 sm:p-3 rounded-md focus:border-slate-500 focus:outline-none transition-colors text-slate-900" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">End Date *</label>
          <input 
            type="date" 
            value={endDate} 
            onChange={(e) => setEndDate(e.target.value)} 
            className="w-full border border-slate-300 p-2 sm:p-3 rounded-md focus:border-slate-500 focus:outline-none transition-colors text-slate-900" 
          />
        </div>
      </div>

      <div className="bg-slate-50 p-4 rounded-md">
        <label className="inline-flex items-center cursor-pointer">
          <input 
            type="checkbox" 
            checked={isRecurring} 
            onChange={(e) => setIsRecurring(e.target.checked)} 
            className="mr-3 w-4 h-4" 
          />
          <span className="text-sm font-medium text-slate-700">Recurring Event</span>
        </label>
      </div>

      {isRecurring && (
        <div className="bg-slate-50 p-4 rounded-md space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Frequency</label>
            <select 
              value={frequency} 
              onChange={(e) => setFrequency(e.target.value)} 
              className="w-full border border-slate-300 p-2 sm:p-3 rounded-md focus:border-slate-500 focus:outline-none transition-colors text-slate-900"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>

          {frequency === "weekly" && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">Select Days of Week</label>
              <div className="grid grid-cols-4 sm:flex sm:flex-wrap gap-2">
                {weekdays.map((d) => (
                  <button
                    type="button"
                    key={d}
                    onClick={() => toggleWeekday(d)}
                    className={`px-2 sm:px-3 py-2 border rounded-md text-xs sm:text-sm transition-colors ${
                      daysOfWeek.includes(d) 
                        ? "bg-slate-800 text-white border-slate-800" 
                        : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <button 
          type="submit" 
          disabled={loading} 
          className="flex-1 px-4 py-3 bg-slate-800 text-white rounded-md font-medium hover:bg-slate-900 disabled:bg-slate-400 transition-colors text-sm sm:text-base"
        >
          {loading ? "Saving..." : (mode === "create" ? "Create Event" : "Update Event")}
        </button>
        <button 
          type="button" 
          onClick={() => router.back()}
          className="px-4 py-3 bg-slate-200 text-slate-700 rounded-md font-medium hover:bg-slate-300 transition-colors text-sm sm:text-base"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
