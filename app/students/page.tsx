"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const [studentsData, setStudentsData] = useState<{
    studentCode: string[];
    classOfStudent: string;
  }>({
    studentCode: [],
    classOfStudent: "",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/postgre/find-students/data/?student_code=2")
      .then((response) => response.json())
      .then((result) => {
        setStudentsData({
          studentCode: result.student_code,
          classOfStudent: result.class_of_student,
        });
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="p-4">
      <div className="mb-2 font-semibold">
        Lớp: {studentsData.classOfStudent}
      </div>

      <table className="w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2 text-left">
              Mã học sinh:
            </th>
          </tr>
        </thead>
        <tbody>
          {studentsData.studentCode.map((studentCode, index) => (
            <tr
              key={index}
              className="hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push(`/students/${studentCode}`)}
            >
              <td className="border border-gray-300 px-4 py-2">
                {studentCode}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
