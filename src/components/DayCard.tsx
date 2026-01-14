import { DaySchedule } from "@/data/scheduleData";
import ClassItem from "./ClassItem";
import LunchBreak from "./LunchBreak";

export default function DayCard({ schedule }: { schedule: DaySchedule }) {
  const morningClasses = schedule.classes.filter(c => {
    const isAM = c.endTime.includes('AM');
    // If it's AM or 12 PM (noon), it's morning. 12:30 PM starts after lunch logic usually but 12:00 PM is end of morning.
    // Simplifying: End time includes AM or is 12:00 PM
    if (isAM) return true;
    if (c.endTime === "12:00 PM") return true;
    return false;
  });

  const afternoonClasses = schedule.classes.filter(c => !morningClasses.includes(c));

  return (
    <div className="hidden md:flex glass-panel rounded-3xl p-4 flex-col h-full min-h-[400px]">
      <div className="mb-4 pb-2 border-b border-white/20">
        <h2 className="text-xl font-bold uppercase tracking-widest text-midnight text-center">
          {schedule.day}
        </h2>
      </div>

      <div className="flex flex-col gap-3 flex-grow">
        {morningClasses.length > 0 ? (
          morningClasses.map((cls, idx) => (
            <ClassItem key={`am-${idx}`} classInfo={cls} />
          ))
        ) : (
          <div className="py-8 text-center text-purple-900/40 text-sm italic">
            No morning classes
          </div>
        )}

        {/* Always show lunch break for consistency/schedule structure */}
        <LunchBreak />

        {afternoonClasses.length > 0 ? (
          afternoonClasses.map((cls, idx) => (
            <ClassItem key={`pm-${idx}`} classInfo={cls} />
          ))
        ) : (
          <div className="py-8 text-center text-purple-900/40 text-sm italic">
            No afternoon classes
          </div>
        )}
      </div>
    </div>
  );
}
