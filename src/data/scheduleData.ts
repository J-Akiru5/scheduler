export interface ClassInfo {
  startTime: string;
  endTime: string;
  subjectCode: string;
  professor: string;
  room: string;
  type?: 'lecture' | 'lab';
}

export interface DaySchedule {
  day: string;
  classes: ClassInfo[];
}

export const scheduleData: DaySchedule[] = [
  {
    day: "Monday",
    classes: [
      {
        startTime: "9:30 AM",
        endTime: "12:00 PM",
        subjectCode: "ITAS3228",
        professor: "Dr. Cornelio",
        room: "Lab 2 (Lab)",
        type: "lab"
      },
      {
        startTime: "1:00 PM",
        endTime: "2:30 PM",
        subjectCode: "ITPE3227",
        professor: "Prof. Danitaras",
        room: "Lab 1 (Lab)",
        type: "lab"
      },
      {
        startTime: "2:30 PM",
        endTime: "4:00 PM",
        subjectCode: "GEC2207",
        professor: "Prof. Maningo",
        room: "CoEd2"
      }
    ]
  },
  {
    day: "Tuesday",
    classes: [
      {
        startTime: "8:00 AM",
        endTime: "9:30 AM",
        subjectCode: "IT3225",
        professor: "Instr. Borcelo",
        room: "Lab 3"
      },
      {
        startTime: "2:30 PM",
        endTime: "4:00 PM",
        subjectCode: "GEE2205",
        professor: "Instr. Haro",
        room: "CoEd1"
      }
    ]
  },
  {
    day: "Wednesday",
    classes: [
      {
        startTime: "8:00 AM",
        endTime: "9:30 AM",
        subjectCode: "ITAS3228",
        professor: "Dr. Cornelio",
        room: "Student Center"
      },
      {
        startTime: "10:30 AM",
        endTime: "12:00 PM",
        subjectCode: "ITPE3227",
        professor: "Prof. Danitaras",
        room: "Lab 1 (Lab)",
        type: "lab"
      },
      {
        startTime: "2:30 PM",
        endTime: "4:00 PM",
        subjectCode: "GEC2207",
        professor: "Prof. Maningo",
        room: "CoEd2"
      }
    ]
  },
  {
    day: "Thursday",
    classes: [
      {
        startTime: "8:00 AM",
        endTime: "9:30 AM",
        subjectCode: "ITPE3227",
        professor: "Prof. Danitaras",
        room: "Student Center (Lec)",
        type: "lecture"
      },
      {
        startTime: "2:30 PM",
        endTime: "4:00 PM",
        subjectCode: "GEE2205",
        professor: "Instr. Haro",
        room: "CoEd1"
      }
    ]
  },
  {
    day: "Friday",
    classes: [
      {
        startTime: "8:00 AM",
        endTime: "9:30 AM",
        subjectCode: "IT3226-Capstone 1",
        professor: "Dr. Diamante",
        room: "Lab 1"
      },
      {
        startTime: "2:30 PM",
        endTime: "4:00 PM",
        subjectCode: "IT3225",
        professor: "Instr. Borcelo",
        room: "Lab 3"
      }
    ]
  }
];
