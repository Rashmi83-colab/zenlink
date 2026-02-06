import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [name, setName] = useState("Your Name");
  const [bio, setBio] = useState("A short bio about you...");
  const [link1, setLink1] = useState("https://github.com/");
  const [link2, setLink2] = useState("https://linkedin.com/");
  const [link3, setLink3] = useState("https://instagram.com/");

  const [message, setMessage] = useState("");

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.fontFamily = "Inter, sans-serif";
    document.body.style.background =
      "linear-gradient(135deg, #0f172a, #1e293b)";
  }, []);

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/profile", {
        name,
        bio,
        link1,
        link2,
        link3,
      });

      setMessage(res.data.message);
    } catch (error) {
      setMessage("Error: " + error.response?.data?.error);
    }
  };

  return (
    <div style={styles.container}>
      {/* LEFT FORM */}
      <div style={styles.left}>
        <h1 style={styles.heading}>ZenLink</h1>
        <p style={styles.subtext}>
          Premium Link-in-Bio Builder (Linktree Clone)
        </p>

        <label style={styles.label}>Name</label>
        <input
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />

        <label style={styles.label}>Bio</label>
        <textarea
          style={styles.textarea}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Enter bio"
        />

        <label style={styles.label}>Social Link 1</label>
        <input
          style={styles.input}
          value={link1}
          onChange={(e) => setLink1(e.target.value)}
          placeholder="Enter link"
        />

        <label style={styles.label}>Social Link 2</label>
        <input
          style={styles.input}
          value={link2}
          onChange={(e) => setLink2(e.target.value)}
          placeholder="Enter link"
        />

        <label style={styles.label}>Social Link 3</label>
        <input
          style={styles.input}
          value={link3}
          onChange={(e) => setLink3(e.target.value)}
          placeholder="Enter link"
        />

        <button style={styles.submitBtn} onClick={handleSubmit}>
          Save Profile
        </button>

        {message && <p style={styles.msg}>{message}</p>}
      </div>

      {/* RIGHT PREVIEW */}
      <div style={styles.right}>
        <div style={styles.mobile}>
          <div style={styles.profile}>
            <div style={styles.avatar}></div>
            <h2 style={styles.name}>{name}</h2>
            <p style={styles.bio}>{bio}</p>
          </div>

          <div style={styles.links}>
            <a href={link1} target="_blank" style={styles.button}>
              Social Link 1
            </a>
            <a href={link2} target="_blank" style={styles.button}>
              Social Link 2
            </a>
            <a href={link3} target="_blank" style={styles.button}>
              Social Link 3
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    color: "white",
  },

  left: {
    width: "50%",
    padding: "50px",
  },

  heading: {
    fontSize: "40px",
    fontWeight: "800",
    marginBottom: "10px",
    letterSpacing: "1px",
  },

  subtext: {
    fontSize: "16px",
    marginBottom: "30px",
    opacity: "0.8",
  },

  label: {
    display: "block",
    marginTop: "15px",
    marginBottom: "6px",
    fontSize: "14px",
    opacity: "0.8",
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "15px",
  },

  textarea: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "15px",
    minHeight: "80px",
  },

  submitBtn: {
    marginTop: "25px",
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    background: "linear-gradient(135deg, #38bdf8, #a855f7)",
    color: "white",
  },

  msg: {
    marginTop: "15px",
    fontSize: "14px",
    opacity: "0.9",
  },

  right: {
    width: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  mobile: {
    width: "320px",
    height: "600px",
    borderRadius: "30px",
    padding: "25px",
    background: "rgba(255, 255, 255, 0.12)",
    backdropFilter: "blur(15px)",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.5)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  profile: {
    textAlign: "center",
    marginTop: "20px",
  },

  avatar: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    margin: "auto",
    background: "linear-gradient(135deg, #38bdf8, #a855f7)",
  },

  name: {
    fontSize: "22px",
    fontWeight: "700",
    marginTop: "15px",
  },

  bio: {
    fontSize: "14px",
    opacity: "0.8",
    marginTop: "5px",
  },

  links: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "25px",
  },

  button: {
    textDecoration: "none",
    textAlign: "center",
    padding: "14px",
    borderRadius: "14px",
    fontSize: "15px",
    fontWeight: "600",
    color: "white",
    background: "rgba(255, 255, 255, 0.18)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.2)",
  },
};
