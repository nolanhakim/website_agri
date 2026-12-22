import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Business",
};

export default function BusinessLayout({
  children,
}: LayoutProps<"/business">) {
  return children;
}
