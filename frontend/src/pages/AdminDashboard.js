import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../services/api";

export default function AdminDashboard() {

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const fetchUsers = async () => {
    try {

      const res = await API.get("/admin/users");
      setUsers(res.data);

    } catch {
      toast.error("Failed to load users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleUser = async (id) => {
    try {

      await API.put(`/admin/toggle/${id}`);

      toast.success("User updated");
      fetchUsers();

    } catch {
      toast.error("Update failed");
    }
  };

  return (

    <div>

      {/* Header */}
      <div className="mb-6">

        <h2 className="text-2xl font-bold">
          Users
        </h2>

        <p className="text-gray-400 mt-1">
          Manage registered users
        </p>

      </div>


      {/* Table */}
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-white/5 border-b border-white/10">

            <tr>

              <th className="text-left p-4 text-gray-400 w-1/4">
                Name
              </th>

              <th className="text-left p-4 text-gray-400 w-2/5">
                Email
              </th>

              <th className="text-center p-4 text-gray-400 w-1/6">
                Status
              </th>

              <th className="text-center p-4 text-gray-400 w-1/6">
                Action
              </th>

            </tr>

          </thead>


          <tbody>

            {users.map(user => (

              <tr
                key={user._id}
                className="border-b border-white/5 hover:bg-white/5 transition"
              >

                <td className="p-4 w-1/4">
                  {user.name}
                </td>

                <td className="p-4 text-gray-400 w-2/5">
                  {user.email}
                </td>

                <td className="p-4 text-center w-1/6">

                  {user.isActive ? (
                    <span className="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">
                      Active
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-red-600/20 text-red-400 rounded-full text-sm">
                      Inactive
                    </span>
                  )}

                </td>

                <td className="p-4 text-center w-1/6">

                  <button
                    className={`w-28 py-1 rounded-lg transition ${
                      user.isActive
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                    onClick={() => {
                      setSelectedUser(user);
                      setShowConfirm(true);
                    }}
                  >
                    {user.isActive ? "Deactivate" : "Activate"}
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* Confirmation Modal */}
      {showConfirm && (

        <div className="fixed inset-0 z-[9999] flex items-center justify-center">

          <div 
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowConfirm(false)}
          />

          <div className="relative bg-gray-900 p-6 rounded-xl w-96 border border-white/10">

            <h3 className="text-lg font-semibold mb-3">
              {selectedUser?.isActive ? "Deactivate User" : "Activate User"}
            </h3>

            <p className="text-gray-400 mb-6">
              Are you sure you want to 
              {selectedUser?.isActive ? " deactivate " : " activate "}
              this user?
            </p>

            <div className="flex justify-end gap-3">

              <button
                className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>

              <button
                className={`px-4 py-2 rounded ${
                  selectedUser?.isActive
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
                onClick={() => {
                  toggleUser(selectedUser._id);
                  setShowConfirm(false);
                }}
              >
                Confirm
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
}