export default function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Echoes of Bathala',
    description: 'Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an Open-Core Bare-Metal C# Stack',
    url: 'https://project-echoes.vercel.app',
    logo: 'https://project-echoes.vercel.app/og-image.png',
    foundingDate: '2026',
    founders: [
      {
        '@type': 'Person',
        name: 'Mark Joseph D. Amarille',
        jobTitle: 'Lead Systems Architect & Backend Engineer',
        url: 'https://github.com/Markism-JA',
      },
      {
        '@type': 'Person',
        name: 'Andrei Dimasaka',
        jobTitle: 'Game Client Developer',
        url: 'https://github.com/AndreiDimasaka',
      },
      {
        '@type': 'Person',
        name: 'Ron Sherwin Bugarin',
        jobTitle: 'Backend & API Developer',
        url: 'https://github.com/Doffy777',
      },
      {
        '@type': 'Person',
        name: 'Matthew Molina',
        jobTitle: 'Lead Game Client Dev & UI/UX Designer',
        url: 'https://github.com/coderold',
      },
    ],
    sameAs: [
      'https://github.com/Markism-JA',
      'https://github.com/AndreiDimasaka',
      'https://github.com/Doffy777',
      'https://github.com/coderold',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Echoes of Bathala',
    description: 'Vertical Multiplayer Stack - Open-Core Bare-Metal C# Infrastructure for Game Development',
    url: 'https://project-echoes.vercel.app',
    inLanguage: 'en-US',
    copyrightYear: 2026,
    copyrightHolder: {
      '@type': 'Organization',
      name: 'Echoes of Bathala Team',
    },
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Echoes of Bathala Multiplayer Stack',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Cross-platform',
    description: 'Open-core bare-metal C# multiplayer stack eliminating cloud CCU taxes and R&D risk for indie game developers',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      description: 'MIT licensed core with optional premium Unity Workbench tools',
    },
    programmingLanguage: 'C#',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
    </>
  );
}
