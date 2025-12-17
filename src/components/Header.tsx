"use client";
import clsx from "clsx";
import React from "react";

export default function Header() {
  return (
    <div>
      <h1
        className={clsx(
          "text-6xl font-bold",
          "text-blue-50",
          "hover:text-blue-50",
          " hover:bg-blog transition duration-300"
        )}
        onClick={() => alert(123)}
      >
        Olá de dentro de page tsx
      </h1>
    </div>
  );
}
