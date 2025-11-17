import React, { useState } from "react";
import NavbarAdmin from "../components/NavbarAdmin";
import UsersManagement from "../components/UsersManagement";
import BooksManagement from "../components/BooksManagement";




export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("users");

  return (
    <div className="dashboard">
      {/* Navbar fixée */}
      <NavbarAdmin setActiveSection={setActiveSection} />

      {/* Contenu principal */}
      <main className="dashboard-content">
        {activeSection === "users" && <UsersManagement />}
        {activeSection === "books" && <BooksManagement />}
      </main>
    </div>
  );
}
