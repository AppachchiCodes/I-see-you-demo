import { motion } from "motion/react";
import { Phone, Mail, ExternalLink, Heart, Shield, LifeBuoy } from "lucide-react";

export function Resources() {
  const resources = {
    mentalHealth: [
      {
        name: "CCC Foundation",
        description:
          "Provides cancer care support and free crisis-counseling via 1333 line",
        tagline: "Courage, Compassion, Commitment",
        phone: "1333",
        email: "1333letstalk@gmail.com",
        website: "https://cccfoundation.lk",
        gradient: "from-purple-500 to-indigo-600",
      },
      {
        name: "Sri Lanka Sumithrayo",
        description:
          "Providing Confidential & Free emotional support to anyone in need.",
        phone: "112674436",
        email: "slssumithrayo@gmail.com",
        website: "https://srilankasumithrayo.org",
        gradient: "from-rose-500 to-pink-600",
      },
      {
        name: "National Institute of Mental Health",
        description:
          "Sri Lanka's largest public psychiatric hospital, offering inpatient care, training, and research",
        phone: "1926",
        email: "info@nimh.health.gov.lk",
        website: "https://nimh.health.gov.lk",
        gradient: "from-blue-500 to-cyan-600",
      },
      {
        name: "National Council of Mental Health",
        description: "National mental health support and coordination services",
        phone: "112685960",
        website: "#",
        gradient: "from-orange-500 to-amber-600",
      },
    ],
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-purple-600 via-rose-500 to-orange-400">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm mb-6">
              <Heart className="w-4 h-4" />
              <span>Mental Health & Support Resources</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              You Are Not Alone
            </h1>

            <p className="text-2xl text-white/90 leading-relaxed">
              Reach out for help — every soul deserves to be seen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Emergency Notice */}
      <section className="py-8 px-6 lg:px-8 bg-red-50 border-b-2 border-red-200">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-red-900 mb-2">
                In Crisis? Get Immediate Help
              </h3>
              <p className="text-red-800 mb-3">
                If you or someone you know is in immediate danger or experiencing
                a mental health crisis, please reach out now:
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:1333"
                  className="px-6 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Call 1333
                </a>
                <a
                  href="tel:112674436"
                  className="px-6 py-3 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  Call 112674436
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
              Mental Health Support Centers
            </h2>
            <p className="text-xl text-gray-600">
              Professional support services in Sri Lanka
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {resources.mentalHealth.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full bg-white rounded-3xl shadow-xl shadow-purple-100/50 overflow-hidden border border-purple-100/50 hover:shadow-2xl hover:shadow-purple-200/50 transition-all">
                  {/* Header with gradient */}
                  <div
                    className={`p-8 bg-gradient-to-br ${resource.gradient} text-white`}
                  >
                    <h3 className="text-2xl font-bold mb-2">{resource.name}</h3>
                    {resource.tagline && (
                      <p className="text-white/80 text-sm italic">
                        {resource.tagline}
                      </p>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <p className="text-gray-700 mb-6 leading-relaxed">
                      {resource.description}
                    </p>

                    <div className="space-y-4">
                      {/* Phone */}
                      {resource.phone && (
                        <a
                          href={`tel:${resource.phone}`}
                          className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors group/link"
                        >
                          <div className="w-10 h-10 rounded-full bg-purple-200 flex items-center justify-center group-hover/link:bg-purple-300 transition-colors">
                            <Phone className="w-5 h-5 text-purple-700" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-gray-500 uppercase tracking-wide">
                              Hotline
                            </p>
                            <p className="font-semibold text-gray-900">
                              {resource.phone}
                            </p>
                          </div>
                        </a>
                      )}

                      {/* Email */}
                      {resource.email && (
                        <a
                          href={`mailto:${resource.email}`}
                          className="flex items-center gap-3 p-4 bg-rose-50 rounded-xl hover:bg-rose-100 transition-colors group/link"
                        >
                          <div className="w-10 h-10 rounded-full bg-rose-200 flex items-center justify-center group-hover/link:bg-rose-300 transition-colors">
                            <Mail className="w-5 h-5 text-rose-700" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-gray-500 uppercase tracking-wide">
                              Email
                            </p>
                            <p className="font-semibold text-gray-900 truncate">
                              {resource.email}
                            </p>
                          </div>
                        </a>
                      )}

                      {/* Website */}
                      {resource.website && resource.website !== "#" && (
                        <a
                          href={resource.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group/link"
                        >
                          <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center group-hover/link:bg-blue-300 transition-colors">
                            <ExternalLink className="w-5 h-5 text-blue-700" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-gray-500 uppercase tracking-wide">
                              Website
                            </p>
                            <p className="font-semibold text-gray-900">
                              Visit Website
                            </p>
                          </div>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Support Section */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
              Remember
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Confidential Support",
                description:
                  "All helplines provide confidential and non-judgmental support.",
              },
              {
                icon: Heart,
                title: "Free Services",
                description:
                  "These mental health services are available free of charge.",
              },
              {
                icon: LifeBuoy,
                title: "24/7 Available",
                description:
                  "Crisis support is available whenever you need it most.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white rounded-2xl shadow-lg shadow-purple-100/50 border border-purple-100/50 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-rose-400 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 bg-gradient-to-r from-purple-600 via-rose-500 to-orange-400 rounded-3xl text-white text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              It's Okay to Ask for Help
            </h2>
            <p className="text-xl text-white/90 mb-6 leading-relaxed">
              Reaching out is a sign of strength, not weakness. You deserve
              support, compassion, and care.
            </p>
            <p className="text-2xl font-light italic">
              You are seen. You are valued. You are not alone.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
