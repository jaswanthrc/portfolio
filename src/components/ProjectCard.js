export default function ProjectCard({ title, desc, tech, github, live, img }) {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">

      {/* Project Image */}
      {img && (
        <img
          src={img}
          alt={title}
          className="w-full h-48 object-cover hover:opacity-85 duration-200"
        />
      )}

      <div className="p-5">

        {/* Title */}
        <h3 className="text-2xl font-semibold text-teal-400">{title}</h3>

        {/* Description */}
        <p className="text-gray-300 mt-2 text-sm">{desc}</p>

        {/* Tech Stack */}
        <p className="text-teal-300 text-sm mt-2 opacity-90">
          <strong>Tech:</strong> {tech}
        </p>

        {/* Buttons */}
        <div className="mt-4 flex gap-4">
          <a
            href={github}
            className="px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 transition"
            target="_blank" rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href={live}
            className="px-4 py-2 border border-teal-400 rounded hover:bg-teal-400 hover:text-black transition"
            target="_blank" rel="noreferrer"
          >
            Live Demo
          </a>
        </div>

      </div>
    </div>
  );
}
