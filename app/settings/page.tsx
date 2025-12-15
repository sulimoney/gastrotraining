"use client";

import React from "react";
import { useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LOCAL,
  LOCAL_KEYS,
  LOCAL_STORAGE_KEY,
} from "../../flowcharts/localGuideline";

export default function SettingsPage() {
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      const overrides = raw ? (JSON.parse(raw) as Record<string, string>) : {};
      setValues({ ...DEFAULT_LOCAL, ...overrides });
    } catch {
      setValues({ ...DEFAULT_LOCAL });
    }
  }, []);

  const keys = useMemo(() => LOCAL_KEYS, []);

  function updateKey(key: string, val: string) {
    setValues((v) => ({ ...v, [key]: val }));
  }

  function save() {
    // Only store overrides (differences from defaults)
    const overrides: Record<string, string> = {};
    for (const k of keys) {
      if (values[k] !== DEFAULT_LOCAL[k]) overrides[k] = values[k];
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(overrides));
    alert("Saved local guideline settings.");
  }

  function reset() {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setValues({ ...DEFAULT_LOCAL });
    alert("Reset to defaults.");
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 900 }}>
      <a href="/" style={{ textDecoration: "none" }}>
        ← Back
      </a>

      <h1 style={{ fontSize: 26, fontWeight: 900, marginTop: 12 }}>
        Local guideline settings
      </h1>
      <p style={{ marginTop: 8, opacity: 0.8 }}>
        These are stored in your browser (localStorage). They only affect your
        device.
      </p>

      <div style={{ marginTop: 18, display: "grid", gap: 14 }}>
        {keys.map((k) => (
          <section
            key={k}
            style={{
              border: "1px solid #ddd",
              borderRadius: 14,
              padding: 14,
              background: "white",
            }}
          >
            <div style={{ fontWeight: 900 }}>{k}</div>
            <textarea
              value={values[k] ?? ""}
              onChange={(e) => updateKey(k, e.target.value)}
              rows={3}
              style={{
                width: "100%",
                marginTop: 10,
                padding: 10,
                borderRadius: 12,
                border: "1px solid #ddd",
                fontFamily: "system-ui",
              }}
            />
          </section>
        ))}
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button onClick={save}>Save</button>
        <button onClick={reset}>Reset to defaults</button>
      </div>
    </main>
  );
}

