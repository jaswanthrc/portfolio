import { Link } from 'react-router-dom';

const Home = () => {
  const interests = ['Web Development', 'UI/UX Design', 'New Tech Learning'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Hi, I'm <span className="text-blue-600">Jaswanth Vatambeti</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Full Stack Developer specializing in React & Django
          </p>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Passionate about building efficient, scalable applications with clean user interfaces 
            and robust backend logic.
          </p>
          
          {/* Interests */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {interests.map((interest, index) => (
              <span key={index} className="bg-white/80 backdrop-blur-sm text-gray-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm">
                {interest}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/projects" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition duration-200 transform hover:scale-105"
            >
              View My Projects
            </Link>
            <Link 
              to="/contact" 
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium py-3 px-8 rounded-lg transition duration-200"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">4+</div>
              <div className="text-gray-600">Full-Stack Projects</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-green-600 mb-2">7+</div>
              <div className="text-gray-600">REST APIs Built</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">91%</div>
              <div className="text-gray-600">Intermediate Score</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-orange-600 mb-2">15%</div>
              <div className="text-gray-600">Performance Improved</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;