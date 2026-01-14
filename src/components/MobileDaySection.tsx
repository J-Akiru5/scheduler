import { DaySchedule } from "@/data/scheduleData";
import MobileClassRow from "./MobileClassRow";

export default function MobileDaySection({ schedule }: { schedule: DaySchedule }) {
  // Filter out classes, similar logic to DayCard if needed, but for mobile we show all in one vertical list usually
  // or grouped. Reference shows simple list per day.

  return (
    <div className="flex flex-col w-full mb-6">
      {/* Day Header - Divider style */}
      <div className="flex items-center gap-4 mb-3">
        <div className="h-[1px] flex-grow bg-white/30" />
        <h2 className="text-lg font-bold text-white uppercase tracking-widest text-shadow-sm">
          {schedule.day}
        </h2>
        <div className="h-[1px] flex-grow bg-white/30" />
      </div>

      {/* Class List - Semi-transparent background container per day group */}
      <div className="glass-card rounded-2xl p-3 flex flex-col gap-1">
        {schedule.classes.map((cls, idx) => (
          <MobileClassRow key={idx} classInfo={cls} />
        ))}
      </div>
    </div>
  );
}
