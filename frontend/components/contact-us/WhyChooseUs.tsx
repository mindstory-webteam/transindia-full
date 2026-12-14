import type { ReactNode } from "react";

type Feature = {
  id: string;
  iconClassName: string;
  icon: ReactNode;
  lines: [string, string];
};

const FEATURES: Feature[] = [
  {
    id: "trusted",
    iconClassName: "bg-blue-50 text-blue-600",
    lines: ["Trusted Insurance", "Broking Partner"],
    icon: (
      <path d="M12 2l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 15.4 6.8 18.1l1-5.8L3.5 8.2l5.9-.9z" />
    ),
  },
  {
    id: "guidance",
    iconClassName: "bg-red-50 text-red-500",
    lines: ["Expert", "Guidance Always"],
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 8.5l-2 5-5 2 2-5z" />
      </>
    ),
  },
  {
    id: "support",
    iconClassName: "bg-green-50 text-green-600",
    lines: ["Quick", "Support"],
    icon: (
      <>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="14" width="4" height="6" rx="1.5" />
        <rect x="17" y="14" width="4" height="6" rx="1.5" />
      </>
    ),
  },
  {
    id: "security",
    iconClassName: "bg-violet-50 text-violet-500",
    lines: ["Your Security,", "Our Priority"],
    icon: (
      <>
        <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
];

type WhyChooseUsProps = {
  title?: string;
};

export const WhyChooseUs = ({ title = "We're Here to Help" }: WhyChooseUsProps) => (
  <section className="mx-auto max-w-7xl px-4 py-12">
    <div className="mb-7 flex items-center gap-4">
      <h2 className="whitespace-nowrap text-lg font-bold text-slate-900">
        {title}
      </h2>
      <span className="h-px flex-1 bg-slate-200" />
    </div>

    <div className="overflow-x-auto">
      <div className="grid min-w-[720px] grid-cols-4 gap-4">
        {FEATURES.map(({ id, iconClassName, icon, lines }) => (
          <div
            key={id}
            className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md"
          >
            <div
              className={`grid size-12 shrink-0 place-items-center rounded-full ${iconClassName}`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icon}
              </svg>
            </div>
            <p className="text-[15px] font-semibold leading-snug text-slate-900">
              {lines[0]}
              <br />
              {lines[1]}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;