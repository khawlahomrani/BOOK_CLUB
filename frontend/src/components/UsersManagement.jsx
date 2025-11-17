/* UsersManagement.jsx */
import React, { useState, useEffect } from "react";
import "../styles/UsersManagement.css";
import axios from "axios";
import useLocalStorage from "../hooks/useLocalStorage";

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", birth: "", phone: "" });
  const [showForm, setShowForm] = useState(false);


  // 🔹 Fetch all users from backend
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert("Erreur lors du chargement des utilisateurs !");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔹 Add user by admin
  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) {
      alert("Nom et Email sont obligatoires !");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/users/add",
        {
          name: newUser.name,
          email: newUser.email,
          birth: newUser.birth,
          phone: newUser.phone,
          password: "1234", // mot de passe par défaut
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      alert("Utilisateur ajouté avec succès !");
      setShowForm(false);
      setNewUser({ name: "", email: "", birth: "", phone: "" });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Erreur lors de l'ajout de l'utilisateur !");
    }
  };

  // 🔹 Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression !");
    }
  };

  return (
    <div className="users-container full-page">
      <h2>👤 Gestion des Comptes</h2>

      <button className="ajout-button" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Fermer" : "➕ Ajouter un compte"}
      </button>

      {showForm && (
        <form className="add-form compact-form" onSubmit={handleAddUser}>
          <input
            type="text"
            placeholder="Nom complet"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Date de naissance"
            value={newUser.birth}
            onChange={(e) => setNewUser({ ...newUser, birth: e.target.value })}
          />
          <input
            type="text"
            placeholder="Téléphone"
            value={newUser.phone}
            onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
          />
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button type="submit" className="add-button">Ajouter</button>
            <button type="button" className="add-button" onClick={() => setShowForm(false)}>Fermer</button>
          </div>
        </form>
      )}

      <div className="table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Birth</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.birth || "-"}</td>
                <td>{user.phone || "-"}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(user._id)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
