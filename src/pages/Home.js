import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db, auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  

  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      const querySnapshot = await getDocs(collection(db, "events"));

      const eventList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setEvents(eventList);
    };

    fetchEvents();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    alert("Logged Out");
    navigate("/login");
  };

  const toggleFavorite = (eventId) => {
    if (favorites.includes(eventId)) {
      setFavorites(favorites.filter((id) => id !== eventId));
    } else {
      setFavorites([...favorites, eventId]);
    }
  };
const getCountdown = (eventDate) => {

  const eventTime =
    new Date(eventDate).getTime();

  const currentTime =
    new Date().getTime();

  const difference =
    eventTime - currentTime;

  if (difference <= 0) {
    return "Event Started 🎉";
  }

  const days =
    Math.floor(
      difference /
      (1000 * 60 * 60 * 24)
    );

  const hours =
    Math.floor(
      (difference %
        (1000 * 60 * 60 * 24)) /

      (1000 * 60 * 60)
    );

  const minutes =
    Math.floor(
      (difference %
        (1000 * 60 * 60)) /

      (1000 * 60)
    );

  return `${days}d ${hours}h ${minutes}m`;
};
  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "All" ? true : event.category === selectedCategory;

    const matchesSearch = event.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div
      style={{
        padding: "20px",
        background: darkMode ? "#0f0f0f" : "#f5f5f5",
        color: darkMode ? "white" : "black",
        minHeight: "100vh"
      }}
    >
      <div
        style={{
          height: "350px",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "20px",
          marginBottom: "30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: "50px",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.55)"
          }}
        />

        <div style={{ position: "relative", zIndex: 2, color: "white" }}>
          <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>
            Welcome to Show Booking 🎬
          </h1>

          <p style={{ fontSize: "20px", maxWidth: "600px" }}>
            Book concerts, movies, comedy shows, sports, and live events
            instantly.
          </p>
        </div>
      </div>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <button onClick={handleLogout} style={{ marginLeft: "10px" }}>
        Logout
      </button>

      <button
        onClick={() => navigate("/dashboard")}
        style={{ marginLeft: "10px" }}
      >
        My Bookings
      </button>

      <hr />

      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "12px",
          width: "300px",
          maxWidth: "90%",
          borderRadius: "10px",
          border: "none",
          marginBottom: "20px",
          fontSize: "16px"
        }}
      />

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setSelectedCategory("All")}>All</button>

        <button
          onClick={() => setSelectedCategory("Concert")}
          style={{ marginLeft: "10px" }}
        >
          Concerts
        </button>

        <button
          onClick={() => setSelectedCategory("Movie")}
          style={{ marginLeft: "10px" }}
        >
          Movies
        </button>

        <button
          onClick={() => setSelectedCategory("Comedy")}
          style={{ marginLeft: "10px" }}
        >
          Comedy
        </button>

        <button
          onClick={() => setSelectedCategory("Sports")}
          style={{ marginLeft: "10px" }}
        >
          Sports
        </button>
      </div>

      <h2>Trending Now 🔥</h2>

      <div
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "20px",
          paddingBottom: "20px",
          marginBottom: "30px"
        }}
      >
        {events.slice(0, 5).map((event) => (
          <div
            key={event.id}
            style={{
              minWidth: "280px",
              background: darkMode ? "#1a1a1a" : "white",
              color: darkMode ? "white" : "black",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0px 0px 15px rgba(255,255,255,0.1)"
            }}
          >
            <img
              src={event.image}
              alt={event.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover"
              }}
            />

            <div style={{ padding: "15px" }}>
              <h3>{event.title}</h3>
              <p>{event.category}</p>

              <button onClick={() => navigate(`/booking/${event.id}`)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2>All Events 🎟️</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px"
        }}
      >
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            style={{
              width: "320px",
              maxWidth: "90%",
              background: darkMode ? "#1a1a1a" : "white",
              color: darkMode ? "white" : "black",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0px 0px 15px rgba(255,255,255,0.1)",
              padding: "15px",
              marginBottom: "20px"
            }}
          >
            <img
              src={event.image}
              alt={event.title}
              width="100%"
              height="200"
              style={{
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h2>{event.title}</h2>
            <p>📅 {event.date}</p>
            <p>
  ⏳ {getCountdown(event.date)}
</p>
            <p>📍 {event.location}</p>
            <p>💰 ₹{event.price}</p>
            <p>🏷️ {event.category}</p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap"
              }}
            >
              <button
                onClick={() => toggleFavorite(event.id)}
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "22px",
                  cursor: "pointer"
                }}
              >
                {favorites.includes(event.id) ? "❤️" : "🤍"}
              </button>

              <button onClick={() => navigate(`/booking/${event.id}`)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}