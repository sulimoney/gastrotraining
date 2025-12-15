import React from "react";
import { FLOWCHARTS } from "../../flowcharts/registry";

export default function AllFlowchartsPage() {
  const rows = FLOWCHARTS.map((x) => ({
    slug: x.slug,
    title: x.flowchart.title,
    lastUpdated: x.flowchart.lastUpdated,
    scope: x.flowchart.scope ?? "-",
  })).sort((a, b) => a.title.localeCompare(b.title));

  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 900 }}>
      <a href="/" style={{ textDecoration: "none" }}>
        ← Back
      </a>

      <h1 style={{ fontSize: 26, fontWeight: 900, marginTop: 12 }}>
        All flowcharts
      </h1>
      <p style={{ marginTop: 8, opacity: 0.8 }}>
        Quick audit of what exists and when it was last updated.
      </p>

      <div style={{ marginTop: 16, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: 10, borderBottom: "1px solid #eee" }}>
                Title
              </th>
              <th style={{ textAlign: "left", padding: 10, borderBottom: "1px solid #eee" }}>
                Last updated
              </th>
              <th style={{ textAlign: "left", padding: 10, borderBottom: "1px solid #eee" }}>
                Scope
              </th>
              <th style={{ textAlign: "left", padding: 10, borderBottom: "1px solid #eee" }}>
                Link
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.slug}>
                <td style={{ padding: 10, borderBottom: "1px solid #f3f3f3", fontWeight: 800 }}>
                  {r.title}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f3f3f3", opacity: 0.85 }}>
                  {r.lastUpdated}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f3f3f3", opacity: 0.85 }}>
                  {r.scope}
                </td>
                <td style={{ padding: 10, borderBottom: "1px solid #f3f3f3" }}>
                  <a href={`/${r.slug}`} style={{ textDecoration: "none" }}>
                    Open
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

