import type { MetadataRoute } from "next";
import { appConfig } from "@/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: appConfig.name,
    short_name: "Vista",
    description: appConfig.description,
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#f5faff",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/vista-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
