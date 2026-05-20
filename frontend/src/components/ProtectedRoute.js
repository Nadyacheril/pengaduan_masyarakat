"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({ children, allowedRoles }) {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // ❌ belum login
    if (!token) {
      router.replace("/login");
      return;
    }

    // ❌ role tidak sesuai
    if (allowedRoles && !allowedRoles.includes(role)) {
      router.replace("/unauthorized");
      return;
    }
  }, []);

  return <>{children}</>;
}