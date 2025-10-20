export default function Button({ label="Click me", onClick, variant="primary" }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding:"10px 16px",
        borderRadius:8,
        border:"1px solid #ddd",
        background: variant==="primary" ? "#2563eb" : "#f3f4f6",
        color: variant==="primary" ? "#fff" : "#111"
      }}
    >
      {label}
    </button>
  );
}