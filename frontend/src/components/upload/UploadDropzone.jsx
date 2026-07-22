import { useRef } from "react";

function UploadDropzone({ onFileSelect }) {
  const inputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];

    if (file) {
      onFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleBrowse = () => {
    inputRef.current.click();
  };

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onClick={handleBrowse}
      className="border-2 border-dashed border-yellow-500 rounded-2xl p-12 text-center cursor-pointer hover:bg-gray-800 transition"
    >
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        hidden
        onChange={handleChange}
      />

      <div className="text-6xl mb-4">🏏</div>

      <h2 className="text-2xl font-bold text-white">
        Drag & Drop Your Cricket Video
      </h2>

      <p className="text-gray-400 mt-3">
        or click anywhere to browse files
      </p>

      <p className="text-sm text-gray-500 mt-5">
        Supported: MP4, MOV
      </p>
    </div>
  );
}

export default UploadDropzone;
