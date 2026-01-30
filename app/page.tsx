import Sidebar from "./SideBar";

export default function Home() {
  return (
    <div className="grid grid-cols-5 grid-rows-3">
      <div className="col-span-1 row-span-3">
        <Sidebar />
      </div>
      <div className="col-span-4 row-span-1 h-16 bg-blue-900  ">
        <p className="flex items-center p-5 font-bold text-gray-200 ">
          TRƯỜNG TIỂU HỌC HỒNG CHI
        </p>
      </div>
      <div className="col-span-4 row-span-2 p-4 bg-gray-100">
        Kết quả tìm kiếm
      </div>
    </div>
  );
}
