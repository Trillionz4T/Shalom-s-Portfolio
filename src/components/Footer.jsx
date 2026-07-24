import { Link } from "react-router-dom";
import { Icon } from "@iconify/react/dist/iconify.js";
import { navLinks, socials, contactInfo, getWhatsAppLink } from "../constants";

const CUSTOS_STATOR_WHATSAPP = "https://wa.me/254115316266";

const Footer = () => (
  <footer className="flex flex-col text-white bg-black">
    <div className="flex flex-col gap-12 px-10 py-16 md:flex-row md:items-start md:justify-between">
      <div className="flex flex-col gap-4 md:max-w-xs">
        <Link
          to="/"
          className="text-xl font-light tracking-[0.3em] uppercase text-white"
        >
          Shalom Kiriinya
        </Link>
        <p className="text-sm font-light leading-relaxed text-white/50">
          Architecture practice based in Nairobi, Kenya — designing spaces
          that are considered, enduring, and quietly bold.
        </p>
      </div>

      <nav className="flex flex-col gap-2 text-sm tracking-widest uppercase text-white/70">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="transition-colors duration-300 hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-3 text-sm text-white/70">
        <a
          href={`mailto:${contactInfo.email}`}
          className="transition-colors duration-300 hover:text-white"
        >
          {contactInfo.email}
        </a>
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noreferrer"
          className="transition-colors duration-300 hover:text-white"
        >
          {contactInfo.phoneDisplay}
        </a>
        <div className="flex gap-4 mt-1">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              className="transition-colors duration-300 text-white/70 hover:text-white"
            >
              <Icon icon={social.icon} className="size-5" />
            </a>
          ))}
        </div>
      </div>

      <p className="text-xs text-white/30 md:self-end">
        © {new Date().getFullYear()} Shalom Kiriinya. All rights reserved.
      </p>
    </div>

    {/* Custos Stator credit bar — visually separated from the architect's footer above */}
    <div className="flex justify-center border-t border-white/10">
      <a
        href={CUSTOS_STATOR_WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact Custos Stator on WhatsApp"
        className="flex items-center gap-2 px-10 py-5 text-xs tracking-wide text-white/40 transition-colors duration-300 hover:text-white/70"
      >
        <Icon icon="mdi:whatsapp" className="size-4" />
        <span>
          A <span className="font-medium text-[#D4AF37]">Custos Stator</span> creation
        </span>
      </a>
    </div>
  </footer>
);

export default Footer;