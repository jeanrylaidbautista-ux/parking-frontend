"use client";

import { useState } from "react";
import { unparkCar } from "@/services/parkingService";

export default function UnparkPage() {
  const [plate, setPlate] = useState("");

  const handleSubmit = async () => {
    try {
      await unparkCar(plate);
      alert("Car unparked successfully!");
    } catch (err) {
      alert("Error unparking car");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Unpark Car</h1>

      <input
        placeholder="Plate Number"
        value={plate}
        onChange={(e) => setPlate(e.target.value)}
        className="border p-2 block mb-2"
      />

      <button onClick={handleSubmit} className="bg-red-500 text-white p-2">
        Unpark
      </button>
    </div>
  );
}