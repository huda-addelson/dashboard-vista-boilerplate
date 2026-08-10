export const appConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME || "Vista Dashboard",
  description: "Vista Dashboard is a modern, feature-ready foundation for Next.js.",
  session: {
    commandShortcut: "K",
  },
} as const;
