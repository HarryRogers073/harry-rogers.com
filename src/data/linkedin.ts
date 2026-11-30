/**
 * =============================================================================
 * File:         linkedin.ts
 * Written by:   Harry Rogers
 * Date:         November 2026
 * Description:  Verified career milestones, publications, and academic highlights
 * =============================================================================
 */

export interface LinkedInPost {
  id: string;
  date: string;
  formattedDate: string;
  category: 'Award' | 'Career Milestone' | 'Publication';
  title: string;
  content: string;
  tags: string[];
  postUrl: string;
  actionLabel: string;
  isExternal?: boolean;
}

export const linkedInPosts: LinkedInPost[] = [
  {
    id: 'vaidar-publications-2026',
    date: '2026-11-20',
    formattedDate: 'November 2026',
    category: 'Publication',
    title: 'Two Technical Articles Accepted on VAIDAR HIL FPGA Verification',
    content:
      'My final-year project on deterministic Python-to-FPGA Hardware-in-the-Loop verification has led to an upcoming peer-reviewed journal article in FPGA Horizons (January 2027 issue, co-authored with Dr. Bahawodin Baha) and an accepted technical article in Circuit Cellar Magazine.',
    tags: ['FPGA', 'HILVerification', 'Python', 'Verilog'],
    postUrl: '/projects/vaidar-hil-framework',
    actionLabel: 'Read VAIDAR Case Study →',
    isExternal: false,
  },
  {
    id: 'iet-prize-2026',
    date: '2026-07-15',
    formattedDate: 'July 2026',
    category: 'Award',
    title: 'Awarded The IET Prize 2026 & First-Class Honours (80%)',
    content:
      'Graduated with First-Class Honours (80%) in BEng Electronic & Computer Engineering from the University of Brighton and awarded The IET Prize 2026 as the department\'s most outstanding student. My final-year dissertation on VAIDAR achieved 91% (A+).',
    tags: ['IETPrize', 'FirstClassHonours', 'FPGA', 'UniversityOfBrighton'],
    postUrl: 'https://drive.google.com/file/d/19GDAzXFtHfdsel3uywczHKlfzlRzslaX/view',
    actionLabel: 'View Certificate ↗',
    isExternal: true,
  },
  {
    id: 'chess-dynamics-role',
    date: '2026-06-20',
    formattedDate: 'June 2026',
    category: 'Career Milestone',
    title: 'Joining Chess Dynamics as Test Engineer',
    content:
      'Joined Chess Dynamics in Horsham as a Test Engineer, working on hands-on integration testing and protocol-level fault-finding across electro-optical directors and electronically controlled radar turntables, and serving as Test team Point of Contact for the Land IPT.',
    tags: ['TestEngineering', 'ElectroOptics', 'Integration', 'Wireshark'],
    postUrl: '/experience#chess-dynamics',
    actionLabel: 'View Role Overview →',
    isExternal: false,
  },
  {
    id: 'bae-systems-placement',
    date: '2025-06-12',
    formattedDate: 'June 2025',
    category: 'Career Milestone',
    title: 'Completing My 12-Month Placement at BAE Systems',
    content:
      'Completed a 12-month Systems Engineering placement at BAE Systems (Electronic Systems) in Rochester, verifying C++ system software against ICDs, automating rig testing in Python, building MATLAB FRA tooling, and supporting STEM Ambassador outreach.',
    tags: ['BAESystems', 'IndustrialPlacement', 'SystemsEngineering', 'STEMAmbassador'],
    postUrl: '/experience#bae-systems',
    actionLabel: 'View Placement Overview →',
    isExternal: false,
  },
];
