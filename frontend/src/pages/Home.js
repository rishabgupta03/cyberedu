
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaBuilding, FaUsers, FaEnvelopeOpenText, FaLock, FaUnlock } from "react-icons/fa";
import TestimonialSlider from '../components/TestimonialSlider';

const Home = () => {
  const { user } = useAuth();

  const features = [
    { name: "Phishing Awareness", path: "/phishing-awareness", description: "Learn to identify and respond to phishing attempts." },
    { name: "Cryptographic Key Management", path: "/cryptographic-management", description: "Manage encryption keys securely to protect your data.", comingSoon: true },
    { name: "Password Security", path: "/password-security", description: "Evaluate and strengthen your passwords." },
    { name: "Security Analysis", path: "/security-analysis", description: "Analyze security posture with advanced tools." },
    { name: "Secure File Handling", path: "/secure-file-handling", description: "Handle files securely to prevent breaches." },
    { name: "Certification Program", path: "/certification-program", description: "Earn recognized certifications in cybersecurity.", comingSoon: true },
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Hero Section */}
      <div
        className="text-center py-20 bg-cover bg-center"
        style={{ backgroundImage: "url('https://img.freepik.com/free-photo/computer-hacker-hooded-shirt-typing-software-algorithms-stealing-data-from-computer-network-laptop_637285-147.jpg?ga=GA1.1.1964954195.1745885869&semt=ais_hybrid&w=740')" }}
      >
        <h1 className="text-5xl font-bold">
          Master Cybersecurity <span className="text-blue-500">Skills</span>
        </h1>
        <p className="mt-4 text-gray-400">
          Comprehensive cybersecurity education with hands-on learning experiences
        </p>
        <p className="text-gray-400">
          interactive simulations, and industry-recognized certifications.
        </p>
        <div className="mt-6">
          <Link to="/signup" className="bg-blue-500 px-6 py-2 rounded text-white mr-4">
            Get Started
          </Link>
          <Link to="/" className="border px-6 py-2 rounded border-white">
            Learn More
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="text-center mt-10">
        <h2 className="text-3xl font-semibold">Platform Features</h2>
        <div className="grid grid-cols-3 gap-6 p-10">
          {features.map((feature, idx) => (
            <div key={idx} className="relative">
              <Link
                to={user && !feature.comingSoon ? feature.path : "#"}
                className={`bg-gray-800 p-6 rounded-lg flex flex-col items-center justify-center transition hover:bg-gray-700 ${
                  !user || feature.comingSoon ? "opacity-50 cursor-not-allowed" : ""
                }`}
                onClick={(e) => {
                  if (!user) {
                    e.preventDefault();
                    alert("Please login to access this feature.");
                  } else if (feature.comingSoon) {
                    e.preventDefault();
                    alert("This feature is coming soon!");
                  }
                }}
              >
                <div className="text-2xl mb-2">
                  {!user || feature.comingSoon ? <FaLock className="text-red-500" /> : <FaUnlock className="text-green-400" />}
                </div>
                <h3 className="text-lg font-semibold">{feature.name}</h3>
                <p className="text-sm mt-2 text-gray-400">{feature.description}</p>
                {feature.comingSoon && <span className="text-xs text-yellow-500 mt-1">Coming Soon</span>}
              </Link>
            </div>
          ))}
        </div>
      </div>

            {/* Statistics Section */}
            <div className="bg-blue-900 text-white py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center px-4">
          <div>
            <FaBuilding className="text-5xl mx-auto mb-4" />
            <h3 className="text-4xl font-bold">70k</h3>
            <p className="mt-2 text-lg">
              <strong>Nearly 70,000 organizations</strong> rely on KnowBe4 so employees remain vigilant of social engineering
            </p>
          </div>
          <div>
            <FaUsers className="text-5xl mx-auto mb-4" />
            <h3 className="text-4xl font-bold">50m+</h3>
            <p className="mt-2 text-lg">
              50 million plus users everyday engage with the KnowBe4 platform to stay protected from bad actors
            </p>
          </div>
          <div>
            <FaEnvelopeOpenText className="text-5xl mx-auto mb-4" />
            <h3 className="text-4xl font-bold">17m+</h3>
            <p className="mt-2 text-lg">
              17 million email messages quarantined as malicious by PhishER Plus
            </p>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="mt-10">
        <TestimonialSlider />
      </div>

      {/* News Section */}
      <div className="w-full bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Latest CyberEdu Insights, Trends and Security News
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <a href="/blog/compliance-updates" className="group h-full flex flex-col p-8 rounded-xl backdrop-blur-sm bg-gray-700/30 border border-gray-600/30 hover:bg-gray-700/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-gray-900/30">
              <span className="text-sm text-gray-300">April 07, 2025</span>
              <h3 className="text-xl font-semibold text-white mt-3 mb-4 group-hover:text-blue-400">
                Your KnowBe4 Compliance Plus Fresh Content Updates from March 2025
              </h3>
              <p className="text-gray-300 flex-grow">
                Check out the March updates in Compliance Plus so you can stay on top of featured compliance training content. Popcom Training – Your Workstation ...
              </p>
            </a>

            <a href="/blog/smishing-attacks" className="group h-full flex flex-col p-8 rounded-xl backdrop-blur-sm bg-gray-700/30 border border-gray-600/30 hover:bg-gray-700/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-gray-900/30">
              <span className="text-sm text-gray-300">April 07, 2025</span>
              <h3 className="text-xl font-semibold text-white mt-3 mb-4 group-hover:text-blue-400">
                Upgraded Phishing-as-a-Service Platform Drives a Wave of Smishing Attacks
              </h3>
              <p className="text-gray-300 flex-grow">
                A phishing-as-a-service (PhaaS) platform dubbed 'Luxid' is driving a surge in SMS phishing (smishing) attacks, according to researchers at Prodatt ...
              </p>
            </a>

            <a href="/blog/steam-phishing" className="group h-full flex flex-col p-8 rounded-xl backdrop-blur-sm bg-gray-700/30 border border-gray-600/30 hover:bg-gray-700/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-gray-900/30">
              <span className="text-sm text-gray-300">April 07, 2025</span>
              <h3 className="text-xl font-semibold text-white mt-3 mb-4 group-hover:text-blue-400">
                Online Gaming Platform Steam Tops List of Most Imitated Brands For the First Time
              </h3>
              <p className="text-gray-300 flex-grow">
                Steam was the most impersonated brand in phishing attacks during the first quarter of 2025, according to a new report from Guardio. The researchers ...
              </p>
            </a>
          </div>

          <div className="text-center">
            <a href="/blog" className="inline-flex items-center px-8 py-3.5 border border-transparent text-lg font-semibold rounded-lg text-white bg-blue-600 hover:bg-blue-500 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30">
              Read More on our Blog
              <svg className="ml-3 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
