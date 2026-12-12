import HeroBackground from "../components/HeroBackground";

export default function HeroPage() {
  return (
    <section className="wrapper relative flex-1 flex items-center justify-center text-center">
      <HeroBackground />
      <div className="content relative z-10 flex flex-col items-center -translate-y-12 md:translate-y-0">
        <h1 className="text-6xl/13 md:text-9xl/17 max-w-60 md:max-w-88 font-bold [-webkit-text-stroke:2px_currentColor] ">
          For Studenter Av Studenter
        </h1>
        <p className="font-medium mb-5">
          Stedet for alle folka på realfagsbygget!
        </p>
        <p className="text-sm md:text-[1.1rem] max-w-72 md:max-w-124 font-medium">
          Realfagskjelleren er en av flere studentbarer som er å finne i
          “kjellerne” på Moholt studentby, som har som formål å skape et
          samlingssted og lavterskel sosialt tilbud for Trondheims studenter og
          holder åpent hver fredag
        </p>
        <button className="px-8 py-3 mt-10 bg-white rounded-xl text-[#FE710F] cursor-pointer">
          Se tilgjengelighet
        </button>
      </div>
    </section>
  );
}
