"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useRole } from "@/context/RoleContext";

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { role } = useRole();
  const router = useRouter();

  useEffect(() => {
    if (role !== "admin") {
      router.replace("/"); 
    }
  }, [role, router]);

  if (role !== "admin") {
    return null; // กัน flash
  }

  return <>{children}</>;
}
