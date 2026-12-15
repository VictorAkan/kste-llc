'use client';

import { CheckCircle2, Send } from 'lucide-react';
import { useState } from 'react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-[#ECFDF5] p-8 text-center">
        <CheckCircle2 size={38} className="text-kste-green" />
        <h3 className="mt-3 text-lg font-bold text-kste-text">Inquiry Received</h3>
        <p className="mt-1 text-sm text-kste-secondary">
          Thank you, {name}. Our customer care team at KSTE LLC will respond to {email} within
          1 business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage('');
          }}
          className="mt-4 rounded-xl bg-kste-navy px-4 py-2 text-xs font-bold text-white">
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-kste-text">Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1 h-11 w-full rounded-xl border border-kste-border bg-kste-bg px-3.5 text-sm outline-none focus:border-kste-navy"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-kste-text">Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 h-11 w-full rounded-xl border border-kste-border bg-kste-bg px-3.5 text-sm outline-none focus:border-kste-navy"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-kste-text">
          Order Number (optional)
        </label>
        <input
          type="text"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          placeholder="e.g. #100284"
          className="mt-1 h-11 w-full rounded-xl border border-kste-border bg-kste-bg px-3.5 text-sm outline-none focus:border-kste-navy"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-kste-text">Message *</label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can our team help with your order, sizing, or payment?"
          className="mt-1 w-full rounded-xl border border-kste-border bg-kste-bg p-3.5 text-sm outline-none focus:border-kste-navy"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-11 items-center gap-2 rounded-xl bg-kste-navy px-6 text-sm font-bold text-white transition-colors hover:bg-kste-navy-pressed">
        <Send size={15} />
        <span>Submit Inquiry</span>
      </button>
    </form>
  );
}
