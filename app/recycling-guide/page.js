export const metadata = { title: 'Recycling Guide - EcoCycle' };

export default function RecyclingGuide(){
  return (
    <section className="section stack">
      <div className="stack-sm">
        <h2>Recycling Guide</h2>
        <p className="help">Sort right to reduce contamination and increase diversion.</p>
      </div>
      <div className="grid">
        <div className="card">
          <h3>Paper & Cardboard</h3>
          <p>Flatten boxes; keep paper clean and dry; no food stains.</p>
        </div>
        <div className="card">
          <h3>Plastics</h3>
          <p>Recycle bottles, jugs, and tubs. No plastic bags or wrap.</p>
        </div>
        <div className="card">
          <h3>Metal & Glass</h3>
          <p>Rinse containers. Lids on is okay. No ceramics or cookware.</p>
        </div>
        <div className="card">
          <h3>Organics</h3>
          <p>Food scraps and yard waste go in the green bin?no plastic liners.</p>
        </div>
      </div>
    </section>
  );
}
