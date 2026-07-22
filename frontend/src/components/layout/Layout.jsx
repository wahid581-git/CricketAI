import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#080B14]">

      <Sidebar />

      <main className="flex-1 lg:ml-0">

        <div className="p-8">

          <Topbar />

          <div className="mt-8">

            {children}

          </div>

        </div>

      </main>

    </div>
  );
}
