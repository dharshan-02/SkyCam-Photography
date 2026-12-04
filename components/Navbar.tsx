import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Aperture, ArrowUpRight, Menu, X } from 'lucide-react';
import { api } from '../services/api';

const sections = { portfolio: 'Portfolio', about: 'Studio', services: 'Packages', testimonials: 'Reviews', contact: 'Contact' };

export default function Navbar({ activeLink }: { activeLink: string; scrollToSection: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent' | 'error'>('ready');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = new FormData(event.currentTarget);
    setStatus('sending');
    try {
      const result = await api.storeUserDetails(String(form.get('name')).trim(), String(form.get('phone')).replace(/\D/g, ''));
      setStatus(result.success ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <header className="sc-bar" onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
      <a className="sc-logo" href="#home" onClick={() => setOpen(false)}>
        <Aperture size={38} strokeWidth={1.25} />
        <span>SKYCAM<small>Photography</small></span>
      </a>
      <nav id="studio-nav" data-open={open} onClick={() => setOpen(false)}>
        {Object.entries(sections).map(([id, label]) =>
          <a key={id} href={'#' + id} aria-current={activeLink === id ? 'location' : undefined}>{label}</a>
        )}
        <Link to="/drone-videography">Drone</Link>
      </nav>
      <button className="sc-button" onClick={() => {
        setOpen(false);
        if (status === 'sent') setStatus('ready');
        dialog.current?.showModal();
      }}>Enquire <ArrowUpRight size={17} /></button>
      <button className="sc-menu" aria-label="Toggle navigation" aria-expanded={open} aria-controls="studio-nav" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <dialog className="sc-dialog" ref={dialog} aria-labelledby="enquiry-title">
        <button className="sc-close" aria-label="Close enquiry" onClick={() => dialog.current?.close()}><X /></button>
        <h2 id="enquiry-title">Plan your shoot</h2>
        {status === 'sent' ? <p role="status">Your details are on file. Send your date on WhatsApp to check availability.</p> :
          <form onSubmit={submit}>
            <p>Leave your details for the studio to contact you.</p>
            <label>Name<input name="name" required pattern=".*\S.*" autoComplete="name" maxLength={100} /></label>
            <label>WhatsApp number<input type="tel" name="phone" required autoComplete="tel" pattern="\+?(?: *[0-9]){10,15} *" title="Enter 10 to 15 digits, including the country code if needed." /></label>
            <button className="sc-button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send details'} <ArrowUpRight size={18} /></button>
            {status === 'error' && <p role="alert">Couldn’t save your details. Try again or message the studio directly.</p>}
          </form>}
        <a className="sc-link" href="https://wa.me/918667518859">Message on WhatsApp <ArrowUpRight size={16} /></a>
      </dialog>
    </header>
  );
}
