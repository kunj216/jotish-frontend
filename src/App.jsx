import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import List from "./pages/List";
import Details from "./pages/Details";
import PhotoResult from "./pages/PhotoResult";
import BarGraph from "./pages/BarGraph";
import PrivateRoute from "./components/PrivateRoute";
import MapPage from "./pages/MapPage";

function App() {
  return (
    <div className="relative min-h-screen bg-[#FFF8DC] overflow-hidden">

      {/* Soft Fade Overlay (for blending effect) */}
      {/* <div className="absolute left-0 top-0 h-full w-[55%] bg-gradient-to-r from-transparent via-[#FDE68A]/40 to-transparent pointer-events-none" /> */}

      {/* Main Content */}
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/list"
            element={
              <PrivateRoute>
                <List />
              </PrivateRoute>
            }
          />
          <Route
            path="/details"
            element={
              <PrivateRoute>
                <Details />
              </PrivateRoute>
            }
          />
          <Route
            path="/photo"
            element={
              <PrivateRoute>
                <PhotoResult />
              </PrivateRoute>
            }
          />
          <Route
            path="/graph"
            element={
              <PrivateRoute>
                <BarGraph />
              </PrivateRoute>
            }
          />
          <Route
            path="/map"
            element={
              <PrivateRoute>
                <MapPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
