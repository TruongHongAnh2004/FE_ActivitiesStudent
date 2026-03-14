"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function LoginPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFullName(event.target.value);
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const onHandleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    router.push("/homepage");
  };

  const requestOptions = {
    method: "GET",
    redirect: "follow",
  };
  

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center">
          <div className="mr-4 hidden sm:flex items-center">
            <div className="w-12 h-12 rounded-md flex items-center justify-center shadow">
              <img
                src="/logo.png"
                alt="Logo"
                className="w-12 h-12 object-contain"
              />
            </div>
          </div>

          <div>
            <div className="font-bold text-m">
              SỞ GIÁO DỤC ĐÀO TẠO THÀNH PHỐ HỒ CHÍ MINH
            </div>
            <div className="font-semibold text-xm">
              TRƯỜNG TIỂU HỌC HỒNG CHI
            </div>
          </div>

          <div className="ml-auto text-m hidden md:block">
            <p>Hotline: 1900 1234</p>
            <p>Địa chỉ: 280 An Dương Vương, phường Chợ Quán, TP HCM</p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 bg-slate-200 ">
        <form className="bg-white p-8">
          <div className="text-center">
            <p className="font-bold text-2xl text-blue-900">
              HỆ THỐNG QUẢN LÝ HỌC SINH
            </p>
            <p className="font-semibold text-lg text-gray-600 mt-1 mb-9">
              ĐĂNG NHẬP TÀI KHOẢN
            </p>
          </div>

          <div>
            <label className="block text-m font-medium text-gray-700 mb-1">
              Tên đăng nhập
            </label>
            <input
              type="text"
              value={fullName}
              onChange={handleNameChange}
              placeholder="Nhập email"
              className="w-full px-4 py-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-m font-medium text-gray-700 mb-1">
              Mật khẩu
            </label>
            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Nhập mật khẩu"
              className="w-full px-4 py-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            onClick={onHandleLogin}
            className="w-full bg-blue-700 text-white font-semibold py-2 mt-2 rounded-lg hover:bg-blue-800 transition duration-200 shadow"
          >
            Đăng nhập
          </button>
        </form>
      </main>

      <footer className="mt-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gray-50 text-gray-700 rounded-lg border border-gray-200 overflow-hidden">
            <div className="px-6 py-3 flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-0">
              <div className="w-full sm:w-1/3 text-left text-sm font-medium">
                Khóa luận tốt nghiệp
              </div>
              <div className="w-full sm:w-1/3 text-center text-sm font-semibold">
                Trương Hồng Anh
              </div>
              <div className="w-full sm:w-1/3 text-right text-sm font-medium">
                48.01.104.009
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LoginPage;
