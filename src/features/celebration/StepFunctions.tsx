import { useState } from 'react';
import { type CelebrationFunction } from './types';

const DIRECTION_PRESETS = [
  'Enter through Gate 2.',
  'Third floor, Flat 302.',
  'Use the entrance beside the temple.',
  'Call the host upon arrival.',
];

interface Props {
  eventTitle: string;
  functions: CelebrationFunction[];
  onChangeFunctions: (next: CelebrationFunction[]) => void;
  onBack: () => void;
  onNext: () => void;
}

export function StepFunctions({
  eventTitle,
  functions,
  onChangeFunctions,
  onBack,
  onNext,
}: Props) {
  const [editingFn, setEditingFn] = useState<CelebrationFunction | null>(null);

  function handleDelete(id: string) {
    onChangeFunctions(functions.filter((fn) => fn.id !== id));
  }

  function handleSaveFunction(updated: CelebrationFunction) {
    const exists = functions.some((fn) => fn.id === updated.id);
    const next = exists
      ? functions.map((fn) => (fn.id === updated.id ? updated : fn))
      : [...functions, updated];
    onChangeFunctions(next);
    setEditingFn(null);
  }

  function handleAddNew() {
    setEditingFn({
      id: crypto.randomUUID(),
      name: '',
      category: 'Religious Ceremony (Puja, Nikah, Mass, Anand Karaj)',
      description: '',
      date: '2027-02-15',
      startTime: '11:30',
      endTime: '14:30',
      timeZone: 'Asia/Kolkata - IST (UTC+05:30)',
      venueMode: 'search_location',
      venueName: '',
      houseOrPlot: '',
      floorNumber: '',
      buildingOrComplex: '',
      streetOrRoad: '',
      areaOrLocality: '',
      landmark: '',
      city: 'Hyderabad',
      district: '',
      state: 'Telangana',
      pinCode: '',
      country: 'India',
      directions: '',
      mapPinAttached: false,
      traditionDetails: '',
      preferredLanguage: 'English + Urdu (اردو)',
      dressCode: 'Festive Traditional / Pastel',
      guestInstructions: '',
      notesForInvitees: '',
    });
  }

  const cities = Array.from(new Set(functions.map((f) => f.city).filter(Boolean)));

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#2D0E2E]">
            Functions &amp; Ceremonies
          </h2>
          <p className="mt-1 text-sm text-[#6E5668]">
            Add religious, cultural, or secular gatherings under one celebration—each with its own date, time, and venue.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddNew}
          className="rounded-xl bg-gradient-to-r from-[#4B164C] to-[#84264F] px-4 py-2 text-sm font-semibold text-white shadow-xs hover:opacity-95"
        >
          + Add Function
        </button>
      </div>

      {/* Plum & Gold Summary Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5C9A8] bg-gradient-to-r from-[#F8EEF2] via-[#FDF6EC] to-[#F6E9F0] px-4 py-3.5">
        <div className="text-sm font-semibold text-[#4B164C]">
          Celebration Summary · {eventTitle || 'Untitled Celebration'}{' '}
          <span className="ml-2 text-xs font-normal text-[#6E5668]">
            {functions.length} functions saved · {cities.length || 1} city (
            {cities.join(', ') || 'TBD'})
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {functions.map((fn) => (
            <span
              key={fn.id}
              className="rounded-full border border-[#DFCED8] bg-white px-3 py-1 text-xs font-medium text-[#4B164C]"
            >
              {fn.name || 'Untitled Function'}
            </span>
          ))}
        </div>
      </div>

      {/* Function Cards */}
      <div className="space-y-4">
        {functions.map((fn) => (
          <div
            key={fn.id}
            className="rounded-2xl border border-[#EADCE4] bg-[#FFFDF9] p-5 shadow-2xs"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-[#2D0E2E]">{fn.name}</h3>
                  <span className="rounded-full bg-[#F8EEF2] px-2.5 py-0.5 text-xs font-medium text-[#84264F]">
                    {fn.category}
                  </span>
                </div>
                <div className="mt-1.5 text-xs text-[#6E5668]">
                  {fn.date} · {fn.startTime} – {fn.endTime}
                </div>
                <div className="mt-2 text-sm font-semibold text-[#2D0E2E]">{fn.venueName}</div>
                <div className="text-xs text-[#6E5668]">
                  {[
                    fn.houseOrPlot,
                    fn.buildingOrComplex,
                    fn.streetOrRoad,
                    fn.areaOrLocality,
                    fn.landmark,
                    fn.city,
                    fn.state,
                    fn.pinCode,
                    fn.country,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </div>
                {fn.directions && (
                  <div className="mt-1.5 text-xs font-medium text-[#84264F]">
                    Directions: {fn.directions}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingFn({ ...fn })}
                  className="rounded-xl border border-[#DFCED8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#4B164C] hover:bg-[#F8EEF2]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(fn.id)}
                  className="rounded-xl bg-[#FCE8EE] px-3.5 py-1.5 text-xs font-medium text-[#9F1D48] hover:bg-[#F8D6E0]"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit / Add Function Modal */}
      {editingFn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D0E2E]/50 p-4">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#EADCE4] bg-[#FFFDF9] p-6 shadow-xl space-y-6">
            <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-[#4B164C] to-[#84264F] px-5 py-4 text-white">
              <div>
                <h3 className="text-lg font-bold">
                  Edit Function: {editingFn.name || 'New Function'}
                </h3>
                <p className="text-xs text-[#F3CF85]">
                  Fields marked with * are mandatory. Changes update the celebration summary immediately upon saving.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingFn(null)}
                className="rounded-lg px-2.5 py-1 text-sm text-white/80 hover:bg-white/15 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Basic Details */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Function name *</span>
                <input
                  type="text"
                  required
                  value={editingFn.name}
                  onChange={(e) => setEditingFn({ ...editingFn, name: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Function category *</span>
                <input
                  type="text"
                  value={editingFn.category}
                  onChange={(e) => setEditingFn({ ...editingFn, category: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
                />
              </label>

              <label className="block space-y-1 md:col-span-2">
                <span className="text-xs font-medium text-[#4B164C]">
                  Description or special instructions
                </span>
                <textarea
                  rows={2}
                  value={editingFn.description}
                  onChange={(e) => setEditingFn({ ...editingFn, description: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
                />
              </label>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Function date *</span>
                <input
                  type="date"
                  value={editingFn.date}
                  onChange={(e) => setEditingFn({ ...editingFn, date: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Start time *</span>
                <input
                  type="time"
                  value={editingFn.startTime}
                  onChange={(e) => setEditingFn({ ...editingFn, startTime: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">End time *</span>
                <input
                  type="time"
                  value={editingFn.endTime}
                  onChange={(e) => setEditingFn({ ...editingFn, endTime: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Time zone</span>
                <input
                  type="text"
                  value={editingFn.timeZone}
                  onChange={(e) => setEditingFn({ ...editingFn, timeZone: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3 py-2 text-xs text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
                />
              </label>
            </div>

            {/* Venue & Address Breakdown */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">
                  Venue or building name (optional)
                </span>
                <input
                  type="text"
                  value={editingFn.venueName}
                  onChange={(e) => setEditingFn({ ...editingFn, venueName: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">
                  House / Flat / Plot number
                </span>
                <input
                  type="text"
                  value={editingFn.houseOrPlot}
                  onChange={(e) => setEditingFn({ ...editingFn, houseOrPlot: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">
                  Building, apartment or complex name
                </span>
                <input
                  type="text"
                  value={editingFn.buildingOrComplex}
                  onChange={(e) =>
                    setEditingFn({ ...editingFn, buildingOrComplex: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Street or road</span>
                <input
                  type="text"
                  value={editingFn.streetOrRoad}
                  onChange={(e) => setEditingFn({ ...editingFn, streetOrRoad: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Area / Locality</span>
                <input
                  type="text"
                  value={editingFn.areaOrLocality}
                  onChange={(e) => setEditingFn({ ...editingFn, areaOrLocality: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Landmark (optional)</span>
                <input
                  type="text"
                  value={editingFn.landmark}
                  onChange={(e) => setEditingFn({ ...editingFn, landmark: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">City *</span>
                <input
                  type="text"
                  required
                  value={editingFn.city}
                  onChange={(e) => setEditingFn({ ...editingFn, city: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">PIN code</span>
                <input
                  type="text"
                  value={editingFn.pinCode}
                  onChange={(e) => setEditingFn({ ...editingFn, pinCode: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
            </div>

            {/* Directions + Quick Chips */}
            <div className="space-y-2">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">
                  Additional directions or arrival instructions (optional)
                </span>
                <textarea
                  rows={2}
                  value={editingFn.directions}
                  onChange={(e) => setEditingFn({ ...editingFn, directions: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <div className="flex flex-wrap gap-1.5">
                {DIRECTION_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() =>
                      setEditingFn({
                        ...editingFn,
                        directions: editingFn.directions
                          ? `${editingFn.directions} ${preset}`
                          : preset,
                      })
                    }
                    className="rounded-full border border-[#DFCED8] bg-[#F8EEF2] px-3 py-1 text-xs font-medium text-[#4B164C] hover:bg-[#EFE0E8]"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Ceremony & Guest Details */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">
                  Tradition / ceremony details (optional)
                </span>
                <input
                  type="text"
                  value={editingFn.traditionDetails}
                  onChange={(e) =>
                    setEditingFn({ ...editingFn, traditionDetails: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Preferred language</span>
                <input
                  type="text"
                  value={editingFn.preferredLanguage}
                  onChange={(e) =>
                    setEditingFn({ ...editingFn, preferredLanguage: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#4B164C]">Dress code (optional)</span>
                <input
                  type="text"
                  value={editingFn.dressCode}
                  onChange={(e) => setEditingFn({ ...editingFn, dressCode: e.target.value })}
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1 md:col-span-3">
                <span className="text-xs font-medium text-[#4B164C]">Special guest instructions</span>
                <input
                  type="text"
                  value={editingFn.guestInstructions}
                  onChange={(e) =>
                    setEditingFn({ ...editingFn, guestInstructions: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
              <label className="block space-y-1 md:col-span-3">
                <span className="text-xs font-medium text-[#4B164C]">Notes for invitees</span>
                <textarea
                  rows={2}
                  value={editingFn.notesForInvitees}
                  onChange={(e) =>
                    setEditingFn({ ...editingFn, notesForInvitees: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E]"
                />
              </label>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#EADCE4] pt-4">
              <button
                type="button"
                onClick={() => setEditingFn(null)}
                className="rounded-xl border border-[#DFCED8] bg-white px-4 py-2 text-sm font-medium text-[#4B164C] hover:bg-[#F8EEF2]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleSaveFunction(editingFn)}
                className="rounded-xl bg-gradient-to-r from-[#4B164C] to-[#84264F] px-5 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                ✓ Save Function
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-[#DFCED8] bg-white px-4 py-2 text-sm font-medium text-[#4B164C] hover:bg-[#F8EEF2]"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={onNext}
          className="rounded-xl bg-gradient-to-r from-[#4B164C] to-[#84264F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:opacity-95"
        >
          Continue to Wording →
        </button>
      </div>
    </section>
  );
}