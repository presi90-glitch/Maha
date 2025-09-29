import type { IconName } from './icons.tsx';

export type NavLink = {
  label: string;
  href: string;
};

export type NewsArticle = {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
};

export type Department = {
  id: number;
  name: string;
  description: string;
  website: string;
  contact: string;
  iconName: IconName;
};

export type CitizenService = {
  id: number;
  title: string;
  description: string;
  href: string;
  iconName: IconName;
};

export type Tender = {
  id: string;
  title: string;
  department: string;
  closingDate: string;
  value: string;
};

export type GovResolution = {
  id: string;
  title: string;
  department: string;
  date: string;
  link: string;
};

export type Helpline = {
  id: number;
  service: string;
  number: string;
  iconName: IconName;
};

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Departments', href: '/departments' },
  { label: 'Services', href: '/services' },
  { label: 'Tenders', href: '/tenders' },
  { label: 'Resolutions', href: '/resolutions' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Helplines', href: '/helplines' },
];

export const newsArticles: NewsArticle[] = [
  { id: 1, title: 'Mumbai Trans Harbour Sea Link Inaugurated', date: '2024-01-12', category: 'Infrastructure', excerpt: 'The new sea link promises to reduce travel time between Mumbai and Navi Mumbai significantly.' },
  { id: 2, title: 'New Agricultural Subsidy Scheme Announced for Farmers', date: '2024-02-05', category: 'Agriculture', excerpt: 'The government has launched a new scheme to support small and marginal farmers across the state.' },
  { id: 3, title: 'Digital Literacy Campaign Launched in Rural Areas', date: '2024-02-20', category: 'Education', excerpt: 'Aimed at empowering citizens with essential digital skills for the modern economy.' },
];

export const citizenServices: CitizenService[] = [
  { id: 1, title: 'Apply for Caste Certificate', description: 'Online application for caste certificate.', href: '#', iconName: 'FileText' },
  { id: 2, title: 'Pay Property Tax', description: 'Secure portal for property tax payments.', href: '#', iconName: 'Landmark' },
  { id: 3, title: 'Register a Complaint', description: 'Lodge grievances with the concerned department.', href: '#', iconName: 'MessageSquareWarning' },
  { id: 4, title: 'Driving License Services', description: 'Apply for new, renew, or update your driving license.', href: '#', iconName: 'Car' },
  { id: 5, title: 'Birth Certificate', description: 'Request for birth certificate issuance.', href: '#', iconName: 'Baby' },
  { id: 6, title: 'Check Land Records', description: 'Access 7/12 land records online.', href: '#', iconName: 'Map' },
  { id: 7, title: 'Public Health Schemes', description: 'Information on state health initiatives.', href: '#', iconName: 'HeartPulse' },
  { id: 8, title: 'Educational Scholarships', description: 'Apply for various student scholarships.', href: '#', iconName: 'School' },
];

export const departments = [
  { id: 1, name: 'Home Department', description: 'Responsible for law and order, internal security, and police administration.', website: '#', contact: '123-456-7890', iconName: 'Shield' },
  { id: 2, name: 'Finance Department', description: 'Manages the state budget, taxation, and financial policies.', website: '#', contact: '123-456-7891', iconName: 'IndianRupee' },
  { id: 3, name: 'Public Health Department', description: 'Oversees public health services, hospitals, and medical education.', website: '#', contact: '123-456-7892', iconName: 'HeartPulse' },
  { id: 4, name: 'Education Department', description: 'Manages primary, secondary, and higher education in the state.', website: '#', contact: '123-456-7893', iconName: 'School' },
  { id: 5, name: 'Agriculture Department', description: 'Deals with agricultural development, farmer welfare, and food production.', website: '#', contact: '123-456-7894', iconName: 'Leaf' },
  { id: 6, name: 'Public Works Department', description: 'Responsible for construction and maintenance of government buildings and roads.', website: '#', contact: '123-456-7895', iconName: 'HardHat' },
];

export const tenders: Tender[] = [
  { id: 'TEN-001', title: 'Construction of New Administrative Building in Pune', department: 'Public Works Department', closingDate: '2024-08-30', value: '₹50,00,00,000' },
  { id: 'TEN-002', title: 'Supply of Laptops for Government Schools', department: 'Education Department', closingDate: '2024-09-15', value: '₹10,00,00,000' },
  { id: 'TEN-003', title: 'Road Widening Project on NH-66', department: 'Public Works Department', closingDate: '2024-09-20', value: '₹120,00,00,000' },
  { id: 'TEN-004', title: 'Procurement of Medical Equipment for Rural Hospitals', department: 'Public Health Department', closingDate: '2024-08-25', value: '₹5,00,00,000' },
];

export const resolutions: GovResolution[] = [
  { id: 'GR-2024-001', title: 'Revision of Dearness Allowance for State Employees', department: 'Finance Department', date: '2024-07-01', link: '#' },
  { id: 'GR-2024-002', title: 'Guidelines for School Admissions under RTE Act', department: 'Education Department', date: '2024-06-15', link: '#' },
  { id: 'GR-2024-003', title: 'Implementation of Water Conservation Projects', department: 'Water Resources Department', date: '2024-05-20', link: '#' },
];

export const helplines: Helpline[] = [
  { id: 1, service: 'Police', number: '100', iconName: 'Siren' },
  { id: 2, service: 'Fire Brigade', number: '101', iconName: 'FireExtinguisher' },
  { id: 3, service: 'Ambulance', number: '102 / 108', iconName: 'Ambulance' },
  { id: 4, service: 'Disaster Management', number: '1077', iconName: 'CloudHail' },
  { id: 5, service: 'Women Helpline', number: '1091', iconName: 'PersonStanding' },
  { id: 6, service: 'Child Helpline', number: '1098', iconName: 'Baby' },
];
