import type { Metadata } from "next";
import { routeMetadata } from "@/lib/metadata";

export const metadata: Metadata = routeMetadata("books");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
