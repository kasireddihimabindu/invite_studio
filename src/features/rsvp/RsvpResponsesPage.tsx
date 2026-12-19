import React, { useMemo, useState } from "react";
import { INITIAL_RSVPS, RSVP_KPI_BASE } from "./data";
import type { RsvpRecord, RsvpStatus } from "./types";
import "./rsvp.css";

const escapeCsv = (value: string | number) =>
  `"${String(value).replace(/"/g, '""')}"`;

export const RsvpResponsesPage: React.FC = () => {
  const [rsvps] = useState<RsvpRecord[]>(INITIAL_RSVPS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | RsvpStatus>("All");
  const [viewBy, setViewBy] = useState<"Households" | "Guests">("Households");
  const [notice, setNotice] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rsvps.filter((item) => {
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.household.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.dietaryAccessibility.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [rsvps, search, statusFilter]);

  const totalGuestsInView = useMemo(
    () => filtered.reduce((sum, item) => sum + item.guestCount, 0),
    [filtered]
  );

  const badgeClass = (status: RsvpStatus) => {
    switch (status) {
      case "Accepted":
        return "rsvp-badge rsvp-badge-accepted";
      case "Awaiting":
        return "rsvp-badge rsvp-badge-awaiting";
      case "Declined":
        return "rsvp-badge rsvp-badge-declined";
    }
  };

  const badgeText = (item: RsvpRecord) => {
    if (item.status === "Accepted") return `Accepted · ${item.guestCount} guests`;
    if (item.status === "Declined") return "Declined · 0 guests";
    return "Awaiting Response";
  };

  const handleExport = () => {
    const headers = [
      "View Mode",
      "Household",
      "City",
      "Status",
      "Guests",
      "Functions Attending",
      "Dietary & Accessibility",
      "History",
    ];
    const rows = filtered.map((r) => [
      escapeCsv(viewBy),
      escapeCsv(r.household),
      escapeCsv(r.city),
      escapeCsv(r.status),
      escapeCsv(r.guestCount),
      escapeCsv(r.functionsAttending),
      escapeCsv(r.dietaryAccessibility),
      escapeCsv(r.history),
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rsvp-${viewBy.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setNotice(`Exported ${viewBy.toLowerCase()} list to rsvp-${viewBy.toLowerCase()}.csv.`);
  };

  return (
    <section className="rsvp-page" aria-label="RSVP and Responses">
      <header className="rsvp-hero">
        <div>
          <div className="rsvp-hero-meta">
            <span className="rsvp-event-pill">
              Zoya &amp; Farhan&apos;s Nikah &amp; Walima
            </span>
            <span className="rsvp-hero-sub">
              {viewBy === "Households"
                ? "Household & individual attendance"
                : `Individual guest rollup (${totalGuestsInView} guests shown)`}
            </span>
          </div>
          <h1>RSVP &amp; Responses</h1>
        </div>

        <div className="rsvp-hero-actions">
          <button
            type="button"
            className="btn-rsvp-outline"
            onClick={handleExport}
          >
            ↓ Export Attendance
          </button>
          <button
            type="button"
            className="btn-rsvp-primary"
            onClick={() =>
              setNotice("Queued polite reminders for awaiting households.")
            }
          >
            Send Polite Reminders
          </button>
        </div>
      </header>

      <div className="rsvp-kpi-grid">
        <div className="kpi-card kpi-invited">
          <div className="kpi-label">Invited</div>
          <div className="kpi-value">{RSVP_KPI_BASE.invited}</div>
        </div>

        <div className="kpi-card kpi-delivered">
          <div className="kpi-label">Delivered</div>
          <div className="kpi-value">{RSVP_KPI_BASE.delivered}</div>
        </div>

        <div className="kpi-card kpi-viewed">
          <div className="kpi-label">Viewed</div>
          <div className="kpi-value">{RSVP_KPI_BASE.viewed}</div>
        </div>

        <div className="kpi-card kpi-accepted">
          <div className="kpi-label">Accepted</div>
          <div className="kpi-value">{RSVP_KPI_BASE.accepted}</div>
        </div>

        <div className="kpi-card kpi-declined">
          <div className="kpi-label">Declined</div>
          <div className="kpi-value">{RSVP_KPI_BASE.declined}</div>
        </div>

        <div className="kpi-card kpi-awaiting">
          <div className="kpi-label">Awaiting</div>
          <div className="kpi-value">{RSVP_KPI_BASE.awaiting}</div>
        </div>
      </div>

      <div className="rsvp-filter-card">
        <div className="rsvp-filter-group">
          <label htmlFor="rsvp-search-input">Search guest or household</label>
          <input
            id="rsvp-search-input"
            type="search"
            className="rsvp-input"
            placeholder="Search by name, dietary note, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="rsvp-filter-group">
          <label htmlFor="rsvp-status-select">RSVP status</label>
          <select
            id="rsvp-status-select"
            className="rsvp-select"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "All" | RsvpStatus)
            }
          >
            <option value="All">All Responses</option>
            <option value="Accepted">Accepted</option>
            <option value="Awaiting">Awaiting</option>
            <option value="Declined">Declined</option>
          </select>
        </div>

        <div className="rsvp-filter-group">
          <label htmlFor="rsvp-view-select">View by</label>
          <select
            id="rsvp-view-select"
            className="rsvp-select"
            value={viewBy}
            onChange={(e) =>
              setViewBy(e.target.value as "Households" | "Guests")
            }
          >
            <option value="Households">Households</option>
            <option value="Guests">Guests</option>
          </select>
        </div>
      </div>

      {notice && (
        <div className="rsvp-toast" role="status">
          {notice}
        </div>
      )}

      <div className="rsvp-table-wrap">
        <table className="rsvp-table">
          <thead>
            <tr>
              <th>{viewBy === "Households" ? "Guest / Household" : "Guest Group"}</th>
              <th>Response &amp; Count</th>
              <th>Functions Attending</th>
              <th>Dietary &amp; Accessibility</th>
              <th>Response History</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="rsvp-household">{item.household}</div>
                  <div className="rsvp-city">
                    {viewBy === "Guests"
                      ? `${item.city} · ${item.guestCount} guests`
                      : item.city}
                  </div>
                </td>
                <td>
                  <span className={badgeClass(item.status)}>
                    {badgeText(item)}
                  </span>
                </td>
                <td>{item.functionsAttending}</td>
                <td>{item.dietaryAccessibility}</td>
                <td>{item.history}</td>
                <td>
                  {item.status === "Accepted" && (
                    <button
                      type="button"
                      className="rsvp-link-action"
                      onClick={() =>
                        setNotice(`Opening RSVP update for ${item.household}.`)
                      }
                    >
                      Update
                    </button>
                  )}
                  {item.status === "Awaiting" && (
                    <button
                      type="button"
                      className="rsvp-btn-reminder"
                      onClick={() =>
                        setNotice(`Sent polite reminder to ${item.household}.`)
                      }
                    >
                      Send Reminder
                    </button>
                  )}
                  {item.status === "Declined" && (
                    <button
                      type="button"
                      className="rsvp-link-action"
                      onClick={() =>
                        setNotice(
                          `Note from ${item.household}: ${item.dietaryAccessibility}`
                        )
                      }
                    >
                      View Note
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};