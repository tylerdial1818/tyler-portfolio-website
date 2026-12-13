import type { Metadata } from "next";
import { routeMetadata } from "@/lib/metadata";

export const metadata: Metadata = routeMetadata("projects");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
