// src/components/controller/Uploader.tsx
"use client";

import { useState, ChangeEvent } from "react";
import axios from "axios";

interface UploaderProps {
  onAvatarGenerated: (url: string) => void;
}

const Uploader = ({ onAvatarGenerated }: UploaderProps) => {
  const [files, setFiles] = useState<FileList | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [sessionId, setSessionId] = useState("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!files || files.length < 2 || files.length > 3) {
      setMessage("Please select 2 or 3 files to upload.");
      return;
    }
    setIsLoading(true);
    setMessage("Uploading images...");

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("files", files[i]);
    }

    try {
      const response = await axios.post("http://localhost:8000/upload-images/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setMessage(response.data.message);
      setSessionId(response.data.session_id);
    } catch (error) {
      setMessage("Image upload failed. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!sessionId) {
      setMessage("Please upload images first.");
      return;
    }
    setIsLoading(true);
    setMessage("Generating avatar... This may take a moment.");

    try {
      const response = await axios.post(`http://localhost:8000/generate-avatar/?session_id=${sessionId}`);
      setMessage(response.data.message);
      // The backend returns a relative URL, so we construct the full URL.
      const fullAvatarUrl = `http://localhost:8000${response.data.avatar_url}`;
      onAvatarGenerated(fullAvatarUrl);
    } catch (error) {
      setMessage("Avatar generation failed. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
      <h3 className="text-lg font-semibold mb-3">1. Create Your Avatar</h3>
      <p className="text-sm text-gray-400 mb-4">Upload 2-3 photos (front, side, back) for best results.</p>
      <input
        type="file"
        multiple
        accept="image/png, image/jpeg"
        onChange={handleFileChange}
        className="mb-4 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600"
      />
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={handleUpload}
          disabled={isLoading || !files}
          className="w-full sm:w-auto px-4 py-2 bg-gray-600 rounded-md text-sm font-medium hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Upload
        </button>
        <button
          onClick={handleGenerate}
          disabled={isLoading || !sessionId}
          className="w-full sm:w-auto px-4 py-2 bg-blue-600 rounded-md text-sm font-medium hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Generate Avatar
        </button>
      </div>
      {message && <p className="text-sm mt-4 text-gray-300">{message}</p>}
    </div>
  );
};

export default Uploader;
