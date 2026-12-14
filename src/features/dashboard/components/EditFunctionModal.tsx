import { useEffect, useState } from 'react';
import { type CelebrationFunction } from '../../celebration/types';
import { VenueLocationSection } from './VenueLocationSection';

const DIRECTION_PRESETS = [
  'Enter through Gate 2.',
  'Third floor, Flat 302.',
  'Use the entrance beside the temple.',
  'Call the host upon arrival.',
];

interface EditFunctionModalProps {
  functionItem: CelebrationFunction | null;
  onClose: () => void;
  onSave: (updated: CelebrationFunction) => void;
}

export function EditFunctionModal({
  functionItem,
  onClose,
  onSave,
}: EditFunctionModalProps) {
  const [draft, setDraft] = useState<CelebrationFunction | null>(functionItem);

  useEffect(() => {
    setDraft(functionItem ? { ...functionItem } : null);
  }, [functionItem]);

  if (!draft) return null;

  const inputClass =
    'w-full rounded-xl border border-[#4B164C]/15 bg-white px-3.5 py-2.5 text-sm text-[#240B24] placeholder:text-[#8E768A] transition focus:border-[#4B164C] focus:ring-2 focus:ring-[#4B164C]/10 focus:outline-none';
  const labelClass = 'block space-y-1.5';
  const labelTextClass = 'text-xs font-semibold tracking-wide text-[#4B164C]';

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    onSave(draft);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#240B24]/55 p-4 backdrop-blur-xs">
      <form
        onSubmit={handleSubmit}
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#4B164C]/15 bg-[#FAF7F2] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between bg-gradient-to-r from-[#4B164C] to-[#84264F] px-6 py-4 text-white">
          <div>
            <h3 className="font-serif text-lg font-bold tracking-tight">
              Edit Function: {draft.name || 'New Function'}
            </h3>
            <p className="text-xs text-[#F3CF85]">
              Fields marked with * are mandatory. Changes update the celebration summary immediately upon saving.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm text-white transition hover:bg-white/20"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* 1. Basic Details */}
          <div className="rounded-2xl border border-[#4B164C]/10 bg-white p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#84264F]">
              Basic Details
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className={labelClass}>
                <span className={labelTextClass}>Function name *</span>
                <input
                  type="text"
                  required
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                <span className={labelTextClass}>Function category *</span>
                <input
                  type="text"
                  required
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={`${labelClass} md:col-span-2`}>
                <span className={labelTextClass}>Description or special instructions</span>
                <textarea
                  rows={2}
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  className={inputClass}
                />
              </label>
            </div>
          </div>

          {/* 2. Date & Time */}
          <div className="rounded-2xl border border-[#4B164C]/10 bg-white p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#84264F]">
              Date &amp; Time
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className={labelClass}>
                <span className={labelTextClass}>Function date *</span>
                <input
                  type="date"
                  required
                  value={draft.date}
                  onChange={(e) => setDraft({ ...draft, date: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                <span className={labelTextClass}>Start time *</span>
                <input
                  type="time"
                  required
                  value={draft.startTime}
                  onChange={(e) => setDraft({ ...draft, startTime: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                <span className={labelTextClass}>End time *</span>
                <input
                  type="time"
                  required
                  value={draft.endTime}
                  onChange={(e) => setDraft({ ...draft, endTime: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                <span className={labelTextClass}>Time zone</span>
                <input
                  type="text"
                  value={draft.timeZone}
                  onChange={(e) => setDraft({ ...draft, timeZone: e.target.value })}
                  className={inputClass}
                />
              </label>
            </div>
          </div>

          {/* 3. Venue, Google Maps Link / Search & Address */}
          <VenueLocationSection fn={draft} onChange={setDraft} />

          

          {/* 4. Ceremony & Guest Details */}
          <div className="rounded-2xl border border-[#4B164C]/10 bg-white p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#84264F]">
              Ceremony &amp; Guest Details
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <label className={labelClass}>
                <span className={labelTextClass}>Tradition / ceremony details</span>
                <input
                  type="text"
                  value={draft.traditionDetails}
                  onChange={(e) => setDraft({ ...draft, traditionDetails: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                <span className={labelTextClass}>Preferred language</span>
                <input
                  type="text"
                  value={draft.preferredLanguage}
                  onChange={(e) => setDraft({ ...draft, preferredLanguage: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={labelClass}>
                <span className={labelTextClass}>Dress code</span>
                <input
                  type="text"
                  value={draft.dressCode}
                  onChange={(e) => setDraft({ ...draft, dressCode: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={`${labelClass} md:col-span-3`}>
                <span className={labelTextClass}>Special guest instructions</span>
                <input
                  type="text"
                  value={draft.guestInstructions}
                  onChange={(e) => setDraft({ ...draft, guestInstructions: e.target.value })}
                  className={inputClass}
                />
              </label>

              <label className={`${labelClass} md:col-span-3`}>
                <span className={labelTextClass}>Notes for invitees</span>
                <textarea
                  rows={2}
                  value={draft.notesForInvitees}
                  onChange={(e) => setDraft({ ...draft, notesForInvitees: e.target.value })}
                  className={inputClass}
                />
              </label>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#4B164C]/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#4B164C] transition hover:bg-[#F8EEF2] sm:text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#4B164C] to-[#84264F] px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105 sm:text-sm"
            >
              ✓ Save Function
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}