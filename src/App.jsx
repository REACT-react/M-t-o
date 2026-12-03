import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import CityDetails from "./pages/CityDetails";
import Favorites from "./pages/Favorites";
import Comparator from "./pages/Comparator";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />

        <Route
          path="ville/:name/:latitude/:longitude"
          element={<CityDetails />}
        />

        <Route path="favoris" element={<Favorites />} />
        <Route path="comparateur" element={<Comparator />} />
        <Route path="apropos" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;