import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { Items } from "./pages/Items";
import { Users } from "./pages/Users";
import { Analytics } from "./pages/Analytics";
import { Settings } from "./pages/Settings";
import Protected from "./components/Protected";
import { Toaster } from "@/components/ui/sonner";
import { DashboardLayout } from "./components/layout/DashboardLayout";

const qc = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login/>}/>
          <Route path="/" element={
            <Protected>
              <DashboardLayout>
                <Dashboard/>
              </DashboardLayout>
            </Protected>
          } />
          <Route path="/dashboard" element={
            <Protected>
              <DashboardLayout>
                <Dashboard/>
              </DashboardLayout>
            </Protected>
          } />
          <Route path="/items" element={
            <Protected>
              <DashboardLayout>
                <Items/>
              </DashboardLayout>
            </Protected>
          } />
          <Route path="/users" element={
            <Protected>
              <DashboardLayout>
                <Users/>
              </DashboardLayout>
            </Protected>
          } />
          <Route path="/analytics" element={
            <Protected>
              <DashboardLayout>
                <Analytics/>
              </DashboardLayout>
            </Protected>
          } />
          <Route path="/settings" element={
            <Protected>
              <DashboardLayout>
                <Settings/>
              </DashboardLayout>
            </Protected>
          } />
        </Routes>
        <Toaster richColors closeButton />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
