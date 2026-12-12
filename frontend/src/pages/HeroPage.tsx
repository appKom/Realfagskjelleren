export default function HeroPage() {
  return (
    <div className="wrapper relative flex-1 flex items-center justify-center text-center">
      <div className="background absolute inset-0 z-0 pointer-events-none">
        <img
          src="src/assets/blobs/blob.svg"
          alt=""
          className="absolute top-0 right-0 w-36 md:w-72 lg:w-auto"
        />
        <img
          src="src/assets/blobs/blob2.svg"
          alt=""
          className="w-36 md:w-72 lg:w-auto"
        />
      </div>
      <div className="content relative z-10 flex flex-col justify-center items-center mx-auto -translate-y-12 md:translate-y-0">
        <h1 className="text-6xl/13 md:text-9xl/17 max-w-60 md:max-w-88 font-bold [-webkit-text-stroke:2px_currentColor] ">
          For Studenter Av Studenter
        </h1>
        <p className="font-medium mb-5">
          Stedet for alle folka på realfagsbygget!
        </p>
        <p className="text-sm md:text-[1.1rem] max-h-36 max-w-72 md:max-w-124 font-medium">
          Realfagskjelleren er en av flere studentbarer som er å finne i
          “kjellerne” på Moholt studentby, som har som formål å skape et
          samlingssted og lavterskel sosialt tilbud for Trondheims studenter og
          holder åpent hver fredag
        </p>
        <button className="px-8 py-3 mt-10 bg-white rounded-xl text-[#FE710F] hover:cursor-pointer">
          Se tilgjengelighet
        </button>
      </div>
    </div>
  );
}
