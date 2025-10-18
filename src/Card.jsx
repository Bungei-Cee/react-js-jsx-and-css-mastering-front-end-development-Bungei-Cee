export default function Card({ title, children }) {
  return (
    <div className="bg-white shadow-md p-4 rounded-lg border">
      <h2 className="text-lg font-bold mb-2">{title}</h2>
      {children}
    </div>
  );
}
