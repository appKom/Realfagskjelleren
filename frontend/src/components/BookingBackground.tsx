import blob from "../assets/blobs/blob.svg";
import blob2 from "../assets/blobs/blob2.svg";

export default function BookingBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none min-h-screen"
    >
      <img
        src={blob}
        alt=""
        className="absolute top-0 right-0 w-36 md:w-56 lg:w-64"
      />
      <img
        src={blob2}
        alt=""
        className="absolute bottom-0 -left-96 origin-top-left rotate-270 translate-y-full w-36 md:w-72 lg:w-auto"
      />
    </div>
  );
}
