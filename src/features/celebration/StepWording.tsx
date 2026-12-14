import { type CelebrationFormData, type GreetingTone } from './types';

interface Props {
  data: CelebrationFormData;
  saving?: boolean;
  onChange: (updated: Partial<CelebrationFormData>) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export function StepWording({ data, saving = false, onChange, onBack, onSubmit }: Props) {
  const cities = Array.from(new Set(data.functions.map((f) => f.city).filter(Boolean)));

  const headline =
    data.greetingTone === 'warm_respectful' ? 'With Warmth & Joy' : 'You Are Cordially Invited';

  const openingLine =
    data.greetingTone === 'warm_respectful'
      ? `Together with our families, we warmly invite you and your loved ones to celebrate with us in ${cities.join(', ') || 'our city'}.`
      : `Join us in ${cities.join(', ') || 'our city'} as we celebrate ${data.eventTitle || 'this occasion'}.`;

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-bold text-[#2D0E2E]">
          Invitation Wording &amp; AI Assistant
        </h2>
        <p className="mt-1 text-sm text-[#6E5668]">
          Religious symbols and faith-specific blessings appear only when you choose them. Nothing is ever sent without your approval.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Tone Controls */}
        <div className="rounded-2xl border border-[#EADCE4] bg-[#FFFDF9] p-5 shadow-2xs space-y-4">
          <h3 className="text-base font-semibold text-[#4B164C]">
            Greeting Tone &amp; Optional Invocation
          </h3>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#4B164C]">
              Optional faith or cultural invocation
            </span>
            <select
              value={data.invocation}
              onChange={(e) => onChange({ invocation: e.target.value })}
              className="w-full rounded-xl border border-[#DFCED8] bg-white px-3.5 py-2 text-sm text-[#2D0E2E] focus:border-[#4B164C] focus:outline-none"
            >
              <option value="none">None (Universal / Secular Warmth)</option>
              <option value="bismillah">Bismillah / Salaam Blessing</option>
              <option value="ganesha">Shree Ganesh / Mangalam Blessing</option>
              <option value="grace">Grace &amp; Peace Blessing</option>
            </select>
          </label>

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
            const active = data.greetingTone === tone.id;
            return (
              <button
                key={tone.id}
                type="button"
                onClick={() => onChange({ greetingTone: tone.id })}
                className={`w-full rounded-xl border p-4 text-left transition ${
                  active
                    ? 'border-[#4B164C] bg-[#F8EEF2] ring-1 ring-[#4B164C]'
                    : 'border-[#EADCE4] bg-white hover:border-[#C9A8BA]'
                }`}
              >
                <div className="text-sm font-semibold text-[#2D0E2E]">{tone.title}</div>
                <div className="mt-1 text-xs text-[#6E5668]">{tone.desc}</div>
              </button>
            );
          })}
        </div>

        {/* Live Invitation Preview */}
        <div className="rounded-2xl border border-[#E5C9A8] bg-[#FFFDF9] p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#84264F]">
              AI Suggested Preview ({data.invocation === 'none' ? 'Neutral Default' : data.invocation})
            </span>
            <span className="rounded-full bg-[#F8EEF2] px-2.5 py-0.5 text-[11px] font-medium text-[#4B164C]">
              {data.visualStyle}
            </span>
          </div>

          <div className="rounded-xl border border-[#EADCE4] bg-[#FAF7F2] p-4 space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#4B164C]">{headline}</h4>
            <p className="text-xs leading-relaxed text-[#4A3846]">
              Dear [Guest Preferred Form of Address],
              <br />
              {openingLine}
            </p>

            <div className="space-y-2.5">
              {data.functions.map((fn) => (
                <div
                  key={fn.id}
                  className="rounded-xl border border-[#EADCE4] bg-white p-3.5 text-xs space-y-1"
                >
                  <div className="font-semibold text-[#2D0E2E]">
                    {fn.name} · {fn.date}
                  </div>
                  <div className="text-[#6E5668]">
                    {fn.venueName} — {fn.areaOrLocality}, {fn.city}
                  </div>
                  {fn.directions && (
                    <div className="italic text-[#84264F]">{fn.directions}</div>
                  )}
                </div>
              ))}
            </div>

            <p className="text-xs text-[#6E5668]">
              Your presence and blessings mean the world to our family.
            </p>
          </div>
        </div>
      </div>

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
          disabled={saving}
          onClick={onSubmit}
          className="rounded-xl bg-gradient-to-r from-[#4B164C] to-[#84264F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:opacity-95 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save Event & Add Guests →'}
        </button>
      </div>
    </section>
  );
}