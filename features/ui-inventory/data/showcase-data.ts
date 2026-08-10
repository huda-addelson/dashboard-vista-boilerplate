export const colorTokens = [
  { name: "Brand", variable: "--brand", className: "bg-brand", value: "#2563EB" },
  { name: "Accent", variable: "--accent", className: "bg-accent", value: "#2DD4BF" },
  { name: "Ink", variable: "--ink", className: "bg-ink", value: "#15223A" },
  { name: "Muted", variable: "--muted", className: "bg-muted", value: "#64748B" },
  { name: "Success", variable: "--success", className: "bg-success", value: "#159447" },
  { name: "Warning", variable: "--warning", className: "bg-warning", value: "#8A6A00" },
  { name: "Danger", variable: "--danger", className: "bg-danger", value: "#D53F64" },
  { name: "Info", variable: "--info", className: "bg-info", value: "#087F9C" },
] as const;

export const tableRows = [
  { initials: "AR", name: "Analytics refresh", owner: "Avery Reed", type: "Workflow", status: "Active", progress: 84 },
  { initials: "ML", name: "Marketing cockpit", owner: "Mina Lee", type: "Dashboard", status: "Review", progress: 62 },
  { initials: "OS", name: "Operations pulse", owner: "Owen Smith", type: "Report", status: "Active", progress: 91 },
  { initials: "NT", name: "New team setup", owner: "Nora Tate", type: "Workflow", status: "Draft", progress: 34 },
] as const;
