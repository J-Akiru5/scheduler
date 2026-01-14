import ScheduleHeader from "@/components/ScheduleHeader";
import DayCard from "@/components/DayCard";
import MobileDaySection from "@/components/MobileDaySection";
import LunchBreak from "@/components/LunchBreak";
import Sparkle from "@/components/Sparkle";
import { scheduleData } from "@/data/scheduleData";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 relative overflow-x-hidden selection:bg-purple-300/50">

      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-300/30 rounded-full blur-[100px] animate-[float_10s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-300/30 rounded-full blur-[80px] animate-[float_15s_ease-in-out_infinite_reverse]" />

        {/* Subtle Sparkles */}
        <Sparkle className="absolute top-[10%] left-[5%] w-6 h-6 text-white/40 animate-pulse" />
        <Sparkle className="absolute top-[20%] right-[10%] w-4 h-4 text-white/30 animate-pulse delay-700" />
        <Sparkle className="absolute bottom-[15%] left-[20%] w-5 h-5 text-white/30 animate-pulse delay-300" />
        <Sparkle className="absolute bottom-[30%] right-[5%] w-8 h-8 text-white/20 animate-pulse delay-1000" />
      </div>

      <div className="max-w-[1920px] mx-auto flex flex-col gap-6 md:gap-8">

        {/* Desktop Header */}
        <div className="hidden md:block">
          <ScheduleHeader />
        </div>

        {/* Mobile Header - Simple Title */}
        <div className="md:hidden flex flex-col items-center justify-center pt-8 pb-4 text-center">
          <h1 className="text-3xl font-heading font-normal text-white drop-shadow-md">
            2nd Semester Schedule
          </h1>
          <p className="text-sm text-purple-100/80 mt-1 uppercase tracking-widest">
            BSIT 3C-WM | A.Y. 2025-2026
          </p>
        </div>

        {/* Desktop Grid Layout */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 pb-20">
          {scheduleData.map((daySchedule, idx) => (
            <DayCard key={`desktop-${idx}`} schedule={daySchedule} />
          ))}
        </div>

        {/* Mobile List Layout */}
        <div className="md:hidden flex flex-col pb-20">
          {scheduleData.map((daySchedule, idx) => (
            <div key={`mobile-${idx}`}>
              <MobileDaySection schedule={daySchedule} />
              {/* Insert global lunch break after Thursday (index 3) */}
              {idx === 3 && (
                <div className="my-6">
                  <LunchBreak />
                </div>
              )}
            </div>
          ))}
        </div>

        <footer className="text-center text-purple-900/40 text-xs pb-4">
          <p>ISUFST Class Schedule Visualization &bull; Designed by Antigravity</p>
        </footer>
      </div>
    </main>
  );
}
