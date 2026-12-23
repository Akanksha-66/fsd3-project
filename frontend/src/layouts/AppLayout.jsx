
import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />

      <div className="min-w-0 flex-1 flex flex-col">
        <Navbar />

        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 bg-white px-5 py-5 text-center">
          <p className="text-sm text-slate-500">
            Submitted By
          </p>

          <p className="mt-1 font-semibold text-slate-800">
            Akanksha Dixit
          </p>

          <p className="text-sm text-slate-500">
            Roll No: 2500320100117
          </p>
        </footer>
      </div>
    </div>
  );
}

export default AppLayout;
