# Thanuj Kumar | Personal Portfolio Website 🚀

https://bison-portfolio.vercel.app/

A modern, high-performance, and visually stunning developer portfolio website built using **Next.js**, **TypeScript**, and **Tailwind CSS**. This website serves as the central hub for my project showcases, technical skills, achievements, and professional contacts.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** [Next.js](https://nextjs.org/) (App Router, React 19)
- **Language:** [TypeScript](https://www.typescriptlang.org/) for robust static typing and code reliability.
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) for fluid, responsive layouts and modern typography.
- **Animations:** Custom CSS and Tailwind utilities for micro-interactions and transitions.
- **Icons:** [Lucide React](https://lucide.dev/) for clean, lightweight SVG icons.
- **Deployment:** [Vercel](https://vercel.com/) for serverless global hosting with edge caching.

---

## ✨ Features

- **Responsive Design:** Fully optimized for mobile, tablet, and desktop screens.
- **Dynamic Project Showcases:** Highly readable layout displaying key features, repositories, and stack details for projects.
- **Interactive Tech Stack Grid:** Categorized skill badges representing languages, libraries, data engineering tools, and databases.
- **Integrated Resume Viewer:** Clean download links and view pathways for my LaTeX-compiled resume.
- **Contact Channels:** Built-in form and direct integration with email and LinkedIn networks.

---

## 🚀 Getting Started

### Prerequisites

You need [Node.js](https://nodejs.org/) (version 18 or higher) and [npm](https://www.npmjs.com/) installed on your machine.

### Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/ThanujMaligi/bison-portfolio-next.git
   cd bison-portfolio-next
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_EMAIL=maligithanuj@gmail.com
   NEXT_PUBLIC_LINKEDIN=https://www.linkedin.com/in/thanuj-kumar-maligi-8882b2288
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🏗️ Folder Structure

```
├── public/          # Static assets (images, pdfs)
├── src/
│   ├── app/         # Next.js App Router (layout, page.tsx, routing)
│   ├── components/  # Reusable UI components (header, footer, projects, skills)
│   └── styles/      # Tailwind custom configurations and index.css
├── package.json     # Node.js project configuration
└── tsconfig.json    # TypeScript compiler configuration
```

---

## 🌐 Deployment

To deploy this site automatically on **Vercel**:

1. Push your changes to your GitHub fork.
2. Link the repository to your Vercel Dashboard.
3. Vercel will auto-detect Next.js, run `npm run build`, and deploy the production bundle.
