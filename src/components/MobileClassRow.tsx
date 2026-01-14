import { ClassInfo } from "@/data/scheduleData";

export default function MobileClassRow({ classInfo }: { classInfo: ClassInfo }) {
  // Format time range: "9:30 AM" -> "9:30" (remove AM/PM if redundant or keep minimal)
  // Reference request: "9:30 - 11:00" format in one pill
  
  const formatTime = (t: string) => t.replace(" PM", "").replace(" AM", "");
  const timeRange = `${formatTime(classInfo.startTime)} - ${formatTime(classInfo.endTime)}`;

  return (
    <div className="flex items-center gap-3 py-2 border-b border-white/10 last:border-0">
      {/* Time Pill - Fixed width for alignment */}
      <div className="bg-purple-900/40 rounded-full px-3 py-1 flex-shrink-0 min-w-[90px] text-center">
        <span className="text-xs text-white font-medium whitespace-nowrap">
          {timeRange}
        </span>
      </div>

      {/* Subject Code */}
      <div className="flex-grow min-w-[80px]">
        <span className="text-base font-bold text-midnight block">
          {classInfo.subjectCode}
        </span>
      </div>

      {/* Details (Room/Prof) - Right aligned or flex start */}
      <div className="flex flex-col items-end text-right min-w-[100px]">
        <span className="text-sm font-semibold text-dusk/90">
           {classInfo.room}
        </span>
        <span className="text-xs text-twilight/70">
          {classInfo.professor}
        </span>
      </div>
    </div>
  );
}
