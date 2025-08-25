import { atom } from "jotai";

export type User = { id:number; email:string; name:string };
export const userAtom = atom<User | null>(null);

export function loginLocal(token: string, user: User) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}
export function loadUser(): User | null {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
}
export function logoutLocal() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
