import { TeamMember, FacultyAdvisor, AlumniMentor } from "@/types";

/**
 * Factual data source: CONTENT/team.md
 * Fields left empty where values are not specified in CONTENT/team.md.
 */

export const coreTeam: TeamMember[] = [
  {
    id: "core-1",
    name: "",
    role: "",
    year: "",
    branch: "",
    domain: "",
    bio: "",
    image: "",
    linkedin: "",
    github: "",
    email: "",
  },
];

export const coordinators: TeamMember[] = [
  {
    id: "coordinator-1",
    name: "",
    role: "",
    year: "",
    branch: "",
    domain: "",
    bio: "",
    image: "",
    linkedin: "",
    github: "",
  },
];

export const domainLeads: TeamMember[] = [
  {
    id: "domain-lead-1",
    name: "",
    domain: "",
    technologies: [],
    year: "",
    branch: "",
    bio: "",
    image: "",
    linkedin: "",
    github: "",
  },
];

export const generalMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "",
    role: "",
    domain: "",
    year: "",
    branch: "",
    image: "",
    linkedin: "",
    github: "",
  },
];

export const facultyAdvisors: FacultyAdvisor[] = [
  {
    id: "advisor-1",
    name: "",
    designation: "",
    department: "",
    image: "",
    profile: "",
  },
];

export const alumniMentors: AlumniMentor[] = [
  {
    id: "alumni-1",
    name: "",
    role: "",
    currentOrganization: "",
    contribution: "",
    image: "",
    linkedin: "",
  },
];

/**
 * Current team roster (images live in /public/images/team).
 * `position` tunes object-position for photos with unusual framing.
 * Domain `members` come from the TechSoc 2026 recruitment list (names only).
 */
export interface MemberProfile {
  linkedin?: string;
  github?: string;
  year?: string;
}

export interface RosterMember {
  name: string;
  image?: string;
  position?: string;
  linkedin?: string;
  github?: string;
  year?: string;
  email?: string;
}

export interface ExecutiveRole {
  role: string;
  members: RosterMember[];
}

export interface DomainTeam {
  id: string;
  domain: string;
  fullName?: string;
  description?: string;
  icon: string;
  badgeBg: string;
  leads: RosterMember[];
  members?: string[];
  memberUrls?: Record<string, string>;
  memberProfileUrls?: Record<string, string>;
  roadmapUrl?: string;
  stack?: string[];
  wing?: "dev" | "ai" | "design";
}

export interface LabeledMember extends RosterMember {
  label: string;
}

export const DEFAULT_MEMBER_PLACEHOLDER = "/images/team/PlaceHolder.jpg";

export const memberPhotoMap: Record<string, string> = {
  "Anshu Kumar": "/images/team/Anshu_Kumar.jpeg",
  "Aman Deep Pandit": "/images/team/Aman Deep Pandit.jpg",
  "Garvit Pahuja": "/images/team/Garvit G.jpg",
  "Garvit": "/images/team/Garvit G.jpg",
  "Bhavesh Bhatera": "/images/team/Bhavesh Bhatera.webp",
  "Sajid Hameed Wani": "/images/team/Sajid Hameed Wani.jpg",
  "Mohit Ranjan": "/images/team/Mohit Ranjan.jpg",
  "Pratyush Kumar Sio": "/images/team/Pratyush Kumar Sio.jpeg",
  "Babar Mohiudin Mir": "/images/team/Babar Mohuidin Mir.png",
  "Preetika Mishra": "/images/team/Preetika Mishra.jpeg",
  "Om Gupta": "/images/team/Om_Gupta.jpeg",
  "Krishna Vishnoi": "/images/team/Krishna_Vishnoi.jpeg",
  "Soumyakanta Sahu": "/images/team/Soumyakanta Sahu.jpg",
  "Ankit Singh": "/images/team/Ankit Kumar Singh.jpg",
  "Ayush Gupta": "/images/team/Ayush Gupta.jpg",
  "Amitesh Sarangi": "/images/team/Amites_Sarangi.jpeg",
  "Ojas Raj": "/images/team/Ojas_Raj.jpeg",
  "Shubranshu Kumar Mishra": "/images/team/Shubranshu Kumar Mishra.png",
  "Aryan Verma": "/images/team/Aryan Verma.jpeg",
  "Preeti Pragyan Mishra": "/images/team/Preeti Pragyan Mishra.jpg",
  "Hariom Joshi": "/images/team/Hariom Joshi.png",
  "Vaibhav Maheshwari": "/images/team/Vaibhav Maheshwari.jpg",
  "Mohd Arhaan Siddiqui": "/images/team/Mohd Arhaan Siddiqui.jpeg",
  "Devank Joshi": "/images/team/devank_joshi.jpg",
  "Pranjal Raj": "/images/team/Pranjal_Raj.jpeg",
  "R Yamuna": "/images/team/Yamuna R.png",
  "Yamuna R": "/images/team/Yamuna R.png",
  "Yamuna": "/images/team/Yamuna R.png",
  "Ashutosh Mishra": "/images/team/Ashutosh Mishra.png",
  "Ashutosh": "/images/team/Ashutosh Mishra.png",
  "Akshay Kumar": "/images/team/Akshay Kumar.jpg",
  "Likhith Kumar S": "/images/team/Likhith Kumar S.jpeg",
  "Aditya Narayan": "/images/team/Aditya Narayan.jpeg",
  "Ajit Kumar Panigrahi": "/images/team/Ajit Kumar Panigrahi.jpg",
  "Ashika Choudhary": "/images/team/Ashika Choudhary.jpeg",
  "Laxmi Bagh": "/images/team/Laxmi Bagh.jpeg",
  "Mahika Singh": "/images/team/Mahika Singh.jpg",
  "Misbah Banday": "/images/team/Misbah Banday.jpeg",
  "Rudra Kedia": "/images/team/Rudra Kedia.jpg",
  "Samyabrata Jana": "/images/team/Samyabrata Jana.jpg",
  "Shree Das": "/images/team/Shree Das.jpg",
  "Swastika Biswal": "/images/team/Swastika.jpg",
};

export const memberProfiles: Record<string, MemberProfile> = {
  "Anshu Kumar": {
    linkedin: "https://www.linkedin.com/in/artistic-programmer/",
  },
  "Likhith Kumar S": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/likhith-kumar-s-689492391/",
    github: "https://github.com/The-Oblivious-One",
  },
  "Aman Deep Pandit": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/amandeeppandit",
    github: "https://github.com/amandeep-006",
  },
  "Ajit Kumar Panigrahi": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/ajit-kumar-panigrahi-bb38a738b",
    github: "https://github.com/Ajitkumar696",
  },
  "Garvit Pahuja": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/garvitpahuja98",
    github: "https://github.com/garvitpahuja98",
  },
  "Garvit": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/garvitpahuja98",
    github: "https://github.com/garvitpahuja98",
  },
  "Laxmi Bagh": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/laxmi-bagh-3bb29736a",
    github: "https://github.com/laxmi12-beep",
  },
  "Bhavesh Bhatera": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/bhaveshbhatera",
    github: "https://github.com/bhav-1007",
  },
  "Sajid Hameed Wani": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/sajid-hameed-wani-a18467378",
    github: "https://github.com/SajidHameed2120",
  },
  "Mohit Ranjan": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/mohit-ranjan-903877370",
    github: "https://github.com/MohitRanjan2",
  },
  "Pratyush Kumar Sio": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/pratyush-kumar-sio-116052388/",
    github: "https://github.com/Kirasensei19",
  },
  "Swastika Biswal": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/swastika-it/",
    github: "https://github.com/Swastika-IT",
  },
  "Babar Mohiudin Mir": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/babar-mohiudin-mir-32bb18304",
    github: "https://github.com/Babar-mir",
  },
  "Aditya Narayan": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/aditya-narayan-laha-b8a3a0384/",
    github: "https://github.com/ADxSD-143",
  },
  "Preetika Mishra": {
    year: "2nd",
    linkedin: "https://linkedin.com/in/preetika-mishra-647230383",
    github: "https://github.com/preetmish086",
  },
  "Krishna Vishnoi": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/krishna-vishnoi-353289420",
    github: "https://github.com/krishnavishnoi",
  },
  "Soumyakanta Sahu": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/soumyakanta-sahu-402a11428",
    github: "https://github.com/soumya526",
  },
  "Mahika Singh": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/mahika-singh-497213383",
    github: "https://github.com/mahika031",
  },
  "Ankit Singh": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/ankit-singh-73b258367",
    github: "https://github.com/Ankit-singh-0-7",
  },
  "Ayush Gupta": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/ayush-gupta-655624394/",
    github: "https://github.com/thetrendsetter21",
  },
  "Amitesh Sarangi": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/amitesh-sarangi-933672371/",
    github: "https://github.com/amitesh-0",
  },
  "Ojas Raj": {
    linkedin: "https://www.linkedin.com/in/ojasraj",
  },
  "Shubranshu Kumar Mishra": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/shubranshu-mishra-0608092b5",
    github: "https://github.com/Subu780",
  },
  "Aryan Verma": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/aryan-verma-58177a2ba",
    github: "https://github.com/aryan2202-cpu",
  },
  "Preeti Pragyan Mishra": {
    year: "2nd",
    linkedin: "https://linkedin.com/in/preeti-pragyan-mishra-05382a31b",
    github: "https://github.com/PreetiPMishra-Codes",
  },
  "Hariom Joshi": {
    year: "2nd",
    linkedin: "https://linkedin.com/in/hariomjoshi45",
    github: "https://github.com/hari45wavin",
  },
  "Vaibhav Maheshwari": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/vaibhav-maheshwari-836b14381",
    github: "https://github.com/vaibhav-maheshwari22",
  },
  "Mohd Arhaan Siddiqui": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/mohd-arhaan-siddiqui-279aba373/",
    github: "https://github.com/Arhaan1008",
  },
  "Devank Joshi": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/devank-joshi-2811933ba",
    github: "https://github.com/Unknown-cp",
  },
  "Misbah Banday": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/misbah-banday-1242121b3",
    github: "https://github.com/MisbahBanday",
  },
  "R Yamuna": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/yamuna-r-a2a556416",
    github: "https://github.com/yamuna898",
  },
  "Yamuna": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/yamuna-r-a2a556416",
    github: "https://github.com/yamuna898",
  },
  "Ashutosh Mishra": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/ashutosh-mishra-algopsycho77",
    github: "https://github.com/am17-git",
  },
  "Ashutosh": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/ashutosh-mishra-algopsycho77",
    github: "https://github.com/am17-git",
  },
  "Akshay Kumar": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/akshay-kumar-5779b5383",
    github: "https://github.com/akshhh16",
  },
  "Rudra Kedia": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/rudra-kedia-b425043rk",
    github: "https://github.com/RudraKedia",
  },
  "Shree Das": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/shree-das-a554a1392/",
    github: "https://github.com/b125116-byte",
  },
  "Samyabrata Jana": {
    year: "2nd",
    linkedin: "https://www.linkedin.com/in/samyabrata01",
  },
};

export const getMemberPhoto = (name: string): string => {
  const direct = memberPhotoMap[name];
  if (direct) return direct;
  const normalized = name.trim().toLowerCase();
  const match = Object.entries(memberPhotoMap).find(
    ([k]) => k.trim().toLowerCase() === normalized
  );
  return match ? match[1] : DEFAULT_MEMBER_PLACEHOLDER;
};

const getMemberProfile = (name: string): MemberProfile | undefined => {
  const direct = memberProfiles[name];
  if (direct) return direct;
  const normalized = name.trim().toLowerCase();
  const match = Object.entries(memberProfiles).find(
    ([k]) => k.trim().toLowerCase() === normalized
  );
  return match?.[1];
};

export const getMemberUrl = (team: DomainTeam, name: string): string | undefined => {
  const normalized = name.trim().toLowerCase();
  const map = team.memberUrls || team.memberProfileUrls;
  if (map) {
    if (map[name]) return map[name];
    const match = Object.entries(map).find(
      ([k]) => k.trim().toLowerCase() === normalized
    );
    if (match) return match[1];
  }
  const profile = getMemberProfile(name);
  if (profile?.linkedin) return profile.linkedin;
  if (normalized === "anshu kumar") {
    return "https://www.linkedin.com/in/artistic-programmer/";
  }
  return undefined;
};

export const getMemberGithub = (name: string): string | undefined =>
  getMemberProfile(name)?.github;

export const getMemberYear = (name: string): string | undefined =>
  getMemberProfile(name)?.year;

export const formatAcademicYear = (year?: string): string | undefined => {
  if (!year) return undefined;
  const trimmed = year.trim();
  if (!trimmed) return undefined;
  return /year$/i.test(trimmed) ? trimmed : `${trimmed} Year`;
};

/**
 * Display priority configuration for member preview in team roster gallery.
 * For each domain, specifies member names to prioritize in preview positions.
 */
export const domainMemberDisplayPriority: Record<string, string[]> = {
  "app-dev": ["Anshu Kumar", "Aman Deep Pandit"],
  "web-dev": ["Laxmi Bagh", "Anshu Kumar", "Ajit Kumar Panigrahi"],
  "ai-ml": ["Aditya Narayan", "Preetika Mishra", "Ayush Gupta"],
  "cp": ["Aryan Verma", "Ashika Choudhary", "Hariom Joshi"],
  "infosec": ["Pranjal", "Mohd Arhaan Siddiqui", "R Yamuna"],
};

/**
 * Orders a domain's members putting prioritized members first in preview order,
 * while preserving the relative order of all remaining members.
 * Non-existent requested members are ignored without modifying the roster.
 */
export const getOrderedDomainMembers = (
  domainId: string,
  members: string[] = []
): string[] => {
  const priorities = domainMemberDisplayPriority[domainId];
  if (!priorities || priorities.length === 0) {
    return [...members];
  }

  const result: string[] = [];
  const usedIndices = new Set<number>();

  for (const req of priorities) {
    const trimmedReq = req.trim().toLowerCase();

    // 1. Exact match (case-insensitive, trimmed)
    let matchedIdx = members.findIndex(
      (m, idx) => !usedIndices.has(idx) && m.trim().toLowerCase() === trimmedReq
    );

    // 2. Prefix / first-name word boundary match (e.g., "Pranjal" matching "Pranjal Raj")
    if (matchedIdx === -1) {
      matchedIdx = members.findIndex((m, idx) => {
        if (usedIndices.has(idx)) return false;
        const normM = m.trim().toLowerCase();
        return normM.startsWith(trimmedReq + " ") || normM.endsWith(" " + trimmedReq);
      });
    }

    if (matchedIdx !== -1) {
      result.push(members[matchedIdx]);
      usedIndices.add(matchedIdx);
    }
  }

  // Preserve relative order of all remaining members
  members.forEach((m, idx) => {
    if (!usedIndices.has(idx)) {
      result.push(m);
    }
  });

  return result;
};

export const facultyMentors: RosterMember[] = [
  { name: "Ajaya Kumar Dash", image: "/images/team/akdash.jpeg" },
  { name: "Bibikananda Panda", image: "/images/team/bpanda.jpeg" },
];

export const executiveBoard: ExecutiveRole[] = [
  {
    role: "Secretary",
    members: [
      {
        name: "Spandan Hota",
        image: "/images/team/spandan.jpg",
        linkedin: "https://www.linkedin.com/in/spandan-hota",
        github: "https://github.com/burgerphilic18",
        year: "3rd",
      },
    ],
  },
  {
    role: "Joint Secretary",
    members: [
      { name: "Aman Raj", image: "/images/team/aman.jpeg", linkedin: "https://www.linkedin.com/in/aman-raj-xd", email: "b124011@iiit-bh.ac.in" },
      { name: "Tirtha Desai", image: "/images/team/tirtha.jpg", linkedin: "https://www.linkedin.com/in/tirtha-desai-a16347321" },
    ],
  },
];

export const gdgLeads: LabeledMember[] = [
  { name: "Hari Kishore", label: "Final Year Lead", image: "/images/team/hari.png" },
  { name: "Aman Raj", label: "Pre-Final Year Lead", image: "/images/team/aman.jpeg", linkedin: "https://www.linkedin.com/in/aman-raj-xd", email: "b124011@iiit-bh.ac.in" },
  { name: "Pavitra Singh", label: "Pre-Final Year Lead", image: "/images/team/pavitra.jpg", linkedin: "https://www.linkedin.com/in/pavitra04" },
];

export const domainTeams: DomainTeam[] = [
  {
    id: "app-dev",
    domain: "App Dev",
    fullName: "App Development",
    description: "Cross-platform mobile apps, native device integration, offline architectures, and modern Android/iOS development.",
    icon: "smartphone",
    badgeBg: "bg-primary-fixed",
    roadmapUrl: "https://roadmap.sh/android",
    stack: ["Flutter", "Kotlin", "Jetpack Compose", "Android SDK"],
    wing: "dev",
    leads: [{ name: "Kumar Sundaram", image: "/images/team/appdev.jpg" }],
    members: ["Anshu Kumar", "Likhith Kumar S", "Pawan Sharma", "Aman Deep Pandit"],
    memberUrls: {
      "Anshu Kumar": "https://www.linkedin.com/in/artistic-programmer/",
      "Likhith Kumar S": "https://www.linkedin.com/in/likhith-kumar-s-689492391/",
      "Aman Deep Pandit": "https://www.linkedin.com/in/amandeeppandit",
    },
  },
  {
    id: "web-dev",
    domain: "Web Dev",
    fullName: "Web Development",
    description: "Full-stack application architecture, performant frontends, serverless APIs, edge compute, and scalable web apps.",
    icon: "code",
    badgeBg: "bg-secondary-fixed",
    roadmapUrl: "https://roadmap.sh/frontend",
    stack: ["Next.js", "React 19", "TypeScript", "Tailwind", "Node.js"],
    wing: "dev",
    leads: [
      {
        name: "Md Tanim Islam",
        image: "/images/team/tanim.png",
        position: "50% 20%",
        linkedin: "https://www.linkedin.com/in/tanim10",
        github: "https://www.github.com/Tanim-10",
        year: "3rd",
      },
      {
        name: "Sambhu Prasad",
        image: "/images/team/sambhu.png",
        linkedin: "https://www.linkedin.com/in/sambhu-prasad-verma",
        github: "https://github.com/sam28u",
        year: "3rd",
      },
    ],
    members: [
      "Anshu Kumar",
      "Ajit Kumar Panigrahi",
      "Garvit Pahuja",
      "G. Deewakar Rao",
      "Laxmi Bagh",
      "Bhavesh Bhatera",
      "Sajid Hameed Wani",
      "Mohit Ranjan",
      "Satyam Subham Mohanty",
      "Pratyush Kumar Sio",
    ],
    memberUrls: {
      "Anshu Kumar": "https://www.linkedin.com/in/artistic-programmer/",
      "Ajit Kumar Panigrahi": "https://www.linkedin.com/in/ajit-kumar-panigrahi-bb38a738b",
      "Garvit Pahuja": "https://www.linkedin.com/in/garvitpahuja98",
      "Garvit": "https://www.linkedin.com/in/garvitpahuja98",
      "Laxmi Bagh": "https://www.linkedin.com/in/laxmi-bagh-3bb29736a",
      "Bhavesh Bhatera": "https://www.linkedin.com/in/bhaveshbhatera",
      "Sajid Hameed Wani": "https://www.linkedin.com/in/sajid-hameed-wani-a18467378",
      "Mohit Ranjan": "https://www.linkedin.com/in/mohit-ranjan-903877370",
      "Pratyush Kumar Sio": "https://www.linkedin.com/in/pratyush-kumar-sio-116052388/",
    },
  },
  {
    id: "blockchain",
    domain: "Blockchain",
    fullName: "Blockchain & Web3",
    description: "Decentralized protocols, smart contract development, EVM architecture, and cryptographic tokens.",
    icon: "token",
    badgeBg: "bg-tertiary-fixed",
    roadmapUrl: "https://roadmap.sh/blockchain",
    stack: ["Solidity", "EVM", "Ethers.js", "Hardhat"],
    wing: "dev",
    leads: [
      {
        name: "Subham Saraf",
        image: "/images/team/blockchain.jpg",
        linkedin: "https://www.linkedin.com/in/shubham-saraf-396a72332/",
        github: "https://github.com/shubhamsaraf09",
        year: "3rd",
      },
    ],
    members: ["Swastika Biswal"],
    memberUrls: {
      "Swastika Biswal": "https://www.linkedin.com/in/swastika-it/",
    },
  },
  {
    id: "ai-ml",
    domain: "AI/ML",
    fullName: "AI / Machine Learning",
    description: "Deep learning pipelines, LLM fine-tuning, computer vision on edge devices, and intelligent agent workflows.",
    icon: "psychology",
    badgeBg: "bg-primary-fixed",
    roadmapUrl: "https://roadmap.sh/ai-engineer",
    stack: ["PyTorch", "HuggingFace", "Python", "OpenCV", "LangChain"],
    wing: "ai",
    leads: [
      { name: "Shreyas", image: "/images/team/shreyas.jpg" },
      {
        name: "Alok Triphaty",
        image: "/images/team/ai.png",
        position: "75% 52%",
        linkedin: "https://www.linkedin.com/in/alok-ranjan-tripathy-833678336",
        github: "https://github.com/ArtExists",
        year: "3rd",
      },
    ],
    members: [
      "Anshu Kumar",
      "Babar Mohiudin Mir",
      "Aditya Narayan",
      "Preetika Mishra",
      "Om Gupta",
      "Md Rehan Fazal",
      "Krishna Vishnoi",
      "Soumyakanta Sahu",
      "Mahika Singh",
      "Ankit Singh",
      "Ayush Gupta",
      "Amitesh Sarangi",
      "Namrata Sahoo",
      "Santoshi Swain",
      "Soumya Ranjan Behera",
      "Ojas Raj",
      "Ayushman Dash",
    ],
    memberUrls: {
      "Anshu Kumar": "https://www.linkedin.com/in/artistic-programmer/",
      "Babar Mohiudin Mir": "https://www.linkedin.com/in/babar-mohiudin-mir-32bb18304",
      "Aditya Narayan": "https://www.linkedin.com/in/aditya-narayan-laha-b8a3a0384/",
      "Preetika Mishra": "https://linkedin.com/in/preetika-mishra-647230383",
      "Krishna Vishnoi": "https://www.linkedin.com/in/krishna-vishnoi-353289420",
      "Soumyakanta Sahu": "https://www.linkedin.com/in/soumyakanta-sahu-402a11428",
      "Mahika Singh": "https://www.linkedin.com/in/mahika-singh-497213383",
      "Ankit Singh": "https://www.linkedin.com/in/ankit-singh-73b258367",
      "Ayush Gupta": "https://www.linkedin.com/in/ayush-gupta-655624394/",
      "Amitesh Sarangi": "https://www.linkedin.com/in/amitesh-sarangi-933672371/",
      "Ojas Raj": "https://www.linkedin.com/in/ojasraj",
    },
  },
  {
    id: "cp",
    domain: "CP",
    fullName: "Competitive Programming & DSA",
    description: "Advanced algorithms, dynamic programming, graph theory, mathematical proofs, and speed coding.",
    icon: "calculate",
    badgeBg: "bg-secondary-fixed",
    roadmapUrl: "https://roadmap.sh/datastructures-and-algorithms",
    stack: ["C++20 (STL)", "Codeforces", "AtCoder", "Algorithms"],
    wing: "design",
    leads: [
      {
        name: "Yug",
        image: "/images/team/yug.jpg",
        linkedin: "https://www.linkedin.com/in/yugagarwal005/",
        github: "https://github.com/YugAgarwal005",
        year: "3rd",
      },
      { name: "Chandra Shekhar", image: "/images/team/sekhar.jpg" },
    ],
    members: [
      "Shubranshu Kumar Mishra",
      "Aryan Verma",
      "Prakash Kumar",
      "Preeti Pragyan Mishra",
      "Hariom Joshi",
      "Chandan Kumar",
      "Vaibhav Maheshwari",
      "Ashika Choudhary",
    ],
    memberUrls: {
      "Shubranshu Kumar Mishra": "https://www.linkedin.com/in/shubranshu-mishra-0608092b5",
      "Aryan Verma": "https://www.linkedin.com/in/aryan-verma-58177a2ba",
      "Preeti Pragyan Mishra": "https://linkedin.com/in/preeti-pragyan-mishra-05382a31b",
      "Hariom Joshi": "https://linkedin.com/in/hariomjoshi45",
      "Vaibhav Maheshwari": "https://www.linkedin.com/in/vaibhav-maheshwari-836b14381",
    },
  },
  {
    id: "infosec",
    domain: "Infosec",
    fullName: "Cybersecurity & CTF",
    description: "Offensive security, binary exploitation, reverse engineering, cryptography, and competitive CTF squads.",
    icon: "security",
    badgeBg: "bg-tertiary-fixed",
    roadmapUrl: "https://roadmap.sh/cyber-security",
    stack: ["Burp Suite", "Ghidra", "Wireshark", "GDB/Pwn", "Cryptography"],
    wing: "ai",
    leads: [
      {
        name: "Ankush",
        image: "/images/team/infosec.jpg",
        linkedin: "https://www.linkedin.com/in/ankush-kumar-mohapatra-a393b428a/",
      },
    ],
    members: [
      "Mohd Arhaan Siddiqui",
      "Devank Joshi",
      "Suman Roy",
      "Jagadish Nayak",
      "Misbah Banday",
      "Pranjal Raj",
      "R Yamuna",
      "Ashutosh Mishra",
      "Akshay Kumar",
    ],
    memberUrls: {
      "Mohd Arhaan Siddiqui": "https://www.linkedin.com/in/mohd-arhaan-siddiqui-279aba373/",
      "Devank Joshi": "https://www.linkedin.com/in/devank-joshi-2811933ba",
      "Misbah Banday": "https://www.linkedin.com/in/misbah-banday-1242121b3",
      "R Yamuna": "https://www.linkedin.com/in/yamuna-r-a2a556416",
      "Yamuna": "https://www.linkedin.com/in/yamuna-r-a2a556416",
      "Ashutosh Mishra": "https://www.linkedin.com/in/ashutosh-mishra-algopsycho77",
      "Ashutosh": "https://www.linkedin.com/in/ashutosh-mishra-algopsycho77",
      "Akshay Kumar": "https://www.linkedin.com/in/akshay-kumar-5779b5383",
    },
  },
  {
    id: "design",
    domain: "Design",
    fullName: "UI/UX & Product Design",
    description: "Design systems, Neo-Brutalist typography, user journey mapping, design tokens, and rapid Figma-to-code pipelines.",
    icon: "palette",
    badgeBg: "bg-primary-fixed",
    roadmapUrl: "https://roadmap.sh/ux-design",
    stack: ["Figma Tokens", "Design Systems", "Prototyping", "NeoBrutalism"],
    wing: "design",
    leads: [{ name: "Jyoti Shankar", image: "/images/team/design.jpg" }],
    members: ["Samyabrata Jana", "Rudra Kedia", "Shree Das", "Laxmi Bagh", "Aditi Samal"],
    memberUrls: {
      "Samyabrata Jana": "https://www.linkedin.com/in/samyabrata01",
      "Rudra Kedia": "https://www.linkedin.com/in/rudra-kedia-b425043rk",
      "Shree Das": "https://www.linkedin.com/in/shree-das-a554a1392/",
      "Laxmi Bagh": "https://www.linkedin.com/in/laxmi-bagh-3bb29736a",
    },
  },
  {
    id: "management",
    domain: "Management",
    fullName: "Operations & Management",
    description: "Event orchestration, hackathon logistics, community outreach, and sponsor partnerships.",
    icon: "event_note",
    badgeBg: "bg-secondary-fixed",
    stack: ["Logistics", "Operations", "Event Coordination"],
    wing: "design",
    leads: [
      { name: "Samikshya", image: "/images/team/samikshya.jpg", linkedin: "https://www.linkedin.com/in/samikshya-purohit-911a59348" },
      { name: "Viraj", image: "/images/team/viraj.png", linkedin: "https://www.linkedin.com/in/viraj-shukla-4286ba3ba" },
    ],
  },
  {
    id: "social-media",
    domain: "Social Media",
    fullName: "Social Media & Public Relations",
    description: "Community storytelling, brand voice, visual media campaigns, and technical event announcements.",
    icon: "campaign",
    badgeBg: "bg-tertiary-fixed",
    stack: ["Branding", "Content Strategy", "Digital Outreach"],
    wing: "design",
    leads: [
      { name: "Binimesha", image: "/images/team/binimesha.jpg", linkedin: "https://www.linkedin.com/in/binimesha-naisargika-26b176291" },
      { name: "Pavitra Singh", image: "/images/team/pavitra.jpg", linkedin: "https://www.linkedin.com/in/pavitra04" },
    ],
  },
];

export const psocLeads: RosterMember[] = [
  { name: "Hrushikesh Kar", image: "/images/team/psoc.jpg" },
  {
    name: "Md Tanim Islam",
    image: "/images/team/tanim.png",
    position: "50% 20%",
    linkedin: "https://www.linkedin.com/in/tanim10",
    github: "https://www.github.com/Tanim-10",
    year: "3rd",
  },
];

/** Unique head-count across every group on the team page. */
export const totalTeamSize = new Set<string>([
  ...facultyMentors.map((m) => m.name),
  ...executiveBoard.flatMap((r) => r.members.map((m) => m.name)),
  ...gdgLeads.map((m) => m.name),
  ...psocLeads.map((m) => m.name),
  ...domainTeams.flatMap((d) => [...d.leads.map((m) => m.name), ...(d.members ?? [])]),
]).size;
