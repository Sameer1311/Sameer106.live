"use client";
import { Button } from "@/components/ui/button";
import { Mail, User2 } from "lucide-react";
import { useState } from "react";
import DoneComponent from "../component/Done_email";

const ContactForm = () => {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Message, setMessage] = useState("");
  const [Done, setDone] = useState(false);
  const [Sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/Send_Message", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ Name, Email, Message, website: e.target.website.value }),
      });
      if (res.status === 429) {
        setErrorMsg("You've sent several messages already. Please try again in a few minutes.");
        return;
      }
      if (!res.ok) throw new Error("Send failed");
      setName("");
      setEmail("");
      setMessage("");
      setDone(true);
      setTimeout(() => setDone(false), 10000);
    } catch {
      setErrorMsg("Couldn't send your message. Please email negisameer72@gmail.com directly.");
    } finally {
      setSending(false);
    }
  };

  const inputClasses =
    "p-3 bg-transparent text-black dark:text-gray-500  text-black outline-none w-full rounded-md border border-gray-300 dark:border-neutral-700 focus:border-green-500 dark:focus:border-green-400 focus:ring-2 focus:ring-green-500/40 transition-all duration-200";

  return (
    <section id="contact" className="w-screen flex flex-col items-center justify-center">
      {/* Header */}
      <div className="w-screen flex items-center justify-center border-b border-gray-300 dark:border-neutral-800">
        <div className="w-full md:w-[768px] py-2 border-l border-r border-gray-300 dark:border-neutral-800">
          <span className="mx-4 font-bold text-3xl my-2">Contact me</span>
        </div>
      </div>

      {/* Form */}
      <div className="w-full md:w-[768px] flex items-center justify-center border-l border-r border-gray-300 dark:border-neutral-800">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-4 w-full md:w-[384px] my-4"
        >
          {/* Name */}
          <span className="flex items-center border rounded-md border-gray-300 dark:border-neutral-700 focus-within:border-green-500 dark:focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-500/40 transition-all duration-200">
            <input
              type="text"
              value={Name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="flex-1 p-3 bg-transparent text-black dark:text-gray-500  outline-none"
              required
            />
            <User2 width={40} className="text-gray-400" />
          </span>

          {/* Email */}
          <span className="flex items-center border rounded-md border-gray-300 dark:border-neutral-700 focus-within:border-green-500 dark:focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-500/40 transition-all duration-200">
            <input
              type="email"
              suppressHydrationWarning
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              className="flex-1 p-3 bg-transparent text-black dark:text-gray-500  outline-none"
            />
            <Mail width={40} className="text-gray-400" />
          </span>

          {/* Honeypot: hidden from people and screen readers; bots fill it in */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

          {/* Message */}
          <textarea
            value={Message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your Message"
            aria-label="Your message"
            maxLength={5000}
            rows={4}
            className={inputClasses}
            required
          />

          {errorMsg && <p role="alert" className="text-sm text-red-500">{errorMsg}</p>}

          {/* Button */}
          <Button
            type="submit"
            disabled={Sending}
            className="font-bold w-full border border-gray-300 dark:border-neutral-700 hover:bg-green-600 hover:text-white transition-colors duration-200"
          >
            {Sending ? "Sending..." : "Send message"}
          </Button>
        </form>
        {Done && <DoneComponent />}
      </div>

      {/* Footer bar */}
      <div className="design_2 border-t border-b border-gray-300 dark:border-neutral-800 flex items-center justify-center w-screen">
        <div className="w-full md:w-[768px] border-l border-r border-gray-300 dark:border-neutral-800 py-5"></div>
      </div>
    </section>
  );
};

export default ContactForm;
