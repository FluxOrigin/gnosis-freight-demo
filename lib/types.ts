export type ContainerStatus = "IN_PORT" | "AT_SEA" | "CUSTOMS_HOLD" | "DELAYED" | "DELIVERED";

export interface Container {
  id: string;
  containerNo: string;
  vessel: string;
  port: string;
  eta: string;
  status: ContainerStatus;
  delayHours: number;
  lat: number;
  lon: number;
}
