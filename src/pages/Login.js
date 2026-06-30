import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
  
export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      alert("Login Successful");

      navigate("/home");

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
        "url('https://p.turbosquid.com/ts-thumb/2s/uqdk64/h3/r2/jpg/1684313954/1920x1080/fit_q87/a3ecd147b4fdf6273a398cb31e41166fe31ecec0/r2.jpg')",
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
        Login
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
        onClick={handleLogin}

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
        Login
      </button>

    </div>

  </div>
);
}