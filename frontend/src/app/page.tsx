// src/app/page.tsx
"use client";

import { useState } from "react";
import dynamic from 'next/dynamic';
import Uploader from "@/components/controller/Uploader";
import ClothingPanel from "@/components/controller/ClothingPanel";

// Dynamically import the ThreeScene component with SSR turned off.
const ThreeScene = dynamic(() => import('@/components/view/ThreeScene'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 h-full w-full flex justify-center items-center">
      <p className="text-gray-400">Loading 3D Viewer...</p>
    </div>
  ),
});

export default function Home() {
  // State to hold the URL of the avatar model to be displayed.
  // It defaults to a placeholder model.
  const [avatarUrl, setAvatarUrl] = useState("/models/avatar_default.glb");
  
  // State to hold the session ID from the backend.
  const [sessionId, setSessionId] = useState("");

  // This function is passed to the Uploader component.
  // It updates the session ID and avatar URL when a new avatar is "generated".
  const handleAvatarGenerated = (url: string) => {
    // Extract session ID from the URL for the clothing panel to use.
    // e.g., http://host/static/SESSION_ID_avatar.glb -> SESSION_ID
    const urlParts = url.split("/");
    const fileName = urlParts[urlParts.length - 1];
    const session = fileName.split("_")[0];
    
    setSessionId(session);
    setAvatarUrl(url);
  };

  // This function is passed to the ClothingPanel.
  // It updates the avatar URL to show the "dressed" model.
  const handleTryOn = (url: string) => {
    setAvatarUrl(url);
  };

  return (
    <main className="flex flex-col lg:flex-row h-screen bg-gray-900 text-white">
      {/* Left Panel: UI Controls */}
      <div className="w-full lg:w-[450px] p-4 lg:p-6 space-y-6 overflow-y-auto">
        <header>
          <h1 className="text-2xl font-bold">AI Virtual Dressing Room</h1>
          <p className="text-sm text-gray-400">
            Create a 3D avatar and try on clothes in real-time.
          </p>
        </header>

        <Uploader onAvatarGenerated={handleAvatarGenerated} />
        
        <ClothingPanel 
          sessionId={sessionId} 
          onTryOn={handleTryOn}
          isEnabled={!!sessionId} // The panel is enabled only after an avatar is generated
        />

        <footer className="text-center text-xs text-gray-500 pt-4">
          <p>A project scaffold by Gemini.</p>
          <p>Replace mock logic with real AI models to complete the project.</p>
        </footer>
      </div>

      {/* Right Panel: 3D Viewer */}
      <div className="flex-1 h-full w-full">
        <ThreeScene key={avatarUrl} avatarUrl={avatarUrl} />
      </div>
    </main>
  );
}
