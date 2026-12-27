"use client";

import { useState } from "react";

export default function ContactMascot() {
  const [happy, setHappy] = useState(false);

  return (
    <span
      className={`contact-mascot ${happy ? "is-happy" : ""}`}
      aria-hidden="true"
      onMouseEnter={() => setHappy(true)}
      onMouseLeave={() => setHappy(false)}
      onClick={() => setHappy((prev) => !prev)}
    >
      <svg
        viewBox="0 0 220 225"
        className="contact-mascot-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="cmBody" cx="36%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#EFF2F7" />
            <stop offset="82%" stopColor="#CFD6E2" />
            <stop offset="100%" stopColor="#A6B0C0" />
          </radialGradient>
          <linearGradient id="cmVisor" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262C38" />
            <stop offset="45%" stopColor="#0E1117" />
            <stop offset="100%" stopColor="#05070A" />
          </linearGradient>
          <radialGradient id="cmAccent" cx="32%" cy="28%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
            <stop offset="42%" stopColor="#D8FF36" />
            <stop offset="100%" stopColor="#B8E01B" />
          </radialGradient>
          <radialGradient id="cmLimb" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#D6DCE6" />
            <stop offset="100%" stopColor="#9EA8B8" />
          </radialGradient>
        </defs>

        {/* Contact shadow sitting directly on top of the letter */}
        <ellipse cx="110" cy="204" rx="58" ry="9" fill="rgba(0,0,0,0.45)" />

        <g className="cm-breathe">
          {/* Resting left arm */}
          <ellipse
            cx="50"
            cy="158"
            rx="16"
            ry="21"
            fill="url(#cmLimb)"
            stroke="rgba(255,255,255,0.82)"
            strokeWidth="1.6"
            transform="rotate(24, 50, 158)"
          />

          {/* Waving right arm */}
          <g className="cm-wave-arm">
            <ellipse
              cx="176"
              cy="126"
              rx="16"
              ry="26"
              fill="url(#cmLimb)"
              stroke="rgba(255,255,255,0.82)"
              strokeWidth="1.6"
              transform="rotate(34, 176, 126)"
            />
          </g>

          {/* Chubby rounded vinyl torso */}
          <rect
            x="54"
            y="126"
            width="112"
            height="72"
            rx="36"
            fill="url(#cmBody)"
            stroke="rgba(255,255,255,0.82)"
            strokeWidth="2"
          />
          <rect x="92" y="154" width="36" height="12" rx="6" fill="#141820" />
          <circle cx="102" cy="160" r="3.5" fill="#D8FF36" />
          <circle cx="118" cy="160" r="3.5" fill="#3B82F6" />

          {/* Sitting feet dangling slightly over the letter ledge */}
          <ellipse
            className="cm-foot-left"
            cx="82"
            cy="202"
            rx="18"
            ry="13"
            fill="url(#cmLimb)"
            stroke="rgba(255,255,255,0.82)"
            strokeWidth="1.6"
          />
          <ellipse
            className="cm-foot-right"
            cx="138"
            cy="202"
            rx="18"
            ry="13"
            fill="url(#cmLimb)"
            stroke="rgba(255,255,255,0.82)"
            strokeWidth="1.6"
          />

          {/* Articulated Head + Spring Antenna */}
          <g className="cm-head">
            <g className="cm-antenna">
              <path
                d="M 110 48 Q 106 32 110 18"
                fill="none"
                stroke="#2A313D"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle
                cx="110"
                cy="15"
                r="12"
                fill="url(#cmAccent)"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="1.5"
              />
              <ellipse
                cx="106"
                cy="11"
                rx="4"
                ry="2.2"
                fill="rgba(255,255,255,0.78)"
                transform="rotate(-25, 106, 11)"
              />
            </g>

            {/* Ear pods */}
            <rect
              x="34"
              y="84"
              width="18"
              height="36"
              rx="9"
              fill="#1C222D"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />
            <rect
              x="168"
              y="84"
              width="18"
              height="36"
              rx="9"
              fill="#1C222D"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />

            {/* Plump vinyl head */}
            <rect
              x="44"
              y="44"
              width="132"
              height="102"
              rx="48"
              fill="url(#cmBody)"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="2.5"
            />
            <path
              d="M 72 56 Q 110 46 148 56"
              fill="none"
              stroke="rgba(255,255,255,0.92)"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Dark glossy visor */}
            <rect
              x="58"
              y="64"
              width="104"
              height="64"
              rx="30"
              fill="url(#cmVisor)"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2"
            />
            <path
              d="M 74 72 L 104 72 L 84 118 L 68 118 Z"
              fill="rgba(255,255,255,0.08)"
            />

            {/* Glowing LED Eyes (happy arcs on hover/tap, blinking LEDs idle) */}
            {happy ? (
              <>
                <path
                  d="M 79 100 Q 90 84 101 100"
                  fill="none"
                  stroke="#D8FF36"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d="M 119 100 Q 130 84 141 100"
                  fill="none"
                  stroke="#D8FF36"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <g className="cm-eyes">
                <rect x="81" y="82" width="16" height="26" rx="8" fill="#D8FF36" />
                <rect x="123" y="82" width="16" height="26" rx="8" fill="#D8FF36" />
                <circle cx="86" cy="88" r="3" fill="#FFFFFF" />
                <circle cx="128" cy="88" r="3" fill="#FFFFFF" />
              </g>
            )}
            <ellipse cx="72" cy="108" rx="6" ry="3.5" fill="rgba(216,255,54,0.22)" />
            <ellipse cx="148" cy="108" rx="6" ry="3.5" fill="rgba(216,255,54,0.22)" />
          </g>
        </g>
      </svg>
    </span>
  );
}
