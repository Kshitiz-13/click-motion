"use client";

import { useEffect } from "react";
import { bindClickFx } from "./index";

/** Mount once near the root. Then put data-fx="sparkle" on any control. */
export function ClickFx() {
  useEffect(() => bindClickFx(), []);
  return null;
}
