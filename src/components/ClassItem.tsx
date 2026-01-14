import { ClassInfo } from "@/data/scheduleData";
import TimePill from "./TimePill";

export default function ClassItem({ classInfo }: { classInfo: ClassInfo }) {
  return (
    <div className="flex flex-col gap-2 p-3 rounded-2xl transition-colors hover:bg-white/30 border border-transparent hover:border-white/20 group">
      <div className="flex justify-between items-start">
        <TimePill time={classInfo.startTime} />
        {classInfo.type && (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/30 text-purple-900">
            {classInfo.type}
          </span>
        )}
      </div>
      
      <div className="flex flex-col">
        <span className="text-lg font-bold text-midnight tracking-tight">
          {classInfo.subjectCode}
        </span>
        <span className="text-sm font-medium text-dusk">
          {classInfo.professor}
        </span>
        <span className="text-xs text-twilight/80 mt-1 flex items-center gap-1">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {classInfo.room}
        </span>
      </div>
      
      <div className="flex justify-end mt-1">
        <span className="text-[10px] opacity-60 text-purple-900 font-medium">
           - {classInfo.endTime}
        </span>
      </div>
    </div>
  );
}
