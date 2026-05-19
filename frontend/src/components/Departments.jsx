import { Link } from "react-router-dom";
import {
  HeartPulse,
  Brain,
  Baby,
  Bone,
  Scissors,
  Stethoscope,
  Heart,
  Eye,
  Users,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const departments = [
  {
    name: "Cardiology",
    desc: "Comprehensive heart care including diagnostics, cardiac rehabilitation, angioplasty, and advanced heart treatments handled by experienced cardiologists.",
    icon: <HeartPulse size={42} />,
    specialists: "18 Specialists",
    services: "ECG, Echocardiography, Angioplasty",
    image:
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=1000",
  },
  {
    name: "Neurology",
    desc: "Advanced diagnosis and treatment for brain, spine, and nervous system disorders using modern neurological technologies.",
    icon: <Brain size={42} />,
    specialists: "12 Specialists",
    services: "EEG, MRI, Stroke Care",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1000",
  },
  {
    name: "Pediatrics",
    desc: "Dedicated to child health with expertise in neonatology, developmental pediatrics, vaccinations, and complete child wellness care.",
    icon: <Baby size={42} />,
    specialists: "15 Specialists",
    services: "Vaccination, Neonatology, Child Care",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1000",
  },
  {
    name: "Orthopedics",
    desc: "Expert treatment for bones, joints, muscles, fractures, and sports injuries with modern surgical and rehabilitation solutions.",
    icon: <Bone size={42} />,
    specialists: "14 Specialists",
    services: "Joint Replacement, Trauma Care",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000",
  },
  {
    name: "General Surgery",
    desc: "Safe and minimally invasive surgeries performed with precision using advanced operating theatre equipment and surgical expertise.",
    icon: <Scissors size={42} />,
    specialists: "11 Specialists",
    services: "Laparoscopy, Hernia Repair",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1000",
  },
  {
    name: "Internal Medicine",
    desc: "Comprehensive adult healthcare focused on prevention, chronic disease management, wellness programs, and routine medical care.",
    icon: <Stethoscope size={42} />,
    specialists: "20 Specialists",
    services: "Health Screening, Chronic Care",
    image:
      "https://images.unsplash.com/photo-1580281657527-47f249e8f4df?w=1000",
  },
  {
    name: "Gynecology & Obstetrics",
    desc: "Comprehensive women’s healthcare including prenatal care, safe delivery services, reproductive care, and maternity support.",
    icon: <Heart size={42} />,
    specialists: "13 Specialists",
    services: "Antenatal Care, Delivery, Surgery",
    image:
      "https://images.unsplash.com/photo-1516549655669-df83a0774514?w=1000",
  },
  {
    name: "Ophthalmology",
    desc: "Advanced eye care services for cataracts, glaucoma, LASIK procedures, retina care, and vision correction treatments.",
    icon: <Eye size={42} />,
    specialists: "9 Specialists",
    services: "LASIK, Retina Care, Cataract Surgery",
    image:
      "https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=1000",
  },
];

const Departments = () => {
  return (
    <section
      id="departments"
      className="bg-gradient-to-b from-darkGreen to-[#041B2D] py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP HERO */}
        <div className="grid lg:grid-cols-2 gap-14 items-center mb-24">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 bg-lemon/10 border border-lemon/20 text-lemon px-5 py-2 rounded-full text-sm mb-6">
              <CheckCircle size={18} />
              Advanced Multi-Specialty Healthcare
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
              Specialized Hospital Departments Designed For Better Care
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Atlas Hospital combines world-class specialists, modern medical
              equipment, advanced laboratories, digital diagnostics, and
              patient-centered care to deliver outstanding healthcare services.
              Our departments are equipped to handle everything from preventive
              care and emergency treatment to advanced surgeries and recovery.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 mb-10">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h3 className="text-lemon text-3xl font-bold">20+</h3>
                <p className="text-gray-300 mt-2">Medical Departments</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h3 className="text-lemon text-3xl font-bold">100+</h3>
                <p className="text-gray-300 mt-2">Healthcare Professionals</p>
              </div>
            </div>

            <Link
              to="/appointment"
              className="inline-flex items-center gap-3 bg-lemon text-darkBlue font-semibold px-8 py-4 rounded-2xl hover:bg-white transition"
            >
              Book Appointment
              <ArrowRight size={20} />
            </Link>
          </div>

          {/* RIGHT */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200"
              alt="Hospital"
              className="rounded-[32px] shadow-2xl object-cover h-[550px] w-full"
            />

            {/* FLOATING CARD */}
            <div className="absolute bottom-6 left-6 bg-white p-6 rounded-3xl shadow-2xl max-w-sm">
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=300"
                  alt="Medical Equipment"
                  className="w-20 h-20 rounded-2xl object-cover"
                />

                <div>
                  <h3 className="font-bold text-darkBlue text-lg">
                    Modern Medical Equipment
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    MRI scanners, digital imaging, intensive care units, and
                    advanced surgical technology.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION TITLE */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Explore Our Departments
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
            Every department at Atlas Hospital is built around excellence,
            innovation, safety, and compassionate patient care. Our specialists
            work with cutting-edge medical technologies to ensure accurate
            diagnosis, effective treatment, and faster recovery.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
          {departments.map((dept, index) => (
            <Link
              to="/appointment"
              key={index}
              className="group bg-white rounded-[30px] overflow-hidden shadow-xl hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
            >
              {/* IMAGE */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={dept.image}
                  alt={dept.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="absolute bottom-5 left-5 flex items-center gap-4">
                  <div className="bg-lemon text-darkBlue p-3 rounded-2xl">
                    {dept.icon}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {dept.name}
                    </h3>
                    <p className="text-gray-200 text-sm">
                      {dept.specialists}
                    </p>
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-8">
                <p className="text-gray-600 leading-relaxed mb-6">
                  {dept.desc}
                </p>

                {/* SERVICES */}
                <div className="bg-gray-50 rounded-2xl p-5 mb-6">
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                    Key Services
                  </p>

                  <p className="text-darkBlue font-medium text-sm">
                    {dept.services}
                  </p>
                </div>

                {/* FOOTER */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-darkBlue">
                    <Users size={18} />
                    <span className="text-sm font-medium">
                      {dept.specialists}
                    </span>
                  </div>

                  <span className="text-darkBlue font-semibold flex items-center gap-2 group-hover:text-lemon transition">
                    Book Now
                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition"
                    />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-24 bg-white rounded-[40px] overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2 items-center">
            {/* IMAGE */}
            <div>
              <img
                src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=1200"
                alt="Hospital Equipment"
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="p-12">
              <h2 className="text-4xl font-bold text-darkBlue mb-6">
                Equipped With Modern Healthcare Technology
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our hospital features advanced operating theatres, digital
                radiology systems, intensive care units, modern laboratories,
                emergency response systems, and high-precision diagnostic
                equipment designed to provide accurate treatment and better
                patient outcomes.
              </p>

              <div className="grid sm:grid-cols-2 gap-5 mb-10">
                <div className="bg-gray-50 rounded-2xl p-5">
                  <h3 className="font-semibold text-darkBlue mb-2">
                    Advanced Diagnostics
                  </h3>
                  <p className="text-gray-600 text-sm">
                    MRI, CT Scan, Ultrasound & Digital Imaging
                  </p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5">
                  <h3 className="font-semibold text-darkBlue mb-2">
                    Emergency & ICU
                  </h3>
                  <p className="text-gray-600 text-sm">
                    24/7 intensive care and emergency response systems
                  </p>
                </div>
              </div>

              <Link
                to="/appointment"
                className="inline-flex items-center gap-3 bg-darkBlue text-white px-8 py-4 rounded-2xl hover:bg-lemon hover:text-darkBlue transition font-semibold"
              >
                Schedule Consultation
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Departments;