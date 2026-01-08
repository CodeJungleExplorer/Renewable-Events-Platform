import { useState } from "react";
import API from "../services/api";

export default function AddEvent() {
  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    date: "",
    location: "",
    image: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
console.log("TOKEN USED:", token);
    try {
      await API.post("/events", form, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      alert("Event added successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Error adding event");
    }
  };

  return (
    <div className="container">
      <h2>Add Event</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="category" placeholder="Category" onChange={handleChange} />
        <input name="date" type="date" onChange={handleChange} />
        <input name="location" placeholder="Location" onChange={handleChange} />
        <input name="image" placeholder="Image URL" onChange={handleChange} />
        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <br />
        <button>Add Event</button>
      </form>
    </div>
  );
}
