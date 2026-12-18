import React, { useMemo, useState } from 'react';

type MethodCategory =
  | 'Home Visit'
  | 'AI-Assisted Call'
  | 'Host Voice / Video'
  | 'Combined Methods';

type OutreachStatus = 'Scheduled' | 'Completed' | 'Script Needs Approval';

interface OutreachRecord {
  id: string;
  guestNames: string;
  relationship: string;
  address: string;
  language: string;
  methodCategory: MethodCategory;
  methodBadge: string;
  methodBadgeStyle: 'burgundy' | 'neutral';
  assignedOrOutcomeTitle: string;
  assignedOrOutcomeSub: string;
  outcomeTone: 'default' | 'success' | 'primary' | 'warning';
  aiDisclosureText: string;
  aiDisclosureBadge?: 'consented' | 'disclosed';
  remarks: string;
  status: OutreachStatus;
}

const INITIAL_RECORDS: OutreachRecord[] = [
  {
    id: 'vis-1',
    guestNames: 'Janab Tariq & Begum Farah Siddiqui',
    relationship: 'Chacha–Chachi',
    address: 'Banjara Hills, Hyderabad',
    language: 'Urdu (اردو)',
    methodCategory: 'Combined Methods',
    methodBadge: 'Home Visit + Digital Card',
    methodBadgeStyle: 'burgundy',
    assignedOrOutcomeTitle: 'Rep: Imran Mirza',
    assignedOrOutcomeSub: 'Scheduled · 18 Jan, 5:00 PM',
    outcomeTone: 'default',
    aiDisclosureText: 'Not applicable (In-person)',
    remarks: 'Delivering printed card & sweets',
    status: 'Scheduled',
  },
  {
    id: 'vis-2',
    guestNames: 'Sardar Harpreet & Smt. Gurpreet Gill',
    relationship: 'Family Friends',
    address: 'Sector 17, Chandigarh',
    language: 'Punjabi (ਪੰਜਾਬੀ)',
    methodCategory: 'Combined Methods',
    methodBadge: 'AI Call + Printed Card',
    methodBadgeStyle: 'neutral',
    assignedOrOutcomeTitle: 'Connected · Confirmed',
    assignedOrOutcomeSub: '12 Jan, 11:20 AM',
    outcomeTone: 'success',
    aiDisclosureText: 'Disclosed & Consented',
    aiDisclosureBadge: 'consented',
    remarks: 'Requested WhatsApp location pin',
    status: 'Completed',
  },
  {
    id: 'vis-3',
    guestNames: 'Mr. Thomas & Mrs. Mary Kurian',
    relationship: 'Family Friends',
    address: 'Indiranagar, Bengaluru',
    language: 'English',
    methodCategory: 'Host Voice / Video',
    methodBadge: 'Host Video + WhatsApp',
    methodBadgeStyle: 'neutral',
    assignedOrOutcomeTitle: 'Script Approved',
    assignedOrOutcomeSub: 'Ready in Approval queue',
    outcomeTone: 'primary',
    aiDisclosureText: 'Host-recorded video',
    remarks: 'Personal greeting by Zoya',
    status: 'Completed',
  },
  {
    id: 'vis-4',
    guestNames: 'Shri Rajeshwar & Smt. Kamla Kapoor',
    relationship: 'Mama–Mami',
    address: 'Civil Lines, New Delhi',
    language: 'Hindi (हिन्दी)',
    methodCategory: 'AI-Assisted Call',
    methodBadge: 'AI-Assisted Call',
    methodBadgeStyle: 'neutral',
    assignedOrOutcomeTitle: 'Awaiting Script Approval',
    assignedOrOutcomeSub: 'Drafted in Hindi',
    outcomeTone: 'warning',
    aiDisclosureText: 'Disclosure Included',
    aiDisclosureBadge: 'disclosed',
    remarks: 'Review script below',
    status: 'Script Needs Approval',
  },
];

export function PersonalVisitsCallsPage() {
  const [records, setRecords] = useState<OutreachRecord[]>(INITIAL_RECORDS);
  const [searchQuery, setSearchQuery] = useState('');
  const [methodFilter, setMethodFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const [scriptApproved, setScriptApproved] = useState(false);
  const [scriptText, setScriptText] = useState(
    '"Namaste Rajeshwar Mama Ji, this is an AI-assisted courtesy invitation call on behalf of the Mirza & Qureshi families. With your permission, may I share the dates and venue for Zoya and Farhan\'s celebrations in Hyderabad?"'
  );
  const [editingScript, setEditingScript] = useState(false);

  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [newGuest, setNewGuest] = useState('');
  const [newRelationship, setNewRelationship] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newLanguage, setNewLanguage] = useState('English');
  const [newRep, setNewRep] = useState('');
  const [newRemarks, setNewRemarks] = useState('');

  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((r) => {
      const matchesQuery =
        !q ||
        r.guestNames.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q) ||
        r.assignedOrOutcomeTitle.toLowerCase().includes(q) ||
        r.relationship.toLowerCase().includes(q);
      const matchesMethod = methodFilter === 'ALL' || r.methodCategory === methodFilter;
      const matchesStatus = statusFilter === 'ALL' || r.status === statusFilter;
      return matchesQuery && matchesMethod && matchesStatus;
    });
  }, [records, searchQuery, methodFilter, statusFilter]);

  const handleAssignVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuest.trim()) return;

    const created: OutreachRecord = {
      id: `vis-${Date.now()}`,
      guestNames: newGuest.trim(),
      relationship: newRelationship.trim() || 'Family',
      address: newAddress.trim() || 'Hyderabad',
      language: newLanguage,
      methodCategory: 'Home Visit',
      methodBadge: 'Home Visit',
      methodBadgeStyle: 'burgundy',
      assignedOrOutcomeTitle: newRep.trim() ? `Rep: ${newRep.trim()}` : 'Rep: Assigned',
      assignedOrOutcomeSub: 'Scheduled · Upcoming',
      outcomeTone: 'default',
      aiDisclosureText: 'Not applicable (In-person)',
      remarks: newRemarks.trim() || 'Personal invitation visit scheduled',
      status: 'Scheduled',
    };

    setRecords((prev) => [created, ...prev]);
    setNewGuest('');
    setNewRelationship('');
    setNewAddress('');
    setNewRep('');
    setNewRemarks('');
    setAssignModalOpen(false);
    notify(`Assigned home visit for ${created.guestNames}.`);
  };

  const handleApproveScript = () => {
    setScriptApproved(true);
    setEditingScript(false);
    setRecords((prev) =>
      prev.map((r) =>
        r.id === 'vis-4'
          ? {
              ...r,
              status: 'Scheduled',
              outcomeTone: 'primary',
              assignedOrOutcomeTitle: 'Script Approved',
              assignedOrOutcomeSub: 'Ready for AI call queue',
              remarks: 'Script approved for call',
            }
          : r
      )
    );
    notify('AI call script approved and queued.');
  };

  const getOutcomeColor = (tone: OutreachRecord['outcomeTone']) => {
    switch (tone) {
      case 'success':
        return 'text-emerald-700 dark:text-emerald-400';
      case 'primary':
        return 'text-[#4A1525] dark:text-rose-300';
      case 'warning':
        return 'text-amber-800 dark:text-amber-400';
      default:
        return 'text-[#2A0E19] dark:text-[#FAF2EC]';
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] px-6 py-7 font-['Lato',sans-serif] text-[#24141B] dark:bg-[#140D11] dark:text-[#F5ECE4]">
      <div className="mx-auto flex max-w-6xl flex-col gap-5">
        {/* Page Header */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E4DDD2] bg-gradient-to-r from-[#F3ECE1] via-[#FAF7F2] to-[#EFE6D8] px-6 py-5 shadow-xs dark:border-[#3C2832] dark:from-[#2A1720] dark:via-[#21151B] dark:to-[#1B1217] sm:flex-row sm:items-center">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[#4A1525] px-3 py-1 font-semibold text-[#FDF9F4]">
                Zoya &amp; Farhan&apos;s Nikah &amp; Walima
              </span>
              <span className="font-medium text-[#6B5860] dark:text-[#D8C7CE]">
                Guest-wise outreach coordination
              </span>
            </div>
            <h1 className="font-['Yrsa',serif] text-3xl font-bold tracking-tight text-[#2A0E19] dark:text-[#FAF2EC]">
              Personal Visits &amp; Invitation Calls
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => notify('Host voice note recorder ready (demo mode).')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2 text-xs font-bold text-[#3B1E32] shadow-xs transition hover:bg-[#FCF9F4] dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#FAF2EC] dark:hover:bg-[#38252E]"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mic
              </span>
              <span>Record Host Voice Note</span>
            </button>

            <button
              type="button"
              onClick={() => setAssignModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#4A1525] px-4 py-2 text-xs font-bold text-[#FDF9F4] shadow-sm transition hover:bg-[#380F1C]"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person_pin_circle
              </span>
              <span>Assign Home Visit</span>
            </button>
          </div>
        </section>

        {toast && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-xs font-semibold text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/60 dark:text-emerald-200">
            {toast}
          </div>
        )}

        {/* Summary Cards */}
        <section
          aria-label="Outreach method summary"
          className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <article className="flex h-full flex-col justify-between gap-1 rounded-2xl border border-[#E4DDD2] border-t-4 border-t-emerald-700 bg-[#FAF8F5] p-5 shadow-xs transition hover:shadow-sm dark:border-[#3C2832] dark:border-t-emerald-500 dark:bg-[#21161C]">
            <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400">
              Personal Home Visits
            </span>
            <p className="font-['Yrsa',serif] text-2xl font-bold tabular-nums text-[#2A0E19] dark:text-[#FAF2EC]">
              {18 + Math.max(0, records.length - INITIAL_RECORDS.length)} Households
            </p>
            <p className="text-xs text-[#6B5860] dark:text-[#D8C7CE]">
              6 completed · 12 scheduled
            </p>
          </article>

          <article className="flex h-full flex-col justify-between gap-1 rounded-2xl border border-[#E4DDD2] border-t-4 border-t-[#8A6A38] bg-[#FAF8F5] p-5 shadow-xs transition hover:shadow-sm dark:border-[#3C2832] dark:border-t-amber-500 dark:bg-[#21161C]">
            <span className="text-xs font-bold text-[#8A6A38] dark:text-amber-300">
              AI-Assisted Calls
            </span>
            <p className="font-['Yrsa',serif] text-2xl font-bold tabular-nums text-[#2A0E19] dark:text-[#FAF2EC]">
              24 Households
            </p>
            <p className="text-xs text-[#6B5860] dark:text-[#D8C7CE]">
              100% with AI disclosure
            </p>
          </article>

          <article className="flex h-full flex-col justify-between gap-1 rounded-2xl border border-[#E4DDD2] border-t-4 border-t-[#4A1525] bg-[#FAF8F5] p-5 shadow-xs transition hover:shadow-sm dark:border-[#3C2832] dark:border-t-rose-400 dark:bg-[#21161C]">
            <span className="text-xs font-bold text-[#4A1525] dark:text-rose-300">
              Host Voice / Video
            </span>
            <p className="font-['Yrsa',serif] text-2xl font-bold tabular-nums text-[#2A0E19] dark:text-[#FAF2EC]">
              15 Households
            </p>
            <p className="text-xs text-[#6B5860] dark:text-[#D8C7CE]">
              Personal clips attached
            </p>
          </article>

          <article className="flex h-full flex-col justify-between gap-1 rounded-2xl border border-[#E4DDD2] border-t-4 border-t-[#3B1E32] bg-[#FAF8F5] p-5 shadow-xs transition hover:shadow-sm dark:border-[#3C2832] dark:border-t-purple-400 dark:bg-[#21161C]">
            <span className="text-xs font-bold text-[#3B1E32] dark:text-purple-300">
              Combined Methods
            </span>
            <p className="font-['Yrsa',serif] text-2xl font-bold tabular-nums text-[#2A0E19] dark:text-[#FAF2EC]">
              12 Households
            </p>
            <p className="text-xs text-[#6B5860] dark:text-[#D8C7CE]">
              Visit or Call + Digital Card
            </p>
          </article>
        </section>

        {/* Filter Bar */}
        <section
          aria-label="Filter visits and calls"
          className="grid grid-cols-1 items-end gap-3 rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] p-4 shadow-xs dark:border-[#3C2832] dark:bg-[#1B1217] md:grid-cols-12"
        >
          <div className="md:col-span-5">
            <label className="flex w-full flex-col gap-1">
              <span className="text-xs font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                Search guest or representative
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined pointer-events-none absolute left-3 text-[18px] text-[#6B5860] dark:text-[#B4A0A9]"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Guest name, city, or team member..."
                  className="w-full rounded-xl border border-[#DFD4C5] bg-white py-2 pr-3.5 pl-9 text-xs text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
                />
              </div>
            </label>
          </div>

          <div className="md:col-span-4">
            <label className="flex w-full flex-col gap-1">
              <span className="text-xs font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                Invitation method
              </span>
              <select
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3 py-2 text-xs font-medium text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
              >
                <option value="ALL">All Personal Methods</option>
                <option value="Home Visit">Home Visit</option>
                <option value="AI-Assisted Call">AI-Assisted Call</option>
                <option value="Host Voice / Video">Host Voice / Video</option>
                <option value="Combined Methods">Combined Methods</option>
              </select>
            </label>
          </div>

          <div className="md:col-span-3">
            <label className="flex w-full flex-col gap-1">
              <span className="text-xs font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                Status
              </span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3 py-2 text-xs font-medium text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
              >
                <option value="ALL">All Statuses</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Completed">Completed</option>
                <option value="Script Needs Approval">Script Needs Approval</option>
              </select>
            </label>
          </div>
        </section>

        {/* Coordination Table */}
        <section aria-label="Visits and calls table">
          <div className="w-full overflow-x-auto rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] shadow-xs dark:border-[#3C2832] dark:bg-[#21161C]">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead className="border-b border-[#E4DDD2] bg-[#F3ECE1] dark:border-[#3C2832] dark:bg-[#1B1217]">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold text-[#4A353E] dark:text-[#D8C7CE]"
                  >
                    Guest &amp; Relationship
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold text-[#4A353E] dark:text-[#D8C7CE]"
                  >
                    Address &amp; Language
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold text-[#4A353E] dark:text-[#D8C7CE]"
                  >
                    Selected Method(s)
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold text-[#4A353E] dark:text-[#D8C7CE]"
                  >
                    Assigned / Outcome
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold text-[#4A353E] dark:text-[#D8C7CE]"
                  >
                    AI Disclosure &amp; Consent
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-xs font-bold text-[#4A353E] dark:text-[#D8C7CE]"
                  >
                    Remarks
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DDD2] dark:divide-[#3C2832]">
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-xs text-[#6B5860] dark:text-[#D8C7CE]"
                    >
                      No households match your current filters.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((row) => (
                    <tr
                      key={row.id}
                      className="transition hover:bg-[#FCF9F4] dark:hover:bg-[#2A1C23]/60"
                    >
                      <td className="px-4 py-3.5">
                        <p className="text-sm font-bold text-[#2A0E19] dark:text-[#FAF2EC]">
                          {row.guestNames}
                        </p>
                        <p className="text-xs text-[#6B5860] dark:text-[#D8C7CE]">
                          {row.relationship}
                        </p>
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="text-xs text-[#24141B] dark:text-[#F5ECE4]">
                          {row.address}
                        </p>
                        <p className="text-[11px] font-bold text-[#6B5860] dark:text-[#B4A0A9]">
                          {row.language}
                        </p>
                      </td>

                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            row.methodBadgeStyle === 'burgundy'
                              ? 'bg-[#4A1525] text-[#FDF9F4]'
                              : 'border border-[#E2D8CA] bg-white text-[#3B1E32] dark:border-[#4D3540] dark:bg-[#2D1F26] dark:text-[#F2E6DC]'
                          }`}
                        >
                          {row.methodBadge}
                        </span>
                      </td>

                      <td className="px-4 py-3.5">
                        <p
                          className={`text-xs font-bold ${getOutcomeColor(
                            row.outcomeTone
                          )}`}
                        >
                          {row.assignedOrOutcomeTitle}
                        </p>
                        <p className="text-xs text-[#6B5860] dark:text-[#D8C7CE]">
                          {row.assignedOrOutcomeSub}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 text-xs text-[#5E4952] dark:text-[#D8C7CE]">
                        {row.aiDisclosureBadge === 'consented' ? (
                          <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                            {row.aiDisclosureText}
                          </span>
                        ) : row.aiDisclosureBadge === 'disclosed' ? (
                          <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                            {row.aiDisclosureText}
                          </span>
                        ) : (
                          row.aiDisclosureText
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-xs text-[#5E4952] dark:text-[#D8C7CE]">
                        {row.remarks}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* AI Call Script & Transparent Disclosure Review */}
        <section
          aria-labelledby="script-review-heading"
          className="flex flex-col gap-3.5 rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] p-6 shadow-xs dark:border-[#3C2832] dark:bg-[#21161C]"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="script-review-heading"
                  className="font-['Yrsa',serif] text-xl font-bold text-[#2A0E19] dark:text-[#FAF2EC]"
                >
                  AI-Assisted Call Script &amp; Disclosure Review
                </h2>
                {scriptApproved && (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    Approved
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-[#6B5860] dark:text-[#D8C7CE]">
                Every AI-assisted call clearly discloses that it is an automated call on behalf of the host family and asks for consent before continuing.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setEditingScript((prev) => !prev)}
                className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2 text-xs font-bold text-[#3B1E32] shadow-xs transition hover:bg-[#FCF9F4] dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#FAF2EC]"
              >
                {editingScript ? 'Done Editing' : 'Edit Script'}
              </button>
              <button
                type="button"
                onClick={handleApproveScript}
                className="cursor-pointer rounded-xl bg-[#4A1525] px-4 py-2 text-xs font-bold text-[#FDF9F4] shadow-xs transition hover:bg-[#380F1C]"
              >
                {scriptApproved ? 'Script Approved' : 'Approve Script for Call'}
              </button>
            </div>
          </div>

          {editingScript ? (
            <textarea
              rows={3}
              value={scriptText}
              onChange={(e) => setScriptText(e.target.value)}
              className="w-full rounded-xl border border-[#DFD4C5] bg-white p-3.5 text-xs leading-relaxed text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
            />
          ) : (
            <div className="rounded-xl border border-[#E2D8CA] bg-white p-4 text-xs leading-relaxed text-[#24141B] dark:border-[#3C2832] dark:bg-[#1B1217] dark:text-[#F5ECE4]">
              {scriptText}
            </div>
          )}
        </section>
      </div>

      {/* Assign Home Visit Modal */}
      {assignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D202B]/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] p-6 shadow-lg dark:border-[#3C2832] dark:bg-[#21161C]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-['Yrsa',serif] text-2xl font-bold text-[#2A0E19] dark:text-[#FAF2EC]">
                Assign Personal Home Visit
              </h2>
              <button
                type="button"
                onClick={() => setAssignModalOpen(false)}
                className="cursor-pointer rounded-lg px-2 py-1 text-xs font-bold text-[#6B5860] hover:bg-[#F3ECE1] dark:text-[#D8C7CE]"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleAssignVisitSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="mb-1 block font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                  Guest / Household Names
                </label>
                <input
                  required
                  value={newGuest}
                  onChange={(e) => setNewGuest(e.target.value)}
                  placeholder="e.g., Dr. Arvind & Smt. Kavita Rao"
                  className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                    Relationship
                  </label>
                  <input
                    value={newRelationship}
                    onChange={(e) => setNewRelationship(e.target.value)}
                    placeholder="e.g., Uncle & Aunt"
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                    Preferred Language
                  </label>
                  <input
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    placeholder="e.g., Telugu (తెలుగు)"
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                    Area &amp; City
                  </label>
                  <input
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="e.g., Jubilee Hills, Hyderabad"
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                    Family Representative
                  </label>
                  <input
                    value={newRep}
                    onChange={(e) => setNewRep(e.target.value)}
                    placeholder="e.g., Farhan Mirza"
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-[#4A353E] dark:text-[#FAF2EC]">
                  Remarks / Notes
                </label>
                <input
                  value={newRemarks}
                  onChange={(e) => setNewRemarks(e.target.value)}
                  placeholder="e.g., Carry printed invitation box & sweets"
                  className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-[#24141B] focus:border-[#8A6A38] focus:outline-none dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#F5ECE4]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAssignModalOpen(false)}
                  className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-4 py-2 font-bold text-[#3B1E32] dark:border-[#4D3540] dark:bg-[#2A1C23] dark:text-[#FAF2EC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-[#4A1525] px-4 py-2 font-bold text-[#FDF9F4] hover:bg-[#380F1C]"
                >
                  Save Visit Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}