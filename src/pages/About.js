const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Me</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                A motivated Full Stack Developer with a solid foundation in modern web technologies, 
                including React.js and Django. Passionate about building efficient, scalable applications 
                with clean user interfaces and robust backend logic.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Experience</h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-gray-800">Trainee | 3Edge Solutions</h4>
                      <p className="text-gray-600 text-sm">April 2025 – Present</p>
                      <ul className="text-gray-600 text-sm mt-2 space-y-1">
                        <li>• Developed React components improving code reusability</li>
                        <li>• Built 7+ secure RESTful APIs with Django</li>
                        <li>• Reduced data retrieval latency by 15%</li>
                      </ul>
                    </div>
                  </div>

                  {/* Strengths Section */}
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Strengths</h3>
                    <div className="flex flex-wrap gap-3">
                      {['Quick Learner', 'Problem Solver', 'Clean Coding Practices', 'Debugging Skills', 'Team Collaboration'].map((strength, index) => (
                        <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          {strength}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Education</h3>
                  <div className="space-y-4">
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-semibold text-gray-800">B.Tech, Computer Science and Engineering</h4>
                      <p className="text-gray-600 text-sm">Sree Venkateswara College of Engineering (SVCE)</p>
                      <p className="text-gray-600 text-sm">Graduated 2023 | GPA: 7.0/10</p>
                    </div>
                    
                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-semibold text-gray-800">Intermediate – Narayana Junior College</h4>
                      <p className="text-gray-600 text-sm">Percentage: 91%</p>
                    </div>
                    
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-gray-800">SSC – Champion EM School</h4>
                      <p className="text-gray-600 text-sm">Percentage: 75%</p>
                    </div>
                  </div>

                  {/* Interests Section */}
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Interests</h3>
                    <div className="flex flex-wrap gap-3">
                      {['Web Development', 'UI/UX Design', 'New Tech Learning'].map((interest, index) => (
                        <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;