'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { Iti } from 'intl-tel-input';
import 'intl-tel-input/styles';

import { useFieldError } from './Form';
import styles from './forms.module.scss';

function Error({ id, message }: { id: string; message?: string }) {
  return message ? (
    <span id={id} className={styles.error}>
      {message}
    </span>
  ) : null;
}

export function TextField({
  name,
  label,
  type = 'text',
  required,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'url';
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <div className={styles.field}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={label}
        autoComplete={autoComplete}
        aria-required={required || undefined}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-e` : undefined}
        className={styles.input}
      />
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}

export function TextArea({ name, label, rows = 6 }: { name: string; label: string; rows?: number }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <div className={`${styles.field} ${styles.grow}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea id={id} name={name} rows={rows} placeholder={label} aria-invalid={!!error} className={`${styles.input} ${styles.textarea}`} />
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}

// Phone with a country picker (intl-tel-input, like the old site). Submits the full
// international number in a hidden input named `name`.
export function PhoneField({ name = 'phone', label = 'Your mobile', required }: { name?: string; label?: string; required?: boolean }) {
  const id = useId();
  const error = useFieldError(name);
  const inputRef = useRef<HTMLInputElement>(null);
  const hiddenRef = useRef<HTMLInputElement>(null);
  const itiRef = useRef<Iti | null>(null);

  useEffect(() => {
    let cancelled = false;
    const input = inputRef.current;
    if (!input) return;
    const sync = () => {
      if (hiddenRef.current) hiddenRef.current.value = itiRef.current?.getNumber() || input.value.trim();
    };
    import('intl-tel-input/intlTelInputWithUtils').then(({ default: intlTelInput }) => {
      if (cancelled) return;
      itiRef.current = intlTelInput(input, { initialCountry: 'gb', separateDialCode: true });
    });
    input.addEventListener('input', sync);
    input.addEventListener('countrychange', sync);
    const form = input.form;
    const reset = () => itiRef.current?.setNumber('');
    form?.addEventListener('form-reset', reset);
    return () => {
      cancelled = true;
      input.removeEventListener('input', sync);
      input.removeEventListener('countrychange', sync);
      form?.removeEventListener('form-reset', reset);
      itiRef.current?.destroy();
      itiRef.current = null;
    };
  }, []);

  return (
    <div className={`${styles.field} ${styles.phone}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        type="tel"
        placeholder={required ? `${label}*` : label}
        autoComplete="tel"
        aria-required={required || undefined}
        aria-invalid={!!error}
        className={styles.input}
      />
      <input ref={hiddenRef} type="hidden" name={name} defaultValue="" />
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}

export function Consent({ name = 'consent' }: { name?: string }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <div className={styles.consent}>
      <input id={id} type="checkbox" name={name} value="yes" aria-invalid={!!error} />
      <label htmlFor={id}>
        I accept the terms &amp; conditions and I understand that my data will be held securely in accordance with the{' '}
        <Link href="/term-and-conditions/">Terms and Conditions</Link>.
      </label>
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}

// Group of options shown as square check boxes (like the old registration form).
export function OptionGroup({
  name,
  label,
  options,
  multiple,
  columns = 1,
}: {
  name: string;
  label: string;
  options: readonly string[];
  multiple?: boolean;
  columns?: 1 | 2;
}) {
  const error = useFieldError(name);
  return (
    <fieldset className={styles.group} aria-invalid={!!error}>
      <legend className={styles.groupLabel}>{label}</legend>
      <div className={`${styles.options} ${columns === 2 ? styles.twoCols : ''}`}>
        {options.map((o) => (
          <label key={o} className={styles.option}>
            <input type={multiple ? 'checkbox' : 'radio'} name={name} value={o} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {error ? <span className={styles.error}>{error}</span> : null}
    </fieldset>
  );
}

// Country picker for the registration form, using the country list of intl-tel-input.
export function CountryField({ name = 'country' }: { name?: string }) {
  const id = useId();
  const [countries, setCountries] = useState<{ iso2: string; name: string }[]>([]);
  useEffect(() => {
    import('intl-tel-input/data').then((m) => {
      const names = new Intl.DisplayNames(['en'], { type: 'region' });
      const list = (m.default as unknown as { iso2: string; name?: string }[]).map((c) => ({
        iso2: c.iso2,
        name: c.name || names.of(c.iso2.toUpperCase()) || c.iso2,
      }));
      setCountries(list.sort((a, b) => a.name.localeCompare(b.name)));
    });
  }, []);
  return (
    <div className={styles.field}>
      <label htmlFor={id} className="sr-only">
        Country
      </label>
      <select id={id} name={name} defaultValue="" className={`${styles.input} ${styles.select}`}>
        <option value="">Country:</option>
        {countries.map((c) => (
          <option key={c.iso2} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.row} ${className ?? ''}`}>{children}</div>;
}
