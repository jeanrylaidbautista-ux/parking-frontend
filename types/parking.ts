export interface ParkingSession {
    plateNumber: string;
    areaId: number;
    slotNumber: string;
    status: string;
    timeIn: string;
    timeOut?: string;
  }