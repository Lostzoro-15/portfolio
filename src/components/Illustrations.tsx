interface IllustrationProps {
  alt: string;
}

export function HeroIllustration({ alt }: IllustrationProps) {
  return (
    <div className="flex w-full items-center justify-center">
      <svg
        viewBox="0 0 540 420"
        role="img"
        aria-label={alt}
        className="h-auto w-full max-w-[490px]"
      >
        <defs>
          <linearGradient id="dfHeroBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c63ff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#603cba" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="dfPurpleGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c63ff" />
            <stop offset="100%" stopColor="#603cba" />
          </linearGradient>
        </defs>

        {/* Soft organic backdrop */}
        <path
          d="M74,296 C38,220 68,108 156,70 C244,32 358,48 432,114 C504,178 510,278 446,338 C382,398 128,382 74,296 Z"
          fill="url(#dfHeroBg)"
        />

        {/* Floating left KPI card */}
        <g className="animate-float">
          <g transform="translate(52, 74)">
            <rect
              width="150"
              height="100"
              rx="14"
              className="fill-white stroke-slate-200 dark:fill-[#1f2637] dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <rect x="18" y="20" width="64" height="8" rx="4" fill="#6c63ff" />
            <rect
              x="18"
              y="34"
              width="44"
              height="6"
              rx="3"
              className="fill-slate-200 dark:fill-slate-600"
            />
            <rect x="20" y="64" width="14" height="22" rx="4" fill="#c7c4ff" />
            <rect x="42" y="52" width="14" height="34" rx="4" fill="#6c63ff" />
            <rect x="64" y="58" width="14" height="28" rx="4" fill="#8b84ff" />
            <rect x="86" y="42" width="14" height="44" rx="4" fill="#603cba" />
            <rect x="108" y="48" width="14" height="38" rx="4" fill="#6c63ff" />
          </g>
        </g>

        {/* Floating right trend card */}
        <g className="animate-float-delayed">
          <g transform="translate(338, 60)">
            <rect
              width="154"
              height="92"
              rx="14"
              className="fill-white stroke-slate-200 dark:fill-[#1f2637] dark:stroke-slate-700"
              strokeWidth="1.5"
            />
            <polyline
              points="18,64 46,48 76,54 108,28 136,20"
              fill="none"
              stroke="#6c63ff"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="46" cy="48" r="4.5" fill="#6c63ff" />
            <circle cx="108" cy="28" r="4.5" fill="#603cba" />
            <circle cx="136" cy="20" r="5" fill="#6c63ff" />
            <line
              x1="18"
              y1="74"
              x2="136"
              y2="74"
              className="stroke-slate-200 dark:stroke-slate-700"
              strokeWidth="2"
            />
          </g>
        </g>

        {/* Central workstation */}
        <g transform="translate(144, 140)">
          <rect
            width="252"
            height="168"
            rx="16"
            className="fill-white stroke-slate-200 dark:fill-[#222a3d] dark:stroke-slate-600"
            strokeWidth="2"
          />
          <rect
            x="12"
            y="12"
            width="228"
            height="22"
            rx="7"
            className="fill-slate-100 dark:fill-[#171c28]"
          />
          <circle cx="26" cy="23" r="4" fill="#6c63ff" />
          <circle cx="40" cy="23" r="4" fill="#603cba" opacity="0.65" />
          <circle
            cx="54"
            cy="23"
            r="4"
            className="fill-slate-300 dark:fill-slate-600"
          />

          {/* Left Kanban column */}
          <rect
            x="16"
            y="46"
            width="102"
            height="106"
            rx="10"
            className="fill-slate-50 dark:fill-[#171c28]"
          />
          <rect x="26" y="58" width="52" height="7" rx="3.5" fill="#6c63ff" />
          <rect
            x="26"
            y="74"
            width="82"
            height="18"
            rx="5"
            className="fill-white stroke-slate-200 dark:fill-[#222a3d] dark:stroke-slate-700"
          />
          <rect
            x="26"
            y="98"
            width="82"
            height="18"
            rx="5"
            className="fill-white stroke-slate-200 dark:fill-[#222a3d] dark:stroke-slate-700"
          />
          <rect
            x="26"
            y="122"
            width="82"
            height="18"
            rx="5"
            className="fill-white stroke-slate-200 dark:fill-[#222a3d] dark:stroke-slate-700"
          />

          {/* Right featured sprint panel */}
          <rect
            x="130"
            y="46"
            width="106"
            height="50"
            rx="10"
            fill="url(#dfPurpleGrad)"
          />
          <rect x="142" y="60" width="54" height="6" rx="3" fill="#ffffff" />
          <rect
            x="142"
            y="72"
            width="78"
            height="5"
            rx="2.5"
            fill="#ffffff"
            fillOpacity="0.65"
          />

          {/* Bottom ring progress */}
          <rect
            x="130"
            y="104"
            width="106"
            height="48"
            rx="10"
            className="fill-slate-50 dark:fill-[#171c28]"
          />
          <circle
            cx="156"
            cy="128"
            r="14"
            fill="none"
            className="stroke-slate-200 dark:stroke-slate-700"
            strokeWidth="5"
          />
          <circle
            cx="156"
            cy="128"
            r="14"
            fill="none"
            stroke="#6c63ff"
            strokeWidth="5"
            strokeDasharray="64 88"
            strokeLinecap="round"
            transform="rotate(-90 156 128)"
          />
          <rect
            x="180"
            y="120"
            width="44"
            height="5"
            rx="2.5"
            className="fill-slate-400 dark:fill-slate-500"
          />
          <rect x="180" y="131" width="32" height="5" rx="2.5" fill="#6c63ff" />
        </g>

        {/* Monitor stand & desk */}
        <path
          d="M248,308 L292,308 L298,336 L242,336 Z"
          className="fill-slate-300 dark:fill-slate-600"
        />
        <rect
          x="214"
          y="334"
          width="112"
          height="9"
          rx="4.5"
          className="fill-slate-400 dark:fill-slate-500"
        />
        <line
          x1="72"
          y1="343"
          x2="468"
          y2="343"
          className="stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function SkillsIllustration({ alt }: IllustrationProps) {
  return (
    <div className="flex w-full items-center justify-center">
      <svg
        viewBox="0 0 460 360"
        role="img"
        aria-label={alt}
        className="h-auto w-full max-w-[430px]"
      >
        <defs>
          <linearGradient id="dfSkillsBlob" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c63ff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#603cba" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <path
          d="M72,272 C24,208 46,104 128,66 C210,28 332,46 396,112 C454,172 440,276 364,316 C284,358 122,338 72,272 Z"
          fill="url(#dfSkillsBlob)"
        />

        {/* Workflow Board */}
        <g className="animate-float">
          <rect
            x="66"
            y="78"
            width="246"
            height="176"
            rx="16"
            className="fill-white stroke-slate-200 dark:fill-[#1f2637] dark:stroke-slate-700"
            strokeWidth="2"
          />
          <rect x="86" y="100" width="90" height="10" rx="5" fill="#6c63ff" />
          <rect
            x="86"
            y="124"
            width="62"
            height="108"
            rx="10"
            className="fill-slate-50 dark:fill-[#171c28]"
          />
          <rect
            x="158"
            y="124"
            width="62"
            height="108"
            rx="10"
            className="fill-slate-50 dark:fill-[#171c28]"
          />
          <rect
            x="230"
            y="124"
            width="62"
            height="108"
            rx="10"
            className="fill-slate-50 dark:fill-[#171c28]"
          />

          <rect x="94" y="134" width="46" height="22" rx="6" fill="#6c63ff" />
          <rect
            x="94"
            y="164"
            width="46"
            height="22"
            rx="6"
            className="fill-violet-200 dark:fill-violet-900/70"
          />
          <rect x="166" y="134" width="46" height="26" rx="6" fill="#603cba" />
          <rect
            x="166"
            y="168"
            width="46"
            height="20"
            rx="6"
            className="fill-slate-200 dark:fill-slate-700"
          />
          <rect x="238" y="134" width="46" height="32" rx="6" fill="#6c63ff" />
        </g>

        {/* Overlapping Analytics Card */}
        <g className="animate-float-delayed">
          <g transform="translate(238, 178)">
            <rect
              width="162"
              height="112"
              rx="14"
              className="fill-white stroke-slate-200 dark:fill-[#222a3d] dark:stroke-slate-600"
              strokeWidth="2"
            />
            <circle cx="34" cy="36" r="14" fill="#6c63ff" fillOpacity="0.18" />
            <path
              d="M27,36 L32,41 L42,31"
              fill="none"
              stroke="#6c63ff"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="58"
              y="28"
              width="78"
              height="7"
              rx="3.5"
              className="fill-slate-700 dark:fill-slate-200"
            />
            <rect
              x="58"
              y="41"
              width="52"
              height="5"
              rx="2.5"
              className="fill-slate-300 dark:fill-slate-600"
            />
            <polyline
              points="20,90 48,76 78,82 108,64 142,58"
              fill="none"
              stroke="#603cba"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function JourneyIllustration({ alt }: IllustrationProps) {
  return (
    <div className="flex w-full items-center justify-center">
      <svg
        viewBox="0 0 420 360"
        role="img"
        aria-label={alt}
        className="h-auto w-full max-w-[380px]"
      >
        <defs>
          <linearGradient id="dfEduBlob" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c63ff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#603cba" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <circle cx="210" cy="180" r="142" fill="url(#dfEduBlob)" />

        {/* Graduation & Milestone Illustration */}
        <g className="animate-float">
          {/* Degree Scroll */}
          <rect
            x="92"
            y="174"
            width="236"
            height="104"
            rx="16"
            className="fill-white stroke-slate-200 dark:fill-[#1f2637] dark:stroke-slate-700"
            strokeWidth="2"
          />
          <rect x="118" y="198" width="98" height="9" rx="4.5" fill="#6c63ff" />
          <rect
            x="118"
            y="218"
            width="160"
            height="6"
            rx="3"
            className="fill-slate-300 dark:fill-slate-600"
          />
          <rect
            x="118"
            y="232"
            width="130"
            height="6"
            rx="3"
            className="fill-slate-200 dark:fill-slate-700"
          />
          <circle cx="292" cy="226" r="18" fill="#603cba" fillOpacity="0.18" />
          <circle cx="292" cy="226" r="10" fill="#6c63ff" />

          {/* Mortarboard Cap */}
          <polygon points="210,66 316,112 210,158 104,112" fill="#6c63ff" />
          <path
            d="M148,130 L148,164 C148,178 272,178 272,164 L272,130 L210,158 Z"
            fill="#603cba"
          />
          <line
            x1="298"
            y1="120"
            x2="298"
            y2="168"
            stroke="#603cba"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="298" cy="172" r="6" fill="#6c63ff" />
        </g>
      </svg>
    </div>
  );
}

export function ContactEnvelopeIllustration({ alt }: IllustrationProps) {
  return (
    <div className="flex w-full items-center justify-center">
      <svg
        viewBox="0 0 420 340"
        role="img"
        aria-label={alt}
        className="h-auto w-full max-w-[380px]"
      >
        <defs>
          <linearGradient id="dfEnvGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6c63ff" />
            <stop offset="100%" stopColor="#603cba" />
          </linearGradient>
        </defs>

        <circle
          cx="210"
          cy="176"
          r="134"
          fill="#6c63ff"
          fillOpacity="0.1"
        />

        <g className="animate-float">
          {/* Letter rising from envelope */}
          <rect
            x="104"
            y="66"
            width="212"
            height="136"
            rx="14"
            className="fill-white stroke-slate-200 dark:fill-[#1f2637] dark:stroke-slate-700"
            strokeWidth="2"
          />
          <rect x="128" y="90" width="84" height="8" rx="4" fill="#6c63ff" />
          <rect
            x="128"
            y="108"
            width="156"
            height="6"
            rx="3"
            className="fill-slate-200 dark:fill-slate-600"
          />
          <rect
            x="128"
            y="122"
            width="130"
            height="6"
            rx="3"
            className="fill-slate-200 dark:fill-slate-600"
          />

          {/* Envelope body */}
          <rect
            x="76"
            y="132"
            width="268"
            height="156"
            rx="16"
            fill="url(#dfEnvGrad)"
          />
          {/* Envelope fold triangles */}
          <path
            d="M76,144 L210,224 L344,144"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.85"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M84,280 L166,204 M336,280 L254,204"
            stroke="#ffffff"
            strokeOpacity="0.35"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Floating notification badge */}
          <circle cx="332" cy="134" r="18" className="fill-white dark:fill-[#171c28]" />
          <circle cx="332" cy="134" r="12" fill="#6c63ff" />
          <path
            d="M327,134 L331,138 L338,130"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
