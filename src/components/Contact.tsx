"use client";

import { Mail, Github, Linkedin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const links = [
  {
    icon: Mail,
    label: "Email",
    href: "mailto:kimseozero@naver.com",
    display: "kimseozero@naver.com",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/seoyeong200",
    display: "github.com/seoyeong200",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/your-linkedin",
    display: "linkedin.com/in/your-linkedin",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <ScrollReveal>
          <p className="text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-4">
            함께 일하고 싶으시다면
          </h2>
          <p className="text-slate-500 text-lg mb-12 max-w-xl mx-auto">
            새로운 기회와 협업에 항상 열려 있습니다.
            <br />
            편하게 연락 주세요.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label !== "Email" ? "_blank" : undefined}
                rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 px-6 py-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 text-slate-600 transition-all group"
              >
                <link.icon
                  size={18}
                  className="text-slate-400 group-hover:text-blue-600 transition-colors"
                />
                <span className="text-sm font-medium">{link.label}</span>
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
