import Image from "next/image";

export default function ScheduleHeader() {
  return (
    <div className="flex flex-col items-center justify-center py-8 gap-4 text-center relative z-10">
      <div className="w-24 h-24 rounded-full bg-white/40 backdrop-blur-md p-1 shadow-lg ring-4 ring-white/20 relative overflow-hidden">
        <div className="relative w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
             {/* Logo placeholder - using next/image assuming isufst-logo.png is in public */}
             <Image 
                src="/isufst-logo.png" 
                alt="ISUFST Logo" 
                fill 
                className="object-contain p-1"
             />
        </div>
      </div>
      
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl md:text-4xl font-black text-midnight tracking-tight text-shadow-sm">
          BSIT 3C-WM
        </h1>
        <p className="text-lg md:text-xl font-medium text-dusk uppercase tracking-widest opacity-90">
          2nd Semester A.Y. 2025-2026
        </p>
        <p className="text-sm font-semibold text-twilight opacity-75 mt-1">
          College of Information and Communication Technology
        </p>
      </div>
    </div>
  );
}
