import * as RadixSelect from "@radix-ui/react-select";
import { Fragment, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { requestOtp, REQUEST_FAILED } from "../lib/leadApi.js";
import { COUNTRIES, maskDigits, validateDetails } from "../lib/leadForm.js";
import { buttonClass } from "./buttonClasses.js";
import {
  CHECKBOX,
  COUNTRY_TRIGGER,
  INPUT,
  LINK,
  PHONE,
  PHONE_NUMBER,
  SELECT_TRIGGER,
  SELECT_VALUE,
} from "./fieldClasses.js";
import { Glyph } from "./Glyph.jsx";
import { SelectContent, SelectIcon, SelectItem } from "./Select.jsx";
import { Turnstile } from "./Turnstile.jsx";

// First step of every form on the page: email, phone, optional graduation year, WhatsApp consent.
export function LeadForm({ form, settings }) {
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [digits, setDigits] = useState("");
  const [gradYear, setGradYear] = useState("");
  const [whatsapp, setWhatsapp] = useState(true);
  const [captchaToken, setCaptchaToken] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  const years = useMemo(() => {
    if (!settings.askGradYear) return null;
    const { minGradYear: from, maxGradYear: to } = settings;
    return Array.from({ length: to - from + 1 }, (_, i) => String(from + i));
  }, [settings]);
  const canSubmit = email.trim() && digits.length === 10 && (!years || gradYear);
  const clearError = (field) => setErrors(({ [field]: _, ...rest }) => rest);

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const found = validateDetails({ email, digits, country, gradYear, years });
    setErrors(found);
    if (Object.keys(found).length) return;
    if (!captchaToken) return setMessage("Please wait for captcha verification, and try again");
    setPending(true);
    try {
      await requestOtp({
        form,
        email: email.trim(),
        phoneNumber: `${country.dial}-${digits}`,
        countryCode: country.dial,
        whatsappConsent: whatsapp,
        gradYear: gradYear || undefined,
        captchaToken,
      });
    } catch {
      setMessage(REQUEST_FAILED);
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      data-slot="form"
      noValidate
      className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 font-sans"
      onSubmit={onSubmit}
    >
      <div className="flex min-w-0 flex-col gap-4 items-stretch justify-start" data-slot="stack">
        <Field error={errors.email}>
          {(field) => (
            <input
              {...field}
              data-slot="input"
              data-size="md"
              className={INPUT}
              type="email"
              name="email"
              aria-label="Email"
              autoComplete="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError("email");
              }}
            />
          )}
        </Field>
        <Field error={errors.phone}>
          {(field) => (
            <PhoneInput
              field={field}
              country={country}
              digits={digits}
              onChange={(nextCountry, nextDigits) => {
                setCountry(nextCountry);
                setDigits(nextDigits);
                clearError("phone");
              }}
            />
          )}
        </Field>
        {years && (
          <Field error={errors.gradYear}>
            {(field) => (
              <YearSelect
                field={field}
                years={years}
                value={gradYear}
                onChange={(year) => {
                  setGradYear(year);
                  clearError("gradYear");
                }}
              />
            )}
          </Field>
        )}
        {settings.whatsappSwitch ? (
          <WhatsappSwitch checked={whatsapp} onChange={setWhatsapp} />
        ) : (
          <Checkbox checked={whatsapp} onChange={setWhatsapp}>
            Receive updates and confirmation from us on WhatsApp
          </Checkbox>
        )}
        <Turnstile onToken={setCaptchaToken} />
        {message && <DangerAlert>{message}</DangerAlert>}
        <button type="submit" className={buttonClass("primary", "lg", "w-full")} disabled={pending || !canSubmit}>
          {pending ? "Processing..." : settings.buttonText}
        </button>
        {settings.footer && <FormFooter blocks={settings.footer} />}
      </div>
    </form>
  );
}

function Field({ error, children }) {
  const id = useId();
  return (
    <div data-slot="field" data-orientation="vertical" className="group/field min-w-0 font-sans grid gap-2">
      {children({
        id: `${id}-control`,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `${id}-error` : undefined,
      })}
      {error && (
        <p
          data-slot="field-error"
          id={`${id}-error`}
          className="m-0 flex items-start gap-1 type-body-sm text-danger-content [&>svg]:mt-[calc((1lh-var(--size-icon-sm))/2)] [&>svg]:shrink-0 [&_svg:not([class*='size-'])]:size-icon-sm"
        >
          <Glyph name="warning-circle-fill" />
          <span data-slot="field-error-text">{error}</span>
        </p>
      )}
    </div>
  );
}

// The dropdown must render inside the open <dialog>, which sits in the browser's top layer.
function useDialogContainer() {
  const ref = useRef(null);
  const [container, setContainer] = useState(null);
  const onOpenChange = (open) => open && setContainer(ref.current?.closest("dialog") ?? null);
  return { ref, container, onOpenChange };
}

function PhoneInput({ field, country, digits, onChange }) {
  const { ref, container, onOpenChange } = useDialogContainer();
  const input = useRef(null);
  const caret = useRef(null); // digits before the caret, restored after re-masking
  const shown = maskDigits(digits, country.mask);

  useLayoutEffect(() => {
    if (caret.current === null || document.activeElement !== input.current) return;
    let seen = 0;
    let pos = 0;
    while (pos < shown.length && seen < caret.current) if (/\d/.test(shown[pos++])) seen++;
    caret.current = null;
    input.current.setSelectionRange(pos, pos);
  });

  const onInput = (e) => {
    const { value, selectionStart } = e.target;
    let next = value.replace(/\D/g, "");
    let nextCountry = country;
    caret.current = value.slice(0, selectionStart ?? value.length).replace(/\D/g, "").length;
    if (value.trim().startsWith("+")) {
      // Pasted with a dial code
      const match = COUNTRIES.find((c) => next.startsWith(c.dial.slice(1)));
      if (match) {
        nextCountry = match;
        next = next.slice(match.dial.length - 1);
        caret.current = next.length;
      }
    }
    onChange(nextCountry, next.slice(0, nextCountry.max));
  };

  return (
    <div data-slot="phone-input" data-size="md" data-invalid={field["aria-invalid"] ? "" : undefined} className={PHONE}>
      <RadixSelect.Root
        value={country.iso}
        onValueChange={(iso) => onChange(COUNTRIES.find((c) => c.iso === iso), digits)}
        onOpenChange={onOpenChange}
      >
        <RadixSelect.Trigger
          ref={ref}
          data-slot="phone-input-country"
          data-size="md"
          className={COUNTRY_TRIGGER}
          aria-label={`Country dial code: ${country.dial} ${country.name}`}
        >
          <Flag>{country.flag}</Flag>
          <span data-slot="phone-input-dial" className="font-semibold tabular-nums">
            {country.dial}
          </span>
          <SelectIcon>
            <Glyph name="caret-down" className="size-icon-sm text-content-secondary in-disabled:text-content-disabled" />
          </SelectIcon>
        </RadixSelect.Trigger>
        <SelectContent
          container={container}
          aria-label="Country dial code"
          className="min-w-[min(var(--size-panel-sm),var(--radix-select-content-available-width))]"
        >
          {COUNTRIES.map((c) => (
            <SelectItem key={c.iso} value={c.iso} textValue={c.name}>
              <Flag>{c.flag}</Flag>
              <span className="whitespace-nowrap">{c.name}</span>
              <span className="ms-auto ps-4 tabular-nums text-content-secondary group-data-[state=checked]/select-item:text-content-brand group-data-[disabled]/select-item:text-content-disabled">
                {c.dial}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </RadixSelect.Root>
      <input
        {...field}
        ref={input}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        data-slot="phone-input-number"
        aria-label="Mobile number"
        placeholder="Enter Mobile Number"
        className={PHONE_NUMBER}
        value={shown}
        onChange={onInput}
      />
    </div>
  );
}

function Flag({ children }) {
  return (
    <span data-slot="phone-input-flag" data-mode="emoji" aria-hidden="true" className="inline-flex shrink-0 items-center leading-flat">
      <span className="text-lg leading-flat">{children}</span>
    </span>
  );
}

function YearSelect({ field, years, value, onChange }) {
  const { ref, container, onOpenChange } = useDialogContainer();
  return (
    <RadixSelect.Root name="graduation_year" value={value} onValueChange={onChange} onOpenChange={onOpenChange}>
      <RadixSelect.Trigger
        {...field}
        ref={ref}
        data-slot="select-trigger"
        data-size="md"
        className={SELECT_TRIGGER}
        aria-label="Graduation year"
      >
        <span data-slot="select-value" className={SELECT_VALUE}>
          <RadixSelect.Value placeholder="Select graduation year" />
        </span>
        <SelectIcon>
          <Glyph name="caret-down-fill" />
        </SelectIcon>
      </RadixSelect.Trigger>
      <SelectContent container={container}>
        {years.map((year) => (
          <SelectItem key={year} value={year}>
            {year}
          </SelectItem>
        ))}
      </SelectContent>
    </RadixSelect.Root>
  );
}

function WhatsappSwitch({ checked, onChange }) {
  const id = useId();
  return (
    <div className="sxfb-wa">
      <label htmlFor={id}>Connect on WhatsApp</label>
      <button
        type="button"
        role="switch"
        id={id}
        className="sxfb-switch"
        aria-checked={checked}
        aria-describedby={`${id}d`}
        onClick={() => onChange(!checked)}
      />
      <p id={`${id}d`}>By confirming I wish to receive updates and confirmation via WhatsApp</p>
    </div>
  );
}

function Checkbox({ checked, onChange, children }) {
  const id = useId();
  const state = checked ? "checked" : "unchecked";
  return (
    <div data-slot="field" data-orientation="horizontal" className="group/field min-w-0 font-sans flex items-start gap-2">
      <span data-slot="field-control-box" className="flex h-[1lh] shrink-0 items-center text-base leading-body">
        <button
          type="button"
          role="checkbox"
          id={id}
          aria-checked={checked}
          data-state={state}
          data-slot="checkbox"
          className={CHECKBOX}
          onClick={() => onChange(!checked)}
        >
          {checked && (
            <span
              data-state={state}
              data-slot="checkbox-indicator"
              className="group/indicator grid size-(--checkbox-glyph-size) place-content-center scale-100 transition-transform duration-(--motion-duration-instant) ease-overshoot data-[state=unchecked]:scale-0 motion-reduce:transition-none"
            >
              <svg viewBox="0 0 10 10" aria-hidden="true" focusable="false" className="size-(--checkbox-glyph-size) fill-current">
                <polygon points="1.4,4.4 0,6.5 5,10 10,1.6 8,0 4.3,6.2" />
              </svg>
            </span>
          )}
        </button>
      </span>
      <div data-slot="field-content" className="grid min-w-0 flex-1 gap-1">
        <label
          data-slot="field-label"
          htmlFor={id}
          className="text-sm font-semibold text-content group-data-[orientation=horizontal]/field:cursor-pointer group-data-[orientation=horizontal]/field:text-base group-data-[orientation=horizontal]/field:font-regular group-data-[orientation=horizontal]/field:leading-body"
        >
          {children}
        </label>
      </div>
    </div>
  );
}

function DangerAlert({ children }) {
  return (
    <div
      data-slot="alert"
      data-tone="danger"
      role="alert"
      className="relative flex items-start gap-3 rounded-lg border p-4 font-sans text-left [&>[data-slot=alert-icon]_svg:not([class*='size-'])]:size-icon-md border-danger-border bg-danger-surface text-danger-content"
    >
      <span data-slot="alert-icon" aria-hidden="true" className="flex shrink-0 pt-px">
        <Glyph name="warning-circle-fill" />
      </span>
      <div data-slot="alert-body" className="grid min-w-0 flex-1 gap-1">
        <div data-slot="alert-description" className="type-body-sm">
          {children}
        </div>
      </div>
    </div>
  );
}

function FormFooter({ blocks }) {
  return (
    <div data-slot="stack" className="flex min-w-0 flex-col gap-2 items-stretch justify-start">
      {blocks.map((block, i) => (
        <p
          key={i}
          data-slot="text"
          className="font-sans [overflow-wrap:anywhere] in-disabled:text-content-disabled text-content-secondary in-data-[surface-ink=on-image]:text-on-image-ink-secondary type-caption"
        >
          {block.children.map((part, j) =>
            part.kind === "link" ? (
              <a key={j} data-slot="link" href={part.href} className={LINK} target="_blank" rel="noopener noreferrer">
                {part.children.map((c) => c.text).join("")}
              </a>
            ) : (
              <Fragment key={j}>{part.text}</Fragment>
            ),
          )}
        </p>
      ))}
    </div>
  );
}
