import { type CelebrationFunction } from '../../celebration/types';
import {
  buildGuestGoogleMapsUrl,
  extractDetailsFromMapsUrl,
  formatFullVenueAddress,
} from './locationUtils';

const DIRECTION_PRESETS = [
  'Enter through Gate 2.',
  'Third floor, Flat 302.',
  'Use the entrance beside the temple.',
  'Call the host upon arrival.',
];

interface VenueLocationSectionProps {
  fn: CelebrationFunction;
  onChange: (updated: CelebrationFunction) => void;
}

export function VenueLocationSection({ fn, onChange }: VenueLocationSectionProps) {
  const guestMapsUrl = buildGuestGoogleMapsUrl(fn);
  const formattedAddress = formatFullVenueAddress(fn);

  function handleMapsLinkChange(rawValue: string) {
    // Preserve exact pasted link as-is, even if details cannot be parsed
    const extracted = extractDetailsFromMapsUrl(rawValue);
    onChange({
      ...fn,
      googleMapsUrl: rawValue,
      venueName: fn.venueName || extracted.venueName || '',
      areaOrLocality: fn.areaOrLocality || extracted.areaOrLocality || '',
      city: fn.city || extracted.city || '',
      mapPinAttached: Boolean(rawValue.trim()),
    });
  }

  function handleClearMapsLink() {
    onChange({
      ...fn,
      googleMapsUrl: '',
      mapPinAttached: false,
    });
  }

  const inputCls =
    'w-full rounded-xl border border-[#4B164C]/15 bg-white px-3.5 py-2 text-sm text-[#240B24] placeholder:text-[#8E768A] transition focus:border-[#4B164C] focus:ring-2 focus:ring-[#4B164C]/10 focus:outline-none';
  const labelCls = 'block space-y-1';
  const labelTxt = 'text-xs font-semibold text-[#4B164C]';

  return (
    <div className="rounded-2xl border border-[#4B164C]/10 bg-white p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#84264F]">
            Venue &amp; Address
          </div>
          <p className="mt-0.5 text-xs text-[#6E5668]">
            Paste a Google Maps sharing link and fill in any address fields you want shown to guests.
          </p>
        </div>

        <a
          href={guestMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#4B164C]/20 bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-semibold text-[#4B164C] transition hover:bg-[#F8EEF2]"
        >
          <span>Open in Google Maps</span>
          <span>↗</span>
        </a>
      </div>

      {/* 1. Google Maps Sharing Link Input (Preserved Verbatim) */}
      <div className="rounded-2xl border border-[#4B164C]/10 bg-[#FAF7F2]/70 p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={`maps-link-${fn.id}`} className={labelTxt}>
            Google Maps sharing link
          </label>
          {(fn.googleMapsUrl ?? '').trim().length > 0 && (
            <button
              type="button"
              onClick={handleClearMapsLink}
              className="text-xs font-semibold text-[#84264F] hover:underline"
            >
              Clear link
            </button>
          )}
        </div>
        <input
          id={`maps-link-${fn.id}`}
          type="url"
          value={fn.googleMapsUrl ?? ''}
          onChange={(e) => handleMapsLinkChange(e.target.value)}
          placeholder="Paste Google Maps link (e.g., https://maps.app.goo.gl/... or https://www.google.com/maps/...)"
          className={inputCls}
        />
        {(fn.googleMapsUrl ?? '').trim().length > 0 && (
          <p className="break-all text-[11px] text-[#6E5668]">
            Saved link: <span className="font-medium text-[#240B24]">{fn.googleMapsUrl}</span>
          </p>
        )}
      </div>

      {/* 2. Complete Editable Manual Address Fields (No Lat/Lng) */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        <label className={labelCls}>
          <span className={labelTxt}>Venue / Hall name</span>
          <input
            type="text"
            value={fn.venueName}
            onChange={(e) => onChange({ ...fn, venueName: e.target.value })}
            placeholder="e.g., Chowmahalla Pavilion"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>House / Flat / Plot number</span>
          <input
            type="text"
            value={fn.houseOrPlot}
            onChange={(e) => onChange({ ...fn, houseOrPlot: e.target.value })}
            placeholder="e.g., Flat 302 / Plot 14"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>Floor</span>
          <input
            type="text"
            value={fn.floorNumber}
            onChange={(e) => onChange({ ...fn, floorNumber: e.target.value })}
            placeholder="e.g., 3rd Floor"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>Building / Apartment / Complex</span>
          <input
            type="text"
            value={fn.buildingOrComplex}
            onChange={(e) => onChange({ ...fn, buildingOrComplex: e.target.value })}
            placeholder="e.g., Gulmohar Residency"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>Street / Road</span>
          <input
            type="text"
            value={fn.streetOrRoad}
            onChange={(e) => onChange({ ...fn, streetOrRoad: e.target.value })}
            placeholder="e.g., 100 Feet Road"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>Locality / Area</span>
          <input
            type="text"
            value={fn.areaOrLocality}
            onChange={(e) => onChange({ ...fn, areaOrLocality: e.target.value })}
            placeholder="e.g., Whitefield / Banjara Hills"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>Landmark</span>
          <input
            type="text"
            value={fn.landmark}
            onChange={(e) => onChange({ ...fn, landmark: e.target.value })}
            placeholder="e.g., Near Metro Station"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>City *</span>
          <input
            type="text"
            value={fn.city}
            onChange={(e) => onChange({ ...fn, city: e.target.value })}
            placeholder="e.g., Bengaluru"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>District</span>
          <input
            type="text"
            value={fn.district}
            onChange={(e) => onChange({ ...fn, district: e.target.value })}
            placeholder="e.g., Bengaluru Urban"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>State</span>
          <input
            type="text"
            value={fn.state}
            onChange={(e) => onChange({ ...fn, state: e.target.value })}
            placeholder="e.g., Karnataka"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>PIN code</span>
          <input
            type="text"
            value={fn.pinCode}
            onChange={(e) => onChange({ ...fn, pinCode: e.target.value })}
            placeholder="e.g., 560066"
            className={inputCls}
          />
        </label>

        <label className={labelCls}>
          <span className={labelTxt}>Country</span>
          <input
            type="text"
            value={fn.country}
            onChange={(e) => onChange({ ...fn, country: e.target.value })}
            placeholder="e.g., India"
            className={inputCls}
          />
        </label>
      </div>

      {/* 3. Arrival Directions + Quick Chips */}
      <div className="space-y-2">
        <label className={labelCls}>
          <span className={labelTxt}>Additional directions or arrival instructions</span>
          <textarea
            rows={2}
            value={fn.directions}
            onChange={(e) => onChange({ ...fn, directions: e.target.value })}
            className={inputCls}
          />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {DIRECTION_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() =>
                onChange({
                  ...fn,
                  directions: fn.directions ? `${fn.directions} ${preset}` : preset,
                })
              }
              className="rounded-full border border-[#4B164C]/12 bg-[#F8EEF2] px-3 py-1 text-xs font-medium text-[#4B164C] transition hover:bg-[#EFE0E8]"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Formatted Address Summary + Guest Maps Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#4B164C]/10 bg-[#FAF7F2] px-4 py-3 text-xs">
        <div className="space-y-0.5">
          <div className="font-semibold text-[#4B164C]">
            {fn.venueName || 'Venue Address Preview'}
          </div>
          <div className="text-[#6E5668]">
            {formattedAddress || 'Enter address details above or paste a Google Maps link.'}
          </div>
        </div>
        <a
          href={guestMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#4B164C] px-3.5 py-1.5 font-semibold text-[#F3CF85] transition hover:bg-[#380F39]"
        >
          Open in Google Maps ↗
        </a>
      </div>
    </div>
  );
}