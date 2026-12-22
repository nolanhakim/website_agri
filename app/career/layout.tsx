import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career",
};

export default function CareerLayout({ children }: LayoutProps<"/career">) {
  return children;
}
