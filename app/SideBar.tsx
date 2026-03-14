"use client";

import { useRouter } from "next/navigation";
import { Dispatch, SetStateAction, useState } from "react";

interface Person {
  name: string;
  role: string;
}
function Sidebar({
  name: name,
  role: role,
}: {
  name: string;
  role: string;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    router.push(`/students?query=${encodeURIComponent(q)}`);
  }

  const handleLogout = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/login");
  };

  return (
    <aside className="h-screen border-r bg-white p-4 flex flex-col gap-6">
      {/* User info */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-lg font-semibold text-slate-700">
          NV
        </div>
        <div>
          <div className="font-medium">{name}</div>
          <div className="text-sm text-slate-500">{role}</div>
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
            <div className="block rounded-md px-3 py-2 hover:bg-slate-100" onClick={()=> router.push('/')}>
              Quản lý thông tin học sinh
            </div>
          </li>
          <li>
            <div className="block rounded-md px-3 py-2 hover:bg-slate-100" onClick={()=> router.push('/students')}>
              Tra cứu học sinh
            </div>
          </li>
          <li>
            <div className="block rounded-md px-3 py-2 hover:bg-slate-100" onClick={()=> router.push('/')}>
              Tải ảnh lên
            </div>
          </li>
        </ul>
      </nav>

      {/* Logout */}
      <div>
        <button
          type="submit"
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

// {
//    <div className="row-span-3">
//           <Sidebar />
//         </div>

//       <div className="col-span-3 h-16 bg-blue-900  ">
//         <p className="flex items-center p-5 font-bold text-gray-200 ">TRƯỜNG TIỂU HỌC HỒNG CHI</p>
//         </div>
//       <div className="col-span-2 row-span-2">Kết quả tìm kiếm</div>
//     </div>

//   );
// }
