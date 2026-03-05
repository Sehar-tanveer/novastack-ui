import { Sidebar } from "@/components/layout/sidebar";
import { DashboardHeader } from "@/components/layout/dashboard-header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardHeader />
        <main className="min-h-0 flex-1 overflow-auto bg-gradient-to-b from-slate-50 via-white to-violet-50/60 dark:bg-background p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
