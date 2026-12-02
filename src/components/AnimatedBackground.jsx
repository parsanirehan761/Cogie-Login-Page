import { motion } from "motion/react";

export default function AnimatedBackground() {
  return (
    <div className="wave-art" aria-hidden="true">
      <motion.div
        className="wave-glow wave-glow-one"
        animate={{ x: [0, 18, 0], y: [0, -12, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="wave-glow wave-glow-two"
        animate={{ x: [0, -16, 0], y: [0, 14, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg className="wave-lines" viewBox="0 0 760 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="wave-pink" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ff315e" />
            <stop offset=".48" stopColor="#fa1ba6" />
            <stop offset="1" stopColor="#813bff" />
          </linearGradient>
          <linearGradient id="wave-blue" x1="0" x2="1" y1="1" y2="0">
            <stop offset="0" stopColor="#ef164d" />
            <stop offset=".5" stopColor="#b326f2" />
            <stop offset="1" stopColor="#267eff" />
          </linearGradient>
          <linearGradient id="wave-hot" x1="0" x2="1">
            <stop offset="0" stopColor="#ff274f" />
            <stop offset=".55" stopColor="#ff2ea5" />
            <stop offset="1" stopColor="#7c42ff" />
          </linearGradient>
          <filter id="soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="13" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g fill="none" strokeLinecap="round">
          <path d="M-94 298C80 206 103 567 293 522c189-44 127-295 321-344C734 146 773 241 862 248" stroke="url(#wave-pink)" strokeWidth="24" opacity=".8" filter="url(#soft-glow)" />
          <path d="M-112 346C68 242 126 606 311 557 498 507 448 270 632 214c108-33 155 63 240 64" stroke="url(#wave-pink)" strokeWidth="8" opacity=".94" />
          <path d="M-125 373C49 269 142 634 326 587 518 538 466 302 649 244c104-33 145 48 231 65" stroke="#ff668e" strokeWidth="2" opacity=".8" />
          <path d="M-80 622C103 687 191 458 357 467c187 10 151 233 322 229 72-2 130-51 191-94" stroke="url(#wave-blue)" strokeWidth="20" opacity=".76" filter="url(#soft-glow)" />
          <path d="M-98 656C87 720 205 492 367 500c184 9 157 226 321 222 75-2 135-45 196-87" stroke="url(#wave-blue)" strokeWidth="7" opacity=".94" />
          <path d="M-106 684C76 748 221 524 378 531c180 8 164 216 320 214 77-1 135-38 193-78" stroke="#4d75ff" strokeWidth="2" opacity=".8" />
          <path d="M-93 745C97 794 166 601 319 590c186-13 181 171 344 161 76-5 138-55 211-113" stroke="url(#wave-hot)" strokeWidth="13" opacity=".72" />
          <path d="M-110 777C82 826 189 630 333 622c181-10 190 161 345 151 76-5 141-49 215-106" stroke="#f34baa" strokeWidth="2" opacity=".88" />
          <path d="M-98 174C52 111 166 264 304 286c145 23 207-90 335-77 79 8 132 51 215 36" stroke="#a42fff" strokeWidth="3" opacity=".45" />
        </g>
      </svg>
      <div className="wave-shade" />
    </div>
  );
}
