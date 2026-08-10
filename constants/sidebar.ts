import {
  Blocks,
  FormInput,
  LayoutDashboard,
  MessageSquareText,
  Palette,
  Settings,
  TableProperties,
  UserRound,
} from "lucide-react";
import type { NavigationSection } from "@/types/common";
import { ROUTES } from "./routes";

export const SIDEBAR_SECTIONS: NavigationSection[] = [
  {
    label: "Main",
    items: [
      {
        title: "Overview",
        href: ROUTES.dashboard,
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "UI inventory",
    items: [
      { title: "Foundations", href: ROUTES.foundations, icon: Palette },
      { title: "Components", href: ROUTES.components, icon: Blocks },
      { title: "Form controls", href: ROUTES.forms, icon: FormInput },
      { title: "Feedback", href: ROUTES.feedback, icon: MessageSquareText },
      { title: "Data display", href: ROUTES.dataDisplay, icon: TableProperties },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Profile", href: ROUTES.profile, icon: UserRound },
      { title: "Settings", href: ROUTES.settings, icon: Settings },
    ],
  },
];
