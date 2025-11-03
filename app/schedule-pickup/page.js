"use client";
import { useState } from 'react';

export const metadata = { title: 'Schedule Pickup - EcoCycle' };

export default function SchedulePickup(){
  const [status,setStatus] = useState(null);
  const [loading,setLoading] = useState(false);

  async function onSubmit(e){
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try{
      const res = await fetch('/api/schedule',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if(res.ok){
        setStatus({ ok:true, message: data.message || 'Pickup scheduled!' });
        e.currentTarget.reset();
      }else{
        setStatus({ ok:false, message: data.error || 'Failed to schedule. Try again.' });
      }
    }catch(err){
      setStatus({ ok:false, message: 'Network error. Please retry.' });
    }finally{
      setLoading(false);
    }
  }

  return (
    <section className="section stack">
      <div className="stack-sm">
        <h2>Schedule a Pickup</h2>
        <p className="help">Tell us what, where, and when. We?ll take it from there.</p>
      </div>

      {status && (
        <div className={status.ok ? 'success' : 'error'}>
          {status.message}
        </div>
      )}

      <form className="form" onSubmit={onSubmit}>
        <div className="grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" placeholder="Jane Doe" required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="jane@example.com" required />
          </div>
        </div>

        <div className="field">
          <label htmlFor="address">Address</label>
          <input id="address" name="address" placeholder="123 Main St, City" required />
        </div>

        <div className="grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          <div className="field">
            <label htmlFor="date">Preferred date</label>
            <input id="date" name="date" type="date" required />
          </div>
          <div className="field">
            <label htmlFor="time">Preferred time</label>
            <input id="time" name="time" type="time" required />
          </div>
        </div>

        <div className="grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          <div className="field">
            <label htmlFor="wasteType">Waste type</label>
            <select id="wasteType" name="wasteType" required>
              <option value="">Select one</option>
              <option>Landfill</option>
              <option>Recycling</option>
              <option>Organics</option>
              <option>Bulk</option>
              <option>E-waste</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="quantity">Estimated volume</label>
            <select id="quantity" name="quantity" required>
              <option value="">Select one</option>
              <option>1-2 bags</option>
              <option>3-5 bags</option>
              <option>Bin (64-96 gal)</option>
              <option>Truckload</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" name="notes" rows={4} placeholder="Gate code, access details, special items, etc." />
        </div>

        <button className="btn primary" disabled={loading} type="submit">
          {loading ? 'Submitting?' : 'Submit request'}
        </button>
      </form>
    </section>
  );
}
