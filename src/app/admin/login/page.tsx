import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}) {
  const { redirectTo = "/admin/dashboard" } = await searchParams;

  return (
    <main className="section-shell flex min-h-[calc(100vh-5rem)] items-center justify-center py-12">
      <AdminLoginForm redirectTo={redirectTo} />
    </main>
  );
}
