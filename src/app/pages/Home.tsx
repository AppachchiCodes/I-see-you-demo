import { motion } from "motion/react";
import { Link } from "react-router";
import { ArrowRight, Heart, Users, Sparkles } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-rose-900/30 to-slate-900/50 z-10" />
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1707335248584-af4616c61105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHJlZmxlY3Rpb24lMjBtaXJyb3IlMjBsaWdodHxlbnwxfHx8fDE3NzMzMjYxMDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Reflection"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm mb-8">
              <Sparkles className="w-4 h-4" />
              <span>A Global Mental Health Movement</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight">
              I See You
            </h1>

            <div className="space-y-4 mb-12">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-2xl md:text-4xl text-white/90 font-light"
              >
                You are Seen.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-2xl md:text-4xl text-white/90 font-light"
              >
                You are Enough.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="text-2xl md:text-4xl text-white/90 font-light"
              >
                You are not Alone.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link to="/story">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-purple-900 rounded-full font-semibold shadow-xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/40 transition-all flex items-center gap-2"
                >
                  Experience I See You
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>

              <Link to="/resources">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-full font-semibold hover:bg-white/20 transition-all"
                >
                  Get Support
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-16"
            >
              <p className="text-white/70 text-sm">Scroll to explore</p>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-2"
              >
                <div className="w-6 h-10 border-2 border-white/50 rounded-full mx-auto flex items-start justify-center p-2">
                  <div className="w-1.5 h-1.5 bg-white/70 rounded-full" />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group"
            >
              <Link to="/story">
                <div className="h-full p-8 rounded-3xl bg-white shadow-lg shadow-purple-100/50 hover:shadow-xl hover:shadow-purple-200/50 transition-all border border-purple-100/50">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-rose-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Heart className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 text-gray-900">
                    The Story
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Discover the journey behind "I See You" - a letter of love,
                    hope, and healing that became a global movement.
                  </p>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group"
            >
              <Link to="/resources">
                <div className="h-full p-8 rounded-3xl bg-white shadow-lg shadow-rose-100/50 hover:shadow-xl hover:shadow-rose-200/50 transition-all border border-rose-100/50">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 text-gray-900">
                    Support Resources
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    You are not alone. Connect with mental health support centers
                    and professionals who care.
                  </p>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group"
            >
              <Link to="/campaign">
                <div className="h-full p-8 rounded-3xl bg-white shadow-lg shadow-indigo-100/50 hover:shadow-xl hover:shadow-indigo-200/50 transition-all border border-indigo-100/50">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3 text-gray-900">
                    Join the Movement
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Be part of a global campaign spreading awareness, hope, and
                    healing across continents.
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-purple-600 via-rose-500 to-orange-400">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              You Matter. Your Story Matters.
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Whatever you may be going through, you will get through it. It's
              okay to not be okay. Be gentle with yourself, be kind to yourself,
              and remember you are not alone.
            </p>
            <Link to="/campaign">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-purple-900 rounded-full font-bold text-lg shadow-2xl shadow-black/20 hover:shadow-3xl transition-all"
              >
                Share Your Journey
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
