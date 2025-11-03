export const metadata = { title: 'Contact - EcoCycle' };

export default function ContactPage(){
  return (
    <section className="section stack">
      <div className="stack-sm">
        <h2>Contact Us</h2>
        <p className="help">We?re here to help with service questions and scheduling.</p>
      </div>
      <div className="grid">
        <div className="card">
          <h3>Email</h3>
          <p><a className="link" href="mailto:support@ecocycle.example">support@ecocycle.example</a></p>
        </div>
        <div className="card">
          <h3>Phone</h3>
          <p><a className="link" href="tel:+15551234567">+1 (555) 123-4567</a></p>
        </div>
        <div className="card">
          <h3>Hours</h3>
          <p>Mon?Fri: 8:00?18:00 ? Sat: 9:00?13:00</p>
        </div>
      </div>
    </section>
  );
}
