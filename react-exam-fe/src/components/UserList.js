import React, { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/userApi";

function UserList({ searchTerm }) {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 5;

  useEffect(() => {
    loadUsers();
  }, [searchTerm, page]);

  const loadUsers = async () => {
    try {
      const res = await getUsers({
        _page: page,
        _limit: limit,
        q: searchTerm,
      });
      setUsers(res.data);
    } catch (error) {
      console.error(error);
      alert("Không thể tải danh sách người dùng!");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xoá người dùng này?")) {
      await deleteUser(id);
      loadUsers();
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold text-gray-700 mb-4">📋 Danh sách người dùng</h2>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-2 px-3 text-left">ID</th>
              <th className="py-2 px-3 text-left">Tên</th>
              <th className="py-2 px-3 text-left">Email</th>
              <th className="py-2 px-3 text-left">Ngày sinh</th>
              <th className="py-2 px-3 text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t hover:bg-gray-50">
                <td className="py-2 px-3">{u.id}</td>
                <td className="py-2 px-3">{u.name}</td>
                <td className="py-2 px-3">{u.email}</td>
                <td className="py-2 px-3">{u.birthday}</td>
                <td className="py-2 px-3 text-center">
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    🗑️ Xoá
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center text-gray-500 py-4">
                  Không tìm thấy người dùng nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Phân trang */}
      <div className="flex justify-center items-center mt-4 gap-3">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className={`px-4 py-2 rounded-lg border ${
            page === 1
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          ◀ Trang trước
        </button>
        <span className="text-gray-600 font-medium">Trang {page}</span>
        <button
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 rounded-lg border bg-white hover:bg-gray-100"
        >
          Trang sau ▶
        </button>
      </div>
    </div>
  );
}

export default UserList;
