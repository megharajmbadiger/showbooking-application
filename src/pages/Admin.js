import { useEffect, useState } from "react";

import {
  addDoc,
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

import {
  db,
  auth
} from "../firebase";

import {
  useNavigate
} from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    if (
      auth.currentUser?.email !==
      "megharajmbadiger@gmail.com"
    ) {
      alert("Access Denied ❌");
      navigate("/home");
      return;
    }

    fetchEvents();
  }, [navigate]);

  const fetchEvents = async () => {
    const snapshot = await getDocs(
      collection(db, "events")
    );

    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    setEvents(list);
  };

  const clearForm = () => {
    setTitle("");
    setDate("");
    setLocation("");
    setPrice("");
    setImage("");
    setCategory("");
    setEditId(null);
  };

  const handleAdd = async () => {
    if (
      !title ||
      !date ||
      !location ||
      !price ||
      !image ||
      !category
    ) {
      alert("Fill all fields");
      return;
    }

    await addDoc(collection(db, "events"), {
      title,
      date,
      location,
      price,
      image,
      category
    });

    alert("Event Added 🎉");

    clearForm();
    fetchEvents();
  };

  const handleEdit = (event) => {
    setEditId(event.id);
    setTitle(event.title || "");
    setDate(event.date || "");
    setLocation(event.location || "");
    setPrice(event.price || "");
    setImage(event.image || "");
    setCategory(event.category || "");
  };

  const handleUpdate = async () => {
    if (!editId) {
      alert("No event selected");
      return;
    }

    await updateDoc(doc(db, "events", editId), {
      title,
      date,
      location,
      price,
      image,
      category
    });

    alert("Event Updated ✅");

    clearForm();
    fetchEvents();
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "events", id));

    alert("Event Deleted");

    fetchEvents();
  };

  const inputStyle = {
    padding: "12px",
    width: "300px",
    borderRadius: "10px",
    border: "none",
    fontSize: "16px",
    background: "white",
    color: "black",
    outline: "none"
  };

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
        backgroundImage:
          "url('https://wallpaperaccess.com/full/231401.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "white"
      }}
    >
      <h1>Admin Panel 👨‍💼</h1>

      <h2>
        {editId ? "Edit Event" : "Add Event"}
      </h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={inputStyle}
      />

      <br /><br />

      <input
        placeholder="Date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={inputStyle}
      />

      <br /><br />

      <input
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        style={inputStyle}
      />

      <br /><br />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={inputStyle}
      />

      <br /><br />

      <input
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        style={inputStyle}
      />

      <br /><br />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={inputStyle}
      />

      <br /><br />

      {editId ? (
        <>
          <button onClick={handleUpdate}>
            Update Event
          </button>

          <button
            onClick={clearForm}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </>
      ) : (
        <button onClick={handleAdd}>
          Add Event
        </button>
      )}

      <hr />

      <h2>All Events</h2>

      {events.map((event) => (
        <div
          key={event.id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "20px",
            width: "320px",
            background: "#1a1a1a",
            borderRadius: "10px",
            color: "white"
          }}
        >
          <img
            src={event.image}
            alt={event.title}
            width="100%"
            height="180"
            style={{
              objectFit: "cover",
              borderRadius: "10px"
            }}
          />

          <h3>{event.title}</h3>

          <p>📅 {event.date}</p>

          <p>📍 {event.location}</p>

          <p>💰 ₹{event.price}</p>

          <p>🏷️ {event.category}</p>
          <button
            onClick={() => handleEdit(event)}
            style={{
              background: "orange",
              color: "white",
              marginRight: "10px"
            }}
          >
            Edit
          </button>

          <button
            onClick={() => handleDelete(event.id)}
            style={{
              background: "red",
              color: "white"
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}