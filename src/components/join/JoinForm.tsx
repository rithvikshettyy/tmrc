"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface FormState {
  name: string;
  email: string;
  phone: string;
  pace: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  pace?: string;
}

const paceOptions = [
  { label: "Sub 5:00/km — I'm fast", value: "sub5" },
  { label: "5:00–6:00/km — Steady", value: "5to6" },
  { label: "6:00–7:00/km — Comfortable", value: "6to7" },
  { label: "7:00+/km — Easy pace", value: "7plus" },
  { label: "I'm brand new to running", value: "beginner" },
];

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string) {
  return /^[+]?[\d\s()-]{7,15}$/.test(phone);
}

export function JoinForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    pace: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  function validateField(field: keyof FormErrors) {
    const newErrors: FormErrors = {};
    switch (field) {
      case "name":
        if (!form.name.trim()) newErrors.name = "Name is required";
        break;
      case "email":
        if (!form.email.trim()) newErrors.email = "Email is required";
        else if (!validateEmail(form.email)) newErrors.email = "Invalid email";
        break;
      case "phone":
        if (form.phone && !validatePhone(form.phone))
          newErrors.phone = "Invalid phone number";
        break;
      case "pace":
        if (!form.pace) newErrors.pace = "Select your pace";
        break;
    }
    setErrors((prev) => ({ ...prev, ...newErrors }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!validateEmail(form.email)) newErrors.email = "Invalid email";
    if (form.phone && !validatePhone(form.phone))
      newErrors.phone = "Invalid phone number";
    if (!form.pace) newErrors.pace = "Select your pace";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="text-center py-16"
        >
          <div className="inline-flex h-16 w-16 items-center justify-center bg-brand-yellow mb-6">
            <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-heading text-display-md text-brand-navy-dark">
            You&apos;re in.
          </h3>
          <p className="font-body text-lg text-gray-600 mt-4">
            Welcome to the crew. We&apos;ll be in touch with your first run details.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          className="space-y-8"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <FormField
            label="Full Name"
            name="name"
            required
            value={form.name}
            onChange={(v) => updateField("name", v)}
            onBlur={() => validateField("name")}
            error={errors.name}
            placeholder="Your name"
          />
          <FormField
            label="Email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(v) => updateField("email", v)}
            onBlur={() => validateField("email")}
            error={errors.email}
            placeholder="you@email.com"
          />
          <FormField
            label="Phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(v) => updateField("phone", v)}
            onBlur={() => validateField("phone")}
            error={errors.phone}
            placeholder="+91 98765 43210"
          />
          <FormField
            label="What's your pace?"
            name="pace"
            type="select"
            required
            value={form.pace}
            onChange={(v) => updateField("pace", v)}
            onBlur={() => validateField("pace")}
            error={errors.pace}
            options={paceOptions}
            placeholder="Select your pace"
          />
          <FormField
            label="Anything else?"
            name="message"
            type="textarea"
            value={form.message}
            onChange={(v) => updateField("message", v)}
            placeholder="Goals, injuries, questions — tell us anything"
          />
          <Button type="submit" variant="primary" magnetic={false}>
            Join the Crew
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
