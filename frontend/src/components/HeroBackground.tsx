import blob from "../assets/blobs/blob.svg";
import blob2 from "../assets/blobs/blob2.svg";

export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none"
    >
      <img
        src={blob}
        alt=""
        className="absolute top-0 right-0 w-36 md:w-72 lg:w-auto"
      />
      <img src={blob2} alt="" className="w-36 md:w-72 lg:w-auto" />
    </div>
  );
}
