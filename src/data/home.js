import { images } from "@/data/images";

export const navLinks = [
  { label: "HOUSEHOLDS", hasDropdown: true },
  { label: "VENDORS", hasDropdown: true },
  { label: "ENTERPRISE", hasDropdown: true },
  { label: "HOW IT WORKS", hasDropdown: false },
];

export const benefitCards = [
  {
    id: "interest",
    icon: "plug",
    text: "0% interest,\nno-fee",
  },
  {
    id: "battery",
    icon: "battery",
    text: "Incentives &\nbattery ladders",
  },
  {
    id: "lenders",
    icon: "document",
    text: "Integrated primary\nsolar lenders",
  },
];

export const impactStats = [
  {
    id: "tons-short",
    value: "2.6M",
    unit: "Tons",
    size: "sm",
  },
  {
    id: "tons-long",
    value: "2.60",
    unit: "Million Tons",
    size: "md",
  },
  {
    id: "gwh",
    value: "4.2K",
    unit: "GWh",
    size: "sm",
  },
  {
    id: "installs-short",
    value: "18.0K",
    unit: "Installs",
    size: "sm",
  },
  {
    id: "installs-long",
    value: "180K",
    unit: "Installs",
    size: "md",
  },
];

export const schemeCards = [
  { id: "act", label: "ACT", amount: "$200m", subtitle: "Scheme", variant: "blue" },
  { id: "tas", label: "TAS", amount: "$50m", subtitle: "Scheme", variant: "yellow" },
];

export const sustainabilityCards = [
  {
    id: "act-scheme",
    title: "Sustainable Household\nScheme",
    image: images.sustainabilityAct,
    actBadge: true,
  },
  {
    id: "electrify",
    title: "Electrify\n2515",
    image: images.sustainabilityElectrify,
  },
  {
    id: "family-panels",
    title: null,
    image: images.sustainabilityFamilyPanels,
  },
  {
    id: "modern-home",
    title: null,
    image: images.sustainabilityModernHome,
  },
  {
    id: "hesl",
    title: "Home Energy\nSaver Loan",
    image: images.sustainabilityHesl,
  },
];

export const trustLogos = [
  { id: "cec", label: "Clean Energy Council", width: 80 },
  { id: "afia", label: "AFIA", width: 70 },
  { id: "sec", label: "Smart Energy Council", width: 90 },
  { id: "tech", label: "Tech Council", width: 75 },
  { id: "eec", label: "EEC", width: 60 },
  { id: "nsw", label: "NSW Government", width: 85 },
  { id: "bcorp", label: "B Corp", width: 55 },
  { id: "fin", label: "Finance Awards", width: 80 },
  { id: "cea", label: "Clean Energy", width: 75 },
  { id: "australian", label: "Australian Made", width: 70 },
  { id: "green", label: "Green Building", width: 80 },
  { id: "solar", label: "Solar Council", width: 75 },
  { id: "energy", label: "Energy Rating", width: 70 },
  { id: "award", label: "Industry Award", width: 65 },
];

export const mapLocations = [
  { x: 72, y: 38, color: "yellow" },
  { x: 68, y: 42, color: "blue" },
  { x: 75, y: 45, color: "blue" },
  { x: 62, y: 48, color: "yellow" },
  { x: 58, y: 52, color: "blue" },
  { x: 55, y: 58, color: "yellow" },
  { x: 52, y: 62, color: "blue" },
  { x: 48, y: 55, color: "blue" },
  { x: 45, y: 48, color: "yellow" },
  { x: 42, y: 42, color: "blue" },
  { x: 38, y: 38, color: "yellow" },
  { x: 35, y: 45, color: "blue" },
  { x: 30, y: 50, color: "yellow" },
  { x: 28, y: 58, color: "blue" },
  { x: 32, y: 65, color: "yellow" },
  { x: 40, y: 68, color: "blue" },
  { x: 50, y: 72, color: "yellow" },
  { x: 58, y: 70, color: "blue" },
  { x: 65, y: 65, color: "yellow" },
  { x: 70, y: 55, color: "blue" },
];
