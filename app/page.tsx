"use client";

import React from "react";
import { useEffect, useMemo, useState } from "react";
import DisclaimerFooter from "../components/DisclaimerFooter";
import { FLOWCHARTS } from "../flowcharts/registry";

type Item = { label: string; href: string };

const ALL_ITEMS: Item[] = FLOWCHARTS.map((x) => ({
  label: x.flowchart.title,
  href: `/${x.slug}`,
}));

const FAV_KEY = "gastro:favourites:v1";

export default function Home() {
  const [query, setQuery] = useState("");
  const [favs, setFavs] = useState<string[]>([]);

  // load favourites
  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (raw) setFavs(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  // save favourites
  useEffect(() => {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favs));
    } catch {
      // ignore
    }
  }, [favs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? ALL_ITEMS.filter((x) => x.label.toLowerCase().includes(q))
      : ALL_ITEMS;

    // sort: favourites first, then alphabetical
    return [...list].sort((a, b) => {
      const af = favs.includes(a.label) ? 0 : 1;
      const bf = favs.includes(b.label) ? 0 : 1;
      if (af !== bf) return af - bf;
      return a.label.localeCompare(b.label);
    });
  }, [query, favs]);

  function toggleFav(label: string) {
    setFavs((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  }

  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 720 }}>
      <h1 style={{ fontSize: 28, fontWeight: 900 }}>Gastro Training</h1>
      <p style={{ marginTop: 8, opacity: 0.8 }}>
        On-call decision support — fast, practical, no fluff.
      </p>

      <div style={{ marginTop: 18 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search (e.g. bleed, jaundice, ascites)…"
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 12,
            border: "1px solid #ddd",
            outline: "none",
            fontSize: 16,
          }}
        />
      </div>

      <div style={{ marginTop: 12 }}>
        <a href="/all" style={{ textDecoration: "none", fontWeight: 800 }}>
          View all flowcharts →
        </a>
      </div>

      <div style={{ marginTop: 8 }}>
        <a href="/settings" style={{ textDecoration: "none", fontWeight: 800 }}>
          Local guideline settings →
        </a>
      </div>

      <div style={{ marginTop: 16, display: "grid", gap: 10 }}>
        {filtered.map((item) => {
          const isFav = favs.includes(item.label);
          const isPlaceholder = false;

          return (
            <div
              key={item.label}
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
                border: "1px solid #ddd",
                borderRadius: 14,
                padding: 12,
                background: "white",
              }}
            >
              <button
                onClick={() => toggleFav(item.label)}
                aria-label={isFav ? "Remove favourite" : "Add favourite"}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  border: "1px solid #ddd",
                  cursor: "pointer",
                  background: "white",
                  fontSize: 18,
                }}
                title={isFav ? "Unfavourite" : "Favourite"}
              >
                {isFav ? "★" : "☆"}
              </button>

              <a
                href={isPlaceholder ? "#" : item.href}
                style={{
                  flex: 1,
                  textDecoration: "none",
                  color: "black",
                  fontWeight: 750,
                  opacity: isPlaceholder ? 0.5 : 1,
                  pointerEvents: isPlaceholder ? "none" : "auto",
                }}
              >
                {item.label}
                {isPlaceholder ? " (coming soon)" : ""}
              </a>
            </div>
          );
        })}
      </div>

      <DisclaimerFooter />
    </main>
  );
}
