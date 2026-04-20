import { useParams } from "react-router-dom";

export default function ProjectDetail() {
  const { id } = useParams();

  return (
    <div className="pt-32 px-6 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold">
        Project Case Study #{id}
      </h1>

      <p className="text-gray-400 mt-4">
        Full explanation: problem, solution, UI design, tech stack.
      </p>
    </div>
  );
}