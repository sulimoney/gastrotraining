"use client";

import React from "react";
import { useState, useEffect } from "react";
import type { Steps } from "@/flowcharts/types";
import DisclaimerFooter from "@/components/DisclaimerFooter";
import { renderText } from "@/components/renderText";

type Props = {
  title: string;
  steps: Steps;
  startId?: string;
  backHref?: string;
  lastUpdated?: string;
  sources?: string[];
  order?: string[];
  scope?: string;
  exclusions?: string[];
  reportEmail?: string;
};

export default function FlowchartRenderer({
  title,
  steps,
  startId = "start",
  backHref = "/",
  lastUpdated,
  sources,
  order,
  scope,
  exclusions,
  reportEmail = "you@example.com",
}: Props) {
  const [path, setPath] = useState<string[]>([startId]);
  const [showFull, setShowFull] = useState(false);
  const [reportLink, setReportLink] = useState<string>("");
  const current = steps[path[path.length - 1]];

  useEffect(() => {
    const url = window.location.href;
    const subject = encodeURIComponent(`[GastroTraining] Issue: ${title}`);
    const body = encodeURIComponent(
      `Flowchart: ${title}\nLast updated: ${lastUpdated ?? "unknown"}\nURL: ${url}\n\nDescribe the issue:\n`
    );
    setReportLink(`mailto:${reportEmail}?subject=${subject}&body=${body}`);
  }, [title, lastUpdated, reportEmail]);

  const btnStyle: React.CSSProperties = {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid #ddd",
    background: "white",
    cursor: "pointer",
    fontWeight: 700,
  };

  function goTo(nextId: string) {
    setPath((p) => [...p, nextId]);
  }

  function reset() {
    setPath([startId]);
  }

  function getVisibleText() {
    return path
      .map((id, idx) => {
        const s = steps[id];
        if (!s) return `${idx + 1}. [Missing step: ${id}]`;
        return `${idx + 1}. ${s.title}\n${s.details}`;
      })
      .join("\n\n");
  }

  async function copyToClipboard() {
    const text = `${title}\n${lastUpdated ? `Last updated: ${lastUpdated}\n` : ""}\n${getVisibleText()}`;
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied current pathway to clipboard.");
    } catch {
      alert("Could not copy. Your browser may block clipboard access.");
    }
  }

  function printPathway() {
    window.print();
  }

  async function shareLink() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Link copied to clipboard.");
      }
    } catch {
      // user cancelled share or blocked
    }
  }


  const visibleIds = showFull
    ? order && order.length > 0
      ? order
      : Object.keys(steps)
    : path;

  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 720 }}>
      <a href={backHref} style={{ textDecoration: "none" }}>
        ← Back
      </a>

      <h1 style={{ fontSize: 26, fontWeight: 800, marginTop: 12 }}>{title}</h1>

      <p style={{ opacity: 0.8, marginTop: 6 }}>
        Guided on-call decision support.
      </p>

      {lastUpdated && (
        <p style={{ marginTop: 6, opacity: 0.7, fontSize: 13 }}>
          Last updated: {lastUpdated}
        </p>
      )}
      {sources && sources.length > 0 && (
        <p style={{ marginTop: 6, opacity: 0.7, fontSize: 13 }}>
          Sources: {sources.join(" • ")}
        </p>
      )}
      {scope && (
        <p style={{ marginTop: 6, opacity: 0.7, fontSize: 13 }}>
          Scope: {scope}
        </p>
      )}
      {exclusions && exclusions.length > 0 && (
        <p style={{ marginTop: 6, opacity: 0.7, fontSize: 13 }}>
          Exclusions: {exclusions.join(" • ")}
        </p>
      )}

      <section
        style={{
          marginTop: 14,
          border: "1px solid #eee",
          borderRadius: 14,
          padding: 12,
          background: "white",
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <div style={{ fontWeight: 900, marginRight: 6 }}>Quick actions</div>

        <button style={btnStyle} onClick={copyToClipboard}>
          Copy pathway
        </button>
        <button style={btnStyle} onClick={printPathway}>
          Print
        </button>
        <button style={btnStyle} onClick={shareLink}>
          Share link
        </button>
        <button style={btnStyle} onClick={reset}>
          Reset
        </button>
        <button
          style={btnStyle}
          onClick={() => setShowFull((v) => !v)}
        >
          {showFull ? "Guided view" : "Full view"}
        </button>
        <a
          href={reportLink || "#"}
          style={{
            ...btnStyle,
            display: "inline-block",
            textDecoration: "none",
            color: "black",
          }}
        >
          Report issue
        </a>
      </section>

      <div style={{ marginTop: 20, display: "grid", gap: 12 }}>
        {visibleIds.map((id, index) => {
          const step = steps[id];
          if (!step) {
            return (
              <section
                key={`${id}-${index}`}
                style={{
                  border: "1px solid #f00",
                  borderRadius: 14,
                  padding: 14,
                  background: "white",
                }}
              >
                <div style={{ fontWeight: 800 }}>
                  Missing step: <code>{id}</code>
                </div>
                <div style={{ marginTop: 6, opacity: 0.85 }}>
                  One of your yes/no/next links points to an ID that doesn't
                  exist in the steps dictionary.
                </div>
              </section>
            );
          }

          const isRedFlag = showFull && step.tags?.includes("red-flag");

          return (
            <section
              key={`${id}-${index}`}
              style={{
                border: "1px solid #ddd",
                borderRadius: 14,
                padding: 14,
                background: isRedFlag ? "#fff7f7" : "white",
              }}
            >
              <div style={{ fontWeight: 800 }}>{step.title}</div>
              {isRedFlag && (
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 12,
                    fontWeight: 900,
                    opacity: 0.75,
                  }}
                >
                  RED FLAG
                </div>
              )}
              <div style={{ marginTop: 6, opacity: 0.85 }}>{renderText(step.details)}</div>
            </section>
          );
        })}

        <section
          style={{
            border: "1px solid #bbb",
            borderRadius: 14,
            padding: 14,
            background: "#fafafa",
          }}
        >
          <div style={{ fontWeight: 900 }}>Next step</div>

          {current?.type === "action" && current.next && (
            <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
              <button
                style={btnStyle}
                onClick={() => goTo(current.next!)}
              >
                Continue
              </button>
              <button
                style={btnStyle}
                onClick={reset}
              >
                Reset
              </button>
            </div>
          )}

          {current?.type === "decision" && (
            <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
              <button
                style={btnStyle}
                onClick={() => goTo(current.yes)}
              >
                Yes
              </button>
              <button
                style={btnStyle}
                onClick={() => goTo(current.no)}
              >
                No
              </button>
              <button
                style={btnStyle}
                onClick={reset}
              >
                Reset
              </button>
            </div>
          )}

          {current?.type === "action" && !current.next && (
            <div style={{ marginTop: 10 }}>
              <button
                style={btnStyle}
                onClick={reset}
              >
                Start again
              </button>
            </div>
          )}
        </section>
      </div>

      <DisclaimerFooter />
    </main>
  );
}


