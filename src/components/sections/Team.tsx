'use client';

import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import Image from 'next/image';

const teamMembers = [
  {
    name: 'Mark Joseph D. Amarille',
    handle: 'Markism-JA',
    role: 'Lead Systems Architect & Technical Director',
    bio: 'Architect of the physics engine, networking stack, and Unity tooling ecosystem. Designed the backend infrastructure from the ground up, establishing the technical foundation of the project.',
    image: 'https://github.com/Markism-JA.png',
    github: 'https://github.com/Markism-JA',
  },
  {
    name: 'Andrei Dimasaka',
    handle: 'AndreiDimasaka',
    role: 'Game Designer & Client Developer',
    bio: 'Drives the game\'s core design vision — enemy and player stat systems, combat balance, and overall game direction. Also developed the character animation pipeline, covering rigging, combat, ability systems, and inventory.',
    image: 'https://github.com/AndreiDimasaka.png',
    github: 'https://github.com/AndreiDimasaka',
  },
  {
    name: 'Ron Sherwin Bugarin',
    handle: 'Doffy777',
    role: 'Backend, API & Blockchain Developer',
    bio: 'Developer of the REST APIs, player state management, real-time event systems, and branching quest engine with adaptive difficulty. Led the testnet blockchain integration and crypto filing, with additional contributions to backend architecture.',
    image: 'https://github.com/Doffy777.png',
    github: 'https://github.com/Doffy777',
  },
  {
    name: 'Matthew Molina',
    handle: 'coderold',
    role: 'Lead Client Developer & UI/UX',
    bio: 'Leads the team\'s Unity workflow and development standards. Developed the authentication system, terrain and environment systems, UI, character creation, monster AI systems, game loop, and sound design integration.',
    image: 'https://github.com/coderold.png',
    github: 'https://github.com/coderold',
  },
];

export default function Team() {
  return (
    <section
      id="team"
      className="relative bg-bathala-ink py-24 lg:py-32"
      aria-labelledby="team-heading"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-14 max-w-xl"
        >
          <p className="text-bathala-teal text-sm font-medium tracking-widest uppercase mb-3 font-body">
            The team
          </p>
          <h2
            id="team-heading"
            className="font-display font-800 text-bathala-ivory leading-tight"
            style={{ fontSize: 'clamp(1.875rem, 4vw, 3rem)' }}
          >
            Four builders.<br />One working product.
          </h2>
        </motion.div>

        {/* Equal grid — 1 col mobile, 2 col sm, 4 col lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.07 }}
              viewport={{ once: true }}
              className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 overflow-hidden hover:border-bathala-teal/35 transition-colors duration-150"
            >
              {/* Photo */}
              <div className="relative w-full aspect-square bg-bathala-forest/60">
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, transparent 55%, rgba(7,17,15,0.9))' }}
                  aria-hidden="true"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-1.5 font-body">
                  {member.role}
                </p>
                <h3 className="font-display font-700 text-bathala-ivory text-base mb-2 leading-snug">
                  {member.name}
                </h3>
                <p className="text-bathala-ivory/60 text-xs leading-relaxed font-body mb-4">
                  {member.bio}
                </p>
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-bathala-muted text-xs hover:text-bathala-teal-bright transition-colors duration-150 font-body"
                  aria-label={`${member.name} on GitHub`}
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  @{member.handle}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team statement */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-14 text-bathala-muted text-sm leading-relaxed font-body max-w-2xl border-t border-bathala-teal/10 pt-8"
        >
          United by one goal: eliminate multiplayer infrastructure barriers and ship a game
          that proves Philippine mythology belongs on the world stage — and that indie studios
          should never pay cloud-CCU rent to do it.
        </motion.p>
      </div>
    </section>
  );
}
