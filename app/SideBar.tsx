"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

function Sidebar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    router.push(`/students?query=${encodeURIComponent(q)}`);
  }

  function handleLogout() {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } catch {}
    router.push("/login");
  }
  return (
    <aside className="h-screen border-r bg-white p-4 flex flex-col gap-6">
      {/* User info */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-lg font-semibold text-slate-700">
          NV
        </div>
        <div>
          <div className="font-medium">Nguyễn Văn A</div>
          <div className="text-sm text-slate-500">Giáo viên</div>
        </div>
      </div>

      {/* Search student */}
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        <input
          aria-label="Tra cứu học sinh"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm kiếm hoạt động..."
          className="flex-1 rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-400"
        />
        <button
          type="submit"
          className="rounded-md bg-sky-800 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700"
        >
          Tìm
        </button>
      </form>

      {/* Navigation */}
      <nav className="flex-1">
        <ul className="flex flex-col gap-2">
          <li>
            <Link
              href="/students"
              className="block rounded-md px-3 py-2 hover:bg-slate-100"
            >
              Quản lý thông tin học sinh
            </Link>
          </li>
          <li>
            <Link
              href="/students/search"
              className="block rounded-md px-3 py-2 hover:bg-slate-100"
            >
              Tra cứu học sinh
            </Link>
          </li>
          <li>
            <Link
              href="/upload"
              className="block rounded-md px-3 py-2 hover:bg-slate-100"
            >
              Tải ảnh lên
            </Link>
          </li>
        </ul>
      </nav>

      {/* Logout */}
      <div>
        <button
          onClick={handleLogout}
          className="w-full rounded-md border border-red-500 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
        >
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;


{/* <div className="row-span-3">
          <Sidebar />
        </div>
      
      <div className="col-span-3 h-16 bg-blue-900  ">
        <p className="flex items-center p-5 font-bold text-gray-200 ">TRƯỜNG TIỂU HỌC HỒNG CHI</p>
        </div>
      <div className="col-span-2 row-span-2">Kết quả tìm kiếm</div>
    </div>
    
  ); */}