'use client';

import { motion } from 'framer-motion';
import { Github, Sparkles } from 'lucide-react';
import Image from 'next/image';

const teamMembers = [
  {
    name: 'Mark Joseph D. Amarille',
    role: 'Lead Systems Architect & Backend Engineer',
    bio: 'Leads backend infrastructure and systems design. Specializes in distributed physics engines, multiplayer networking, and developer tooling ecosystems that enable rapid game development.',
    image: 'https://github.com/Markism-JA.png',
    github: 'https://github.com/Markism-JA',
  },
  {
    name: 'Andrei Dimasaka',
    role: 'Game Client Developer',
    bio: 'Specializes in character systems and combat mechanics. Expert in animation pipelines, ability frameworks, and translating cultural narratives into engaging interactive gameplay experiences.',
    image: 'https://github.com/AndreiDimasaka.png',
    github: 'https://github.com/AndreiDimasaka',
  },
  {
    name: 'Ron Sherwin Bugarin',
    role: 'Backend & API Developer',
    bio: 'Architects scalable backend services and RESTful APIs. Focuses on player progression systems, real-time event handling, and narrative-driven game logic implementation.',
    image: 'https://github.com/Doffy777.png',
    github: 'https://github.com/Doffy777',
  },
  {
    name: 'Matthew Molina',
    role: 'Lead Game Client Dev & UI/UX Designer',
    bio: 'Oversees client architecture and player experience design. Specializes in world-building, interface systems, AI behavior design, and cohesive audiovisual presentation that brings games to life.',
    image: 'https://github.com/coderold.png',
    github: 'https://github.com/coderold',
  },
];

export default function Team() {
  return (
    <section id="team" className="relative bg-bathala-navy py-20 overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-10 left-10 w-64 h-64 bg-bathala-teal/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-10 right-10 w-80 h-80 bg-bathala-mint/5 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.h2 
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4 leading-tight"
            whileInView={{
              textShadow: [
                "0 0 20px rgba(110, 182, 166, 0.3)",
                "0 0 40px rgba(168, 230, 207, 0.4)",
                "0 0 20px rgba(110, 182, 166, 0.3)",
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            viewport={{ once: false }}
          >
            Meet the Team
          </motion.h2>
          <p className="text-lg sm:text-xl text-bathala-light/80 max-w-2xl mx-auto px-4">
            Four passionate technopreneurs building the future of multiplayer gaming
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              viewport={{ once: true }}
              className="glass hover:border-bathala-teal transition-all duration-300 overflow-hidden group relative"
              style={{ perspective: "1000px" }}
            >
              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-bathala-teal/0 via-bathala-mint/0 to-bathala-sky/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                animate={{
                  background: [
                    "radial-gradient(circle at 0% 0%, rgba(110, 182, 166, 0.1) 0%, transparent 50%)",
                    "radial-gradient(circle at 100% 100%, rgba(168, 230, 207, 0.1) 0%, transparent 50%)",
                    "radial-gradient(circle at 0% 0%, rgba(110, 182, 166, 0.1) 0%, transparent 50%)",
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Profile Image */}
              <div className="relative w-full aspect-square bg-bathala-void/50 overflow-hidden p-3">
                <motion.div 
                  className="relative w-full h-full rounded-lg overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    fill
                    className="object-cover"
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </motion.div>
                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-bathala-navy via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>

              {/* Member Info */}
              <div className="p-6 relative z-10">
                <motion.h3 
                  className="font-display text-xl font-semibold text-bathala-lightGold mb-2"
                  whileHover={{
                    color: "#b1ead3",
                    transition: { duration: 0.2 }
                  }}
                >
                  {member.name}
                </motion.h3>
                <p className="text-bathala-teal text-sm font-medium mb-3">{member.role}</p>
                <p className="text-bathala-light/80 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>

                {/* Social Links */}
                <div className="flex items-center pt-4 border-t border-bathala-gold/20">
                  <motion.a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-bathala-gold/10 hover:bg-bathala-teal/20 transition-colors"
                    aria-label={`${member.name}'s GitHub profile`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Github className="w-4 h-4 text-bathala-light" />
                  </motion.a>
                </div>
              </div>

              {/* Corner sparkle */}
              <motion.div
                className="absolute top-4 right-4 text-bathala-teal/30"
                animate={{
                  rotate: [0, 180, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.5
                }}
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Team Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 relative"
        >
          <motion.div 
            className="relative glass border-l-4 border-bathala-teal p-8 md:p-12 overflow-hidden"
            whileHover={{ 
              borderColor: "rgba(168, 230, 207, 1)",
              transition: { duration: 0.3 }
            }}
          >
            {/* Background gradient accent */}
            <motion.div 
              className="absolute top-0 right-0 w-64 h-64 bg-bathala-teal/5 rounded-full blur-3xl -z-10"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 w-64 h-64 bg-bathala-mint/5 rounded-full blur-3xl -z-10"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
            
            {/* Quote mark */}
            <motion.div 
              className="absolute top-6 left-6 text-bathala-teal/20 text-6xl font-display leading-none"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              viewport={{ once: true }}
            >
              "
            </motion.div>
            
            <motion.p 
              className="text-bathala-light/90 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto relative z-10 italic"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              viewport={{ once: true }}
            >
              United by a vision to eliminate multiplayer infrastructure barriers and showcase
              Philippine mythology to the world, we're building what larger studios spend years
              and millions attempting. This is just the beginning.
            </motion.p>
            
            {/* Closing quote mark */}
            <motion.div 
              className="absolute bottom-6 right-6 text-bathala-mint/20 text-6xl font-display leading-none"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              viewport={{ once: true }}
            >
              "
            </motion.div>

            {/* Floating sparkles */}
            <motion.div
              className="absolute top-1/4 right-1/4 text-bathala-sky/30"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="w-5 h-5" />
            </motion.div>
            <motion.div
              className="absolute bottom-1/3 left-1/3 text-bathala-lavender/30"
              animate={{
                y: [0, 15, 0],
                rotate: [360, 180, 0],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            >
              <Sparkles className="w-4 h-4" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
