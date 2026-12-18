import { useState, useEffect, useRef } from 'react';
import type { FormEvent } from 'react';
import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/common/Button';
import { site } from '@/config/site.config';
import type { FormCategory } from '@/types';

// ── Types ─────────────────────────────────────────────────────────

type FieldType = 'text' | 'email' | 'tel' | 'select' | 'textarea';
type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'no-endpoint';

interface FieldDef {
  id: string;
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  full?: boolean;   // span full 2-col grid width
  ac?: string;      // autoComplete value
}

interface Cat {
  key: FormCategory;
  label: string;
  icon: string;
  desc: string;
  fields: FieldDef[];
}

// ── Shared data ───────────────────────────────────────────────────

const AU = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'];

const CATS: Cat[] = [
  {
    key: 'patient',
    label: 'Patients and Families',
    icon: 'i-family',
    desc: 'Register your interest in assessment, diagnosis and ongoing care services.',
    fields: [
      { id: 'name',         name: 'name',         label: 'Full name',                              type: 'text',     required: true, ac: 'name'  },
      { id: 'email',        name: 'email',        label: 'Email address',                          type: 'email',    required: true, ac: 'email' },
      { id: 'phone',        name: 'phone',        label: 'Phone number',                           type: 'tel',      ac: 'tel'  },
      { id: 'relationship', name: 'relationship', label: 'Relationship to person needing support', type: 'select',   options: ['Myself', 'Parent', 'Spouse or partner', 'Child', 'Sibling', 'Carer', 'Other'] },
      { id: 'state',        name: 'state',        label: 'State or territory',                     type: 'select',   options: AU },
      { id: 'support',      name: 'support',      label: 'Type of support you are interested in', type: 'select',   options: ['Cognitive assessment', 'Diagnosis support', 'Ongoing care coordination', 'Family guidance', 'General information'] },
      { id: 'message',      name: 'message',      label: 'Additional message (optional)',          type: 'textarea', full: true },
    ],
  },
  {
    key: 'gp',
    label: 'GPs and Geriatricians',
    icon: 'i-steth',
    desc: 'Register to practise through the Dementia Diagnostics pathway.',
    fields: [
      { id: 'name',    name: 'name',    label: 'Full name',                               type: 'text',     required: true, ac: 'name'  },
      { id: 'email',   name: 'email',   label: 'Email address',                           type: 'email',    required: true, ac: 'email' },
      { id: 'phone',   name: 'phone',   label: 'Phone number',                            type: 'tel',      ac: 'tel'  },
      { id: 'role',    name: 'role',    label: 'Professional role',                       type: 'select',   options: ['General Practitioner', 'Geriatrician', 'Neurologist', 'Psychiatrist', 'Other specialist'] },
      { id: 'clinic',  name: 'clinic',  label: 'Clinic or organisation name',             type: 'text',     ac: 'organization' },
      { id: 'state',   name: 'state',   label: 'State or territory',                      type: 'select',   options: AU },
      { id: 'message', name: 'message', label: 'Areas of interest or additional message', type: 'textarea', full: true },
    ],
  },
  {
    key: 'nursingHome',
    label: 'Nursing Homes',
    icon: 'i-home',
    desc: 'Register your interest in partnering with us for your residents.',
    fields: [
      { id: 'name',         name: 'name',         label: "Contact person's name",                           type: 'text',     required: true, ac: 'name'  },
      { id: 'email',        name: 'email',        label: 'Work email address',                              type: 'email',    required: true, ac: 'email' },
      { id: 'phone',        name: 'phone',        label: 'Phone number',                                    type: 'tel',      ac: 'tel'  },
      { id: 'facility',     name: 'facility',     label: 'Facility name',                                   type: 'text',     required: true },
      { id: 'facilityType', name: 'facilityType', label: 'Facility type',                                   type: 'select',   options: ['Residential aged care facility', 'Dementia-specific unit', 'Retirement village', 'Home care provider', 'Other'] },
      { id: 'state',        name: 'state',        label: 'State or territory',                              type: 'select',   options: AU },
      { id: 'residents',    name: 'residents',    label: 'Approximate number of residents (optional)',      type: 'text' },
      { id: 'message',      name: 'message',      label: 'Partnership requirements or additional message',  type: 'textarea', full: true },
    ],
  },
  {
    key: 'nurse',
    label: 'Nurses and OTs',
    icon: 'i-team',
    desc: 'Register your interest in joining the clinical team.',
    fields: [
      { id: 'name',         name: 'name',        label: 'Full name',               type: 'text',     required: true, ac: 'name'  },
      { id: 'email',        name: 'email',       label: 'Email address',           type: 'email',    required: true, ac: 'email' },
      { id: 'phone',        name: 'phone',       label: 'Phone number',            type: 'tel',      ac: 'tel'  },
      { id: 'role',         name: 'role',        label: 'Professional role',       type: 'select',   options: ['Registered Nurse', 'Enrolled Nurse', 'Occupational Therapist', 'Nurse Practitioner', 'Other'] },
      { id: 'experience',   name: 'experience',  label: 'Years of experience',     type: 'select',   options: ['Less than 2 years', '2–5 years', '5–10 years', 'More than 10 years'] },
      { id: 'organisation', name: 'organisation',label: 'Current organisation',    type: 'text' },
      { id: 'state',        name: 'state',       label: 'State or territory',      type: 'select',   options: AU },
      { id: 'message',      name: 'message',     label: 'Additional message (optional)', type: 'textarea', full: true },
    ],
  },
  {
    key: 'research',
    label: 'Research Partners',
    icon: 'i-layers',
    desc: 'Express interest in a research or academic partnership.',
    fields: [
      { id: 'name',         name: 'name',        label: 'Full name',                      type: 'text',     required: true, ac: 'name'  },
      { id: 'email',        name: 'email',       label: 'Email address',                  type: 'email',    required: true, ac: 'email' },
      { id: 'organisation', name: 'organisation',label: 'Organisation or institution',    type: 'text',     required: true },
      { id: 'area',         name: 'area',        label: 'Research area or specialty',     type: 'text',     required: true },
      { id: 'partnerType',  name: 'partnerType', label: 'Partnership type of interest',   type: 'select',   options: ['Co-researcher', 'Data access', 'Clinical trial collaboration', 'Advisory role', 'Academic publication', 'Other'] },
      { id: 'message',      name: 'message',     label: 'Additional message (optional)',  type: 'textarea', full: true },
    ],
  },
  {
    key: 'screening',
    label: 'Cognitive Screening',
    icon: 'i-brain',
    desc: 'Register your interest in cognitive screening when it becomes available.',
    fields: [
      { id: 'name',     name: 'name',     label: 'Full name',                     type: 'text',     required: true, ac: 'name'  },
      { id: 'email',    name: 'email',    label: 'Email address',                 type: 'email',    required: true, ac: 'email' },
      { id: 'phone',    name: 'phone',    label: 'Phone number',                  type: 'tel',      ac: 'tel'  },
      { id: 'state',    name: 'state',    label: 'State or territory',            type: 'select',   options: AU },
      { id: 'interest', name: 'interest', label: 'Screening interest',            type: 'select',   options: ['Screening for myself', 'Screening for a family member', 'GP referral pathway', 'Research participation', 'General information'] },
      { id: 'message',  name: 'message',  label: 'Additional message (optional)', type: 'textarea', full: true },
    ],
  },
  {
    key: 'conference',
    label: 'Conference',
    icon: 'i-cal',
    desc: 'Register your interest in the annual Dementia Diagnostics conference.',
    fields: [
      { id: 'name',         name: 'name',        label: 'Full name',          type: 'text',   required: true, ac: 'name'  },
      { id: 'email',        name: 'email',       label: 'Email address',      type: 'email',  required: true, ac: 'email' },
      { id: 'phone',        name: 'phone',       label: 'Phone number',       type: 'tel',    ac: 'tel'  },
      { id: 'organisation', name: 'organisation',label: 'Organisation',       type: 'text' },
      { id: 'role',         name: 'role',        label: 'Professional role',  type: 'text' },
      { id: 'attendance',   name: 'attendance',  label: 'Attendance interest', type: 'select', options: ['Delegate', 'Speaker', 'Sponsor', 'Exhibitor', 'Media representative', 'Student', 'Other'] },
    ],
  },
];

// ── Field component ───────────────────────────────────────────────

function FieldInput({ f }: { f: FieldDef }) {
  const fid = `f-${f.id}`;
  return (
    <div className={f.full ? 'field reg-field-full' : 'field'}>
      <label htmlFor={fid}>
        {f.label}
        {f.required && <span aria-hidden="true"> *</span>}
      </label>
      {f.type === 'select' ? (
        <select id={fid} name={f.name} required={f.required}>
          <option value="">Select…</option>
          {f.options!.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : f.type === 'textarea' ? (
        <textarea id={fid} name={f.name} rows={4}/>
      ) : (
        <input
          id={fid}
          name={f.name}
          type={f.type}
          required={f.required}
          autoComplete={f.ac}
        />
      )}
    </div>
  );
}

// ── Category form ─────────────────────────────────────────────────

function CategoryForm({ cat, endpoint }: { cat: Cat; endpoint: string | null }) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errMsg, setErrMsg] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!endpoint) {
      setStatus('no-endpoint');
      return;
    }
    setStatus('submitting');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(e.currentTarget) });
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      setStatus('success');
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Unknown error');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="reg-success">
        <div className="reg-success-ic">
          <svg aria-hidden="true"><use href="#i-check"/></svg>
        </div>
        <h3>Thank you for registering your interest</h3>
        <p>
          We've received your details and will be in touch once services or
          events become available in your area.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="form-stack" noValidate>
      <input type="hidden" name="category" value={cat.key}/>

      <div className="reg-fields">
        {cat.fields.map(f => <FieldInput key={f.id} f={f}/>)}
      </div>

      <div className="field">
        <label className="checkbox-label">
          <input type="checkbox" name="consent" required/>
          I agree to be contacted by Dementia Diagnostics about services and events.
        </label>
      </div>

      {status === 'no-endpoint' && (
        <div className="note">
          <svg aria-hidden="true"><use href="#i-info"/></svg>
          <div>
            <p><strong>Registration form coming soon</strong></p>
            <p>
              The form will be live shortly. In the meantime please{' '}
              <a href="#contact">contact us</a> directly.
            </p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="note">
          <svg aria-hidden="true"><use href="#i-alert"/></svg>
          <div>
            <p><strong>Submission failed</strong></p>
            <p>{errMsg || 'Something went wrong. Please try again or contact us directly.'}</p>
          </div>
        </div>
      )}

      <div>
        <Button type="submit" variant="aqua" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Submitting…' : 'Register interest'}
        </Button>
      </div>
    </form>
  );
}

// ── Page ──────────────────────────────────────────────────────────

interface Props {
  category?: string;
}

export function RegisterPage({ category }: Props) {
  const active = CATS.find(c => c.key === category) ?? CATS[0];
  const endpoint = site.forms?.endpoint ?? null;

  // Scroll to form section when category changes (skip on initial mount)
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    document.getElementById('reg-form-sec')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [category]);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="reg-hero reg-hero-bg">
        <div className="reg-hero-overlay" aria-hidden="true"/>
        <div className="wrap">
          <Reveal className="reg-hero-text">
            <p className="tp-eyebrow">Register Your Interest</p>
            <h1>Get Involved with<br/>Dementia Diagnostics</h1>
            <p className="lead">
              Tell us how you'd like to be involved. We'll be in touch
              once services or events become available in your area.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────────── */}
      <section className="reg-cats" aria-labelledby="reg-cats-h">
        <div className="wrap">
          <Reveal className="reg-cats-head">
            <h2 id="reg-cats-h">How would you like to get involved?</h2>
          </Reveal>
          <div className="reg-cat-grid">
            {CATS.map(cat => (
              <a
                key={cat.key}
                href={`#register-${cat.key}`}
                className={`reg-cat-card${active.key === cat.key ? ' active' : ''}`}
                aria-current={active.key === cat.key ? 'true' : undefined}
              >
                <div className="cat-ic" aria-hidden="true">
                  <svg aria-hidden="true"><use href={`#${cat.icon}`}/></svg>
                </div>
                <h3>{cat.label}</h3>
                <p>{cat.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM ─────────────────────────────────────────────── */}
      <section id="reg-form-sec" className="reg-form-sec" aria-labelledby="reg-form-h">
        <div className="wrap">
          <div className="reg-form-layout">

            <Reveal className="reg-form-side">
              <div className="reg-form-side-ic" aria-hidden="true">
                <svg aria-hidden="true"><use href={`#${active.icon}`}/></svg>
              </div>
              <h2 id="reg-form-h">{active.label}</h2>
              <p>{active.desc}</p>
            </Reveal>

            <Reveal className="reg-form-right">
              <CategoryForm key={active.key} cat={active} endpoint={endpoint}/>
            </Reveal>

          </div>
        </div>
      </section>
    </>
  );
}
