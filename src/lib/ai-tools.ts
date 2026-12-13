import { Bot, Plug, Puzzle, type LucideIcon } from "lucide-react"

// Single list of AI tools shown across the site. Labels live in locales under stack.ai.<key>.
export const AI_TOOLS: { key: string; icon: LucideIcon | string }[] = [
  { key: "claudeCode", icon: "/tech/Claude.svg" },
  { key: "cursor", icon: "/tech/Cursor.svg" },
  { key: "agents", icon: Bot },
  { key: "mcp", icon: Plug },
  { key: "plugins", icon: Puzzle },
]
