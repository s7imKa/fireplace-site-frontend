import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Адмінка",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="dark" className="admin min-h-dvh flex-1 bg-night text-snow">
      {children}
    </div>
  );
}
