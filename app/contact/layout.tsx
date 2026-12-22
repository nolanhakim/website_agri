import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactLayout({ children }: LayoutProps<"/contact">) {
  return children;
}
