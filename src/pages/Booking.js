import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc
} from "firebase/firestore";

import {
  db,
  auth
} from "../firebase";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eventData, setEventData] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);

  const premiumSeats = [
    "P1", "P2", "P3", "P4",
    "P5", "P6", "P7", "P8",
    "P9", "P10", "P11", "P12",
    "P13", "P14", "P15", "P16"
  ];

  const reclinerSeats = [
    "R1", "R2", "R3", "R4",
    "R5", "R6", "R7", "R8"
  ];

  useEffect(() => {
    const fetchEvent = async () => {
      const docRef = doc(db, "events", id);
      const snapshot = await getDoc(docRef);

      if (snapshot.exists()) {
        setEventData(snapshot.data());
      }
    };

    const fetchBookedSeats = async () => {
      const q = query(
        collection(db, "bookings"),
        where("eventId", "==", id)
      );

      const querySnapshot = await getDocs(q);

      const booked = [];

      querySnapshot.docs.forEach((doc) => {
        const data = doc.data();

        if (data.seats) {
          booked.push(...data.seats);
        } else if (data.seat) {
          booked.push(data.seat);
        }
      });

      setBookedSeats(booked);
    };

    fetchEvent();
    fetchBookedSeats();
  }, [id]);

  const category =
    eventData?.category?.toLowerCase() || "";

  const isSports = category === "sports";
  const isConcert = category === "concert";

  const getSeatPrice = (seat) => {
    const basePrice = Number(eventData?.price) || 300;

    if (seat.startsWith("VIP")) {
      return basePrice * 2;
    }

    if (seat.startsWith("P")) {
      return Math.round(basePrice * 1.3);
    }

    if (seat.startsWith("R")) {
      return Math.round(basePrice * 1.6);
    }

    return basePrice;
  };

  const totalPrice = isConcert
    ? Number(eventData?.price) || 300
    : selectedSeats.reduce(
        (total, seat) => total + getSeatPrice(seat),
        0
      );

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) {
      return;
    }

    if (selectedSeats.includes(seat)) {
      setSelectedSeats(
        selectedSeats.filter((s) => s !== seat)
      );
    } else {
      setSelectedSeats([
        ...selectedSeats,
        seat
      ]);
    }
  };

  const handleBooking = async () => {
    if (!isConcert && selectedSeats.length === 0) {
      alert("Please select at least one seat");
      return;
    }

    const finalSeats = isConcert
      ? ["Standing Area"]
      : selectedSeats;

    try {
      await addDoc(collection(db, "bookings"), {
        eventId: id,
        seats: finalSeats,
        seat: finalSeats.join(", "),
        userId: auth.currentUser.uid,
        totalPrice,
        bookedAt: new Date()
      });

      alert("Booking Successful 🎉");

      if (!isConcert) {
        setBookedSeats([
          ...bookedSeats,
          ...selectedSeats
        ]);
      }

      navigate("/ticket", {
        state: {
          title: eventData?.title || "Show Event",
          date: eventData?.date || "Coming Soon",
          location: eventData?.location || "Bangalore",
          seat: finalSeats.join(", "),
          price: totalPrice
        }
      });

    } catch (error) {
      alert(error.message);
    }
  };

  const getBookingTitle = () => {
    if (category === "sports") return "Sports Stadium Booking 🏟️";
    if (category === "concert") return "Concert Booking 🎵";
    if (category === "comedy") return "Comedy Show Booking 😂";
    return "";
  };

  const getVenueLabel = () => {
    if (category === "movie") return "ALL EYES THIS WAY PLEASE";
    return "STAGE 🎤";
  };

  const renderSeatButton = (seat, color) => {
    const isBooked = bookedSeats.includes(seat);
    const isSelected = selectedSeats.includes(seat);

    return (
      <button
        key={seat}
        disabled={isBooked}
        onClick={() => toggleSeat(seat)}
        style={{
          background: isBooked
            ? "red"
            : isSelected
            ? "green"
            : color,
          color: "white",
          border: "1px solid white",
          cursor: isBooked ? "not-allowed" : "pointer",
          fontWeight: "bold",
          fontSize: "12px"
        }}
      >
        {seat}
      </button>
    );
  };

  const renderSeats = (seatArray, type, columns) => {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, 90px)`,
          gap: "12px",
          marginBottom: "20px",
          justifyContent: "center"
        }}
      >
        {seatArray.map((seat) => {
          const color =
            type === "premium"
              ? "#f39c12"
              : type === "recliner"
              ? "#9b59b6"
              : "#3498db";

          return renderSeatButton(seat, color);
        })}
      </div>
    );
  };

  const renderSportsStadium = () => {
    const normalSeats = Array.from(
      { length: 60 },
      (_, i) => `N${i + 1}`
    );

    const premiumSportsSeats = Array.from(
      { length: 24 },
      (_, i) => `P${i + 1}`
    );

    const vipSeats = Array.from(
      { length: 12 },
      (_, i) => `VIP${i + 1}`
    );

    const placeCircleSeat = (
      seat,
      index,
      total,
      radiusX,
      radiusY,
      color,
      width,
      height
    ) => {
      const angle =
        (index / total) * 2 * Math.PI - Math.PI / 2;

      const x = radiusX * Math.cos(angle);
      const y = radiusY * Math.sin(angle);

      const isBooked = bookedSeats.includes(seat);
      const isSelected = selectedSeats.includes(seat);

      return (
        <button
          key={seat}
          disabled={isBooked}
          onClick={() => toggleSeat(seat)}
          style={{
            position: "absolute",
            left: `calc(50% + ${x}px - ${width / 2}px)`,
            top: `calc(50% + ${y}px - ${height / 2}px)`,
            width: `${width}px`,
            height: `${height}px`,
            borderRadius: "8px",
            border: "2px solid white",
            transform: `rotate(${angle + Math.PI / 2}rad)`,
            background: isBooked
              ? "red"
              : isSelected
              ? "green"
              : color,
            color: "white",
            fontSize: "11px",
            fontWeight: "bold",
            cursor: isBooked ? "not-allowed" : "pointer"
          }}
        >
          {seat}
        </button>
      );
    };

    return (
      <div
        style={{
          width: "850px",
          maxWidth: "95vw",
          height: "720px",
          position: "relative",
          marginBottom: "40px",
          background: "#e5e5e5",
          borderRadius: "50%",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "35px",
            borderRadius: "50%",
            background: "#cfcfcf"
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: "115px",
            borderRadius: "50%",
            background: "#f7f7f7"
          }}
        />

        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: "360px",
            height: "300px",
            transform: "translate(-50%, -50%)",
            background: "#147a2e",
            borderRadius: "50%",
            border: "12px solid white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "white",
            fontSize: "32px",
            fontWeight: "bold"
          }}
        >
          GROUND
        </div>

        {normalSeats.map((seat, index) =>
          placeCircleSeat(
            seat,
            index,
            normalSeats.length,
            360,
            300,
            "#00a8e8",
            58,
            42
          )
        )}

        {premiumSportsSeats.map((seat, index) =>
          placeCircleSeat(
            seat,
            index,
            premiumSportsSeats.length,
            275,
            220,
            "#f39c12",
            52,
            38
          )
        )}

        {vipSeats.map((seat, index) =>
          placeCircleSeat(
            seat,
            index,
            vipSeats.length,
            205,
            155,
            "#e84393",
            58,
            36
          )
        )}
      </div>
    );
  };

  const renderConcertView = () => {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "40px",
          marginBottom: "40px",
          background: "#1a1a1a",
          padding: "40px",
          borderRadius: "20px",
          width: "80%",
          maxWidth: "700px"
        }}
      >
        <h1 style={{ fontSize: "70px" }}>🎤</h1>
        <h2>LIVE CONCERT STAGE</h2>
        <p>Standing Area • No Seat Selection</p>
      </div>
    );
  };

  const renderTheaterView = () => {
    return (
      <>
        <div
          style={{
            background: "#ddd",
            padding: "20px",
            textAlign: "center",
            marginBottom: "40px",
            borderRadius: "50px",
            fontWeight: "bold",
            fontSize: "20px",
            width: "70%",
            color: "black"
          }}
        >
          {getVenueLabel()}
        </div>

        <h2>Normal Seats - ₹{Number(eventData?.price) || 300}</h2>

        {renderSeats(
          [
            "A1", "A2", "A3", "A4", "A5", "A6",
            "B1", "B2", "B3", "B4", "B5", "B6",
            "C1", "C2", "C3", "C4", "C5", "C6",
            "D1", "D2", "D3", "D4", "D5", "D6"
          ],
          "normal",
          6
        )}

        <h2>
          Premium Seats ⭐ - ₹
          {Math.round((Number(eventData?.price) || 300) * 1.3)}
        </h2>

        {renderSeats(
          premiumSeats,
          "premium",
          4
        )}

        <h2>
          Recliner Seats 🛋️ - ₹
          {Math.round((Number(eventData?.price) || 300) * 1.6)}
        </h2>

        {renderSeats(
          reclinerSeats,
          "recliner",
          4
        )}
      </>
    );
  };

  return (
    <div
      style={{
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "#111",
        color: "white",
        minHeight: "100vh"
      }}
    >
      <h1>{getBookingTitle()}</h1>

      {isSports
        ? renderSportsStadium()
        : isConcert
        ? renderConcertView()
        : renderTheaterView()}

      <h2>
        Selected Seats:
        {isConcert
          ? " Standing Area"
          : selectedSeats.length > 0
          ? ` ${selectedSeats.join(", ")}`
          : " None"}
      </h2>

      <h2>
        Total Price: ₹{totalPrice}
      </h2>

      <button
        onClick={handleBooking}
        style={{
          padding: "15px 30px",
          fontSize: "18px",
          border: "none",
          borderRadius: "10px",
          background: "#e50914",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
          marginTop: "20px"
        }}
      >
        Confirm Booking
      </button>
    </div>
  );
}