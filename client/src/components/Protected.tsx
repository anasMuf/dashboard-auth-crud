import { useEffect } from "react";
import type { ReactNode } from "react";
import { useAtom }              from "jotai";
import { userAtom, loadUser }   from "../store/auth";
import { useNavigate }          from "react-router-dom";

export default function Protected({ children }: { children: ReactNode }) {
  const [user, setUser] = useAtom(userAtom);
  const nav = useNavigate();
  useEffect(() => {
    if (!user) {
      const u = loadUser();
      if (u) setUser(u);
      else nav("/login");
    }
  }, [user, setUser, nav]);
  return <>{children}</>;
}
