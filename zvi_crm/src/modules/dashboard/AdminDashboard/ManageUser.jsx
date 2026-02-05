import { handleApiError, userService } from "@/axios/axios";
import SpeedDialActions from "@/components/SpeedDial";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

// const initialUsers = [
//   { id: 1, name: "John Doe", email: "john@example.com", role: "Super-Admin" },
//   { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Admin" },
//   { id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Auditor" },
// ];

function ManageUser() {
  // console.log(userProfile, "setuser");
  const [search, setSearch] = useState("");
  const [filteredUserList, setFilteredUserList] = useState([]);
  const [userList, setUserList] = useState([]);

  useEffect(() => {
    const getUser = async () => {
      try {
        const result = await userService.getUserList({});
        if (result?.success) {
          setUserList(result?.data);
        }
      } catch (error) {
        handleApiError(error);
      }
    };
    getUser();
  }, []);

  useEffect(() => {
    handleSearch();
    // console.log("Search:", search);
  }, [userList, search]);

  const handleDelete = async (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // API Call to Delete User
          const response = await userService.deleteUser(_id);
          if (response.success) {
            Swal.fire({
              title: "Deleted!",
              text: "The user has been deleted.",
              icon: "success",
            });
            // Update the user list after deletion
            setUserList((prevUsers) =>
              prevUsers.filter((user) => user._id !== _id)
            );
          } else {
            Swal.fire({
              title: "Error!",
              text: response.message || "Failed to delete the user.",
              icon: "error",
            });
          }
        } catch (error) {
          handleApiError(error); // Error Handling
        }
      }
    });
  };

  const handleSearch = () => {
    const filtered = userList.filter((user) =>
      user.email.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredUserList(filtered);
  };

  return (
    <>
      <div className="p-6">
        {/* Search and Create User Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Input */}
          <div className="flex flex-col md:flex-row items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search by email"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded px-4 py-2 w-full md:w-auto"
            />
            <button
              onClick={handleSearch}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 w-full md:w-auto"
            >
              Search
            </button>
          </div>
          {/* Create User Button */}
          <div>
            <Link to="/create-user">
              <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 w-full md:w-auto">
                Create User
              </button>
            </Link>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto mt-4">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-gray-300">
                <th className="border-b p-3">SL</th>
                <th className="border-b p-3">Name</th>
                <th className="border-b p-3">Email</th>
                <th className="border-b p-3">Role</th>
                <th className="border-b p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUserList?.map((user, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="border-b p-3">{index + 1}</td>
                  <td className="border-b p-3">{user.name}</td>
                  <td className="border-b p-3">{user.email}</td>
                  <td className="border-b p-3">{user.role}</td>
                  <td className="border-b p-3 text-center flex flex-col md:flex-row justify-center items-center gap-2">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                    <Link to={`/update-profile/${user?._id}`}>
                      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Update
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <SpeedDialActions />
    </>
  );
}

export default ManageUser;
