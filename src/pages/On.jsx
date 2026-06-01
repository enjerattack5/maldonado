import { useState } from "react";
import { useNavigate } from "react-router";
import ApiUsuario from "../service/ApiUsuario";

export function On() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    try {
      const { data } = await ApiUsuario.login({ nombre, contraseña });
      localStorage.setItem("usuario", JSON.stringify(data.usuario));
      data.usuario.rol === "admin" ? navigate("/admin") : navigate("/home");
    } catch (err) {
      setError(err.response?.data?.message || "Error al conectar");
    }
  };

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <h1 style={styles.title}>Gourmet</h1>
        <p style={styles.subtitle}>Bienvenido de vuelta</p>

        <label style={styles.label}>Usuario</label>
        <input
          style={styles.input}
          type="text"
          placeholder="Tu usuario"
          value={nombre}
          onChange={e => setNombre(e.target.value)}
        />

        <label style={styles.label}>Contraseña</label>
        <input
          style={styles.input}
          type="password"
          placeholder="••••••••"
          value={contraseña}
          onChange={e => setContraseña(e.target.value)}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button style={styles.btn} onClick={handleLogin}>
          Iniciar sesión
        </button>

        <p style={styles.footer}>
          ¿No tienes cuenta?{" "}
          <span onClick={() => navigate("/n")} style={styles.link}>
            Regístrate aquí
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  bg: {
    minHeight: "100vh", display: "flex",
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#2a1a0a",
    backgroundImage: "linear-gradient(rgba(30,20,10,.65),rgba(30,20,10,.65))",
  },
  card: {
    background: "#fff", borderRadius: 18,
    padding: "2.5rem 2.2rem", width: "100%", maxWidth: 420,
    fontFamily: "Georgia, serif",
  },
  title: {
    fontFamily: "Georgia, serif", fontSize: "2.2rem",
    color: "#C0562A", textAlign: "center", margin: "0 0 .3rem",
  },
  subtitle: { textAlign: "center", color: "#888", marginBottom: "1.8rem", fontWeight: 300, fontFamily: "sans-serif" },
  label: { display: "block", fontWeight: 700, fontSize: ".9rem", marginBottom: ".4rem", color: "#2c2c2c", fontFamily: "sans-serif" },
  input: {
    width: "100%", padding: ".75rem 1rem", marginBottom: "1.2rem",
    border: "1.5px solid #e0ddd8", borderRadius: 10,
    fontSize: "1rem", boxSizing: "border-box", outline: "none", fontFamily: "sans-serif",
  },
  btn: {
    width: "100%", padding: ".9rem", background: "#C0562A",
    color: "#fff", border: "none", borderRadius: 50,
    fontSize: "1.05rem", fontWeight: 700, cursor: "pointer", fontFamily: "sans-serif",
  },
  error: { color: "#c0392b", fontSize: ".88rem", marginBottom: ".8rem", textAlign: "center", fontFamily: "sans-serif" },
  footer: { textAlign: "center", marginTop: "1.4rem", color: "#888", fontSize: ".9rem", fontFamily: "sans-serif" },
  link: { color: "#C0562A", fontWeight: 700, cursor: "pointer" },
};