import {
  ArrowUpRight, Bell, Bookmark, Check, Code, Copy, Heart, Play, RefreshCw,
  Send, Sparkles, Star, ThumbsUp, Trophy, type LucideIcon,
} from "lucide-react";
import type { FxName } from "../fx";

export interface Item {
  fx: FxName;
  name: string;
  use: string;
  label: string;
  icon?: LucideIcon;
  kind?: "solid" | "plain" | "link";
}

export const groups: { title: string; note: string; items: Item[] }[] = [
  {
    title: "From the pointer",
    note: "Small pieces leave the exact spot you clicked.",
    items: [
      { fx: "sparkle", name: "Sparkle", use: "Avatar, name, a favourite project", label: "Say hello", icon: Sparkles, kind: "solid" },
      { fx: "spokes", name: "Spokes", use: "Bookmark or pin", label: "Save", icon: Bookmark },
      { fx: "confetti", name: "Confetti", use: "Message sent, once", label: "Send message", icon: Send, kind: "solid" },
      { fx: "dust", name: "Dust", use: "Clearing a filter", label: "Clear filter" },
      { fx: "ring", name: "Ring", use: "Turning sound on", label: "Notify me", icon: Bell },
      { fx: "hearts", name: "Hearts", use: "Liking a post", label: "Like", icon: Heart },
      { fx: "plus-one", name: "Plus one", use: "A vote or a counter", label: "Upvote", icon: ThumbsUp },
      { fx: "glyphs", name: "Code glyphs", use: "Source links, tech badges", label: "View source", icon: Code },
      { fx: "pixels", name: "Pixels", use: "The contribution chart", label: "Commit", icon: Check },
    ],
  },
  {
    title: "On the control",
    note: "The button itself reacts, and nothing leaves it.",
    items: [
      { fx: "ripple", name: "Ripple", use: "Large cards and list rows", label: "Open project", kind: "solid" },
      { fx: "trace", name: "Trace", use: "Starting the simulator", label: "Run", icon: Play },
      { fx: "glint", name: "Glint", use: "The main button on a page", label: "Hire me", icon: Star, kind: "solid" },
      { fx: "orbit", name: "Orbit", use: "An achievement", label: "Claim", icon: Trophy },
      { fx: "jelly", name: "Jelly", use: "Tags and small chips", label: "TypeScript" },
      { fx: "shake", name: "Shake", use: "Something failed", label: "Wrong code" },
      { fx: "tilt", name: "Tilt", use: "Project preview cards", label: "Press a corner", kind: "solid" },
      { fx: "underline", name: "Underline", use: "Links inside text", label: "Read the case study", kind: "link" },
    ],
  },
  {
    title: "On the icon",
    note: "Only the icon moves, so these suit things you click often.",
    items: [
      { fx: "check", name: "Check", use: "Copying the email address", label: "Copy email", icon: Copy },
      { fx: "launch", name: "Launch", use: "Links to another site", label: "GitHub", icon: ArrowUpRight },
      { fx: "spin", name: "Spin", use: "Refresh or replay", label: "Replay", icon: RefreshCw },
    ],
  },
];

