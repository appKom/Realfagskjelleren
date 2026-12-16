import { Users, House, FileText } from "lucide-react";
import BookingBackground from "../components/BookingBackground";
import SettingsCard from "../components/SettingsCard";

const settingsCards = [
  {
    icon: Users,
    title: "Kjellerkontakter",
    description:
      "Rediger og se informasjon om nåværende og tidligere kjellerkontakter",
  },
  {
    icon: House,
    title: "Lokale",
    description: "Se og rediger bilder av kjelleren",
  },
  {
    icon: FileText,
    title: "Bookingforespørsler",
    description: "Se og rediger regler for booking av kjelleren",
  },
];

export default function AdminPage() {
  return (
    <section className="relative isolate max-h-screen">
      <BookingBackground
        blobPosition="-top-16 right-0"
        blob2Position="top-full -left-96 origin-top-left rotate-270 translate-y-24"
      />
      <div className="relative flex flex-col h-160 items-center justify-center">
        <div className="relative z-10 max-w-7xl px-5">
          <div>
            <h2 className="font-bold ">Velkommen Åge!</h2>
            <p>Administrasjonspanel for Realfagskjelleren</p>
          </div>

          <div className="mt-8 flex gap-5">
            {settingsCards.map(({ icon, title, description }) => (
              <SettingsCard
                key={title}
                icon={icon}
                title={title}
                description={description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
