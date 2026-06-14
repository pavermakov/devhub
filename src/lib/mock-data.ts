export type ItemType = {
  id: string;
  name: string;
  icon: string;
  isSystem: boolean;
};

export type Collection = {
  id: string;
  name: string;
  description: string;
  isFavorite: boolean;
  itemCount: number;
};

export type Tag = {
  id: string;
  name: string;
};

export type Item = {
  id: string;
  title: string;
  description: string;
  content: string;
  typeId: string;
  collectionId: string | null;
  tags: string[];
  isFavorite: boolean;
  isPinned: boolean;
  language: string | null;
  createdAt: string;
  updatedAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  isPro: boolean;
};

export const mockUser: User = {
  id: "user_1",
  name: "John Doe",
  email: "john@example.com",
  isPro: false,
};

export const mockItemTypes: ItemType[] = [
  { id: "type_snippet", name: "Snippets", icon: "code", isSystem: true },
  { id: "type_prompt", name: "Prompts", icon: "sparkles", isSystem: true },
  { id: "type_command", name: "Commands", icon: "terminal", isSystem: true },
  { id: "type_note", name: "Notes", icon: "file-text", isSystem: true },
  { id: "type_file", name: "Files", icon: "file", isSystem: true },
  { id: "type_image", name: "Images", icon: "image", isSystem: true },
  { id: "type_url", name: "Links", icon: "link", isSystem: true },
];

export const mockCollections: Collection[] = [
  {
    id: "col_react",
    name: "React Patterns",
    description: "Common React patterns and hooks",
    isFavorite: true,
    itemCount: 12,
  },
  {
    id: "col_python",
    name: "Python Snippets",
    description: "Useful Python code snippets",
    isFavorite: false,
    itemCount: 8,
  },
  {
    id: "col_context",
    name: "Context Files",
    description: "AI context files for projects",
    isFavorite: true,
    itemCount: 5,
  },
  {
    id: "col_git",
    name: "Git Commands",
    description: "Frequently used git commands",
    isFavorite: true,
    itemCount: 15,
  },
  {
    id: "col_interview",
    name: "Interview Prep",
    description: "Technical interview preparation",
    isFavorite: false,
    itemCount: 24,
  },
  {
    id: "col_ai",
    name: "AI Prompts",
    description: "Curated AI prompts for coding",
    isFavorite: false,
    itemCount: 18,
  },
];

export const mockItems: Item[] = [
  {
    id: "item_1",
    title: "useAuth Hook",
    description: "Custom authentication hook for React applications",
    content: `import { useContext } from 'react'
import { AuthContext } from './AuthContext'

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthP...')
  }
  return context
}`,
    typeId: "type_snippet",
    collectionId: "col_react",
    tags: ["react", "auth", "hooks"],
    isFavorite: true,
    isPinned: true,
    language: "typescript",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
  },
  {
    id: "item_2",
    title: "API Error Handling Pattern",
    description: "Fetch wrapper with exponential backoff retry logic",
    content: `async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(res.statusText)
      return res
    } catch (err) {
      if (i === retries - 1) throw err
      await new Promise(r => setTimeout(r, 2 ** i * 1000))
    }
  }
  throw new Error('Max retries exceeded')
}`,
    typeId: "type_snippet",
    collectionId: "col_react",
    tags: ["fetch", "error-handling", "typescript"],
    isFavorite: false,
    isPinned: true,
    language: "typescript",
    createdAt: "2024-01-12",
    updatedAt: "2024-01-12",
  },
  {
    id: "item_3",
    title: "Git Undo Last Commit",
    description: "Keep changes staged after undoing commit",
    content: "git reset --soft HEAD~1",
    typeId: "type_command",
    collectionId: "col_git",
    tags: ["git", "undo"],
    isFavorite: false,
    isPinned: false,
    language: null,
    createdAt: "2024-01-10",
    updatedAt: "2024-01-10",
  },
  {
    id: "item_4",
    title: "Code Review Prompt",
    description: "Ask AI to review code for bugs and improvements",
    content:
      "Review the following code for bugs, security issues, and performance improvements. Explain each issue clearly and suggest a fix:\n\n```\n{code}\n```",
    typeId: "type_prompt",
    collectionId: "col_ai",
    tags: ["code-review", "ai", "productivity"],
    isFavorite: true,
    isPinned: false,
    language: null,
    createdAt: "2024-01-08",
    updatedAt: "2024-01-08",
  },
  {
    id: "item_5",
    title: "Python List Comprehension Patterns",
    description: "Common list comprehension examples in Python",
    content: `# Filter and transform
evens = [x * 2 for x in range(10) if x % 2 == 0]

# Nested list comprehension
matrix = [[i * j for j in range(1, 4)] for i in range(1, 4)]

# Dict comprehension
squared = {x: x**2 for x in range(5)}`,
    typeId: "type_snippet",
    collectionId: "col_python",
    tags: ["python", "list", "comprehension"],
    isFavorite: false,
    isPinned: false,
    language: "python",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-05",
  },
  {
    id: "item_6",
    title: "System Prompt – Full-Stack Dev",
    description: "Context file for AI coding sessions on this project",
    content:
      "You are a senior full-stack developer helping build a Next.js application. Use TypeScript, Tailwind CSS, and Prisma. Prefer server components and server actions. Be concise and follow existing patterns.",
    typeId: "type_file",
    collectionId: "col_context",
    tags: ["ai", "context", "nextjs"],
    isFavorite: false,
    isPinned: false,
    language: null,
    createdAt: "2024-01-03",
    updatedAt: "2024-01-03",
  },
  {
    id: "item_7",
    title: "Two Sum – LeetCode",
    description: "Classic two-sum solution with hash map O(n)",
    content: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, n in enumerate(nums):
        diff = target - n
        if diff in seen:
            return [seen[diff], i]
        seen[n] = i
    return []`,
    typeId: "type_snippet",
    collectionId: "col_interview",
    tags: ["leetcode", "python", "arrays"],
    isFavorite: false,
    isPinned: false,
    language: "python",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "item_8",
    title: "Explain Code Prompt",
    description: "Get a plain-English explanation of any code block",
    content:
      "Explain the following code as if talking to a junior developer. Break it down step by step and highlight any non-obvious patterns:\n\n```\n{code}\n```",
    typeId: "type_prompt",
    collectionId: "col_ai",
    tags: ["explain", "ai", "learning"],
    isFavorite: false,
    isPinned: false,
    language: null,
    createdAt: "2023-12-28",
    updatedAt: "2023-12-28",
  },
];

export const mockTypeCounts: Record<string, number> = {
  type_snippet: 24,
  type_prompt: 18,
  type_command: 15,
  type_note: 12,
  type_file: 5,
  type_image: 3,
  type_url: 8,
};
