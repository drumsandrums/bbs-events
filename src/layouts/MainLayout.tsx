import Header from "../components/Header";
import MapContainer from "../components/MapContainer";
import EventDrawer from "../components/EventDrawer";
import BottomNavigation from "../components/BottomNavigation";

export default function MainLayout() {
  return (
    <div className="flex h-screen flex-col bg-slate-950 text-white">

      <Header />

      <main className="flex-1 overflow-hidden">
        <MapContainer />
      </main>

      <EventDrawer />

      <BottomNavigation />

    </div>
  );
}