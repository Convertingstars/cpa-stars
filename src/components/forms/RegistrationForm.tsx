'use client';

import { useState } from 'react';

import { REG } from '@/lib/forms/schemas';
import Form, { SubmitButton } from './Form';
import { Consent, CountryField, OptionGroup, PhoneField, TextArea, TextField } from './fields';
import s from './RegistrationForm.module.scss';

const ROLES = ['Advertiser', 'Webmaster'] as const;
type Role = (typeof ROLES)[number];

// Registration form on /registration/. Old Contact Form 7 #76457.
// Both role sets stay mounted (so typed values survive switching), but the hidden one is a
// disabled fieldset, so its fields are not submitted.
export default function RegistrationForm() {
  const [role, setRole] = useState<Role>('Advertiser');

  return (
    <Form type="registration" className={s.form}>
      <h3 className={s.subheading}>General information:</h3>
      <div className={s.general}>
        <TextField name="name" label="Your name:*" autoComplete="name" required />
        <CountryField />
        <TextField name="email" type="email" label="Your email address:*" autoComplete="email" required />
        <TextField name="company" label="Company:" autoComplete="organization" />
        <PhoneField label="Your phone" />
        <TextField name="website" type="url" label="Website:" autoComplete="url" />
      </div>

      <div className={s.roleBlock}>
        <h3 className={s.subheading}>Your role:</h3>
        <input type="hidden" name="role" value={role} />
        <div className={s.roles} role="group" aria-label="Your role">
          {ROLES.map((r) => (
            <button key={r} type="button" className={s.roleBtn} aria-pressed={role === r} onClick={() => setRole(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <fieldset className={s.set} disabled={role !== 'Advertiser'} hidden={role !== 'Advertiser'}>
        <legend className="sr-only">Advertiser details</legend>
        <div className={s.col}>
          <OptionGroup name="budget" label="Advertising budget:" options={REG.budget} oneColumn />
          <TextField name="industry" label="Your industry:" />
          <OptionGroup name="goals" label="Primary goals:" options={REG.goals} oneColumn />
        </div>
        <div className={`${s.col} ${s.fill}`}>
          <OptionGroup name="regions" label="Target regions:" options={REG.regions} />
          <TextArea name="message" label="Your message:" />
        </div>
      </fieldset>

      <fieldset className={s.set} disabled={role !== 'Webmaster'} hidden={role !== 'Webmaster'}>
        <legend className="sr-only">Webmaster details</legend>
        <div className={s.col}>
          <OptionGroup name="trafficSources" label="Traffic sources:" options={REG.trafficSources} />
          <TextField name="preferredIndustries" label="Preferred industries:" />
          <OptionGroup name="geo" label="GEO:" options={REG.geo} />
        </div>
        <div className={`${s.col} ${s.fill} ${s.fillCompact}`}>
          <OptionGroup name="monthlyTraffic" label="Monthly traffic:" options={REG.monthlyTraffic} narrowGap />
          <OptionGroup name="monetization" label="Monetization method:" options={REG.monetization} oneColumn />
          <TextArea name="additionalTools" label="Additional tools:" rows={4} />
        </div>
        <div className={s.full}>
          <TextArea name="message" label="Your message:" />
        </div>
      </fieldset>

      <div className={s.footer}>
        <Consent />
        <SubmitButton className={s.submit}>Submit</SubmitButton>
      </div>
    </Form>
  );
}
