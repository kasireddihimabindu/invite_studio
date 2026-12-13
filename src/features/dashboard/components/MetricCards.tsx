/* ========================================
   INVITE STUDIO — Metric Cards
   ======================================== */

interface MetricCardProps {
  label: string;
  value: string;
  subtitle: string;
  icon: string;
  tone: 'plum' | 'emerald' | 'amber';
}

const toneStyles = {
  plum: {
    iconBg: '#F5EBF5',
    iconColor: '#4B164C',
    borderTop: '#4B164C',
  },
  emerald: {
    iconBg: '#D5F5EA',
    iconColor: '#084031',
    borderTop: '#0F6B54',
  },
  amber: {
    iconBg: '#FFF0D1',
    iconColor: '#5C3500',
    borderTop: '#9A5B00',
  },
};

function MetricCard({ label, value, subtitle, icon, tone }: MetricCardProps) {
  const style = toneStyles[tone];
  return (
    <article
      className="h-full bg-white border border-[#E8DCD6] rounded-lg p-gutter-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-state-change flex flex-col justify-between gap-gutter-sm"
      style={{ borderTop: `3px solid ${style.borderTop}` }}
    >
      <div className="flex items-center justify-between">
        <span className="font-label text-label-md text-light-on-surface-variant">{label}</span>
        <span
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ backgroundColor: style.iconBg, color: style.iconColor }}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {icon}
          </span>
        </span>
      </div>
      <p className="font-headline text-headline-md text-light-on-surface tabular-nums">{value}</p>
      <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>
    </article>
  );
}

export function MetricCards({ eventCount = 3 }: { eventCount?: number }) {
  const metrics: MetricCardProps[] = [
    {
      label: 'Active Celebrations',
      value: `${eventCount} Events`,
      subtitle: 'Across multiple cities',
      icon: 'event_available',
      tone: 'plum',
    },
    {
      label: 'Total Households',
      value: '254 Families',
      subtitle: '548 individual guests',
      icon: 'home_work',
      tone: 'plum',
    },
    {
      label: 'Approved & Sent',
      value: '198 / 254',
      subtitle: '78% invitations delivered',
      icon: 'verified',
      tone: 'emerald',
    },
    {
      label: 'Personal Home Visits',
      value: '18 Scheduled',
      subtitle: '6 pending this week',
      icon: 'directions_walk',
      tone: 'amber',
    },
  ];

  return (
    <section
      aria-label="Invitation overview"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"
    >
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </section>
  );
}