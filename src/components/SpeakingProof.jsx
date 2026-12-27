export default function SpeakingProof() {
  return (
    <section id="destination-colombia" aria-labelledby="destination-colombia-title" style={{ background: "#171126", color: "#fff7e8", padding: "clamp(3.5rem, 8vw, 6rem) 1.25rem" }}>
      <div style={{ maxWidth: "920px", margin: "0 auto" }}>
        <p style={{ margin: "0 0 0.9rem", color: "#f2b705", fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>Destination Colombia Roadshow 2025 · ProColombia Canada</p>
        <h2 id="destination-colombia-title" style={{ margin: "0 0 1rem", fontSize: "clamp(2.2rem, 6vw, 4rem)", lineHeight: 1.05 }}>Tell a story.</h2>
        <p style={{ margin: "0 0 2rem", maxWidth: "42rem", fontSize: "clamp(1rem, 2.5vw, 1.15rem)", lineHeight: 1.6, color: "rgba(255, 247, 232, 0.82)" }}>A short moment from the panel. The captions are part of the video.</p>
        <figure style={{ margin: '0 auto', maxWidth: '560px' }}>
          <video controls playsInline preload="metadata" poster="/videos/proof-frame.jpg" aria-label="Charles Shima speaking at the Destination Colombia Roadshow 2025" style={{ display: "block", width: "100%", height: "auto", borderRadius: "18px", background: "#000", boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)" }}>
            <source src="/videos/destination-colombia-panel-cleaned-captioned.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <figcaption style={{ marginTop: "0.85rem", fontSize: "0.92rem", lineHeight: 1.5, color: "rgba(255, 247, 232, 0.68)" }}>Destination Colombia Roadshow 2025, with ProColombia Canada.</figcaption>
        </figure>
      </div>
    </section>
  );
}
