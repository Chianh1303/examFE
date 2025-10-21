import React, { useState } from "react";
import UserSearch from "./components/UserSearch";
import UserList from "./components/UserList";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          👥 Danh sách người dùng
        </h1>

        {/* Thanh tìm kiếm */}
        <UserSearch onSearch={setSearchTerm} />

        {/* Bảng danh sách người dùng */}
        <UserList searchTerm={searchTerm} />
      </div>
    </div>
  );
}

export default App;
