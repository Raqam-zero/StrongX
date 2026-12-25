"use client";

import React from "react";
import Image from "next/image";

interface StrongXLogoProps {
  compact?: boolean;
  variant?: "yellow" | "white";
}

export function StrongXLogo({
  compact = false,
  variant = "yellow",
}: StrongXLogoProps) {
  const src =
    variant === "white"
      ? "/images/powergym/logo-white.png"
      : "/images/powergym/logo-yellow.png";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        textDecoration: "none",
      }}
    >
      <Image
        src={src}
        alt="Power Gym — صالات القوة الرياضية"
        width={779}
        height={394}
        priority={!compact}
        style={{
          height: compact ? "34px" : "48px",
          width: "auto",
          objectFit: "contain",
          display: "block",
        }}
      />
    </span>
  );
}
