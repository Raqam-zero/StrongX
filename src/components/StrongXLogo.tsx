"use client";

import React from "react";
import Image from "next/image";

interface StrongXLogoProps {
  compact?: boolean;
  variant?: "yellow" | "white" | "black";
}

export function StrongXLogo({
  compact = false,
  variant = "yellow",
}: StrongXLogoProps) {
  const src =
    variant === "black"
      ? "/images/powergym/logo-black.png"
      : variant === "white"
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
        sizes="140px"
        priority
        style={{
          height: compact ? "42px" : "52px",
          width: "auto",
          objectFit: "contain",
          display: "block",
        }}
      />
    </span>
  );
}
