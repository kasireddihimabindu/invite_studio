import { useState } from 'react';
import { createCelebration } from './api';
import { StepEventStyle } from './StepEventStyle';
import { StepFunctions } from './StepFunctions';
import { StepWording } from './StepWording';
import { type CelebrationFormData } from './types';

const INITIAL_DATA: CelebrationFormData = {
  occasion: 'wedding',
  eventTitle: "Zoya & Farhan's Nikah & Walima",
  hostFamilyName: 'The Mirza & Qureshi Families',
  traditionStyle: 'Muslim Tradition',
  visualStyle: 'Traditional Heritage',
  languages: ['English', 'Urdu (اردو)'],
  functions: [
    {
      id: 'fn-1',
      name: 'Mehendi & Family Welcome',
      category: 'Cultural / Traditional',
      description: '',
      date: '2027-02-14',
      startTime: '16:00',
      endTime: '20:30',
      timeZone: 'Asia/Kolkata - IST (UTC+05:30)',
      venueMode: 'manual_address',
      venueName: 'Flat 302, Gulmohar Residency',
      houseOrPlot: 'Flat 302, 3rd Floor',
      floorNumber: '3rd Floor',
      buildingOrComplex: 'Gulmohar Residency',
      streetOrRoad: 'Road No. 12, Banjara Hills',
      areaOrLocality: 'Banjara Hills',
      landmark: 'Beside Sri Venkateswara Temple',
      city: 'Hyderabad',
      district: 'Hyderabad',
      state: 'Telangana',
      pinCode: '500034',
      country: 'India',
      directions: 'Third floor, Flat 302. Use the entrance beside the temple.',
      mapPinAttached: false,
      traditionDetails: '',
      preferredLanguage: 'English + Urdu (اردو)',
      dressCode: 'Festive Traditional',
      guestInstructions: '',
      notesForInvitees: '',
    },
    {
      id: 'fn-2',
      name: 'Nikah Ceremony',
      category: 'Religious Ceremony',
      description: 'Main wedding ceremony followed by traditional Hyderabadi lunch.',
      date: '2027-02-15',
      startTime: '11:30',
      endTime: '14:30',
      timeZone: 'Asia/Kolkata - IST (UTC+05:30)',
      venueMode: 'search_location',
      venueName: 'Chowmahalla Pavilion',
      houseOrPlot: '20-4-236',
      floorNumber: '',
      buildingOrComplex: 'Chowmahalla Complex',
      streetOrRoad: 'Motigalli Road',
      areaOrLocality: 'Khilwat',
      landmark: 'Near Charminar',
      city: 'Hyderabad',
      district: 'Hyderabad',
      state: 'Telangana',
      pinCode: '500002',
      country: 'India',
      directions: 'Enter through North Gate.',
      mapPinAttached: true,
      traditionDetails: 'Traditional Nikah followed by Dua',
      preferredLanguage: 'English + Urdu (اردو)',
      dressCode: 'Festive Traditional / Pastel',
      guestInstructions: 'Valet parking at North Gate; elevator access available for elders.',
      notesForInvitees: 'Lunch will be served at 1:00 PM in the Courtyard Pavilion.',
    },
    {
      id: 'fn-3',
      name: 'Walima Reception',
      category: 'Reception / Dinner',
      description: '',
      date: '2027-02-16',
      startTime: '19:30',
      endTime: '23:00',
      timeZone: 'Asia/Kolkata - IST (UTC+05:30)',
      venueMode: 'search_location',
      venueName: 'Grand Banquet Hall',
      houseOrPlot: '8-2-293, 1st Floor',
      floorNumber: '1st Floor',
      buildingOrComplex: 'Jubilee Crest',
      streetOrRoad: 'Jubilee Hills Check Post Road',
      areaOrLocality: 'Jubilee Hills',
      landmark: 'Opposite Metro Pillar 1564',
      city: 'Hyderabad',
      district: 'Hyderabad',
      state: 'Telangana',
      pinCode: '500033',
      country: 'India',
      directions: 'Enter through Gate 2.',
      mapPinAttached: true,
      traditionDetails: '',
      preferredLanguage: 'English + Urdu (اردو)',
      dressCode: 'Formal / Festive',
      guestInstructions: '',
      notesForInvitees: '',
    },
  ],
  invocation: 'none',
  greetingTone: 'warm_respectful',
};

const STEPS = [
  { step: 1, title: 'Event & Regional Style', subtitle: 'Celebration, culture & scripts' },
  { step: 2, title: 'Functions & Ceremonies', subtitle: 'Dates, timings & venues' },
  { step: 3, title: 'Wording & AI Assistant', subtitle: 'Tone, blessings & preview' },
];

export function CreateCelebrationWizard() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<CelebrationFormData>(INITIAL_DATA);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function updateForm(partial: Partial<CelebrationFormData>) {
    setFormData((prev) => ({ ...prev, ...partial }));
  }

  async function handleSaveEvent() {
    setSaving(true);
    setStatusMessage(null);
    try {
      const saved = await createCelebration(formData);
      setStatusMessage(`Saved "${saved.eventTitle}" (ID: ${saved.id})`);
    } catch (err) {
      setStatusMessage(
        err instanceof Error ? err.message : 'Could not connect to the Python API server.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2D0E2E]">
      <div className="mx-auto max-w-6xl space-y-6 p-6">
        {/* Top Stepper */}
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#EADCE4] bg-[#FFFDF9] p-2.5 shadow-2xs md:grid-cols-3">
          {STEPS.map((s) => {
            const isCurrent = step === s.step;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setStep(s.step as 1 | 2 | 3)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                  isCurrent
                    ? 'bg-gradient-to-r from-[#4B164C] to-[#84264F] text-white shadow-xs'
                    : 'bg-white text-[#2D0E2E] hover:bg-[#F8EEF2]'
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    isCurrent
                      ? 'bg-[#F3CF85] text-[#4B164C]'
                      : 'bg-[#F8EEF2] text-[#4B164C]'
                  }`}
                >
                  {s.step}
                </span>
                <div>
                  <div className="text-xs font-semibold">{s.title}</div>
                  <div
                    className={`text-[11px] ${
                      isCurrent ? 'text-[#F3CF85]' : 'text-[#6E5668]'
                    }`}
                  >
                    {s.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {statusMessage && (
          <div className="rounded-xl border border-[#E5C9A8] bg-[#FDF6EC] px-4 py-3 text-xs font-medium text-[#4B164C]">
            {statusMessage}
          </div>
        )}

        {step === 1 && (
          <StepEventStyle
            data={formData}
            onChange={updateForm}
            onNext={() => setStep(2)}
          />
        )}

        {step === 2 && (
          <StepFunctions
            eventTitle={formData.eventTitle}
            functions={formData.functions}
            onChangeFunctions={(functions) => updateForm({ functions })}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <StepWording
            data={formData}
            saving={saving}
            onChange={updateForm}
            onBack={() => setStep(2)}
            onSubmit={handleSaveEvent}
          />
        )}
      </div>
    </div>
  );
}