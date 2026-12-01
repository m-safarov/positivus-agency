import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "https://swagger-hub.vercel.app/api/team";
const savedKey = localStorage.getItem("teamWorkspace");
const workspaceKey = savedKey || crypto.randomUUID();
if (!savedKey) localStorage.setItem("teamWorkspace", workspaceKey);

const client = axios.create({ headers: { "X-Workspace-Key": workspaceKey } });

export async function getUsers() {
  const res = await client.get(API_URL);
  return res.data;
}

export async function getUser(id) {
  try {
    const res = await client.get(API_URL, { params: { id } });
    return res.data;
  } catch (error) {
    console.error(error);
  }
}

export async function searchUsers(text) {
  try {
    const res = await client.get(API_URL, {
      params: { search: text },
    });
    return res.data;
  } catch (error) {
    if (error.response?.status === 404) {
      return [];
    }
    console.error(error);
  }
}

export async function createUser(user) {
  try {
    const res = await client.post(API_URL, user);
    return res.data;
  } catch (error) {
    console.error(error);
  }
}

export async function updateUser(id, user) {
  try {
    const res = await client.put(API_URL, user, { params: { id } });
    return res.data;
  } catch (error) {
    console.error(error);
  }
}

export async function deleteUser(id) {
  try {
    const res = await client.delete(API_URL, { params: { id } });
    return res.data;
  } catch (error) {
    console.error(error);
  }
}
