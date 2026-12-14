import { type CelebrationFormData, type OccasionId } from './types';

interface OccasionOption {
  id: OccasionId;
  label: string;
  subtitle: string;
}

const OCCASIONS: OccasionOption[] = [
  { id: 'wedding', label: 'Wedding / Marriage', subtitle: 'Vivah, Nikah, Anand Karaj, Church' },
  { id: 'housewarming', label: 'Housewarming', subtitle: 'Open house, blessing, or dinner' },
  { id: 'naming', label: 'Naming / Baptism', subtitle: 'Baby welcome & blessing' },
  { id: 'engagement', label: 'Engagement', subtitle: 'Ring ceremony & gathering' },
  { id: 'birthday', label: 'Birthday / Anniversary', subtitle: 'Milestones & graduations' },
  { id: 'religious', label: 'Religious Function', subtitle: 'Prayer, Path, Puja, Mass, Dua' },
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

interface Props {
  data: CelebrationFormData;
  onChange: (updated: Partial<CelebrationFormData>) => void;
  onNext: () => void;
}

export function StepEventStyle({ data, onChange, onNext }: Props) {
  function toggleLanguage(lang: string) {
    const exists = data.languages.includes(lang);
    const nextLangs = exists
      ? data.languages.filter((item) => item !== lang)
      : [...data.languages, lang];
    onChange({ languages: nextLangs });
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#2D0E2E]">
          Tell us about your celebration
        </h2>
        <p className="mt-1 text-sm text-[#6E5668]">
          Choose your occasion, cultural or religious tradition, visual style, and languages. We never infer customs or faith from names or location.
        </p>
      </div>

      {/* Occasion Picker */}
      <div className="rounded-2xl border border-[#EADCE4] bg-[#FFFDF9] p-5 shadow-2xs space-y-4">
        <h3 className="text-sm font-semibold text-[#4B164C]">Select occasion</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OCCASIONS.map((item) => {
            const active = data.occasion === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange({ occasion: item.id })}
                className={`rounded-xl border p-4 text-left transition ${
                  active
                    ? 'border-[#4B164C] bg-[#F8EEF2] ring-1 ring-[#4B164C]'
                    : 'border-[#EADCE4] bg-white hover:border-[#C9A8BA]'
                }`}
              >
                <div className="font-semibold text-[#2D0E2E]">{item.label}</div>
                <div className="mt-1 text-xs text-[#6E5668]">{item.subtitle}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Core Metadata & Regional Scripts */}
      <div className="rounded-2xl border border-[#EADCE4] bg-[#FFFDF9] p-5 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#4B164C]">Event title</span>
            <input
              type="text"
              value={data.eventTitle}
              onChange={(e) => onChange({ eventTitle: e.target.value })}
              className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#4B164C]">Host family name</span>
            <input
              type="text"
              value={data.hostFamilyName}
              onChange={(e) => onChange({ hostFamilyName: e.target.value })}
              className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#4B164C]">
              Faith, cultural tradition, or neutral style
            </span>
            <select
              value={data.traditionStyle}
              onChange={(e) => onChange({ traditionStyle: e.target.value })}
              className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
            >
              <option value="Muslim Tradition">Muslim Tradition</option>
              <option value="Hindu Tradition">Hindu Tradition</option>
              <option value="Christian Tradition">Christian Tradition</option>
              <option value="Sikh Tradition">Sikh Tradition</option>
              <option value="Secular / Cultural">Secular / Cultural</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#4B164C]">Invitation visual style</span>
            <select
              value={data.visualStyle}
              onChange={(e) => onChange({ visualStyle: e.target.value })}
              className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
            >
              <option value="Traditional Heritage">Traditional Heritage</option>
              <option value="Editorial Floral">Editorial Floral</option>
              <option value="Minimalist Modern">Minimalist Modern</option>
            </select>
          </label>
        </div>

        <div className="space-y-2 pt-2">
          <div className="text-xs font-medium text-[#4B164C]">
            Invitation languages &amp; regional scripts
          </div>
          <div className="flex flex-wrap gap-2">
            {LANGUAGES.map((lang) => {
              const selected = data.languages.includes(lang);
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => toggleLanguage(lang)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    selected
                      ? 'border-[#4B164C] bg-[#4B164C] text-[#FFFDF9]'
                      : 'border-[#DFCED8] bg-white text-[#4B164C] hover:bg-[#F8EEF2]'
                  }`}
                >
                  {selected ? `✓ ${lang}` : lang}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="rounded-xl bg-gradient-to-r from-[#4B164C] to-[#84264F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:opacity-95"
        >
          Continue to Functions →
        </button>
      </div>
    </section>
  );
}