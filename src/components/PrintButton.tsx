"use client";
import { Icon } from "./Icon";

export function PrintButton({ label }: { label: string }) {
  return <button type="button" onClick={() => window.print()} className="btn btn-ghost"><Icon name="print" /> {label}</button>;
}
