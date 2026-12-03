import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
  return (
    <>
      <Navbar />

      <main className="container">
        <Outlet />
      </main>

      <footer className="footer">
        <p>Météo des villes — Projet React 2026</p>
      </footer>
    </>
  );
}

export default Layout;