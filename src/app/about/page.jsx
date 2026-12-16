"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "../../components/Container";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: i * 0.05, ease: "easeOut" },
  }),
};

const experiences = [
  { company: "Go Viral Africa", role: "Product Manager (Contract)", period: "Jun 2026 - Nov 2026" },
  { company: "EchoBitsTech", role: "Project Manager", period: "Sept 2025 - May 2026" },
  { company: "InnovatePath Consulting Limited", role: "Project Coordinator", period: "Jan 2025 - May 2025" },
  { company: "SwiftCare", role: "Project Owner", period: "2024 - 2026" },
];

const skillGroups = [
  { category: "Product", items: "Product Discovery, Roadmapping, PRDs, User Stories, MVP Scoping, Backlog Prioritisation, Sprint Planning, Stakeholder Management, Product Operations, Go-to-Market" },
  { category: "Technical and analytical", items: "AI Agent Workflows, Conversational AI, KYC and Fraud Monitoring Workflows, API Integrations, Payment Systems, User Flows, UAT, SQL, Workflow Automation, Product Analytics" },
  { category: "Tools", items: "Jira, Linear, Asana, Confluence, Notion, GitHub, Figma, Miro, Google Workspace, Microsoft Office, Slack" },
  { category: "AI", items: "Claude, ChatGPT, Gemini, OpenRouter APIs" },
];

const linkClass =
  "underline underline-offset-4 hover:decoration-[#88051E] dark:hover:decoration-[#FEF8C4] transition-all";

const education = [
  { year: "'28", title: "BSc. Computer Science", subtitle: "University of the People", note: "In Progress" },
  { year: "'26", title: "Product Management Diploma", subtitle: "TS Academy · 2026" },
  { year: "'26", title: "Building Your AI Product Partner For Product Managers", subtitle: "ProdLoop · 2026" },
  { year: "'26", title: "Product Analytics: From Metrics to Business Impact", subtitle: "GreatLearning · 2026" },
  { year: "'26", title: "McKinsey Forward Program", subtitle: "McKinsey and Company · 2026" },
  { year: "'23", title: "Google Project Management Certificate", subtitle: "Google · 2023" },
];

export default function About() {
  return (
    <Container className="mt-12 sm:mt-24">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-2xl">
        <Link href="/" className="text-sm text-zinc-500 hover:text-[#88051E] dark:hover:text-[#FEF8C4] hover:underline underline-offset-4 transition-none mb-8 block">
          Home
        </Link>

        <h1 className="font-display text-4xl font-medium tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100 mb-8">
          About
        </h1>

        <div className="space-y-6 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-16">
          <p>I got into product because I have a deep curiosity for learning and solving problems. I genuinely believe that everything in life is figure-out-able, a phrase I adopted from the title of Marie Forleo's book <em>Everything is Figureoutable</em>. You just have to be willing to sit with the problem long enough to find the right pieces.</p>
          <p>I believe thoughtful solutions come from understanding people and problems deeply and bringing the pieces together to create something meaningful. This belief shapes how I view and build products.</p>
          <p>I start by listening a lot: first to users, stakeholders, and the team before defining the problem. Then I ask questions and go deep into discovery. This helps me translate what I find into clear documentation that gives everyone a shared understanding of what is being built and why.</p>
          <p>My goal in every product is the same: deliver what the business needs while making sure users can actually use it, find value in it, and keep coming back. That balance between business outcomes and real user satisfaction is what I am always working towards.</p>
        </div>

        <div className="space-y-6 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-16">
          <h2 className="font-display text-2xl font-medium tracking-tight text-zinc-800 dark:text-zinc-100">Why Product?</h2>
          <p>As a kid, I was fascinated by computers. That curiosity led me to study computer science in high school for three years, and I wrote my first line of code as a teenager. I always knew I wanted to do cool things with computers, so I started taking programming lessons. Early on, I realised I didn't have the patience to write code all day, but I loved working with the people who do, and today AI lets me build things myself, including this site.</p>
          <p>One of the most fascinating products I've worked on is <a href="https://www.planetcred.app/" target="_blank" rel="noopener noreferrer" className={linkClass}>PlanetCred</a>, a climate action platform for teens and young adults. Our audience was the hardest part. We were trying to build something meaningful in a world of short attention spans and brain-rot content, and we didn't want to become just another abandoned app. So we borrowed from Duolingo's interactive lessons and the reward systems of mobile games to make climate action feel animated, playful, and worth coming back to. Watching it grow from a conversation to 60+ onboarded users reminded me exactly why I do this.</p>
          <p>You can see more on my <Link href="/projects" className={linkClass}>projects page</Link>.</p>
        </div>

        <div className="space-y-6 text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-16">
          <h2 className="font-display text-2xl font-medium tracking-tight text-zinc-800 dark:text-zinc-100">The Full Person</h2>
          <p>I consider myself a minimalist. Someday, I'd love to run a café and bookshop. I like to keep things simple, both in work and in life. I like peace and quiet. I like coffee. I consider my family and friends a safe space. I write a lot, and I like reading too; I talk about most of this on my <Link href="/notes" className={linkClass}>notes page</Link>. I am an introvert, but I'm rarely bored because there is always so much to do and so little time. I work best in environments that leave room for creativity, whether or not we are under pressure.</p>
        </div>

        <a href="https://cal.com/stella-usoh/45-min-discovery-meeting" target="_blank" rel="noopener noreferrer" className="inline-block text-zinc-900 dark:text-zinc-100 font-medium underline underline-offset-4 hover:text-[#88051E] dark:hover:text-[#FEF8C4] hover:underline underline-offset-4 transition-none mb-16">
          Let's work together
        </a>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-medium tracking-tight text-zinc-800 dark:text-zinc-100 mb-6">Work</h2>
          <div className="space-y-4">
            {experiences.map((exp, i) => (
              <div key={i} className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-medium text-zinc-800 dark:text-zinc-200">{exp.company}</p>
                  <p className="text-sm text-zinc-500">{exp.role}</p>
                </div>
                <p className="text-sm text-zinc-400 dark:text-zinc-600 whitespace-nowrap pt-0.5">{exp.period}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-medium tracking-tight text-zinc-800 dark:text-zinc-100 mb-6">Skills</h2>
          <div className="space-y-4">
            {skillGroups.map((group, i) => (
              <div key={i}>
                <p className="text-xs uppercase tracking-widest text-zinc-400 dark:text-zinc-600 mb-1">{group.category}</p>
                <p className="text-base text-zinc-600 dark:text-zinc-400">{group.items}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 mb-8">
          <h2 className="font-display text-2xl font-medium tracking-tight text-zinc-800 dark:text-zinc-100 mb-6">Education and Certifications</h2>
          <div className="space-y-4">
            {education.map((item, i) => (
              <div key={i} className="flex items-start gap-6">
                <p className="text-sm text-zinc-400 dark:text-zinc-600 w-8 shrink-0">{item.year}</p>
                <div>
                  <p className="text-base font-medium text-zinc-800 dark:text-zinc-200">
                    {item.title} {item.note && <span className="text-xs font-normal text-zinc-400 ml-1">{item.note}</span>}
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-500">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-zinc-100 dark:border-zinc-700/40 pt-8 pb-16">
          <ul role="list" className="flex flex-wrap items-center gap-6">
            <li><a href="https://stellausoh.medium.com/" target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-[#88051E] dark:hover:text-[#FEF8C4] hover:underline underline-offset-4 transition-none">Medium</a></li>
            <li><a href="https://x.com/ARealLifeStar" target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-[#88051E] dark:hover:text-[#FEF8C4] hover:underline underline-offset-4 transition-none">X (Twitter)</a></li>
            <li><a href="mailto:stellausohh@gmail.com" className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-[#88051E] dark:hover:text-[#FEF8C4] hover:underline underline-offset-4 transition-none">Email</a></li>
            <li><a href="https://www.linkedin.com/in/stellausoh/" target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-[#88051E] dark:hover:text-[#FEF8C4] hover:underline underline-offset-4 transition-none">LinkedIn</a></li>
            <li><a href="https://github.com/StellaUsoh" target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-[#88051E] dark:hover:text-[#FEF8C4] hover:underline underline-offset-4 transition-none">GitHub</a></li>
          </ul>
        </div>

      </motion.div>
    </Container>
  );
}