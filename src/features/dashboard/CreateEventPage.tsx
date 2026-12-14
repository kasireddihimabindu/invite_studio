import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { type EventData } from './components/EventsSection';
import { useCelebrations } from '../celebration/CelebrationContext';
import {
  type CelebrationFormData,
  type CelebrationFunction,
  type GreetingTone,
  type OccasionId,
} from '../celebration/types';
import { EditFunctionModal } from './components/EditFunctionModal';

interface CreateEventPageProps {
  onCreateEvent: (newEvent: EventData) => void;
}

interface GeneratedWording {
  source: string;
  invocationLine: string;
  headline: string;
  opening: string;
  functionLines: string[];
  closing: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const OCCASIONS: { id: OccasionId; label: string; subtitle: string; badge: string }[] = [
  { id: 'wedding', label: 'Wedding / Marriage', subtitle: 'Vivah, Nikah, Anand Karaj, Church', badge: '💍' },
  { id: 'housewarming', label: 'Housewarming', subtitle: 'Open house, blessing, or dinner', badge: '🏡' },
  { id: 'naming', label: 'Naming / Baptism', subtitle: 'Baby welcome & blessing', badge: '✨' },
  { id: 'engagement', label: 'Engagement', subtitle: 'Ring ceremony & gathering', badge: '🥂' },
  { id: 'birthday', label: 'Birthday / Anniversary', subtitle: 'Milestones & graduations', badge: '🎉' },
  { id: 'religious', label: 'Religious Function', subtitle: 'Prayer, Path, Puja, Mass, Dua', badge: '🕯️' },
];

const LANGUAGES = [
  'English',
  'Urdu (اردو)',
  'Hindi (हिन्दी)',
  'Tamil (தமிழ்)',
  'Malayalam (മലയാളം)',
  'Punjabi (ਪੰਜਾਬੀ)',
  'Bengali (বাংলা)',
  'Marathi (मराठी)',
];

const INITIAL_FORM: CelebrationFormData = {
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

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatTime12h(time24: string): string {
  if (!time24) return '';
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  if (Number.isNaN(h)) return time24;
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${mStr ?? '00'} ${period}`;
}

export default function CreateEventPage({ onCreateEvent }: CreateEventPageProps) {
  const navigate = useNavigate();
  const { addCelebration } = useCelebrations();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<CelebrationFormData>(INITIAL_FORM);
  const [editingFn, setEditingFn] = useState<CelebrationFunction | null>(null);
  const [saving, setSaving] = useState(false);
  const [draftSavedNotice, setDraftSavedNotice] = useState(false);
  const [wording, setWording] = useState<GeneratedWording | null>(null);
  const [generatingWording, setGeneratingWording] = useState(false);

  const inputClass =
    'w-full rounded-xl border border-[#4B164C]/15 bg-white px-3.5 py-2.5 text-sm text-[#240B24] placeholder:text-[#8E768A] transition focus:border-[#4B164C] focus:ring-2 focus:ring-[#4B164C]/10 focus:outline-none';
  const labelClass = 'block space-y-1.5';
  const labelTextClass = 'text-xs font-semibold tracking-wide text-[#4B164C]';

  function updateForm(partial: Partial<CelebrationFormData>) {
    setFormData((prev) => ({ ...prev, ...partial }));
  }

  function toggleLanguage(lang: string) {
    const exists = formData.languages.includes(lang);
    updateForm({
      languages: exists
        ? formData.languages.filter((item) => item !== lang)
        : [...formData.languages, lang],
    });
  }

  function handleDeleteFunction(id: string) {
    updateForm({
      functions: formData.functions.filter((fn) => fn.id !== id),
    });
  }

  function handleSaveFunction(updated: CelebrationFunction) {
    const exists = formData.functions.some((fn) => fn.id === updated.id);
    const next = exists
      ? formData.functions.map((fn) => (fn.id === updated.id ? updated : fn))
      : [...formData.functions, updated];
    updateForm({ functions: next });
    setEditingFn(null);
  }

  function handleAddFunction() {
    setEditingFn({
      id: `fn-${Date.now()}`,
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
      district: 'Hyderabad',
      state: 'Telangana',
      pinCode: '',
      country: 'India',
      directions: '',
      mapPinAttached: false,
      traditionDetails: '',
      preferredLanguage: formData.languages.join(' + ') || 'English',
      dressCode: 'Festive Traditional',
      guestInstructions: '',
      notesForInvitees: '',
    });
  }

  function handleSaveDraft() {
    localStorage.setItem('invite_studio_draft_v1', JSON.stringify(formData));
    setDraftSavedNotice(true);
    setTimeout(() => setDraftSavedNotice(false), 2500);
  }

 function buildLocalFallbackWording(data: CelebrationFormData): GeneratedWording {
  const invocationMap: Record<string, string> = {
    bismillah: 'In the Name of God, Most Gracious, Most Merciful',
    ganesha: 'With Auspicious Blessings & Mangalam',
    grace: 'In Grace, Joy & Peace',
  };

  const cities = Array.from(new Set(data.functions.map((f) => f.city).filter(Boolean)));
  const cityText = cities.length > 0 ? ` in ${cities.join(', ')}` : '';

  return {
    source: 'local_template',
    invocationLine: invocationMap[data.invocation] || '',
    headline:
      data.greetingTone === 'warm_respectful'
        ? 'With Warmth & Family Blessings'
        : 'You Are Cordially Invited',
    opening:
      data.greetingTone === 'warm_respectful'
        ? `${data.hostFamilyName} warmly invites you and your family to share in the joy of ${data.eventTitle}${cityText}.`
        : `${data.hostFamilyName} invites you to ${data.eventTitle}${cityText}.`,
    functionLines: data.functions.map((fn) => {
      const venue = fn.venueName || fn.city || 'Venue details to follow';
      const note = fn.directions ? ` — ${fn.directions}` : '';
      return `${fn.name}: ${formatDisplayDate(fn.date)} · ${formatTime12h(fn.startTime)}–${formatTime12h(fn.endTime)} at ${venue}${note}`;
    }),
    closing:
      data.greetingTone === 'warm_respectful'
        ? 'Your presence and blessings will make our celebration complete.'
        : 'We look forward to celebrating together.',
  };
}

async function handleGenerateWording() {
  setGeneratingWording(true);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);

  try {
    const res = await fetch(`${API_BASE_URL}/api/invitations/generate-wording`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        eventTitle: formData.eventTitle,
        hostFamilyName: formData.hostFamilyName,
        traditionStyle: formData.traditionStyle,
        visualStyle: formData.visualStyle,
        languages: formData.languages,
        invocation: formData.invocation,
        greetingTone: formData.greetingTone,
        functions: formData.functions,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as GeneratedWording;
      setWording(data);
      return;
    }
    setWording(buildLocalFallbackWording(formData));
  } catch {
    setWording(buildLocalFallbackWording(formData));
  } finally {
    clearTimeout(timeoutId);
    setGeneratingWording(false);
  }
}

  function goToStep(target: 1 | 2 | 3) {
    setStep(target);
    if (target === 3) {
      void handleGenerateWording();
    }
  }

  async function handleFinish() {
    setSaving(true);
    try {
      const saved = await addCelebration(formData);
      const firstFn = saved.functions[0];
      const cities = Array.from(new Set(saved.functions.map((f) => f.city).filter(Boolean)));
      const newEvent: EventData = {
        id: saved.id,
        title: saved.eventTitle,
        kind: saved.traditionStyle.toLowerCase().includes('secular') ? 'secular' : 'heritage',
        badge: '✦',
        image: '',
        dateLocation: firstFn
          ? `${formatDisplayDate(firstFn.date)} · ${cities.join(', ') || firstFn.city}`
          : cities.join(', ') || 'Upcoming',
        status: 'Draft',
        statusVariant: 'neutral',
        households: '0 households',
        rsvp: '0 / 0 confirmed',
        progress: '0%',
        functions: saved.functions.map((f) => f.name),
        languages: saved.languages.join(' & '),
        hostFamily: saved.hostFamilyName,
        tradition: saved.traditionStyle,
      };

      onCreateEvent(newEvent);
      navigate('/');
    } finally {
      setSaving(false);
    }
  }

  const cities = Array.from(new Set(formData.functions.map((f) => f.city).filter(Boolean)));
  const headline =
    wording?.headline ||
    (formData.greetingTone === 'warm_respectful'
      ? 'With Warmth & Joy'
      : 'You Are Cordially Invited');
  const openingLine =
    wording?.opening ||
    (formData.greetingTone === 'warm_respectful'
      ? `Together with our families, we warmly invite you and your loved ones to celebrate with us in ${cities.join(', ') || 'our city'}.`
      : `Join us in ${cities.join(', ') || 'our city'} as we celebrate ${formData.eventTitle || 'this occasion'}.`);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#240B24] antialiased">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Navigation Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#4B164C]/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#4B164C] backdrop-blur-xs transition hover:border-[#4B164C]/35 hover:bg-white"
            >
              <span>←</span>
              <span>Back to Events</span>
            </button>
            <div className="h-4 w-px bg-[#4B164C]/15" />
            <h1 className="font-serif text-lg font-bold tracking-tight text-[#240B24] sm:text-xl">
              Create New Celebration
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {draftSavedNotice && (
              <span className="rounded-full bg-[#F3CF85]/35 px-3 py-1 text-xs font-medium text-[#4B164C]">
                Draft saved locally
              </span>
            )}
            <button
              type="button"
              onClick={handleSaveDraft}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#4B164C]/15 bg-white px-4 py-2 text-xs font-semibold text-[#4B164C] shadow-2xs transition hover:bg-[#F8EEF2]"
            >
              <span>🔖</span>
              <span>Save Draft</span>
            </button>
          </div>
        </header>

        {/* Modern Pill Stepper */}
        <nav
          aria-label="Celebration creation steps"
          className="grid grid-cols-1 gap-2 rounded-2xl border border-[#4B164C]/10 bg-white/85 p-2 shadow-xs backdrop-blur-xs md:grid-cols-3"
        >
          {STEPS.map((s) => {
            const active = step === s.step;
            const completed = step > s.step;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => goToStep(s.step as 1 | 2 | 3)}
                className={`group flex items-center gap-3.5 rounded-xl px-4 py-3 text-left transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#4B164C] to-[#84264F] text-white shadow-sm'
                    : 'bg-white text-[#240B24] hover:bg-[#F8EEF2]/80'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                    active
                      ? 'bg-[#F3CF85] text-[#240B24]'
                      : completed
                        ? 'bg-[#4B164C]/10 text-[#4B164C]'
                        : 'bg-[#F8EEF2] text-[#4B164C]'
                  }`}
                >
                  {completed ? '✓' : s.step}
                </span>
                <div className="min-w-0">
                  <div
                    className={`truncate text-xs font-semibold tracking-tight sm:text-sm ${
                      active ? 'text-white' : 'text-[#240B24]'
                    }`}
                  >
                    {s.title}
                  </div>
                  <div
                    className={`truncate text-[11px] ${
                      active ? 'text-[#F3CF85]' : 'text-[#6E5668]'
                    }`}
                  >
                    {s.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* STEP 1: Event & Regional Style */}
        {step === 1 && (
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#240B24] sm:text-3xl">
                Tell us about your celebration
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-[#6E5668]">
                Choose your occasion, cultural or religious tradition, visual style, and languages. We never infer customs or faith from names or location.
              </p>
            </div>

            <div className="rounded-2xl border border-[#4B164C]/10 bg-white p-5 shadow-xs sm:p-6 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E5668]">
                Select occasion
              </h3>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {OCCASIONS.map((item) => {
                  const selected = formData.occasion === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => updateForm({ occasion: item.id })}
                      className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? 'border-[#4B164C] bg-gradient-to-br from-[#F8EEF2] to-[#FDF7EC] shadow-xs ring-1 ring-[#4B164C]/30'
                          : 'border-[#4B164C]/10 bg-[#FAF7F2]/45 hover:border-[#4B164C]/30 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base transition ${
                          selected
                            ? 'bg-[#4B164C] text-[#F3CF85]'
                            : 'bg-white text-[#4B164C] shadow-2xs'
                        }`}
                      >
                        {item.badge}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#240B24]">{item.label}</div>
                        <div className="mt-0.5 text-xs text-[#6E5668]">{item.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#4B164C]/10 bg-white p-5 shadow-xs sm:p-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <label className={labelClass}>
                  <span className={labelTextClass}>Event title</span>
                  <input
                    type="text"
                    value={formData.eventTitle}
                    onChange={(e) => updateForm({ eventTitle: e.target.value })}
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  <span className={labelTextClass}>Host family name</span>
                  <input
                    type="text"
                    value={formData.hostFamilyName}
                    onChange={(e) => updateForm({ hostFamilyName: e.target.value })}
                    className={inputClass}
                  />
                </label>

                <label className={labelClass}>
                  <span className={labelTextClass}>
                    Faith, cultural tradition, or neutral style
                  </span>
                  <select
                    value={formData.traditionStyle}
                    onChange={(e) => updateForm({ traditionStyle: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Muslim Tradition">Muslim Tradition</option>
                    <option value="Hindu Tradition">Hindu Tradition</option>
                    <option value="Christian Tradition">Christian Tradition</option>
                    <option value="Sikh Tradition">Sikh Tradition</option>
                    <option value="Secular / Cultural">Secular / Cultural</option>
                  </select>
                </label>

                <label className={labelClass}>
                  <span className={labelTextClass}>Invitation visual style</span>
                  <select
                    value={formData.visualStyle}
                    onChange={(e) => updateForm({ visualStyle: e.target.value })}
                    className={inputClass}
                  >
                    <option value="Traditional Heritage">Traditional Heritage</option>
                    <option value="Editorial Floral">Editorial Floral</option>
                    <option value="Minimalist Modern">Minimalist Modern</option>
                  </select>
                </label>
              </div>

              <div className="space-y-2.5 border-t border-[#4B164C]/10 pt-4">
                <div className={labelTextClass}>Invitation languages &amp; regional scripts</div>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => {
                    const active = formData.languages.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => toggleLanguage(lang)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          active
                            ? 'border-[#4B164C] bg-[#4B164C] text-[#F3CF85] shadow-2xs'
                            : 'border-[#4B164C]/15 bg-[#FAF7F2] text-[#240B24] hover:border-[#4B164C]/35 hover:bg-[#F8EEF2]'
                        }`}
                      >
                        {active ? `✓ ${lang}` : lang}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4B164C] to-[#84264F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
              >
                <span>Continue to Functions</span>
                <span>→</span>
              </button>
            </div>
          </section>
        )}

        {/* STEP 2: Functions & Ceremonies */}
        {step === 2 && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-bold tracking-tight text-[#240B24] sm:text-3xl">
                  Functions &amp; Ceremonies
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-[#6E5668]">
                  Add religious, cultural, or secular gatherings under one celebration—each with its own date, time, and venue.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddFunction}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#4B164C] to-[#84264F] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105 sm:text-sm"
              >
                <span>+ Add Function</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F3CF85]/60 bg-gradient-to-r from-[#F8EEF2] via-[#FDF7EC] to-[#F8EEF2] px-5 py-3.5 shadow-2xs">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="rounded-lg bg-[#4B164C] px-2.5 py-1 text-xs font-semibold text-[#F3CF85]">
                  Summary
                </span>
                <span className="font-bold text-[#240B24]">{formData.eventTitle}</span>
                <span className="text-[#6E5668]">
                  · {formData.functions.length} functions · {cities.length || 1} city (
                  {cities.join(', ') || 'TBD'})
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {formData.functions.map((fn) => (
                  <span
                    key={fn.id}
                    className="rounded-full border border-[#4B164C]/12 bg-white/90 px-3 py-1 text-xs font-medium text-[#4B164C]"
                  >
                    {fn.name || 'Untitled Function'}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {formData.functions.map((fn) => {
                const fullAddress = [
                  fn.houseOrPlot,
                  fn.buildingOrComplex,
                  fn.streetOrRoad,
                  fn.areaOrLocality,
                  fn.landmark,
                  fn.city,
                  fn.district,
                  fn.state,
                  fn.pinCode,
                  fn.country,
                ]
                  .filter(Boolean)
                  .join(', ');

                return (
                  <article
                    key={fn.id}
                    className="rounded-2xl border border-[#4B164C]/10 bg-white p-5 shadow-xs transition hover:border-[#4B164C]/25 sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-serif text-lg font-bold text-[#240B24]">{fn.name}</h3>
                          <span className="rounded-full bg-[#F8EEF2] px-3 py-0.5 text-xs font-semibold text-[#84264F]">
                            {fn.category}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#6E5668]">
                          <span>📅 {formatDisplayDate(fn.date)}</span>
                          <span>•</span>
                          <span>
                            🕒 {formatTime12h(fn.startTime)} – {formatTime12h(fn.endTime)}
                          </span>
                        </div>
                        <div className="pt-1 text-sm font-semibold text-[#240B24]">
                          {fn.venueName}
                        </div>
                        <p className="text-xs leading-relaxed text-[#6E5668]">{fullAddress}</p>
                        {fn.directions && (
                          <p className="text-xs font-medium text-[#84264F]">
                            Directions: {fn.directions}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-2 self-end sm:self-start">
                        <button
                          type="button"
                          onClick={() => setEditingFn({ ...fn })}
                          className="rounded-full border border-[#4B164C]/15 bg-[#FAF7F2] px-4 py-1.5 text-xs font-semibold text-[#4B164C] transition hover:bg-[#F8EEF2]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteFunction(fn.id)}
                          className="rounded-full bg-[#FCE8EE] px-4 py-1.5 text-xs font-semibold text-[#9F1D48] transition hover:bg-[#F8D4DF]"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="rounded-full border border-[#4B164C]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#4B164C] transition hover:bg-[#F8EEF2]"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => goToStep(3)}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4B164C] to-[#84264F] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
              >
                <span>Continue to Wording</span>
                <span>→</span>
              </button>
            </div>
          </section>
        )}

        {/* STEP 3: Wording & AI Assistant */}
        {step === 3 && (
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#240B24] sm:text-3xl">
                Invitation Wording &amp; AI Assistant
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-[#6E5668]">
                Religious symbols and faith-specific blessings appear only when you choose them. Nothing is ever sent without your approval.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Controls */}
              <div className="rounded-2xl border border-[#4B164C]/10 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5 space-y-4">
                <h3 className="text-sm font-bold text-[#4B164C]">
                  Greeting Tone &amp; Optional Invocation
                </h3>

                <label className={labelClass}>
                  <span className={labelTextClass}>Optional faith or cultural invocation</span>
                  <select
                    value={formData.invocation}
                    onChange={(e) => updateForm({ invocation: e.target.value })}
                    className={inputClass}
                  >
                    <option value="none">None (Universal / Secular Warmth)</option>
                    <option value="bismillah">Bismillah / Salaam Blessing</option>
                    <option value="ganesha">Shree Ganesh / Mangalam Blessing</option>
                    <option value="grace">Grace &amp; Peace Blessing</option>
                  </select>
                </label>

                <div className="space-y-2.5 pt-1">
                  {(
                    [
                      {
                        id: 'warm_respectful',
                        title: 'Warm & Respectful',
                        desc: 'Honours elders and family relationships in the language you select.',
                      },
                      {
                        id: 'minimalist_modern',
                        title: 'Minimalist & Modern',
                        desc: 'Clean, understated wording suitable for any community or occasion.',
                      },
                    ] as { id: GreetingTone; title: string; desc: string }[]
                  ).map((tone) => {
                    const active = formData.greetingTone === tone.id;
                    return (
                      <button
                        key={tone.id}
                        type="button"
                        onClick={() => updateForm({ greetingTone: tone.id })}
                        className={`w-full rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? 'border-[#4B164C] bg-[#F8EEF2] ring-1 ring-[#4B164C]/30'
                            : 'border-[#4B164C]/10 bg-[#FAF7F2]/50 hover:border-[#4B164C]/25 hover:bg-white'
                        }`}
                      >
                        <div className="text-sm font-bold text-[#240B24]">{tone.title}</div>
                        <div className="mt-1 text-xs leading-relaxed text-[#6E5668]">
                          {tone.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Live Preview Card */}
              <div className="rounded-2xl border border-[#F3CF85]/70 bg-white p-5 shadow-xs sm:p-6 lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#84264F]">
                    ✦ AI Suggested Preview ({wording?.source || 'Ready'})
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#F8EEF2] px-3 py-0.5 text-[11px] font-semibold text-[#4B164C]">
                      {formData.visualStyle}
                    </span>
                    <button
                      type="button"
                      disabled={generatingWording}
                      onClick={() => void handleGenerateWording()}
                      className="rounded-full border border-[#4B164C]/20 bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#4B164C] transition hover:bg-[#F8EEF2] disabled:opacity-60"
                    >
                      {generatingWording ? 'Generating...' : '↻ Regenerate'}
                    </button>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#4B164C]/10 bg-[#FAF7F2] p-5 space-y-4">
                  {wording?.invocationLine && (
                    <p className="text-xs font-semibold italic text-[#84264F]">
                      {wording.invocationLine}
                    </p>
                  )}
                  <h4 className="font-serif text-xl font-bold text-[#4B164C]">{headline}</h4>
                  <p className="text-xs leading-relaxed text-[#3D253C] sm:text-sm">
                    Dear [Guest Preferred Form of Address],
                    <br />
                    {openingLine}
                  </p>

                  <div className="space-y-2.5">
                    {wording?.functionLines && wording.functionLines.length > 0
                      ? wording.functionLines.map((line, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-[#4B164C]/10 bg-white p-3.5 text-xs font-medium text-[#240B24] shadow-2xs"
                          >
                            {line}
                          </div>
                        ))
                      : formData.functions.map((fn) => (
                          <div
                            key={fn.id}
                            className="rounded-xl border border-[#4B164C]/10 bg-white p-3.5 text-xs shadow-2xs space-y-1"
                          >
                            <div className="font-bold text-[#240B24]">
                              {fn.name} · {formatDisplayDate(fn.date)}
                            </div>
                            <div className="text-[#6E5668]">
                              {fn.venueName} — {fn.areaOrLocality ? `${fn.areaOrLocality}, ` : ''}
                              {fn.city}
                            </div>
                            {fn.directions && (
                              <div className="italic text-[#84264F]">{fn.directions}</div>
                            )}
                          </div>
                        ))}
                  </div>

                  <p className="text-xs text-[#6E5668]">
                    {wording?.closing ||
                      'Your presence and blessings mean the world to our family.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="rounded-full border border-[#4B164C]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#4B164C] transition hover:bg-[#F8EEF2]"
              >
                ← Previous
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleFinish}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4B164C] to-[#84264F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 disabled:opacity-60"
              >
                <span>{saving ? 'Saving...' : 'Save Event & Add Guests'}</span>
                <span>→</span>
              </button>
            </div>
          </section>
        )}

        {/* Edit Function Modal */}
        <EditFunctionModal
          functionItem={editingFn}
          onClose={() => setEditingFn(null)}
          onSave={handleSaveFunction}
        />
      </div>
    </div>
  );
}