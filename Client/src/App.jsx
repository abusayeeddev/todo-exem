
import { Route, Routes } from "react-router-dom";

// Layout
import RootLayout from "./Componets/Layout/RootLayout";
import DashboardLayout from "./Componets/Layout/DashboardLayout";

// Authentication Pages
import Login from "./Componets/Page/Login";
import Signup from "./Componets/Page/SingUp";
import Verify from "./Componets/Page/Verify";

// Dashboard Pages
import Dashboard from "./Componets/Page/Dashboards";
import Users from "./Componets/Page/Users";
import Orders from "./Componets/Page/Orders";
import Analytics from "./Componets/Page/Analytics";
import Settings from "./Componets/Page/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* Authentication Pages */}
        <Route index element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="verify" element={<Verify />} />

        {/* Dashboard Pages */}
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="orders" element={<Orders />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
