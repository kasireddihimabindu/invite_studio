/* ========================================
   INVITE STUDIO — Attention Needed Section
   ======================================== */

import { NavLink } from 'react-router-dom';

interface AlertItem {
  icon: string;
  tone: 'amber' | 'plum';
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  actionVariant: 'primary' | 'secondary';
}

const alerts: AlertItem[] = [
  {
    icon: 'fact_check',
    tone: 'amber',
    title: '14 personalised WhatsApp cards ready for approval',
    description: "Zoya & Farhan's Nikah & Walima · Urdu & English greetings with custom honorifics",
    actionLabel: 'Review & Approve',
    actionHref: '/approval-sending',
    actionVariant: 'primary',
  },
  {
    icon: 'warning',
    tone: 'amber',
    title: '2 possible duplicate guest entries detected',
    description: 'Kapoor Family — Delhi & Siddiqui Household — Hyderabad share matching phone numbers',
    actionLabel: 'Resolve Duplicates',
    actionHref: '/guests',
    actionVariant: 'secondary',
  },
  {
    icon: 'directions_walk',
    tone: 'plum',
    title: 'Home visit scheduled for Mr. Joseph & Mrs. Grace Kurian',
    description: "Thomas & Mary's 25th Anniversary · Representative: Cousin Mathew (Tomorrow, 5:00 PM)",
    actionLabel: 'View Visit Note',
    actionHref: '/visits-calls',
    actionVariant: 'secondary',
  },
];

function AlertItemComponent({ alert }: { alert: AlertItem }) {
  const isPrimary = alert.actionVariant === 'primary';
  const tone =
    alert.tone === 'amber'
      ? { border: '#9A5B00', iconBg: '#FFF0D1', iconColor: '#5C3500' }
      : { border: '#4B164C', iconBg: '#F5EBF5', iconColor: '#4B164C' };

  return (
    <div
      className="p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-l-4 flex-1 bg-white"
      style={{ borderLeftColor: tone.border }}
    >
      <div className="flex items-start gap-3">
        <span
          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: tone.iconBg, color: tone.iconColor }}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {alert.icon}
          </span>
        </span>
        <div>
          <p className="font-title text-title-md text-light-on-surface">{alert.title}</p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {alert.description}
          </p>
        </div>
      </div>
      <NavLink
        to={alert.actionHref}
        className={`
          self-start sm:self-center px-gutter-md py-2 rounded-md font-label text-label-md shrink-0 transition-colors
          ${
            isPrimary
              ? 'bg-[#4B164C] text-white hover:bg-[#84264F] shadow-sm'
              : 'bg-white border border-[#E8DCD6] text-[#4B164C] hover:bg-[#FFF9F2]'
          }
        `}
      >
        {alert.actionLabel}
      </NavLink>
    </div>
  );
}

export function AttentionSection() {
  return (
    <section
      aria-labelledby="attention-heading"
      className="bg-white border border-[#E8DCD6] rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
    >
      <div>
        <h2 id="attention-heading" className="font-headline text-headline-md text-light-on-surface">
          Needs Family Attention
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Invitations never go out without your approval. Review pending items below.
        </p>
      </div>

      <div className="divide-y divide-[#E8DCD6] bg-white border border-[#E8DCD6] rounded-lg overflow-hidden">
        {alerts.map((alert, index) => (
          <AlertItemComponent key={index} alert={alert} />
        ))}
      </div>
    </section>
  );
}