'use client';

import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import Image from 'next/image';

const teamMembers = [
  {
    name: 'Mark Joseph D. Amarille',
    role: 'Lead Systems Architect & Backend Engineer',
    bio: 'Engineered the entire physics system, Unity tooling ecosystem, and backend infrastructure from scratch. Architected the multiplayer engine powering every networked interaction.',
    image: 'https://github.com/Markism-JA.png',
    github: 'https://github.com/Markism-JA',
  },
  {
    name: 'Andrei Dimasaka',
    role: 'Game Client Developer',
    bio: 'Engineered the complete character animation pipeline from rigging to combat execution. Built ability systems, input architecture, inventory management, and boss fight mechanics. Transforms Philippine mythology into responsive, fluid gameplay experiences.',
    image: 'https://github.com/AndreiDimasaka.png',
    github: 'https://github.com/AndreiDimasaka',
  },
  {
    name: 'Ron Sherwin Bugarin',
    role: 'Backend & API Developer',
    bio: 'Architected scalable REST APIs and backend services handling player state, progression, and real-time events. Co-engineered the dynamic questing system with branching narratives and adaptive difficulty based on player choices.',
    image: 'https://github.com/Doffy777.png',
    github: 'https://github.com/Doffy777',
  },
  {
    name: 'Matthew Molina',
    role: 'Lead Game Client Dev & UI/UX Designer',
    bio: 'Orchestrates team workflows and owns the complete player experience. Built terrains, environments, UI systems, character creation, monster AI and combat behaviors, authentication, game loop, plus SFX/music integration.',
    image: 'https://github.com/coderold.png',
    github: 'https://github.com/coderold',
  },
];

export default function Team() {
  return (
    <section id="team" className="relative bg-bathala-navy py-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4 leading-tight">
            Meet the Team
          </h2>
          <p className="text-lg sm:text-xl text-bathala-light/80 max-w-2xl mx-auto px-4">
            Four passionate technopreneurs building the future of multiplayer gaming
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass hover:border-bathala-gold transition-all duration-300 overflow-hidden group"
            >
              {/* Profile Image */}
              <div className="relative w-full aspect-square bg-bathala-void/50 overflow-hidden p-3">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-bathala-navy via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>

              {/* Member Info */}
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-bathala-lightGold mb-2">
                  {member.name}
                </h3>
                <p className="text-bathala-gold text-sm font-medium mb-3">{member.role}</p>
                <p className="text-bathala-light/80 text-sm leading-relaxed mb-4">
                  {member.bio}
                </p>

                {/* Social Links */}
                <div className="flex items-center pt-4 border-t border-bathala-gold/20">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-bathala-gold/10 hover:bg-bathala-gold/20 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4 text-bathala-light" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 glass p-8 text-center"
        >
          <p className="text-bathala-light/90 text-lg leading-relaxed max-w-3xl mx-auto">
            United by a vision to eliminate multiplayer infrastructure barriers and showcase
            Philippine mythology to the world, we're building what larger studios spend years
            and millions attempting. This is just the beginning.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
