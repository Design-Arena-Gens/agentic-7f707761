export const metadata = { title: 'Services - EcoCycle' };

export default function ServicesPage(){
  return (
    <section className="section stack">
      <div className="stack-sm">
        <h2>Services</h2>
        <p className="help">Residential, commercial, bulk, and special collections.</p>
      </div>
      <div className="grid">
        <div className="card">
          <h3>Residential Waste</h3>
          <p>Weekly curbside pickup with bins for landfill, recycling, and organics.</p>
        </div>
        <div className="card">
          <h3>Commercial Plans</h3>
          <p>Right-sized containers, flexible schedules, and diversion reporting.</p>
        </div>
        <div className="card">
          <h3>Bulk Pickup</h3>
          <p>On-demand collection for furniture, appliances, and larger items.</p>
        </div>
        <div className="card">
          <h3>E-waste</h3>
          <p>Secure and responsible recycling for electronics and batteries.</p>
        </div>
      </div>
    </section>
  );
}
