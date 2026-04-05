"use client";

import { useEffect, useState } from "react";
import { getActiveSessions } from "@/services/parkingService";
import { ParkingSession } from "@/types/parking";

export default function ActivePage() {
  const [sessions, setSessions] = useState<ParkingSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();

    // Auto-refresh every 5 seconds
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getActiveSessions();
      setSessions(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load active sessions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Active Parking</h1>

      {loading ? (
        <p>Loading...</p>
      ) : sessions.length === 0 ? (
        <p>No active parking sessions</p>
      ) : (
        <table className="table-auto border mt-4 w-full">
          <thead>
            <tr>
              <th className="border px-4 py-2">Plate</th>
              <th className="border px-4 py-2">Area</th>
              <th className="border px-4 py-2">Slot</th>
              <th className="border px-4 py-2">Start Time</th>
              <th className="border px-4 py-2">Status</th>
            </tr>
          </thead>

          <tbody>
            {sessions.map((s, i) => (
              <tr key={i}>
                <td className="border px-4 py-2">{s.plateNumber}</td>
                <td className="border px-4 py-2">{s.areaId}</td>
                <td className="border px-4 py-2">{s.slotNumber}</td>

                <td className="border px-4 py-2">
                  {new Date(s.timeIn).toLocaleString()}
                </td>

                <td className="border px-4 py-2 text-green-500 font-semibold">
                  {s.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}