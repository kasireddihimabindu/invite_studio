/* ========================================
   INVITE STUDIO — Attention Needed Section
   ======================================== */

import { NavLink } from 'react-router-dom';

interface AlertItem {
  icon: string;
  iconBg: string;
  iconColor: string;
  borderColor: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  actionVariant: 'primary' | 'secondary';
}

const alerts: AlertItem[] = [
  {
    icon: 'fact_check',
    iconBg: 'var(--color-peacock-container)',
    iconColor: 'var(--color-on-peacock-container)',
    borderColor: 'var(--color-peacock)',
    title: '14 personalised WhatsApp cards ready for approval',
    description: "Zoya &amp; Farhan's Nikah &amp; Walima · Urdu &amp; English greetings with custom honorifics",
    actionLabel: 'Review &amp; Approve',
    actionHref: '/approval-sending',
    actionVariant: 'primary',
  },
  {
    icon: 'warning',
    iconBg: 'var(--color-warning-container)',
    iconColor: 'var(--color-on-warning-container)',
    borderColor: 'var(--color-coral)',
    title: '2 possible duplicate guest entries detected',
    description: 'Kapoor Family — Delhi &amp; Siddiqui Household — Hyderabad share matching phone numbers',
    actionLabel: 'Resolve Duplicates',
    actionHref: '/guests',
    actionVariant: 'secondary',
  },
  {
    icon: 'directions_walk',
    iconBg: 'var(--color-lavender-container)',
    iconColor: 'var(--color-on-lavender-container)',
    borderColor: 'var(--color-lavender)',
    title: 'Home visit scheduled for Mr. Joseph &amp; Mrs. Grace Kurian',
    description: "Thomas &amp; Mary's 25th Anniversary · Representative: Cousin Mathew (Tomorrow, 5:00 PM)",
    actionLabel: 'View Visit Note',
    actionHref: '/visits-calls',
    actionVariant: 'secondary',
  },
];

function AlertItemComponent({ alert }: { alert: AlertItem }) {
  const isPrimary = alert.actionVariant === 'primary';

  return (
    <div className="p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-l-4 flex-1" style={{ borderLeftColor: alert.borderColor }}>
      <div className="flex items-start gap-3">
        <span className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: alert.iconBg, color: alert.iconColor }}>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{alert.icon}</span>
        </span>
        <div>
          <p className="font-title text-title-md text-light-on-surface" dangerouslySetInnerHTML={{ __html: alert.title }} />
          <p className="font-body text-body-md text-light-on-surface-variant" dangerouslySetInnerHTML={{ __html: alert.description }} />
        </div>
      </div>
      <NavLink
        to={alert.actionHref}
        className={`
          self-start sm:self-center px-gutter-md py-2 rounded-md font-label text-label-md shrink-0 shadow-sm
          ${isPrimary
            ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
            : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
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
    <section aria-labelledby="attention-heading" className="bg-light-surface-container-low border border-light-outline-variant rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-sm">
        <div>
          <h2 id="attention-heading" className="font-headline text-headline-md text-light-on-surface">
            Needs Family Attention
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Invitations never go out without your approval. Review pending items below.
          </p>
        </div>
      </div>

      <div className="divide-y divide-light-outline-variant bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
        {alerts.map((alert, index) => (
          <AlertItemComponent key={index} alert={alert} />
        ))}
      </div>
    </section>
  );
}