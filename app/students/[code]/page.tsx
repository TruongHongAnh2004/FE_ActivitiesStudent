"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Popup from "./popup"

export default function Page() {
  const [open, setOpen] = useState(false);

  const params = useParams();

  const [studentData, setStudentData] = useState<{
    studentCode: string;
    fullName: string;
    dateOfBirth: string;
    metadata: string;
    address: string;
    gender: string;
  }>({
    studentCode: "",
    fullName: "",
    dateOfBirth: "",
    metadata: "",
    address: "",
    gender: "",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/postgre/students/data/" + params.code)
      .then((response) => response.json())
      .then((result) => {
        setStudentData({
          studentCode: result.student_code,
          fullName: result.full_name,
          dateOfBirth: result.date_of_birth,
          metadata: result.metadata,
          address: result.address,
          gender: result.gender,
        });
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-6 bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-3xl font-bold text-blue-900 mb-6">
        Thông tin học sinh
      </h2>

      <div className="space-y-3">
        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Mã học sinh</span>
          <span>{studentData.studentCode}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Họ tên</span>
          <span>{studentData.fullName}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Ngày sinh</span>
          <span>{studentData.dateOfBirth}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Giới tính</span>
          <span>{studentData.gender}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Địa chỉ</span>
          <span>{studentData.address}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Thông tin thêm</span>
          <span>{studentData.metadata}</span>
        </div>

        <div className="flex justify-center items-center">
          <button
            className="flex justify-center items-center border-2 rounded-md px-3 py-1 font-semibold text-white bg-blue-800 hover:bg-blue-700"
            onClick={() => setOpen(true)}
          >
            Cập nhật thông tin học sinh
          </button>
          
        </div>
      </div>

      <Popup studentData={studentData} setStudentData={setStudentData} open={open} setOpen={setOpen}/>
    </div>
  );
}
