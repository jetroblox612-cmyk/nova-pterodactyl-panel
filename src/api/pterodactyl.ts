export type ServerSummary = {
  identifier: string;
  name: string;
  node: string;
  status: "running" | "offline" | "starting" | "stopping";
  ip: string;
  players: number;
  playerLimit: number;
  cpu: number;
  memory: number;
  memoryLimit: number;
  disk: number;
  diskLimit: number;
  uptime: string;
};

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";

const mockServer: ServerSummary = {
  identifier: "gs-ffm-01",
  name: "GS-FFM-01",
  node: "FiveM Server",
  status: "running",
  ip: "192.168.2.8:30120",
  players: 32,
  playerLimit: 64,
  cpu: 42,
  memory: 3.6,
  memoryLimit: 8,
  disk: 22,
  diskLimit: 50,
  uptime: "7d 14h 32m",
};

export async function getServerSummary(identifier: string): Promise<ServerSummary> {
  if (USE_MOCKS) {
    await new Promise((resolve) => setTimeout(resolve, 120));
    return { ...mockServer, identifier };
  }

  const response = await fetch(`/api/servers/${encodeURIComponent(identifier)}/summary`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`Server summary request failed (${response.status})`);
  }

  return response.json();
}

export async function sendPowerAction(
  identifier: string,
  action: "start" | "restart" | "stop"
): Promise<void> {
  if (USE_MOCKS) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return;
  }

  const response = await fetch(`/api/servers/${encodeURIComponent(identifier)}/power`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ signal: action }),
  });

  if (!response.ok) {
    throw new Error(`Power action failed (${response.status})`);
  }
}
