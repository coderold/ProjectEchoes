# Echoes of Bathala

**The Vertical Multiplayer Stack**

> Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an Open-Core Bare-Metal C# Stack

---

## 🎮 What We Build

**Echoes of Bathala** is a dual venture delivering both infrastructure and a flagship game:

### 🏗️ The Infrastructure
An **open-core bare-metal C# multiplayer stack** that eliminates the two-year, million-dollar R&D barrier indie and AA studios face when building server-authoritative multiplayer games.

### 🎯 The Game
A **Philippine mythology-inspired action-RPG** showcasing the stack's capabilities—60 Hz FPS-grade combat, persistent worlds, and fair server-authoritative economies.

---

## 🚨 The Problem We Solve

Indie and AA multiplayer game studios face a brutal triple threat:

### 1. P2P & Unity Servers Don't Scale
- Peer-to-peer invites cheating and host-disconnect match drops
- Headless Unity servers waste CPU/RAM on visual engine overhead and managed GC pauses

### 2. Metered Cloud CCU Taxes
- Photon Public Cloud charges escalate: $125/mo (500 CCU), $250/mo (1,000 CCU), $500/mo (2,000 CCU)
- As players love the game and stay online longer, server rent eats studio profit

### 3. Prohibitive Custom R&D
- Building a custom bare-metal backend normally takes 2–3 years and $250k–$1M+ before a playable game ships
- Most teams run out of runway before launch

**The Player-Side Gap:** PC action-RPG players want skill-based, persistent worlds with fair server-authoritative economies—not pay-to-win crypto schemes or instanced lobbies.

---

## ✨ Our Solution: The Vertical Stack

We built the infrastructure **you wish existed** when you started your multiplayer project.

### Core Components

#### 🔧 Open-Source Foundation (MIT & Apache 2.0)
- **ZeroAlloc Core** - Memory, Platform, MacroBench (Live on NuGet v0.1.0; 4-OS CI green)
- **Lakas Physics** - Headless 60 Hz collision (3.92 ms / 16.67 ms tick with 55k entities; 0 B GC)
- **UltraGate** - 4-tier transport & failover (10–12 µs TCP; 2.5–3.1 µs SHM; 0 B GC)
- **MetaState** - In-memory world aggregation (Real-time state without DB locks)
- **Observability** - Practically invisible telemetry (Benchmark-verified; native ClickHouse + Grafana)

#### 💎 Commercial Premium Tools
- **Unity Workbench** - 6-tool data-driven suite for rapid game development
  - Quest design, VFX timeline, collision authoring, and more
  - Patch & rebalance game in days, not months

### Why This Matters

**60 Hz FPS-Grade Combat**
- Most MMOs run at sluggish 10–20 Hz
- We run at **60 Hz (16.67 ms budget)**, matching competitive FPS games
- Lakas processes 55k entities in 3.92 ms (under 24% of a 60 Hz frame) on a 2-core laptop CPU

**Data-Driven Design**
- Biomes, loot, and combat rules compile from data rather than hardcoded scripts
- Gives a tiny team live-ops iteration speed

---

## 🎯 Flagship Game: Echoes of Bathala

An **action-RPG inspired by Philippine mythology** that proves the stack works.

### Game Features
- **60 Hz Server-Authoritative Combat** - Skill-based, fair PvP and PvE
- **Persistent Open World** - No instanced lobbies; real exploration
- **Philippine Mythology Theme** - Bathala, forest spirits (diwata), and folklore creatures
- **Fair Economy** - No pay-to-win; server-validated transactions
- **Data-Driven Content** - New biomes and quests deployed without client patches

### Target Audience
- PC action-RPG players seeking skill-based multiplayer
- Players tired of pay-to-win mechanics
- Fans of mythology-inspired worlds (like God of War, Hades)
- Southeast Asian market hungry for local cultural representation

---

## 💰 Business Model

### Two-Stage Open-Core Strategy

#### Stage 1: Flagship Game (B2C)
**Revenue Stream:** Premium game sales + optional cosmetic DLC
- Launch at $20–$30 (comparable to Valheim, Terraria)
- Self-host on bare metal (Hetzner AX52: €59/mo for 500–1,000 CCU)
- Profit scales with sales, not CCU

**Goal:** Prove technical execution and build showcase portfolio

#### Stage 2: Infrastructure Platform (B2B)
**Revenue Stream:** Commercial licenses for Unity Workbench tools
- Core stack remains MIT/Apache 2.0 (free forever)
- Premium tools: $499–$1,499 per seat for professional studios
- Support contracts for enterprise studios

**Target Market:**
- Indie studios (5–20 devs) building multiplayer games
- AA studios seeking bare-metal cost efficiency
- Educational institutions teaching game server programming

---

## 📊 Market Opportunity

### TAM (Total Addressable Market)
**$9.4B** - Global multiplayer game server infrastructure market (2026)

### SAM (Serviceable Addressable Market)
**$940M** - Indie/AA studios + open-source-friendly developers (10% of TAM)

### SOM (Serviceable Obtainable Market)
**$9.4M–$18.8M** - 1–2% of SAM over 3 years (conservative penetration)

---

## 🏆 Competitive Advantage

| Feature | Echoes of Bathala | Photon | SpatialOS |
|---------|-------------------|--------|-----------|
| **Cost Model** | Bare-metal; fixed | Per-CCU metered | Per-CCU metered |
| **Tick Rate** | 60 Hz (16.67 ms) | 10–20 Hz typical | 10–20 Hz typical |
| **Source Access** | Full MIT/Apache 2.0 | Closed | Closed |
| **Lock-In** | None; self-hostable | Platform dependent | Platform dependent |
| **Unity Workbench** | Included premium tools | None | None |

**Key Differentiator:** We're the only solution offering **60 Hz server-authoritative physics** with **zero-GC bare-metal infrastructure** that you can **self-host** without vendor lock-in.

---

## 🚀 Proof of Execution

### Technical Validation
- ✅ **3 live NuGet packages** (ZeroAlloc.Memory, Platform, MacroBench v0.1.0) with green 4-OS CI
- ✅ **60 Hz physics benchmark** - 3.92 ms for 55k entities (measured, not marketing)
- ✅ **Zero-GC networking** - 10–12 µs TCP latency with 0 B allocations
- ✅ **Data-driven pipelines** - Quest, VFX, and collision tools prototyped

### Feasibility
- **Bootstrap-Ready:** Core stack built by 4-person team in academic timeline
- **Financially Viable:** Bare-metal hosting (€59/mo) vs. Photon ($500/mo for 2,000 CCU) = 8.5x cost advantage
- **Scalable Team:** Data-driven design enables small team to iterate fast

---

## 👥 The Team

**Four passionate technopreneurs** united by a vision to democratize multiplayer game development.

### Mark Joseph D. Amarille
**Lead Systems Architect & Backend Engineer**
- Leads backend infrastructure and systems design
- Specializes in distributed physics engines, multiplayer networking, and developer tooling

### Andrei Dimasaka
**Game Client Developer**
- Specializes in character systems and combat mechanics
- Expert in animation pipelines, ability frameworks, and translating cultural narratives into gameplay

### Ron Sherwin Bugarin
**Backend & API Developer**
- Architects scalable backend services and RESTful APIs
- Focuses on player progression systems, real-time event handling, and narrative-driven game logic

### Matthew Molina
**Lead Game Client Dev & UI/UX Designer**
- Oversees client architecture and player experience design
- Specializes in world-building, interface systems, AI behavior, and audiovisual presentation

> *"United by a vision to eliminate multiplayer infrastructure barriers and showcase Philippine mythology to the world, we're building what larger studios spend years and millions attempting. This is just the beginning."*

---

## 📈 3-Year Vision

### Year 1 (2027): Foundation
- Launch flagship game Echoes of Bathala (Early Access)
- Achieve 10,000+ wishlists pre-launch
- Target 2,000–5,000 sales in first quarter
- Gather player feedback and iterate

### Year 2 (2028): Growth
- Full game launch with expanded content
- Begin B2B outreach to indie studios
- Launch Unity Workbench commercial licenses
- Target 15,000–25,000 total game sales

### Year 3 (2029): Scale
- Establish infrastructure platform as viable B2B product
- Support 10–20 paying studio clients
- Expand team and capabilities
- Explore international market expansion

---

## 🌟 Why We're Different

### For Players
✅ **Fair, skill-based gameplay** - No pay-to-win mechanics  
✅ **Cultural representation** - Philippine mythology brought to life  
✅ **Smooth combat** - 60 Hz server tick rate like competitive shooters  
✅ **Persistent world** - Real exploration, not instanced lobbies  

### For Studios
✅ **Open-source freedom** - MIT/Apache 2.0, no vendor lock-in  
✅ **Cost-effective** - Self-host on bare metal, avoid CCU taxes  
✅ **Production-ready** - Battle-tested in our own flagship game  
✅ **Fast iteration** - Data-driven tools accelerate development  

### For Investors
✅ **Dual revenue streams** - B2C game sales + B2B tool licensing  
✅ **Technical validation** - Live code, benchmarks, working prototypes  
✅ **Bootstrap feasibility** - Proven 4-person team execution  
✅ **De-risked approach** - Build game first, pivot to B2B if needed  

---

## 📞 Get Involved

### For Players
🎮 **Wishlist the game** - Stay updated on launch  
🌐 **Join our community** - Discord, Twitter, Reddit  
🧪 **Early access testing** - Sign up for alpha/beta  

### For Studios
🛠️ **Explore the stack** - Open-source repos on GitHub  
💬 **Schedule a demo** - See Unity Workbench in action  
🤝 **Partnership opportunities** - Early adopter discounts  

### For Investors
📧 **Contact us** - team@echoes.ph  
📊 **Pitch deck** - [View full presentation](/pitch)  
💼 **Investment inquiry** - Let's discuss how we scale together  

---

## 🔗 Links

- **Website:** [project-echoes.vercel.app](https://project-echoes.vercel.app)
- **Full Pitch Deck:** [/pitch](/pitch)
- **Developer Guide:** [DEV_GUIDE.md](./DEV_GUIDE.md)
- **Testing Guide:** [TESTING_GUIDE.md](./TESTING_GUIDE.md)
- **Production Features:** [PRODUCTION_READY.md](./PRODUCTION_READY.md)

---

## 📜 License

- **Core Infrastructure:** MIT & Apache 2.0 (open-source forever)
- **Unity Workbench Tools:** Commercial licenses
- **This Website:** Part of academic coursework (BM2506)

---

## 🌟 Our Mission

**To eliminate the multiplayer infrastructure barrier** that prevents talented indie and AA studios from building the games they envision, while showcasing the rich cultural heritage of the Philippines to a global gaming audience.

---

**Built with passion by four technopreneurs in the Philippines 🇵🇭**

*Echoes of Bathala* - Where mythology meets innovation.

---

**Last Updated:** November 29, 2026  
**Status:** Production-Ready & Investor-Ready  
**Next Milestone:** Full Launch Preparation
