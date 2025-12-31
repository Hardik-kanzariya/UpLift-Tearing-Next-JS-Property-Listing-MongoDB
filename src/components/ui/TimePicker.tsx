"use client";

import React from "react";
import { Input } from "@/components/ui/input";

export function TimePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <Input
      type="time"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-32 bg-background"
    />
  );
}
