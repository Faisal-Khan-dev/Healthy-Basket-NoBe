// components/contact/contact-form-panel.tsx
"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Mail, Phone } from "lucide-react";

export function ContactFormPanel() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "General Wellness Inquiry",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "error" | "success">(
    "idle",
  );
  const [statusMessage, setStatusMessage] = useState("");

const handleSubmitInquiry = async (
  e: FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setStatus("sending");

  try {
    const GOOGLE_SCRIPT_URL =
      "https://script.google.com/macros/s/AKfycbyW0I1v-3VmTbeGEp2dLidHvMBKv1Tnn02In7eZCX249oLk8h-TiwmBQuKgTkTZb_Zh/exec";

    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(formData),
    });

    setStatus("success");

    setFormData({
      fullName: "",
      email: "",
      subject: "General Wellness Inquiry",
      message: "",
    });

  } catch (error) {
    console.error(error);
    setStatus("error");
  }
};


  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Side: Handcrafted Presence Stack */}
        <div className="lg:col-span-5 space-y-10 text-left pt-2">
          <div className="space-y-6">
            <h2 className="text-xl font-serif tracking-wide text-zinc-900">
              Our Presence
            </h2>

            <div className="space-y-6">
              {/* Presence Row item 1: Location */}
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-zinc-200/50 rounded-full border border-zinc-300/20 text-zinc-600 shrink-0">
                  <MapPin className="w-4 h-4 stroke-[1.5]" />
                </div>
                <div className="space-y-0.5 text-xs sm:text-sm">
                  <h3 className="font-bold tracking-wider uppercase text-[10px] text-zinc-400">
                    Store Location
                  </h3>
                  <p className="text-zinc-700 font-light leading-relaxed">
                    Qayyumabad, Korangi Road,
                    <br />
                    Karachi, Pakistan
                  </p>
                </div>
              </div>

              {/* Presence Row item 2: Official Support Email */}
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-zinc-200/50 rounded-full border border-zinc-300/20 text-zinc-600 shrink-0">
                  <Mail className="w-4 h-4 stroke-[1.5]" />
                </div>
                <div className="space-y-0.5 text-xs sm:text-sm">
                  <h3 className="font-bold tracking-wider uppercase text-[10px] text-zinc-400">
                    Official Support Email
                  </h3>
                  <a
                    href="faisalkhan24687531@gmail.com"
                      className="text-zinc-800 font-medium hover:text-[#d4a373] transition-colors"
                    >
                      faisalkhan24687531@gmail.com
                  </a>
                </div>
              </div>

              {/* Presence Row item 3: WhatsApp / Phone */}
              <div className="flex gap-4 items-start">
                <div className="p-2.5 bg-zinc-200/50 rounded-full border border-zinc-300/20 text-zinc-600 shrink-0">
                  <Phone className="w-4 h-4 stroke-[1.5]" />
                </div>
                <div className="space-y-0.5 text-xs sm:text-sm">
                  <h3 className="font-bold tracking-wider uppercase text-[10px] text-zinc-400">
                    WhatsApp & Helpline
                  </h3>
                  <a
                    href="https://wa.me/923402334204"
                    target="_blank"
                    rel="noreferrer"
                    className="text-zinc-800 font-medium hover:text-[#25D366] transition-colors block"
                  >
                    +92 340 2334204
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Presence Tracking Bar (Footer sequence: Facebook, Instagram, TikTok, WhatsApp) */}
          <div className="space-y-2 pt-4 border-t border-zinc-200/60">
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">
              Follow The Journey
            </h4>
            <div className="flex gap-5 text-xs font-semibold text-zinc-800 tracking-wide flex-wrap">
              <a
                href="https://www.facebook.com/share/1Er32zkxUz/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#1877F2] transition-colors cursor-pointer"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/healthy_basket13?stkn=ajZ3NjZydGl5a3po"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E1306C] transition-colors cursor-pointer"
              >
                Instagram
              </a>
              <a
                href="https://www.tiktok.com/@khan135652?_r=1&_t=ZS-99wpJbitgqP"
                target="_blank"
                rel="noreferrer"
                className="hover:text-black transition-colors cursor-pointer"
              >
                TikTok
              </a>
              <a
                href="https://wa.me/923402334204"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#25D366] transition-colors cursor-pointer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Inquiry Box */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200/50 p-6 sm:p-10 shadow-sm">
          <h2 className="text-xl font-serif tracking-wide text-zinc-900 mb-6 text-left">
            Send an Inquiry
          </h2>

          <form onSubmit={handleSubmitInquiry} className="space-y-5 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  disabled={status === "sending"}
                  placeholder="e.g. Julian Thorne"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full bg-[#fbf8f5] border border-zinc-200/60 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none focus:border-zinc-400 focus:bg-white transition-all disabled:opacity-50"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  disabled={status === "sending"}
                  placeholder="julian@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-[#fbf8f5] border border-zinc-200/60 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none focus:border-zinc-400 focus:bg-white transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase">
                Subject
              </label>
              <select
                value={formData.subject}
                disabled={status === "sending"}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full bg-[#fbf8f5] border border-zinc-200/60 rounded-lg px-4 py-3 text-sm text-zinc-700 focus:outline-none focus:border-zinc-400 focus:bg-white transition-all appearance-none cursor-pointer disabled:opacity-50"
              >
                <option>General Wellness Inquiry</option>
                <option>Order Sourcing & Tracking</option>
                <option>Wholesale & Distribution Partnerships</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase">
                Your Message
              </label>
              <textarea
                required
                disabled={status === "sending"}
                rows={4}
                placeholder="How can we assist you today?"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full bg-[#fbf8f5] border border-zinc-200/60 rounded-lg px-4 py-3 text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none focus:border-zinc-400 focus:bg-white transition-all resize-none disabled:opacity-50"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                data-hover-bg="#d4a373"
                data-hover-text="#312117"
                className="px-8 py-3.5 bg-[#312117] text-white text-xs font-semibold tracking-widest uppercase rounded-md shadow-md transition-all duration-200 active:scale-99 disabled:opacity-60 cursor-pointer"
              >
                <span>
                  {status === "sending" ? "Sending..." : "Send Inquiry"}
                </span>
              </button>
            </div>

            {statusMessage && (
              <p
                role={status === "error" ? "alert" : "status"}
                className={`text-xs mt-2 font-medium tracking-wide ${
                  status === "error" ? "text-rose-600" : "text-emerald-700"
                }`}
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
