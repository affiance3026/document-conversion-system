import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../services/api";
import FileCard from "../components/FileCard";
import RenameModal from "../components/RenameModal";
export default function ConvertedFiles() {

  const [files, setFiles] = useState([]);
  const [renameModal, setRenameModal] = useState(null);
  const [search, setSearch] = useState("");
  // Fetch Files
  const fetchFiles = async () => {
    try {
      const res = await API.get("/files/converted");
      setFiles(res.data);
    } catch {
      toast.error("Failed to load files");
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  // Delete
  const deleteFile = async (id) => {
    try {
      await API.delete(`/files/${id}`);
      toast.success("Deleted");
      fetchFiles();
    } catch {
      toast.error("Delete failed");
    }
  };

  // Download
  const downloadFile = async (file) => {
    try {

      const res = await API.get(`/files/download/${file._id}`, {
        responseType: "blob"
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");

      link.href = url;
      link.setAttribute("download", file.originalName);

      document.body.appendChild(link);
      link.click();

    } catch {
      toast.error("Download failed");
    }
  };

  // View
  const viewFile = (file) => {
    window.open(
      `http://localhost:5000/api/files/view/${file._id}`,
      "_blank"
    );
  };

  // Rename
  const renameFile = (file) => {
  setRenameModal(file);
};
  return (

    <div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6 gap-4">

  <div>
    <h2 className="text-2xl font-bold">
      Converted Files
    </h2>

    <p className="text-gray-400 mt-1">
      View and manage converted documents
    </p>
  </div>

  <div className="w-1/2">

    <input
      type="text"
      placeholder="Search files..."
      className="w-full p-2.5 bg-gray-900 rounded-lg outline-none focus:ring-0"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

  </div>

</div>

      {/* Files */}
      <div>

        {files.length === 0 && (
          <p className="text-gray-400">
            No converted files
          </p>
        )}

        {files.filter(file =>
  file.originalName.toLowerCase().includes(search.toLowerCase())
).map(file => (

          <FileCard
            key={file._id}
            file={file}
            onDelete={deleteFile}
            onDownload={downloadFile}
            onRename={renameFile}
            onView={viewFile}
          />

        ))}

      </div>
    {renameModal && (
  <RenameModal
    file={renameModal}
    refresh={fetchFiles}
    onClose={() => setRenameModal(null)}
  />
)}
    </div>
  );
}