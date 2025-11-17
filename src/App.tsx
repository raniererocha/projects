import type { CardProps } from "./components/Card";
import { Header } from "./components/Header";
import { ProjectGrid } from "./components/ProjectGrid";

const PROJECTS: Array<CardProps & {id: string}> = [
  {
    id: crypto.randomUUID(),
    title: "Projeto #1",
    image: "https://placehold.co/600x400?text=Projeto 1",
  },
  {
    id: crypto.randomUUID(),
    title: "Projeto #2",
    image: "https://placehold.co/600x400?text=Projeto 2",
  },
  {
    id: crypto.randomUUID(),
    title: "Projeto #3",
    image: "https://placehold.co/600x400?text=Projeto 3",
  },
  {
    id: crypto.randomUUID(),
    title: "Projeto #4",
    image: "https://placehold.co/600x400?text=Projeto 4",
  },
];

function App() {
  return (
    <main className="px-6 py-4">
      <Header />
      <ProjectGrid projects={PROJECTS}/>
    </main>
  );
}

export default App;
