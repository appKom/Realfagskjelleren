import Background from "../components/BookingBackground";

export default function BookingInfoPage() {
  return (
    <section className="wrapper relative flex-1 flex flex-col items-center justify-center text-center">
      <Background />
      <div className="z-20 flex flex-col max-w-72 lg:max-w-xl gap-8 items-center">
        <h3 className="text-3xl/14 md:text-4xl/18 font-bold [-webkit-text-stroke:1px_currentColor] ">
          Booking av kjelleren
        </h3>
        <p className="text-lg">
          Realfagskjelleren har plass til 62 gjester. Fast prisen er på 2500 kr
          per booking og må betales senest 14 dager etter arrangementet. Alle
          gjester må ha fylt 18 år. Det pålegges også spybot på 300 kr per vask.
        </p>
        <p className="text-lg">
          For å legge inn en bookingforespørsel, fyll ut skjema nedenfor. Videre
          dialog knyttet til kontrakt og gjesteliste skjer over mail. Alle
          arrangementer må ha gjesteliste og sendes nærmere arrangement start.
        </p>
        <button className="bg-[#C94F14] w-fit px-4 py-3 rounded-xl border-[#B74711] border-2 cursor-pointer">
          Skjema for bookingforespørsel
        </button>
      </div>
    </section>
  );
}
