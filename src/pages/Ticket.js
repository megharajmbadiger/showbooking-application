import { useRef } from "react";
import { useLocation } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Ticket() {
  const location = useLocation();
  const booking = location.state;
  const ticketRef = useRef();

  if (!booking) {
    return <h1 style={{ padding: "20px" }}>No Ticket Found</h1>;
  }

  const downloadTicket = async () => {
    const ticket = ticketRef.current;

    const canvas = await html2canvas(ticket, {
      scale: 2,
      useCORS: true
    });

    const imageData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = 210;
    const imageHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imageData, "PNG", 0, 10, pdfWidth, imageHeight);

    pdf.save("show-ticket.pdf");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "30px"
      }}
    >
      <div
        ref={ticketRef}
        style={{
          background: "#1a1a1a",
          padding: "30px",
          borderRadius: "20px",
          width: "360px",
          textAlign: "center",
          boxShadow: "0px 0px 25px rgba(255,255,255,0.15)"
        }}
      >
        <h1>🎟️ Show Ticket</h1>

        <hr />

        <h2>{booking.title}</h2>

        <p>📅 Date: {booking.date}</p>

        <p>📍 Location: {booking.location}</p>

        <p>💺 Seat: {booking.seat}</p>

        <p>💰 Price: ₹{booking.price}</p>

        <div
          style={{
            background: "white",
            padding: "15px",
            borderRadius: "12px",
            display: "inline-block",
            marginTop: "15px"
          }}
        >
          <QRCodeCanvas
            value={JSON.stringify(booking)}
            size={180}
            bgColor="#ffffff"
            fgColor="#000000"
            level="H"
          />
        </div>

        <p
          style={{
            marginTop: "20px",
            fontSize: "14px",
            opacity: 0.8
          }}
        >
          Please show this QR code at the venue entry.
        </p>
      </div>

      <button
        onClick={downloadTicket}
        style={{
          marginTop: "25px",
          padding: "12px 25px",
          borderRadius: "10px",
          border: "none",
          background: "#e50914",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        Download PDF Ticket
      </button>
    </div>
  );
}