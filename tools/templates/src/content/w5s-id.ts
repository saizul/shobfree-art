/** W5-S ID cards (54 × 86 mm). Fictional people and organisations; photo slots are empty drop-in frames. */
import type { Entry } from '../catalog.ts';
import { mk, F_ID } from './w5s-tags.ts';

const id = mk('id-card', F_ID, 'id-card', ['id badge', 'name badge']);

export const W5S_ID: Entry[] = [
  // ---- 1. hex tech
  id('id5s-hex-dev', 's5IdHex', 'midnight', 'grotesk-plex', 'Hexagon Tech Staff ID Card', ['technology', 'business'], ['employee id', 'tech company', 'developer', 'dark', 'circuit'], {
    brand: 'Nimbus Labs', name: 'Tara Nguyen', role: 'Senior Engineer', labels: { id: 'ID NL-00418' } }),
  id('id5s-hex-hack', 's5IdHex', 'lime', 'grotesk-plex', 'Hackathon Hexagon Participant Badge', ['technology', 'gaming'], ['hackathon badge', 'participant', 'lime', 'event badge', 'coder'], {
    brand: 'Hack Night 27', name: 'Omar Haddad', role: 'Hacker', labels: { id: 'TEAM 07 · SEAT 14' } }),
  id('id5s-hex-lab', 's5IdHex', 'slate', 'jakarta-jakarta', 'Science Lab Access ID Card', ['science', 'technology'], ['lab access', 'research', 'scientist', 'teal', 'security badge'], {
    brand: 'Riverton BioLab', name: 'Dr. Leila Haddad', role: 'Research Lead', labels: { id: 'LAB ACCESS L3' } }),
  id('id5s-hex-esport', 's5IdHex', 'dusk', 'oswald-sourcesans', 'Esports Player Hexagon ID', ['gaming', 'bold'], ['esports', 'player card', 'gamer id', 'purple', 'tournament'], {
    brand: 'Arena Cup 2027', name: 'Kai "Byte" Mendes', role: 'Team Captain', labels: { id: 'PLAYER 0451', nf: 'russo-one' } }),
  id('id5s-hex-security', 's5IdHex', 'crimson', 'bebas-inter', 'Security Staff Hexagon ID Card', ['business', 'bold'], ['security guard', 'staff id', 'red', 'access control', 'venue'], {
    brand: 'Harbor Arena', name: 'Marcus Reed', role: 'Security', labels: { id: 'SEC-2027-118' } }),
  // ---- 2. glass
  id('id5s-glass-agency', 's5IdGlass', 'candy', 'poppins-dmsans', 'Frosted Glass Creative Agency ID', ['business', 'marketing'], ['agency', 'creative', 'gradient', 'modern id', 'pink'], {
    brand: 'Pixelbay Studio', name: 'Nabila Karim', role: 'Art Director', labels: { fields: 'ID|PX-027;Since|2024' } }),
  id('id5s-glass-clinic', 's5IdGlass', 'ocean', 'jakarta-jakarta', 'Glass Gradient Clinic Staff ID', ['health', 'business'], ['clinic', 'nurse id', 'hospital staff', 'teal', 'healthcare'], {
    brand: 'Oak Avenue Clinic', name: 'Clara James', role: 'Practice Nurse', labels: { fields: 'ID|OAC-118;Dept|Primary care' } }),
  id('id5s-glass-uni', 's5IdGlass', 'lavender', 'montserrat-opensans', 'Glass Student University ID Card', ['education', 'lifestyle'], ['student id', 'university', 'campus card', 'purple', 'college'], {
    brand: 'Kingsbridge University', name: 'Leo Fischer', role: 'BSc Biology', labels: { fields: 'Student|K2027-55102;Valid|09/2030' } }),
  id('id5s-glass-gym', 's5IdGlass', 'coral', 'poppins-dmsans', 'Gym Membership Glass ID Card', ['fitness', 'lifestyle'], ['gym membership', 'member card', 'fitness club', 'coral', 'gradient'], {
    brand: 'Pulse Fitness', name: 'Jordan Ellis', role: 'Premium Member', labels: { fields: 'Member|PF-30871;Expires|03/2028' } }),
  id('id5s-glass-cowork', 's5IdGlass', 'sky', 'jakarta-jakarta', 'Coworking Space Glass Member ID', ['business', 'technology'], ['coworking', 'member badge', 'startup', 'blue', 'workspace'], {
    brand: 'Hive Works', name: 'Ines Duarte', role: 'Resident Member', labels: { fields: 'Desk|B-12;Since|Jan 2027' } }),
  // ---- 3. swiss
  id('id5s-swiss-studio', 's5IdSwiss', 'paper', 'grotesk-plex', 'Swiss Grid Design Studio ID', ['minimal', 'business'], ['swiss design', 'monogram', 'studio id', 'minimal', 'typographic'], {
    brand: 'Form & Fold Studio', name: 'Otto Brandt', role: 'Type Designer', labels: { id: 'FF-0007', fields: 'Studio|Berlin room;Since|2021' } }),
  id('id5s-swiss-press', 's5IdSwiss', 'mono', 'jakarta-jakarta', 'Minimal Press Pass ID Card', ['news', 'minimal'], ['press pass', 'media badge', 'journalist', 'black and white', 'reporter'], {
    brand: 'Lakeview Courier', name: 'Hannah Lindqvist', role: 'Reporter', labels: { id: 'PRESS 0427', fields: 'Desk|City news;Valid|2027' } }),
  id('id5s-swiss-arch', 's5IdSwiss', 'stone', 'dmserif-dmsans', 'Architecture Firm Swiss ID', ['business', 'minimal'], ['architect', 'firm id', 'grey', 'grid', 'professional'], {
    brand: 'Noor & Hale Architects', name: 'Mara Lind', role: 'Associate Architect', labels: { id: 'NH-0112', fields: 'Office|Harbour City;Since|2019' } }),
  id('id5s-swiss-library', 's5IdSwiss', 'sunshine', 'bebas-inter', 'Library Card Swiss Style', ['education', 'bold'], ['library card', 'public library', 'yellow', 'borrower card', 'reader'], {
    brand: 'Maple Street Library', name: 'Grace Kim', role: 'Adult member', labels: { id: 'LPL-88213', fields: 'Branch|Maple Street;Valid|12/2029' } }),
  id('id5s-swiss-museum', 's5IdSwiss', 'mint', 'grotesk-plex', 'Museum Volunteer Swiss ID', ['nonprofit', 'education'], ['volunteer badge', 'museum', 'green', 'docent', 'guide'], {
    brand: 'Hollis County Museum', name: 'Peter Lowe', role: 'Volunteer Guide', labels: { id: 'VOL-0233', fields: 'Gallery|East wing;Shift|Weekends' } }),
  // ---- 4. visitor
  id('id5s-vis-office', 's5IdVisitor', 'sky', 'montserrat-opensans', 'Blue Visitor Pass Badge', ['business', 'bold'], ['visitor pass', 'visitor badge', 'office', 'reception', 'blue'], {
    brand: 'Northwind Analytics', role: 'Escort required beyond reception', labels: { big: 'Visitor', id: 'V-0418' } }),
  id('id5s-vis-crew', 's5IdVisitor', 'sunshine', 'anton-roboto', 'Yellow Event Crew Badge', ['music', 'bold'], ['crew pass', 'staff badge', 'festival crew', 'yellow', 'backstage'], {
    brand: 'Sunfold Festival 2027', role: 'Backstage and production areas', labels: { big: 'Crew', lines: 'Name|Team|Radio channel', id: 'CREW 077', return: 'Wear at all times on site' } }),
  id('id5s-vis-school', 's5IdVisitor', 'mint', 'fredoka-nunito', 'School Visitor Lanyard Pass', ['education', 'kids'], ['school visitor', 'safeguarding', 'green', 'parent visitor', 'sign in'], {
    brand: 'Hillside Primary School', role: 'Please sign out at the office', labels: { big: 'Visitor', lines: 'Name|Visiting|Time in', id: 'No. 112' } }),
  id('id5s-vis-contractor', 's5IdVisitor', 'coral', 'oswald-sourcesans', 'Contractor Site Pass Badge', ['business', 'bold'], ['contractor', 'site pass', 'construction', 'orange', 'safety'], {
    brand: 'Brightwater Engineering', role: 'Hi-vis and boots required on site', labels: { big: 'Contractor', lines: 'Name|Company|Valid until', id: 'CTR-0520' } }),
  id('id5s-vis-press', 's5IdVisitor', 'crimson', 'bebas-inter', 'Red Media Pass Badge', ['news', 'music'], ['media pass', 'press badge', 'red', 'photographer', 'event media'], {
    brand: 'Riverton Marathon', role: 'Media zone and finish line access', labels: { big: 'Media', lines: 'Name|Outlet|Bib', id: 'MED 041' } }),
  // ---- 5. arch
  id('id5s-arch-spa', 's5IdArch', 'blush', 'playfair-lato', 'Arch Photo Spa Staff ID', ['beauty', 'elegant'], ['spa staff', 'salon', 'therapist', 'pink', 'elegant badge'], {
    brand: 'Willow & Stone Spa', name: 'June Arden', role: 'Senior Therapist', labels: { id: 'WS-014' } }),
  id('id5s-arch-hotel', 's5IdArch', 'forest', 'cinzel-garamond', 'Boutique Hotel Arch Staff ID', ['travel', 'elegant'], ['hotel staff', 'concierge', 'hospitality', 'green', 'gold'], {
    brand: 'Harbourline Hotel', name: 'Victor Hale', role: 'Head Concierge', labels: { id: 'HL-2291' } }),
  id('id5s-arch-church', 's5IdArch', 'ivory', 'dmserif-dmsans', 'Church Welcome Team Arch Badge', ['religion', 'nonprofit'], ['church', 'welcome team', 'ministry', 'volunteer', 'ivory'], {
    brand: 'Hillside Chapel', name: 'Rev. Samuel Adeyemi', role: 'Pastoral Care', labels: { id: 'Welcome team' } }),
  id('id5s-arch-florist', 's5IdArch', 'mint', 'cormorant-vibes', 'Florist Arch Name Badge', ['lifestyle', 'nature'], ['florist', 'shop staff', 'name badge', 'green', 'boutique'], {
    brand: 'Rose & Ribbon Florals', name: 'Clara Hughes', role: 'Florist & stylist', labels: { id: 'Since 2022' } }),
  id('id5s-arch-wine', 's5IdArch', 'terracotta', 'playfair-lato', 'Winery Guide Arch Staff ID', ['food', 'elegant'], ['winery', 'tour guide', 'sommelier', 'terracotta', 'tasting room'], {
    brand: 'Hollow Oak Vineyard', name: 'Lucía Ortega', role: 'Sommelier', labels: { id: 'HO-0031' } }),
  // ---- 6. event pass
  id('id5s-pass-all', 's5IdPass', 'royal', 'anton-roboto', 'All Access Festival Credential', ['music', 'bold'], ['all access', 'festival pass', 'lanyard', 'purple', 'credential'], {
    brand: 'Sunfold Festival', name: 'Ava Thompson', role: 'Artist Relations', labels: { when: '23–25 Jul', type: 'All Access', fields: 'Zone|1–5;Pass|SF-0193' } }),
  id('id5s-pass-speaker', 's5IdPass', 'ocean', 'jakarta-jakarta', 'Conference Speaker Credential', ['business', 'technology'], ['speaker badge', 'conference', 'summit', 'teal', 'event pass'], {
    brand: 'Build 27', name: 'Priya Castell', role: 'Speaker · Data that decides', labels: { when: '14–15 Oct', type: 'Speaker', fields: 'Talk|Hall B, 2 PM;Pass|B27-0882' } }),
  id('id5s-pass-delegate', 's5IdPass', 'emerald', 'montserrat-opensans', 'Delegate Event Credential Badge', ['business', 'education'], ['delegate badge', 'forum', 'green', 'attendee', 'name badge'], {
    brand: 'CareForward Forum', name: 'Grace Whitfield', role: 'Nurse Lead, Fernhill Health', labels: { when: '6 Jun', type: 'Delegate', fields: 'Track|Care;Pass|CF-2207' } }),
  id('id5s-pass-vip', 's5IdPass', 'midnight', 'bebas-inter', 'VIP Gala Event Credential', ['elegant', 'celebration'], ['vip pass', 'gala', 'navy', 'guest pass', 'premium'], {
    brand: 'Harbour Gala', name: 'Isabella Moreau', role: 'Guest of honour', labels: { when: '9 Dec', type: 'VIP', fields: 'Table|3;Pass|HG-0009' } }),
  id('id5s-pass-volunteer', 's5IdPass', 'coral', 'poppins-dmsans', 'Volunteer Event Credential Badge', ['nonprofit', 'fitness'], ['volunteer badge', 'charity run', 'coral', 'event volunteer', 'marshal'], {
    brand: 'Open Door Fun Run', name: 'Sam Pemberton', role: 'Water station 3', labels: { when: '12 Apr', type: 'Volunteer', fields: 'Shift|7–11 AM;Lead|Mia Torres' } }),
];
