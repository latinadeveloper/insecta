// src/components/Collections.tsx
import React from "react";
import InsectList from "./InsectList";

const Collections: React.FC = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800">Collections</h1>
      <div className="mt-4">
        <InsectList />
      </div>
    </div>
  );
};

export default Collections;
