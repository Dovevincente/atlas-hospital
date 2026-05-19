import { Link } from "react-router-dom";
import {
  ArrowRight,
  Shield,
  Clock,
  Users,
  HeartPulse,
  Stethoscope,
  Ambulance,
  Activity,
} from "lucide-react";

const Hero = () => {
  return (
    <div>
      {/* MAIN HERO SECTION */}
      <section
        id="home"
        className="relative bg-darkGreen min-h-[95vh] flex items-center overflow-hidden"
      >
        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=2000"
            alt="Modern Hospital"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-darkGreen via-darkGreen/90 to-darkGreen/60"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            
            {/* LEFT CONTENT */}
            <div>
              {/* TOP BADGE */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white text-sm px-5 py-3 rounded-full mb-8 border border-white/10">
                <Shield className="w-5 h-5 text-lemon" />
                Trusted Healthcare • Advanced Medical Technology
              </div>

              {/* HEADING */}
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                Excellence In <br />
                <span className="text-lemon">
                  Modern Healthcare
                </span>
              </h1>

              {/* TEXT */}
              <p className="mt-7 text-gray-200 text-lg md:text-xl leading-relaxed max-w-2xl">
                Atlas Hospital combines world-class doctors, advanced medical
                equipment, and compassionate patient care to provide exceptional
                healthcare services. From emergency treatment to specialized
                surgeries and diagnostics, we are committed to helping you and
                your family live healthier lives.
              </p>

              {/* BUTTONS */}
              <div className="mt-10 flex flex-wrap gap-5">
                <Link
                  to="/appointment"
                  className="bg-lemon text-darkBlue px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white transition flex items-center gap-3 shadow-xl group"
                >
                  Book Appointment
                  <ArrowRight className="group-hover:translate-x-1 transition" />
                </Link>

                <Link
                  to="/doctors"
                  className="border border-white text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-darkBlue transition"
                >
                  Meet Specialists
                </Link>
              </div>

              {/* TRUST STATS */}
              <div className="mt-14 grid grid-cols-3 gap-8 max-w-xl">
                <div>
                  <h3 className="text-4xl font-bold text-white">50+</h3>
                  <p className="text-gray-300 mt-1 text-sm">
                    Expert Doctors
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-white">20k+</h3>
                  <p className="text-gray-300 mt-1 text-sm">
                    Patients Treated
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-white">24/7</h3>
                  <p className="text-gray-300 mt-1 text-sm">
                    Emergency Support
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="hidden lg:block relative">
              
              {/* MAIN IMAGE */}
              <img
                src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1000"
                alt="Hospital Equipment"
                className="rounded-[32px] shadow-2xl object-cover h-[650px] w-full"
              />

              {/* FLOATING CARD 1 */}
              <div className="absolute top-8 -left-10 bg-white p-5 rounded-2xl shadow-2xl w-64">
                <div className="flex items-center gap-4">
                  <div className="bg-lemon/20 p-4 rounded-xl text-darkBlue">
                    <Activity size={32} />
                  </div>

                  <div>
                    <h4 className="font-bold text-darkBlue">
                      MRI & Diagnostics
                    </h4>
                    <p className="text-gray-500 text-sm mt-1">
                      Advanced imaging and accurate diagnostics
                    </p>
                  </div>
                </div>
              </div>

              {/* FLOATING CARD 2 */}
              <div className="absolute bottom-10 -right-8 bg-white p-5 rounded-2xl shadow-2xl w-72">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-4 rounded-xl text-green-600">
                    <HeartPulse size={32} />
                  </div>

                  <div>
                    <h4 className="font-bold text-darkBlue">
                      Intensive Care Unit
                    </h4>
                    <p className="text-gray-500 text-sm mt-1">
                      Critical care with modern life-support equipment
                    </p>
                  </div>
                </div>
              </div>

              {/* FLOATING CARD 3 */}
              <div className="absolute bottom-40 left-[-30px] bg-white p-5 rounded-2xl shadow-2xl w-64">
                <div className="flex items-center gap-4">
                  <div className="bg-red-100 p-4 rounded-xl text-red-500">
                    <Ambulance size={32} />
                  </div>

                  <div>
                    <h4 className="font-bold text-darkBlue">
                      Emergency Response
                    </h4>
                    <p className="text-gray-500 text-sm mt-1">
                      Fast emergency medical services available 24/7
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* HOSPITAL EQUIPMENT SECTION */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* TITLE */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-darkBlue">
              Advanced Medical Equipment
            </h2>

            <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-5 leading-relaxed">
              We invest in cutting-edge healthcare technology and modern
              hospital equipment to ensure accurate diagnosis, safer
              procedures, faster recovery, and the highest standard of patient
              care.
            </p>
          </div>

          {/* EQUIPMENT GRID */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* ITEM */}
            <div className="bg-gray-50 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800"
                alt="MRI Scanner"
                className="h-64 w-full object-cover"
              />

              <div className="p-7">
                <h3 className="text-2xl font-bold text-darkBlue">
                  MRI & CT Scanning
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  High-resolution imaging technology for accurate diagnosis and
                  advanced medical evaluations.
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="bg-gray-50 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition">
              <img
                src="https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=800"
                alt="Surgery Room"
                className="h-64 w-full object-cover"
              />

              <div className="p-7">
                <h3 className="text-2xl font-bold text-darkBlue">
                  Smart Operating Theaters
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Modern surgical suites equipped with advanced monitoring and
                  minimally invasive surgical systems.
                </p>
              </div>
            </div>

            {/* ITEM */}
            <div className="bg-gray-50 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition">
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800"
                alt="Hospital Laboratory"
                className="h-64 w-full object-cover"
              />

              <div className="p-7">
                <h3 className="text-2xl font-bold text-darkBlue">
                  Diagnostic Laboratories
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  Fully equipped laboratories delivering reliable and rapid
                  medical test results for better treatment decisions.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <Link
              to="/departments"
              className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition"
            >
              <div className="bg-lemon/20 w-fit p-4 rounded-2xl text-darkBlue mb-6">
                <Stethoscope size={36} />
              </div>

              <h3 className="text-2xl font-bold text-darkBlue">
                Departments
              </h3>

              <p className="text-gray-600 mt-3">
                Explore specialized healthcare departments and treatments.
              </p>
            </Link>

            <Link
              to="/doctors"
              className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition"
            >
              <div className="bg-lemon/20 w-fit p-4 rounded-2xl text-darkBlue mb-6">
                <Users size={36} />
              </div>

              <h3 className="text-2xl font-bold text-darkBlue">
                Specialists
              </h3>

              <p className="text-gray-600 mt-3">
                Meet highly experienced doctors and healthcare professionals.
              </p>
            </Link>

            <div className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="bg-lemon/20 w-fit p-4 rounded-2xl text-darkBlue mb-6">
                <Clock size={36} />
              </div>

              <h3 className="text-2xl font-bold text-darkBlue">
                Emergency Care
              </h3>

              <p className="text-gray-600 mt-3">
                Immediate emergency medical support available day and night.
              </p>
            </div>

            <div className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition">
              <div className="bg-lemon/20 w-fit p-4 rounded-2xl text-darkBlue mb-6">
                <Shield size={36} />
              </div>

              <h3 className="text-2xl font-bold text-darkBlue">
                Trusted Care
              </h3>

              <p className="text-gray-600 mt-3">
                Compassionate and patient-focused healthcare services you can trust.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;