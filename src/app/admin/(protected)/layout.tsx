import { Suspense } from "react";
import { requireAdminUser } from "@/lib/auth/admin";
import { AdminShell } from "@/components/admin/AdminShell";

async function ProtectedAdminGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdminUser();
  return (
    <AdminShell adminName={admin.fullName} adminRole={admin.role}>
      {children}
    </AdminShell>
  );
}

export default function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7F5F0] text-sm text-[#777777]">
          Verifying admin session...
        </div>
      }
    >
      <ProtectedAdminGate>{children}</ProtectedAdminGate>
    </Suspense>
  );
}
