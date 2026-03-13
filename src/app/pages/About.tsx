import { motion } from "motion/react";
import { Heart, Users, Sparkles, Award, Mic, Globe } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function About() {
  const achievements = [
    {
      icon: Award,
      title: "Miss Sri Lanka for Miss Universe",
      description: "Representing Sri Lanka on the global stage",
    },
    {
      icon: Mic,
      title: "Singer & Performer",
      description: "Using music as a tool for healing and connection",
    },
    {
      icon: Users,
      title: "Infinite Grace Foundation Founder",
      description: "Restoring dignity and hope in forgotten communities",
    },
    {
      icon: Globe,
      title: "Global Speaker",
      description: "Mental health advocate and corporate trainer",
    },
  ];

  const focus = [
    {
      title: "Mental Health Advocacy",
      description:
        "Speaking openly about her own journey through mental health struggles, reminding people that it is okay to not be okay.",
      icon: "🧠",
    },
    {
      title: "Rehabilitation & Service",
      description:
        "Working with prisoners, survivors, children, and vulnerable communities to restore dignity and purpose.",
      icon: "🤝",
    },
    {
      title: "Women's Empowerment",
      description:
        "Championing women's rights and leadership across corporate and community spaces.",
      icon: "👑",
    },
    {
      title: "Youth Leadership",
      description:
        "Inspiring the next generation to lead with compassion, courage, and authenticity.",
      icon: "✨",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-rose-50 to-orange-50" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-300 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-purple-200 text-purple-900 text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Meet the Founder</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-rose-500 to-orange-500 bg-clip-text text-transparent">
              Stephanie Siriwardhana
            </h1>

            <p className="text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              A storyteller, creator, and woman turning pain into purpose and art
              into healing
            </p>
          </motion.div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/50">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1770235622504-3851a96ac6ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBwb3J0cmFpdCUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NzMzMjYxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Stephanie Siriwardhana"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl shadow-purple-100/50 p-12 border border-purple-100/50"
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                Stephanie Siriwardhana is a storyteller, a creator, and a woman
                who has spent her life turning pain into purpose and art into
                healing. Born in Sri Lanka and raised across continents,
                Stephanie has always believed that love, dignity, and hope have
                the power to transform lives and that no one should ever feel
                unseen.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                She first stepped into the public eye as Miss Sri Lanka for Miss
                Universe, later becoming a television host, singer, performer, and
                creative voice trusted by brands and audiences across the country.
                But behind the stages and the spotlight, her true calling has
                always been service. Stephanie is the Founder of the Infinite
                Grace Foundation, where she works with prisoners, survivors,
                children, and vulnerable communities to restore dignity, purpose,
                and possibility in places where hope is often forgotten.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                Her work spans many worlds; music, mental health, rehabilitation,
                corporate training, women's empowerment, and youth leadership. She
                speaks openly about her own journey through mental health
                struggles, reminding people that it is okay to not be okay, and
                that healing begins the moment someone feels seen.
              </p>

              <div className="my-8 p-8 bg-gradient-to-br from-purple-50 to-rose-50 rounded-2xl border border-purple-200/50">
                <p className="text-xl text-center text-purple-900 font-light italic">
                  "I See You," her debut single and national campaign, is the
                  heart of that message.
                </p>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                It is a movement built on compassion, rooted in lived experience,
                and created to remind every person that their story matters.
                Through music, mirrors, carnivals, journals, ambassador networks,
                and year-long mental health initiatives, Stephanie is leading a
                new kind of national conversation, one grounded in love, courage,
                and humanity.
              </p>

              <p className="text-gray-700 leading-relaxed mb-6">
                Stephanie believes that real change begins when we dare to see
                ourselves and each other with kindness and love because love never
                fails. Her mission is simple and powerful: to help people find
                their light again and to build a world where nobody has to suffer
                in silence.
              </p>

              <div className="mt-8 p-8 bg-gradient-to-r from-purple-600 via-rose-500 to-orange-400 rounded-2xl text-white text-center">
                <p className="text-xl font-light mb-2">This is her journey.</p>
                <p className="text-xl font-light mb-2">This is her heart.</p>
                <p className="text-2xl font-bold">Welcome to I See You.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
              A Life of Impact
            </h2>
            <p className="text-xl text-gray-600">
              From stages to service, creating change in every space
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white rounded-2xl shadow-lg shadow-purple-100/50 border border-purple-100/50 hover:shadow-xl transition-all text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-rose-400 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-rose-500 bg-clip-text text-transparent">
              Areas of Focus
            </h2>
            <p className="text-xl text-gray-600">
              Her work spans many worlds, united by one mission
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {focus.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-white rounded-3xl shadow-xl shadow-purple-100/50 border border-purple-100/50 hover:shadow-2xl transition-all"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">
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

      {/* Mission Statement */}
      <section className="py-24 px-6 lg:px-8 bg-gradient-to-r from-purple-600 via-rose-500 to-orange-400">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <Heart className="w-20 h-20 text-white mx-auto mb-6 opacity-80" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Her Mission
            </h2>
            <p className="text-2xl text-white/90 mb-8 leading-relaxed">
              To help people find their light again and to build a world where
              nobody has to suffer in silence.
            </p>
            <p className="text-xl text-white/80 italic">
              "Real change begins when we dare to see ourselves and each other
              with kindness and love — because love never fails."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/50 h-96"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1631295161934-ec6c829d282a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBzdXBwb3J0JTIwaGFuZHMlMjB0b2dldGhlcnxlbnwxfHx8fDE3NzMzMjYxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Community Support"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent flex items-end p-8">
                <p className="text-white text-xl font-semibold">
                  Building Community
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-rose-200/50 h-96"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1589220286904-3dcef62c68ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVwaGFuaWUlMjBzaXJpd2FyZGhhbmElMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzMzMjYxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Empowerment"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/50 to-transparent flex items-end p-8">
                <p className="text-white text-xl font-semibold">
                  Empowering Others
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
