"use client";

import React, { useState, useEffect } from 'react';
import type { NextPage } from 'next';
import { motion, AnimatePresence, Variants } from 'framer-motion';

// --- TYPE DEFINITIONS ---
type SVGIconProps = React.SVGProps<SVGSVGElement>;
type Page = 'Home' | 'Product' | 'Company' | 'Developers' | 'Blog' | 'Contact';
type Star = {
    id: number;
    left: string;
    top: string;
    width: string;
    height: string;
    animationDuration: string;
    animationDelay: string;
};

// --- ICONS (EXPANDED SET) ---
const MenuIcon = (props: SVGIconProps) => <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}><path d="M4 6h16M4 12h16M4 18h16" /></svg>;
const XIcon = (props: SVGIconProps) => <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}><path d="M18 6L6 18M6 6l12 12" /></svg>;
const CodeIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>;
const BuildingIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9zM9 1v3m6-3v3M9 20v3m6-3v3m-9-17h3m-3 14h3m11-14h-3m3 14h-3"/></svg>;
const PackageIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12.89 1.45a2 2 0 0 0-1.78 0L2.7 6.15a2 2 0 0 0-1.12 1.8v8.1a2 2 0 0 0 1.12 1.8l8.41 4.7a2 2 0 0 0 1.78 0l8.41-4.7a2 2 0 0 0 1.12-1.8v-8.1a2 2 0 0 0-1.12-1.8L12.89 1.45z"/><path d="m6.5 9 5.5 3.1 5.5-3.1"/><path d="m12 15.3-5.5-3.1"/><path d="M12 22.05V12"/></svg>;
const MailIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
const ZapIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
const ShieldIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const GlobeIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;
const CheckIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 6 9 17l-5-5"/></svg>;
const TwitterIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98-3.56-.18-6.73-1.89-8.84-4.48-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.22-1.95-.55v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.52 8.52 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21c7.35 0 11.39-6.1 11.39-11.39 0-.17 0-.34-.01-.51.78-.57 1.45-1.29 1.97-2.09z"/></svg>;
const GithubIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.165 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.378.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.577.688.48A10.001 10.001 0 0 0 22 12c0-5.523-4.477-10-10-10z"/></svg>;
const BookOpenIcon = (props: SVGIconProps) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;


// --- ANIMATION VARIANTS ---
const pageVariants: Variants = { initial: { opacity: 0, y: 30 }, in: { opacity: 1, y: 0 }, out: { opacity: 0, y: -30 } };
const pageTransition = { type: 'tween' as const, ease: 'anticipate' as const, duration: 0.6 };

// --- PAGE TEMPLATE ---
const PageTemplate = ({ children }: { children: React.ReactNode }) => <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition} className="w-full">{children}</motion.div>;

// --- PAGE COMPONENTS ---

const HomePage = () => (
    <PageTemplate>
        <div className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 leading-tight">The new standard in issue tracking</h1>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-gray-400">Welcome to the future of project management. Plan, build, and deliver your best work with a new generation of issue tracker. Beautiful, powerful, and built for speed.</p>
            <div className="mt-8 flex justify-center items-center space-x-4"><button className="bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition-transform transform hover:scale-105">Get started</button><a href="#" className="text-white font-semibold hover:underline">Request a demo</a></div>
            <div className="mt-20 md:mt-28"><AnimatedVisual /></div>
        </div>
        <div className="mt-28 md:mt-48 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Dimension?</h2>
            <p className="max-w-2xl mx-auto text-gray-400 mb-12">We&apos;re not just another tool. We&apos;re a new way of thinking about productivity.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <FeatureCard icon={<ZapIcon/>} title="Blazing Fast">Our UI is optimized for speed, ensuring no time is wasted waiting for pages to load.</FeatureCard>
                <FeatureCard icon={<ShieldIcon/>} title="Secure & Reliable">Enterprise-grade security to protect your data and ensure uptime.</FeatureCard>
                <FeatureCard icon={<GlobeIcon/>} title="Built for Teams">Collaborate seamlessly with features designed for modern development workflows.</FeatureCard>
            </div>
        </div>
        <div className="mt-24 md:mt-32 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Loved by teams at world-class companies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <TestimonialCard author="Sarah, Engineering Manager">&quot;Dimension has completely transformed our workflow. We&apos;re shipping features faster than ever before.&quot;</TestimonialCard>
                <TestimonialCard author="Mike, Lead Designer">&quot;The best-designed productivity tool I&apos;ve ever used. It&apos;s a joy to look at and work with.&quot;</TestimonialCard>
                <TestimonialCard author="David, CTO">&quot;We switched from Jira and haven&apos;t looked back. The speed and simplicity are game-changers.&quot;</TestimonialCard>
            </div>
        </div>
    </PageTemplate>
);

const ProductPage = () => (
    <PageTemplate>
        <div className="text-center max-w-6xl mx-auto">
            <PackageIcon className="w-16 h-16 mb-4 text-purple-400 mx-auto"/>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">Features That Empower</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-400">Our product redefines excellence and innovation. Explore a suite of tools that will change the way you work, forever.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 text-left">
                <FeatureCard title="Custom Workflows">Adapt Dimension to your team&apos;s specific process with fully customizable workflows.</FeatureCard>
                <FeatureCard title="Advanced Reporting">Gain deep insights into your team&apos;s progress with powerful, easy-to-create reports.</FeatureCard>
                <FeatureCard title="Seamless Integrations">Connect with GitHub, Slack, Figma, and other tools you already use and love.</FeatureCard>
                <FeatureCard title="AI-Powered Triage">Automatically categorize and prioritize new issues with our intelligent assistant.</FeatureCard>
                <FeatureCard title="Real-time Collaboration">Work together on issues with live updates, comments, and shared attachments.</FeatureCard>
                <FeatureCard title="Project Roadmaps">Visualize your long-term plans and track progress against key milestones.</FeatureCard>
            </div>
        </div>
        <div className="mt-24 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">Simple, transparent pricing</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
                <PricingTier title="Free" price="$0" description="For individuals and small teams getting started." features={["Up to 5 users", "Core integrations", "Community support"]}/>
                <PricingTier title="Pro" price="$10" per="user/month" popular={true} description="For growing teams that need more power and support." features={["Unlimited users", "Advanced reporting", "Priority support", "AI features"]}/>
                <PricingTier title="Enterprise" price="Custom" description="For large organizations with specific security and compliance needs." features={["SAML SSO", "Dedicated support", "On-premise option"]}/>
            </div>
        </div>
    </PageTemplate>
);

const CompanyPage = () => (
    <PageTemplate>
        <div className="text-center max-w-5xl mx-auto">
            <BuildingIcon className="w-16 h-16 mb-4 text-purple-400 mx-auto"/>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">Our Mission</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-400">We are a team of passionate builders and thinkers, dedicated to creating the future of software development tools by removing friction and enhancing focus.</p>
            <div className="mt-20">
                <h2 className="text-3xl font-bold text-white mb-10">Meet the Team</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <TeamMemberCard name="Alex Johnson" role="Founder & CEO" />
                    <TeamMemberCard name="Maria Garcia" role="Head of Engineering" />
                    <TeamMemberCard name="Chen Wei" role="Lead Designer" />
                    <TeamMemberCard name="Samira Khan" role="Product Manager" />
                </div>
            </div>
            <div className="mt-24 text-left">
                <h2 className="text-3xl font-bold text-white mb-10 text-center">We&apos;re Hiring!</h2>
                <div className="space-y-4 max-w-3xl mx-auto">
                    <JobOpening title="Senior Frontend Engineer" location="Remote"/>
                    <JobOpening title="Backend Engineer (Go)" location="Remote"/>
                    <JobOpening title="Product Designer" location="New York, NY"/>
                </div>
            </div>
        </div>
    </PageTemplate>
);

const DevelopersPage = () => (
    <PageTemplate>
        <div className="text-center max-w-5xl mx-auto">
            <CodeIcon className="w-16 h-16 mb-4 text-purple-400 mx-auto"/>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">Built for Developers</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-400">Integrate with our powerful and flexible API. Access comprehensive documentation and start building today.</p>
            <div className="mt-16 text-left bg-gray-900/50 p-6 rounded-lg border border-gray-700 font-mono text-sm">
                <pre><code>
                    <span className="text-purple-400">import</span> Dimension <span className="text-purple-400">from</span> <span className="text-yellow-300">&apos;@dimension/node&apos;</span>;{"\n\n"}
                    <span className="text-purple-400">const</span> dimension = <span className="text-green-400">new</span> Dimension(&#123; apiKey: <span className="text-yellow-300">&apos;YOUR_API_KEY&apos;</span> &#125;);{"\n\n"}
                    <span className="text-purple-400">const</span> issues = <span className="text-blue-400">await</span> dimension.issues.<span className="text-green-400">list</span>(&#123;{"\n"}
                    {"  "}project: <span className="text-yellow-300">&apos;WebApp&apos;</span>,{"\n"}
                    {"  "}status: <span className="text-yellow-300">&apos;InProgress&apos;</span>,{"\n"}
                    &#125;);{"\n\n"}
                    console.<span className="text-green-400">log</span>(issues);
                </code></pre>
            </div>
            <button className="mt-8 bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition-transform transform hover:scale-105">View Full Documentation</button>
        </div>
    </PageTemplate>
);

const BlogPage = () => (
    <PageTemplate>
        <div className="text-center max-w-5xl mx-auto">
            <BookOpenIcon className="w-16 h-16 mb-4 text-purple-400 mx-auto"/>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">From the Blog</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-400">Insights on design, development, and the future of productivity from the Dimension team.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 text-left">
                <BlogPostCard title="Designing for Speed" date="August 1, 2025" category="Design" />
                <BlogPostCard title="Our Engineering Principles" date="July 22, 2025" category="Engineering" />
                <BlogPostCard title="The Future of AI in Project Management" date="July 5, 2025" category="Product" />
            </div>
        </div>
    </PageTemplate>
);

const ContactPage = () => (
    <PageTemplate>
        <div className="text-center max-w-xl mx-auto">
            <MailIcon className="w-16 h-16 mb-4 text-purple-400 mx-auto"/>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white">Get In Touch</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-400">Have questions or feedback? We&apos;d love to hear from you. Reach out and a member of our team will get back to you shortly.</p>
            <form className="mt-12 text-left space-y-4">
                <input type="text" placeholder="Your Name" className="w-full p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <input type="email" placeholder="Your Email" className="w-full p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                <textarea placeholder="Your Message" rows={5} className="w-full p-3 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
                <button type="submit" className="w-full p-3 bg-purple-600 hover:bg-purple-700 rounded-md font-semibold transition-colors">Send Message</button>
            </form>
        </div>
    </PageTemplate>
);

// --- UI HELPER COMPONENTS ---
const FeatureCard = ({ title, children, icon }: { title: string; children: React.ReactNode; icon?: React.ReactNode }) => (
    <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 hover:border-purple-500 transition-colors">
        {icon && <div className="text-purple-400 mb-3">{icon}</div>}
        <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
        <p className="text-gray-400">{children}</p>
    </div>
);
const TestimonialCard = ({ author, children }: { author: string; children: React.ReactNode; }) => (
    <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 text-left">
        <p className="text-gray-300 mb-4">&quot;{children}&quot;</p>
        <p className="font-bold text-white">{author}</p>
    </div>
);
const TeamMemberCard = ({ name, role }: { name: string; role: string }) => (
    <div className="text-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 mx-auto mb-4 flex items-center justify-center"><span className="text-3xl font-bold text-white">{name.charAt(0)}</span></div>
        <h4 className="font-bold text-white">{name}</h4>
        <p className="text-gray-500">{role}</p>
    </div>
);
const PricingTier = ({ title, price, per, description, features, popular }: { title: string; price: string; per?: string; description: string; features: string[]; popular?: boolean; }) => (
    <div className={`p-8 rounded-lg border ${popular ? 'border-purple-500' : 'border-gray-800'} bg-gray-900/50 relative`}>
        {popular && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold">Most Popular</div>}
        <h3 className="text-2xl font-bold text-white">{title}</h3>
        <p className="text-4xl font-extrabold text-white my-4">{price} <span className="text-base font-normal text-gray-400">{per}</span></p>
        <p className="text-gray-400 mb-6">{description}</p>
        <ul className="space-y-3 text-left">
            {features.map(f => <li key={f} className="flex items-center"><CheckIcon className="w-5 h-5 text-green-500 mr-2 shrink-0"/><span>{f}</span></li>)}
        </ul>
        <button className={`w-full mt-8 p-3 rounded-md font-semibold transition-colors ${popular ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-700 hover:bg-gray-600'}`}>Choose Plan</button>
    </div>
);
const JobOpening = ({ title, location }: { title: string; location: string; }) => (
    <div className="bg-gray-900/50 p-5 rounded-lg border border-gray-800 flex justify-between items-center hover:border-purple-500 transition-colors">
        <div>
            <h4 className="font-bold text-white">{title}</h4>
            <p className="text-gray-400">{location}</p>
        </div>
        <button className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-800 text-sm">Apply</button>
    </div>
);
const BlogPostCard = ({ title, date, category }: { title: string; date: string; category: string; }) => (
    <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 hover:border-purple-500 transition-colors cursor-pointer">
        <p className="text-sm text-purple-400 mb-2">{category}</p>
        <h3 className="font-bold text-white text-lg mb-3">{title}</h3>
        <p className="text-gray-500 text-sm">{date}</p>
    </div>
);

// --- HEADER & NAVIGATION ---
const Header = ({ onMenuOpen, setPage, currentPage }: { onMenuOpen: () => void; setPage: (page: Page) => void; currentPage: Page }) => {
  const navLinks: { name: Page }[] = [{ name: 'Product' }, { name: 'Company' }, { name: 'Developers' }, { name: 'Blog' }, { name: 'Contact' }];
  return (
    <motion.header initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }} className="py-6 px-4 md:px-8 fixed top-0 left-0 right-0 z-40 bg-[#0B0A0E]/50 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-white cursor-pointer" onClick={() => setPage('Home')}>Dimension</div>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} onClick={() => setPage(link.name)} className={`cursor-pointer transition-colors relative ${currentPage === link.name ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
              {link.name}
              {currentPage === link.name && <motion.div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-purple-500" layoutId="underline" />}
            </a>
          ))}
        </nav>
        <div className="hidden md:block"><button className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">Login</button></div>
        <div className="md:hidden"><button onClick={onMenuOpen} aria-label="Open menu"><MenuIcon className="h-6 w-6 text-white" /></button></div>
      </div>
    </motion.header>
  );
};

const MobileMenu = ({ isOpen, onClose, setPage }: { isOpen: boolean; onClose: () => void; setPage: (page: Page) => void; }) => {
    const navLinks: { name: Page }[] = [{ name: 'Product' }, { name: 'Company' }, { name: 'Developers' }, { name: 'Blog' }, { name: 'Contact' }];
    const handleNav = (page: Page) => { setPage(page); onClose(); };
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 md:hidden">
                    <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.3, ease: 'easeInOut' }} className="absolute inset-y-0 right-0 w-full bg-[#0B0A0E]">
                        <div className="flex justify-end p-6"><button onClick={onClose} aria-label="Close menu"><XIcon className="h-8 w-8 text-white" /></button></div>
                        <nav className="flex flex-col items-center space-y-8 mt-16">
                            {navLinks.map((link) => (<a key={link.name} onClick={() => handleNav(link.name)} className="text-2xl hover:text-white transition-colors cursor-pointer">{link.name}</a>))}
                            <button className="text-2xl px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition-colors">Login</button>
                        </nav>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// --- ANIMATED VISUAL (Home page) ---
const AnimatedVisual = () => {

    const containerVariants: Variants = {
        initial: {},
        animate: {
            transition: {
                staggerChildren: 0.2,
            }
        }
    }

    const cardVariants: Variants = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    }

    return (
        <motion.div
            className="relative w-full h-[450px]"
            variants={containerVariants}
            initial="initial"
            animate="animate"
        >
            {/* Card 1: Back */}
            <motion.div
                variants={cardVariants}
                className="absolute w-[clamp(300px,40vw,480px)] h-[clamp(200px,22vw,280px)] top-[5%] left-1/2 -translate-x-1/2 p-6 bg-gray-900/40 border border-gray-500/30 rounded-2xl backdrop-blur-md z-10"
            >
                <div className="text-white">
                    <div className="font-bold text-md md:text-lg">Engineering</div>
                    <div className="flex space-x-2 mt-2">
                        <span className="bg-blue-500/50 text-blue-200 text-sm md:text-base px-3 py-1 rounded-full">In Progress</span>
                        <span className="bg-purple-500/50 text-purple-200 text-sm md:text-base px-3 py-1 rounded-full">Bugs</span>
                    </div>
                    <div className="mt-6 h-2.5 w-full bg-gray-700/50 rounded-lg" />
                    <div className="mt-3 h-2.5 w-3/4 bg-gray-700/50 rounded-lg" />
                </div>
            </motion.div>

            {/* Card 2: Middle */}
            <motion.div
                variants={cardVariants}
                className="absolute w-[clamp(300px,40vw,480px)] h-[clamp(200px,22vw,280px)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 bg-gray-900/40 border border-gray-500/30 rounded-2xl backdrop-blur-md z-30"
            >
                <div className="text-white">
                    <div className="font-bold text-md md:text-lg">Design</div>
                    <div className="flex space-x-2 mt-2">
                        <span className="bg-green-500/50 text-green-200 text-sm md:text-base px-3 py-1 rounded-full">Completed</span>
                        <span className="bg-yellow-500/50 text-yellow-200 text-sm md:text-base px-3 py-1 rounded-full">UI/UX</span>
                    </div>
                    <div className="mt-6 md:mt-10 h-16 w-full bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg opacity-60"></div>
                </div>
            </motion.div>
            
            {/* Card 3: Front */}
            <motion.div
                variants={cardVariants}
                className="absolute w-[clamp(300px,40vw,480px)] h-[clamp(200px,22vw,280px)] bottom-[5%] left-1/2 -translate-x-1/2 p-6 bg-gray-900/40 border border-gray-500/30 rounded-2xl backdrop-blur-md z-20"
            >
                 <div className="text-white">
                    <div className="font-bold text-md md:text-lg">Roadmap</div>
                    <div className="flex space-x-2 mt-2">
                        <span className="bg-red-500/50 text-red-200 text-sm md:text-base px-3 py-1 rounded-full">Planning</span>
                    </div>
                    <div className="mt-6 flex items-end h-24">
                        <div className="w-1/4 h-1/2 bg-green-500/50 rounded-t-md" />
                        <div className="w-1/4 h-full bg-green-500/50 rounded-t-md" />
                        <div className="w-1/4 h-1/3 bg-gray-500/50 rounded-t-md" />
                        <div className="w-1/4 h-1/2 bg-gray-500/50 rounded-t-md" />
                    </div>
                </div>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-20 pointer-events-none"></div>
        </motion.div>
    );
};


// --- FOOTER ---
const Footer = ({ setPage }: { setPage: (page: Page) => void }) => (
    <footer className="relative z-10 border-t border-gray-800 mt-24">
        <div className="container mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
            <div>
                <h3 className="font-bold text-white text-lg mb-4">Dimension</h3>
                <p className="text-gray-400">The new standard in issue tracking.</p>
            </div>
            <div>
                <h4 className="font-semibold text-white mb-4">Product</h4>
                <ul className="space-y-2">
                    <li><a onClick={() => setPage('Product')} className="text-gray-400 hover:text-white cursor-pointer">Features</a></li>
                    <li><a onClick={() => setPage('Product')} className="text-gray-400 hover:text-white cursor-pointer">Pricing</a></li>
                    <li><a onClick={() => setPage('Blog')} className="text-gray-400 hover:text-white cursor-pointer">Blog</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-white mb-4">Company</h4>
                <ul className="space-y-2">
                    <li><a onClick={() => setPage('Company')} className="text-gray-400 hover:text-white cursor-pointer">About Us</a></li>
                    <li><a onClick={() => setPage('Company')} className="text-gray-400 hover:text-white cursor-pointer">Careers</a></li>
                    <li><a onClick={() => setPage('Contact')} className="text-gray-400 hover:text-white cursor-pointer">Contact</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-semibold text-white mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                    <a href="#" className="text-gray-400 hover:text-white"><TwitterIcon className="w-6 h-6"/></a>
                    <a href="#" className="text-gray-400 hover:text-white"><GithubIcon className="w-6 h-6"/></a>
                </div>
            </div>
        </div>
        <div className="border-t border-gray-800 py-6 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Dimension Inc. All rights reserved.</p>
        </div>
    </footer>
);

// --- MAIN APP COMPONENT ---
const App: NextPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [page, setPage] = useState<Page>('Home');
  const [stars, setStars] = useState<Star[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  useEffect(() => {
    if (isMounted) {
      const generateStars = () => {
        const newStars = Array.from({ length: 50 }, (_, i) => ({
          id: i,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 2 + 1}px`,
          height: `${Math.random() * 2 + 1}px`,
          animationDuration: `${Math.random() * 5 + 5}s`,
          animationDelay: `${Math.random() * 5}s`,
        }));
        setStars(newStars);
      };
      generateStars();
    }
  }, [isMounted]);

  const renderPage = () => {
    switch (page) {
      case 'Product': return <ProductPage key="product" />;
      case 'Company': return <CompanyPage key="company" />;
      case 'Developers': return <DevelopersPage key="developers" />;
      case 'Blog': return <BlogPage key="blog" />;
      case 'Contact': return <ContactPage key="contact" />;
      default: return <HomePage key="home" />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#0B0A0E] text-gray-300 font-sans overflow-x-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0c2e] via-[#0B0A0E] to-[#0B0A0E]"></div>
        <div className="absolute inset-0 opacity-50">
           {stars.map((star) => (<div key={star.id} className="absolute rounded-full bg-white" style={{left: star.left, top: star.top, width: star.width, height: star.height, animation: `twinkle ${star.animationDuration} linear infinite`, animationDelay: star.animationDelay}}></div>))}
        </div>
      </div>

      <Header onMenuOpen={() => setIsMenuOpen(true)} setPage={setPage} currentPage={page} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} setPage={setPage} />

      <main className="relative z-10 container mx-auto px-4 pt-32 md:pt-40 pb-24 flex justify-center items-start" style={{ minHeight: 'calc(100vh - 88px)' }}>
        <AnimatePresence mode="wait">
            {renderPage()}
        </AnimatePresence>
      </main>

      <Footer setPage={setPage} />

      <style>{`@keyframes twinkle { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }`}</style>
    </div>
  );
};

export default App;
