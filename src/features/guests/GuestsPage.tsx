import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  CelebrationOption,
  CreateHouseholdInput,
  DuplicatePair,
  HouseholdRecord,
  LanguageVariant,
} from './guestsData';
import {
  bulkImportHouseholds,
  createHouseholdRecord,
  fetchCelebrationsList,
  fetchHouseholdsByCelebration,
  mergeDuplicateHouseholds,
  parseHouseholdsCsv,
} from './guestsData';

const LANGUAGE_BADGE_CLASSES: Record<LanguageVariant, string> = {
  emerald: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  slate: 'bg-stone-100 text-stone-700 border-stone-200',
  violet: 'bg-purple-50 text-purple-900 border-purple-200',
};

const FUNCTION_BADGE_PALETTE = [
  'bg-amber-50 text-amber-900 border-amber-200',
  'bg-[#4A1525]/10 text-[#4A1525] border-[#4A1525]/20',
  'bg-[#3B1E32]/10 text-[#3B1E32] border-[#3B1E32]/20',
];

const API_BASE_URL =
  (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:8000';

function readLocalCelebrations(): CelebrationOption[] {
  const keys = ['invite_studio_events_v1', 'invite_studio_celebrations_v1'];
  const collected: CelebrationOption[] = [];

  for (const key of keys) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) continue;

      for (const item of parsed) {
        if (!item || typeof item !== 'object') continue;
        const rec = item as Record<string, unknown>;
        const title = String(rec.title ?? rec.eventTitle ?? rec.name ?? '').trim();
        const id = String(rec.id ?? title).trim();
        if (!id && !title) continue;
        const rawFns = Array.isArray(rec.functions) ? rec.functions : [];
        const fnNames = rawFns.map((f) =>
          typeof f === 'string' ? f : String((f as { name?: string })?.name ?? f)
        );
        if (!collected.some((c) => c.id === (id || title))) {
          collected.push({
            id: id || title,
            title: title || 'Celebration',
            functions: fnNames,
          });
        }
      }
    } catch {
      // ignore invalid JSON in storage
    }
  }
  return collected;
}

function recalcSummary(list: HouseholdRecord[]) {
  return {
    household_count: list.length,
    guest_count: list.reduce((sum, r) => sum + (Number(r.member_count) || 1), 0),
  };
}

export function GuestsPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [celebrations, setCelebrations] = useState<CelebrationOption[]>(() =>
    readLocalCelebrations()
  );
  const [selectedCelebrationId, setSelectedCelebrationId] = useState<string>(() => {
    const local = readLocalCelebrations();
    return local[0]?.id || 'default-celebration';
  });

  const [households, setHouseholds] = useState<HouseholdRecord[]>([]);
  const [summary, setSummary] = useState({ household_count: 0, guest_count: 0 });
  const [duplicateAlert, setDuplicateAlert] = useState<DuplicatePair | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFunction, setSelectedFunction] = useState('ALL');
  const [selectedGroup, setSelectedGroup] = useState('ALL');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [titleInput, setTitleInput] = useState('');
  const [addressInput, setAddressInput] = useState('');
  const [membersInput, setMembersInput] = useState(2);
  const [relationshipInput, setRelationshipInput] = useState('');
  const [groupInput, setGroupInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [langLabel, setLangLabel] = useState('English');
  const [langScript, setLangScript] = useState('');
  const [langVariant, setLangVariant] = useState<LanguageVariant>('slate');
  const [deliveryMethod, setDeliveryMethod] = useState('Digital Card (WhatsApp)');
  const [chosenFunctions, setChosenFunctions] = useState<string[]>([]);
  const [customFunctionInput, setCustomFunctionInput] = useState('');

  useEffect(() => {
    let active = true;
    fetchCelebrationsList()
      .then((remote) => {
        if (!active || !Array.isArray(remote) || remote.length === 0) return;
        setCelebrations((prev) => {
          const merged = [...remote];
          for (const item of prev) {
            if (!merged.some((m) => m.id === item.id)) {
              merged.push(item);
            }
          }
          return merged;
        });
        setSelectedCelebrationId((curr) =>
          curr && curr !== 'default-celebration' ? curr : remote[0].id
        );
      })
      .catch(() => {
        // backend offline
      });
    return () => {
      active = false;
    };
  }, []);

  const activeCelebration = useMemo(
    () => celebrations.find((c) => c.id === selectedCelebrationId) || null,
    [celebrations, selectedCelebrationId]
  );

  const loadGuests = useCallback(async () => {
    if (!selectedCelebrationId) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchHouseholdsByCelebration(selectedCelebrationId);
      const list = Array.isArray(data?.households) ? data.households : [];
      setHouseholds(list);
      setSummary({
        household_count: Number(data?.summary?.household_count ?? list.length),
        guest_count: Number(
          data?.summary?.guest_count ??
            list.reduce((sum, r) => sum + (Number(r.member_count) || 1), 0)
        ),
      });
      setDuplicateAlert(data?.duplicate_alert ?? null);
    } catch {
      setHouseholds([]);
    } finally {
      setLoading(false);
    }
  }, [selectedCelebrationId]);

  useEffect(() => {
    loadGuests();
  }, [loadGuests]);

  const functionOptions = useMemo(() => {
    const fromCel = Array.isArray(activeCelebration?.functions)
      ? activeCelebration.functions
      : [];
    const fromRows = households.flatMap((h) =>
      Array.isArray(h.assigned_functions) ? h.assigned_functions : []
    );
    return Array.from(new Set([...fromCel, ...fromRows])).filter(Boolean);
  }, [activeCelebration?.functions, households]);

  const modalFunctionOptions = useMemo(() => {
    return Array.from(new Set([...functionOptions, ...chosenFunctions])).filter(Boolean);
  }, [functionOptions, chosenFunctions]);

  const groupOptions = useMemo(() => {
    return Array.from(
      new Set(
        households
          .map((h) => String(h.household_group || h.relationship || '').trim())
          .filter(Boolean)
      )
    );
  }, [households]);

  const filteredHouseholds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return households.filter((item) => {
      const title = String(item.household_title || '').toLowerCase();
      const addr = String(item.form_of_address || '').toLowerCase();
      const phone = String(item.phone || '').toLowerCase();
      const city = String(item.city || '').toLowerCase();
      const rel = String(item.relationship || '').toLowerCase();

      const matchesSearch =
        !q ||
        title.includes(q) ||
        addr.includes(q) ||
        phone.includes(q) ||
        city.includes(q) ||
        rel.includes(q);

      const fns = Array.isArray(item.assigned_functions)
        ? item.assigned_functions
        : [];
      const matchesFunction =
        selectedFunction === 'ALL' || fns.includes(selectedFunction);

      const itemGroup = String(item.household_group || item.relationship || '');
      const matchesGroup =
        selectedGroup === 'ALL' || itemGroup === selectedGroup;

      return matchesSearch && matchesFunction && matchesGroup;
    });
  }, [households, searchQuery, selectedFunction, selectedGroup]);

  const resetForm = () => {
    setEditingId(null);
    setTitleInput('');
    setAddressInput('');
    setMembersInput(2);
    setRelationshipInput('');
    setGroupInput('');
    setPhoneInput('');
    setCityInput('');
    setLangLabel('English');
    setLangScript('');
    setLangVariant('slate');
    setDeliveryMethod('Digital Card (WhatsApp)');
    setChosenFunctions(activeCelebration?.functions || []);
    setCustomFunctionInput('');
  };

  const openAddModal = () => {
    resetForm();
    setChosenFunctions(activeCelebration?.functions || []);
    setIsAddOpen(true);
  };

  const openEditModal = (row: HouseholdRecord) => {
    setEditingId(row.id);
    setTitleInput(row.household_title || '');
    setAddressInput(row.form_of_address || '');
    setMembersInput(Number(row.member_count) || 1);
    setRelationshipInput(row.relationship || '');
    setGroupInput(row.household_group || '');
    setPhoneInput(row.phone || '');
    setCityInput(row.city || '');
    setLangLabel(row.language?.label || 'English');
    setLangScript(row.language?.script || '');
    setLangVariant(
      row.language?.variant === 'emerald' || row.language?.variant === 'violet'
        ? row.language.variant
        : 'slate'
    );
    setDeliveryMethod(row.delivery_method || 'Digital Card (WhatsApp)');
    setChosenFunctions(
      Array.isArray(row.assigned_functions) ? row.assigned_functions : []
    );
    setCustomFunctionInput('');
    setIsAddOpen(true);
  };

  const handleDeleteHousehold = async (id: string) => {
    setErrorMsg(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/households/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        await loadGuests();
        return;
      }
    } catch {
      // fallback to local list update when offline or endpoint not yet added
    }

    setHouseholds((prev) => {
      const next = prev.filter((item) => item.id !== id);
      setSummary(recalcSummary(next));
      return next;
    });
  };

  const toggleFunction = (fnName: string) => {
    setChosenFunctions((prev) =>
      prev.includes(fnName) ? prev.filter((f) => f !== fnName) : [...prev, fnName]
    );
  };

  const handleAddCustomFunction = () => {
    const trimmed = customFunctionInput.trim();
    if (!trimmed) return;
    setChosenFunctions((prev) => (prev.includes(trimmed) ? prev : [...prev, trimmed]));
    setCustomFunctionInput('');
  };

  const handleMerge = async () => {
    if (!duplicateAlert?.primary?.id || !duplicateAlert?.duplicate?.id) return;
    try {
      await mergeDuplicateHouseholds(
        duplicateAlert.primary.id,
        duplicateAlert.duplicate.id
      );
      await loadGuests();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Merge failed');
    }
  };

  const handleCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const celId = selectedCelebrationId || 'default-celebration';
    setErrorMsg(null);
    try {
      const text = await file.text();
      const parsed = parseHouseholdsCsv(
        text,
        celId,
        activeCelebration?.functions || []
      );
      if (!parsed.length) {
        setErrorMsg('No valid rows found in CSV file.');
        return;
      }
      await bulkImportHouseholds(celId, parsed, 'Recent CSV Import');
      await loadGuests();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `${err.message} (Ensure FastAPI backend is running on port 8000)`
          : 'CSV import failed'
      );
    }
  };

  const handleSaveHousehold = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) return;

    const celId = selectedCelebrationId || 'default-celebration';
    setSubmitting(true);
    setErrorMsg(null);

    const payload: CreateHouseholdInput = {
      celebration_id: celId,
      household_title: titleInput.trim(),
      form_of_address: addressInput.trim() || titleInput.trim(),
      member_count: Number(membersInput) || 1,
      relationship: relationshipInput.trim(),
      household_group: (groupInput || relationshipInput).trim(),
      phone: phoneInput.trim(),
      city: cityInput.trim(),
      language_label: langLabel,
      language_script: langScript.trim() || null,
      language_variant: langVariant,
      assigned_functions: chosenFunctions,
      delivery_method: deliveryMethod,
      source_label: editingId ? 'Edited Entry' : 'Manual Entry',
    };

    try {
      if (editingId) {
        const res = await fetch(
          `${API_BASE_URL}/api/households/${encodeURIComponent(editingId)}`,
          {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          }
        );
        if (!res.ok) {
          throw new Error('Backend update unavailable');
        }
        await loadGuests();
      } else {
        await createHouseholdRecord(payload);
        await loadGuests();
      }
    } catch {
      if (editingId) {
        setHouseholds((prev) => {
          const next = prev.map((item) =>
            item.id === editingId
              ? {
                  ...item,
                  household_title: payload.household_title,
                  form_of_address: payload.form_of_address,
                  member_count: payload.member_count,
                  relationship: payload.relationship,
                  household_group: payload.household_group,
                  phone: payload.phone,
                  city: payload.city,
                  language: {
                    label: payload.language_label,
                    script: payload.language_script,
                    variant: payload.language_variant,
                  },
                  assigned_functions: payload.assigned_functions,
                  delivery_method: payload.delivery_method,
                  source_label: 'Edited Entry',
                }
              : item
          );
          setSummary(recalcSummary(next));
          return next;
        });
      } else {
        const localRecord: HouseholdRecord = {
          id: `local-${Date.now()}`,
          celebration_id: celId,
          household_title: payload.household_title,
          form_of_address: payload.form_of_address,
          member_count: payload.member_count,
          relationship: payload.relationship,
          household_group: payload.household_group,
          phone: payload.phone,
          city: payload.city,
          language: {
            label: payload.language_label,
            script: payload.language_script,
            variant: payload.language_variant,
          },
          assigned_functions: payload.assigned_functions,
          delivery_method: payload.delivery_method,
          source_label: 'Manual Entry',
        };
        setHouseholds((prev) => {
          const next = [localRecord, ...prev];
          setSummary(recalcSummary(next));
          return next;
        });
      }
    } finally {
      resetForm();
      setIsAddOpen(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] px-6 py-7 font-['Lato',sans-serif] text-[#24141B]">
      <div className="mx-auto max-w-6xl space-y-5">
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E4DDD2] bg-gradient-to-r from-[#F3ECE1] via-[#FAF7F2] to-[#EFE6D8] px-6 py-5 shadow-xs sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2.5 text-xs">
              {celebrations.length > 0 ? (
                <select
                  value={selectedCelebrationId}
                  onChange={(e) => setSelectedCelebrationId(e.target.value)}
                  className="rounded-full bg-[#4A1525] px-3 py-1 font-semibold text-[#FDF9F4] focus:outline-none"
                >
                  {celebrations.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#2A0E19]">
                      {c.title}
                    </option>
                  ))}
                </select>
              ) : (
                <span className="rounded-full bg-[#4A1525] px-3 py-1 font-semibold tracking-wide text-[#FDF9F4]">
                  {activeCelebration?.title || 'Active Celebration'}
                </span>
              )}
              <span className="font-medium text-[#6B5860]">
                {summary.household_count} Households &bull; {summary.guest_count}{' '}
                Guests
              </span>
            </div>
            <h1 className="font-['Yrsa',serif] text-3xl font-bold tracking-tight text-[#2A0E19]">
              Guests &amp; Households
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,text/csv"
              onChange={handleCsvFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D8CBB8] bg-white px-4 py-2.5 text-sm font-semibold text-[#3B1E32] shadow-xs transition hover:border-[#B6935C] hover:bg-[#FCF9F4]"
            >
              Import Guest List
            </button>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#4A1525] px-4 py-2.5 text-sm font-semibold text-[#FDF9F4] shadow-sm transition hover:bg-[#380F1C]"
            >
              + Add Guest / Household
            </button>
          </div>
        </section>

        {errorMsg && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-xs font-semibold text-red-900">
            {errorMsg}
          </div>
        )}

        {duplicateAlert && (
          <section className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E5B873] border-l-4 border-l-[#B87A24] bg-[#FDF4E7] px-5 py-4 shadow-xs sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-[#3D2514]">
                Possible duplicate guest detected:{' '}
                {duplicateAlert.duplicate?.household_title} (
                {duplicateAlert.duplicate?.phone})
              </p>
              <p className="mt-0.5 text-xs text-[#6E4D32]">
                Found in both &ldquo;
                {duplicateAlert.primary?.household_group ||
                  duplicateAlert.primary?.source_label}
                &rdquo; and &ldquo;
                {duplicateAlert.duplicate?.household_group ||
                  duplicateAlert.duplicate?.source_label}
                &rdquo;. Merge records to avoid sending two invitations.
              </p>
            </div>
            <button
              type="button"
              onClick={handleMerge}
              className="shrink-0 cursor-pointer self-start rounded-xl border border-[#D7BE96] bg-white px-4 py-2 text-xs font-bold text-[#3D2514] shadow-xs transition hover:bg-[#FAF1E4] sm:self-center"
            >
              Review &amp; Merge
            </button>
          </section>
        )}

        <section className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] p-4 shadow-xs md:grid-cols-12">
          <div className="md:col-span-6">
            <label className="mb-1.5 block text-xs font-bold text-[#4A353E]">
              Search guests or households
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Name, phone, city, or relationship..."
              className="w-full rounded-xl border border-[#E2D8CA] bg-white px-3.5 py-2.5 text-sm text-[#24141B] placeholder-[#9B8B90] focus:border-[#8A6A38] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label className="mb-1.5 block text-xs font-bold text-[#4A353E]">
              Filter by function
            </label>
            <select
              value={selectedFunction}
              onChange={(e) => setSelectedFunction(e.target.value)}
              className="w-full rounded-xl border border-[#E2D8CA] bg-white px-3.5 py-2.5 text-sm font-medium text-[#24141B] focus:border-[#8A6A38] focus:outline-none"
            >
              <option value="ALL">
                All Functions ({functionOptions.length})
              </option>
              {functionOptions.map((fn) => (
                <option key={fn} value={fn}>
                  {fn}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="mb-1.5 block text-xs font-bold text-[#4A353E]">
              Household group
            </label>
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full rounded-xl border border-[#E2D8CA] bg-white px-3.5 py-2.5 text-sm font-medium text-[#24141B] focus:border-[#8A6A38] focus:outline-none"
            >
              <option value="ALL">All Family &amp; Friend Groups</option>
              {groupOptions.map((grp) => (
                <option key={grp} value={grp}>
                  {grp}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#EAE2D6] bg-[#F3ECE1] text-xs font-bold tracking-wide text-[#5E4952]">
                  <th className="px-6 py-3.5">Household &amp; Form of Address</th>
                  <th className="px-4 py-3.5">Relationship</th>
                  <th className="px-4 py-3.5">Phone &amp; City</th>
                  <th className="px-4 py-3.5">Language</th>
                  <th className="px-4 py-3.5">Assigned Functions</th>
                  <th className="px-4 py-3.5">Method</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE8DD] text-sm">
                {loading && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-xs text-[#756269]"
                    >
                      Loading households...
                    </td>
                  </tr>
                )}

                {!loading &&
                  filteredHouseholds.map((row) => {
                    const variant: LanguageVariant =
                      row.language?.variant === 'emerald' ||
                      row.language?.variant === 'violet'
                        ? row.language.variant
                        : 'slate';
                    const fns = Array.isArray(row.assigned_functions)
                      ? row.assigned_functions
                      : [];

                    return (
                      <tr
                        key={row.id}
                        className="transition-colors hover:bg-[#F5EFE6]"
                      >
                        <td className="px-6 py-4">
                          <div className="font-bold text-[#2B121D]">
                            {row.household_title}
                          </div>
                          <div className="mt-0.5 text-xs text-[#756269]">
                            Address as: &ldquo;{row.form_of_address}&rdquo; &bull;{' '}
                            {row.member_count} members
                          </div>
                        </td>

                        <td className="px-4 py-4 font-medium text-[#3D2B33]">
                          {row.relationship}
                        </td>

                        <td className="px-4 py-4">
                          <div className="font-medium text-[#2B121D]">
                            {row.phone}
                          </div>
                          <div className="mt-0.5 text-xs text-[#756269]">
                            {row.city}
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${LANGUAGE_BADGE_CLASSES[variant]}`}
                          >
                            {row.language?.label || 'English'}
                            {row.language?.script && (
                              <span>({row.language.script})</span>
                            )}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex flex-wrap gap-1.5">
                            {fns.map((fn, idx) => (
                              <span
                                key={`${row.id}-${fn}`}
                                className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                  FUNCTION_BADGE_PALETTE[
                                    idx % FUNCTION_BADGE_PALETTE.length
                                  ]
                                }`}
                              >
                                {fn}
                              </span>
                            ))}
                          </div>
                        </td>

                        <td className="px-4 py-4 text-xs font-bold text-[#4A1525]">
                          {row.delivery_method}
                        </td>

                        <td className="px-6 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditModal(row)}
                              className="cursor-pointer rounded-lg border border-[#D8CBB8] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B1E32] transition hover:bg-[#EFE7DC]"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => void handleDeleteHousehold(row.id)}
                              className="cursor-pointer rounded-lg bg-[#FCE8EE] px-3 py-1.5 text-xs font-semibold text-[#9F1D48] transition hover:bg-[#F8D4DF]"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                {!loading && filteredHouseholds.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-xs text-[#756269]"
                    >
                      No households recorded yet for this celebration.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F0D14]/45 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[#E4DDD2] bg-[#FAF8F5] p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#E4DDD2] pb-3">
              <h2 className="font-['Yrsa',serif] text-2xl font-bold text-[#2A0E19]">
                {editingId ? 'Edit Guest Household' : 'Add Guest Household'}
              </h2>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setIsAddOpen(false);
                }}
                className="cursor-pointer rounded-lg px-2 py-1 text-xs font-bold text-[#6D5B62] hover:bg-[#EFE7DC]"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSaveHousehold} className="space-y-3.5 text-sm">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                  Household Formal Title *
                </label>
                <input
                  required
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Card Form of Address
                  </label>
                  <input
                    value={addressInput}
                    onChange={(e) => setAddressInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Members Count
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={membersInput}
                    onChange={(e) => setMembersInput(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Phone
                  </label>
                  <input
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    City
                  </label>
                  <input
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Relationship
                  </label>
                  <input
                    value={relationshipInput}
                    onChange={(e) => setRelationshipInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Household Group
                  </label>
                  <input
                    value={groupInput}
                    onChange={(e) => setGroupInput(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Language
                  </label>
                  <input
                    value={langLabel}
                    onChange={(e) => setLangLabel(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Script (Optional)
                  </label>
                  <input
                    value={langScript}
                    onChange={(e) => setLangScript(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                    Badge Style
                  </label>
                  <select
                    value={langVariant}
                    onChange={(e) =>
                      setLangVariant(e.target.value as LanguageVariant)
                    }
                    className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                  >
                    <option value="slate">Slate</option>
                    <option value="emerald">Emerald</option>
                    <option value="violet">Violet</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#4A353E]">
                  Method
                </label>
                <select
                  value={deliveryMethod}
                  onChange={(e) => setDeliveryMethod(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD4C5] bg-white px-3.5 py-2 focus:border-[#8A6A38] focus:outline-none"
                >
                  <option value="Digital Card (WhatsApp)">Digital Card (WhatsApp)</option>
                  <option value="Printed Card + WhatsApp">Printed Card + WhatsApp</option>
                  <option value="Personal Visit + Digital Card">Personal Visit + Digital Card</option>
                  <option value="Email / SMS">Email / SMS</option>
                </select>
              </div>

              <div>
                <div className="mb-1.5 text-xs font-bold text-[#4A353E]">
                  Assigned Functions
                </div>
                {modalFunctionOptions.length > 0 ? (
                  <div className="mb-2.5 flex flex-wrap gap-2">
                    {modalFunctionOptions.map((fn) => {
                      const active = chosenFunctions.includes(fn);
                      return (
                        <button
                          key={fn}
                          type="button"
                          onClick={() => toggleFunction(fn)}
                          className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition ${
                            active
                              ? 'border-[#4A1525] bg-[#4A1525] text-[#FDF9F4]'
                              : 'border-[#DFD4C5] bg-white text-[#3D2B33] hover:bg-[#F5EFE6]'
                          }`}
                        >
                          {active ? `✓ ${fn}` : fn}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="mb-2 text-xs text-[#756269]">
                    No functions added for this celebration yet.
                  </p>
                )}

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customFunctionInput}
                    onChange={(e) => setCustomFunctionInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomFunction();
                      }
                    }}
                    placeholder="Add function name (e.g., Ceremony, Dinner)..."
                    className="flex-1 rounded-xl border border-[#DFD4C5] bg-white px-3 py-1.5 text-xs focus:border-[#8A6A38] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomFunction}
                    className="cursor-pointer rounded-xl border border-[#D8CBB8] bg-white px-3 py-1.5 text-xs font-bold text-[#3B1E32] transition hover:bg-[#F5EFE6]"
                  >
                    + Add
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-[#E4DDD2] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setIsAddOpen(false);
                  }}
                  className="cursor-pointer rounded-xl border border-[#DFD4C5] bg-white px-4 py-2 text-xs font-bold text-[#4A353E] hover:bg-[#F5EFE6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer rounded-xl bg-[#4A1525] px-5 py-2 text-xs font-bold text-[#FDF9F4] hover:bg-[#380F1C] disabled:opacity-50"
                >
                  {submitting
                    ? 'Saving...'
                    : editingId
                      ? 'Update Household'
                      : 'Save Household'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}