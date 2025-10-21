import React, { useState } from "react";
import UserSearch from "../components/UserSearch";
import UserList from "../components/UserList";

const UserPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
         Danh sách người dùng
      </h1>

      <UserSearch onSearch={setSearchTerm} />
      <UserList searchTerm={searchTerm} />
    </div>
  );
};

export default UserPage;
