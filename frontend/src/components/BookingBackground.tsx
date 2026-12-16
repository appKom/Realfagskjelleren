import blob from "../assets/blobs/blob.svg";
import blob2 from "../assets/blobs/blob2.svg";

type BackgroundProps = {
  blobPosition?: string;
  blob2Position?: string;
};

export default function BookingBackground({
  blobPosition = "top-0 right-0",
  blob2Position = "bottom-0 -left-96 origin-top-left rotate-270 translate-y-full",
}: BackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none"
    >
      <img
        src={blob}
        alt=""
        className={`absolute w-36 md:w-56 lg:w-64 ${blobPosition}`}
      />

      <img
        src={blob2}
        alt=""
        className={`absolute w-36 md:w-72 lg:w-auto ${blob2Position}`}
      />
    </div>
  );
}
