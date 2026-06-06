// components/TestimonialSlider.js
import { useState } from "react";

const TestimonialSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [transitionDirection, setTransitionDirection] = useState('right');

  const testimonials = [
    // Slide 1
    [
      {
        id: 1,
        quote: "Cybersecurity isn't just a tech issue— it's a life skill in the digital world. Secure Guard makes learning security simple, interactive, and powerful. Equip yourself with tools that protect, not just educate",
        author: "Action For Children",
        industry: "Education",
        number: "Cyber Awareness & Empowerment"
      },
      {
        id: 2,
        quote: "Reading about security isn’t enough. Experience phishing simulations, test your passwords in real-time, and upload files to detect threats. Secure Guard trains your instincts, not just your memory.",
        author: "Censia",
        industry: "Technology",
        number: " Learn by Doing"
      },
      {
        id: 3,
        quote: "Pass quizzes. Complete labs. Earn verifiable credentials. Show your security skills to future employers or teams. Learn, achieve, get certified",
        author: "Listrak",
        industry: "Marketing",
        number: "Certify Your Cyber Skills"
      },
      {
        id: 4,
        quote: "Your data. Your identity. Your future. Cybersecurity isn't optional— it's essential. Start protecting it today with Secure Guard.",
        author: "Minu",
        industry: "Technology",
        number: "Guard What Matters"
      }
    ],
    // Slide 2
    [
      {
        id: 5,
        quote: "KnowBe4 is simply the best training platform available. They have thought of everything from a user standpoint and ensure that it is friendly, informative, and easy to use.",
        author: "GlobalTech",
        industry: "Finance",
        number: "The Cyber Compass"
      },
      {
        id: 6,
        quote: "KnowBe4's reporting capabilities give us the visibility we need to demonstrate ROI to leadership. The automated reminders ensure high completion rates.",
        author: "HealthFirst",
        industry: "Healthcare",
        number: "Scan. Detect. Defend"
      },
      {
        id: 7,
        quote: "As a small business, we needed an affordable solution that didn't compromise on quality. KnowBe4 delivered exactly what we needed with their scalable platform.",
        author: "Summit Retail",
        industry: "Retail",
        number: "Cybersecurity, Simplified"
      },
      {
        id: 8,
        quote: "The simulated phishing campaigns are incredibly realistic and have helped our team develop critical thinking skills when dealing with suspicious emails.",
        author: "UrbanBank",
        industry: "Banking",
        number: "Test Your Digital Reflexes"
      }
    ],
    // Slide 3
    [
      {
        id: 9,
        quote: "The platform's intuitive design and comprehensive content have transformed our security culture. We've seen a measurable decrease in phishing susceptibility.",
        author: "TechCorp",
        industry: "Technology",
        number: " Stay Ahead, Always"
      },
      {
        id: 10,
        quote: "We've reduced our security incidents by 75% since implementing KnowBe4's training program across our organization.",
        author: "SecureSystems",
        industry: "Security",
        number: " Smarter Defense Starts Here"
      },
      {
        id: 11,
        quote: "The customer support team is exceptional - responsive, knowledgeable, and genuinely cares about our success with the platform.",
        author: "ServiceFirst",
        industry: "Hospitality",
        number: " Grow Your Cyber IQ"
      },
      {
        id: 12,
        quote: "Our employees actually enjoy the training modules, which has led to much higher engagement rates than we've seen with other platforms.",
        author: "EngageCo",
        industry: "Consulting",
        number: "Password Hygiene, Reinvented"
      }
    ],
    // Slide 4
    [
      {
        id: 13,
        quote: "The integration with our existing systems was seamless, and the implementation team provided excellent guidance throughout the process.",
        author: "DataSystems",
        industry: "IT",
        number: " Built for Everyone"
      },
      {
        id: 14,
        quote: "We appreciate how frequently the content is updated to reflect the latest security threats and best practices.",
        author: "ModernTech",
        industry: "Manufacturing",
        number: "From Theory to Reality"
      },
      {
        id: 15,
        quote: "The platform's flexibility allows us to customize training paths for different departments and roles within our organization.",
        author: "EnterpriseSolutions",
        industry: "Finance",
        number: "Your Face, Your Key"
      },
      {
        id: 16,
        quote: "After just six months of using KnowBe4, we passed our security audit with flying colors thanks to the improved awareness of our staff.",
        author: "SecureBank",
        industry: "Banking",
        number: " Every Click Matters"
      }
    ]
  ];

  const goToSlide = (index) => {
    // Determine transition direction
    setTransitionDirection(index > currentSlide ? 'right' : 'left');
    setCurrentSlide(index);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-semibold text-center mb-12">What Our Customers Say</h2>
      
      <div className="relative overflow-hidden">
        {/* Slides container */}
        <div 
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 transition-transform duration-500 ease-in-out`}
          style={{
            transform: `translateX(${transitionDirection === 'right' ? '0%' : '0%'})`
          }}
        >
          {testimonials[currentSlide].map((testimonial, index) => (
            <div 
              key={`${currentSlide}-${index}`}
              className={`p-6 bg-gray-800 rounded-lg transition-all duration-500 ease-in-out ${
                transitionDirection === 'right' ? 'animate-slideInRight' : 'animate-slideInLeft'
              }`}
            >
              <div className="text-4xl font-bold text-blue-500 mb-4">{testimonial.number}</div>
              <p className="mb-4">{testimonial.quote}</p>
              <div className="font-semibold">
                <div>{testimonial.author} | {testimonial.industry}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center space-x-4">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'bg-blue-500 scale-125' : 'bg-gray-400 hover:bg-gray-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Add these to your global CSS */}
      <style jsx>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideInRight {
          animation: slideInRight 0.5s ease-in-out;
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default TestimonialSlider;