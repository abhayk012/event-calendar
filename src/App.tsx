import { useState } from "react";
import { EventCalendar, EventData } from "./components/EventCalendar";

const sampleEvents: EventData[] = [
  {
    id: "1",
    title: "Exec Meeting",
    startDate: "2026-01-28",
    endDate: "2026-01-28",
    startTime: "09:00 AM",
    endTime: "10:30 AM",
    type: "meeting",
    status: "success",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  },
  {
    id: "2",
    title: "Project Alpha Rollout",
    startDate: "2026-01-28",
    endDate: "2026-01-31",
    startTime: "09:00 AM",
    endTime: "06:00 PM",
    type: "booking",
    status: "completed",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Room",
  },
  {
    id: "3",
    title: "Jazz Night Live",
    startDate: "2026-01-29",
    endDate: "2026-01-29",
    startTime: "07:00 PM",
    endTime: "11:00 PM",
    type: "concert",
    status: "success",
  },
  {
    id: "4",
    title: "Staff Sync",
    startDate: "2026-01-28",
    endDate: "2026-01-28",
    startTime: "02:00 PM",
    endTime: "03:00 PM",
    type: "meeting",
    status: "urgent",
  },
  {
    id: "5",
    title: "Inventory Check",
    startDate: "2026-01-28",
    endDate: "2026-01-28",
    startTime: "04:00 PM",
    endTime: "05:00 PM",
    type: "private",
    status: "pending",
  },
  {
    id: "6",
    title: "Annual Gala",
    startDate: "2026-01-28",
    endDate: "2026-01-28",
    startTime: "07:00 PM",
    endTime: "10:00 PM",
    type: "party",
    status: "success",
  },
  {
    id: "7",
    title: "Wine Tasting",
    startDate: "2026-01-30",
    endDate: "2026-01-30",
    startTime: "06:00 PM",
    type: "food",
    status: "success",
  },
];

function App() {
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);

  return (
    <div className="bg-black min-h-screen font-sans">
      <div className="max-w-[1700px] mx-auto p-2 md:p-12">
        <header className="mb-8 md:mb-16 flex justify-between items-start px-4 md:px-0">
          <div>
            <h1 className="text-4xl md:text-8xl font-black tracking-tighter mb-4 text-white">
              Event<span className="text-red-600">Grid.</span>
            </h1>
            <div className="flex gap-4">
              <div className="px-4 py-2 rounded-2xl border bg-[#1A1C1E] border-[#2A2C2E] flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.8)] animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  System Live
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
          <EventCalendar
            events={sampleEvents}
            theme="red-600"
            mode="light"
            showThemeToggle={true}
            onEventClick={(event) => setSelectedEvent(event)}
            onCellClick={(date) => console.log("Date selected:", date)}
          />
        </div>
      </div>

      {/* Premium Dark Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-3xl flex items-center justify-center p-4 z-50 animate-in fade-in duration-500">
          <div className="bg-[#1A1C1E] border-[#2A2C2E] rounded-[48px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] max-w-sm w-full p-10 animate-in zoom-in-95 duration-500 border">
            <div className="flex flex-col items-center text-center mb-10">
              {selectedEvent.avatar ? (
                <img
                  src={selectedEvent.avatar}
                  alt={selectedEvent.title}
                  className="w-24 h-24 rounded-[36px] mb-8 p-1 bg-white shadow-2xl ring-4 ring-red-600/20"
                />
              ) : (
                <div className="w-24 h-24 rounded-[36px] flex items-center justify-center text-4xl font-black mb-8 uppercase shadow-inner border bg-black text-white border-[#2A2C2E]">
                  {selectedEvent.title.charAt(0)}
                </div>
              )}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-black border-[#2A2C2E] mb-4">
                <div className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                  {selectedEvent.type || "Event"} record
                </span>
              </div>
              <h2 className="text-3xl font-black tracking-tight leading-tight px-4 text-white">
                {selectedEvent.title}
              </h2>
            </div>

            <div className="space-y-3 mb-12">
              <div className="rounded-[32px] p-6 border flex justify-between items-center group transition-all cursor-default bg-black/50 border-[#2A2C2E] text-white hover:border-red-900">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">
                  Schedule
                </span>
                <span className="text-sm font-bold">
                  {selectedEvent.startTime} — {selectedEvent.endTime}
                </span>
              </div>
              <div className="rounded-[32px] p-6 border flex justify-between items-center group transition-all cursor-default bg-black/50 border-[#2A2C2E] text-white hover:border-red-900">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">
                  Timeline
                </span>
                <span className="text-sm font-bold">
                  {selectedEvent.startDate}
                </span>
              </div>
            </div>

            <button
              className="w-full py-6 text-[11px] font-black rounded-[32px] transition-all active:scale-[0.98] shadow-2xl uppercase tracking-[0.3em] bg-white text-black hover:bg-gray-200"
              onClick={() => setSelectedEvent(null)}
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
