'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import Field, { inputClasses } from '@/components/forms/FormField';
import FileUpload from '@/components/forms/FileUpload';
import { eventTypes, designStyles, invitationTypes, languages } from '@/data/services';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const initial = {
  fullName: '', email: '', whatsapp: '',
  eventType: '', eventDate: '', eventLocation: '', numberOfFunctions: '1',
  designStyle: '', colourTheme: '', language: '', invitationType: '',
  instructions: '', website: '',
};

export default function EnquiryForm({ preselectedService, preselectedEventType }) {
  const [form, setForm] = useState(() => ({
    ...initial,
    eventType: preselectedEventType || '',
    invitationType: preselectedService ? 'Custom Website' : '',
  }));
  const [attachments, setAttachments] = useState([]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverError, setServerError] = useState('');

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (form.fullName.trim().length < 2) errs.fullName = 'Full name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Valid email is required';
    if (!/^[+0-9\s()-]{7,30}$/.test(form.whatsapp.trim())) errs.whatsapp = 'Valid WhatsApp number is required';
    if (!form.eventType) errs.eventType = 'Please select an event type';
    if (!form.invitationType) errs.invitationType = 'Please select an invitation type';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    setServerError('');

    try {
      const res = await fetch(`${API_URL}/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, attachments }),
      });
      const json = await res.json();

      if (!res.ok) {
        if (json.errors?.length) {
          const mapped = {};
          json.errors.forEach((err) => { mapped[err.field] = err.message; });
          setErrors(mapped);
        }
        throw new Error(json.message || 'Something went wrong');
      }

      setStatus('success');
      setForm(initial);
      setAttachments([]);
    } catch (err) {
      setStatus('error');
      setServerError(err.message || 'Failed to submit. Please try again or contact us on WhatsApp.');
    }
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border border-champagne/50 bg-paper p-12 text-center"
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-champagne" />
        <h3 className="mt-6 font-serif text-2xl text-burgundy">Enquiry Received!</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/65">
          Thank you for reaching out. We have received your details and will contact you
          shortly to discuss your celebration.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-8 text-xs font-medium uppercase tracking-[0.15em] text-burgundy underline underline-offset-4 hover:text-champagne"
        >
          Submit another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-10" noValidate>
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={set('website')}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Personal Details */}
      <section>
        <h3 className="font-serif text-xl text-burgundy">Personal Details</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Full Name" required error={errors.fullName}>
            <input className={inputClasses(errors.fullName)} value={form.fullName} onChange={set('fullName')} placeholder="Your full name" />
          </Field>
          <Field label="Email Address" required error={errors.email}>
            <input type="email" className={inputClasses(errors.email)} value={form.email} onChange={set('email')} placeholder="you@example.com" />
          </Field>
          <Field label="WhatsApp Number" required error={errors.whatsapp} hint="Include country code, e.g. +92 300 1234567">
            <input type="tel" className={inputClasses(errors.whatsapp)} value={form.whatsapp} onChange={set('whatsapp')} placeholder="+92 300 1234567" />
          </Field>
        </div>
      </section>

      {/* Event Information */}
      <section>
        <h3 className="font-serif text-xl text-burgundy">Event Information</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Event Type" required error={errors.eventType}>
            <select className={inputClasses(errors.eventType)} value={form.eventType} onChange={set('eventType')}>
              <option value="">Select event type</option>
              {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Event Date">
            <input type="date" className={inputClasses()} value={form.eventDate} onChange={set('eventDate')} />
          </Field>
          <Field label="Event Location">
            <input className={inputClasses()} value={form.eventLocation} onChange={set('eventLocation')} placeholder="City / venue" />
          </Field>
          <Field label="Number of Functions">
            <input type="number" min="1" max="20" className={inputClasses()} value={form.numberOfFunctions} onChange={set('numberOfFunctions')} />
          </Field>
        </div>
      </section>

      {/* Design Preferences */}
      <section>
        <h3 className="font-serif text-xl text-burgundy">Design Preferences</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Preferred Design Style">
            <select className={inputClasses()} value={form.designStyle} onChange={set('designStyle')}>
              <option value="">Select a style</option>
              {designStyles.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="Preferred Colour Theme">
            <input className={inputClasses()} value={form.colourTheme} onChange={set('colourTheme')} placeholder="e.g. Ivory & Gold, Burgundy" />
          </Field>
          <Field label="Language">
            <select className={inputClasses()} value={form.language} onChange={set('language')}>
              <option value="">Select language</option>
              {languages.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </Field>
          <Field label="Type of Invitation" required error={errors.invitationType}>
            <select className={inputClasses(errors.invitationType)} value={form.invitationType} onChange={set('invitationType')}>
              <option value="">Select type</option>
              {invitationTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
        </div>
      </section>

      {/* Additional */}
      <section>
        <h3 className="font-serif text-xl text-burgundy">Additional Requirements</h3>
        <div className="mt-5 space-y-5">
          <Field label="Special Instructions / Message">
            <textarea
              rows={5}
              className={inputClasses()}
              value={form.instructions}
              onChange={set('instructions')}
              placeholder="Tell us anything special — names, dates, must-have features, inspiration links..."
            />
          </Field>
          <Field label="Reference Images / Videos" hint="Photos, videos or references you'd like us to use (optional)">
            <FileUpload files={attachments} onChange={setAttachments} />
          </Field>
        </div>
      </section>

      {status === 'error' && (
        <div className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="inline-flex w-full items-center justify-center gap-2 bg-burgundy px-8 py-4 text-sm font-medium uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-charcoal disabled:opacity-60 sm:w-auto"
      >
        {status === 'loading' ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Submitting...</>
        ) : (
          <><Send className="h-4 w-4" /> Submit Enquiry</>
        )}
      </button>
    </form>
  );
}
