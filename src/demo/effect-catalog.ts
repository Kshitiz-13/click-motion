import {
  IconArrowUpRight,
  IconBell,
  IconBookmark,
  IconCheck,
  IconCode,
  IconCopy,
  IconHeart,
  IconPlayerPlay,
  IconRefresh,
  IconSend,
  IconSparkles,
  IconStar,
  IconThumbUp,
  IconTrophy,
  type Icon,
} from "@tabler/icons-react";
import type { FxName } from "../fx";

export interface EffectItem {
  fx: FxName;
  name: string;
  use: string;
  label: string;
  icon?: Icon;
  kind?: "solid" | "plain" | "link";
}

export const effectGroups: { title: string; note: string; items: EffectItem[] }[] = [
  {
    title: "From the pointer",
    note: "Small pieces leave the exact spot you clicked.",
    items: [
      {
        fx: "sparkle",
        name: "Sparkle",
        use: "Avatar, name, a favourite project",
        label: "Say hello",
        icon: IconSparkles,
        kind: "solid",
      },
      { fx: "spokes", name: "Spokes", use: "Bookmark or pin", label: "Save", icon: IconBookmark },
      {
        fx: "confetti",
        name: "Confetti",
        use: "Message sent, once",
        label: "Send message",
        icon: IconSend,
        kind: "solid",
      },
      { fx: "dust", name: "Dust", use: "Clearing a filter", label: "Clear filter" },
      { fx: "ring", name: "Ring", use: "Turning sound on", label: "Notify me", icon: IconBell },
      { fx: "hearts", name: "Hearts", use: "Liking a post", label: "Like", icon: IconHeart },
      { fx: "plus-one", name: "Plus one", use: "A vote or a counter", label: "Upvote", icon: IconThumbUp },
      { fx: "glyphs", name: "Code glyphs", use: "Source links, tech badges", label: "View source", icon: IconCode },
      { fx: "pixels", name: "Pixels", use: "The contribution chart", label: "Commit", icon: IconCheck },
    ],
  },
  {
    title: "On the control",
    note: "The button itself reacts, and nothing leaves it.",
    items: [
      { fx: "ripple", name: "Ripple", use: "Large cards and list rows", label: "Open project", kind: "solid" },
      { fx: "trace", name: "Trace", use: "Starting the simulator", label: "Run", icon: IconPlayerPlay },
      { fx: "glint", name: "Glint", use: "The main button on a page", label: "Hire me", icon: IconStar, kind: "solid" },
      { fx: "orbit", name: "Orbit", use: "An achievement", label: "Claim", icon: IconTrophy },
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
      { fx: "check", name: "Check", use: "Copying the email address", label: "Copy email", icon: IconCopy },
      { fx: "launch", name: "Launch", use: "Links to another site", label: "GitHub", icon: IconArrowUpRight },
      { fx: "spin", name: "Spin", use: "Refresh or replay", label: "Replay", icon: IconRefresh },
    ],
  },
];
