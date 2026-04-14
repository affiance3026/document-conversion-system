import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../services/api";
import FileCard from "../components/FileCard";
import ConvertModal from "../components/ConvertModal";
import { saveAs } from "file-saver";
import RenameModal from "../components/RenameModal";
export default function UploadedFiles() {

  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [renameModal, setRenameModal] = useState(null);
  const [search, setSearch] = useState("");
  // Fetch Files
  const fetchFiles = async () => {
    try {
      const res = await API.get("/files/uploaded");
      setFiles(res.data);
    } catch {
      toast.error("Failed to load files");
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  // Upload File
  const uploadFile = async (file) => {

    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size should not exceed 10MB");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {

      await API.post("/files/upload", formData);

      toast.success("File uploaded");
      fetchFiles();

    } catch {
      toast.error("Upload failed");
    }
  };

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

  // Convert
  const convertFile = (file) => {
    setSelectedFile(file);
  };

  // Download
const downloadFile = async (file) => {
  try {

    const res = await API.get(`/files/download/${file._id}`, {
      responseType: "blob"
    });

    saveAs(res.data, file.originalName);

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
      Uploaded Files
    </h2>

    <p className="text-gray-400 mt-1">
      Manage and convert your uploaded documents
    </p>
  </div>

  <div className="flex items-center gap-3 w-1/2">

    <input
      type="text"
      placeholder="Search files..."
      className="flex-1 p-2.5 bg-gray-900 rounded-lg outline-none focus:ring-0"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <div>

      <input
        type="file"
        id="uploadFile"
        className="hidden"
        onChange={(e) => uploadFile(e.target.files[0])}
      />

      <button
        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:opacity-90 transition"
        onClick={() => document.getElementById("uploadFile").click()}
      >
        Upload File
      </button>

    </div>

  </div>

</div>


      {/* Files */}
      <div>

        {files.length === 0 && (
          <p className="text-gray-400">
            No uploaded files
          </p>
        )}

        {files.filter(file =>
  file.originalName.toLowerCase().includes(search.toLowerCase())
).map(file => (

          <FileCard
            key={file._id}
            file={file}
            onDelete={deleteFile}
            onConvert={convertFile}
            onDownload={downloadFile}
            onRename={renameFile}
            onView={viewFile}
          />

        ))}

      </div>

      {/* Convert Modal */}
      {selectedFile && (
        <ConvertModal
          file={selectedFile}
          onClose={() => setSelectedFile(null)}
          refresh={fetchFiles}
        />
      )}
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