export default function Card({ title="Card", children }) {
  return (
    <div style={{ border:"1px solid #e5e7eb", borderRadius:12, padding:16 }}>
      <div style={{ fontWeight:600, marginBottom:8 }}>{title}</div>
      {children}
    </div>
  );
}
