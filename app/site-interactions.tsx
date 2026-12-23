"use client";
import { useEffect } from "react";
/** Compatibility bridge: preserves established preview interactions while they are migrated into React components. */
export default function SiteInteractions() { useEffect(() => { const script = document.createElement("script"); script.src = "/legacy-site.js"; script.defer = true; script.dataset.zenovaInteractions = "true"; document.body.appendChild(script); return () => script.remove(); }, []); return null; }
