// import type { Project } from "../types";

// export const projects: Project[] = [
//   {
//     slug: "fitlog",
//     name: "FitLog",
//     summary:
//       "A workout library to browse exercises and log your training honestly.",
//     description:
//       "A responsive workout library where users browse exercises and log their training sessions. Built with a clean, dark interface and a focus on simple, honest tracking.",
//     tech: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vercel"],
//     repoUrl: "https://github.com/AtefEzaz/fitlog",
//     liveUrl: "https://fitlog-opal-seven.vercel.app/",
//     featured: true,
//     status: "shipped",
//   },

//   {
//     slug: "devstack-app",
//     name: "DevStack",
//     summary:
//       "Build your own developer tech stack from a curated, filterable catalog.",
//     description:
//       'A responsive React app where developers browse a curated catalog of technologies, filter by category, and build a personal "stack" by adding and removing items — with live toast feedback for every action.',
//     tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
//     repoUrl: "https://github.com/AtefEzaz/DevStack-app",
//     liveUrl: "https://dev-stack-app-chi.vercel.app/",
//     featured: true,
//     status: "shipped",
//   },
//   {
//     slug: "explainable-stacking-bangladesh-cpi",
//     name: "Explainable Stacking for Bangladesh CPI",
//     summary:
//       "Forecasts Bangladesh inflation using a ridge-stacked ensemble with SHAP/LIME explainability.",
//     description:
//       "A stacking ensemble of LightGBM, XGBoost, Random Forest, CatBoost, and SVM forecasting Bangladesh consumer price inflation, achieving R² of 0.93 with SHAP and LIME used for model interpretability.",
//     tech: ["Python", "LightGBM", "XGBoost", "CatBoost", "SHAP", "LIME"],
//     status: "research",
//   },
//   {
//     slug: "devconf2026",
//     name: "DevConf 2026",
//     summary: "A landing page built for a developer conference.",
//     description:
//       "A conference landing page covering schedule, speakers, and registration, built from scratch with semantic HTML, custom CSS, and vanilla JavaScript.",
//     tech: ["HTML", "CSS", "JavaScript"],
//     repoUrl: "https://github.com/AtefEzaz/devconf2026",
//     status: "shipped",
//   },
//   {
//     slug: "laptop-price-predictor",
//     name: "Laptop Price Predictor",
//     summary: "Predicts a laptop\u2019s market price from its specifications.",
//     description:
//       "A machine learning app that takes in a laptop\u2019s specifications and predicts its price, trained and evaluated on a cleaned specs-and-price dataset.",
//     tech: ["Python", "Machine Learning"],
//     repoUrl: "https://github.com/AtefEzaz/laptop-price-predictor-python",
//     status: "shipped",
//   },
//   {
//     slug: "c-medical-assistant",
//     name: "Medical Assistant",
//     summary: "A console tool that helps generate patient prescriptions.",
//     description:
//       "A C program that walks a medical assistant through patient details and symptoms to help generate a prescription.",
//     tech: ["C"],
//     repoUrl: "https://github.com/AtefEzaz/c-medical-assistant",
//     status: "shipped",
//   },
//   {
//     slug: "leaf-disease-classification",
//     name: "Potato & Tomato Leaf Disease Classification",
//     summary: "Detects crop disease from a leaf photo using CNNs.",
//     description:
//       "An image classifier built with CNN, ResNet50, and InceptionV3 that detects disease in potato and tomato leaves from a photo aimed at early, low-cost crop diagnosis.",
//     tech: ["Python", "CNN", "ResNet50"],
//     status: "research",
//   },
//   {
//     slug: "housing-price-regression",
//     name: "Housing Price Regression Pipeline",
//     summary:
//       "Predicts housing prices with a tuned regression pipeline on the Ames housing dataset.",
//     description:
//       "An end-to-end regression pipeline on the Ames housing dataset covering missing value imputation, one-hot encoding of categorical features, and hyperparameter tuning to predict house sale prices.",
//     tech: ["Python", "Pandas", "Scikit-learn", "XGBoost"],
//     status: "shipped",
//   },
//   {
//     slug: "deepfake-detection",
//     name: "Deepfake Detection",
//     summary: "Classifies whether a photo or video is real or AI-generated.",
//     description:
//       "A deep learning model using CNN and EfficientNet to identify whether a given photo or video has been manipulated or generated.",
//     tech: ["Python", "CNN", "EfficientNet"],
//     status: "research",
//   },
//   {
//     slug: "audio-commander",
//     name: "Clap, Snap, or Whistle: Audio Commander",
//     summary:
//       "Controls website elements like dark mode or scrolling using clap, snap, or whistle sounds.",
//     description:
//       "An audio-based interaction layer trained with Google Teachable Machine on clap, snap, and whistle sounds, running live in the browser via microphone input to trigger frontend actions like toggling dark mode or scrolling.",
//     tech: ["JavaScript", "Teachable Machine", "TensorFlow.js"],
//     status: "research",
//   },
// ];

import type { Project } from "../types";

/**
 * Returns the image to show for a project.
 * 1. Uses `image` if you set one (put files in /public/projects/).
 * 2. Otherwise, if the project has a live site, auto-generates a screenshot
 *    of the live site (thum.io). Replace with your own screenshot for best quality.
 */
export function getProjectImage(project: Project): string | undefined {
  if (project.image) return project.image;
  if (project.liveUrl) {
    return `https://image.thum.io/get/width/1200/crop/750/noanimate/${project.liveUrl}`;
  }
  return undefined;
}

export const projects: Project[] = [
  {
    slug: "bechedaw",
    name: "Bechedaw",
    summary:
      "A community marketplace for buying and selling pre-owned goods, with seller approval, secure checkout and an AI shopping assistant.",
    description:
      "A full-stack, role-based marketplace for buyers, sellers and admins. Users sign in with email or Google, search and filter approved listings, save favorites, pay through SSLCommerz (sandbox), download PDF receipts and review delivered orders. Sellers manage products with image uploads, while admins approve sellers and listings and moderate users. A Gemini-powered assistant recommends listings from the platform's own data, and a JWT-secured Express API enforces role access.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "BetterAuth",
      "Express.js",
      "MongoDB",
      "JWT",
      "SSLCommerz",
      "Gemini API",
      "ImgBB",
      "Vercel",
    ],
    repoUrl: "https://github.com/AtefEzaz/bechedaw-client",
    liveUrl: "https://bechedaw-client-sigma.vercel.app/",

    image: "/images/bechedaw.png",
    featured: true,
    status: "shipped",
  },
  {
    slug: "wedplan",
    name: "WedPlan",
    summary:
      "A role-based wedding planning platform where couples discover vendors and send booking requests, and vendors upgrade to Premium through Stripe.",
    description:
      "A full-stack wedding planning platform for customers, vendors and admins. Users sign in with email or Google, browse approved services with search, category and location filters and price sorting, and send booking requests that vendors accept or reject exactly once. Vendors publish services with image uploads, manage requests, and upgrade from the Free plan (3 active services) to Premium through Stripe Checkout, which unlocks unlimited listings. Admins approve services, block users and review read-only transactions. A JWT-secured Express API verifies roles and ownership on every protected route.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "BetterAuth",
      "Express.js",
      "MongoDB",
      "JWT",
      "Stripe",
      "ImgBB",
      "Vercel",
    ],
    repoUrl: "https://github.com/AtefEzaz/wedplan-client",
    liveUrl: "https://wedplan-client-seven-eosin.vercel.app/",

    image: "/images/wedplan.png",
    featured: true,
    status: "shipped",
  },
];
