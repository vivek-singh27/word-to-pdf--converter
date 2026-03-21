import React, { useState } from "react";
import { FaFileWord } from "react-icons/fa";
import axios from "axios";
function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [convert, setConvert] = useState("");
  const [downloadError, setDownloadError] = useState("");

  const handleFileChange = (e) => {
    // console.log(e.target.files[0]);
    setSelectedFile(e.target.files[0]);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      setConvert("Please select a file");
      return;
    }
    const formData = new FormData();
    formData.append("file", selectedFile);
    try {
      const response = await axios.post(
        "http://localhost:3000/convertFile",
        formData,
        {
          responseType: "blob",
        }
      );
      console.log(response.data);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      console.log(url);
      const link = document.createElement("a");
      console.log(link);
      link.href = url;
      console.log(link);
      link.setAttribute(
        "download",
        selectedFile.name.replace(/\.[^/.]+$/, "") + ".pdf"
      );
      console.log(link);
      document.body.appendChild(link);
      console.log(link);
      link.click();
      link.parentNode.removeChild(link);
      setSelectedFile(null);
      setDownloadError("");
      setConvert("File Converted Successfully");
    } catch (error) {
      console.log(error);
      if (error.response && error.response.status == 400) {
        setDownloadError("Error occurred: ", error.response.data.message);
      } else {
        setConvert("");
      }
    }
  };
  return (
    <>
      <div className="max-w-screen-2xl mx-auto container px-6 py-3 md:px-40 pt-20 flex-1">
        <div className="flex h-screen items-center justify-center">
          <div className="border-2 border-dashed px-4 py-2 md:px-8 md:py-6 border-green-500/50 rounded-2xl shadow-2xl bg-gradient-to-b from-slate-800 to-slate-900 hover:border-green-400 transition-all duration-300">
            <h1 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
              Convert Word to PDF Online
            </h1>
            <p className="text-gray-300 text-center mb-8">
              Easily convert Word documents to PDF format online, without having
              to install any software.
            </p>

            <div className="flex flex-col items-center space-y-6">
              <input
                type="file"
                accept=".doc,.docx"
                onChange={handleFileChange}
                className="hidden"
                id="FileInput"
              />
              <label
                htmlFor="FileInput"
                className="w-full flex items-center justify-center px-4 py-8 bg-gradient-to-r from-slate-700 to-slate-800 text-gray-300 rounded-xl shadow-lg cursor-pointer border border-green-500/30 hover:border-green-400 hover:from-slate-600 hover:to-slate-700 transition-all duration-300 transform hover:scale-105"
              >
                <FaFileWord className="text-5xl mr-4 text-green-400" />
                <span className="text-xl font-medium">
                  {selectedFile ? selectedFile.name : "Choose File"}
                </span>
              </label>
              <button
                onClick={handleSubmit}
                disabled={!selectedFile}
                className="text-white bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 disabled:from-slate-600 disabled:to-slate-500 disabled:pointer-events-none transition-all duration-300 font-bold px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 disabled:hover:scale-100 disabled:opacity-60"
              >
                Convert File
              </button>
              {convert && (
                <div className="text-green-400 text-center font-semibold text-lg bg-green-500/10 px-4 py-3 rounded-lg border border-green-500/30 w-full">
                  ✓ {convert}
                </div>
              )}
              {downloadError && (
                <div className="text-red-400 text-center font-semibold bg-red-500/10 px-4 py-3 rounded-lg border border-red-500/30 w-full">
                  ✗ {downloadError}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;