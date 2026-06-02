export default function FailurePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial",
        background: "#f4f4f4",
        padding: "30px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "16px",
          textAlign: "center",
          boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
          maxWidth: "500px",
        }}
      >
        <h1>❌ Pago no completado</h1>
        <p>El pago fue cancelado o rechazado.</p>

        <a
          href="/"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "12px 20px",
            background: "#111827",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          Volver a la tienda
        </a>
      </div>
    </main>
  );
}