import { DashboardLayout } from "@/components/dashboard-layout";

export default function FilesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
