"use client";

import { useState, type FormEvent } from "react";
import { AlertTriangle, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface FormState {
  name: string;
  phone: string;
  doctor: string;
  consultationType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  doctor?: string;
  consultationType?: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  phone: "",
  doctor: "",
  consultationType: "",
  message: "",
};

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Enter the patient or parent name (at least 2 characters).";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  if (!values.doctor) {
    errors.doctor = "Choose a doctor.";
  }
  if (!values.consultationType) {
    errors.consultationType = "Choose a consultation type.";
  }
  return errors;
}

/**
 * Sharp architectural booking section matching Skin Laundry's 4px button/input grammar
 * on soft pale-sky #EAF5F8 background. Never fakes a success state without a real backend.
 */
export function AppointmentFormSection() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const handleChange = (field: keyof FormState, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field] || attemptedSubmit) {
      setErrors(validateForm(next));
    }
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateForm(values));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateForm(values);
    setErrors(validation);
    setTouched({ name: true, phone: true, doctor: true, consultationType: true });
    setAttemptedSubmit(true);

    // Focus first invalid field for accessibility
    const firstKey = Object.keys(validation)[0];
    if (firstKey) {
      const idMap: Record<string, string> = {
        name: "appt-name",
        phone: "appt-phone",
        doctor: "appt-doctor",
        consultationType: "appt-type",
      };
      document.getElementById(idMap[firstKey])?.focus();
    }

    // TODO: Wire to real booking API / email endpoint before displaying confirmation.
    // Intentionally never showing a fake success message.
  };

  const hasValidAttempt = attemptedSubmit && Object.keys(errors).length === 0;
  const fieldError = (key: keyof FormErrors) =>
    touched[key] || attemptedSubmit ? errors[key] : undefined;

  const whatsappText = encodeURIComponent(
    `Hello Child and Wellness Care, I would like to request an appointment.\nName: ${values.name || "(not entered)"}\nPhone: ${values.phone || "(not entered)"}\nDoctor: ${values.doctor || "(not selected)"}\nType: ${values.consultationType || "(not selected)"}${values.message ? `\nMessage: ${values.message}` : ""}`
  );

  return (
    <section
      id="book-appointment"
      aria-labelledby="appointment-heading"
      className="w-full bg-sky py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left: Calm Editorial Intro + Direct Contact */}
        <div className="lg:col-span-5">
          <h2
            id="appointment-heading"
            className="font-display text-[36px] leading-[1.03] font-light text-navy lg:text-[42px]"
          >
            Book an Appointment
          </h2>
          <p className="mt-4 max-w-[42ch] text-[16px] leading-[24px] text-navy-muted">
            Share your details below to request a consultation with Dr.&nbsp;Sovana Hoque
            or Dr.&nbsp;Murshed Alam at our Newtown clinic or partner chambers.
          </p>

          <div className="mt-8 space-y-3 border-t border-navy/15 pt-7">
            <a
              href={CLINIC_CONFIG.phones.primary.tel}
              className="flex h-[50px] items-center gap-3 rounded-[4px] border border-navy/25 bg-white px-5 text-[14px] font-normal text-navy transition-colors hover:border-navy"
            >
              <Phone className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{CLINIC_CONFIG.phones.primary.display}</span>
            </a>
            <a
              href={CLINIC_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[50px] items-center gap-3 rounded-[4px] border border-navy/25 bg-white px-5 text-[14px] font-normal text-navy transition-colors hover:border-navy"
            >
              <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" colored={true} />
              <span>Message on WhatsApp</span>
            </a>
          </div>

          <p className="mt-5 text-[12px] leading-[18px] text-navy-muted">
            TODO: Confirm official primary phone (website lists{" "}
            {CLINIC_CONFIG.phones.primary.raw} &amp; {CLINIC_CONFIG.phones.secondary.raw};
            Google lists {CLINIC_CONFIG.phones.googleListed.raw}) and which number uses
            WhatsApp.
          </p>
        </div>

        {/* Right: Sharp 4px-radius Form */}
        <div className="bg-white p-7 sm:p-10 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="appt-name" className="block text-[13px] font-medium text-navy">
                  Name *
                </label>
                <input
                  id="appt-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  placeholder="Parent or patient name…"
                  value={values.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  aria-invalid={!!fieldError("name")}
                  aria-describedby={fieldError("name") ? "appt-name-error" : undefined}
                  className={`sl-input mt-1.5 h-[48px] w-full rounded-[4px] border border-navy/25 bg-white px-4 text-[15px] text-navy transition-colors focus:border-navy ${
                    fieldError("name") ? "field-invalid" : ""
                  }`}
                />
                {fieldError("name") && (
                  <p id="appt-name-error" role="alert" className="mt-1.5 text-[12px] text-[#B32E20]">
                    {fieldError("name")}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="appt-phone" className="block text-[13px] font-medium text-navy">
                  Phone *
                </label>
                <input
                  id="appt-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  placeholder="10-digit mobile number…"
                  value={values.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  onBlur={() => handleBlur("phone")}
                  aria-invalid={!!fieldError("phone")}
                  aria-describedby={fieldError("phone") ? "appt-phone-error" : undefined}
                  className={`sl-input mt-1.5 h-[48px] w-full rounded-[4px] border border-navy/25 bg-white px-4 text-[15px] text-navy transition-colors focus:border-navy ${
                    fieldError("phone") ? "field-invalid" : ""
                  }`}
                />
                {fieldError("phone") && (
                  <p id="appt-phone-error" role="alert" className="mt-1.5 text-[12px] text-[#B32E20]">
                    {fieldError("phone")}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="appt-doctor" className="block text-[13px] font-medium text-navy">
                  Doctor *
                </label>
                <select
                  id="appt-doctor"
                  name="doctor"
                  required
                  value={values.doctor}
                  onChange={(e) => handleChange("doctor", e.target.value)}
                  onBlur={() => handleBlur("doctor")}
                  aria-invalid={!!fieldError("doctor")}
                  aria-describedby={fieldError("doctor") ? "appt-doctor-error" : undefined}
                  className={`sl-input mt-1.5 h-[48px] w-full rounded-[4px] border border-navy/25 bg-white px-4 text-[15px] text-navy transition-colors focus:border-navy ${
                    fieldError("doctor") ? "field-invalid" : ""
                  }`}
                >
                  <option value="">Select doctor…</option>
                  <option value="Dr. Sovana Hoque (Pediatrician)">
                    Dr. Sovana Hoque — Pediatrics
                  </option>
                  <option value="Dr. Murshed Alam (Medicine Specialist)">
                    Dr. Murshed Alam — Adult Medicine
                  </option>
                </select>
                {fieldError("doctor") && (
                  <p id="appt-doctor-error" role="alert" className="mt-1.5 text-[12px] text-[#B32E20]">
                    {fieldError("doctor")}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="appt-type" className="block text-[13px] font-medium text-navy">
                  Consultation type *
                </label>
                <select
                  id="appt-type"
                  name="consultationType"
                  required
                  value={values.consultationType}
                  onChange={(e) => handleChange("consultationType", e.target.value)}
                  onBlur={() => handleBlur("consultationType")}
                  aria-invalid={!!fieldError("consultationType")}
                  aria-describedby={fieldError("consultationType") ? "appt-type-error" : undefined}
                  className={`sl-input mt-1.5 h-[48px] w-full rounded-[4px] border border-navy/25 bg-white px-4 text-[15px] text-navy transition-colors focus:border-navy ${
                    fieldError("consultationType") ? "field-invalid" : ""
                  }`}
                >
                  <option value="">Select type…</option>
                  <option value="Clinic OPD visit">Clinic OPD visit</option>
                  <option value="Vaccination">Vaccination</option>
                  <option value="Newborn consultation">Newborn consultation</option>
                  <option value="Online consultation">Online consultation</option>
                </select>
                {fieldError("consultationType") && (
                  <p id="appt-type-error" role="alert" className="mt-1.5 text-[12px] text-[#B32E20]">
                    {fieldError("consultationType")}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="appt-message" className="block text-[13px] font-medium text-navy">
                Message <span className="font-normal text-navy-muted">(optional)</span>
              </label>
              <textarea
                id="appt-message"
                name="message"
                rows={4}
                placeholder="Child's age, preferred chamber, or reason for visit…"
                value={values.message}
                onChange={(e) => handleChange("message", e.target.value)}
                className="sl-input mt-1.5 w-full rounded-[4px] border border-navy/25 bg-white px-4 py-3 text-[15px] text-navy transition-colors focus:border-navy"
              />
            </div>

            <button type="submit" className="sl-btn-navy w-full sm:w-auto">
              Request Appointment
            </button>

            {/* Honest non-fake submission notice */}
            {hasValidAttempt && (
              <div
                role="status"
                aria-live="polite"
                className="border border-navy/20 bg-blush p-5 text-[14px] leading-[22px] text-navy"
              >
                <p className="flex items-start gap-2.5 font-medium">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <span>
                    Your details are valid, but online form submission is not connected yet
                    — this request was not sent.
                  </span>
                </p>
                <p className="mt-2 text-navy-muted">
                  TODO: Connect a real server endpoint or email handler before launch. Use
                  WhatsApp or call below to send these exact details right now:
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/${CLINIC_CONFIG.whatsapp.number}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[42px] items-center justify-center rounded-[4px] bg-navy px-5 text-[13px] font-normal text-white hover:bg-navy-hover"
                  >
                    Send via WhatsApp
                  </a>
                  <a
                    href={CLINIC_CONFIG.phones.primary.tel}
                    className="inline-flex h-[42px] items-center justify-center rounded-[4px] border border-navy px-5 text-[13px] font-normal text-navy hover:bg-sky"
                  >
                    Call {CLINIC_CONFIG.phones.primary.raw}
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
