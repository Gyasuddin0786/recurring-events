import Calendar from "@/components/Calendar";
import { prisma } from "@/lib/prisma";

export default async function Page() {
  const events = await prisma.event.findMany();
  return (
    <div>
      <div className="bg-white p-6 rounded-md border border-slate-200 mb-6">
        <h1 className="text-2xl font-semibold text-slate-900 mb-2">Monthly Calendar</h1>
        <p className="text-slate-600">Manage your recurring events and schedule</p>
      </div>
      <Calendar events={events} />
    </div>
  );
}
