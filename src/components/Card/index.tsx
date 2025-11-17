export interface CardProps {
  title: string;
  image: string;
}
export function Card({ title, image }: CardProps) {
  return (
    <div
      className="
        relative max-w-md h-64 rounded-md overflow-hidden cursor-pointer
        shadow-lg transition-all duration-300
        hover:scale-[1.01] hover:shadow-2xl
      "
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-linear-to-t from-purple-950 to-transparent" />

      <div className="absolute bottom-4 left-4 text-white flex items-center justify-between w-[90%]">
        <span className="font-bold">{title}</span>
      </div>
    </div>
  );
}
