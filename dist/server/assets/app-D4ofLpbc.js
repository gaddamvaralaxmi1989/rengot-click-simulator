import { Q as reactExports, I as jsxRuntimeExports } from "./server-BJzuDc_T.js";
import { u as useNavigate } from "./router-ydXq1gto.js";
import { s as supabase } from "./client-cfSeQHHK.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function AppPage() {
  const navigate = useNavigate();
  const [userId, setUserId] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("");
  const [clicks, setClicks] = reactExports.useState(0);
  const [notes, setNotes] = reactExports.useState([]);
  const [noteText, setNoteText] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    (async () => {
      const {
        data
      } = await supabase.auth.getSession();
      if (!data.session) {
        navigate({
          to: "/"
        });
        return;
      }
      const uid = data.session.user.id;
      setUserId(uid);
      const [{
        data: profile
      }, {
        data: score
      }, {
        data: notesData
      }] = await Promise.all([supabase.from("profiles").select("name").eq("id", uid).maybeSingle(), supabase.from("click_scores").select("clicks").eq("user_id", uid).maybeSingle(), supabase.from("notes").select("*").eq("user_id", uid).order("created_at", {
        ascending: false
      })]);
      if (profile) setName(profile.name);
      if (score) setClicks(score.clicks);
      if (notesData) setNotes(notesData);
      setLoading(false);
    })();
  }, [navigate]);
  const handleClick = async () => {
    if (!userId) return;
    const next = clicks + 1;
    setClicks(next);
    await supabase.from("click_scores").upsert({
      user_id: userId,
      clicks: next,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    });
  };
  const addNote = async (e) => {
    e.preventDefault();
    if (!userId || !noteText.trim()) return;
    const {
      data,
      error
    } = await supabase.from("notes").insert({
      user_id: userId,
      content: noteText.trim()
    }).select().single();
    if (!error && data) {
      setNotes([data, ...notes]);
      setNoteText("");
    }
  };
  const deleteNote = async (id) => {
    await supabase.from("notes").delete().eq("id", id);
    setNotes(notes.filter((n) => n.id !== id));
  };
  const logout = async () => {
    await supabase.auth.signOut();
    navigate({
      to: "/"
    });
  };
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Loading…" }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background px-4 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-bold text-foreground", children: [
          "Hi, ",
          name || "friend",
          " 👋"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Click the button & jot down notes." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: logout, className: "rounded-md border border-input bg-background px-3 py-1.5 text-sm hover:bg-accent", children: "Log out" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-lg border border-border bg-card p-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-card-foreground", children: "Click Game" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Train your clicking skills!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "my-6 text-6xl font-bold text-primary", children: clicks }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleClick, className: "rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-md transition hover:bg-primary/90 active:scale-95", children: "Click me!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-xs text-muted-foreground", children: "Your score is saved automatically." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "rounded-lg border border-border bg-card p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-card-foreground", children: "Notes" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: addNote, className: "mt-3 flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", value: noteText, onChange: (e) => setNoteText(e.target.value), placeholder: "Write a note…", className: "flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90", children: "Add" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-4 space-y-2", children: [
        notes.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "text-sm text-muted-foreground", children: "No notes yet." }),
        notes.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start justify-between gap-3 rounded-md border border-border bg-background px-3 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: n.content }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => deleteNote(n.id), className: "text-xs text-muted-foreground hover:text-destructive", children: "Delete" })
        ] }, n.id))
      ] })
    ] })
  ] }) });
}
export {
  AppPage as component
};
