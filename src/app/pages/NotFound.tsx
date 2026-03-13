import { motion } from "motion/react";
import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8">
            <h1 className="text-9xl font-bold bg-gradient-to-r from-purple-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
              404
            </h1>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Page Not Found
          </h2>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            The page you're looking for doesn't exist, but you are still seen,
            you are still valued, and you are not alone.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 via-rose-500 to-orange-400 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
              >
                <Home className="w-5 h-5" />
                Go Home
              </motion.button>
            </Link>

            <Link to="/resources">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white border-2 border-purple-300 text-purple-700 rounded-full font-semibold hover:bg-purple-50 transition-all flex items-center gap-2"
              >
                Get Support
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
