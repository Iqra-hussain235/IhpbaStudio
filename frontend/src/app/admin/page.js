'use client';

import { useEffect, useMemo, useState } from 'react';
import Container from '@/components/common/Container';
import { API_URL } from '@/lib/content';
import { SECTION_DEFAULTS, SECTION_LABELS } from '@/data/cmsDefaults';

const TOKEN_KEY = 'ihpba_admin_token';

export default function AdminPage() {
  const [token, setToken] = useState('');
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(false);
  const [savedSections, setSavedSections] = useState({}); // section -> { updatedAt }
  const [drafts, setDrafts] = useState({}); // section -> JSON string
  const [status, setStatus] = useState({}); // section -> 'idle'|'saving'|'saved'|'error'
  const [listError, setListError] = useState('');

  const sections = useMemo(() => {
    const keys = new Set([...Object.keys(SECTION_DEFAULTS), ...Object.keys(savedSections)]);
    return [...keys].sort();
  }, [savedSections]);

  const headers = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  });

  const loadList = async () => {
    setChecking(true);
    setListError('');
    try {
      const res = await fetch(`${API_URL}/content`, { headers: headers() });
      if (res.status === 401) {
        setAuthed(false);
        setListError('Invalid admin token.');
        return;
      }
      if (!res.ok) throw new Error('Failed to load sections');
      const json = await res.json();
      const map = {};
      for (const s of json.sections || []) map[s.section] = s;
      setSavedSections(map);
      setAuthed(true);
      // Prefill drafts: saved data wins, otherwise bundled defaults
      setDrafts((prev) => {
        const next = { ...prev };
        for (const key of Object.keys(map)) {
          if (next[key] === undefined) next[key] = JSON.stringify(map[key].data ?? '', null, 2);
        }
        return next;
      });
    } catch (e) {
      setListError(e.message);
    } finally {
      setChecking(false);
    }
  };

  // Restore token and verify on mount
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : '';
    if (stored) {
      setToken(stored);
      // token state updates async; trigger load after it is set
      setTimeout(() => {
        fetch(`${API_URL}/content`, { headers: { Authorization: `Bearer ${stored}` } })
          .then(async (res) => {
            if (res.ok) {
              const json = await res.json();
              const map = {};
              for (const s of json.sections || []) map[s.section] = s;
              setSavedSections(map);
              setToken(stored);
              setAuthed(true);
              setDrafts((prev) => {
                const next = { ...prev };
                for (const key of Object.keys(map)) {
                  if (next[key] === undefined) next[key] = JSON.stringify(map[key].data ?? '', null, 2);
                }
                return next;
              });
            }
          })
          .catch(() => {});
      }, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = (e) => {
    e.preventDefault();
    localStorage.setItem(TOKEN_KEY, token);
    loadList();
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setAuthed(false);
    setToken('');
    setSavedSections({});
    setDrafts({});
  };

  const draftFor = (section) =>
    drafts[section] ??
    JSON.stringify(SECTION_DEFAULTS[section] ?? savedSections[section]?.data ?? '', null, 2);

  const save = async (section) => {
    let parsed;
    try {
      parsed = JSON.parse(draftFor(section));
    } catch {
      setStatus((s) => ({ ...s, [section]: 'error' }));
      return;
    }
    setStatus((s) => ({ ...s, [section]: 'saving' }));
    try {
      const res = await fetch(`${API_URL}/content/${section}`, {
        method: 'PUT',
        headers: headers(),
        body: JSON.stringify({ data: parsed }),
      });
      if (!res.ok) throw new Error('Save failed');
      const json = await res.json();
      setSavedSections((prev) => ({ ...prev, [section]: { section, updatedAt: json.updatedAt } }));
      setStatus((s) => ({ ...s, [section]: 'saved' }));
      setTimeout(() => setStatus((s) => ({ ...s, [section]: 'idle' })), 2500);
    } catch {
      setStatus((s) => ({ ...s, [section]: 'error' }));
    }
  };

  if (!authed) {
    return (
      <section className="bg-ivory pt-32 pb-24">
        <Container className="max-w-md">
          <h1 className="font-serif text-3xl text-charcoal">Admin Login</h1>
          <p className="mt-3 text-sm text-charcoal/60">
            Enter your admin token to edit site content.
          </p>
          <form onSubmit={login} className="mt-8 space-y-4">
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Admin token"
              className="w-full border border-beige bg-paper px-4 py-3 text-sm text-charcoal outline-none focus:border-champagne"
            />
            {listError && <p className="text-sm text-red-600">{listError}</p>}
            <button
              type="submit"
              disabled={checking || !token}
              className="w-full bg-burgundy px-6 py-3 text-sm font-medium uppercase tracking-[0.15em] text-ivory hover:bg-charcoal disabled:opacity-60"
            >
              {checking ? 'Checking…' : 'Login'}
            </button>
          </form>
        </Container>
      </section>
    );
  }

  return (
    <section className="bg-ivory pt-32 pb-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Site Content</h1>
            <p className="mt-2 text-sm text-charcoal/60">
              Edit each section as JSON. Unsaved sections show the bundled defaults — saving creates the CMS version.
            </p>
          </div>
          <button
            onClick={logout}
            className="text-xs font-medium uppercase tracking-[0.15em] text-burgundy underline underline-offset-4 hover:text-champagne"
          >
            Logout
          </button>
        </div>

        <div className="mt-10 space-y-8">
          {sections.map((section) => {
            const st = status[section] || 'idle';
            const saved = savedSections[section];
            return (
              <div key={section} className="border border-beige bg-paper p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl text-charcoal">{section}</h2>
                    <p className="text-xs text-charcoal/50">
                      {SECTION_LABELS[section] || 'Custom section'}
                      {saved?.updatedAt &&
                        ` · saved ${new Date(saved.updatedAt).toLocaleString()}`}
                      {!saved && ' · using defaults'}
                    </p>
                  </div>
                  <button
                    onClick={() => save(section)}
                    disabled={st === 'saving'}
                    className="bg-burgundy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-ivory hover:bg-charcoal disabled:opacity-60"
                  >
                    {st === 'saving' ? 'Saving…' : 'Save'}
                  </button>
                </div>
                <textarea
                  value={draftFor(section)}
                  onChange={(e) => setDrafts((d) => ({ ...d, [section]: e.target.value }))}
                  spellCheck={false}
                  rows={14}
                  className="mt-4 w-full border border-beige bg-ivory p-4 font-mono text-xs leading-relaxed text-charcoal outline-none focus:border-champagne"
                />
                {st === 'saved' && <p className="mt-2 text-sm text-green-700">Saved successfully.</p>}
                {st === 'error' && (
                  <p className="mt-2 text-sm text-red-600">Invalid JSON or save failed — check the data and try again.</p>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
