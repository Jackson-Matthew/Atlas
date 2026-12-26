type PolaroidProps = {
  image: string;
  label: string;
  left: number;
  top: number;
  width: number;
  rotate: number;
};

export default function Polaroid({ image, label, left, top, width, rotate }: PolaroidProps) {
  return (
    <figure
      className="group absolute origin-top"
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: `${width}%`,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div className="origin-top rounded-sm bg-white
       p-2 shadow-lg motion-safe:group-hover:animate-sway">
        <img src={image} alt={label} className="aspect-[4/3] w-full object-cover" />
      </div>
    </figure>
  );
}