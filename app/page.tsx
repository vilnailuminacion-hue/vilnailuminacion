"use client";

import { useState } from "react";
import { productos } from "./productos";
const categorias = [
  "Todos",
  "Plafón cuadrado base",
  "Plafón cuadrado embutir",
  "Plafón redondo base",
  "Plafón redondo embutir",
];

export default function Home() {
  const estilos = `
@keyframes latido {
  0% { transform: scale(1); }
  50% { transform: scale(1.12); }
  100% { transform: scale(1); }
}
`;
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todos");
const [carrito, setCarrito] = useState<any[]>([]);
const [carritoAbierto, setCarritoAbierto] = useState(false);
const [hoverCarrito, setHoverCarrito] = useState(false);
const [hoverBoton, setHoverBoton] = useState("");
const [reboteCarrito, setReboteCarrito] = useState(false);
const [mostrarMensaje, setMostrarMensaje] = useState(false);
function agregarAlCarrito(producto: any) {
  setCarrito([...carrito, producto]);
  setReboteCarrito(true);
  setMostrarMensaje(true);
  setTimeout(() => {
    setReboteCarrito(false);
    setMostrarMensaje(false);
  }, 200);
}
function eliminarDelCarrito(indexAEliminar: number) {
  setCarrito(carrito.filter((_, index) => index !== indexAEliminar));
}
const total = carrito.reduce((suma, producto) => {
  const precioNumero = Number(producto.precio.replace("$", "").replace(".", ""));
  return suma + precioNumero;
}, 0);
const productosFiltrados =
  categoriaSeleccionada === "Todos"
    ? productos
    : productos.filter(
        (producto) => producto.categoria === categoriaSeleccionada
      );
  return (
    <>
    {mostrarMensaje && (
  <div
    style={{
      position: "fixed",
      top: "90px",
      right: "20px",
      background: "#22c55e",
      color: "white",
      padding: "12px 18px",
      borderRadius: "8px",
      fontWeight: "bold",
      zIndex: 2000,
      boxShadow: "0 4px 12px rgba(0,0,0,100)",
    }}
  >
    ✅ Producto agregado
  </div>
)}
<style>{estilos}</style>
    <main style={{ fontFamily: "Arial", background: "#f4f4f4", minHeight: "100vh" }}>
<header
  style={{
    background: "#111827",
    color: "white",
    padding: "12px 30px",
    display: "flex",
    alignItems: "center",
    gap: "20px",
    position: "sticky",
   top: "0",
   zIndex: 1000,
   boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
  }}
>
  <img
    src="/logo.png"
    alt="Vilna Iluminación"
    style={{
      height: "55px",
      width: "auto",
    }}
  />

<div
  onClick={() => setCarritoAbierto(true)}
  onMouseEnter={() => setHoverCarrito(true)}
onMouseLeave={() => setHoverCarrito(false)}
    style={{
      marginLeft: "auto",
      background: hoverCarrito ? "#f3f4f6" :"white",
      color: "#111827",
      padding: "10px 16px",
      borderRadius: "10px",
      fontWeight: "bold",
      cursor: "pointer",
    transform: reboteCarrito
  ? "scale(1.06)"
  : hoverCarrito
  ? "scale(1.03)"
  : "scale(1)",
boxShadow: hoverCarrito
  ? "0 8px 18px rgba(0,0,0,0.35)"
  : "0 2px 8px rgba(0,0,0,0.1)",
transition: "all 0.2s ease",
    }}
  >
    🛒 Carrito: {carrito.length}
  </div>
</header>

      <section style={{ padding: "50px 40px", textAlign: "center", background: "white" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "10px" }}>
          Iluminá tu casa o negocio
        </h2>
        <p style={{ fontSize: "18px", color: "#555" }}>
          Plafones, paneles y luces LED con envío a todo el país.
        </p>
        <button style={{
          marginTop: "20px",
          padding: "14px 24px",
          border: "none",
          borderRadius: "8px",
          background: "#facc15",
          fontWeight: "bold",
          cursor: "pointer"
        }}>
          Ver productos
        </button>
      </section>

      <section style={{ padding: "40px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          Productos destacados
        </h2>
<div style={{
          display: "flex",
          gap: "18px",
          justifyContent: "center",
          flexWrap: "wrap"
        }}>
          {productosFiltrados.map((producto) => (
            <div
              key={producto.nombre}
              style={{
                background: "white",
                width: "220px",
                borderRadius: "14px",
                padding: "15px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.12)"
              }}
            >
<img
  src={producto.imagen}
  alt="Plafón LED"
  style={{
    width: "100%",
    height: "180px",
    objectFit: "contain",
    background: "white",
    borderRadius: "10px",
    marginBottom: "15px"
  }}
/>
              <small style={{ color: "#777" }}>{producto.categoria}</small>
              <h3>{producto.nombre}</h3>
{producto.oferta ? (
  <div>
    <p
      style={{
        background: "#dc2626",
        color: "white",
        padding: "4px 8px",
        borderRadius: "6px",
        display: "inline-block",
        fontSize: "12px",
        fontWeight: "bold",
      }}
    >
      🔥 OFERTA
    </p>

    <p
      style={{
        textDecoration: "line-through",
        color: "#777",
        margin: "5px 0",
      }}
    >
      {producto.precio}
    </p>

    <p
      style={{
        fontSize: "22px",
        fontWeight: "bold",
        color: "#dc2626",
      }}
    >
      {producto.precioOferta}
    </p>
  </div>
) : (
  <p style={{ fontSize: "22px", fontWeight: "bold" }}>
    {producto.precio}
  </p>
)}
              <button
              onClick={() => agregarAlCarrito(producto)}
             onMouseEnter={() => setHoverBoton(producto.nombre)}
             onMouseLeave={() => setHoverBoton("")}
             style={{
                width: "100%",
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                background: "#111827",
                color: "white",
                cursor: "pointer",
                transform:
                hoverBoton === producto.nombre
    ? "translateY(-3px)"
    : "translateY(0)",

boxShadow:
  hoverBoton === producto.nombre
    ? "0 8px 18px rgba(0,0,0,0.25)"
    : "0 2px 6px rgba(0,0,0,0.1)",

transition: "all 0.2s ease",
              }}>
                Agregar al carrito
              </button>
            </div>
          ))}
        </div>
      </section>
{carritoAbierto && (
  <div
    style={{
      position: "fixed",
      top: 0,
      right: 0,
      width: "350px",
      height: "100%",
      background: "white",
      boxShadow: "-4px 0 15px rgba(0,0,0,0.2)",
      padding: "20px",
      zIndex: 1000,
      overflowY: "auto",
    }}
  >
    <button
      onClick={() => setCarritoAbierto(false)}
      style={{
        float: "right",
        border: "none",
        background: "none",
        fontSize: "16px",
        cursor: "pointer",
      }}
    >
      ✕
    </button>

    <h2>🛒 Carrito</h2>

{carrito.map((producto, index) => (
  <div
    key={index}
    style={{
      borderBottom: "1px solid #ddd",
      padding: "8px 0",
    }}
  >
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "55px 1fr 20px",
        justifyItems: "start",
        alignItems: "center",
        gap: "8px",
      }}
    >
      <img
  src={producto.imagen}
  alt={producto.nombre}
  style={{
    width: "50px",
    height: "50px",
    objectFit: "contain",
    borderRadius: "6px",
    background: "#f4f4f4",
  }}
/>
      <div
         style={{
          textAlign: "left",
         }}
     >
        <strong style={{ fontSize: "14px", lineHeight: "18px" }}>
          {producto.nombre}
        </strong>

        <div style={{ fontSize: "14px", marginTop: "4px" }}>
          {producto.precio}
        </div>
      </div>

      <button
        onClick={() => eliminarDelCarrito(index)}
        style={{
         border: "none",
          background: "transparent",
          color: "#666",
         cursor: "pointer",
         fontSize: "16px",
         fontWeight: "300",
         padding: "0",
         width: "20px",
         height: "20px",
       }}
      >
        ×
      </button>
    </div>
  </div>
))}
    <h3 style={{ marginTop: "20px" }}>
      Total: ${total.toLocaleString()}
    </h3>
<button
  onClick={async () => {
    const respuesta = await fetch("/api/crear-preferencia", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        carrito,
      }),
    });

   const data = await respuesta.json();

if (data.init_point) {
  window.location.href = data.init_point;
} else {
  alert("No se pudo crear el pago");
  console.log(data);
}
  }}
  style={{
        width: "100%",
        padding: "14px",
        background: "#009EE3",
        color: "white",
        border: "none",
        borderRadius: "8px",
        marginTop: "15px",
        cursor: "pointer",
      }}
    >
      Pagar online
    </button>
    <a
  href={`https://wa.me/5491169130945?text=${encodeURIComponent(
    `Hola, quiero hacer este pedido:\n\n${carrito
      .map(
        (producto) =>
          `- ${producto.nombre} - ${
            producto.oferta ? producto.precioOferta : producto.precio
          }`
      )
      .join("\n")}\n\nTotal: $${total.toLocaleString()}`
  )}`}
  target="_blank"
  style={{
    display: "block",
    width: "100%",
    padding: "14px",
    background: "#25D366",
    color: "white",
    borderRadius: "8px",
    marginTop: "10px",
    textAlign: "center",
    textDecoration: "none",
    boxSizing: "border-box",
    fontWeight: "bold",
  }}
>
  Enviar pedido por WhatsApp
</a> 
  </div>
)}
      <footer style={{
        background: "#111827",
        color: "white",
        textAlign: "center",
        padding: "20px"
      }}>
        © 2026 Vilna Iluminación
      </footer>
      <a
  href="https://wa.me/5491169130945"
  target="_blank"
  style={{
    position: "fixed",
    right: "30px",
    bottom: "30px",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    background: "#25D366",
    animation: "latido 1.6s infinite",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "30px",
    textDecoration: "none",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    zIndex: 999,
  }}
  >
<img
  src="/whatsapp.png"
  alt="WhatsApp"
  style={{
    width: "35px",
    height: "35px",
  }}
/>
</a>
    </main>
    </> 
  );
}