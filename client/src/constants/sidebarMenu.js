import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck,
  Users,
  UserRound,
  School,
  Layers,
} from "lucide-react";

export const SIDEBAR_MENU = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Users",
    path: "/users",
    icon: Users,
  },
  {
    label: "Roles & Permissions",
    path: "/roles-permissions",
    icon: ShieldCheck,
  },
  {
    label: "Courses",
    path: "/courses",
    icon: BookOpen,
  },
  {
    label: "Batches",
    path: "/batches",
    icon: Layers,
  },
  {
    label: "Classes",
    path: "/classes",
    icon: School,
  },
  {
    label: "Students",
    path: "/students",
    icon: GraduationCap,
  },
  {
    label: "Teachers",
    path: "/teachers",
    icon: UserRound,
  },
];
