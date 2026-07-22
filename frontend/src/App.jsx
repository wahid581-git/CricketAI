import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Analysis from "./pages/Analysis";
import History from "./pages/History";
import Coach from "./pages/Coach";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Upload */}
        <Route
          path="/upload"
          element={
            <ProtectedRoute>
              <Layout>
                <Upload />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Analysis Report */}
        <Route
          path="/analysis/:id"
          element={
            <ProtectedRoute>
              <Layout>
                <Analysis />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* History */}
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <Layout>
                <History />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* AI Coach */}
        <Route
          path="/coach"
          element={
            <ProtectedRoute>
              <Layout>
                <Coach />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Layout>
                <Profile />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Practice Planner */}
        <Route
          path="/planner"
          element={
            <ProtectedRoute>
              <Layout>
                <div className="card p-8 text-center">
                  <h2 className="text-2xl font-bold text-white">Practice Planner</h2>
                  <p className="mt-2 text-slate-400">Coming Soon 🚀</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Progress */}
        <Route
          path="/progress"
          element={
            <ProtectedRoute>
              <Layout>
                <div className="card p-8 text-center">
                  <h2 className="text-2xl font-bold text-white">Progress Analytics</h2>
                  <p className="mt-2 text-slate-400">Coming Soon 🚀</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Leaderboard */}
        <Route
          path="/leaderboard"
          element={
            <ProtectedRoute>
              <Layout>
                <div className="card p-8 text-center">
                  <h2 className="text-2xl font-bold text-white">Leaderboard</h2>
                  <p className="mt-2 text-slate-400">Coming Soon 🚀</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Layout>
                <div className="card p-8 text-center">
                  <h2 className="text-2xl font-bold text-white">Settings</h2>
                  <p className="mt-2 text-slate-400">Coming Soon 🚀</p>
                </div>
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
