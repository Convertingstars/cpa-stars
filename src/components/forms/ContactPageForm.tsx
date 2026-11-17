'use client';

import Form, { SubmitButton } from './Form';
import { Consent, PhoneField, TextArea, TextField } from './fields';
import s from './ContactPageForm.module.scss';

// "Send your request" on /contact-us/. Old Contact Form 7 #76572.
export default function ContactPageForm() {
  return (
    <Form type="contact-page" className={s.form}>
      <div className={s.grid}>
        <div className={s.col}>
          <TextField name="name" label="Your name*" autoComplete="name" required />
          <TextField name="email" type="email" label="Your email*" autoComplete="email" required />
          <PhoneField label="Your phone" />
          <Consent />
        </div>
        <div className={`${s.col} ${s.messageCol}`}>
          <TextArea name="message" label="Your message:" />
          <SubmitButton className={s.submit}>Submit</SubmitButton>
        </div>
      </div>
    </Form>
  );
}
