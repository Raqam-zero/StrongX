export type ServiceSlug = "gym" | "yoga" | "kickfit" | "group-x" | "swimming";

export interface ServiceAreaCard {
  title: string;
  description: string;
  image: string;
  column: "left" | "right";
}

export interface ScheduleSlot {
  timeStart: string;
  timeEnd: string;
  classes: Record<
    "Monday" | "Tuesday" | "wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday",
    { name: string; instructor: string; color: string } | null
  >;
}

export interface ServicePageData {
  slug: ServiceSlug;
  title: string;
  heroImage: string;
  introHeading: string;
  introDescription: string;
  carouselImages: string[];
  pillarsHeading: string;
  pillars: string[];
  hasBrandMarquee?: boolean;
  areasHeading: string;
  areasSubtext: string;
  areasBgImage: string;
  areas: ServiceAreaCard[];
  benefitsHeadingLines: [string, string];
  benefitsBgImage: string;
  benefits: string[];
  benefitsSlides: string[];
  middleSection: "transformations" | "schedule" | "none";
  scheduleTitle?: string;
  tickerPosition: "beforePillars" | "afterPillars";
  trialBgImage: string;
  faqs: { id: string; question: string; answer: string }[];
  scheduleSlots?: ScheduleSlot[];
  schedulesByBranch?: Record<string, ScheduleSlot[]>;
}

export const SERVICE_SLUGS: ServiceSlug[] = [
  "gym",
  "yoga",
  "kickfit",
  "group-x",
  "swimming",
];

export const AMENITIES = [
  {
    title: "STEAM ROOMS",
    description:
      "Experience ultimate relaxation, body detoxification, and enhanced health.",
    image: "/images/idrw9f7ZtlPEK9e2MTx3xOtHo.png",
    staggered: false,
  },
  {
    title: "BATHROOM",
    description:
      "Modern showers with warm, refreshing water. Wash away dirt, sweat, and relax muscles.",
    image: "/images/m0tlC7GKapWjLi4grrmwVKjZzo.png",
    staggered: true,
  },
  {
    title: "PERSONAL LOCKER",
    description:
      "Personal keyword helps you keep your property safe and convenient.",
    image: "/images/WhcAyatP014yqabYNt6gkmKuIw.jpg",
    staggered: false,
  },
  {
    title: "LOUNGE AREA",
    description:
      "Our elegant and comfortable lounge area provides you with an ideal relaxation space.",
    image: "/images/XnhCQw8luIteowOVsf7v64ufsgs.jpg",
    staggered: true,
  },
];

const YOGA_SCHEDULE: ScheduleSlot[] = [
  {
    timeStart: "5:00",
    timeEnd: "6:00",
    classes: {
      Monday: { name: "Bikram Yoga", instructor: "Maya", color: "#9c27b0" },
      Tuesday: null,
      wednesday: { name: "Vinyasa Yoga", instructor: "Clara", color: "#8bc34a" },
      Thursday: { name: "Yin Yoga", instructor: "Clara", color: "#e53935" },
      Friday: null,
      Saturday: { name: "Bikram Yoga", instructor: "Clara", color: "#9c27b0" },
      Sunday: { name: "Hatha Yoga", instructor: "Clara", color: "#43a047" },
    },
  },
  {
    timeStart: "6:00",
    timeEnd: "7:00",
    classes: {
      Monday: null,
      Tuesday: { name: "Yin Yoga", instructor: "Evelyn", color: "#e53935" },
      wednesday: { name: "Yin Yoga", instructor: "Clara", color: "#e53935" },
      Thursday: { name: "Prenatal Yoga", instructor: "Clara", color: "#039be5" },
      Friday: { name: "Bikram Yoga", instructor: "Clara", color: "#9c27b0" },
      Saturday: { name: "Hatha Yoga", instructor: "Clara", color: "#43a047" },
      Sunday: { name: "Ashtanga Yoga", instructor: "Clara", color: "#fb8c00" },
    },
  },
  {
    timeStart: "13:00",
    timeEnd: "14:00",
    classes: {
      Monday: { name: "Hatha Yoga", instructor: "Clara", color: "#43a047" },
      Tuesday: { name: "Ashtanga Yoga", instructor: "Clara", color: "#fb8c00" },
      wednesday: null,
      Thursday: { name: "Yin Yoga", instructor: "Clara", color: "#e53935" },
      Friday: { name: "Yin Yoga", instructor: "Clara", color: "#e53935" },
      Saturday: { name: "Bikram Yoga", instructor: "Clara", color: "#9c27b0" },
      Sunday: null,
    },
  },
  {
    timeStart: "14:00",
    timeEnd: "15:00",
    classes: {
      Monday: { name: "Vinyasa Yoga", instructor: "Clara", color: "#8bc34a" },
      Tuesday: null,
      wednesday: { name: "Prenatal Yoga", instructor: "Clara", color: "#039be5" },
      Thursday: { name: "Bikram Yoga", instructor: "Clara", color: "#9c27b0" },
      Friday: null,
      Saturday: { name: "Ashtanga Yoga", instructor: "Clara", color: "#fb8c00" },
      Sunday: { name: "Vinyasa Yoga", instructor: "Nova", color: "#8bc34a" },
    },
  },
  {
    timeStart: "17:00",
    timeEnd: "18:00",
    classes: {
      Monday: null,
      Tuesday: { name: "Vinyasa Yoga", instructor: "Clara", color: "#8bc34a" },
      wednesday: { name: "Yin Yoga", instructor: "Clara", color: "#e53935" },
      Thursday: { name: "Prenatal Yoga", instructor: "Clara", color: "#039be5" },
      Friday: { name: "Bikram Yoga", instructor: "Clara", color: "#9c27b0" },
      Saturday: null,
      Sunday: { name: "Ashtanga Yoga", instructor: "Clara", color: "#fb8c00" },
    },
  },
  {
    timeStart: "18:00",
    timeEnd: "19:00",
    classes: {
      Monday: { name: "Vinyasa Yoga", instructor: "Clara", color: "#8bc34a" },
      Tuesday: { name: "Yin Yoga", instructor: "Clara", color: "#e53935" },
      wednesday: null,
      Thursday: { name: "Bikram Yoga", instructor: "Clara", color: "#9c27b0" },
      Friday: null,
      Saturday: { name: "Ashtanga Yoga", instructor: "Clara", color: "#fb8c00" },
      Sunday: { name: "Vinyasa Yoga", instructor: "Kira", color: "#8bc34a" },
    },
  },
];

const GROUPX_SCHEDULE: ScheduleSlot[] = [
  {
    timeStart: "5:00",
    timeEnd: "6:00",
    classes: {
      Monday: { name: "Body Combat", instructor: "Clara", color: "#e53935" },
      Tuesday: null,
      wednesday: { name: "Sh'Bam", instructor: "Maya", color: "#9c27b0" },
      Thursday: { name: "CXWORX", instructor: "Evelyn", color: "#fb8c00" },
      Friday: null,
      Saturday: { name: "BodyPump", instructor: "Clara", color: "#43a047" },
      Sunday: { name: "Zumba", instructor: "Nova", color: "#039be5" },
    },
  },
  {
    timeStart: "6:00",
    timeEnd: "7:00",
    classes: {
      Monday: null,
      Tuesday: { name: "BodyPump", instructor: "Evelyn", color: "#43a047" },
      wednesday: { name: "Zumba", instructor: "Clara", color: "#039be5" },
      Thursday: { name: "Les Mills Grit", instructor: "Clara", color: "#8bc34a" },
      Friday: { name: "Body Combat", instructor: "Clara", color: "#e53935" },
      Saturday: { name: "Sh'Bam", instructor: "Maya", color: "#9c27b0" },
      Sunday: { name: "CXWORX", instructor: "Clara", color: "#fb8c00" },
    },
  },
  {
    timeStart: "13:00",
    timeEnd: "14:00",
    classes: {
      Monday: { name: "Zumba", instructor: "Nova", color: "#039be5" },
      Tuesday: { name: "CXWORX", instructor: "Clara", color: "#fb8c00" },
      wednesday: null,
      Thursday: { name: "BodyPump", instructor: "Evelyn", color: "#43a047" },
      Friday: { name: "Sh'Bam", instructor: "Maya", color: "#9c27b0" },
      Saturday: { name: "Body Combat", instructor: "Clara", color: "#e53935" },
      Sunday: null,
    },
  },
  {
    timeStart: "14:00",
    timeEnd: "15:00",
    classes: {
      Monday: { name: "Les Mills Grit", instructor: "Clara", color: "#8bc34a" },
      Tuesday: null,
      wednesday: { name: "Body Combat", instructor: "Clara", color: "#e53935" },
      Thursday: { name: "Zumba", instructor: "Nova", color: "#039be5" },
      Friday: null,
      Saturday: { name: "CXWORX", instructor: "Evelyn", color: "#fb8c00" },
      Sunday: { name: "BodyPump", instructor: "Clara", color: "#43a047" },
    },
  },
  {
    timeStart: "17:00",
    timeEnd: "18:00",
    classes: {
      Monday: null,
      Tuesday: { name: "Sh'Bam", instructor: "Maya", color: "#9c27b0" },
      wednesday: { name: "BodyPump", instructor: "Evelyn", color: "#43a047" },
      Thursday: { name: "Body Combat", instructor: "Clara", color: "#e53935" },
      Friday: { name: "Zumba", instructor: "Nova", color: "#039be5" },
      Saturday: null,
      Sunday: { name: "Les Mills Grit", instructor: "Kira", color: "#8bc34a" },
    },
  },
  {
    timeStart: "18:00",
    timeEnd: "19:00",
    classes: {
      Monday: { name: "BodyPump", instructor: "Evelyn", color: "#43a047" },
      Tuesday: { name: "Zumba", instructor: "Nova", color: "#039be5" },
      wednesday: null,
      Thursday: { name: "Sh'Bam", instructor: "Maya", color: "#9c27b0" },
      Friday: null,
      Saturday: { name: "Les Mills Grit", instructor: "Clara", color: "#8bc34a" },
      Sunday: { name: "Body Combat", instructor: "Kira", color: "#e53935" },
    },
  },
];


export const YOGA_SCHEDULES_BY_BRANCH: Record<string, ScheduleSlot[]> = {
  "New York": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Bikram Yoga",
          "instructor": "Maya",
          "color": "#f233ef"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        }
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Nova",
          "color": "#e0ff19"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Kiran",
          "color": "#e0ff19"
        }
      }
    }
  ],
  "Washington": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Maya",
          "color": "#3af24c"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        }
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#1cb5fe"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Nova",
          "color": "#e0ff19"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": null
      }
    }
  ],
  "California": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Maya",
          "color": "#dfff1a"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ed"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        }
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f03aee"
        },
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab523"
        },
        "Friday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2931"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Nova",
          "color": "#e0ff19"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Kiran",
          "color": "#e0ff19"
        }
      }
    }
  ],
  "Montana": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Bikram Yoga",
          "instructor": "Maya",
          "color": "#f239ee"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f239ee"
        },
        "Thursday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0fe22"
        },
        "Friday": null,
        "Saturday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff292f"
        },
        "Sunday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0bb7fe"
        }
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#39f24b"
        },
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#38f348"
        },
        "Tuesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#1ab6fe"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2d29"
        },
        "Friday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#f9b62b"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ee"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Nova",
          "color": "#e0ff19"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Kiran",
          "color": "#e0ff19"
        }
      }
    }
  ],
  "Arizona": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Yin Yoga",
          "instructor": "Maya",
          "color": "#ff292d"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab528"
        },
        "Thursday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Friday": null,
        "Saturday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#17b5fe"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f34b"
        }
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f235ee"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#dfff1a"
        },
        "Tuesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#f9b629"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab523"
        },
        "Friday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2b29"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Nova",
          "color": "#e0ff19"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Kiran",
          "color": "#e0ff19"
        }
      }
    }
  ],
  "New Mexico": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Maya",
          "color": "#3af248"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0fe19"
        },
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff3029"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f136ef"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        }
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab52a"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#38f348"
        },
        "Tuesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2d29"
        },
        "Friday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#1bb5fe"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab723"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff292f"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Nova",
          "color": "#38f348"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Kiran",
          "color": "#e0ff19"
        }
      }
    }
  ],
  "Colorado": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Maya",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        }
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0fe19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ee"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Nova",
          "color": "#dfff1a"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Tuesday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f239ee"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#f9b62b"
        },
        "Friday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0fe22"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Vinyasa Yoga",
          "instructor": "Kiran",
          "color": "#e0ff19"
        }
      }
    }
  ],
  "Texas": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Maya",
          "color": "#39f24c"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        }
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Yin Yoga",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Hatha Yoga",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#1cb5fe"
        },
        "Saturday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Hatha Yoga",
          "instructor": "Nova",
          "color": "#39f348"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Vinyasa Yoga",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Prenatal Yoga",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Yin Yoga",
          "instructor": "Clara",
          "color": "#ff3129"
        },
        "Tuesday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab523"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bikram Yoga",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Ashtanga Yoga",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Ashtanga Yoga",
          "instructor": "Kiran",
          "color": "#fab723"
        }
      }
    }
  ]
};

export const GROUPX_SCHEDULES_BY_BRANCH: Record<string, ScheduleSlot[]> = {
  "New York": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Evelyn",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "wednesday": {
          "name": "Bodypump",
          "instructor": "Maya",
          "color": "#ff2929"
        },
        "Thursday": null,
        "Friday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Saturday": {
          "name": "Sh'Bam",
          "instructor": "Kiran",
          "color": "#e0ff19"
        },
        "Sunday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Amara",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Maya",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Les Mills Grit",
          "instructor": "Nova",
          "color": "#f233ef"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Evelyn",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Les Mills Grit",
          "instructor": "Amara",
          "color": "#f233ef"
        }
      }
    }
  ],
  "Washington": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab723"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Evelyn",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0fe19"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0fe19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": null,
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Evelyn",
          "color": "#f233ee"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#3af248"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff292f"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0fe19"
        },
        "Thursday": null,
        "Friday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab723"
        },
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Kiran",
          "color": "#ff3029"
        },
        "Sunday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab523"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Amara",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Maya",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Nova",
          "color": "#39f24b"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Evelyn",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Les Mills Grit",
          "instructor": "Amara",
          "color": "#f233ef"
        }
      }
    }
  ],
  "California": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Evelyn",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Bodypump",
          "instructor": "Maya",
          "color": "#ff3229"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Evelyn",
          "color": "#ff2931"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab723"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#1fb5fd"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0ff19"
        },
        "Thursday": null,
        "Friday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Kiran",
          "color": "#1fb5fd"
        },
        "Sunday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Amara",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ed"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Maya",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Nova",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Evelyn",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Les Mills Grit",
          "instructor": "Amara",
          "color": "#f233ef"
        }
      }
    }
  ],
  "Montana": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Evelyn",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Bodypump",
          "instructor": "Maya",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#dfff1a"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f34b"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0ff19"
        },
        "Thursday": null,
        "Friday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Kiran",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Amara",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#17b5ff"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Maya",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Nova",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Evelyn",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Les Mills Grit",
          "instructor": "Amara",
          "color": "#f233ef"
        }
      }
    }
  ],
  "Arizona": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Evelyn",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0fe19"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f237ee"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#fe2e29"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0ff19"
        },
        "Thursday": null,
        "Friday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Kiran",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Amara",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff292e"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f135ef"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Maya",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Nova",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Evelyn",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Les Mills Grit",
          "instructor": "Amara",
          "color": "#f233ef"
        }
      }
    }
  ],
  "New Mexico": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Evelyn",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#38f24b"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f137ee"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0ff19"
        },
        "Thursday": null,
        "Friday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0fe19"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Kiran",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Amara",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ee"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Maya",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Nova",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Evelyn",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Les Mills Grit",
          "instructor": "Amara",
          "color": "#f233ef"
        }
      }
    }
  ],
  "Colorado": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Evelyn",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#f9b724"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#39f24c"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0ff19"
        },
        "Thursday": null,
        "Friday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab723"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Kiran",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Amara",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff292f"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Maya",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Les Mills Grit",
          "instructor": "Nova",
          "color": "#f138ee"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Evelyn",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Les Mills Grit",
          "instructor": "Amara",
          "color": "#f233ef"
        }
      }
    }
  ],
  "Texas": [
    {
      "timeStart": "5:00",
      "timeEnd": "6:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab723"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Zumba",
          "instructor": "Evelyn",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "6:00",
      "timeEnd": "7:00",
      "classes": {
        "Monday": null,
        "Tuesday": {
          "name": "Les Mills Grit",
          "instructor": "Maya",
          "color": "#f236ee"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0fe19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": null,
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "13:00",
      "timeEnd": "14:00",
      "classes": {
        "Monday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#1bb5fe"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff292f"
        },
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": null
      }
    },
    {
      "timeStart": "14:00",
      "timeEnd": "15:00",
      "classes": {
        "Monday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Body Combat",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Maya",
          "color": "#e0fe19"
        },
        "Thursday": null,
        "Friday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab723"
        },
        "Saturday": {
          "name": "Bodypump",
          "instructor": "Kiran",
          "color": "#ff3029"
        },
        "Sunday": {
          "name": "Cxworx",
          "instructor": "Clara",
          "color": "#fab523"
        }
      }
    },
    {
      "timeStart": "17:00",
      "timeEnd": "18:00",
      "classes": {
        "Monday": {
          "name": "Sh'Bam",
          "instructor": "Amara",
          "color": "#dfff1a"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Cxworx",
          "instructor": "Maya",
          "color": "#fab623"
        },
        "Friday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Saturday": {
          "name": "Les Mills Grit",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Zumba",
          "instructor": "Maya",
          "color": "#0ab6ff"
        }
      }
    },
    {
      "timeStart": "18:00",
      "timeEnd": "19:00",
      "classes": {
        "Monday": {
          "name": "Body Combat",
          "instructor": "Nova",
          "color": "#39f24b"
        },
        "Tuesday": {
          "name": "Sh'Bam",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Cxworx",
          "instructor": "Evelyn",
          "color": "#fab623"
        },
        "Thursday": {
          "name": "Bodypump",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "Zumba",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Sunday": {
          "name": "Les Mills Grit",
          "instructor": "Amara",
          "color": "#f233ef"
        }
      }
    }
  ]
};

export const SERVICE_FAQS: Record<ServiceSlug, { id: string; question: string; answer: string }[]> = {
  "gym": [
    {
      "id": "gym-faq-1",
      "question": "What are the benefits of joining a gym?",
      "answer": "Joining a gym offers benefits such as access to a variety of workout equipment, professional guidance from trainers, opportunities for group classes, and a supportive environment for fitness goals."
    },
    {
      "id": "gym-faq-2",
      "question": "How do I join the gym?",
      "answer": "To join our gym, you can visit our facility during operating hours to sign up with our membership team. You can also check our website for online membership registration options."
    },
    {
      "id": "gym-faq-3",
      "question": "What should I bring to the gym for my workout?",
      "answer": "For your workout, bring comfortable workout attire, athletic shoes, a water bottle, and any personal fitness accessories you prefer. Towels are also recommended."
    },
    {
      "id": "gym-faq-4",
      "question": "Are personal trainers available, and how can I book a session?",
      "answer": "Yes, we offer personal training services. To book a session with one of our certified trainers, you can inquire at our reception desk or through our website's booking system."
    },
    {
      "id": "gym-faq-5",
      "question": "How can I learn about gym membership fees and payment options?",
      "answer": "Information about gym membership fees and payment options can be found on our website or by contacting our membership services directly. We offer various membership plans to suit different needs and budgets."
    }
  ],
  "yoga": [
    {
      "id": "yoga-faq-1",
      "question": "What are the benefits of practicing yoga?",
      "answer": "Yoga offers numerous benefits including improved flexibility, strength, stress reduction, and overall mental and physical well-being."
    },
    {
      "id": "yoga-faq-2",
      "question": "Do I need to have prior experience to join yoga classes?",
      "answer": "No prior experience is necessary. Yoga classes cater to all levels, from beginners to advanced practitioners. Our instructors provide guidance suitable for each participant's skill level."
    },
    {
      "id": "yoga-faq-3",
      "question": "How can I register for yoga classes?",
      "answer": "You can register for yoga classes through our website's registration page or by contacting our reception desk at the fitness center."
    },
    {
      "id": "yoga-faq-4",
      "question": "What should I bring to a yoga class?",
      "answer": "You should bring a yoga mat, comfortable clothing that allows for movement, and a water bottle. Some classes may require additional props, which will be specified by the instructor."
    },
    {
      "id": "yoga-faq-5",
      "question": "Where can I find information about yoga class schedules and types offered?",
      "answer": "You can find detailed information about our yoga class schedules and the types of yoga we offer on our website. Feel free to contact us for more specific inquiries about our yoga programs."
    }
  ],
  "kickfit": [
    {
      "id": "kickfit-faq-1",
      "question": "What is Kickfit and what are its benefits?",
      "answer": "Kickfit is a fitness method combining martial arts kicks with aerobic exercises to improve cardiovascular health, enhance muscle strength, and reduce stress."
    },
    {
      "id": "kickfit-faq-2",
      "question": "Do I need prior experience to join Kickfit classes?",
      "answer": "No, Kickfit classes are suitable for all levels, from beginners to experienced individuals. Trainers adjust exercises to accommodate each participant's fitness level."
    },
    {
      "id": "kickfit-faq-3",
      "question": "How can I register for Kickfit classes?",
      "answer": "To register for Kickfit classes, you can visit our website's registration section or contact the reception desk at the fitness center."
    },
    {
      "id": "kickfit-faq-4",
      "question": "Is Kickfit suitable for someone with no martial arts experience?",
      "answer": "Yes, Kickfit does not require prior martial arts experience. Instructors provide detailed guidance on techniques to ensure safe and effective participation."
    },
    {
      "id": "kickfit-faq-5",
      "question": "How can I learn more about Kickfit class schedules and teaching methods?",
      "answer": "Information about class schedules and teaching methods is updated regularly on our website. You can also contact us directly for details on Kickfit classes and programs."
    }
  ],
  "group-x": [
    {
      "id": "group-x-faq-1",
      "question": "How can I modify or cancel my registration for Group-X classes?",
      "answer": "To modify or cancel your registration for Group-X classes, you can directly contact the reception desk at the fitness center or manage your registration through our website."
    },
    {
      "id": "group-x-faq-2",
      "question": "How can I search for and choose a suitable Group-X class?",
      "answer": "To search for and choose a suitable Group-X class, you can use the search tool on our website or seek advice from our reception staff."
    },
    {
      "id": "group-x-faq-3",
      "question": "How should I prepare before attending a Group-X class?",
      "answer": "To prepare for a Group-X class, please bring appropriate workout attire, water, and be ready to participate in the fitness activities."
    },
    {
      "id": "group-x-faq-4",
      "question": "Do I need a membership card to attend Group-X classes?",
      "answer": "To attend Group-X classes, you may require a membership card or purchase temporary passes available at the fitness center's reception."
    },
    {
      "id": "group-x-faq-5",
      "question": "How can I learn more about service fees and Group-X training packages?",
      "answer": "Information regarding service fees and Group-X training packages is available on our website or by contacting our reception staff directly."
    }
  ],
  "swimming": [
    {
      "id": "swimming-faq-1",
      "question": "How do I sign up for swimming classes?",
      "answer": "To sign up for swimming classes, you can directly visit the registration section on our website or contact the reception desk at the center."
    },
    {
      "id": "swimming-faq-2",
      "question": "What do I need to bring to swimming lessons?",
      "answer": "You should bring swimwear, a towel, and personal items. For safety, bring swimming aids if necessary, and instructors will provide guidance."
    },
    {
      "id": "swimming-faq-3",
      "question": "How can I find out the pool's operating hours?",
      "answer": "The pool's operating hours are displayed on our website and updated regularly. You can check opening hours online or contact our reception staff for details."
    },
    {
      "id": "swimming-faq-4",
      "question": "What swimming classes are suitable for beginners?",
      "answer": "We offer swimming classes for all ages and skill levels, from beginners to experienced swimmers. Our instructors will support and guide you throughout your learning journey."
    },
    {
      "id": "swimming-faq-5",
      "question": "How can I ensure safety during swimming workouts?",
      "answer": "To ensure safety during swimming workouts, follow the center's safety regulations. Maintain focus and use appropriate swimming equipment. Our instructors are always available to assist you when needed."
    }
  ]
};

export const SERVICE_PAGES: Record<ServiceSlug, ServicePageData> = {
  gym: {
    tickerPosition: "beforePillars",
    trialBgImage: "/images/kmAvjr5zErm9krQKCtONNEZmxI4.png",
    faqs: SERVICE_FAQS["gym"],
    slug: "gym",
    title: "GYM",
    heroImage: "/images/XYhhdydDWNLISWdBY9PbjRcsjU.png",
    introHeading: "WHAT IS THE GYM?",
    introDescription:
      "A gym is a facility with exercise equipment and classes designed to help people improve their physical fitness and overall health.",
    carouselImages: [
      "/images/QCoTSMtHpimr9lp2CmaQOtriXU.png",
      "/images/xi1UY2Vgw6DC8jegvqw9EfQio.png",
      "/images/jkmyDBHwY4QKHAcbt9zzaXIFQA.png",
    ],
    pillarsHeading: "WE PROVIDE THE BEST GYM SERVICES FOR YOU",
    pillars: [
      "Modern facilities with full equipment. Spacious and comfortable space.",
      "Professional Trainers: Receive expert guidance and tailored workout plans.",
      "Comfortable Environment: Enjoy a spacious, well-designed, and stress-relieving space.",
    ],
    hasBrandMarquee: true,
    areasHeading: "DIVERSE WORKOUT MACHINES TO SUIT ALL CUSTOMER NEEDS",
    areasSubtext:
      "At Power Gym, we provide a full range of workout machines, allowing customers to comfortably choose the exercises that best suit them.",
    areasBgImage: "/images/oYpXgSOOmf03zfwW0aPbyt0iC4.jpg",
    areas: [
      {
        title: "CHEST WORKOUT AREA",
        description:
          "Build a powerful chest with our state-of-the-art equipment in the Chest Workout Area. Perfect for strength and definition.",
        image: "/images/NZ5mtXMFrCieYuCSQgo5JErV65A.png",
        column: "left",
      },
      {
        title: "BACK WORKOUT AREA",
        description:
          "Strengthen your back and improve posture in our Back Workout Area. Comprehensive equipment for a complete back workout.",
        image: "/images/Fa5OxDVMpIqdwzQ6cTvJHDX0RSI.png",
        column: "right",
      },
      {
        title: "SHOULDER WORKOUT AREA",
        description:
          "Build a powerful chest with our state-of-the-art equipment in the Chest Workout Area. Perfect for strength and definition.",
        image: "/images/qai4kh3jxRIOn9TOHFKm254Jw.png",
        column: "left",
      },
      {
        title: "LEG WORKOUT AREA",
        description:
          "Get ready to feel the burn in our Leg Workout Area. Sculpt and strengthen your legs with the best machines and exercises.",
        image: "/images/kSnxq30TLopTY7oSUH742EsgDV4.png",
        column: "right",
      },
      {
        title: "ABDOMINAL WORKOUT AREA",
        description:
          "Achieve those six-pack abs in our Abdominal Workout Area. Focused equipment and exercises for a strong core.",
        image: "/images/AdkEtTpyfJGpDu86xwjZ1qUEFs.png",
        column: "left",
      },
      {
        title: "CARDIO WORKOUT AREA",
        description:
          "Boost your endurance and burn calories in our Cardio Workout Area. Enjoy a variety of machines to keep your heart pumping.",
        image: "/images/1sh79MINUSAwLetWnCEDJw2Ukk.jpg",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["ENHANCE FITNESS,", "UNLEASH ENERGY"],
    benefitsBgImage: "/images/BVn9j2Panc63oHZrv9EqWXnenbc.jpg",
    benefits: [
      "Gym exercise improves cardiovascular health, muscle strength, endurance, and flexibility.",
      "Weight loss, calorie burning, maintains a balanced physique.",
      "Improves mood, reduces stress, anxiety, boosts energy, better sleep.",
    ],
    benefitsSlides: [
      "/images/qzDmHBPJfce9mVTvZxwX1jQtGo.jpg",
      "/images/QCoTSMtHpimr9lp2CmaQOtriXU.png",
      "/images/xi1UY2Vgw6DC8jegvqw9EfQio.png",
    ],
    middleSection: "transformations",
  },
  yoga: {
    tickerPosition: "afterPillars",
    trialBgImage: "/images/3139ydJyQfsLJEuR5JY4GHEdxc.png",
    faqs: SERVICE_FAQS["yoga"],
    schedulesByBranch: YOGA_SCHEDULES_BY_BRANCH,
    slug: "yoga",
    title: "YOGA",
    heroImage: "/images/MVepaKBwhGM7GZtdO6F0pv4pMrA.png",
    introHeading: "WHAT IS THE YOGA?",
    introDescription:
      "Yoga is an ancient practice that combines physical postures, breathing exercises, and meditation for physical and mental well-being.",
    carouselImages: [
      "/images/g6miVJN8rT1ZehSYPVkuGNXTck.png",
      "/images/MVepaKBwhGM7GZtdO6F0pv4pMrA.png",
      "/images/4odJZo6iCrmGJkDTwL6UllQ4c0U.png",
    ],
    pillarsHeading: "WE PROVIDE THE BEST YOGA SERVICES FOR YOU",
    pillars: [
      "Modern and well-equipped facilities.",
      "Professional and dedicated team of instructors.",
      "Diverse and inclusive class schedule.",
    ],
    areasHeading: "YOGA CLASSES",
    areasSubtext:
      "We offer 6 popular Yoga classes to provide our customers with a wide range of options.",
    areasBgImage: "/images/qaevAzreUmx2spUV3KIGZ1ipaG4.png",
    areas: [
      {
        title: "HATHA YOGA",
        description:
          "Basic and most popular type of yoga, focusing on yoga postures (asanas) and breathing exercises (pranayama). Suitable for everyone at all levels, from beginners to experienced practitioners.",
        image: "/images/rzfR5rJLf14IqbbtKiy7T4Rc.jpg",
        column: "left",
      },
      {
        title: "VINYASA YOGA",
        description:
          "Links yoga postures together in a flowing sequence with the breath, creating a continuous flow of movement. Requires more strength and stamina than Hatha yoga, but also offers many health benefits, including increased strength, flexibility, and endurance.",
        image: "/images/00iSBtJKDnHBSnIwlPqO9Fv8Hg0.png",
        column: "right",
      },
      {
        title: "ASHTANGA YOGA",
        description:
          "Has a fixed sequence of yoga postures that are performed in a specific order. Requires high levels of discipline and focus, but also offers many health benefits, including increased strength, flexibility, and endurance.",
        image: "/images/nyROXNQPZ267wFUx1rxHurQREec.png",
        column: "left",
      },
      {
        title: "YIN YOGA",
        description:
          "Focuses on passively stretching the muscles and connective tissues for long periods of time. Helps to relax the muscles, improve flexibility, and reduce stress.",
        image: "/images/wbFElAcmzzKBFCFT3UsGTNWzU.jpg",
        column: "right",
      },
      {
        title: "BIKRAM YOGA",
        description:
          'Bikram Yoga, also known as "Hot Yoga," is a sequence of 26 postures and 2 breathing exercises performed in a high-temperature room (around 40°C). It helps the body detoxify and enhances flexibility.',
        image: "/images/iVlhwcermyGyXfOgUCuaxZx4.png",
        column: "left",
      },
      {
        title: "PRENATAL YOGA",
        description:
          "Designed specifically for pregnant women. Helps to ease pregnancy symptoms, improve posture, and prepare for childbirth.",
        image: "/images/oGkqtb4KD1KSFXTHjuFrabLYk.png",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["UNLEASH YOUR", "INNER POWER"],
    benefitsBgImage: "/images/qaevAzreUmx2spUV3KIGZ1ipaG4.png",
    benefits: [
      "Enhanced Well-being: Yoga promotes overall physical and mental well-being.",
      "Mindfulness Boost: Yoga cultivates self-awareness and mindfulness.",
      "Healthy Lifestyle: Yoga encourages a healthier lifestyle.",
    ],
    benefitsSlides: [
      "/images/MyI7cYNf4h3jDyEaa3KiTelyiZg.jpg",
      "/images/iVp6RyYbvo4LcZniFTTkrdyttog.jpg",
      "/images/PWtLuxfAysEOJCXHn0JsAEe9rC8.jpg",
    ],
    middleSection: "schedule",
    scheduleTitle: "YOGA CLASS SCHEDULE",
    scheduleSlots: YOGA_SCHEDULE,
  },
  kickfit: {
    tickerPosition: "afterPillars",
    trialBgImage: "/images/AtsurXOyzElMbwhKYyWPSXWopFg.png",
    faqs: SERVICE_FAQS["kickfit"],
    slug: "kickfit",
    title: "KICKFIT",
    heroImage: "/images/Nwpxc7wyCpWIf8SpIOerBWlWAuE.png",
    introHeading: "WHAT IS THE KICKFIT?",
    introDescription:
      "Kickfit is a fitness program that combines elements of kickboxing with traditional fitness exercises to provide a full-body workout, enhancing both cardiovascular endurance and muscular strength.",
    carouselImages: [
      "/images/Nwpxc7wyCpWIf8SpIOerBWlWAuE.png",
      "/images/Mp72wOQ2oJtrXYKNvH9Ltrsk.jpg",
      "/images/APJP7Uz2JSRiFl4pV65gsq6OZDQ.jpg",
    ],
    pillarsHeading: "WE PROVIDE THE BEST KICKFIT SERVICE FOR YOU",
    pillars: [
      "Professional and experienced team of instructors",
      "State-of-the-art facilities and amenities",
      "Diverse and professional training programs",
    ],
    areasHeading: "DIVERSE EXERCISES FOR STUDENTS",
    areasSubtext:
      "We offer a variety of kickfit exercises for students such as: Shadow Boxing, Pad Work, Bag Work, Technique Drills, Sparring, Self-Defense Techniques.",
    areasBgImage: "/images/CjTKhc1hqRGghfDwFauIOmxorlk.jpg",
    areas: [
      {
        title: "SHADOW BOXING",
        description:
          "In Kickfit, shadow boxing trains punches, kicks, and dodges solo, refining technique and movement. It improves flexibility, reflexes, and stamina.",
        image: "/images/92E3TxU1uHDLd3buZZjnI8VcxU.png",
        column: "left",
      },
      {
        title: "PAD WORK",
        description:
          "In kickfit, pad work involves punches and kicks on pads held by a partner to improve accuracy, power, speed, and reflexes.",
        image: "/images/dilLxujIyWQ1tUdr0rKeLK2XJ3s.png",
        column: "right",
      },
      {
        title: "BAG WORK",
        description:
          "Kickfit uses bag work (hitting a heavy bag) to train punches and kicks. This improves strength, technique, and stamina for kickboxing. It's essential for building power and endurance.",
        image: "/images/JFa7Bk80h1N0qOiGMwIsIJzkqo.png",
        column: "left",
      },
      {
        title: "TECHNIQUE DRILLS",
        description:
          "Kickfit technique drills: Master punches, kicks, defense, and footwork. Become faster, more precise, and agile under expert guidance. Improve your fighting ability and self-defense skills.",
        image: "/images/NF5kyWysboKBvLLt1MPad5wjTEk.png",
        column: "right",
      },
      {
        title: "SPARRING",
        description:
          "Kickfit sparring puts your honed techniques to the test in a controlled fight simulation, refining your reflexes, timing, and fighting strategy.",
        image: "/images/NFPoBmn9tbELZrJPpQLLq5YefY.png",
        column: "left",
      },
      {
        title: "SELF-DEFENSE TECHNIQUES",
        description:
          "Kickfit incorporates self-defense techniques through drills that refine punches, kicks, and footwork, enhancing your ability to react and defend yourself.",
        image: "/images/ZILPQ8EZESxIKJRAzxjwgjHrqwU.png",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["DISCOVER YOUR", "HIDDEN STRENGTH"],
    benefitsBgImage: "/images/izm3GnZH4Yy4STpzJ3DrYVmJ2I.jpg",
    benefits: [
      "Enhanced Overall Health: Boosts strength, flexibility, and endurance.",
      "Stress Reduction: Relieves stress and improves mood.",
      "Self-defense Skills Development: Learn kickboxing techniques for self-protection.",
    ],
    benefitsSlides: [
      "/images/sJQAYASfotwZA1fZScF9rI0Vd0.jpeg",
      "/images/6VGx6bEm46BYDzWN6O2Mba2olaw.jpg",
      "/images/1Im8bjDyudPVFA5Q2ByubyqlQM.jpg",
    ],
    middleSection: "none",
  },
  "group-x": {
    tickerPosition: "afterPillars",
    trialBgImage: "/images/4cJHcsyQXAiVvG6UNsaeHWbg4Ss.jpg",
    faqs: SERVICE_FAQS["group-x"],
    schedulesByBranch: GROUPX_SCHEDULES_BY_BRANCH,
    slug: "group-x",
    title: "GROUP-X",
    heroImage: "/images/WaKyeXJdbYuQYdYhrx7qohkC8.jpg",
    introHeading: "WHAT IS THE GROUP-X?",
    introDescription:
      "Group X is a diverse group fitness program that utilizes upbeat music and expert instructor guidance to assist you in achieving your health objectives.",
    carouselImages: [
      "/images/4MjkeIda0M9QTlXJDd0bLPxdio.png",
      "/images/oq0qsD3XgiiVO7CuTQdGPgN2pQ.jpg",
      "/images/tPwLBM9InE21A02iH6qGPQahPM.png",
    ],
    pillarsHeading: "WE PROVIDE THE BEST GROUP-X SERVICES FOR YOU",
    pillars: [
      "Modern and well-equipped facilities",
      "Professional and energetic team of instructors",
      "Diverse and effective training programs",
    ],
    areasHeading: "DIVERSE EXERCISES FOR STUDENTS",
    areasSubtext:
      "We offer a variety of Group-X classes for students such as: Body Combat, Sh'Bam, CXWORX, BodyPump, Zumba, and Les Mills Grit.",
    areasBgImage: "/images/seaMeiBK4L209SvmfHiBWQ6Sk0s.jpg",
    areas: [
      {
        title: "BODY COMBAT",
        description:
          "BODYCOMBAT is a high-energy martial arts-inspired cardio workout that is totally non-contact. This exhilarating 55-minute class is easy to follow and suitable for all fitness levels.",
        image: "/images/crzi7IRj0oTkdGkUmnYqZIOoaM8.jpg",
        column: "left",
      },
      {
        title: "SH'BAM",
        description:
          "Sh'Bam is a fun and energetic dance fitness class where you can lose yourself in the music and groove to simple, easy-to-follow moves.",
        image: "/images/oq0qsD3XgiiVO7CuTQdGPgN2pQ.jpg",
        column: "right",
      },
      {
        title: "CXWORX",
        description:
          "CXWORX is a high-energy core and functional training class that strengthens your muscles, improves posture, and boosts your overall fitness.",
        image: "/images/WaKyeXJdbYuQYdYhrx7qohkC8.jpg",
        column: "left",
      },
      {
        title: "BODYPUMP",
        description:
          "BodyPump is a barbell class that uses choreographed movements and music to sculpt and tone your entire body.",
        image: "/images/tsaBMg9KZgULPVL6lcOo6ZXBHg.png",
        column: "right",
      },
      {
        title: "ZUMBA",
        description:
          "Zumba is a high-energy dance fitness class that combines Latin rhythms and easy-to-follow choreography for a fun and calorie-burning workout.",
        image: "/images/JcFTcncIRASyDYp5cRH17yHr11I.jpg",
        column: "left",
      },
      {
        title: "LES MILLS GRIT",
        description:
          "LES MILLS GRIT is a high-intensity interval training (HIIT) program that alternates between bursts of intense exercise and periods of active recovery.",
        image: "/images/4cJHcsyQXAiVvG6UNsaeHWbg4Ss.jpg",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["GET IN SHAPE,", "HAVE A BLAST"],
    benefitsBgImage: "/images/jtX6f71t25WQMESDZitK5jvhfys.jpg",
    benefits: [
      "Enhances fitness, endurance, and flexibility through diverse exercises",
      "Working out in a group provides motivation, excitement, and opportunities to make friends.",
      "Exercise helps relieve stress and improve mental well-being.",
    ],
    benefitsSlides: [
      "/images/i4dObY2xJ7rd8DMTYTS2BKyG08.png",
      "/images/6JU4dB3W61GWGPrj4znUbFKbQ.png",
      "/images/4pG0eHB74QC4SWpdvD1Fh2HSMY.png",
    ],
    middleSection: "schedule",
    scheduleTitle: "GROUP-X CLASS SCHEDULE",
    scheduleSlots: GROUPX_SCHEDULE,
  },
  swimming: {
    tickerPosition: "afterPillars",
    trialBgImage: "/images/3NQ2hTKw8x848o2BXtnEqeKOFt8.jpg",
    faqs: SERVICE_FAQS["swimming"],
    slug: "swimming",
    title: "SWIMMING",
    heroImage: "/images/KPzxnIfLutfAwrnEMpfW2mU.jpg",
    introHeading: "BEAT THE WEATHER, LOVE SWIMMING ALL YEAR",
    introDescription:
      "Love swimming, hate the weather? Our 4-season pool keeps the fun going year-round.",
    carouselImages: [
      "/images/9dsV1bwZDNxi33tWHxtEErBk.png",
      "/images/7BFZsyFhnhVxHlxmenigPepSQQs.png",
      "/images/uN6mczPo2gabHReMmO5cKBhbU.png",
    ],
    pillarsHeading: "WE PROVIDE THE BEST SWIMMING SERVICE FOR YOU",
    pillars: [
      "Swim Anytime: Enjoy refreshing dips regardless of the weather.",
      "Clean and Safe Water: Advanced filtration system ensures pristine and germ-free water.",
      "Diverse Services: Indulge in swimming, workouts, and relaxation with various amenities",
    ],
    areasHeading: "SWIMMING CLASSES",
    areasSubtext:
      "We offer 4 popular swimming services to meet the diverse needs of our customers: Swimming lessons, Swim training, Water Therapy, Swimming for children",
    areasBgImage: "/images/3KxR7KLfExe917RLDbSMFVZttLA.jpg",
    areas: [
      {
        title: "SWIMMING LESSONS",
        description:
          "Swim lessons for all ages and abilities! Learn the basics, improve your technique, or train for more. We offer a variety of programs, including lifeguarding and competitive swimming.",
        image: "/images/KB4yhtWFtWim0wwmisuIAlpOXY.jpg",
        column: "left",
      },
      {
        title: "SWIM TRAINING",
        description:
          "Take your swimming to the next level. Our coaches will design a personalized program to help you achieve your goals, whether you want to refine your technique, build endurance, or train for a competition.",
        image: "/images/7iP2zPdbVOguf0rv0B7NaCIxw.jpg",
        column: "right",
      },
      {
        title: "WATER THERAPY",
        description:
          "Improves mobility, reduces pain, and strengthens muscles for rehabilitation and general health. Requires qualified instruction.",
        image: "/images/L2CeSnhIgm7Xdkshs0sZEk1aLE0.jpg",
        column: "left",
      },
      {
        title: "SWIMMING FOR CHILDREN",
        description:
          "Swimming programs for children with special needs help them improve motor skills, communication, and self-confidence, with guidance from specialized instructors.",
        image: "/images/VzWe5dmNxPW5zF1KVAnAiecjdBA.jpg",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["DIVE INTO", "A HEALTHIER LIFE"],
    benefitsBgImage: "/images/TAWneoja8qNtp6ZeGp0WojAdVsA.jpg",
    benefits: [
      "Strengthens the heart, improves blood circulation, and reduces the risk of heart diseases.",
      "Effectively burns calories, aids in weight loss, and maintains a balanced physique.",
      "Reduces stress and anxiety, improves mood, induces feelings of euphoria and relaxation.",
    ],
    benefitsSlides: [
      "/images/NIo6HCp5OQCc10D46yeOWSReI.jpg",
      "/images/X2PF52ZKTyEMOTn1egiIerQNy8.jpg",
      "/images/2OhEUathIxvaqnRkSvD1HXE3gXc.jpg",
    ],
    middleSection: "none",
  },
};
