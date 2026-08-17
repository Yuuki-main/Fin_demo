import { images } from "@/data/images";

export const timelineSteps = [
  {
    id: "step-1",
    number: "01",
    title: "Step 1: Get a quote",
    body: "First, we'll connect you with our network of trusted tradies to get quotes.",
    cta: { label: "Get quotes", href: "#" },
    image: images.stepQuote,
    imageAlt: "Customer reviewing solar installation quotes",
    imageOnRight: false,
  },
  {
    id: "step-2",
    number: "02",
    title: "Step 2: Lock in a date",
    body: "Now that you've been connected with one of our accredited tradies - next up is booking a date for installation. Some times of year are busier than others, so this part usually needs a little flexibility.",
    bodyExtra:
      "Once the work is complete, Solvanta pays your tradie in full.",
    image: images.stepTablet,
    imageAlt: "Person scheduling installation on a tablet",
    imageOnRight: true,
  },
  {
    id: "step-3",
    number: "03",
    title: "Step 3: Start saving",
    body: "You're good to go! Fortnightly repayments kick-off. We'll notify you in advance before each payment.",
    highlight:
      "The average Solvanta customer saves over $1000 annually on their electric bill.* This can offset your repayments in a big way.",
    image: images.stepLaptop,
    imageAlt: "Relaxed customer working from home after installation",
    imageOnRight: false,
  },
];

export const whyBrighteCards = [
  {
    id: "savings",
    icon: "savings",
    text: "The average Solvanta customer saves over $1000 annually on their electric bill.*",
    bold: "$1000 annually",
  },
  {
    id: "finance",
    icon: "finance",
    text: "We've approved over $3.3bn in finance for 280,000+ Australian households",
    bold: "$3.3bn",
  },
  {
    id: "fees",
    icon: "fees",
    text: "Less than 1% of Solvanta's revenue is from late payment fees.",
    bold: "Less than 1%",
  },
];
