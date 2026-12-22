import { Suspense } from "react";
import { AdminNav } from "@/components/admin/admin-nav";

/** Adds the admin area's navigation above every admin page. */
export default function AdminLayout({ children }: LayoutProps<"/[locale]/admin">) {
  return (
    <>
      <Suspense>
        <AdminNav />
      </Suspense>
      {children}
    </>
  );
}
