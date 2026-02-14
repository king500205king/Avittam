export interface Mentor {
  id: string;
  name: string;
  college: string;
  subject: string;
  image: string;
}

export const mentors: Mentor[] = [
  {
    id: "m1",
    name: "Arjun Sharma",
    college: "IIT Bombay",
    subject: "Physics",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
  },
  {
    id: "m2",
    name: "Priya Nair",
    college: "AIIMS Delhi",
    subject: "Biology",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
  },
  {
    id: "m3",
    name: "Rahul Verma",
    college: "IIT Delhi",
    subject: "Mathematics",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
  },
  {
    id: "m4",
    name: "Sneha Iyer",
    college: "IIT Madras",
    subject: "Chemistry",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
  },
];
