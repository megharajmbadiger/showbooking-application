import { useEffect, useState } from "react";

import {
  collection,
  query,
  where,
  getDocs
} from "firebase/firestore";

import {
  db,
  auth
} from "../firebase";

import { QRCodeCanvas } from "qrcode.react";

export default function Dashboard() {

  const [bookings, setBookings] =
    useState([]);

  useEffect(() => {

    const fetchBookings = async () => {

      try {

        const q = query(
          collection(db, "bookings"),

          where(
            "userId",
            "==",
            auth.currentUser.uid
          )
        );

        const querySnapshot =
          await getDocs(q);

        const bookingList =
          querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));

        setBookings(bookingList);

      } catch (error) {

        console.log(error);
      }
    };

    fetchBookings();

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>My Tickets 🎟️</h1>

      {bookings.length === 0 ? (

        <p>No bookings yet</p>

      ) : (

        bookings.map((booking) => (

          <div
            key={booking.id}

            style={{

              border: "1px solid gray",

              borderRadius: "15px",

              padding: "20px",

              marginBottom: "20px",

              width: "320px",

              textAlign: "center"
            }}
          >

            <h2>
              Seat:
              {booking.seat}
            </h2>

            <p>
              Event ID:
              {booking.eventId}
            </p>

            <QRCodeCanvas
              value={`
                Event:
                ${booking.eventId}

                Seat:
                ${booking.seat}

                User:
                ${booking.userId}
              `}

              size={200}
            />

          </div>

        ))

      )}

    </div>
  );
}