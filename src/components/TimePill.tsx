export default function TimePill({ time }: { time: string }) {
  return (
    <div className="bg-white/60 dark:bg-black/20 px-3 py-1 rounded-full whitespace-nowrap shadow-sm border border-purple-200/50">
      <span className="text-xs font-bold uppercase text-purple-950 dark:text-purple-100">
        {time}
      </span>
    </div>
  );
}
