export default function DisclaimerFooter() {
  return (
    <footer
      style={{
        marginTop: 24,
        paddingTop: 16,
        borderTop: "1px solid #eee",
        fontSize: 13,
        opacity: 0.8,
        lineHeight: 1.4,
      }}
    >
      <div style={{ fontWeight: 800 }}>Important</div>
      <div style={{ marginTop: 6 }}>
        This site is educational and designed to support (not replace) clinical
        judgement and local hospital guidelines. If the patient is unstable,
        septic, or deteriorating: escalate early.
      </div>
    </footer>
  );
}


