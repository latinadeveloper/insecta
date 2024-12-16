import React from "react";

const Collect: React.FC = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800">Add New Insect</h1>
      <form className="mt-4 space-y-4">
        <div>
          <label className="block text-gray-700">Species ID:</label>
          <input
            type="number"
            className="w-full px-4 py-2 border rounded-md"
            placeholder="Enter Species ID"
          />
        </div>
        <div>
          <label className="block text-gray-700">Collection ID:</label>
          <input
            type="number"
            className="w-full px-4 py-2 border rounded-md"
            placeholder="Enter Collection ID"
          />
        </div>
        <div>
          <label className="block text-gray-700">Location ID:</label>
          <input
            type="number"
            className="w-full px-4 py-2 border rounded-md"
            placeholder="Enter Location ID"
          />
        </div>
        <div>
          <label className="block text-gray-700">Collected At:</label>
          <input
            type="datetime-local"
            className="w-full px-4 py-2 border rounded-md"
          />
        </div>
        <div>
          <label className="block text-gray-700">Nickname:</label>
          <input
            type="text"
            className="w-full px-4 py-2 border rounded-md"
            placeholder="Optional Nickname"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md"
        >
          Add Insect
        </button>
      </form>
    </div>
  );
};

export default Collect;
