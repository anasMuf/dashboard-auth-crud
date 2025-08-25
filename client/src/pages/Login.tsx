import { useState }             from "react";
import { api }                  from "../lib/api";
import { useAtom }              from "jotai";
import { userAtom, loginLocal } from "../store/auth";
import { Button }               from "@/components/ui/button";
import { Input }                from "@/components/ui/input";
import { useNavigate }          from "react-router-dom";

export default function Login() {
  const [, setUser] = useAtom(userAtom);
  const nav = useNavigate();
  const [email, setEmail] = useState("admin@mail.com");
  const [password, setPassword] = useState("password");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      loginLocal(data.token, data.user);
      setUser(data.user);
      nav("/");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-3 border rounded-2xl p-6">
        <h1 className="text-xl font-semibold">Login</h1>
        <Input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <Input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <Button disabled={loading} type="submit">{loading ? "Loading..." : "Masuk"}</Button>
      </form>
    </div>
  );
}
