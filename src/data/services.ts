export type ServiceSlug = "gym" | "yoga" | "kickfit" | "group-x" | "swimming";

export interface ServiceAreaCard {
  title: string;
  titleAr?: string;
  description: string;
  descriptionAr?: string;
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
  titleAr?: string;
  heroImage: string;
  introHeading: string;
  introHeadingAr?: string;
  introDescription: string;
  introDescriptionAr?: string;
  carouselImages: string[];
  pillarsHeading: string;
  pillarsHeadingAr?: string;
  pillars: string[];
  pillarsAr?: string[];
  hasBrandMarquee?: boolean;
  areasHeading: string;
  areasHeadingAr?: string;
  areasSubtext: string;
  areasSubtextAr?: string;
  areasBgImage: string;
  areas: ServiceAreaCard[];
  benefitsHeadingLines: [string, string];
  benefitsHeadingLinesAr?: [string, string];
  benefitsBgImage: string;
  benefits: string[];
  benefitsAr?: string[];
  benefitsSlides: string[];
  middleSection: "transformations" | "schedule" | "none";
  scheduleTitle?: string;
  tickerPosition: "beforePillars" | "afterPillars";
  trialBgImage: string;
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
    titleAr: "غرف البخار",
    description:
      "Experience ultimate relaxation, body detoxification, and enhanced health.",
    descriptionAr:
      "استمتع بأقصى درجات الاسترخاء وتنقية الجسم وتعزيز الاستشفاء بعد التمرين.",
    image: "/images/idrw9f7ZtlPEK9e2MTx3xOtHo.png",
    staggered: false,
  },
  {
    title: "SHOWERS",
    titleAr: "غرف الاستحمام",
    description:
      "Modern showers with warm, refreshing water. Wash away dirt, sweat, and relax muscles.",
    descriptionAr:
      "غرف استحمام حديثة ونظيفة بمياه دافئة ومنعشة لإراحة العضلات بعد التمرين.",
    image: "/images/m0tlC7GKapWjLi4grrmwVKjZzo.png",
    staggered: true,
  },
  {
    title: "PERSONAL LOCKER",
    titleAr: "خزائن شخصية",
    description:
      "Personal lockers help you keep your belongings safe and convenient while training.",
    descriptionAr:
      "خزائن شخصية آمنة لحفظ أغراضك ومتعلقاتك بكل راحة أثناء التمرين.",
    image: "/images/WhcAyatP014yqabYNt6gkmKuIw.jpg",
    staggered: false,
  },
  {
    title: "LOUNGE AREA",
    titleAr: "منطقة الاستراحة",
    description:
      "Our elegant and comfortable lounge area provides you with an ideal relaxation space.",
    descriptionAr:
      "مساحة استراحة أنيقة ومريحة تمنحك أجواء مثالية للاسترخاء قبل وبعد التمرين.",
    image: "/images/XnhCQw8luIteowOVsf7v64ufsgs.jpg",
    staggered: true,
  },
];

const YOGA_SCHEDULE: ScheduleSlot[] = [
  {
    timeStart: "5:00",
    timeEnd: "6:00",
    classes: {
      Monday: { name: "High-Energy Aerobics", instructor: "Maya", color: "#9c27b0" },
      Tuesday: null,
      wednesday: { name: "Swedish Fitness", instructor: "Clara", color: "#8bc34a" },
      Thursday: { name: "Recovery & Stretching", instructor: "Clara", color: "#e53935" },
      Friday: null,
      Saturday: { name: "High-Energy Aerobics", instructor: "Clara", color: "#9c27b0" },
      Sunday: { name: "Step Aerobics", instructor: "Clara", color: "#43a047" },
    },
  },
  {
    timeStart: "6:00",
    timeEnd: "7:00",
    classes: {
      Monday: null,
      Tuesday: { name: "Recovery & Stretching", instructor: "Evelyn", color: "#e53935" },
      wednesday: { name: "Recovery & Stretching", instructor: "Clara", color: "#e53935" },
      Thursday: { name: "Fat-Burn Conditioning", instructor: "Clara", color: "#039be5" },
      Friday: { name: "High-Energy Aerobics", instructor: "Clara", color: "#9c27b0" },
      Saturday: { name: "Step Aerobics", instructor: "Clara", color: "#43a047" },
      Sunday: { name: "Core & Mobility", instructor: "Clara", color: "#fb8c00" },
    },
  },
  {
    timeStart: "13:00",
    timeEnd: "14:00",
    classes: {
      Monday: { name: "Step Aerobics", instructor: "Clara", color: "#43a047" },
      Tuesday: { name: "Core & Mobility", instructor: "Clara", color: "#fb8c00" },
      wednesday: null,
      Thursday: { name: "Recovery & Stretching", instructor: "Clara", color: "#e53935" },
      Friday: { name: "Recovery & Stretching", instructor: "Clara", color: "#e53935" },
      Saturday: { name: "High-Energy Aerobics", instructor: "Clara", color: "#9c27b0" },
      Sunday: null,
    },
  },
  {
    timeStart: "14:00",
    timeEnd: "15:00",
    classes: {
      Monday: { name: "Swedish Fitness", instructor: "Clara", color: "#8bc34a" },
      Tuesday: null,
      wednesday: { name: "Fat-Burn Conditioning", instructor: "Clara", color: "#039be5" },
      Thursday: { name: "High-Energy Aerobics", instructor: "Clara", color: "#9c27b0" },
      Friday: null,
      Saturday: { name: "Core & Mobility", instructor: "Clara", color: "#fb8c00" },
      Sunday: { name: "Swedish Fitness", instructor: "Nova", color: "#8bc34a" },
    },
  },
  {
    timeStart: "17:00",
    timeEnd: "18:00",
    classes: {
      Monday: null,
      Tuesday: { name: "Swedish Fitness", instructor: "Clara", color: "#8bc34a" },
      wednesday: { name: "Recovery & Stretching", instructor: "Clara", color: "#e53935" },
      Thursday: { name: "Fat-Burn Conditioning", instructor: "Clara", color: "#039be5" },
      Friday: { name: "High-Energy Aerobics", instructor: "Clara", color: "#9c27b0" },
      Saturday: null,
      Sunday: { name: "Core & Mobility", instructor: "Clara", color: "#fb8c00" },
    },
  },
  {
    timeStart: "18:00",
    timeEnd: "19:00",
    classes: {
      Monday: { name: "Swedish Fitness", instructor: "Clara", color: "#8bc34a" },
      Tuesday: { name: "Recovery & Stretching", instructor: "Clara", color: "#e53935" },
      wednesday: null,
      Thursday: { name: "High-Energy Aerobics", instructor: "Clara", color: "#9c27b0" },
      Friday: null,
      Saturday: { name: "Core & Mobility", instructor: "Clara", color: "#fb8c00" },
      Sunday: { name: "Swedish Fitness", instructor: "Kira", color: "#8bc34a" },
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
          "name": "High-Energy Aerobics",
          "instructor": "Maya",
          "color": "#f233ef"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Recovery & Stretching",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Step Aerobics",
          "instructor": "Maya",
          "color": "#3af24c"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Tuesday": {
          "name": "Recovery & Stretching",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Step Aerobics",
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
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#1cb5fe"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Maya",
          "color": "#dfff1a"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ed"
        },
        "Friday": null,
        "Saturday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Recovery & Stretching",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f03aee"
        },
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab523"
        },
        "Friday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2931"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "High-Energy Aerobics",
          "instructor": "Maya",
          "color": "#f239ee"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f239ee"
        },
        "Thursday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0fe22"
        },
        "Friday": null,
        "Saturday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff292f"
        },
        "Sunday": {
          "name": "Fat-Burn Conditioning",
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
          "name": "Recovery & Stretching",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#39f24b"
        },
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#38f348"
        },
        "Tuesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#1ab6fe"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2d29"
        },
        "Friday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#f9b62b"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ee"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Recovery & Stretching",
          "instructor": "Maya",
          "color": "#ff292d"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab528"
        },
        "Thursday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Friday": null,
        "Saturday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#17b5fe"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Recovery & Stretching",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "High-Energy Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#dfff1a"
        },
        "Tuesday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#f9b629"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab523"
        },
        "Friday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2b29"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Step Aerobics",
          "instructor": "Maya",
          "color": "#3af248"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0fe19"
        },
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff3029"
        },
        "Friday": null,
        "Saturday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f136ef"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Recovery & Stretching",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#38f348"
        },
        "Tuesday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2d29"
        },
        "Friday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#1bb5fe"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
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
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab723"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff292f"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Step Aerobics",
          "instructor": "Maya",
          "color": "#34f348"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Recovery & Stretching",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0fe19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ee"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Tuesday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f239ee"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#f9b62b"
        },
        "Friday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0fe22"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "wednesday": null,
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Swedish Fitness",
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
          "name": "Step Aerobics",
          "instructor": "Maya",
          "color": "#39f24c"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": null,
        "Saturday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Recovery & Stretching",
          "instructor": "Evelyn",
          "color": "#ff2929"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": {
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Step Aerobics",
          "instructor": "Clara",
          "color": "#34f348"
        },
        "Tuesday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "wednesday": null,
        "Thursday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Friday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#1cb5fe"
        },
        "Saturday": {
          "name": "High-Energy Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "Tuesday": null,
        "wednesday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Step Aerobics",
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
          "name": "Swedish Fitness",
          "instructor": "Clara",
          "color": "#e0ff19"
        },
        "wednesday": {
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff2929"
        },
        "Thursday": {
          "name": "Fat-Burn Conditioning",
          "instructor": "Clara",
          "color": "#0ab6ff"
        },
        "Friday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Saturday": null,
        "Sunday": {
          "name": "Core & Mobility",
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
          "name": "Recovery & Stretching",
          "instructor": "Clara",
          "color": "#ff3129"
        },
        "Tuesday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab523"
        },
        "wednesday": null,
        "Thursday": {
          "name": "High-Energy Aerobics",
          "instructor": "Clara",
          "color": "#f233ef"
        },
        "Friday": null,
        "Saturday": {
          "name": "Core & Mobility",
          "instructor": "Clara",
          "color": "#fab623"
        },
        "Sunday": {
          "name": "Core & Mobility",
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


export const SERVICE_PAGES: Record<ServiceSlug, ServicePageData> = {
  gym: {
    tickerPosition: "beforePillars",
    trialBgImage: "/images/kmAvjr5zErm9krQKCtONNEZmxI4.png",
    slug: "gym",
    title: "GYM",
    titleAr: "صالات الحديد والجيم",
    heroImage: "/images/XYhhdydDWNLISWdBY9PbjRcsjU.png",
    introHeading: "WHAT IS THE GYM?",
    introHeadingAr: "ما هي صالات الحديد والجيم؟",
    introDescription:
      "A gym is a facility with exercise equipment and classes designed to help people improve their physical fitness and overall health.",
    introDescriptionAr:
      "صالات متكاملة مجهّزة بأحدث أجهزة الحديد والمقاومة والأوزان الحرة، مصممة لمساعدتك على بناء القوة العضلية وتحسين لياقتك وصحتك العامة.",
    carouselImages: [
      "/images/QCoTSMtHpimr9lp2CmaQOtriXU.png",
      "/images/xi1UY2Vgw6DC8jegvqw9EfQio.png",
      "/images/jkmyDBHwY4QKHAcbt9zzaXIFQA.png",
    ],
    pillarsHeading: "WE PROVIDE THE BEST GYM SERVICES FOR YOU",
    pillarsHeadingAr: "نقدّم لك أفضل خدمات صالات الحديد والجيم",
    pillars: [
      "Modern facilities with full equipment. Spacious and comfortable space.",
      "Professional Trainers: Receive expert guidance and tailored workout plans.",
      "Comfortable Environment: Enjoy a spacious, well-designed, and stress-relieving space.",
    ],
    pillarsAr: [
      "مرافق حديثة مجهّزة بالكامل بمساحات واسعة ومريحة للتمرين.",
      "مدربون محترفون: إشراف مباشر وبرامج تدريبية وغذائية مصممة لأهدافك.",
      "بيئة رياضية محفّزة ومصممة بعناية لتمنحك أفضل تجربة تمرين يومية.",
    ],
    hasBrandMarquee: true,
    areasHeading: "DIVERSE WORKOUT MACHINES TO SUIT ALL CUSTOMER NEEDS",
    areasHeadingAr: "تشكيلة واسعة من الأجهزة تناسب جميع المستويات والأهداف",
    areasSubtext:
      "At Power Gym, we provide a full range of workout machines, allowing customers to comfortably choose the exercises that best suit them.",
    areasSubtextAr:
      "في صالات القوة الرياضية نوفر مجموعة متكاملة من الأجهزة المتخصصة لكل عضلة، لتختار التمارين التي تناسب مستواك وهدفك بكل راحة.",
    areasBgImage: "/images/oYpXgSOOmf03zfwW0aPbyt0iC4.jpg",
    areas: [
      {
        title: "CHEST WORKOUT AREA",
        titleAr: "منطقة تمارين الصدر",
        description:
          "Build a powerful chest with our state-of-the-art equipment in the Chest Workout Area. Perfect for strength and definition.",
        descriptionAr:
          "ابنِ عضلات صدر قوية ومتناسقة باستخدام أحدث أجهزة الدفع والتجميع المخصصة للقوة والتفصيل العضلي.",
        image: "/images/NZ5mtXMFrCieYuCSQgo5JErV65A.png",
        column: "left",
      },
      {
        title: "BACK WORKOUT AREA",
        titleAr: "منطقة تمارين الظهر",
        description:
          "Strengthen your back and improve posture in our Back Workout Area. Comprehensive equipment for a complete back workout.",
        descriptionAr:
          "قوّ عضلات ظهرك وحسّن قوامك مع أجهزة السحب والصف المتكاملة لتغطية كافة زوايا الظهر.",
        image: "/images/Fa5OxDVMpIqdwzQ6cTvJHDX0RSI.png",
        column: "right",
      },
      {
        title: "SHOULDER WORKOUT AREA",
        titleAr: "منطقة تمارين الأكتاف",
        description:
          "Sculpt strong, balanced shoulders with dedicated press and lateral raise machines designed for safe, effective training.",
        descriptionAr:
          "أجهزة متخصصة لتطوير عضلات الأكتاف الأمامية والجانبية والخلفية بأعلى درجات الأمان والدقة.",
        image: "/images/qai4kh3jxRIOn9TOHFKm254Jw.png",
        column: "left",
      },
      {
        title: "LEG WORKOUT AREA",
        titleAr: "منطقة تمارين الأرجل",
        description:
          "Get ready to feel the burn in our Leg Workout Area. Sculpt and strengthen your legs with the best machines and exercises.",
        descriptionAr:
          "جهّز نفسك لتمرين أرجل قوي مع أفضل أجهزة السكوات والدفع والتمديد لبناء قوة سفلية متكاملة.",
        image: "/images/kSnxq30TLopTY7oSUH742EsgDV4.png",
        column: "right",
      },
      {
        title: "ABDOMINAL WORKOUT AREA",
        titleAr: "منطقة تمارين البطن والكور",
        description:
          "Achieve those six-pack abs in our Abdominal Workout Area. Focused equipment and exercises for a strong core.",
        descriptionAr:
          "أجهزة وتمارين مركّزة لتقوية عضلات البطن والثبات الجذعي لتحقيق قوام مشدود وقوي.",
        image: "/images/AdkEtTpyfJGpDu86xwjZ1qUEFs.png",
        column: "left",
      },
      {
        title: "CARDIO WORKOUT AREA",
        titleAr: "منطقة الكارديو",
        description:
          "Boost your endurance and burn calories in our Cardio Workout Area. Enjoy a variety of machines to keep your heart pumping.",
        descriptionAr:
          "ارفع لياقتك القلبية واحرق السعرات الحرارية عبر تشكيلة حديثة من أجهزة السير والدراجات والأوربتراك.",
        image: "/images/1sh79MINUSAwLetWnCEDJw2Ukk.jpg",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["ENHANCE FITNESS,", "UNLEASH ENERGY"],
    benefitsHeadingLinesAr: ["ارفع لياقتك،", "وأطلق طاقتك"],
    benefitsBgImage: "/images/BVn9j2Panc63oHZrv9EqWXnenbc.jpg",
    benefits: [
      "Gym exercise improves cardiovascular health, muscle strength, endurance, and flexibility.",
      "Weight loss, calorie burning, maintains a balanced physique.",
      "Improves mood, reduces stress, anxiety, boosts energy, better sleep.",
    ],
    benefitsAr: [
      "تعزيز صحة القلب والقوة العضلية والقدرة على التحمل والمرونة البدنية.",
      "حرق السعرات الحرارية وإنقاص الوزن والحفاظ على جسم متناسق وصحي.",
      "تحسين المزاج وتقليل التوتر ورفع مستويات الطاقة وجودة النوم.",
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
    schedulesByBranch: YOGA_SCHEDULES_BY_BRANCH,
    slug: "yoga",
    title: "AEROBICS",
    titleAr: "الأيروبكس والسويدي",
    heroImage: "/images/MVepaKBwhGM7GZtdO6F0pv4pMrA.png",
    introHeading: "WHAT IS AEROBICS?",
    introHeadingAr: "ما هي حصص الأيروبكس والسويدي؟",
    introDescription:
      "Swedish & Aerobics classes combine rhythmic cardio movements, bodyweight conditioning, and structured group routines to boost stamina, flexibility, and overall fitness.",
    introDescriptionAr:
      "حصص السويدي والأيروبكس تجمع بين الحركات الإيقاعية والكارديو وتمارين وزن الجسم الجماعية لرفع التحمل والمرونة وحرق الدهون بأجواء حماسية.",
    carouselImages: [
      "/images/g6miVJN8rT1ZehSYPVkuGNXTck.png",
      "/images/MVepaKBwhGM7GZtdO6F0pv4pMrA.png",
      "/images/4odJZo6iCrmGJkDTwL6UllQ4c0U.png",
    ],
    pillarsHeading: "WE PROVIDE THE BEST AEROBICS SERVICES FOR YOU",
    pillarsHeadingAr: "نقدّم لك أفضل حصص الأيروبكس والسويدي",
    pillars: [
      "Modern and well-equipped studio facilities.",
      "Professional and dedicated team of coaches.",
      "Diverse and structured Swedish & aerobics class schedule.",
    ],
    pillarsAr: [
      "استوديوهات حديثة ومجهّزة بالكامل للحصص الجماعية.",
      "فريق مدربين محترف ومتخصص لمتابعة الأداء والحركة.",
      "جدول حصص متنوع ومنظم يناسب جميع المستويات.",
    ],
    areasHeading: "AEROBICS & SWEDISH CLASSES",
    areasHeadingAr: "برامج وحصص الأيروبكس والسويدي",
    areasSubtext:
      "We offer structured Swedish & Aerobics sessions designed for endurance, mobility, and conditioning.",
    areasSubtextAr:
      "نوفر حصصاً منظمة ومتنوعة مصممة لرفع اللياقة القلبية، المرونة الحركية، وحرق السعرات.",
    areasBgImage: "/images/qaevAzreUmx2spUV3KIGZ1ipaG4.png",
    areas: [
      {
        title: "SWEDISH FITNESS",
        titleAr: "التمارين السويدية",
        description:
          "Classic Swedish group exercises focusing on full-body conditioning, posture, flexibility, and muscular endurance for all fitness levels.",
        descriptionAr:
          "تمارين سويدية جماعية تركز على لياقة كامل الجسم، تحسين القوام، المرونة، والتحمل العضلي لجميع المستويات.",
        image: "/images/rzfR5rJLf14IqbbtKiy7T4Rc.jpg",
        column: "left",
      },
      {
        title: "HIGH-ENERGY AEROBICS",
        titleAr: "أيروبكس عالي الحماس",
        description:
          "Upbeat rhythmic cardio sessions that elevate heart rate, burn calories, and improve cardiovascular stamina.",
        descriptionAr:
          "حصص كارديو إيقاعية نشطة ترفع نبضات القلب وتضاعف حرق السعرات وتعزز التحمل القلبي.",
        image: "/images/00iSBtJKDnHBSnIwlPqO9Fv8Hg0.png",
        column: "right",
      },
      {
        title: "CORE & MOBILITY",
        titleAr: "تقوية الكور والمرونة",
        description:
          "Targeted core stability and joint mobility drills that strengthen your midsection and support heavy gym training.",
        descriptionAr:
          "تمارين موجهة لتقوية عضلات الجذع ومرونة المفاصل لدعم أدائك في تمارين الحديد والأوزان.",
        image: "/images/nyROXNQPZ267wFUx1rxHurQREec.png",
        column: "left",
      },
      {
        title: "STEP AEROBICS",
        titleAr: "أيروبكس الستيب",
        description:
          "Dynamic step-platform routines designed to build lower-body power, coordination, and aerobic conditioning.",
        descriptionAr:
          "تمارين ديناميكية على منصة الستيب لتقوية الجزء السفلي وتحسين التوافق العضلي واللياقة الهوائية.",
        image: "/images/wbFElAcmzzKBFCFT3UsGTNWzU.jpg",
        column: "right",
      },
      {
        title: "FAT-BURN CONDITIONING",
        titleAr: "تنشيف وحرق الدهون",
        description:
          "Interval-based bodyweight and light-resistance circuits aimed at maximizing calorie burn and metabolic conditioning.",
        descriptionAr:
          "دوائر تدريبية متقطعة بوزن الجسم ومقاومة خفيفة لتحقيق أعلى معدل حرق دهون وتحسين الأيض.",
        image: "/images/iVlhwcermyGyXfOgUCuaxZx4.png",
        column: "left",
      },
      {
        title: "RECOVERY & STRETCHING",
        titleAr: "الإطالة والاستشفاء",
        description:
          "Guided post-workout stretching and mobility sessions to ease muscle tightness and accelerate recovery.",
        descriptionAr:
          "جلسات إطالة ومرونة موجّهة بعد التمرين لتخفيف الشد العضلي وتسريع الاستشفاء.",
        image: "/images/oGkqtb4KD1KSFXTHjuFrabLYk.png",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["UNLEASH YOUR", "STAMINA & ENERGY"],
    benefitsHeadingLinesAr: ["أطلق طاقتك", "وقدرتك على التحمل"],
    benefitsBgImage: "/images/qaevAzreUmx2spUV3KIGZ1ipaG4.png",
    benefits: [
      "Cardiovascular Endurance: Swedish & aerobics sessions boost heart health and stamina.",
      "Fat Loss & Conditioning: High-energy group routines support steady calorie burn.",
      "Active Recovery: Improves flexibility, coordination, and daily energy levels.",
    ],
    benefitsAr: [
      "تحمل قلبي أعلى: حصص السويدي والأيروبكس تقوي القلب وترفع كفاءة التنفس.",
      "حرق دهون مستمر: تمارين جماعية عالية الطاقة تدعم إنقاص الوزن بفعالية.",
      "مرونة ونشاط يومي: تحسّن التوافق الحركي والمرونة وتجدد طاقتك اليومية.",
    ],
    benefitsSlides: [
      "/images/MyI7cYNf4h3jDyEaa3KiTelyiZg.jpg",
      "/images/iVp6RyYbvo4LcZniFTTkrdyttog.jpg",
      "/images/PWtLuxfAysEOJCXHn0JsAEe9rC8.jpg",
    ],
    middleSection: "schedule",
    scheduleTitle: "AEROBICS CLASS SCHEDULE",
    scheduleSlots: YOGA_SCHEDULE,
  },
  kickfit: {
    tickerPosition: "afterPillars",
    trialBgImage: "/images/AtsurXOyzElMbwhKYyWPSXWopFg.png",
    slug: "kickfit",
    title: "CROSSFIT",
    titleAr: "كروس فت",
    heroImage: "/images/Nwpxc7wyCpWIf8SpIOerBWlWAuE.png",
    introHeading: "WHAT IS CROSSFIT?",
    introHeadingAr: "ما هو الكروس فت والتدريب الوظيفي؟",
    introDescription:
      "CrossFit & functional training at Power Gym combines high-intensity varied movements, strength conditioning, and athletic drills to build total-body power and endurance.",
    introDescriptionAr:
      "يجمع الكروس فت والتدريب الوظيفي في صالات القوة بين التمارين المتنوعة عالية الشدة، القوة البدنية، والتدريبات الرياضية لبناء قوة شاملة ولياقة عالية.",
    carouselImages: [
      "/images/Nwpxc7wyCpWIf8SpIOerBWlWAuE.png",
      "/images/Mp72wOQ2oJtrXYKNvH9Ltrsk.jpg",
      "/images/APJP7Uz2JSRiFl4pV65gsq6OZDQ.jpg",
    ],
    pillarsHeading: "WE PROVIDE THE BEST CROSSFIT SERVICE FOR YOU",
    pillarsHeadingAr: "نقدّم لك أفضل تجربة كروس فت وتدريب وظيفي",
    pillars: [
      "Professional and experienced team of coaches",
      "Dedicated functional training zone and equipment",
      "Structured strength & conditioning programs",
    ],
    pillarsAr: [
      "فريق مدربين محترف وذو خبرة عالية في التدريب الوظيفي.",
      "منطقة كروس فت وتدريب وظيفي مخصصة ومجهّزة بالكامل.",
      "برامج قوة ولياقة منظمة تتدرج حسب مستواك الرياضي.",
    ],
    areasHeading: "FUNCTIONAL & CROSSFIT TRAINING",
    areasHeadingAr: "مناطق الكروس فت والتدريب الوظيفي",
    areasSubtext:
      "Explore high-intensity functional zones designed for power, speed, agility, and muscular endurance.",
    areasSubtextAr:
      "استكشف مناطق التدريب الوظيفي المصممة لتطوير القوة الانفجارية، السرعة، الرشاقة، والتحمل العضلي.",
    areasBgImage: "/images/CjTKhc1hqRGghfDwFauIOmxorlk.jpg",
    areas: [
      {
        title: "STRENGTH & BARBELLS",
        titleAr: "القوة ورفع الأثقال",
        description:
          "Compound barbell lifts and progressive overload drills to build raw strength, power, and athletic stability.",
        descriptionAr:
          "تمارين البار المركّبة والتدرج في الأوزان لبناء القوة الأساسية والثبات الرياضي.",
        image: "/images/92E3TxU1uHDLd3buZZjnI8VcxU.png",
        column: "left",
      },
      {
        title: "KETTLEBELL & DUMBBELL",
        titleAr: "الكيتل بيل والدامبلز",
        description:
          "Explosive kettlebell swings, presses, and functional dumbbell circuits for grip strength and total-body power.",
        descriptionAr:
          "تمارين الكيتل بيل والدامبلز الوظيفية لتعزيز قوة القبضة وتناسق القوة لكامل الجسم.",
        image: "/images/dilLxujIyWQ1tUdr0rKeLK2XJ3s.png",
        column: "right",
      },
      {
        title: "BATTLE ROPES & SLED",
        titleAr: "الحبال القتالية والزلاجات",
        description:
          "High-output battle rope intervals and sled pushes engineered to push anaerobic capacity and conditioning.",
        descriptionAr:
          "جولات الحبال القتالية ودفع الزلاجات لرفع اللياقة اللاهوائية والقدرة البدنية القصوى.",
        image: "/images/JFa7Bk80h1N0qOiGMwIsIJzkqo.png",
        column: "left",
      },
      {
        title: "PLYOMETRICS & AGILITY",
        titleAr: "البليومترك والرشاقة",
        description:
          "Box jumps, agility ladders, and explosive bodyweight drills that sharpen speed, balance, and coordination.",
        descriptionAr:
          "قفزات الصندوق وسلالم الرشاقة وتمارين القوة الانفجارية لتحسين السرعة والتوازن.",
        image: "/images/NF5kyWysboKBvLLt1MPad5wjTEk.png",
        column: "right",
      },
      {
        title: "METCON CIRCUITS",
        titleAr: "دوائر التحمل الأيضي",
        description:
          "Timed metabolic conditioning workouts combining cardio bursts and functional strength movements.",
        descriptionAr:
          "دوائر تدريبية موقّتة تجمع بين الكارديو السريع وحركات القوة الوظيفية.",
        image: "/images/NFPoBmn9tbELZrJPpQLLq5YefY.png",
        column: "left",
      },
      {
        title: "ENDURANCE & ROWING",
        titleAr: "التجديف والتحمل",
        description:
          "High-intensity ergometer rowing, assault bike, and sustained conditioning intervals for peak stamina.",
        descriptionAr:
          "أجهزة التجديف والدراجات الهوائية وجلسات التحمل المستمر للوصول لأعلى لياقة.",
        image: "/images/ZILPQ8EZESxIKJRAzxjwgjHrqwU.png",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["DISCOVER YOUR", "FUNCTIONAL POWER"],
    benefitsHeadingLinesAr: ["اكتشف قوتك", "الوظيفية الحقيقية"],
    benefitsBgImage: "/images/izm3GnZH4Yy4STpzJ3DrYVmJ2I.jpg",
    benefits: [
      "Total-Body Strength: Builds functional power, speed, and athletic endurance.",
      "High Calorie Burn: Intense conditioning circuits accelerate fat loss and fitness.",
      "Coach Guidance: Structured programming tailored to your training level.",
    ],
    benefitsAr: [
      "قوة شاملة للجسم: بناء القوة الوظيفية والسرعة والتحمل الرياضي.",
      "حرق عالٍ للسعرات: دوائر لياقة عالية الشدة تسرّع خسارة الدهون.",
      "إشراف وتوجيه مباشر: برامج تدريبية منظمة تلائم مستواك بدقة.",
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
    schedulesByBranch: GROUPX_SCHEDULES_BY_BRANCH,
    slug: "group-x",
    title: "GROUP X",
    titleAr: "الحصص الجماعية",
    heroImage: "/images/WaKyeXJdbYuQYdYhrx7qohkC8.jpg",
    introHeading: "WHAT IS GROUP X?",
    introHeadingAr: "ما هي الحصص الجماعية (Group X)؟",
    introDescription:
      "Group X brings members together for high-energy group classes and coach-led conditioning sessions designed to keep motivation high.",
    introDescriptionAr:
      "تجمع الحصص الجماعية الأعضاء في تمارين حماسية بقيادة مدربين متخصصين لرفع الدافعية وتحقيق نتائج ملموسة بروح الفريق.",
    carouselImages: [
      "/images/4MjkeIda0M9QTlXJDd0bLPxdio.png",
      "/images/oq0qsD3XgiiVO7CuTQdGPgN2pQ.jpg",
      "/images/tPwLBM9InE21A02iH6qGPQahPM.png",
    ],
    pillarsHeading: "WE PROVIDE THE BEST GROUP X SERVICES FOR YOU",
    pillarsHeadingAr: "نقدّم لك أفضل برامج الحصص الجماعية",
    pillars: [
      "Modern and well-equipped group studios",
      "Professional and energetic team of coaches",
      "Diverse group classes & conditioning programs",
    ],
    pillarsAr: [
      "صالات جماعية حديثة ومجهّزة بالكامل.",
      "فريق مدربين محترف يبث الحماس والطاقة في كل حصة.",
      "برامج وحصص جماعية متنوعة تناسب كل الأهداف.",
    ],
    areasHeading: "GROUP CLASSES & CONDITIONING",
    areasHeadingAr: "الحصص الجماعية وبرامج اللياقة",
    areasSubtext:
      "Join energetic group workouts including conditioning circuits, core training, and endurance sessions.",
    areasSubtextAr:
      "انضم لحصص جماعية مليئة بالحماس تشمل دوائر اللياقة، تمارين الكور، وجلسات التحمل.",
    areasBgImage: "/images/seaMeiBK4L209SvmfHiBWQ6Sk0s.jpg",
    areas: [
      {
        title: "FUNCTIONAL CIRCUIT",
        titleAr: "دوائر التدريب الوظيفي",
        description:
          "High-energy station-based circuit training combining bodyweight, kettlebells, and cardio intervals.",
        descriptionAr:
          "تمارين محطات جماعية عالية الحماس تجمع بين وزن الجسم والكيتل بيل والكارديو.",
        image: "/images/crzi7IRj0oTkdGkUmnYqZIOoaM8.jpg",
        column: "left",
      },
      {
        title: "GROUP CONDITIONING",
        titleAr: "اللياقة الجماعية",
        description:
          "Team-based conditioning workouts combining strength and cardio stations for maximum motivation.",
        descriptionAr:
          "تمارين لياقة جماعية تجمع بين محطات القوة والكارديو بأعلى درجات التحفيز.",
        image: "/images/oq0qsD3XgiiVO7CuTQdGPgN2pQ.jpg",
        column: "right",
      },
      {
        title: "CORE BLAST",
        titleAr: "تحدي البطن والكور",
        description:
          "Focused abdominal and lower-back group training to strengthen your core and improve lifting posture.",
        descriptionAr:
          "حصة مركّزة لعضلات البطن وأسفل الظهر لتقوية الجذع وتحسين الأداء الرياضي.",
        image: "/images/WaKyeXJdbYuQYdYhrx7qohkC8.jpg",
        column: "left",
      },
      {
        title: "STRENGTH CIRCUIT",
        titleAr: "دوائر القوة العضلية",
        description:
          "Coach-led barbell and dumbbell group circuits to tone muscles and build muscular endurance.",
        descriptionAr:
          "دوائر جماعية بالبار والدامبلز تحت إشراف المدرب لشد العضلات ورفع التحمل.",
        image: "/images/tsaBMg9KZgULPVL6lcOo6ZXBHg.png",
        column: "right",
      },
      {
        title: "CARDIO HIIT",
        titleAr: "كارديو عالي الشدة HIIT",
        description:
          "High-intensity interval training sessions alternating explosive effort with active recovery.",
        descriptionAr:
          "حصص تدريب متقطع عالي الشدة تجمع بين الجهد الانفجاري والاستشفاء النشط.",
        image: "/images/JcFTcncIRASyDYp5cRH17yHr11I.jpg",
        column: "left",
      },
      {
        title: "ATHLETIC FLOW",
        titleAr: "المرونة والأداء الرياضي",
        description:
          "Dynamic group mobility and endurance sessions built to complement heavy bodybuilding workouts.",
        descriptionAr:
          "حصص جماعية ديناميكية للمرونة والتحمل مصممة لتكميل تمارين كمال الأجسام.",
        image: "/images/4cJHcsyQXAiVvG6UNsaeHWbg4Ss.jpg",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["GET IN SHAPE,", "TRAIN TOGETHER"],
    benefitsHeadingLinesAr: ["تدرّب بروح الفريق،", "وحقّق أفضل فورمة"],
    benefitsBgImage: "/images/jtX6f71t25WQMESDZitK5jvhfys.jpg",
    benefits: [
      "Enhances fitness, endurance, and stamina through structured group workouts.",
      "Training in a group provides motivation, energy, and championship spirit.",
      "Consistent coach-led sessions help you hit your fitness goals faster.",
    ],
    benefitsAr: [
      "رفع اللياقة والتحمل والنشاط البدني عبر حصص جماعية منظمة.",
      "أجواء جماعية محفّزة تمنحك طاقة مضاعفة وروح التحدي.",
      "الانتظام مع المدربين يساعدك على الوصول لأهدافك بسرعة وثبات.",
    ],
    benefitsSlides: [
      "/images/i4dObY2xJ7rd8DMTYTS2BKyG08.png",
      "/images/6JU4dB3W61GWGPrj4znUbFKbQ.png",
      "/images/4pG0eHB74QC4SWpdvD1Fh2HSMY.png",
    ],
    middleSection: "schedule",
    scheduleTitle: "GROUP X CLASS SCHEDULE",
    scheduleSlots: GROUPX_SCHEDULE,
  },
  swimming: {
    tickerPosition: "afterPillars",
    trialBgImage: "/images/3NQ2hTKw8x848o2BXtnEqeKOFt8.jpg",
    slug: "swimming",
    title: "SWIMMING",
    titleAr: "المسبح",
    heroImage: "/images/KPzxnIfLutfAwrnEMpfW2mU.jpg",
    introHeading: "BEAT THE WEATHER, LOVE SWIMMING ALL YEAR",
    introHeadingAr: "استمتع بالسباحة طوال العام في أجواء مثالية",
    introDescription:
      "Love swimming, hate the weather? Our 4-season pool keeps the fun going year-round.",
    introDescriptionAr:
      "مسبح داخلي متكامل مجهّز للعمل طوال فصول السنة، يمنحك تجربة سباحة واستشفاء مريحة ومنعشة في أي وقت.",
    carouselImages: [
      "/images/9dsV1bwZDNxi33tWHxtEErBk.png",
      "/images/7BFZsyFhnhVxHlxmenigPepSQQs.png",
      "/images/uN6mczPo2gabHReMmO5cKBhbU.png",
    ],
    pillarsHeading: "WE PROVIDE THE BEST SWIMMING SERVICE FOR YOU",
    pillarsHeadingAr: "نقدّم لك أفضل تجربة سباحة واستشفاء مائي",
    pillars: [
      "Swim Anytime: Enjoy refreshing dips regardless of the weather.",
      "Clean and Safe Water: Advanced filtration system ensures pristine and germ-free water.",
      "Diverse Services: Indulge in swimming, workouts, and relaxation with various amenities",
    ],
    pillarsAr: [
      "سباحة طوال العام: استمتع بالسباحة والانتعاش في أي موسم.",
      "مياه نقية وآمنة: أنظمة فلترة وتعقيم متطورة تضمن أعلى معايير النظافة.",
      "مرافق استشفاء متكاملة: مسبح وجاكوزي حار وبارد وغرفة بخار لراحة كاملة.",
    ],
    areasHeading: "SWIMMING CLASSES",
    areasHeadingAr: "برامج ومرافق السباحة",
    areasSubtext:
      "We offer swimming facilities and programs to meet the diverse needs of our members.",
    areasSubtextAr:
      "نوفر بيئة سباحة متكاملة تلبي احتياجات الأعضاء من اللياقة المائية والاستشفاء وتطوير المهارات.",
    areasBgImage: "/images/3KxR7KLfExe917RLDbSMFVZttLA.jpg",
    areas: [
      {
        title: "SWIMMING LESSONS",
        titleAr: "تعلّم السباحة",
        description:
          "Swim lessons for all abilities! Learn the basics, improve your technique, or train for more.",
        descriptionAr:
          "برامج تعلّم أساسيات السباحة وتطوير الأداء الحركي والتنفس لمختلف المستويات.",
        image: "/images/KB4yhtWFtWim0wwmisuIAlpOXY.jpg",
        column: "left",
      },
      {
        title: "SWIM TRAINING",
        titleAr: "تدريب السباحة واللياقة",
        description:
          "Take your swimming to the next level. Refine your technique and build full-body endurance in the water.",
        descriptionAr:
          "تمارين سباحة منظمة لرفع التحمل القلبي والعضلي وتحسين التكنيك والسرعة في الماء.",
        image: "/images/7iP2zPdbVOguf0rv0B7NaCIxw.jpg",
        column: "right",
      },
      {
        title: "WATER THERAPY",
        titleAr: "الاستشفاء المائي",
        description:
          "Improves mobility, reduces pain, and strengthens muscles for rehabilitation and post-workout recovery.",
        descriptionAr:
          "تخفيف إجهاد المفاصل والعضلات وتعزيز المرونة والاستشفاء بعد التمارين الشاقة.",
        image: "/images/L2CeSnhIgm7Xdkshs0sZEk1aLE0.jpg",
        column: "left",
      },
      {
        title: "HOT & COLD JACUZZI",
        titleAr: "الجاكوزي الحار والبارد",
        description:
          "Complement your swim with hot and cold jacuzzi sessions for muscle recovery and deep relaxation.",
        descriptionAr:
          "أكمل جلستك بالانتقال بين الجاكوزي الحار والبارد لتنشيط الدورة الدموية واسترخاء العضلات.",
        image: "/images/VzWe5dmNxPW5zF1KVAnAiecjdBA.jpg",
        column: "right",
      },
    ],
    benefitsHeadingLines: ["DIVE INTO", "A HEALTHIER LIFE"],
    benefitsHeadingLinesAr: ["انطلق نحو حياة", "أكثر صحة ونشاطاً"],
    benefitsBgImage: "/images/TAWneoja8qNtp6ZeGp0WojAdVsA.jpg",
    benefits: [
      "Strengthens the heart, improves blood circulation, and reduces the risk of heart diseases.",
      "Effectively burns calories, aids in weight loss, and maintains a balanced physique.",
      "Reduces stress and anxiety, improves mood, induces feelings of relaxation.",
    ],
    benefitsAr: [
      "تقوية عضلة القلب وتنشيط الدورة الدموية بتمارين منخفضة الضغط على المفاصل.",
      "حرق فعّال للسعرات الحرارية ودعم إنقاص الوزن وتناسق الجسم.",
      "تخفيف التوتر والإجهاد الذهني ومنحك شعوراً عميقاً بالراحة والاسترخاء.",
    ],
    benefitsSlides: [
      "/images/NIo6HCp5OQCc10D46yeOWSReI.jpg",
      "/images/X2PF52ZKTyEMOTn1egiIerQNy8.jpg",
      "/images/2OhEUathIxvaqnRkSvD1HXE3gXc.jpg",
    ],
    middleSection: "none",
  },
};
