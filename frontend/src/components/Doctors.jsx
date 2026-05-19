import { Link } from "react-router-dom";
import { Star, Users, Clock, Award } from "lucide-react";

const doctors = [
  {
    id: 1,
    name: "Dr. John Carter",
    specialty: "Senior Cardiologist",
    experience: "15+ Years Experience",
    qualification: "MBBS, MD (Cardiology), FACC",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600",
    rating: 4.9,
    patients: "2,450+",
    bio: "Expert in interventional cardiology with a passion for preventive heart care and complex cardiac procedures.",
  },
  {
    id: 2,
    name: "Dr. Sarah Williams",
    specialty: "Neurologist",
    experience: "12+ Years Experience",
    qualification: "MBBS, DM (Neurology), FRCP",
    image: "https://images.unsplash.com/photo-1594824475317-87f8c7d1b0c2?w=600",
    rating: 4.8,
    patients: "1,890+",
    bio: "Specialist in stroke management, epilepsy, and neurodegenerative disorders. Known for her compassionate approach.",
  },
  {
    id: 3,
    name: "Dr. Michael Smith",
    specialty: "Pediatrician",
    experience: "10+ Years Experience",
    qualification: "MBBS, MD (Pediatrics), Fellowship in Neonatology",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=600",
    rating: 4.9,
    patients: "3,100+",
    bio: "Dedicated to child health with expertise in neonatology and developmental pediatrics.",
  },
  {
    id: 4,
    name: "Dr. Emily Brown",
    specialty: "Orthopedic Surgeon",
    experience: "14+ Years Experience",
    qualification: "MBBS, MS (Orthopedics), MCh",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600",
    rating: 4.7,
    patients: "1,650+",
    bio: "Renowned for joint replacements, sports injuries, and minimally invasive orthopedic surgeries.",
  },
  {
    id: 5,
    name: "Dr. Aisha Khan",
    specialty: "Gynecologist & Obstetrician",
    experience: "11+ Years Experience",
    qualification: "MBBS, MS (OBGYN), FMAS",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600",
    rating: 4.9,
    patients: "2,800+",
    bio: "Passionate about women's health, high-risk pregnancies, and laparoscopic gynecological surgeries.",
  },
  {
    id: 6,
    name: "Dr. David Okon",
    specialty: "General Physician",
    experience: "18+ Years Experience",
    qualification: "MBBS, MD (Internal Medicine)",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600",
    rating: 4.8,
    patients: "4,200+",
    bio: "Highly experienced in managing chronic diseases and providing holistic primary care.",
  },
];

const Doctors = () => {
  return (
    <section id="doctors" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* TITLE & INTRO */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-darkBlue mb-4">
            Meet Our Expert Doctors
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Highly qualified, experienced, and compassionate doctors dedicated to 
            delivering exceptional healthcare with personalized attention.
          </p>
        </div>

        {/* DOCTORS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-gray-200"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden h-72">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-sm">{doc.rating}</span>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-7">
                <h3 className="text-xl font-bold text-darkBlue mb-1">
                  {doc.name}
                </h3>
                
                <p className="text-lemon font-medium">{doc.specialty}</p>
                
                <div className="flex items-center gap-4 mt-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{doc.experience}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{doc.patients} Patients</span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-3 font-medium">
                  {doc.qualification}
                </p>

                <p className="text-gray-600 text-[15px] mt-5 leading-relaxed line-clamp-3">
                  {doc.bio}
                </p>

                {/* ACTION BUTTONS */}
                <div className="mt-8 flex gap-3">
                  <Link
                    to="/appointment"
                    className="flex-1 bg-darkBlue hover:bg-lemon hover:text-darkBlue text-white font-semibold py-3.5 rounded-2xl text-center transition-all duration-300"
                  >
                    Book Appointment
                  </Link>
                  
                  <Link
                    to="#"
                    className="flex-1 border border-darkBlue text-darkBlue hover:bg-darkBlue hover:text-white font-semibold py-3.5 rounded-2xl text-center transition-all duration-300"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM SECTION */}
        <div className="text-center mt-16">
          <p className="text-gray-500 mb-6 text-lg">
            Our team includes over <span className="font-semibold text-darkBlue">50+</span> highly qualified specialists across various departments
          </p>
          
          <Link
            to="/departments"
            className="inline-flex items-center gap-3 bg-darkBlue text-white hover:bg-lemon hover:text-darkBlue px-8 py-4 rounded-full font-semibold transition-all duration-300"
          >
            Explore All Departments
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Doctors;