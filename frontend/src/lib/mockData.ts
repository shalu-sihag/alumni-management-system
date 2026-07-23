export type Alumni = {
  id: string;
  name: string;
  batch: number;
  degree: string;
  company: string;
  role: string;
  location: string;
  industry: string;
  avatar: string;
  bio: string;
  email: string;
  linkedin: string;
  skills: string[];
};

export const alumni: Alumni[] = [
  { id: "a1", name: "Priya Sharma", batch: 2018, degree: "B.Tech CSE", company: "Google", role: "Senior Software Engineer", location: "Bangalore, India", industry: "Technology", avatar: "PS", bio: "Passionate about distributed systems and mentoring students.", email: "priya@example.com", linkedin: "priya-sharma", skills: ["Go", "Kubernetes", "System Design"] },
  { id: "a2", name: "Rahul Verma", batch: 2016, degree: "B.Tech ECE", company: "Microsoft", role: "Product Manager", location: "Seattle, USA", industry: "Technology", avatar: "RV", bio: "Building AI-first productivity tools.", email: "rahul@example.com", linkedin: "rahul-verma", skills: ["Product Strategy", "AI/ML", "Analytics"] },
  { id: "a3", name: "Ananya Iyer", batch: 2019, degree: "B.Tech IT", company: "Goldman Sachs", role: "Quantitative Analyst", location: "Mumbai, India", industry: "Finance", avatar: "AI", bio: "Quant researcher focused on algorithmic trading.", email: "ananya@example.com", linkedin: "ananya-iyer", skills: ["Python", "Statistics", "Finance"] },
  { id: "a4", name: "Karthik Reddy", batch: 2015, degree: "B.Tech ME", company: "Tesla", role: "Design Engineer", location: "Palo Alto, USA", industry: "Automotive", avatar: "KR", bio: "Working on next-gen EV powertrains.", email: "karthik@example.com", linkedin: "karthik-reddy", skills: ["CAD", "Mechanical Design", "Simulation"] },
  { id: "a5", name: "Sneha Kapoor", batch: 2020, degree: "B.Tech CSE", company: "Stripe", role: "Software Engineer", location: "Remote", industry: "Fintech", avatar: "SK", bio: "Payments infrastructure and developer experience.", email: "sneha@example.com", linkedin: "sneha-kapoor", skills: ["TypeScript", "React", "APIs"] },
  { id: "a6", name: "Arjun Nair", batch: 2014, degree: "B.Tech EEE", company: "Amazon", role: "Engineering Manager", location: "Hyderabad, India", industry: "Technology", avatar: "AN", bio: "Leading cloud infrastructure teams.", email: "arjun@example.com", linkedin: "arjun-nair", skills: ["Leadership", "AWS", "Scaling Teams"] },
];

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Internship" | "Part-time" | "Contract";
  salary: string;
  postedBy: string;
  postedAt: string;
  tags: string[];
  description: string;
};

export const jobs: Job[] = [
  { id: "j1", title: "Software Engineer Intern", company: "Google", location: "Bangalore", type: "Internship", salary: "₹80k/mo", postedBy: "Priya Sharma", postedAt: "2d ago", tags: ["React", "Node.js"], description: "Summer 2026 internship on Google Cloud." },
  { id: "j2", title: "Frontend Developer", company: "Stripe", location: "Remote", type: "Full-time", salary: "$120k-$150k", postedBy: "Sneha Kapoor", postedAt: "5d ago", tags: ["TypeScript", "React"], description: "Build world-class payment UIs." },
  { id: "j3", title: "Data Analyst", company: "Goldman Sachs", location: "Mumbai", type: "Full-time", salary: "₹18 LPA", postedBy: "Ananya Iyer", postedAt: "1w ago", tags: ["SQL", "Python"], description: "Analyze trading data at scale." },
  { id: "j4", title: "Product Management Intern", company: "Microsoft", location: "Hyderabad", type: "Internship", salary: "₹90k/mo", postedBy: "Rahul Verma", postedAt: "3d ago", tags: ["Product", "Analytics"], description: "Work with senior PMs on cloud products." },
  { id: "j5", title: "Mechanical Design Engineer", company: "Tesla", location: "Palo Alto", type: "Full-time", salary: "$130k", postedBy: "Karthik Reddy", postedAt: "6d ago", tags: ["CAD", "Design"], description: "Design components for EV drivetrains." },
];

export type EventItem = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: "Reunion" | "Webinar" | "Workshop" | "Networking";
  host: string;
  attendees: number;
  description: string;
};

export const events: EventItem[] = [
  { id: "e1", title: "Alumni Reunion 2026", date: "Dec 20, 2026", time: "6:00 PM", location: "Main Campus Auditorium", category: "Reunion", host: "Alumni Association", attendees: 340, description: "Annual gathering of alumni from all batches." },
  { id: "e2", title: "Careers in AI: A Panel Discussion", date: "Nov 5, 2026", time: "5:30 PM", location: "Online (Zoom)", category: "Webinar", host: "Rahul Verma", attendees: 128, description: "Panelists from Microsoft, Google & OpenAI." },
  { id: "e3", title: "System Design Bootcamp", date: "Oct 12, 2026", time: "10:00 AM", location: "CS Block 204", category: "Workshop", host: "Priya Sharma", attendees: 60, description: "Deep dive into designing scalable systems." },
  { id: "e4", title: "Startup Networking Mixer", date: "Nov 22, 2026", time: "7:00 PM", location: "Hyderabad Hub", category: "Networking", host: "Alumni Chapter", attendees: 85, description: "Connect with founders and early employees." },
];

export type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "job" | "event" | "mentorship" | "system";
};

export const notifications: Notification[] = [
  { id: "n1", title: "New job matches your profile", message: "Frontend Developer at Stripe — apply now.", time: "2h ago", read: false, type: "job" },
  { id: "n2", title: "Event reminder", message: "System Design Bootcamp starts tomorrow at 10 AM.", time: "5h ago", read: false, type: "event" },
  { id: "n3", title: "Mentorship request accepted", message: "Priya Sharma has accepted your mentorship request.", time: "1d ago", read: true, type: "mentorship" },
  { id: "n4", title: "Profile update", message: "Complete your profile to improve visibility.", time: "3d ago", read: true, type: "system" },
];

export type MentorshipRequest = {
  id: string;
  mentor: string;
  mentorRole: string;
  topic: string;
  status: "Pending" | "Accepted" | "Declined" | "Completed";
  sentAt: string;
};

export const mentorshipRequests: MentorshipRequest[] = [
  { id: "m1", mentor: "Priya Sharma", mentorRole: "Sr. SWE at Google", topic: "Cracking system design interviews", status: "Accepted", sentAt: "Oct 1, 2026" },
  { id: "m2", mentor: "Rahul Verma", mentorRole: "PM at Microsoft", topic: "Transitioning from engineering to PM", status: "Pending", sentAt: "Oct 8, 2026" },
  { id: "m3", mentor: "Ananya Iyer", mentorRole: "Quant at Goldman Sachs", topic: "Quantitative finance careers", status: "Completed", sentAt: "Sep 15, 2026" },
];
