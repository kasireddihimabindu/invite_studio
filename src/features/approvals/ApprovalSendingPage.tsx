import type { ApprovalBucket, ApprovalItem } from "./types";
import React, { useMemo, useState } from "react";
import { BUCKET_COUNTS, INITIAL_APPROVAL_ITEMS } from "./data";
import "./approval-sending.css";

type EditMode = "preview" | "phone";

const TABS: { key: ApprovalBucket; label: string }[] = [
  { key: "awaiting", label: "Awaiting Approval" },
  { key: "approved", label: "Approved & Ready" },
  { key: "delivered", label: "Delivered" },
  { key: "failed", label: "Failed / Retry" },
];

export const ApprovalSendingPage: React.FC = () => {
  const [items, setItems] = useState<ApprovalItem[]>(INITIAL_APPROVAL_ITEMS);
  const [activeTab, setActiveTab] = useState<ApprovalBucket>("awaiting");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMode, setEditMode] = useState<EditMode>("preview");
  const [draftValue, setDraftValue] = useState("");
  const [phoneById, setPhoneById] = useState<Record<string, string>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const bucketDeltas = useMemo(() => {
    const base: Record<ApprovalBucket, number> = {
      awaiting: 0,
      approved: 0,
      delivered: 0,
      failed: 0,
    };

    const initialById = new Map(INITIAL_APPROVAL_ITEMS.map((i) => [i.id, i]));
    for (const item of items) {
      const initial = initialById.get(item.id);
      if (initial && initial.bucket !== item.bucket) {
        base[initial.bucket] -= 1;
        base[item.bucket] += 1;
      }
    }
    return base;
  }, [items]);

  const tabCounts = useMemo(() => {
    return {
      awaiting: Math.max(0, BUCKET_COUNTS.awaiting + bucketDeltas.awaiting),
      approved: Math.max(0, BUCKET_COUNTS.approved + bucketDeltas.approved),
      delivered: Math.max(0, BUCKET_COUNTS.delivered + bucketDeltas.delivered),
      failed: Math.max(0, BUCKET_COUNTS.failed + bucketDeltas.failed),
    };
  }, [bucketDeltas]);

  const visibleItems = useMemo(() => {
    if (activeTab === "awaiting") {
      return items.filter((item) => item.bucket === "awaiting");
    }
    return items.filter((item) => item.bucket === activeTab);
  }, [items, activeTab]);

  const selectedCount = useMemo(
    () => items.filter((i) => i.selected).length,
    [items]
  );

  const printQueueCount = useMemo(
    () =>
      Math.max(
        0,
        12 +
          items.filter(
            (i) => i.channel.toLowerCase().includes("printed") && i.bucket === "approved"
          ).length
      ),
    [items]
  );

  const updateItem = (id: string, patch: Partial<ApprovalItem>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleApproveSelected = () => {
    if (selectedCount === 0) {
      setToastMessage("No households selected for batch approval.");
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.selected
          ? {
              ...item,
              status: "Approved & Ready",
              bucket: "approved",
              history: "Approved in batch · Ready to share",
              selected: false,
            }
          : item
      )
    );
    setToastMessage(`Approved ${selectedCount} household(s) for sending.`);
  };

  const startEdit = (item: ApprovalItem, mode: EditMode) => {
    setEditingId(item.id);
    setEditMode(mode);
    setDraftValue(
      mode === "phone" ? phoneById[item.id] ?? "" : item.preview
    );
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraftValue("");
  };

  const saveEdit = (item: ApprovalItem) => {
    const trimmed = draftValue.trim();
    if (!trimmed) return;

    if (editMode === "phone") {
      setPhoneById((prev) => ({ ...prev, [item.id]: trimmed }));
      updateItem(item.id, {
        status: "Approved & Ready",
        bucket: "approved",
        history: `Phone updated (${trimmed}) · Ready to retry`,
      });
      setToastMessage(`Updated phone for ${item.household}.`);
    } else {
      updateItem(item.id, {
        preview: trimmed,
        history: "Greeting edited by Host · Pending re-check",
      });
      setToastMessage(`Updated greeting preview for ${item.household}.`);
    }

    cancelEdit();
  };

  const statusClass = (status: ApprovalItem["status"]) => {
    switch (status) {
      case "Awaiting Approval":
        return "status-badge status-awaiting";
      case "Delivered":
        return "status-badge status-delivered";
      case "Send Failed":
        return "status-badge status-failed";
      case "Approved & Ready":
        return "status-badge status-approved";
    }
  };

  return (
    <section className="approval-page" aria-label="Approval and Sending">
      <header className="approval-hero">
        <div>
          <div className="approval-hero-meta">
            <span className="approval-event-pill">
              Zoya &amp; Farhan&apos;s Nikah &amp; Walima
            </span>
            <span className="approval-hero-sub">
              Host approval &amp; permitted sharing
            </span>
          </div>
          <h1>Approval &amp; Sending</h1>
        </div>

        <div className="approval-hero-actions">
          <button
            type="button"
            className="btn-queue"
            onClick={() => window.print()}
          >
            Print Queue ({printQueueCount})
          </button>
          <button
            type="button"
            className="btn-approve-selected"
            onClick={handleApproveSelected}
          >
            ✓ Approve Selected{selectedCount ? ` (${selectedCount})` : ""}
          </button>
        </div>
      </header>

      <div className="approval-guardrail">
        <strong>Host Approval Required:</strong> No invitation is ever sent
        automatically. Preview each household&apos;s personalised greeting,
        approve it, and share individually via permitted WhatsApp integration or
        your chosen method.
      </div>

      {toastMessage && (
        <div className="approval-guardrail" role="status">
          {toastMessage}
        </div>
      )}

      <div className="approval-tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            className={`approval-tab ${
              activeTab === tab.key ? "is-active" : ""
            }`}
            onClick={() => {
              setActiveTab(tab.key);
              cancelEdit();
            }}
          >
            {tab.label} ({tabCounts[tab.key]})
          </button>
        ))}
      </div>

      <div className="approval-table-wrap">
        <table className="approval-table">
          <thead>
            <tr>
              <th>Guest &amp; Personalised Preview</th>
              <th>Channel</th>
              <th>Status</th>
              <th>Approval &amp; Send History</th>
              <th>Host Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  No households in this tab right now.
                </td>
              </tr>
            ) : (
              visibleItems.map((item) => {
                const isEditingThis = editingId === item.id;

                return (
                  <tr key={item.id}>
                    <td>
                      <div className="household-title">{item.household}</div>
                      {isEditingThis && editMode === "preview" ? (
                        <div className="actions-row">
                          <input
                            type="text"
                            aria-label={`Edit greeting for ${item.household}`}
                            value={draftValue}
                            onChange={(e) => setDraftValue(e.target.value)}
                          />
                          <button
                            type="button"
                            className="btn-ghost-sm"
                            onClick={() => saveEdit(item)}
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            className="link-reject"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="household-preview">{item.preview}</div>
                      )}

                      {isEditingThis && editMode === "phone" && (
                        <div className="actions-row">
                          <input
                            type="tel"
                            aria-label={`Edit phone number for ${item.household}`}
                            placeholder="+91 98XXX XXXXX"
                            value={draftValue}
                            onChange={(e) => setDraftValue(e.target.value)}
                          />
                          <button
                            type="button"
                            className="btn-ghost-sm"
                            onClick={() => saveEdit(item)}
                          >
                            Save Phone
                          </button>
                          <button
                            type="button"
                            className="link-reject"
                            onClick={cancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      )}

                      {!isEditingThis && phoneById[item.id] && (
                        <div className="household-preview">
                          Phone: {phoneById[item.id]}
                        </div>
                      )}
                    </td>
                    <td>
                      <div className="channel-text">{item.channel}</div>
                    </td>
                    <td>
                      <span className={statusClass(item.status)}>
                        {item.status}
                      </span>
                    </td>
                    <td>{item.history}</td>
                    <td>
                      <div className="actions-col">
                        {item.status === "Awaiting Approval" && (
                          <>
                            <button
                              type="button"
                              className="btn-teal"
                              onClick={() => {
                                updateItem(item.id, {
                                  status: "Approved & Ready",
                                  bucket: "approved",
                                  history: "Approved by Host · Ready to share",
                                  selected: false,
                                });
                                setToastMessage(
                                  `Approved ${item.household}.`
                                );
                              }}
                            >
                              Approve &amp; Share
                            </button>
                            <div className="actions-row">
                              <button
                                type="button"
                                className="btn-ghost-sm"
                                onClick={() => startEdit(item, "preview")}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="link-reject"
                                onClick={() => {
                                  updateItem(item.id, {
                                    status: "Send Failed",
                                    bucket: "failed",
                                    history:
                                      "Rejected by Host · Needs revision",
                                    selected: false,
                                  });
                                  setToastMessage(
                                    `Moved ${item.household} to Failed / Retry for revision.`
                                  );
                                }}
                              >
                                Reject
                              </button>
                            </div>
                          </>
                        )}

                        {item.status === "Delivered" && (
                          <button
                            type="button"
                            className="link-receipt"
                            onClick={() =>
                              setToastMessage(
                                `Receipt for ${item.household}: ${item.history}`
                              )
                            }
                          >
                            View Receipt
                          </button>
                        )}

                        {item.status === "Send Failed" && (
                          <>
                            <button
                              type="button"
                              className="btn-teal"
                              onClick={() => {
                                updateItem(item.id, {
                                  status: "Approved & Ready",
                                  bucket: "approved",
                                  history: "Retried by Host · Queued",
                                });
                                setToastMessage(
                                  `Queued retry for ${item.household}.`
                                );
                              }}
                            >
                              Retry Send
                            </button>
                            <button
                              type="button"
                              className="btn-ghost-sm"
                              onClick={() => startEdit(item, "phone")}
                            >
                              Edit Phone
                            </button>
                          </>
                        )}

                        {item.status === "Approved & Ready" && (
                          <button
                            type="button"
                            className="btn-teal"
                            onClick={() => {
                              updateItem(item.id, {
                                status: "Delivered",
                                bucket: "delivered",
                                history: "Shared via WhatsApp · Just now",
                              });
                              setToastMessage(
                                `Shared invitation with ${item.household}.`
                              );
                            }}
                          >
                            Share on WhatsApp
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};