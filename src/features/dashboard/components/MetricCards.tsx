/* ========================================
   INVITE STUDIO — Metric Cards
   ======================================== */

interface MetricCardProps {
  label: string;
  value: string;
  subtitle: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  borderTopColor: string;
}

function MetricCard({ label, value, subtitle, icon, iconBg, iconColor, borderTopColor }: MetricCardProps) {
  return (
    <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-state-change flex flex-col justify-between gap-gutter-sm" style={{ borderTop: `4px solid ${borderTopColor}` }}>
      <div className="flex items-center justify-between">
        <span className="font-label text-label-md text-light-on-surface-variant">{label}</span>
        <span className="w-9 h-9 rounded-full flex items-center justify-center" style={{ backgroundColor: iconBg, color: iconColor }}>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{icon}</span>
        </span>
      </div>
      <p className="font-headline text-headline-md text-light-on-surface tabular-nums">{value}</p>
      <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>
    </article>
  );
}

export function MetricCards() {
  const metrics = [
    {
      label: 'Active Celebrations',
      value: '3 Events',
      subtitle: '8 functions across 3 cities',
      icon: 'event_available',
      iconBg: 'var(--color-peacock-container)',
      iconColor: 'var(--color-on-peacock-container)',
      borderTopColor: 'var(--color-peacock)',
    },
    {
      label: 'Total Households',
      value: '254 Families',
      subtitle: '548 individual guests',
      icon: 'home_work',
      iconBg: 'var(--color-coral-container)',
      iconColor: 'var(--color-on-coral-container)',
      borderTopColor: 'var(--color-coral)',
    },
    {
      label: 'Approved &amp; Sent',
      value: '198 / 254',
      subtitle: '78% invitations delivered',
      icon: 'verified',
      iconBg: 'var(--color-emerald-container)',
      iconColor: 'var(--color-on-emerald-container)',
      borderTopColor: 'var(--color-emerald)',
    },
    {
      label: 'Personal Home Visits',
      value: '18 Scheduled',
      subtitle: '6 completed this week',
      icon: 'directions_walk',
      iconBg: 'var(--color-lavender-container)',
      iconColor: 'var(--color-on-lavender-container)',
      borderTopColor: 'var(--color-lavender)',
    },
  ];

  return (
    <section aria-label="Invitation overview" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </section>
  );
}