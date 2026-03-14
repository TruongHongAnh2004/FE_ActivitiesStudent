"use client";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useParams } from "next/navigation";
import { useState, SetStateAction, Dispatch,   } from "react";

function Popup({
  studentData,
  setStudentData,
  open,
  setOpen
}: {
  studentData: {
    studentCode: string;
    fullName: string;
    dateOfBirth: string;
    metadata: string;
    address: string;
    gender: string;
  };
  setStudentData: Dispatch<SetStateAction<{
    studentCode: string;
    fullName: string;
    dateOfBirth: string;
    metadata: string;
    address: string;
    gender: string;
  }>>;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>
}) {
  const params = useParams();
  const [data, setData] = useState<{
    studentCode: string;
    fullName: string;
    dateOfBirth: string;
    metadata: string;
    address: string;
    gender: string;
  }>(studentData);

  const saveStudent = () => {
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
  };

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(true)}
      className="fixed inset-0 z-10 flex items-center justify-center "
    >
      <DialogBackdrop className="fixed inset-0 bg-gray-500/75 " />
      <DialogPanel className="relative bg-white">
        <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div className="sm:flex sm:items-start">
            <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
              <DialogTitle className="text-3xl font-bold text-blue-900 mb-6">
                Chỉnh sửa thông tin học sinh
              </DialogTitle>
              <div className="mt-2">
                <form className="space-y-5">
                  <div className="flex justify-between ">
                    <label className="font-semibold text-gray-600 flex items-center">
                      Họ tên
                    </label>
                    <input
                      name="full-name"
                      type="text"
                      value={data.fullName}
                      onChange={(e) =>
                        setData((d) => ({
                          ...d,
                          fullName: e.target.value,
                        }))
                      }
                      className="block w-xs  rounded-md bg-white px-2 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    />
                  </div>

                  <div className="flex justify-between ">
                    <label className="font-semibold text-gray-600 flex items-center">
                      Ngày sinh
                    </label>
                    <input
                      name="date-of-birth"
                      type="text"
                      value={data.dateOfBirth}
                      onChange={(e) =>
                        setData((d) => ({
                          ...d,
                          dateOfBirth: e.target.value,
                        }))
                      }
                      className="block w-xs  rounded-md bg-white px-2 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    />
                  </div>

                  <div className="flex justify-between ">
                    <label className="font-semibold text-gray-600 flex items-center">
                      Giới tính
                    </label>
                    <input
                      name="gender"
                      type="text"
                      value={data.gender}
                      onChange={(e) =>
                        setData((d) => ({
                          ...d,
                          gender: e.target.value,
                        }))
                      }
                      className="block w-xs  rounded-md bg-white px-2 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    />
                  </div>

                  <div className="flex justify-between ">
                    <label className="font-semibold text-gray-600 flex items-center">
                      Địa chỉ
                    </label>
                    <input
                      name="address"
                      type="text"
                      value={data.address}
                      onChange={(e) =>
                        setData((d) => ({
                          ...d,
                          address: e.target.value,
                        }))
                      }
                      className="block w-xs  rounded-md bg-white px-2 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    />
                  </div>

                  <div className="flex justify-between ">
                    <label className="font-semibold text-gray-600 flex items-center">
                      Thông tin thêm
                    </label>
                    <input
                      name="other"
                      type="text"
                      value={data.metadata}
                      onChange={(e) =>
                        setData((d) => ({
                          ...d,
                          metadata: e.target.value,
                        }))
                      }
                      className="block w-xs  rounded-md bg-white px-2 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50  py-3 flex flex-row-reverse px-6">
          <button
            type="button"
            onClick={() => saveStudent()}
            className="  justify-center rounded-md bg-blue-800 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 sm:ml-3 sm:w-auto"
          >
            Lưu
          </button>
          <button
            type="button"
            data-autofocus
            onClick={() => setOpen(false)}
            className="mt-3  justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
          >
            Cancel
          </button>
        </div>
      </DialogPanel>
    </Dialog>
  );
}
export default Popup;
