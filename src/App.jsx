import Navbar from "./Navbar";
import Footer from "./Footer";
import ApiData from "./ApiData";
import TaskManager from "./TaskManager";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4">
        <TaskManager />
        <ApiData />
      </div>
      <Footer />
    </>
  );
}
