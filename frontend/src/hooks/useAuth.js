// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// export function useAuth(role) {
//   const router = useRouter();
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const userRole = localStorage.getItem("role");

//     const home = {
//       user: "/dashboard",
//       admin: "/admin",
//       superadmin: "/superadmin",
//     };

//     if (!token) {
//       router.replace("/login");
//       return;
//     }

//     // ❌ kalau role salah → BALIK ke dashboard role dia sendiri (PRISA tetap PRISA)
//     if (role && userRole !== role) {
//       router.replace(home[userRole]);
//       return;
//     }

//     setLoading(false);
//   }, []);

//   return { loading };
// }

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function useAuth(role) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    const home = {
      user: "/dashboard",
      admin: "/admin",
      superadmin: "/superadmin",
    };

    // ❌ belum login
    if (!token) {
      router.replace("/login");
      return;
    }

    // ❌ role salah → langsung BALIK ke dashboard dia sendiri
    if (role && userRole !== role) {
      router.replace(home[userRole] || "/dashboard");
      return;
    }

    setLoading(false);
  }, []);

  return { loading };
}