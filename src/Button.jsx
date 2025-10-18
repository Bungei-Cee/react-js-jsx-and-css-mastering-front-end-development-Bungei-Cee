export default function Button({ children, variant = "primary", onClick }) {
  const styles = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded",
    danger: "bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded",
  };

  return <button onClick={onClick} className={styles[variant]}>{children}</button>;
}
