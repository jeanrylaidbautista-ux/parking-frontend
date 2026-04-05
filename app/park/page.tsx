"use client";

import { useState } from "react";
import { parkCar } from "@/services/parkingService";

export default function ParkPage() {
  const [plate, setPlate] = useState("");
  const [areaId, setAreaId] = useState("");

  const handleSubmit = async () => {
    try {
      await parkCar(plate, Number(areaId));
      alert("Car parked successfully!");
    } catch (err) {
      alert("Error parking car");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Park Car</h1>

      <input
        placeholder="Plate Number"
        value={plate}
        onChange={(e) => setPlate(e.target.value)}
        className="border p-2 block mb-2"
      />

      <input
        placeholder="Area ID"
        value={areaId}
        onChange={(e) => setAreaId(e.target.value)}
        className="border p-2 block mb-2"
      />

      <button onClick={handleSubmit} className="bg-blue-500 text-white p-2">
        Park
      </button>
    </div>
  );
}