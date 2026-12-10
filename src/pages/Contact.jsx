import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen pt-28 bg-[#FFF8F0]">
      <section className="px-5 md:px-10 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-14">
            <h1 className="text-4xl md:text-5xl font-bold text-[#7A1E1E] mb-4">
              Contact Us
            </h1>

            <p className="text-gray-600 max-w-2xl mx-auto">
              This page shows where contact details would appear in a real store. This demo does not accept messages.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#7A1E1E] mb-8">
                Get In Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md">
                  <FaPhoneAlt
                    className="text-[#7A1E1E] mt-1"
                    size={20}
                  />

                  <div>
                    <h3 className="font-semibold text-lg">
                      Phone
                    </h3>
                    <p className="text-gray-600">
                      Not available in this demo
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md">
                  <FaWhatsapp
                    className="text-green-500 mt-1"
                    size={22}
                  />

                  <div>
                    <h3 className="font-semibold text-lg">
                      WhatsApp
                    </h3>
                    <p className="text-gray-600">
                      Not available in this demo
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md">
                  <FaEnvelope
                    className="text-[#7A1E1E] mt-1"
                    size={20}
                  />

                  <div>
                    <h3 className="font-semibold text-lg">
                      Email
                    </h3>
                    <p className="text-gray-600">
                      Not available in this demo
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md">
                  <FaMapMarkerAlt
                    className="text-[#7A1E1E] mt-1"
                    size={20}
                  />

                  <div>
                    <h3 className="font-semibold text-lg">
                      Location
                    </h3>
                    <p className="text-gray-600">
                      Hyderabad, Telangana, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-[#7A1E1E] mb-6">
                Send a Message
              </h2>

              <p>This is a portfolio preview. There is no contact form or live store behind this demo.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;