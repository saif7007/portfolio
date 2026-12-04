export const PERSONA_PROFILES = {
  recruiter: {
    id: 'recruiter',
    label: 'Hiring Manager',
    badge: 'PERSONA // HIRING & ROI',
    summary:
      'Production full-stack engineer at RCS Tech LLP delivering TRAXX, DHL, and RBL Bank systems—backed by mentorship leadership at Aptech.',
    defaultHeroTab: 'brief',
    defaultProjectMode: 'reel',
    highlightMetric: '2022–Present · Proven Delivery',
  },
  architect: {
    id: 'architect',
    label: 'Tech Lead',
    badge: 'PERSONA // SYSTEMS & ARCHITECTURE',
    summary:
      'React, Node.js, Express, MongoDB & SQL architectures engineered for predictable state, low-latency REST APIs, and resilient ops.',
    defaultHeroTab: 'signal',
    defaultProjectMode: 'arch',
    highlightMetric: 'Sub-30ms APIs · Zero-Drift Schemas',
  },
  client: {
    id: 'client',
    label: 'Client / Founder',
    badge: 'PERSONA // PRODUCT & EXECUTION',
    summary:
      'From discovery to shipped dashboards: turning fragmented operational workflows into calm, reliable web software teams trust daily.',
    defaultHeroTab: 'signal',
    defaultProjectMode: 'impact',
    highlightMetric: 'End-to-End · Rapid Delivery',
  },
};

export const PORTFOLIO_SCHEMA = {
  owner: 'Saif Khan',
  role: 'Full-stack Developer',
  company: 'RCS Tech LLP',
  location: 'Delhi, India',
  email: 'saif112340@gmail.com',
  projects: [
    {
      id: 'hotel',
      name: 'Hotel Management Dashboard',
      stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
      repo: 'https://github.com/saif7007/Hotel-management',
      live: 'https://hotel-management-uvvw.onrender.com/',
    },
    {
      id: 'traxx',
      name: 'TRAXX & DHL Asset Management',
      stack: ['React', 'Node.js', 'Secure REST APIs', 'Enterprise Ops'],
      client: 'TRAXX, DHL, RBL Bank (via RCS Tech LLP)',
    },
    {
      id: 'portfolio',
      name: 'AI-Interactive Portfolio & WebMCP Platform',
      stack: ['React 19', 'Three.js', 'WebMCP', 'Framer Motion', 'Web Speech API'],
      repo: 'https://github.com/saif7007/portfolio',
    },
  ],
  experience: [
    { company: 'RCS Tech LLP', role: 'Full-stack Developer', period: 'Jan 2026 - Present' },
    { company: 'Aptech Learning & Cyber Zone', role: 'Full-stack Instructor', period: 'Mar 2024 - Jan 2026' },
    { company: 'Dashamlav', role: 'IT Expert', period: 'Aug 2022 - Mar 2024' },
  ],
};

export function executePortfolioTool(toolName, args = {}, handlers = {}) {
  switch (toolName) {
    case 'get_experience':
      return {
        tool: 'get_experience',
        args,
        latencyMs: 4,
        data: PORTFOLIO_SCHEMA.experience,
      };
    case 'get_projects':
      return {
        tool: 'get_projects',
        args,
        latencyMs: 3,
        data: PORTFOLIO_SCHEMA.projects,
      };
    case 'navigate_to_section':
      if (args.section && handlers.navigateTo) {
        handlers.navigateTo(args.section);
      }
      return {
        tool: 'navigate_to_section',
        args,
        latencyMs: 2,
        status: 'navigated',
      };
    case 'set_viewer_persona':
      if (args.persona && handlers.setPersona) {
        handlers.setPersona(args.persona);
      }
      return {
        tool: 'set_viewer_persona',
        args,
        latencyMs: 2,
        status: 'persona_updated',
      };
    default:
      return {
        tool: 'get_portfolio_summary',
        args,
        latencyMs: 3,
        data: PORTFOLIO_SCHEMA,
      };
  }
}

export function registerWebMcpTools(handlers = {}) {
  if (typeof navigator === 'undefined') return () => {};
  const modelContext = navigator.modelContext;
  if (!modelContext || typeof modelContext.registerTool !== 'function') {
    return () => {};
  }

  const tools = [
    {
      name: 'get_portfolio_summary',
      description: 'Return structured profile, projects, and work history for Saif Khan.',
      inputSchema: { type: 'object', properties: {} },
      execute: () => executePortfolioTool('get_portfolio_summary', {}, handlers),
    },
    {
      name: 'navigate_to_section',
      description: 'Scroll the portfolio UI to a specific section (top, work, about, skills, experience, background, contact).',
      inputSchema: {
        type: 'object',
        properties: { section: { type: 'string' } },
        required: ['section'],
      },
      execute: (args) => executePortfolioTool('navigate_to_section', args, handlers),
    },
    {
      name: 'set_viewer_persona',
      description: 'Adapt the portfolio layout for recruiter, architect, or client persona.',
      inputSchema: {
        type: 'object',
        properties: { persona: { type: 'string', enum: ['recruiter', 'architect', 'client'] } },
        required: ['persona'],
      },
      execute: (args) => executePortfolioTool('set_viewer_persona', args, handlers),
    },
  ];

  const cleanups = [];
  tools.forEach((tool) => {
    try {
      const registration = modelContext.registerTool(tool);
      if (typeof registration === 'function') cleanups.push(registration);
      else if (registration && typeof registration.unregister === 'function') {
        cleanups.push(() => registration.unregister());
      }
    } catch {
      // Ignore duplicate or unsupported browser registrations
    }
  });

  return () => {
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        // Safe cleanup
      }
    });
  };
}
