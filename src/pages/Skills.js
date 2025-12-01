const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Python", "JavaScript (ES6+)", "HTML5", "CSS3"],
      color: "blue"
    },
    {
      title: "Frontend",
      skills: ["React.js", "Tailwind CSS", "Responsive Design"],
      color: "green"
    },
    {
      title: "Backend",
      skills: ["Django", "Django REST Framework", "RESTful APIs", "JWT Authentication"],
      color: "purple"
    },
    {
      title: "Databases & Tools",
      skills: ["MySQL", "Firebase", "Git", "GitHub", "VS Code", "Postman"],
      color: "orange"
    }
  ];

  const strengths = [
    {
      title: "Quick Learner",
      description: "Rapidly adapt to new technologies and frameworks"
    },
    {
      title: "Problem Solver",
      description: "Analytical approach to debugging and complex challenges"
    },
    {
      title: "Clean Coding",
      description: "Focus on maintainable and scalable code architecture"
    },
    {
      title: "Team Collaboration",
      description: "Effective communication and teamwork in projects"
    }
  ];

  const colorMap = {
    blue: "bg-blue-100 text-blue-800",
    green: "bg-green-100 text-green-800",
    purple: "bg-purple-100 text-purple-800",
    orange: "bg-orange-100 text-orange-800"
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Technical Skills & Strengths</h1>
          <p className="text-lg text-gray-600">Technologies I use and strengths I bring to every project</p>
        </div>

        {/* Technical Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-4 py-2 rounded-full text-sm font-medium ${colorMap[category.color]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Strengths Section */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Personal Strengths</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {strengths.map((strength, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="bg-blue-100 p-3 rounded-full">
                  <span className="text-blue-600 font-bold text-lg">{index + 1}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg mb-2">{strength.title}</h4>
                  <p className="text-gray-600">{strength.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Highlights */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Key Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <span className="text-blue-600 font-bold">7+</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">RESTful APIs Built</h4>
                <p className="text-gray-600 text-sm">Secure APIs with Django REST Framework</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <span className="text-green-600 font-bold">15%</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Performance Improved</h4>
                <p className="text-gray-600 text-sm">Reduced data retrieval latency</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <span className="text-purple-600 font-bold">40%</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Booking Process Streamlined</h4>
                <p className="text-gray-600 text-sm">Multi-step reservation flow</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <span className="text-orange-600 font-bold">10%</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">Bug Reports Reduced</h4>
                <p className="text-gray-600 text-sm">Through code optimization</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;