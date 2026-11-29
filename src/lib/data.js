export const links = {
  linkedin: 'https://www.linkedin.com/in/alexander-weimer',
  github: 'https://github.com/a0ax'
};

// Add a `url` to any project to make its name a link.
export const projects = [
  { name: 'ArbiterPUF', desc: 'RTL framework for simulating Arbiter PUFs, analyzing CRPs, evaluating metrics, and benchmarking modeling attacks', year: 2026, lang: 'SystemVerilog' },
  { name: 'QubitPulseGenerator', desc: 'Multi-channel programmable pulse generator for qubit control', year: 2026, lang: 'SystemVerilog' },
  { name: 'grindset.website', url: 'https://grindset.website', desc: 'Gym logbook built for low-friction data entry and useful analytics', year: 2026, lang: 'Svelte', stat: '1.82m views' },
  { name: 'stravamap.me', url: 'https://stravamap.me', desc: 'Analytics & data visualization suite for Strava', year: 2026, lang: 'Svelte', stat: '550.2k views' },
  { name: 'fastgeotoolkit', desc: 'Innovative geospatial analysis framework for any platform', year: 2025, lang: 'Rust', stat: '108.5k downloads' },
  { name: 'autoauth', desc: 'Cisco Duo mobile authenticator in your browser', year: 2025, lang: 'TypeScript' },
  { name: 'Garmin OTP Keychain', desc: '2FA code system for Garmin smartwatches', year: 2025, lang: 'MonkeyC', stat: '1.4k downloads' },
  { name: 'publicbroadcastarr', desc: 'radarr & sonarr integration for SVT & NRK', year: 2025, lang: 'Python', stat: '8.72k downloads' },
  { name: 'effortless.cv', url: 'https://effortless.cv', desc: 'Clean résumé builder', year: 2025, lang: 'Svelte', stat: '1.84m views' },
  { name: 'muscles.ooo', url: 'https://muscles.ooo', desc: 'Strength training analytics for Garmin users', year: 2024, lang: 'Svelte', stat: '55.4k views' },
  { name: 'strava.tools', url: 'https://strava.tools', desc: 'A better way to use Strava', year: 2024, lang: 'Svelte', stat: '108.2k views' },
  { name: 'Dynamic Village', desc: 'Minecraft economy & trading modification', year: 2023, lang: 'Java', stat: '7.7m downloads' },
  { name: 'Create: Interiors', desc: 'Modification for Minecraft made to complement the Create mod', year: 2023, lang: 'Java', stat: '22.8m downloads' },
  { name: 'Bells & Whistles', desc: 'Globally popular modification for Minecraft', year: 2023, lang: 'Java', stat: '29.4m downloads' }
];

export const experience = [
  {
    role: 'Undergraduate Researcher, System Attribution Modeling',
    org: 'Dept. of Electrical & Computer Engineering, University of Minnesota',
    dates: 'May 2026 - Present',
    desc: 'Developed AI explainability methods for electronic system attribution under Dr. Donatello Materassi. Poster presented at the SURE Symposium.'
  },
  {
    role: 'Teaching Assistant',
    org: 'Dept. of Electrical & Computer Engineering, University of Minnesota',
    dates: 'Aug 2026 - Present',
    desc: 'Led lab section and taught review sessions for Introductory Computing Systems under Prof. Katie Zhao.'
  },
  {
    role: 'Verification Engineering Team Lead',
    org: 'Stone Arch Silicon',
    dates: 'Jul 2026 - Present',
    desc: 'Led the verification engineering team at the UMN ASIC Network Chapter, working with the Minnesota Nano Center.'
  },
  {
    role: 'University Ambassador',
    org: 'NVIDIA Deep Learning Institute',
    dates: 'Oct 2026 - Present',
    desc: 'On-campus representative of NVIDIA DLI.'
  },
  {
    role: 'President',
    org: 'Semiconductor Student Alliance, UMN Chapter',
    dates: 'Aug 2026 - Present',
    desc: 'Organized events, industry collaboration, and conference delegations with advisor Dr. Gang Qiu.'
  },
  {
    role: 'Campus Impact Leader',
    org: 'Base44',
    dates: 'Sep 2026 - Present',
    desc: 'Planned and organized events and promotional initiatives as an on-campus representative of Base44.'
  },
  {
    role: 'Officer',
    org: 'Minnesota Nanofabrication Club',
    dates: 'Sep 2026 - Present'
  },
  {
    role: 'Student Researcher, Embedded Machine Learning',
    org: 'Minnetonka Research',
    dates: 'Sep 2024 - Jun 2025',
    desc: 'Implemented a low-latency ML classifier on embedded hardware with 40% higher accuracy than existing approaches.',
    links: [
      { label: 'article (JYSE)', href: 'https://doi.org/10.31224/4661' },
      { label: 'model & demo', href: 'https://doi.org/10.57967/hf/8325' }
    ]
  },
  {
    role: 'Research Intern, Instrumentation & Materials Characterization',
    org: 'KTH Royal Institute of Technology, Stockholm, Sweden',
    dates: 'Jun 2024 - Aug 2024',
    desc: 'Led an independent materials characterization study using SEM and advanced spectroscopy under Dr. Antonio Capezza. Presented at the Swedish National Museum of Science and Technology (Tekniska museet). Report: "Biochar in Porous Protein-Based Materials for Fully Circular Single-Use Absorbents".'
  }
];
