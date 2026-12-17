import React, { useEffect, useMemo, useRef, useState } from 'react';

interface TemplateItem {
  id: string;
  name: string;
  tradition: string;
  style: string;
  accent: string;
  surface: string;
  border: string;
  image_url: string;
}

interface DraftState {
  function_name: string;
  script_language: string;
  template_id: string;
  custom_artwork_name: string | null;
  custom_artwork_data: string | null;
  host_names: string;
  function_title: string;
  date_time: string;
  venue: string;
  maps_url: string;
  dress_code: string;
  rsvp_enabled: boolean;
  music_label: string;
  wording_tone: 'Warm & Traditional' | 'Poetic & Editorial' | 'Modern & Crisp';
  wording: string;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED';
}

const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:8000';

const aiPhoto = (prompt: string) =>
  `https://image.pollinations.ai/prompt/${encodeURIComponent(
    prompt
  )}?width=640&height=420&nologo=true`;

const DUMMY_TEMPLATES: TemplateItem[] = [
  {
    id: 'tpl-scalloped',
    name: 'Scalloped Arch',
    tradition: 'Classic Arch',
    style: 'Minimalist',
    accent: '#8A6A38',
    surface: '#FCF9F4',
    border: '#D8CBB8',
    image_url: aiPhoto(
      'minimalist luxury cream wedding invitation arch with white roses, warm sunlight, soft editorial photography'
    ),
  },
  {
    id: 'tpl-olive',
    name: 'Olive & Grace',
    tradition: 'Botanical',
    style: 'Editorial',
    accent: '#3E6B52',
    surface: '#F7FBF8',
    border: '#C5DACD',
    image_url: aiPhoto(
      'botanical olive branch wedding flat lay on linen paper, muted sage green aesthetic, natural daylight photography'
    ),
  },
  {
    id: 'tpl-courtyard',
    name: 'Warm Courtyard',
    tradition: 'Secular',
    style: 'Contemporary',
    accent: '#9A5B32',
    surface: '#FCF7F2',
    border: '#E5D2BF',
    image_url: aiPhoto(
      'intimate evening courtyard wedding venue with glowing brass lanterns and warm fairy lights, editorial photography'
    ),
  },
  {
    id: 'tpl-marigold',
    name: 'Marigold Arch',
    tradition: 'Festive',
    style: 'Traditional',
    accent: '#B87A24',
    surface: '#FDF9EE',
    border: '#E9D6A7',
    image_url: aiPhoto(
      'vibrant Indian wedding marigold floral garland arch in warm golden sunlight, luxury festive decor photography'
    ),
  },
  {
    id: 'tpl-lotus',
    name: 'Lotus Serenity',
    tradition: 'Floral',
    style: 'Minimalist',
    accent: '#6E4A75',
    surface: '#FAF6FB',
    border: '#DFD1E3',
    image_url: aiPhoto(
      'serene pink and lavender lotus flower wedding floral centerpiece on marble, soft pastel lighting, luxury photography'
    ),
  },
  {
    id: 'tpl-jewel',
    name: 'Jewel Pavilion',
    tradition: 'Royal',
    style: 'Traditional',
    accent: '#4A1525',
    surface: '#FAF4F5',
    border: '#D9C3C9',
    image_url: aiPhoto(
      'royal deep burgundy and gold palace wedding pavilion stage with chandeliers, luxury architectural photography'
    ),
  },
];

const DEFAULT_FUNCTIONS = ['Welcome Gathering', 'Main Ceremony', 'Reception Dinner'];

const SCRIPT_OPTIONS = [
  'English',
  'English + Hindi (हिन्दी)',
  'English + Telugu (తెలుగు)',
  'English + Kannada (ಕನ್ನಡ)',
  'English + Urdu (اردو)',
  'English + Tamil (தமிழ்)',
];

const TONE_OPTIONS: DraftState['wording_tone'][] = [
  'Warm & Traditional',
  'Poetic & Editorial',
  'Modern & Crisp',
];

const buildDummyDraft = (fnName: string): DraftState => {
  if (fnName === 'Welcome Gathering') {
    return {
      function_name: fnName,
      script_language: 'English',
      template_id: 'tpl-courtyard',
      custom_artwork_name: null,
      custom_artwork_data: null,
      host_names: 'The Deshmukh & Rao Families',
      function_title: 'Welcome Gathering',
      date_time: '14 Feb 2027 · 06:30 PM',
      venue: 'The Courtyard Pavilion, Bengaluru',
      maps_url: 'https://maps.google.com/?q=Bengaluru',
      dress_code: 'Pastel Festive / Smart Ethnic',
      rsvp_enabled: true,
      music_label: 'Warm Acoustic Instrumental',
      wording_tone: 'Warm & Traditional',
      wording:
        'With gratitude and joy, The Deshmukh & Rao Families warmly invite [Guest Preferred Form of Address] to join us for an intimate evening welcome.',
      status: 'DRAFT',
    };
  }
  if (fnName === 'Reception Dinner') {
    return {
      function_name: fnName,
      script_language: 'English',
      template_id: 'tpl-olive',
      custom_artwork_name: null,
      custom_artwork_data: null,
      host_names: 'The Deshmukh & Rao Families',
      function_title: 'Reception Dinner',
      date_time: '15 Feb 2027 · 07:30 PM',
      venue: 'Grand Lawn, Bengaluru',
      maps_url: 'https://maps.google.com/?q=Bengaluru',
      dress_code: 'Evening Formal / Jewel Tones',
      rsvp_enabled: true,
      music_label: 'Soft Piano & Strings',
      wording_tone: 'Poetic & Editorial',
      wording:
        'Together with loved ones, The Deshmukh & Rao Families joyfully invite [Guest Preferred Form of Address] to celebrate over dinner and music.',
      status: 'DRAFT',
    };
  }
  return {
    function_name: fnName,
    script_language: 'English',
    template_id: 'tpl-scalloped',
    custom_artwork_name: null,
    custom_artwork_data: null,
    host_names: 'The Deshmukh & Rao Families',
    function_title: fnName,
    date_time: '15 Feb 2027 · 11:30 AM',
    venue: 'The Courtyard Pavilion, Bengaluru',
    maps_url: 'https://maps.google.com/?q=Bengaluru',
    dress_code: 'Traditional Heritage',
    rsvp_enabled: true,
    music_label: 'Classic Flute Instrumental',
    wording_tone: 'Warm & Traditional',
    wording: `With gratitude and joy, The Deshmukh & Rao Families warmly invite [Guest Preferred Form of Address] to grace the ${fnName} with your presence and blessings.`,
    status: 'DRAFT',
  };
};

const composeLocalWording = (draft: DraftState): string => {
  const hosts = draft.host_names.trim() || 'Our Families';
  const title = draft.function_title.trim() || 'Celebration';
  const venuePart = draft.venue.trim() ? ` at ${draft.venue.trim()}` : '';
  const timePart = draft.date_time.trim() ? ` on ${draft.date_time.trim()}` : '';

  if (draft.wording_tone === 'Poetic & Editorial') {
    return `As seasons turn and stories weave together, ${hosts} lovingly invite [Guest Preferred Form of Address] to gather for the ${title}${timePart}${venuePart}, sharing warmth, blessings, and unhurried celebration.`;
  }
  if (draft.wording_tone === 'Modern & Crisp') {
    return `${hosts} warmly invite [Guest Preferred Form of Address] to join us for the ${title}${timePart}${venuePart}. We would love to celebrate this moment together.`;
  }
  return `With gratitude and joy, ${hosts} warmly invite [Guest Preferred Form of Address] to grace the ${title}${timePart}${venuePart} with your presence, love, and blessings.`;
};

export function DesignStudioPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [celebrationId] = useState('default-celebration');
  const [celebrationTitle] = useState('Active Celebration');
  const [functions] = useState<string[]>(DEFAULT_FUNCTIONS);
  const [activeFunction, setActiveFunction] = useState<string>(DEFAULT_FUNCTIONS[1]);

  const [templates] = useState<TemplateItem[]>(DUMMY_TEMPLATES);
  const [traditionFilter, setTraditionFilter] = useState('ALL');
  const [styleFilter, setStyleFilter] = useState('ALL');
  const [previewMode, setPreviewMode] = useState<'mobile' | 'desktop'>('mobile');
  const [showQrBox, setShowQrBox] = useState(false);

  const [draftsByFn, setDraftsByFn] = useState<Record<string, DraftState>>(() => ({
    'Welcome Gathering': buildDummyDraft('Welcome Gathering'),
    'Main Ceremony': buildDummyDraft('Main Ceremony'),
    'Reception Dinner': buildDummyDraft('Reception Dinner'),
  }));

  const [uploadedPreviewApplied, setUploadedPreviewApplied] = useState(false);
  const [suggestingAi, setSuggestingAi] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const currentDraft = draftsByFn[activeFunction] || buildDummyDraft(activeFunction);

  const shareInviteUrl = useMemo(() => {
    const slug = encodeURIComponent(
      currentDraft.function_title.toLowerCase().replace(/\s+/g, '-') || 'invite'
    );
    return `${window.location.origin}/invite/${celebrationId}/${slug}`;
  }, [celebrationId, currentDraft.function_title]);

  const qrImageUrl = useMemo(
    () =>
      `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(
        shareInviteUrl
      )}`,
    [shareInviteUrl]
  );

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/design-studio/drafts/${encodeURIComponent(celebrationId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.drafts) && data.drafts.length > 0) {
          setDraftsByFn((prev) => {
            const next = { ...prev };
            for (const d of data.drafts) {
              next[d.function_name] = {
                ...buildDummyDraft(d.function_name),
                ...d,
              };
            }
            return next;
          });
        }
      })
      .catch(() => {
        // stay on local defaults when offline
      });
  }, [celebrationId]);

  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      const okTradition = traditionFilter === 'ALL' || t.tradition === traditionFilter;
      const okStyle = styleFilter === 'ALL' || t.style === styleFilter;
      return okTradition && okStyle;
    });
  }, [templates, traditionFilter, styleFilter]);

  const activeTemplate = useMemo(
    () => templates.find((t) => t.id === currentDraft.template_id) || templates[0],
    [templates, currentDraft.template_id]
  );

  const updateField = <K extends keyof DraftState>(key: K, value: DraftState[K]) => {
    setDraftsByFn((prev) => ({
      ...prev,
      [activeFunction]: {
        ...(prev[activeFunction] || buildDummyDraft(activeFunction)),
        [key]: value,
      },
    }));
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(shareInviteUrl);
      showToast('Guest invite link copied to clipboard.');
    } catch {
      showToast(shareInviteUrl);
    }
  };

  const handleDownloadIcs = () => {
    const safeTitle = currentDraft.function_title || activeFunction;
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Invite Studio//Celebration Invite//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${safeTitle} — ${currentDraft.host_names}`,
      `LOCATION:${currentDraft.venue}`,
      `DESCRIPTION:${currentDraft.wording.replace(/\n/g, ' ')}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${safeTitle.toLowerCase().replace(/\s+/g, '-')}-invite.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Calendar (.ics) invite downloaded.');
  };

  const handleResetFunctionDraft = () => {
    setDraftsByFn((prev) => ({
      ...prev,
      [activeFunction]: buildDummyDraft(activeFunction),
    }));
    setUploadedPreviewApplied(false);
    showToast(`Reset ${activeFunction} draft to default.`);
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      updateField('custom_artwork_name', file.name);
      updateField('custom_artwork_data', String(reader.result || ''));
      setUploadedPreviewApplied(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSuggestWording = async () => {
    setSuggestingAi(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/design-studio/suggest-wording`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          host_names: currentDraft.host_names,
          function_title: currentDraft.function_title,
          date_time: currentDraft.date_time,
          venue: currentDraft.venue,
          dress_code: currentDraft.dress_code,
          tone: currentDraft.wording_tone,
          script_language: currentDraft.script_language,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.wording === 'string' && data.wording.trim().length > 0) {
          updateField('wording', data.wording.trim());
          showToast(
            data.source === 'llm'
              ? 'AI wording generated and applied.'
              : 'Tailored wording applied (configure LLM key in backend for live model output).'
          );
          return;
        }
      }
    } catch {
      // fallback below when backend is unreachable
    } finally {
      setSuggestingAi(false);
    }

    updateField('wording', composeLocalWording(currentDraft));
    showToast('Tailored wording generated locally.');
  };

  const handleSave = async (status: 'DRAFT' | 'PENDING_APPROVAL') => {
    setSaving(true);
    const payload = {
      celebration_id: celebrationId,
      ...currentDraft,
      status,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/design-studio/drafts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        updateField('status', status);
        showToast(
          status === 'PENDING_APPROVAL'
            ? 'Submitted for host approval.'
            : 'Design draft saved.'
        );
        return;
      }
    } catch {
      // local fallback
    } finally {
      setSaving(false);
    }

    updateField('status', status);
    showToast(
      status === 'PENDING_APPROVAL'
        ? 'Submitted locally (backend offline).'
        : 'Saved locally (backend offline).'
    );
  };

  const traditions = useMemo(
    () => Array.from(new Set(templates.map((t) => t.tradition))),
    [templates]
  );
  const styles = useMemo(
    () => Array.from(new Set(templates.map((t) => t.style))),
    [templates]
  );

  return (
    <div className="min-h-screen bg-[#F5F2EC] px-6 py-7 font-['Lato',sans-serif] text-[#24141B]">
      <div className="mx-auto max-w-6xl space-y-5">
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E4DDD2] bg-gradient-to-r from-[#F3ECE1] via-[#FAF7F2] to-[#EFE6D8] px-6 py-5 shadow-xs sm:flex-row sm:items-center">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[#4A1525] px-3 py-1 font-semibold text-[#FDF9F4]">
                {celebrationTitle}
              </span>
              <span className="font-medium text-[#6B5860]">
                Interactive 2026 creative studio
              </span>
              <span className="rounded-full border border-[#D8CBB8] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#4A353E]">
                Status: {currentDraft.status.replace('_', ' ')}
              </span>
            </div>
            <h1 className="font-['Yrsa',serif] text-3xl font-bold tracking-tight text-[#2A0E19]">
              Invitation Design Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopyInviteLink()}
              className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-xs font-bold text-[#3B1E32] shadow-xs transition hover:bg-[#FCF9F4]"
            >
              Copy Invite Link
            </button>
            <button
              type="button"
              onClick={() => setShowQrBox((prev) => !prev)}
              className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-xs font-bold text-[#3B1E32] shadow-xs transition hover:bg-[#FCF9F4]"
            >
              {showQrBox ? 'Hide QR' : 'QR Pass'}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave('DRAFT')}
              className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-4 py-2 text-xs font-bold text-[#3B1E32] shadow-xs transition hover:bg-[#FCF9F4] disabled:opacity-50"
            >
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave('PENDING_APPROVAL')}
              className="cursor-pointer rounded-xl bg-[#4A1525] px-4 py-2 text-xs font-bold text-[#FDF9F4] shadow-sm transition hover:bg-[#380F1C] disabled:opacity-50"
            >
              Submit for Approval
            </button>
          </div>
        </section>

        {toast && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-xs font-semibold text-emerald-900">
            {toast}
          </div>
        )}

        {showQrBox && (
          <section className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] px-6 py-4 shadow-xs sm:flex-row">
            <div className="space-y-1 text-xs">
              <div className="font-bold text-[#2A0E19]">
                Guest QR Pass — {currentDraft.function_title || activeFunction}
              </div>
              <p className="text-[#6B5860]">
                Guests can scan this code to open the digital card, directions, and RSVP.
              </p>
              <p className="font-mono text-[11px] text-[#4A353E] break-all">
                {shareInviteUrl}
              </p>
            </div>
            <img
              src={qrImageUrl}
              alt="Invite QR code"
              className="h-28 w-28 rounded-xl border border-[#E2D8CA] bg-white p-1.5"
            />
          </section>
        )}

        <section className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] px-4 py-3 shadow-xs sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {functions.map((fn) => {
              const active = fn === activeFunction;
              return (
                <button
                  key={fn}
                  type="button"
                  onClick={() => setActiveFunction(fn)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#4A1525] text-[#FDF9F4] shadow-xs'
                      : 'border border-[#E2D8CA] bg-white text-[#4A353E] hover:bg-[#F3ECE1]'
                  }`}
                >
                  {fn}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-bold text-[#6B5860]">Script:</span>
            <select
              value={currentDraft.script_language}
              onChange={(e) => updateField('script_language', e.target.value)}
              className="rounded-xl border border-[#E2D8CA] bg-white px-3 py-1.5 text-xs font-semibold text-[#24141B] focus:border-[#8A6A38] focus:outline-none"
            >
              {SCRIPT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleResetFunctionDraft}
              className="cursor-pointer rounded-xl border border-[#E2D8CA] bg-white px-3 py-1.5 text-[11px] font-bold text-[#6B5860] transition hover:bg-[#F3ECE1] hover:text-[#2A0E19]"
            >
              Reset Draft
            </button>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] p-5 shadow-xs">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="font-['Yrsa',serif] text-xl font-bold text-[#2A0E19]">
              Browse Inclusive Templates
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={traditionFilter}
                onChange={(e) => setTraditionFilter(e.target.value)}
                className="rounded-xl border border-[#E2D8CA] bg-white px-3 py-1.5 text-xs font-medium text-[#24141B] focus:border-[#8A6A38] focus:outline-none"
              >
                <option value="ALL">All Traditions &amp; Neutral</option>
                {traditions.map((tr) => (
                  <option key={tr} value={tr}>
                    {tr}
                  </option>
                ))}
              </select>

              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="rounded-xl border border-[#E2D8CA] bg-white px-3 py-1.5 text-xs font-medium text-[#24141B] focus:border-[#8A6A38] focus:outline-none"
              >
                <option value="ALL">All Styles</option>
                {styles.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B1E32] transition hover:bg-[#F3ECE1]"
              >
                Import / Upload Photo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {filteredTemplates.map((tpl) => {
              const selected =
                !uploadedPreviewApplied && currentDraft.template_id === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    updateField('template_id', tpl.id);
                    setUploadedPreviewApplied(false);
                  }}
                  className={`cursor-pointer overflow-hidden rounded-xl border text-left transition ${
                    selected
                      ? 'border-2 border-[#4A1525] bg-white shadow-sm'
                      : 'border-[#E2D8CA] bg-white hover:border-[#B6935C]'
                  }`}
                >
                  <div
                    className="h-24 w-full overflow-hidden border-b bg-[#F3ECE1]"
                    style={{ borderColor: tpl.border }}
                  >
                    <img
                      src={tpl.image_url}
                      alt={tpl.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="truncate text-xs font-bold text-[#2A0E19]">
                      {tpl.name}
                    </div>
                    <div className="mt-0.5 truncate text-[10px] font-semibold text-[#6B5860]">
                      {tpl.tradition}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {currentDraft.custom_artwork_data && (
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2D8CA] bg-white px-4 py-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <img
                  src={currentDraft.custom_artwork_data}
                  alt="Uploaded photo"
                  className="h-11 w-11 rounded-lg border border-[#E2D8CA] object-cover"
                />
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2A0E19]">
                    <span>{currentDraft.custom_artwork_name}</span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                      Uploaded Photo
                    </span>
                  </div>
                  <p className="text-[11px] text-[#756269]">
                    Ready to use as your card photo in the Live Preview.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setUploadedPreviewApplied(true)}
                  className="cursor-pointer rounded-xl bg-[#4A1525] px-3 py-1.5 text-xs font-semibold text-[#FDF9F4] hover:bg-[#380F1C]"
                >
                  Apply to Preview
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B1E32] hover:bg-[#F3ECE1]"
                >
                  Replace File
                </button>
              </div>
            </div>
          )}
        </section>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <section className="space-y-4 rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] p-6 shadow-xs lg:col-span-7">
            <h2 className="font-['Yrsa',serif] text-xl font-bold text-[#2A0E19]">
              Customise Function Details
            </h2>

            <div className="space-y-3.5 text-sm">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                  Host names
                </label>
                <input
                  value={currentDraft.host_names}
                  onChange={(e) => updateField('host_names', e.target.value)}
                  className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Function title
                  </label>
                  <input
                    value={currentDraft.function_title}
                    onChange={(e) => updateField('function_title', e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Date &amp; time
                  </label>
                  <input
                    value={currentDraft.date_time}
                    onChange={(e) => updateField('date_time', e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Venue
                  </label>
                  <input
                    value={currentDraft.venue}
                    onChange={(e) => updateField('venue', e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Dress code
                  </label>
                  <input
                    value={currentDraft.dress_code}
                    onChange={(e) => updateField('dress_code', e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Google Maps link (1-tap navigation)
                  </label>
                  <input
                    value={currentDraft.maps_url}
                    onChange={(e) => updateField('maps_url', e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-xs focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Background audio mood
                  </label>
                  <input
                    value={currentDraft.music_label}
                    onChange={(e) => updateField('music_label', e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-xs focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-[#4A353E]">
                    Invitation Wording (AI-Assisted &amp; Editable)
                  </label>
                  <div className="flex items-center gap-2">
                    <select
                      value={currentDraft.wording_tone}
                      onChange={(e) =>
                        updateField(
                          'wording_tone',
                          e.target.value as DraftState['wording_tone']
                        )
                      }
                      className="rounded-lg border border-[#E2D8CA] bg-white px-2 py-1 text-[11px] font-semibold text-[#4A353E] focus:border-[#8A6A38] focus:outline-none"
                    >
                      {TONE_OPTIONS.map((tone) => (
                        <option key={tone} value={tone}>
                          {tone}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={suggestingAi}
                      onClick={() => void handleSuggestWording()}
                      className="cursor-pointer rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-[11px] font-bold text-purple-900 transition hover:bg-purple-100 disabled:opacity-50"
                    >
                      {suggestingAi ? 'Generating...' : '✦ Suggest with AI'}
                    </button>
                  </div>
                </div>
                <textarea
                  rows={4}
                  value={currentDraft.wording}
                  onChange={(e) => updateField('wording', e.target.value)}
                  className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 text-sm leading-relaxed focus:border-[#8A6A38] focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#4A353E]">
                <input
                  type="checkbox"
                  checked={currentDraft.rsvp_enabled}
                  onChange={(e) => updateField('rsvp_enabled', e.target.checked)}
                  className="rounded border-[#D8CBB8]"
                />
                Include 1-tap WhatsApp RSVP button on live card
              </label>
            </div>
          </section>

          <section className="flex flex-col rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] p-6 shadow-xs lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-['Yrsa',serif] text-xl font-bold text-[#2A0E19]">
                Live Card Preview
              </h2>
              <div className="inline-flex rounded-lg border border-[#E2D8CA] bg-white p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                    previewMode === 'mobile'
                      ? 'bg-[#4A1525] text-[#FDF9F4]'
                      : 'text-[#6B5860]'
                  }`}
                >
                  Mobile
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  className={`cursor-pointer rounded-md px-2.5 py-1 transition ${
                    previewMode === 'desktop'
                      ? 'bg-[#4A1525] text-[#FDF9F4]'
                      : 'text-[#6B5860]'
                  }`}
                >
                  Desktop
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center">
              <div
                className={`overflow-hidden rounded-2xl border text-center shadow-sm transition-all ${
                  previewMode === 'mobile' ? 'w-full max-w-[300px]' : 'w-full'
                }`}
                style={{
                  backgroundColor: activeTemplate?.surface || '#FCF9F4',
                  borderColor: activeTemplate?.border || '#D8CBB8',
                }}
              >
                <div
                  className="relative h-36 w-full overflow-hidden border-b bg-[#F3ECE1]"
                  style={{ borderColor: activeTemplate?.border }}
                >
                  <img
                    src={
                      uploadedPreviewApplied && currentDraft.custom_artwork_data
                        ? currentDraft.custom_artwork_data
                        : activeTemplate.image_url
                    }
                    alt={activeTemplate.name}
                    className="h-full w-full object-cover"
                  />
                  {currentDraft.music_label && (
                    <span className="absolute right-2.5 bottom-2 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-[#4A1525] shadow-xs">
                      ♪ {currentDraft.music_label}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#6B5860] uppercase">
                    {currentDraft.host_names || 'HOST NAMES'}
                  </p>
                  <h3 className="mt-1 font-['Yrsa',serif] text-2xl font-bold text-[#2A0E19]">
                    {currentDraft.function_title || 'Function Title'}
                  </h3>

                  {currentDraft.dress_code && (
                    <span className="mt-2 inline-block rounded-full border border-[#D8CBB8] bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#5E4952]">
                      Dress Code: {currentDraft.dress_code}
                    </span>
                  )}

                  <div
                    className="mx-auto my-3 h-px w-16"
                    style={{ backgroundColor: activeTemplate?.border || '#D8CBB8' }}
                  />

                  <p className="text-xs leading-relaxed text-[#4A353E]">
                    {currentDraft.wording}
                  </p>

                  <div
                    className="mt-4 border-t pt-3 text-[11px] font-semibold text-[#5E4952]"
                    style={{ borderColor: activeTemplate?.border || '#D8CBB8' }}
                  >
                    <div>{currentDraft.date_time}</div>
                    <div className="mt-0.5 font-normal text-[#756269]">
                      {currentDraft.venue}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    {currentDraft.maps_url && (
                      <a
                        href={currentDraft.maps_url}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-[#D8CBB8] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#3B1E32] hover:bg-[#F3ECE1]"
                      >
                        Directions
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleDownloadIcs}
                      className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#3B1E32] hover:bg-[#F3ECE1]"
                    >
                      + Calendar
                    </button>
                    {currentDraft.rsvp_enabled && (
                      <button
                        type="button"
                        onClick={() => showToast('WhatsApp RSVP button preview clicked.')}
                        className="cursor-pointer rounded-xl bg-[#4A1525] px-3 py-1.5 text-[11px] font-bold text-[#FDF9F4]"
                      >
                        1-Tap RSVP
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}