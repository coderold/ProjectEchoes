'use client';

import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import Image from 'next/image';

/**
 * Team section — asymmetric grid.
 * Lead (Mark) gets a large col-span-2 card; the other three are compact.
 * No hover:scale. Border/shadow feedback only.
 */

const teamMembers = [
  {
    name: 'Mark Joseph D. Amarille',
    handle: 'Markism-JA',
    role: 'Lead Systems Architect',
    bio: 'Engineered the physics engine, networking stack, Unity tooling ecosystem, and backend infrastructure from scratch. The technical foundation of everything the stack does.',
    image: 'https://github.com/Markism-JA.png',
    github: 'https://github.com/Markism-JA',
    featured: true,
  },
  {
    name: 'Andrei Dimasaka',
    handle: 'AndreiDimasaka',
    role: 'Game Client Developer',
    bio: 'Full character animation pipeline — rigging, combat, ability systems, inventory, and boss mechanics. Turns mythology into gameplay.',
    image: 'https://github.com/AndreiDimasaka.png',
    github: 'https://github.com/AndreiDimasaka',
    featured: false,
  },
  {
    name: 'Ron Sherwin Bugarin',
    handle: 'Doffy777',
    role: 'Backend & API Developer',
    bio: 'REST APIs, player state, real-time events, and the branching quest system with adaptive difficulty.',
    image: 'https://github.com/Doffy777.png',
    github: 'https://github.com/Doffy777',
    featured: false,
  },
  {
    name: 'Matthew Molina',
    handle: 'coderold',
    role: 'Lead Game Client Dev & UI/UX',
    bio: 'Terrain, environments, UI systems, character creation, monster AI, authentication, game loop, and SFX integration.',
    image: 'https://github.com/coderold.png',
    github: 'https://github.com/coderold',
    featured: false,
  },
];

const featured = teamMembers.find((m) => m.featured)!;
const rest = teamMembers.filter((m) => !m.featured);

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

        {/* Asymmetric grid — Mark full-width top row, 3 compact cards below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Featured card — full width row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            viewport={{ once: true }}
            className="md:col-span-3 rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 overflow-hidden hover:border-bathala-teal/35 transition-colors duration-150 group"
          >
            <div className="flex flex-col sm:flex-row h-full">
              {/* Image */}
              <div className="relative sm:w-72 aspect-square sm:aspect-auto shrink-0 bg-bathala-forest/60 sm:max-h-64">
                <Image
                  src={featured.image}
                  alt={`${featured.name}, ${featured.role}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, 224px"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to right, transparent 60%, rgba(11,33,27,0.5))' }}
                  aria-hidden="true"
                />
              </div>
              {/* Content */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-2 font-body">
                    {featured.role}
                  </p>
                  <h3 className="font-display font-700 text-bathala-ivory text-xl mb-3 leading-snug">
                    {featured.name}
                  </h3>
                  <p className="text-bathala-ivory/65 text-sm leading-relaxed font-body max-w-[42ch]">
                    {featured.bio}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-bathala-muted text-xs hover:text-bathala-teal-bright transition-colors duration-150 font-body"
                    aria-label={`${featured.name} on GitHub`}
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                    @{featured.handle}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Three compact cards */}
          {rest.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: (i + 1) * 0.07 }}
              viewport={{ once: true }}
              className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 overflow-hidden hover:border-bathala-teal/35 transition-colors duration-150 group"
            >
              {/* Image strip */}
              <div className="relative w-full aspect-[3/2] bg-bathala-forest/60">
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(7,17,15,0.85))' }}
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
