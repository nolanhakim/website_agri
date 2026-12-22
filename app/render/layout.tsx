import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Render",
};

export default function RenderLayout({ children }: LayoutProps<"/render">) {
  return children;
}
