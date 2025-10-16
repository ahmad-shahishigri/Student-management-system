"use client";

import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function StudentDashboard() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newStudent, setNewStudent] = useState({
    name: "",
    father_name: "",
    class: "",
    phone: "",
  });
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Fetch students
  const fetchStudents = async () => {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("id", { ascending: true });
    if (!error && data) setStudents(data);
    setLoading(false);
  };

  // ✅ Fetch on mount + realtime updates
  useEffect(() => {
  fetchStudents();
  const channel = supabase
    .channel("students-realtime")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "students" },
      () => fetchStudents()
    )
    .subscribe();

  // ✅ Proper cleanup
  return () => {
    supabase.removeChannel(channel);
  };
}, []);


  // ✅ Handle add student
  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    // Check for duplicate name
    const existing = students.find(
      (s) => s.name.toLowerCase() === newStudent.name.toLowerCase()
    );
    if (existing) {
      setMessage("⚠️ This student record already exists!");
      return;
    }

    const { error } = await supabase.from("students").insert([
      {
        name: newStudent.name,
        father_name: newStudent.father_name,
        class: newStudent.class,
        phone: newStudent.phone,
      },
    ]);

    if (error) {
      setMessage("❌ Error adding record: " + error.message);
    } else {
      setMessage("✅ Student added successfully!");
      setNewStudent({ name: "", father_name: "", class: "", phone: "" });
      fetchStudents();
    }
  };

  // ✅ Filter students by name
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <style>{`
        body {
          font-family: "Poppins", sans-serif;
          background: linear-gradient(135deg, #e0f2fe, #f0f9ff);
        }
        .container {
          max-width: 900px;
          margin: 2rem auto;
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          padding: 2rem;
        }
        h1 {
          text-align: center;
          color: green;
          background-color:blue;
          margin-bottom: 1rem;
        }
    
        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        .top-bar input {
          width: 60%;
          padding: 8px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          outline: none;
        }
        .top-bar button {
          background: linear-gradient(90deg, #2563eb, #1e40af);
          color: white;
          border: none;
          padding: 10px 16px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }
        .top-bar button:hover {
          background: linear-gradient(90deg, #1e3a8a, #1e40af);
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 1rem;
        }
        th, td {
          border: 1px solid #e2e8f0;
          padding: 10px;
          text-align: center;
        }
        th {
          background: #eff6ff;
          color: #1e40af;
        }
        tr:hover {
          background: #f9fafb;
        }
        .form-popup {
          margin-top: 1rem;
          background: #f8fafc;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }
        .form-popup input {
          width: 100%;
          padding: 10px;
          margin-bottom: 10px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          outline: none;
        }
        .submit-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 10px 16px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }
        .submit-btn:hover {
          background: #1e40af;
        }
        .message {
          text-align: center;
          margin-top: 10px;
          font-weight: 500;
        }
      `}</style>

      <div className="container">
        <h1>📚 Student Record Dashboard</h1>

        {/* 🔍 Search + Add Button */}
        <div className="top-bar">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? "Close Form ✖️" : "➕ Add Student"}
          </button>
        </div>

        {/* Add Form Popup */}
        {showForm && (
          <form onSubmit={handleAddStudent} className="form-popup">
            <input
              type="text"
              placeholder="Full Name"
              value={newStudent.name}
              onChange={(e) =>
                setNewStudent({ ...newStudent, name: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Father Name"
              value={newStudent.father_name}
              onChange={(e) =>
                setNewStudent({ ...newStudent, father_name: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Class"
              value={newStudent.class}
              onChange={(e) =>
                setNewStudent({ ...newStudent, class: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={newStudent.phone}
              onChange={(e) =>
                setNewStudent({ ...newStudent, phone: e.target.value })
              }
            />
            <button className="submit-btn" type="submit">
              Add Student
            </button>
            {message && (
              <p
                className="message"
                style={{
                  color: message.startsWith("✅")
                    ? "green"
                    : message.startsWith("⚠️")
                    ? "#ca8a04"
                    : "red",
                }}
              >
                {message}
              </p>
            )}
          </form>
        )}

        {/* Table Section */}
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Father Name</th>
                <th>Class</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((student, i) => (
                  <tr key={i}>
                    <td>{student.name}</td>
                    <td>{student.father_name}</td>
                    <td>{student.class}</td>
                    <td>{student.phone || "-"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>No record found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
