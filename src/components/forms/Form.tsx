'use client';

import { createContext, useContext, useState, type FormEvent, type ReactNode } from 'react';

import { formSchemas, type FormType } from '@/lib/forms/schemas';
import styles from './forms.module.scss';

type Status = 'idle' | 'sending' | 'sent' | 'invalid' | 'failed';
type Errors = Record<string, string>;

const FormContext = createContext<{ errors: Errors; sending: boolean }>({ errors: {}, sending: false });
export const useFieldError = (name: string) => useContext(FormContext).errors[name];

const ARRAY_FIELDS = new Set(['goals', 'regions', 'trafficSources', 'geo']);

const MESSAGES: Record<Exclude<Status, 'idle' | 'sending'>, string> = {
  sent: 'Thank you for your message. It has been sent.',
  invalid: 'One or more fields have an error. Please check and try again.',
  failed: 'There was an error trying to send your message. Please try again later.',
};

export default function Form({
  type,
  className,
  children,
  onSent,
}: {
  type: FormType;
  className?: string;
  children: ReactNode;
  onSent?: () => void;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const values: Record<string, unknown> = {};
    for (const key of new Set(data.keys())) {
      if (key === 'website_url') continue;
      values[key] = ARRAY_FIELDS.has(key) ? data.getAll(key).map(String) : String(data.get(key) ?? '');
    }
    const parsed = formSchemas[type].safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      setStatus('invalid');
      // focus the first invalid field once React has rendered the errors
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setErrors({});

    const body = new FormData();
    body.set('type', type);
    for (const [k, v] of data.entries()) body.append(k, v);

    setStatus('sending');
    try {
      const res = await fetch('/api/forms/', { method: 'POST', body });
      if (res.ok) {
        setStatus('sent');
        form.reset();
        form.dispatchEvent(new Event('form-reset'));
        onSent?.();
      } else {
        setStatus(res.status === 400 ? 'invalid' : 'failed');
      }
    } catch {
      setStatus('failed');
    }
  }

  return (
    <FormContext.Provider value={{ errors, sending: status === 'sending' }}>
      <form className={className} noValidate onSubmit={onSubmit} aria-busy={status === 'sending'}>
        {/* Honeypot: real visitors never see or fill it. */}
        <div className={styles.hp} aria-hidden="true">
          <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
        </div>
        {children}
        <p className={`${styles.status} ${status === 'sent' ? styles.ok : ''}`} role="status" aria-live="polite">
          {status !== 'idle' && status !== 'sending' ? MESSAGES[status] : ''}
        </p>
      </form>
    </FormContext.Provider>
  );
}

export function SubmitButton({ children, className }: { children: ReactNode; className?: string }) {
  const { sending } = useContext(FormContext);
  return (
    <button type="submit" className={`${styles.submit} ${className ?? ''}`} disabled={sending}>
      {children}
    </button>
  );
}
