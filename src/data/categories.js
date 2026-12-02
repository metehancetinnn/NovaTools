/**
 * MC NovaTools - Category System
 * Modern, scalable category architecture
 */

export const categories = [
  {
    slug: 'education',
    // One tool, so the card opens it directly instead of a hub page.
    href: '/tools/education/pre-post-results/',
    name: 'School Counseling',
    shortName: 'Counseling',
    description: 'Turn before and after survey answers from a counseling lesson or small group into results by objective, a chart and a summary.',
    shortDescription: 'Pre/post results for counselors',
    icon: 'trending-up',
    color: '#2563EB',
    gradient: 'from-blue-500/20 to-indigo-500/20',
    featured: true,
    toolCount: 0,
    tags: ['school counseling', 'pre post', 'survey', 'results'],
    meta: {
      title: 'Pre/Post Results Builder for School Counselors | MC NovaTools',
      description: 'Turn before and after survey answers into matched-student results by objective, a chart and a summary. Answers stay in your browser.',
      keywords: 'pre post survey results, school counselor data'
    }
  },
  {
    slug: 'finance-tools',
    name: 'Finance Tools',
    shortName: 'Finance',
    description: 'Mortgage calculators, compound interest, tax estimators, retirement planners and more financial tools.',
    shortDescription: 'Calculators for your money',
    icon: 'trending-up',
    color: '#10B981',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    featured: true,
    toolCount: 0,
    tags: ['finance', 'mortgage', 'tax', 'calculator', 'investment'],
    meta: {
      title: 'Free Financial Calculators - Mortgage, Tax, Investment | NovaTools',
      description: 'Free financial tools: mortgage calculator, tax estimator, compound interest, retirement planner. Plan your financial future.',
      keywords: 'mortgage calculator, tax calculator, compound interest, retirement planner'
    }
  },
  {
    slug: 'developer-tools',
    name: 'Developer Tools',
    shortName: 'Dev',
    description: 'JSON formatter, regex tester, base64 converter, code minifiers and developer utilities.',
    shortDescription: 'Tools for developers',
    icon: 'code',
    color: '#F59E0B',
    gradient: 'from-amber-500/20 to-yellow-500/20',
    featured: true,
    toolCount: 0,
    tags: ['developer', 'json', 'code', 'regex', 'base64'],
    meta: {
      title: 'Free Developer Tools - JSON, Regex, Code | NovaTools',
      description: 'Free developer utilities: JSON formatter, regex tester, base64 converter, code minifier. Built for developers.',
      keywords: 'json formatter, regex tester, base64 converter, code minifier'
    }
  },
  {
    slug: 'converters',
    name: 'Converters',
    shortName: 'Convert',
    description: 'Unit converter, currency converter, time converter, number base converter and more.',
    shortDescription: 'Convert anything',
    icon: 'repeat',
    color: '#EC4899',
    gradient: 'from-pink-500/20 to-rose-500/20',
    featured: true,
    toolCount: 0,
    tags: ['converter', 'unit', 'currency', 'time', 'calculation'],
    meta: {
      title: 'Free Online Converters - Units, Currency, Time | NovaTools',
      description: 'Free converters: units, currency, time zones, number bases. Accurate and easy to use.',
      keywords: 'unit converter, currency converter, time converter, calculator'
    }
  },
  {
    slug: 'calculator-tools',
    name: 'Calculators',
    shortName: 'Calculate',
    description: 'Scientific calculator, percentage calculator, BMI calculator, age calculator and more.',
    shortDescription: 'All types of calculators',
    icon: 'calculator',
    color: '#06B6D4',
    gradient: 'from-cyan-500/20 to-sky-500/20',
    featured: false,
    toolCount: 0,
    tags: ['calculator', 'math', 'scientific', 'bmi', 'percentage'],
    meta: {
      title: 'Free Online Calculators - Scientific, BMI, Math | NovaTools',
      description: 'Free calculators: scientific, BMI, percentage, age calculator. Simple and accurate tools.',
      keywords: 'calculator, scientific calculator, bmi calculator, math tools'
    }
  },
  {
    slug: 'security-tools',
    name: 'Security Tools',
    shortName: 'Security',
    description: 'Password generator, hash generator, UUID generator, encryption tools and security utilities.',
    shortDescription: 'Protect your data',
    icon: 'shield',
    color: '#6366F1',
    gradient: 'from-indigo-500/20 to-violet-500/20',
    featured: false,
    toolCount: 0,
    tags: ['security', 'password', 'hash', 'encrypt', 'uuid'],
    meta: {
      title: 'Free Security Tools - Password, Hash, Encrypt | NovaTools',
      description: 'Free security tools: password generator, hash generator, UUID generator, encryption. Keep your data safe.',
      keywords: 'password generator, hash generator, uuid, encryption tools'
    }
  },
  {
    slug: 'design-tools',
    name: 'Design Tools',
    shortName: 'Design',
    description: 'Logo maker, business card creator, mockup generator, wireframe tools and design utilities.',
    shortDescription: 'Create visuals',
    icon: 'palette',
    color: '#D946EF',
    gradient: 'from-fuchsia-500/20 to-purple-500/20',
    featured: false,
    toolCount: 0,
    tags: ['design', 'logo', 'mockup', 'wireframe', 'create'],
    meta: {
      title: 'Free Design Tools - Logo, Mockup, Wireframe | NovaTools',
      description: 'Free design tools: logo maker, business card creator, mockup generator. Create stunning visuals.',
      keywords: 'logo maker, mockup generator, wireframe tool, design creator'
    }
  }
];

/**
 * Get category by slug
 */
export function getCategory(slug) {
  return categories.find(c => c.slug === slug) || null;
}

/**
 * Get featured categories
 */
export function getFeaturedCategories() {
  return categories.filter(c => c.featured);
}

/**
 * Get all category slugs for routing
 */
export function getCategorySlugs() {
  return categories.map(c => c.slug);
}

export default categories;
