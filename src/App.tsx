const Card = ({ title, image }: { title: string; image: string }) => {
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
};

function App() {
  return (
    <section className="px-6 py-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
      <Card
        title="Projeto #1"
        image="https://placehold.co/600x400?text=Projeto 1"
      />
      <Card
        title="Projeto #2"
        image="https://placehold.co/600x400?text=Projeto 2"
      />
      <Card
        title="Projeto #3"
        image="https://placehold.co/600x400?text=Projeto 3"
      />
      <Card
        title="Projeto #4"
        image="https://placehold.co/600x400?text=Projeto 4"
      />
    </div>
    </section>
  );
}

export default App;
