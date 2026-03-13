import { motion } from "motion/react";
import { Sparkles, Heart } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Story() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-rose-50 to-orange-50" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-300 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-purple-200 text-purple-900 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>The Story of I See You</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-rose-500 to-orange-500 bg-clip-text text-transparent">
              A Journey from Darkness to Light
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              What began as tears in the back of a cab became an anthem of hope
              for millions
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Story Content */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl shadow-purple-100/50 p-12 border border-purple-100/50"
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                "I See You" began as a letter I wrote to my younger self, with
                tears streaming down my face, seated in the back of a cab after
                an event. They were the words I needed to hear when I was
                struggling, as I slowly rediscovered my worth through therapy and
                reflection.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                What began as a personal moment of release grew into a song of
                self-love and strength, an anthem for mental health, resilience,
                and hope. It's about the journey we all must take to truly
                accept, see, and love ourselves, to live more consciously and
                grow through whatever we've been through.
              </p>

              <div className="my-12 p-8 bg-gradient-to-br from-purple-50 to-rose-50 rounded-2xl border border-purple-200/50">
                <p className="text-2xl text-center text-purple-900 font-light italic">
                  ✨ Once again, I see you.
                </p>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                I see you because I have been where you are, in the darkness, in
                pain, in silence. I know what it's like to feel unseen, unheard,
                and misunderstood. That's why I want to remind you today: you are
                seen, you are valued, you are enough.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                This platform was created to remind you that your story matters,
                that no matter where you are in life, your light still shines.
                Every scar, every tear, every moment of courage makes you who you
                are.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                Whatever you may be going through, you will get through it. It's
                okay to not be okay. Be gentle with yourself, be kind to
                yourself, and remember you are not alone.
              </p>

              <div className="mt-12 p-8 bg-gradient-to-r from-purple-600 via-rose-500 to-orange-400 rounded-2xl text-white text-center">
                <p className="text-xl font-light mb-2">
                  Let's journey together, to heal, to rise, and to remember:
                </p>
                <p className="text-3xl font-bold">
                  I see you. I love you. I believe in you.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/50 h-96">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760784217041-c55d9c30a24f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsaW5nJTIwam91cm5leSUyMGhvcGV8ZW58MXx8fHwxNzczMzI2MTA0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Healing Journey"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-rose-200/50 h-96">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760737307022-0c9dae21a88d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjBoZWFsdGglMjBzdXBwb3J0JTIwcGVhY2VmdWx8ZW58MXx8fHwxNzczMzI2MTAzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mental Health Support"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/50 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              Built on compassion, rooted in lived experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "👁️",
                title: "You are Seen",
                description:
                  "Every person deserves to feel acknowledged and valued for who they truly are.",
              },
              {
                icon: "✨",
                title: "You are Enough",
                description:
                  "Your worth is not determined by your achievements or struggles, but by your existence.",
              },
              {
                icon: "🤝",
                title: "You are not Alone",
                description:
                  "Together, we create a community where vulnerability is strength and healing is possible.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white rounded-2xl shadow-lg shadow-purple-100/50 border border-purple-100/50 hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-semibold mb-3 text-gray-900">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
