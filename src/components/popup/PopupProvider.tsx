'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import Form, { SubmitButton } from '@/components/forms/Form';
import { PhoneField, TextField } from '@/components/forms/fields';
import styles from './popup.module.scss';

// Request popups of the old site (Elementor Pro): "Join" (header, home) and "Start now" (services).
export type PopupName = 'join' | 'use-cases';

const PopupContext = createContext<(name: PopupName) => void>(() => {});
export const useOpenPopup = () => useContext(PopupContext);

export function PopupProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState<PopupName | null>(null);

  const open = useCallback((n: PopupName) => setName(n), []);

  useEffect(() => {
    const d = dialogRef.current;
    if (name && d && !d.open) d.showModal();
  }, [name]);

  const close = () => dialogRef.current?.close();

  return (
    <PopupContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="popup-title"
        onClose={() => setName(null)}
        // click on the backdrop closes the popup
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {name && (
          <div className={styles.body}>
            <button type="button" className={styles.close} onClick={close} aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <h2 id="popup-title" className={styles.title}>
              Thank you for your interest!
            </h2>
            <p className={styles.text}>Leave a request for this service tariff. Our manager will contact you shortly to clarify the details.</p>
            <Form type={name} key={name}>
              <TextField name="name" label="Your name*" autoComplete="name" required />
              <TextField name="email" type="email" label="Your email address*" autoComplete="email" required />
              <PhoneField required />
              <div className={styles.actions}>
                <SubmitButton>Send message</SubmitButton>
              </div>
            </Form>
          </div>
        )}
      </dialog>
    </PopupContext.Provider>
  );
}

// A button that opens a request popup; looks like whatever className it is given.
export function PopupButton({ popup, className, children }: { popup: PopupName; className?: string; children: ReactNode }) {
  const open = useOpenPopup();
  return (
    <button type="button" className={className} onClick={() => open(popup)}>
      {children}
    </button>
  );
}
