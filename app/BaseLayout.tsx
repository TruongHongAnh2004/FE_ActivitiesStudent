"use client";
import Sidebar from "./SideBar";
import { PropsWithChildren } from "react";
import {useUser} from "./context/UserProvider"

function BaseLayout({ children }: PropsWithChildren) {
  const {userData} = useUser();

  return (
    <div className="grid grid-cols-5 grid-rows-3">
      <div className="col-span-1 row-span-3">
        <Sidebar name={userData.name} role={userData.role} />
      </div>

      <div className="col-span-4 row-span-2 p-4 bg-gray-100 rounded-lg">
        <div className="h-16 bg-blue-900  ">
          <p className="flex items-center p-5 font-bold text-gray-200 ">
            TRƯỜNG TIỂU HỌC HỒNG CHI
          </p>
        </div>
        <div>
          <h2 className="font-bold text-lg mb-3">Kết quả tìm kiếm</h2>
          {children}
        </div>
      </div>
    </div>
  );
}
export default BaseLayout;
