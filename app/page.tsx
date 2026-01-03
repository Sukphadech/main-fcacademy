"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useRole } from "@/context/RoleContext";

export default function HomePage() {
  const { role } = useRole();
  const router = useRouter();

  useEffect(() => {
    if (role === "admin") {
      router.replace("/admin"); // ✅ admin ไม่ควรเห็น home
    }
  }, [role, router]);

  // กัน flash
  if (role === "admin") {
    return null;
  }

  return (
    <div className="bg-white/80 backdrop-blur-md p-10 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Welcome</h2>
      <p>This is the main content area.</p>
    </div>
  );
}
