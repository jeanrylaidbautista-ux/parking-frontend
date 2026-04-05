const BASE_URL = "http://localhost:8080/api/parking";

export const parkCar = async (plateNumber: string, areaId: number) => {
  const res = await fetch(`${BASE_URL}/park`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ plateNumber, areaId }),
  });

  if (!res.ok) throw new Error("Failed to park car");

  return res.json();
};

export const unparkCar = async (plateNumber: string) => {
  const res = await fetch(`${BASE_URL}/unpark`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ plateNumber }),
  });

  if (!res.ok) throw new Error("Failed to unpark car");

  return res.json();
};

export const getActiveSessions = async () => {
  const res = await fetch(`${BASE_URL}/active`);

  if (!res.ok) {
    const text = await res.text();
    console.error("ERROR:", text);
    throw new Error("Failed to fetch active sessions");
  }

  return res.json();
};