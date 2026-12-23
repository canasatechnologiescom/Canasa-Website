'use client';

import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Shared submit logic for the home quote form and the contact page form. */
export function useEnquiry(source: 'home' | 'contact') {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      source,
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      company: String(data.get('company') ?? ''),
      phone: String(data.get('phone') ?? ''),
      site: String(data.get('site') ?? ''),
      services: [
        ...data.getAll('need').map(String),
        ...(data.get('service') ? [String(data.get('service'))] : []),
      ],
      when: String(data.get('when') ?? ''),
      message: String(data.get('message') ?? ''),
      updates: data.get('updates') === 'on',
      website_hp: String(data.get('website_hp') ?? ''),
    };

    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      setStatus('sent');
      setMessage("Thanks — we've got your enquiry and will reply within one working day.");
      form.reset();
    } catch (err) {
      setStatus('error');
      setMessage(
        err instanceof Error
          ? `${err.message} You can also email canasatechnologies.com@gmail.com.`
          : 'Something went wrong. Please email canasatechnologies.com@gmail.com.'
      );
    }
  }

  return { status, message, onSubmit };
}
