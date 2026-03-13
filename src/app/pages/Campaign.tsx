import { motion } from "motion/react";
import {
  Calendar,
  Download,
  Share2,
  Music,
  Handshake,
  Send,
} from "lucide-react";
import { useState } from "react";

export function Campaign() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    story: "",
    consent: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", story: "", consent: false });
      setSubmitted(false);
    }, 3000);
  };

  const timeline = [
    {
      date: "OCT 10-12",
      title: "World Mental Health Weekend Launch",
      location: "Dubai, Chennai and Colombo",
      description: "Global activation with mirror installations and public events",
      color: "from-purple-500 to-indigo-600",
    },
    {
      date: "OCT 13-31",
      title: "Storytelling & Press Build-Up",
      location: "International Media",
      description: "Press features, panel discussions, and celebrity engagement",
      color: "from-rose-500 to-pink-600",
    },
    {
      date: "NOV 01",
      title: "Engagement Campaign Launch",
      location: "Worldwide",
      description: "Dance challenge, yoga workshops, and art therapy sessions",
      color: "from-orange-500 to-amber-600",
    },
    {
      date: "DEC - MAR",
      title: "Extended Movement",
      location: "Global Expansion",
      description:
        "International Women's Day tie-in and sustained community building",
      color: "from-emerald-500 to-teal-600",
    },
  ];

  const resources = [
    {
      title: "Best Friend Journal",
      description: "A guided self-reflection workbook for your mental health journey",
      icon: "📔",
    },
    {
      title: "Celebrity Calendar",
      description: "Empowerment visuals and daily quotes for inspiration",
      icon: "📅",
    },
    {
      title: "Press Kit",
      description: "Media resources, logos, and campaign information",
      icon: "📰",
    },
    {
      title: "Workshop Guides",
      description: "Mindfulness, yoga, and art therapy session materials",
      icon: "🧘",
    },
  ];

  const involvement = [
    {
      title: "Join the Movement",
      description: "Follow @iseeyoumovement and share your journey with #ISeeYou",
      icon: Share2,
      action: "Follow Now",
      color: "from-purple-500 to-indigo-600",
    },
    {
      title: "Dance Challenge",
      description: "Learn the hook step and share your video to inspire others",
      icon: Music,
      action: "Join Challenge",
      color: "from-rose-500 to-pink-600",
    },
    {
      title: "Partner With Us",
      description: "Collaborate to amplify the message of mental health awareness",
      icon: Handshake,
      action: "Get in Touch",
      color: "from-orange-500 to-amber-600",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-purple-600 via-rose-500 to-orange-400">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm mb-6">
              <Calendar className="w-4 h-4" />
              <span>Campaign Timeline & Get Involved</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              A Global Movement Unfolding
            </h1>

            <p className="text-2xl text-white/90 leading-relaxed">
              Join thousands around the world in this movement for healing and hope
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
              Campaign Timeline
            </h2>
            <p className="text-xl text-gray-600">
              A global movement unfolding across continents
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-200 via-rose-200 to-orange-200 -translate-x-1/2" />

            <div className="space-y-12">
              {timeline.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-col md:gap-8`}
                >
                  {/* Content Card */}
                  <div className="w-full md:w-[calc(50%-2rem)]">
                    <div
                      className={`p-8 bg-white rounded-3xl shadow-xl border border-purple-100/50 hover:shadow-2xl transition-all`}
                    >
                      <div
                        className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${event.color} text-white text-sm font-semibold mb-4`}
                      >
                        {event.date}
                      </div>
                      <h3 className="text-2xl font-bold mb-2 text-gray-900">
                        {event.title}
                      </h3>
                      <p className="text-purple-600 font-medium mb-3 flex items-center gap-2">
                        <span className="text-lg">📍</span>
                        {event.location}
                      </p>
                      <p className="text-gray-600 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-white border-4 border-purple-500 shadow-lg z-10" />

                  {/* Spacer for alignment */}
                  <div className="hidden md:block w-[calc(50%-2rem)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
              Campaign Resources
            </h2>
            <p className="text-xl text-gray-600">
              Free downloadable materials to support your journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-8 bg-white rounded-2xl shadow-lg shadow-purple-100/50 border border-purple-100/50 hover:shadow-xl hover:scale-105 transition-all cursor-pointer">
                  <div className="text-5xl mb-4">{resource.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {resource.description}
                  </p>
                  <button className="flex items-center gap-2 text-purple-600 font-medium group-hover:gap-3 transition-all">
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved Section */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
              Get Involved
            </h2>
            <p className="text-xl text-gray-600">
              Be part of the movement for healing and hope
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {involvement.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full p-8 bg-white rounded-3xl shadow-xl shadow-purple-100/50 border border-purple-100/50 hover:shadow-2xl transition-all">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {item.description}
                  </p>
                  <button
                    className={`px-6 py-3 bg-gradient-to-r ${item.color} text-white rounded-full font-semibold hover:shadow-lg transition-all`}
                  >
                    {item.action}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Share Your Story Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="p-12 bg-gradient-to-br from-purple-50 to-rose-50 rounded-3xl shadow-xl border border-purple-200/50">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
                  Share Your Story
                </h3>
                <p className="text-gray-600">
                  Your journey matters. Let others know they're not alone.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Your name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="your.email@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="story"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Your Story
                  </label>
                  <textarea
                    id="story"
                    value={formData.story}
                    onChange={(e) =>
                      setFormData({ ...formData, story: e.target.value })
                    }
                    placeholder="Share your journey, your struggles, your healing... Every word matters."
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all resize-none bg-white"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={formData.consent}
                    onChange={(e) =>
                      setFormData({ ...formData, consent: e.target.checked })
                    }
                    required
                    className="mt-1 w-5 h-5 rounded border-purple-300 text-purple-600 focus:ring-purple-500"
                  />
                  <label htmlFor="consent" className="text-sm text-gray-600">
                    I consent to sharing my story and understand it may be
                    featured in campaign materials to inspire others.
                  </label>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 via-rose-500 to-orange-400 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  {submitted ? (
                    <>
                      <span>✨ Thank You for Sharing!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Share Your Story</span>
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
