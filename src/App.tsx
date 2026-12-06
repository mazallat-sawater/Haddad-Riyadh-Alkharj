import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FloatingButtons from "./components/FloatingButtons";
import { ProtectedRoute } from "./components/ProtectedRoute";

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));

const FencingPage = lazy(() => import("./pages/FencingPage"));
const SawnterPage = lazy(() => import("./pages/SawnterPage"));
const SandwichPanelPage = lazy(() => import("./pages/SandwichPanelPage"));
const ShuttersPage = lazy(() => import("./pages/ShuttersPage"));
const CanopiesPage = lazy(() => import("./pages/CanopiesPage"));
const WarehousesDetailPage = lazy(() => import("./pages/WarehousesDetailPage"));
const CladdingPage = lazy(() => import("./pages/CladdingPage"));
const DoorsPage = lazy(() => import("./pages/DoorsPage"));
const LaserShuttersPage = lazy(() => import("./pages/LaserShuttersPage"));
const WoodCladdingPage = lazy(() => import("./pages/WoodCladdingPage"));

const PyramidalCanopiesPage = lazy(
  () => import("./pages/PyramidalCanopiesPage")
);
const GardenCanopiesPage = lazy(
  () => import("./pages/GardenCanopiesPage")
);
const PoolCanopiesPage = lazy(
  () => import("./pages/PoolCanopiesPage")
);
const FrenchCanopiesPage = lazy(
  () => import("./pages/FrenchCanopiesPage")
);

const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#f3f5f8]">
    <div className="text-center">
      <div className="w-14 h-14 border-4 border-[#f97316] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-lg text-[#64748b] font-semibold">
        جاري التحميل...
      </p>
    </div>
  </div>
);

const App = () => (
  <BrowserRouter basename="/Haddad-Riyadh-Alkharj">
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<Index />} />

        <Route path="/fencing-detail" element={<FencingPage />} />
        <Route path="/sawnter-detail" element={<SawnterPage />} />
        <Route path="/sandwich-panel-detail" element={<SandwichPanelPage />} />
        <Route path="/shutters-detail" element={<ShuttersPage />} />
        <Route path="/canopies-detail" element={<CanopiesPage />} />
        <Route path="/warehouses-detail" element={<WarehousesDetailPage />} />
        <Route path="/cladding-detail" element={<CladdingPage />} />
        <Route path="/doors-detail" element={<DoorsPage />} />
        <Route path="/LaserShutters-detail" element={<LaserShuttersPage />} />
        <Route path="/woodcladding-detail" element={<WoodCladdingPage />} />

        <Route
          path="/pyramidal-canopies-detail"
          element={<PyramidalCanopiesPage />}
        />
        <Route
          path="/garden-canopies-detail"
          element={<GardenCanopiesPage />}
        />
        <Route
          path="/pool-canopies-detail"
          element={<PoolCanopiesPage />}
        />
        <Route
          path="/french-canopies-detail"
          element={<FrenchCanopiesPage />}
        />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>

    <FloatingButtons />
  </BrowserRouter>
);

export default App;
