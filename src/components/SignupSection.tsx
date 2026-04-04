"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { Check, CheckCircle, Lock, Loader2 } from "lucide-react";
import { Section } from "./Section";
import { Card } from "./Card";
import { Button } from "./Button";
import { cn } from "@/lib/utils";
import { signupSchema, type SignupFormData } from "@/lib/schemas";
import { FORM_CONFIG, SIGNUP_CONTENT } from "@/lib/constants";

export function SignupSection() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues: { email: "", platform: "", interest: "" },
  });

  const selectedPlatform = watch("platform");

  async function onSubmit(data: SignupFormData) {
    setSubmitError("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: "New TermPulse Tester Signup",
          from_name: "TermPulse Landing Page",
          email: data.email,
          platform: data.platform || "Not specified",
          interest: data.interest || "",
        }),
      });
      const result = await response.json();
      if (!result.success) {
        setSubmitError(FORM_CONFIG.messages.submissionError);
        return;
      }
      setIsSuccess(true);
    } catch {
      setSubmitError(FORM_CONFIG.messages.submissionError);
    }
  }

  return (
    <Section id="signup" background="secondary">
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {/* Left column: motivational text */}
        <div className="flex flex-col justify-center">
          <h2 className="text-[28px] md:text-4xl font-bold text-brown tracking-tight">
            {SIGNUP_CONTENT.heading}
          </h2>
          <p className="text-base text-brown-muted mt-2">
            {SIGNUP_CONTENT.subheading}
          </p>
          <ul className="mt-6 space-y-3">
            {SIGNUP_CONTENT.benefits.map((text) => (
              <li key={text} className="flex items-start gap-3">
                <Check className="h-5 w-5 text-terracotta shrink-0 mt-0.5" />
                <span className="text-base text-brown">{text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-brown-muted flex items-start gap-2">
            <Lock className="h-4 w-4 shrink-0 mt-0.5" />
            {SIGNUP_CONTENT.privacyNote}
          </p>
        </div>

        {/* Right column: form card */}
        <Card className="hover:shadow-md">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="flex flex-col items-center py-6"
              >
                <CheckCircle className="h-12 w-12 text-[#2D7D46]" />
                <h3 className="text-2xl md:text-[28px] font-bold text-brown text-center mt-4">
                  {FORM_CONFIG.messages.successHeading}
                </h3>
                <p className="text-base text-brown-muted text-center mt-2">
                  {FORM_CONFIG.messages.success}
                </p>
                <div className="mt-6 flex justify-center">
                  <Button
                    variant="secondary"
                    size="md"
                    href="https://term-pulse.web.app"
                  >
                    Try TermPulse on the web
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-4"
                >
                  {/* Honeypot field */}
                  <div className="absolute opacity-0 h-0 w-0 overflow-hidden">
                    <input
                      type="checkbox"
                      name="botcheck"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-bold text-brown tracking-wide mb-2"
                    >
                      {FORM_CONFIG.fields.email.label}
                      <span aria-hidden="true" className="text-terracotta ml-1">
                        *
                      </span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder={FORM_CONFIG.fields.email.placeholder}
                      {...register("email")}
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      className={cn(
                        "w-full h-12 px-4 bg-white border rounded-md text-brown placeholder:text-brown-muted focus:outline-none focus:border-terracotta focus:border-2 transition-colors",
                        errors.email
                          ? "border-2 border-[#C53030]"
                          : "border border-[#E8D5C8]"
                      )}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="text-sm text-[#C53030] mt-1"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Platform pills */}
                  <div>
                    <label className="block text-sm font-bold text-brown tracking-wide mb-2">
                      {FORM_CONFIG.fields.platform.label}
                    </label>
                    <div
                      role="group"
                      aria-label="Preferred platform"
                      className="flex flex-row gap-3"
                    >
                      {FORM_CONFIG.platformOptions.map((option) => (
                        <button
                          type="button"
                          key={option.value}
                          aria-pressed={selectedPlatform === option.value}
                          onClick={() =>
                            setValue(
                              "platform",
                              selectedPlatform === option.value
                                ? ""
                                : option.value
                            )
                          }
                          className={cn(
                            "min-h-[44px] px-5 rounded-full text-sm font-bold border-2 transition-colors duration-200",
                            selectedPlatform === option.value
                              ? "bg-terracotta-dark text-white border-terracotta-dark"
                              : "border-terracotta-dark text-terracotta-dark bg-transparent hover:bg-cream",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-dark focus-visible:ring-offset-2"
                          )}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interest textarea */}
                  <div>
                    <label
                      htmlFor="interest"
                      className="block text-sm font-bold text-brown tracking-wide mb-2"
                    >
                      {FORM_CONFIG.fields.interest.label}
                    </label>
                    <textarea
                      id="interest"
                      placeholder={FORM_CONFIG.fields.interest.placeholder}
                      {...register("interest")}
                      rows={3}
                      className="w-full min-h-[96px] px-4 py-3 bg-white border border-[#E8D5C8] rounded-md text-brown placeholder:text-brown-muted focus:outline-none focus:border-terracotta focus:border-2 transition-colors resize-y"
                    />
                  </div>

                  {/* Submit button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    leftIcon={
                      isSubmitting ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : undefined
                    }
                    className={cn(
                      "w-full",
                      isSubmitting && "opacity-60 cursor-not-allowed"
                    )}
                  >
                    {isSubmitting
                      ? FORM_CONFIG.messages.submitting
                      : FORM_CONFIG.messages.submitButton}
                  </Button>

                  {/* Submission error */}
                  {submitError && (
                    <p
                      role="alert"
                      className="text-sm text-[#C53030] mt-2 text-center"
                    >
                      {submitError}
                    </p>
                  )}
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </div>
    </Section>
  );
}
