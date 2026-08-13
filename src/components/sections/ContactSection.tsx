"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { MoveRight } from "lucide-react";

import Button from "../ui/Button";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

interface FormData {
  name: string;
  email: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  email: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setError(
        "The contact form is temporarily unavailable. Please use the direct contact options instead.",
      );
      setLoading(false);
      return;
    }

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        },
        {
          publicKey: PUBLIC_KEY,
        },
      );

      setForm(initialForm);

      setSuccess(
        "Your message has been sent successfully. I'll get back to you soon.",
      );
    } catch (error) {
      console.error("EmailJS error:", error);

      setError(
        "We couldn't send your message. Please try again or contact me directly.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      aria-labelledby="contact-section-heading"
      className="
        grid
        gap-12
        border-t
        border-border
        py-8 
        md:py-16
        lg:grid-cols-2
      "
    >
      {/* Introduction */}
      <div className="flex flex-col gap-8">
        <div>
          <h2
            id="contact-section-heading"
            className="
              text-3xl
              font-bold
              text-secondary
              md:text-4xl
              lg:text-5xl
            "
          >
            Let&apos;s build your
            <br />
            next project together.
          </h2>

          <p className="mt-6 max-w-150 text-lg leading-8 text-text md:text-xl">
            I&apos;m currently accepting new clients. Whether you have a project in
            mind or just want to chat, I&apos;d love to hear from you.
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        noValidate={false}
        className="flex flex-col gap-6"
      >
        {/* Status messages */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="min-h-6"
        >
          {error && (
            <p
              role="alert"
              className="text-sm font-medium text-red-500"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="text-sm font-medium text-green-500"
            >
              {success}
            </p>
          )}
        </div>

        {/* Fields */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Name */}
          <div className="group flex flex-col gap-2">
            <label
              htmlFor="contact-name"
              className="
                text-lg
                text-text
                transition-colors
                group-focus-within:text-secondary
              "
            >
              Your Name
            </label>

            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
              minLength={2}
              maxLength={100}
              disabled={loading}
              className="
                border-b
                border-border
                bg-transparent
                px-0
                py-3
                text-text
                outline-none
                transition-colors
                placeholder:text-(--muted)
                focus:border-secondary
                focus-visible:ring-2
                focus-visible:ring-secondary
                focus-visible:ring-offset-2
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            />
          </div>

          {/* Email */}
          <div className="group flex flex-col gap-2">
            <label
              htmlFor="contact-email"
              className="
                text-lg
                text-text
                transition-colors
                group-focus-within:text-secondary
              "
            >
              Email Address
            </label>

            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
              maxLength={254}
              disabled={loading}
              className="
                border-b
                border-border
                bg-transparent
                px-0
                py-3
                text-text
                outline-none
                transition-colors
                placeholder:text-(--muted)
                focus:border-secondary
                focus-visible:ring-2
                focus-visible:ring-secondary
                focus-visible:ring-offset-2
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            />
          </div>

          {/* Message */}
          <div className="group flex flex-col gap-2 md:col-span-2">
            <label
              htmlFor="contact-message"
              className="
                text-lg
                text-text
                transition-colors
                group-focus-within:text-secondary
              "
            >
              Your Message
            </label>

            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={handleChange}
              required
              minLength={10}
              maxLength={5000}
              rows={5}
              disabled={loading}
              className="
                resize-none
                border-b
                border-border
                bg-transparent
                px-0
                py-3
                text-text
                outline-none
                transition-colors
                placeholder:text-(--muted)
                focus:border-secondary
                focus-visible:ring-2
                focus-visible:ring-secondary
                focus-visible:ring-offset-2
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            />
          </div>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="outline"
          size="lg"
          loading={loading}
          disabled={loading}
          className="
            self-start
            gap-4
            border-secondary
            text-secondary
            hover:bg-secondary
            hover:text-background
          "
          aria-label={loading ? "Sending message" : "Send message"}
        >
          {loading ? "Sending..." : "Send Message"}

          {!loading && (
            <MoveRight
              size={24}
              aria-hidden="true"
            />
          )}
        </Button>
      </form>
    </section>
  );
}