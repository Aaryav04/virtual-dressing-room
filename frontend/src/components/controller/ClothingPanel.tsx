// src/components/controller/ClothingPanel.tsx
"use client";

import { useState, useEffect } from "react";
import axios from "axios";

interface ClothingItem {
  id: string;
  name: string;
  category: string;
  model_url: string;
}

interface ClothingPanelProps {
  sessionId: string; // We need the session ID to associate the try-on with the avatar
  onTryOn: (url: string) => void;
  isEnabled: boolean;
}

const ClothingPanel = ({ sessionId, onTryOn, isEnabled }: ClothingPanelProps) => {
  const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchClothing = async () => {
      try {
        const response = await axios.get("http://localhost:8000/clothing");
        setClothingItems(response.data.items);
      } catch (error) {
        console.error("Failed to fetch clothing items:", error);
        setMessage("Could not load clothing library.");
      }
    };
    fetchClothing();
  }, []);

  const handleTryOn = async (clothingId: string) => {
    if (!sessionId) {
      setMessage("Generate an avatar before trying on clothes.");
      return;
    }
    setIsLoading(true);
    setMessage("Applying clothing...");

    try {
      const response = await axios.post(
        `http://localhost:8000/try-on?session_id=${sessionId}&clothing_id=${clothingId}`
      );
      setMessage(response.data.message);
      const fullDressedAvatarUrl = `http://localhost:8000${response.data.dressed_avatar_url}`;
      onTryOn(fullDressedAvatarUrl);
    } catch (error) {
      setMessage("Virtual try-on failed.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`p-4 bg-gray-800/50 rounded-lg border border-gray-700 ${!isEnabled && "opacity-50"}`}>
      <h3 className="text-lg font-semibold mb-3">2. Dress Your Avatar</h3>
      <p className="text-sm text-gray-400 mb-4">Select an item to see it on your avatar.</p>
      
      {!isEnabled && (
          <p className="text-xs text-amber-400 mb-4">Please generate an avatar first.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {clothingItems.length > 0 ? (
          clothingItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTryOn(item.id)}
              disabled={isLoading || !isEnabled}
              className="p-3 bg-gray-700 rounded-md text-sm font-medium text-left hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="block text-white">{item.name}</span>
              <span className="block text-xs text-gray-400 capitalize">{item.category}</span>
            </button>
          ))
        ) : (
          <p className="text-sm text-gray-500 col-span-full">{message || "Loading clothing..."}</p>
        )}
      </div>
      {isLoading && <p className="text-sm mt-4 text-gray-300">{message}</p>}
    </div>
  );
};

export default ClothingPanel;
