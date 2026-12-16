import { ArrowUpRight, Briefcase, GraduationCap, Mail, FileText } from 'lucide-react';
import { quickFactsData } from '../data.js';

function ActionIcon({ id }: { id: string }) {
  if (id === 'email') return <Mail className="h-3.5 w-3.5" aria-hidden="true" />;
  if (id === 'resume') return <FileText className="h-3.5 w-3.5" aria-hidden="true" />;
  return <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />;
}

export default function QuickFactsCard() {
  return (
    <div className="glass-card flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_28px_-12px_rgba(108,99,255,0.2)] dark:border-white/[0.08] dark:bg-[#0b0f19]/78">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {quickFactsData.heading}
          </h2>
          <span className="text-xs font-semibold text-[#603cba] dark:text-[#b4afff]">
            {quickFactsData.availabilityLabel}: {quickFactsData.availabilityValue}
          </span>
        </div>

        <dl className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
          <div className="flex items-start gap-3">
            <Briefcase
              className="mt-0.5 h-4 w-4 shrink-0 text-[#603cba] dark:text-[#a8a2ff]"
              aria-hidden="true"
            />
            <div>
              <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {quickFactsData.targetRolesLabel}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                {quickFactsData.targetRolesValue}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <GraduationCap
              className="mt-0.5 h-4 w-4 shrink-0 text-[#603cba] dark:text-[#a8a2ff]"
              aria-hidden="true"
            />
            <div>
              <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {quickFactsData.educationLabel}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                {quickFactsData.educationValue}
              </dd>
            </div>
          </div>
        </dl>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
        {quickFactsData.actions.map((action) => {
          const isExternal = action.href.startsWith('http') || action.id === 'resume';
          return (
            <a
              key={action.id}
              href={action.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="icon-label min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-all duration-200 hover:scale-[1.03] hover:border-[#6c63ff] hover:bg-[#6c63ff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6c63ff] whitespace-nowrap dark:border-white/[0.08] dark:bg-[#111629]/80 dark:text-slate-200 dark:hover:border-[#8e88ff] dark:hover:bg-[#6c63ff] dark:hover:text-white"
            >
              <ActionIcon id={action.id} />
              <span>{action.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
