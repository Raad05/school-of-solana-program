// Simple test file to verify Tailwind CSS is working
// You can delete this file once you confirm Tailwind is working

import React from "react";

export const TailwindTest: React.FC = () => {
  return (
    <div className="fixed top-4 right-4 z-50 bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-lg shadow-lg">
      <p className="text-sm font-bold">✅ Tailwind CSS is working!</p>
    </div>
  );
};

export default TailwindTest;
