'use client';

import Form, { SubmitButton } from './Form';
import { Consent, PhoneField, TextArea, TextField } from './fields';
import styles from './forms.module.scss';

// "Get in touch with us" (home, web development). Old Contact Form 7 #23 "Contact simple".
export default function ContactForm() {
  return (
    <Form type="contact">
      <div className={styles.row}>
        <div>
          <TextField name="name" label="Your name*" autoComplete="name" required />
          <TextField name="email" type="email" label="Your email address*" autoComplete="email" required />
          <PhoneField required />
        </div>
        <TextArea name="message" label="Your message" />
      </div>
      <div className={styles.footerRow}>
        <SubmitButton>Send message</SubmitButton>
        <Consent />
      </div>
    </Form>
  );
}
