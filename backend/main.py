import json
import sqlite3
import uuid
from typing import Any, List, Literal, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

DB_PATH = "invite_studio.db"

app = FastAPI(title="Invite Studio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DEFAULT_TEMPLATES = [
    {
        "id": "tpl-scalloped",
        "name": "Scalloped Arch",
        "tradition": "Classic Arch",
        "style": "Minimalist",
        "accent": "#8A6A38",
        "surface": "#FCF9F4",
        "border": "#D8CBB8",
    },
    {
        "id": "tpl-olive",
        "name": "Olive & Grace",
        "tradition": "Botanical",
        "style": "Editorial",
        "accent": "#3E6B52",
        "surface": "#F7FBF8",
        "border": "#C5DACD",
    },
    {
        "id": "tpl-courtyard",
        "name": "Warm Courtyard",
        "tradition": "Secular",
        "style": "Contemporary",
        "accent": "#9A5B32",
        "surface": "#FCF7F2",
        "border": "#E5D2BF",
    },
    {
        "id": "tpl-marigold",
        "name": "Marigold Arch",
        "tradition": "Festive",
        "style": "Traditional",
        "accent": "#B87A24",
        "surface": "#FDF9EE",
        "border": "#E9D6A7",
    },
    {
        "id": "tpl-lotus",
        "name": "Lotus Serenity",
        "tradition": "Floral",
        "style": "Minimalist",
        "accent": "#6E4A75",
        "surface": "#FAF6FB",
        "border": "#DFD1E3",
    },
    {
        "id": "tpl-jewel",
        "name": "Jewel Pavilion",
        "tradition": "Royal",
        "style": "Traditional",
        "accent": "#4A1525",
        "surface": "#FAF4F5",
        "border": "#D9C3C9",
    },
]

DUMMY_DRAFTS = [
    {
        "id": "ds-demo-1",
        "celebration_id": "default-celebration",
        "function_name": "Welcome Gathering",
        "script_language": "English",
        "template_id": "tpl-courtyard",
        "custom_artwork_name": None,
        "custom_artwork_data": None,
        "host_names": "The Deshmukh & Rao Families",
        "function_title": "Welcome Gathering",
        "date_time": "14 Feb 2027 · 06:30 PM",
        "venue": "The Courtyard Pavilion, Bengaluru",
        "wording": "With gratitude and joy, The Deshmukh & Rao Families warmly invite [Guest Preferred Form of Address] to join us for an intimate evening welcome.",
        "status": "DRAFT",
    },
    {
        "id": "ds-demo-2",
        "celebration_id": "default-celebration",
        "function_name": "Main Ceremony",
        "script_language": "English",
        "template_id": "tpl-scalloped",
        "custom_artwork_name": None,
        "custom_artwork_data": None,
        "host_names": "The Deshmukh & Rao Families",
        "function_title": "Main Ceremony",
        "date_time": "15 Feb 2027 · 11:30 AM",
        "venue": "The Courtyard Pavilion, Bengaluru",
        "wording": "With gratitude and joy, The Deshmukh & Rao Families warmly invite [Guest Preferred Form of Address] to grace the Main Ceremony with your presence and blessings.",
        "status": "DRAFT",
    },
    {
        "id": "ds-demo-3",
        "celebration_id": "default-celebration",
        "function_name": "Reception Dinner",
        "script_language": "English",
        "template_id": "tpl-olive",
        "custom_artwork_name": None,
        "custom_artwork_data": None,
        "host_names": "The Deshmukh & Rao Families",
        "function_title": "Reception Dinner",
        "date_time": "15 Feb 2027 · 07:30 PM",
        "venue": "Grand Lawn, Bengaluru",
        "wording": "Together with loved ones, The Deshmukh & Rao Families joyfully invite [Guest Preferred Form of Address] to celebrate over dinner and music.",
        "status": "DRAFT",
    },
]


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with get_db() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS celebrations (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                data_json TEXT NOT NULL DEFAULT '{}'
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS households (
                id TEXT PRIMARY KEY,
                celebration_id TEXT NOT NULL,
                household_title TEXT NOT NULL,
                form_of_address TEXT NOT NULL,
                member_count INTEGER NOT NULL DEFAULT 1,
                relationship TEXT NOT NULL DEFAULT '',
                household_group TEXT NOT NULL DEFAULT '',
                phone TEXT NOT NULL DEFAULT '',
                city TEXT NOT NULL DEFAULT '',
                language_label TEXT NOT NULL DEFAULT 'English',
                language_script TEXT,
                language_variant TEXT NOT NULL DEFAULT 'slate',
                assigned_functions_json TEXT NOT NULL DEFAULT '[]',
                delivery_method TEXT NOT NULL DEFAULT 'Digital Card (WhatsApp)',
                source_label TEXT NOT NULL DEFAULT 'Manual Entry',
                duplicate_of_id TEXT
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS design_drafts (
                id TEXT PRIMARY KEY,
                celebration_id TEXT NOT NULL,
                function_name TEXT NOT NULL,
                script_language TEXT NOT NULL DEFAULT 'English',
                template_id TEXT NOT NULL DEFAULT 'tpl-scalloped',
                custom_artwork_name TEXT,
                custom_artwork_data TEXT,
                host_names TEXT NOT NULL DEFAULT '',
                function_title TEXT NOT NULL DEFAULT '',
                date_time TEXT NOT NULL DEFAULT '',
                venue TEXT NOT NULL DEFAULT '',
                wording TEXT NOT NULL DEFAULT '',
                status TEXT NOT NULL DEFAULT 'DRAFT',
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE(celebration_id, function_name)
            )
            """
        )

        existing_drafts = conn.execute("SELECT COUNT(*) AS cnt FROM design_drafts").fetchone()
        if existing_drafts and existing_drafts["cnt"] == 0:
            for d in DUMMY_DRAFTS:
                conn.execute(
                    """
                    INSERT OR IGNORE INTO design_drafts (
                        id, celebration_id, function_name, script_language, template_id,
                        custom_artwork_name, custom_artwork_data, host_names,
                        function_title, date_time, venue, wording, status
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        d["id"],
                        d["celebration_id"],
                        d["function_name"],
                        d["script_language"],
                        d["template_id"],
                        d["custom_artwork_name"],
                        d["custom_artwork_data"],
                        d["host_names"],
                        d["function_title"],
                        d["date_time"],
                        d["venue"],
                        d["wording"],
                        d["status"],
                    ),
                )
        conn.commit()


class CelebrationPayload(BaseModel):
    id: Optional[str] = None
    title: Optional[str] = None
    name: Optional[str] = None
    functions: List[Any] = Field(default_factory=list)


class HouseholdCreate(BaseModel):
    celebration_id: str
    household_title: str
    form_of_address: str
    member_count: int = 1
    relationship: str = ""
    household_group: str = ""
    phone: str = ""
    city: str = ""
    language_label: str = "English"
    language_script: Optional[str] = None
    language_variant: Literal["emerald", "slate", "violet"] = "slate"
    assigned_functions: List[str] = Field(default_factory=list)
    delivery_method: str = "Digital Card (WhatsApp)"
    source_label: str = "Manual Entry"


class BulkHouseholdImportRequest(BaseModel):
    celebration_id: str
    source_label: str = "Recent CSV Import"
    households: List[HouseholdCreate] = Field(default_factory=list)


class MergeDuplicateRequest(BaseModel):
    primary_id: str
    duplicate_id: str


class DesignDraftPayload(BaseModel):
    celebration_id: str
    function_name: str
    script_language: str = "English"
    template_id: str = "tpl-scalloped"
    custom_artwork_name: Optional[str] = None
    custom_artwork_data: Optional[str] = None
    host_names: str = ""
    function_title: str = ""
    date_time: str = ""
    venue: str = ""
    wording: str = ""
    status: Literal["DRAFT", "PENDING_APPROVAL", "APPROVED"] = "DRAFT"


class WordingSuggestionRequest(BaseModel):
    host_names: str = ""
    function_title: str = "Celebration"
    script_language: str = "English"


def _row_to_household(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "celebration_id": row["celebration_id"],
        "household_title": row["household_title"],
        "form_of_address": row["form_of_address"],
        "member_count": row["member_count"],
        "relationship": row["relationship"],
        "household_group": row["household_group"],
        "phone": row["phone"],
        "city": row["city"],
        "language": {
            "label": row["language_label"],
            "script": row["language_script"],
            "variant": row["language_variant"],
        },
        "assigned_functions": json.loads(row["assigned_functions_json"] or "[]"),
        "delivery_method": row["delivery_method"],
        "source_label": row["source_label"],
        "duplicate_of_id": row["duplicate_of_id"],
    }


@app.on_event("startup")
def on_startup():
    init_db()


@app.get("/api/celebrations")
def get_celebrations():
    init_db()
    with get_db() as conn:
        rows = conn.execute(
            "SELECT id, title, data_json FROM celebrations ORDER BY rowid DESC"
        ).fetchall()
    items = []
    for r in rows:
        extra = json.loads(r["data_json"] or "{}")
        extra["id"] = r["id"]
        extra["title"] = r["title"]
        items.append(extra)
    return {"celebrations": items, "items": items}


@app.post("/api/celebrations", status_code=201)
def upsert_celebration(payload: CelebrationPayload):
    init_db()
    cel_id = payload.id or f"cel-{uuid.uuid4().hex[:8]}"
    cel_title = (payload.title or payload.name or "Untitled Celebration").strip()
    raw = payload.model_dump()
    raw["id"] = cel_id
    raw["title"] = cel_title
    with get_db() as conn:
        conn.execute(
            """
            INSERT INTO celebrations (id, title, data_json)
            VALUES (?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET title = excluded.title, data_json = excluded.data_json
            """,
            (cel_id, cel_title, json.dumps(raw)),
        )
        conn.commit()
    return raw


@app.get("/api/celebrations/{celebration_id}/households")
def list_households(celebration_id: str):
    init_db()
    with get_db() as conn:
        rows = conn.execute(
            """
            SELECT * FROM households
            WHERE celebration_id = ? AND duplicate_of_id IS NULL
            ORDER BY rowid DESC
            """,
            (celebration_id,),
        ).fetchall()

        all_rows = conn.execute(
            "SELECT * FROM households WHERE celebration_id = ?",
            (celebration_id,),
        ).fetchall()

    households = [_row_to_household(r) for r in rows]
    total_households = len(households)
    total_guests = sum(h["member_count"] for h in households)

    by_phone: dict[str, list[dict]] = {}
    for h in [_row_to_household(r) for r in all_rows]:
        digits = "".join(ch for ch in h["phone"] if ch.isdigit())
        if len(digits) >= 10:
            by_phone.setdefault(digits[-10:], []).append(h)

    duplicate_pair = None
    for _, matches in by_phone.items():
        active = [m for m in matches if not m["duplicate_of_id"]]
        if len(active) >= 2:
            duplicate_pair = {"primary": active[0], "duplicate": active[1]}
            break

    return {
        "households": households,
        "summary": {
            "household_count": total_households,
            "guest_count": total_guests,
        },
        "duplicate_alert": duplicate_pair,
    }


@app.post("/api/households", status_code=201)
def create_household(payload: HouseholdCreate):
    init_db()
    new_id = f"hh-{uuid.uuid4().hex[:8]}"
    with get_db() as conn:
        conn.execute(
            """
            INSERT INTO households (
                id, celebration_id, household_title, form_of_address,
                member_count, relationship, household_group, phone, city,
                language_label, language_script, language_variant,
                assigned_functions_json, delivery_method, source_label
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                new_id,
                payload.celebration_id,
                payload.household_title.strip(),
                payload.form_of_address.strip() or payload.household_title.strip(),
                max(1, payload.member_count),
                payload.relationship.strip(),
                (payload.household_group or payload.relationship).strip(),
                payload.phone.strip(),
                payload.city.strip(),
                payload.language_label,
                payload.language_script,
                payload.language_variant,
                json.dumps(payload.assigned_functions),
                payload.delivery_method,
                payload.source_label,
            ),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM households WHERE id = ?", (new_id,)).fetchone()

    if not row:
        raise HTTPException(status_code=500, detail="Failed to save household")
    return _row_to_household(row)


@app.put("/api/households/{household_id}")
def update_household(household_id: str, payload: HouseholdCreate):
    init_db()
    with get_db() as conn:
        existing = conn.execute(
            "SELECT id FROM households WHERE id = ?", (household_id,)
        ).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Household not found")

        conn.execute(
            """
            UPDATE households
            SET
                celebration_id = ?,
                household_title = ?,
                form_of_address = ?,
                member_count = ?,
                relationship = ?,
                household_group = ?,
                phone = ?,
                city = ?,
                language_label = ?,
                language_script = ?,
                language_variant = ?,
                assigned_functions_json = ?,
                delivery_method = ?,
                source_label = ?
            WHERE id = ?
            """,
            (
                payload.celebration_id,
                payload.household_title.strip(),
                payload.form_of_address.strip() or payload.household_title.strip(),
                max(1, payload.member_count),
                payload.relationship.strip(),
                (payload.household_group or payload.relationship).strip(),
                payload.phone.strip(),
                payload.city.strip(),
                payload.language_label,
                payload.language_script,
                payload.language_variant,
                json.dumps(payload.assigned_functions),
                payload.delivery_method,
                payload.source_label,
                household_id,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM households WHERE id = ?", (household_id,)
        ).fetchone()

    if not row:
        raise HTTPException(status_code=404, detail="Household not found")
    return _row_to_household(row)


@app.delete("/api/households/{household_id}")
def delete_household(household_id: str):
    init_db()
    with get_db() as conn:
        conn.execute(
            "UPDATE households SET duplicate_of_id = NULL WHERE duplicate_of_id = ?",
            (household_id,),
        )
        cur = conn.execute("DELETE FROM households WHERE id = ?", (household_id,))
        conn.commit()

    if cur.rowcount == 0:
        raise HTTPException(status_code=404, detail="Household not found")
    return {"deleted": True, "id": household_id}


@app.post("/api/households/bulk-import", status_code=201)
def bulk_import_households(payload: BulkHouseholdImportRequest):
    init_db()
    created_ids: List[str] = []
    with get_db() as conn:
        for item in payload.households:
            new_id = f"hh-{uuid.uuid4().hex[:8]}"
            created_ids.append(new_id)
            conn.execute(
                """
                INSERT INTO households (
                    id, celebration_id, household_title, form_of_address,
                    member_count, relationship, household_group, phone, city,
                    language_label, language_script, language_variant,
                    assigned_functions_json, delivery_method, source_label
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    new_id,
                    payload.celebration_id,
                    item.household_title.strip(),
                    item.form_of_address.strip() or item.household_title.strip(),
                    max(1, item.member_count),
                    item.relationship.strip(),
                    (item.household_group or item.relationship).strip(),
                    item.phone.strip(),
                    item.city.strip(),
                    item.language_label,
                    item.language_script,
                    item.language_variant,
                    json.dumps(item.assigned_functions),
                    item.delivery_method,
                    payload.source_label,
                ),
            )
        conn.commit()
    return {"imported_count": len(created_ids), "ids": created_ids}


@app.post("/api/households/merge")
def merge_duplicates(req: MergeDuplicateRequest):
    init_db()
    with get_db() as conn:
        primary_row = conn.execute(
            "SELECT * FROM households WHERE id = ?", (req.primary_id,)
        ).fetchone()
        dup_row = conn.execute(
            "SELECT * FROM households WHERE id = ?", (req.duplicate_id,)
        ).fetchone()

        if not primary_row or not dup_row:
            raise HTTPException(status_code=404, detail="Household not found")

        p_funcs = set(json.loads(primary_row["assigned_functions_json"] or "[]"))
        d_funcs = set(json.loads(dup_row["assigned_functions_json"] or "[]"))
        merged_funcs = sorted(p_funcs.union(d_funcs))
        merged_members = max(primary_row["member_count"], dup_row["member_count"])

        conn.execute(
            """
            UPDATE households
            SET member_count = ?, assigned_functions_json = ?
            WHERE id = ?
            """,
            (merged_members, json.dumps(merged_funcs), req.primary_id),
        )
        conn.execute(
            "UPDATE households SET duplicate_of_id = ? WHERE id = ?",
            (req.primary_id, req.duplicate_id),
        )
        conn.commit()

    return {
        "merged": True,
        "primary_id": req.primary_id,
        "duplicate_id": req.duplicate_id,
    }


@app.get("/api/design-studio/templates")
def get_design_templates(tradition: str = "ALL", style: str = "ALL"):
    items = DEFAULT_TEMPLATES
    if tradition != "ALL":
        items = [t for t in items if t["tradition"].lower() == tradition.lower()]
    if style != "ALL":
        items = [t for t in items if t["style"].lower() == style.lower()]
    return {"templates": items}


@app.get("/api/design-studio/drafts/{celebration_id}")
def get_design_drafts(celebration_id: str):
    init_db()
    with get_db() as conn:
        rows = conn.execute(
            "SELECT * FROM design_drafts WHERE celebration_id = ? ORDER BY rowid ASC",
            (celebration_id,),
        ).fetchall()
    return {"drafts": [dict(r) for r in rows]}


@app.post("/api/design-studio/drafts")
def save_design_draft(payload: DesignDraftPayload):
    init_db()
    draft_id = f"ds-{uuid.uuid4().hex[:8]}"
    with get_db() as conn:
        conn.execute(
            """
            INSERT INTO design_drafts (
                id, celebration_id, function_name, script_language, template_id,
                custom_artwork_name, custom_artwork_data, host_names,
                function_title, date_time, venue, wording, status, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
            ON CONFLICT(celebration_id, function_name) DO UPDATE SET
                script_language = excluded.script_language,
                template_id = excluded.template_id,
                custom_artwork_name = excluded.custom_artwork_name,
                custom_artwork_data = excluded.custom_artwork_data,
                host_names = excluded.host_names,
                function_title = excluded.function_title,
                date_time = excluded.date_time,
                venue = excluded.venue,
                wording = excluded.wording,
                status = excluded.status,
                updated_at = CURRENT_TIMESTAMP
            """,
            (
                draft_id,
                payload.celebration_id,
                payload.function_name,
                payload.script_language,
                payload.template_id,
                payload.custom_artwork_name,
                payload.custom_artwork_data,
                payload.host_names,
                payload.function_title,
                payload.date_time,
                payload.venue,
                payload.wording,
                payload.status,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM design_drafts WHERE celebration_id = ? AND function_name = ?",
            (payload.celebration_id, payload.function_name),
        ).fetchone()
    return {"saved": True, "draft": dict(row)}


@app.post("/api/design-studio/suggest-wording")
def suggest_wording(req: WordingSuggestionRequest):
    hosts = req.host_names.strip() or "Our Families"
    fn_title = req.function_title.strip() or "Celebration"
    suggestion = (
        f"With gratitude and joy, {hosts} warmly invite [Guest Preferred Form of Address] "
        f"to grace the {fn_title} with your presence, blessings, and good wishes."
    )
    return {"wording": suggestion, "script_language": req.script_language}