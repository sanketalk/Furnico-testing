import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Furnico",
  robots: { index: false, follow: false },
};

export default function AdminOuterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
