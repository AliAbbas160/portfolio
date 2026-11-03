
function About() {
  return (
    <section
      id="about"
      className="bg-gray-50 py-28"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Get to know me
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left */}

          <div>

            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Who I Am
            </h3>

            <p className="text-lg text-gray-600 leading-9 mb-6">
              I am an Information Technology graduate with an
              interest in Cybersecurity, Software Development
              and Data Analytics. I enjoy exploring technology
              and understanding how it can be used to solve
              real-world challenges.
            </p>

            <p className="text-lg text-gray-600 leading-9 mb-6">
              Through academic and personal projects, I have
              gained hands-on experience in developing
              applications, working with AI technologies, and
              building a SIEM home lab using Wazuh to monitor
              security events and implement custom detection rules.
            </p>

            <p className="text-lg text-gray-600 leading-9">
              I am continuously expanding my technical skills,
              exploring new technologies and looking for
              opportunities to contribute, learn and grow
              within a collaborative professional environment.
            </p>

          </div>

          {/* Right */}

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10">

            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Quick Information
            </h3>

            <div className="space-y-7">

              <div>
                <p className="font-semibold text-gray-900">
                  🎓 Education
                </p>

                <p className="text-gray-600 mt-2">
                  Bachelor of Engineering (Information Technology)
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900">
                  💼 Looking For
                </p>

                <p className="text-gray-600 mt-2">
                  Entry-Level Cybersecurity, Software Development
                  and Data Analytics Opportunities
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900">
                  📍 Location
                </p>

                <p className="text-gray-600 mt-2">
                  United Arab Emirates
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900">
                  💻 Key Interests
                </p>

                <p className="text-gray-600 mt-2">
                  Cybersecurity • SIEM • Python • React • AI • Data Analytics
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
