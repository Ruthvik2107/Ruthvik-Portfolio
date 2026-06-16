"use client";

import { personalInfo } from "@/lib/data";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-12">
      <div className="container-custom px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-lg font-semibold text-white mb-1">
              {personalInfo.name}
            </p>
            <p className="text-sm text-zinc-500">
              AI Engineer & Data Scientist in the making
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-110"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-xl glass text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-zinc-600">
            © {currentYear} {personalInfo.name}. Crafted with passion for AI &
            Data Science.
          </p>
        </div>
      </div>
    </footer>
  );
}
