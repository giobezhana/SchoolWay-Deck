
import { SlideData, MarketData, TractionData } from './types';

export const PITCH_CONTENT: SlideData[] = [
  {
    id: 1,
    type: 'title',
    title: 'SchoolWay',
    subtitle: 'Mobility platform for school transport fleets. Automated tracking and safety updates.',
    // Using local Demo.gif
    mediaUrl: '/Demo.gif'
  },
  {
    id: 2,
    type: 'content',
    title: 'The Problem',
    points: [
      'Revenue Loss: 75% of parents refuse bus services because they don\'t know if their child actually boarded.',
      'Operational Chaos: Drivers make dangerous phone calls to manage no-shows while driving.',
      'The Scale Bottleneck: Managers cannot supervise thousands of unrecorded phone interactions, making it impossible to add new buses.'
    ]
  },
  {
    id: 3,
    type: 'content',
    title: 'The Solution',
    subtitle: 'We built a mobile-first platform that eliminates manual coordination.',
    points: [
      'Digital Passenger Lists: Drivers see instantly who is absent.',
      'Auto-Notifications: Parents get boarding/arrival alerts automatically.',
      'The Result: Fleets double student enrollment by solving "Safety Anxiety".'
    ]
  },
  {
    id: 4,
    type: 'content',
    title: 'From zero to paid contracts in 45 days.',
    points: [
      'Velocity: 24 buses converted to paid contracts within the first 6 weeks.',
      'Pipeline: 40+ additional buses scheduled for Q1 rollout.',
      'Engagement: 100% driver retention during the pilot phase.'
    ]
  },
  {
    id: 5,
    type: 'content',
    visualType: 'comparison',
    title: 'Why We Win',
    subtitle: 'Zero-Hardware|No GPS boxes. Drivers use their own phones.|Speed|Onboard 100 buses in minutes, not weeks.|Value Shift|We sell revenue growth, not fuel savings.',
    points: [
      'Old Way|$500 Hardware + Tech Install|3-4 weeks setup',
      'SchoolWay|App Download + Instant Start|< 5 minutes'
    ]
  },
  {
    id: 6,
    type: 'chart',
    visualType: 'market',
    title: '500,000+ Private Bus Market',
    points: [
      'Validation: Georgia & Kazakhstan (10k buses).',
      'Growth: Brazil, Mexico, Indonesia (270k buses).',
      'Revenue: $100M+ ARR at $9-29/bus/mo.'
    ]
  },
  {
    id: 7,
    type: 'team',
    title: 'The Team',
    points: [
      'Mikheil (CTO): 15y experience. Built and scaled the tech.',
      'Giorgi (CEO): 15y Exec/Sales. Led Dentos to 80% market share.',
      'Key Advantage: Childhood friends who have worked together for 5+ years. We know how to turn a product into a profitable, dominant business.'
    ]
  },
  {
    id: 8,
    type: 'content',
    title: 'The Short-Term Goal',
    points: [
      'Status: 100% Bootstrapped and executing fast.',
      'Timeline: Targeting Seed Raise in Q2 2026.',
      'Target: 500 buses and $10,000 MRR before the raise.'
    ]
  },
  {
    id: 9,
    type: 'content',
    visualType: 'contact',
    title: '24 Paid Buses in 45 Days.|This is just the start.',
    subtitle: 'Preparing for our Seed Round in Q2 2026. Get early access to our data room and monthly updates.',
    points: [
      'Giorgi Bezhanishvili|CEO (Ex-Dentos, 80% Market Share)|/giorgi.png|https://www.linkedin.com/in/giorgibezhanishvili/|/giorgiQR.png',
      'Mikheil Pankvelashvili|CTO (Ex-Dentos, 15y Dev Exp)|/mikheil.png|https://www.linkedin.com/in/mikheil-pankvelashvili/|/mikheilQR.png'
    ]
  }
];

export const MARKET_DATA: MarketData[] = [
  { name: 'LATAM (Brazil/Mex)', value: 150000, color: '#3DA9FC' },
  { name: 'SE Asia (Indonesia)', value: 120000, color: '#FDCB6E' },
  { name: 'CIS (Georgia/Kaz)', value: 10000, color: '#38B000' },
  { name: 'Rest of World', value: 220000, color: '#CED4DA' }
];

export const TRACTION_DATA: TractionData[] = [
  { day: 0, buses: 0 },
  { day: 15, buses: 4 },
  { day: 30, buses: 12 },
  { day: 45, buses: 24 }
];
