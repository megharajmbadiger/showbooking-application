import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Signup Successful");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage:
        "url('https://static.vecteezy.com/system/resources/previews/028/541/542/large_2x/popcorn-stand-cinema-shot-movie-theatre-popcorn-free-photo.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center"
    }}
  >

    <div
      style={{

        background: "#111",

        padding: "40px",

        borderRadius: "20px",

        width: "350px",

        boxShadow:
          "0px 0px 20px rgba(255,0,0,0.2)"
      }}
    >

      <h1
        style={{
          marginBottom: "30px",

          textAlign: "center",

          color: "white"
        }}
      >
        Create Account
      </h1>

      <input
        type="email"

        placeholder="Enter Email"

        onChange={(e) =>
          setEmail(e.target.value)
        }

        style={{

          width: "100%",

          padding: "15px",

          marginBottom: "20px",

          borderRadius: "10px",

          border: "none",

          background: "#222",

          color: "white"
        }}
      />

      <input
        type="password"

        placeholder="Enter Password"

        onChange={(e) =>
          setPassword(e.target.value)
        }

        style={{

          width: "100%",

          padding: "15px",

          marginBottom: "20px",

          borderRadius: "10px",

          border: "none",

          background: "#222",

          color: "white"
        }}
      />

      <button
        onClick={handleSignup}

        style={{

          width: "100%",

          padding: "15px",

          background: "red",

          color: "white",

          border: "none",

          borderRadius: "10px",

          fontWeight: "bold",

          cursor: "pointer"
        }}
      >
        Signup
      </button>

    </div>

  </div>
);
}