import { QueryProvider, RouteProvider } from "@/shared";
import "@/app/index.css";
import "react-toastify/dist/ReactToastify.css";
import "@/app/toastify-overrides.css";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <QueryProvider>
      <RouteProvider />
      <ToastContainer
        position="top-right"
        theme="light"
        autoClose={4000}
        newestOnTop
        closeOnClick={false}
        pauseOnFocusLoss
        draggable={false}
      />
    </QueryProvider>
  );
}

export default App;
