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

// Visitor's country by IP from /api/geo (Vercel header), fetched once per page for all fields.
// The old site did the same with ipapi.co / ipinfo.io. Empty string when unknown (e.g. local dev).
let visitorCountryPromise: Promise<string> | null = null;
function visitorCountry(): Promise<string> {
  visitorCountryPromise ??= fetch('/api/geo/')
    .then((res) => res.json() as Promise<{ country?: string }>)
    .then(({ country }) => country ?? '')
    .catch(() => '');
  return visitorCountryPromise;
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
      // like the old site: start with the visitor's country (unless they already typed a number)
      visitorCountry().then((iso) => {
        if (!cancelled && iso && !input.value.trim()) itiRef.current?.setSelectedCountry(iso as Parameters<Iti['setSelectedCountry']>[0]);
      });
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
  narrowGap,
  oneColumn,
}: {
  name: string;
  label: string;
  options: readonly string[];
  multiple?: boolean;
  /** 24px between the two columns instead of 30px */
  narrowGap?: boolean;
  /** options one under another */
  oneColumn?: boolean;
}) {
  const error = useFieldError(name);
  return (
    <fieldset className={styles.group} aria-invalid={!!error}>
      <legend className={styles.groupLabel}>{label}</legend>
      <div className={`${styles.options} ${narrowGap ? styles.narrowGap : ''} ${oneColumn ? styles.oneCol : ''}`}>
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

// Country picker for the registration form, like the old site's "country-select" plugin:
// flag + arrow inside the field, a list of countries with flags (United States and United Kingdom first).
// Flags and the country list come from intl-tel-input (already loaded for the phone field).
type Country = { iso2: string; name: string };
const PREFERRED = ['us', 'gb'];

/** Country of the visitor's browser language (e.g. "uk-UA" -> "ua"), used when the IP lookup gives nothing. */
function browserCountry(countries: Country[]) {
  for (const lang of navigator.languages ?? [navigator.language]) {
    const region = lang.split('-')[1]?.toLowerCase();
    if (region && countries.some((c) => c.iso2 === region)) return region;
  }
  return '';
}

/** Visitor's country by IP (see visitorCountry), falling back to the browser language. */
async function guessCountry(countries: Country[]) {
  const country = await visitorCountry();
  if (country && countries.some((c) => c.iso2 === country)) return country;
  return browserCountry(countries);
}

export function CountryField({ name = 'country' }: { name?: string }) {
  const id = useId();
  const listId = `${id}-list`;
  const [countries, setCountries] = useState<Country[]>([]);
  const [selected, setSelected] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });

  useEffect(() => {
    import('intl-tel-input/data').then((m) => {
      const names = new Intl.DisplayNames(['en'], { type: 'region' });
      const list = (m.default as unknown as { iso2: string }[])
        .map((c) => ({ iso2: c.iso2, name: names.of(c.iso2.toUpperCase()) || c.iso2 }))
        .sort((a, b) => a.name.localeCompare(b.name));
      setCountries(list);
      setSelected(browserCountry(list));
      guessCountry(list).then((iso) => setSelected((cur) => (cur && cur !== browserCountry(list) ? cur : iso)));
    });
  }, []);

  // preferred countries on top, then all of them (like the old plugin)
  const options = [
    ...PREFERRED.map((iso) => countries.find((c) => c.iso2 === iso)).filter((c): c is Country => !!c),
    ...countries,
  ];
  const current = countries.find((c) => c.iso2 === selected);

  // reset with the form
  useEffect(() => {
    const form = rootRef.current?.closest('form');
    if (!form) return;
    const reset = () => setSelected(browserCountry(countries));
    form.addEventListener('form-reset', reset);
    return () => form.removeEventListener('form-reset', reset);
  }, [countries]);

  // close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  // keep the highlighted country in view
  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const openList = () => {
    const i = options.findIndex((c, idx) => idx >= PREFERRED.length && c.iso2 === selected);
    setActive(i >= 0 ? i : 0);
    setOpen(true);
  };
  const choose = (index: number) => {
    const c = options[index];
    if (c) setSelected(c.iso2);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(active);
    } else if (e.key.length === 1 && /\p{L}/u.test(e.key)) {
      // type the first letters to jump to a country
      const now = Date.now();
      typed.current.text = (now - typed.current.at < 800 ? typed.current.text : '') + e.key.toLowerCase();
      typed.current.at = now;
      const i = options.findIndex((c, idx) => idx >= PREFERRED.length && c.name.toLowerCase().startsWith(typed.current.text));
      if (i >= 0) setActive(i);
    }
  };

  return (
    <div className={`${styles.field} ${styles.countryField}`} ref={rootRef}>
      <input type="hidden" name={name} value={current?.name ?? ''} />
      <button
        type="button"
        id={id}
        className={`${styles.input} ${styles.countryButton}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={current ? `Country: ${current.name}` : 'Country'}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span className={`iti__flag ${current ? `iti__${current.iso2}` : 'iti__globe'} ${styles.countryFlag}`} aria-hidden="true" />
        <span className={styles.countryArrow} aria-hidden="true" />
        <span className={current ? styles.countryName : styles.countryPlaceholder}>{current?.name ?? 'Country:'}</span>
      </button>
      {open && (
        <ul id={listId} ref={listRef} role="listbox" aria-label="Country" className={styles.countryList}>
          {options.map((c, i) => (
            <li
              key={`${i < PREFERRED.length ? 'p-' : ''}${c.iso2}`}
              data-index={i}
              role="option"
              aria-selected={c.iso2 === selected}
              className={`${styles.countryOption} ${i === active ? styles.countryActive : ''} ${i === PREFERRED.length - 1 ? styles.countryDivider : ''}`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
            >
              <span className={`iti__flag iti__${c.iso2}`} aria-hidden="true" />
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Row({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`${styles.row} ${className ?? ''}`}>{children}</div>;
}
