import { apiRequest } from "./queryClient";

export async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { credentials: "include" });
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
  return await res.json();
}

export async function postJson<T>(url: string, data: unknown): Promise<T> {
  const res = await apiRequest("POST", url, data);
  return await res.json();
}

export async function putJson<T>(url: string, data: unknown): Promise<T> {
  const res = await apiRequest("PUT", url, data);
  return await res.json();
}

export async function deleteJson(url: string): Promise<void> {
  await apiRequest("DELETE", url);
}