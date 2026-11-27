'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, User } from 'lucide-react';
import Image from 'next/image';

const teamMembers = [
  {
    name: 'Mark Joseph D. Amarille',
    role: 'Technical Lead',
    bio: 'Specialized in multiplayer architecture and high-performance C# systems.',
    image: '/team/mark.jpg', // Placeholder - replace with actual image
    github: '#',
    linkedin: '#',
    email: 'mark@echoes.ph',
  },
  {
    name: 'Andrei Dimasaka',
    role: 'Game Design Lead',
    bio: 'Expert in RPG systems and Philippine mythology integration.',
    image: '/team/andrei.jpg', // Placeholder - replace with actual image
    github: '#',
    linkedin: '#',
    email: 'andrei@echoes.ph',
  },
  {
    name: 'Ron Sherwin Bugarin',
    role: 'Backend Engineer',
    bio: 'Specialized in distributed systems and server infrastructure.',
    image: '/team/ron.jpg', // Placeholder - replace with actual image
    github: '#',
    linkedin: '#',
    email: 'ron@echoes.ph',
  },
  {
    name: 'Matthew Molina',
    role: 'DevOps & Infrastructure',
    bio: 'Expert in deployment automation and observability systems.',
    image: '/team/matthew.jpg', // Placeholder - replace with actual image
    github: '#',
    linkedin: '#',
    email: 'matthew@echoes.ph',
  },
];

export default function Team() {
  return (
    <section id="team" className="relative bg-bathala-navy">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Meet the Team
          </h2>
          <p className="text-xl text-bathala-light/80 max-w-2xl mx-auto">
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
              {/* Profile Image Placeholder */}
              <div className="relative w-full aspect-square bg-bathala-void/50 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <User className="w-24 h-24 text-bathala-gold/30 group-hover:text-bathala-gold/50 transition-colors" />
                </div>
                {/* Overlay gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-bathala-navy via-transparent to-transparent opacity-60" />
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
                <div className="flex items-center space-x-3 pt-4 border-t border-bathala-gold/20">
                  <a
                    href={member.github}
                    className="p-2 rounded-lg bg-bathala-gold/10 hover:bg-bathala-gold/20 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4 text-bathala-light" />
                  </a>
                  <a
                    href={member.linkedin}
                    className="p-2 rounded-lg bg-bathala-gold/10 hover:bg-bathala-gold/20 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4 text-bathala-light" />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="p-2 rounded-lg bg-bathala-gold/10 hover:bg-bathala-gold/20 transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4 text-bathala-light" />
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
            Philippine mythology to the world, we've built what larger studios spend years
            and millions attempting—and we're just getting started.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
