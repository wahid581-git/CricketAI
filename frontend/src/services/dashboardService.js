import api from "./api";

export async function getDashboardOverview() {
  const response = await api.get("/dashboard/overview");
  return response.data;
}

export async function getWeeklyProgress() {
  const response = await api.get("/dashboard/weekly-progress");
  return response.data;
}
