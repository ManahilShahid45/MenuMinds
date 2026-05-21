import { Navigate, Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "./components/Layout";
import Landing from "./components/Landing";
import ModulePage from "./components/ModulePage";
import AuthPage from "./components/AuthPage";
import Onboarding from "./components/Onboarding";
import { fetchApi } from "./services/api";

function mapObjectToItems(obj) {
  return Object.entries(obj).map(([key, value]) => {
    let displayValue = "";
    if (Array.isArray(value)) {
      displayValue = typeof value[0] === 'object' 
        ? `${value.length} data points recorded` 
        : value.join(", ");
    } else {
      displayValue = String(value);
    }
    return { title: key, value: displayValue };
  });
}

import AdminProfile from "./components/AdminProfile";
import MenuManager from "./components/MenuManager";
import OrderTracker from "./components/OrderTracker";
import RecipeManager from "./components/RecipeManager";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import RecommendationEngine from "./components/RecommendationEngine";
import ReportExporter from "./components/ReportExporter";
import KitchenDisplay from "./components/KitchenDisplay";
import InventoryManager from "./components/InventoryManager";
import StaffLeaderboard from "./components/StaffLeaderboard";

import DishPopularity from "./components/DishPopularity";

export default function App() {
  const [data, setData] = useState({});
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("menuminds_token"));
  const [lang, setLang] = useState(localStorage.getItem("menuminds_lang") || "en");

  const loadData = async () => {
    if (!token) return;
    const endpoints = [
      ["dashboard", "/dashboard"],
      ["menu", "/menu"],
      ["orders", "/orders"],
      ["popularity", "/popularity"],
      ["recipes", "/recipes"],
      ["recommendations", "/recommendations"],
      ["reports", "/reports"],
      ["inventory", "/inventory"],
      ["staff", "/staff"],
      ["forecast", "/forecast"]
    ];

    try {
      const entries = await Promise.all(endpoints.map(async ([k, p]) => [k, await fetchApi(p)]));
      setData(Object.fromEntries(entries));
      const profile = await fetchApi("/auth/profile");
      setUser(profile);
    } catch (err) {
      console.error("Data fetch failed", err);
    }
  };

  useEffect(() => {
    setData({}); // Clear data when switching users
    loadData();
    const handleStorage = () => {
      const newToken = localStorage.getItem("menuminds_token");
      const newLang = localStorage.getItem("menuminds_lang") || "en";
      if (newToken !== token) setToken(newToken);
      if (newLang !== lang) setLang(newLang);
    };
    window.addEventListener("storage", handleStorage);
    const interval = setInterval(handleStorage, 500);
    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, [token, lang]);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      
      {/* Protected App Routes */}
      <Route
        path="/app"
        element={token ? <Layout user={user} lang={lang} setLang={setLang} /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AnalyticsDashboard data={data.dashboard} forecast={data.forecast} />} />
        <Route path="menu" element={<MenuManager items={data.menu || []} onUpdate={loadData} />} />
        <Route path="orders" element={<OrderTracker items={data.orders || []} menu={data.menu || []} onUpdate={loadData} />} />
        <Route path="popularity" element={<DishPopularity />} />
        <Route path="recipes" element={<RecipeManager items={data.recipes || []} menu={data.menu || []} onUpdate={loadData} />} />
        <Route path="inventory" element={<InventoryManager />} />
        <Route path="staff" element={<StaffLeaderboard />} />
        <Route path="recommendations" element={<RecommendationEngine items={data.recommendations || []} />} />
        <Route path="reports" element={<ReportExporter data={data.reports} />} />
        <Route path="kitchen" element={<KitchenDisplay />} />
        <Route path="profile" element={<AdminProfile user={user} />} />
        <Route path="onboarding" element={<Onboarding onUpdate={loadData} />} />
        <Route path="*" element={<Navigate to="dashboard" replace />} />
      </Route>

      <Route path="/onboarding" element={<Navigate to="/app/onboarding" replace />} />
      <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />
      <Route path="/menu" element={<Navigate to="/app/menu" replace />} />
      <Route path="/orders" element={<Navigate to="/app/orders" replace />} />
      <Route path="/popularity" element={<Navigate to="/app/popularity" replace />} />
      <Route path="/recipes" element={<Navigate to="/app/recipes" replace />} />
      <Route path="/recommendations" element={<Navigate to="/app/recommendations" replace />} />
      <Route path="/reports" element={<Navigate to="/app/reports" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
