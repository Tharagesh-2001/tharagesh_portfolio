// import { useEffect, useState } from "react";
// import tharageshimg from "./assets/tharagesh.jpg";

// export default function PortfolioWebsite() {
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [assistantOpen, setAssistantOpen] = useState(false);
//   const [assistantInput, setAssistantInput] = useState("");
//   const [darkMode, setDarkMode] = useState(true);

//   const themes = {
//     cyber: {
//       bg: "bg-black",
//       primary: "from-cyan-400 to-blue-500",
//       accent: "text-cyan-200",
//       button: "bg-cyan-300 text-black",
//     },
//     luxury: {
//       bg: "bg-[#0f0b14]",
//       primary: "from-amber-300 to-orange-400",
//       accent: "text-amber-200",
//       button: "bg-amber-200 text-black",
//     },
//     royal: {
//       bg: "bg-[#0b0615]",
//       primary: "from-violet-400 to-fuchsia-500",
//       accent: "text-violet-200",
//       button: "bg-violet-300 text-black",
//     },
//     emerald: {
//       bg: "bg-[#07110d]",
//       primary: "from-emerald-400 to-green-500",
//       accent: "text-emerald-200",
//       button: "bg-emerald-300 text-black",
//     },
//   };

//   const [activeTheme, setActiveTheme] = useState<keyof typeof themes>("cyber");

//   const currentTheme = themes[activeTheme];

//   const assistantReplies: Record<string, string> = {
//     aws: "Experienced in AWS cloud systems, EC2 automation, SES integrations, Lambda, API Gateway and scalable infrastructure engineering.",
//     ai: "Worked on Machine Learning systems including FIFA20 analytics, insurance prediction and AI-powered backend applications.",
//     backend:
//       "Strong backend engineering expertise using Python, Django, Flask, PostgreSQL, Docker and scalable REST APIs.",
//     devops:
//       "Hands-on experience with Docker, CI/CD, deployment pipelines and cloud automation workflows.",
//     contact:
//       "Reach out via email at tharagesh.cs@gmail.com or connect through LinkedIn and GitHub.",
//   };

//   const [assistantMessages, setAssistantMessages] = useState([
//     {
//       role: "assistant",
//       content:
//         "Hi, I'm the AI Engineering Assistant. Ask about AWS, backend engineering, AI systems, or DevOps.",
//     },
//   ]);

//   useEffect(() => {
//     const move = (e: MouseEvent) => {
//       setMousePosition({
//         x: e.clientX / 35,
//         y: e.clientY / 35,
//       });
//     };

//     window.addEventListener("mousemove", move);

//     return () => window.removeEventListener("mousemove", move);
//   }, []);

//   const handleAssistantSend = () => {
//     if (!assistantInput.trim()) return;

//     const userMessage = {
//       role: "user",
//       content: assistantInput,
//     };

//     const input = assistantInput.toLowerCase();

//     let response =
//       "Tharagesh is a Backend & AI Systems Engineer specializing in scalable backend systems, cloud-native infrastructure, DevOps automation and Machine Learning engineering.";

//     Object.keys(assistantReplies).forEach((key) => {
//       if (input.includes(key)) {
//         response = assistantReplies[key];
//       }
//     });

//     setAssistantMessages((prev) => [
//       ...prev,
//       userMessage,
//       {
//         role: "assistant",
//         content: response,
//       },
//     ]);

//     setAssistantInput("");
//   };

//   const achievements = [
//     {
//       title: "Cloud Infrastructure",
//       metric: "40+ Deployments",
//       icon: "☁",
//       description:
//         "Designed scalable backend architectures, distributed APIs and cloud-native infrastructure systems.",
//     },
//     {
//       title: "AI Engineering",
//       metric: "15+ ML Models",
//       icon: "◈",
//       description:
//         "Built predictive ML systems, analytics pipelines and intelligent automation workflows.",
//     },
//     {
//       title: "DevOps Systems",
//       metric: "CI/CD Automation",
//       icon: "⬡",
//       description:
//         "Worked with Docker, CI/CD workflows, monitoring systems and scalable deployment pipelines.",
//     },
//   ];

//   const techStack = [
//     {
//       name: "Python",
//       level: 95,
//       category: "Backend",
//       description: "High-performance backend systems and AI workflows",
//     },
//     {
//       name: "AWS",
//       level: 90,
//       category: "Cloud",
//       description: "Cloud-native infrastructure and deployment automation",
//     },
//     {
//       name: "Django",
//       level: 92,
//       category: "Framework",
//       description: "Scalable enterprise-grade REST API architectures",
//     },
//     {
//       name: "Docker",
//       level: 88,
//       category: "DevOps",
//       description: "Containerized deployment and orchestration workflows",
//     },
//     {
//       name: "Machine Learning",
//       level: 85,
//       category: "AI",
//       description: "Predictive analytics and intelligent ML systems",
//     },
//     {
//       name: "PostgreSQL",
//       level: 90,
//       category: "Database",
//       description: "Optimized relational database engineering systems",
//     },
//   ];

//   const stats = [
//     "Backend Systems",
//     "Cloud Architecture",
//     "AI Infrastructure",
//     "Scalable APIs",
//     "Machine Learning",
//     "DevOps Automation",
//     "Enterprise Engineering",
//     "AWS Cloud",
//   ];

//   const projects = [
//   {
//     title: "ML-Powered Voice Assistant Platform",
//     category: "Backend Architecture • Django • NLP",
//     description: "Architected a Django REST backend with NLP integrations enabling hands-free real-time voice communication. Achieved 90% adoption rate across 3 platforms with 5K+ daily users.",
//     metrics: [{ value: "90%", label: "Adoption Rate" }, { value: "5K+", label: "Daily Users" }, { value: "30%", label: "Faster Response" }],
//     link: "https://github.com/Tharagesh-2001",
//   },
//   {
//     title: "AWS Cloud Automation Infrastructure",
//     category: "AWS • DevOps • Terraform • Python",
//     description: "End-to-end cloud automation covering EC2 lifecycle, ECR image pipelines, CloudWatch dashboards and cost-optimization workflows. Cut vulnerabilities by 45% and ops costs by 30%.",
//     metrics: [{ value: "30%", label: "Cost Saved" }, { value: "45%", label: "Vulnerabilities Cut" }, { value: "35%", label: "Debug Time Saved" }],
//     link: "https://github.com/Tharagesh-2001",
//   },
//   {
//     title: "FIFA 20 Player Analytics & Clustering",
//     category: "Machine Learning • PCA • K-Means • Scikit-learn",
//     description: "EDA on 18,000+ player records with domain feature engineering (BMI, Skill Score). Applied PCA + K-Means (k=4) clustering selected via Silhouette Score for intelligent player segmentation.",
//     metrics: [{ value: "18K+", label: "Player Records" }, { value: "4", label: "Clusters Found" }, { value: "PCA", label: "Dimensionality Reduction" }],
//     link: "https://github.com/Tharagesh-2001",
//   },
// ];

//   const textPrimary = darkMode ? "text-white" : "text-slate-900";
//   const textSecondary = darkMode ? "text-zinc-300" : "text-slate-600";
//   const borderClass = darkMode ? "border-white/10" : "border-black/10";
//   const glassBg = darkMode ? "bg-white/[0.04]" : "bg-white/70";
//   const overlayBg = darkMode ? "bg-black/80" : "bg-white/75";

//   return (
//     <main
//       className={`relative min-h-screen overflow-hidden transition-all duration-500 ${currentTheme.bg} ${textPrimary}`}
//     >
//       <style>{`
//         html {
//           scroll-behavior: smooth;
//         }

//         @keyframes float {
//           0%,100% { transform: translateY(0px); }
//           50% { transform: translateY(-20px); }
//         }

//         @keyframes glow {
//           0%,100% { opacity: 0.4; }
//           50% { opacity: 0.9; }
//         }

//         @keyframes shimmer {
//           0% { transform: translateX(-120%); }
//           100% { transform: translateX(120%); }
//         }

//         @keyframes rotateGrid {
//           from {
//             transform: rotate(0deg);
//           }
//           to {
//             transform: rotate(360deg);
//           }
//         }

//         @keyframes pulseGlow {
//           0%,100% {
//             opacity: 0.3;
//             transform: scale(1);
//           }
//           50% {
//             opacity: 0.8;
//             transform: scale(1.08);
//           }
//         }

//         @keyframes slideBeam {
//           0% {
//             transform: translateX(-150%);
//           }
//           100% {
//             transform: translateX(150%);
//           }
//         }

//         @keyframes marquee {
//           0% {
//             transform: translateX(0%);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }

//         @keyframes floatingCard {
//           0%,100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-12px);
//           }
//         }

//         @keyframes aurora {
//           0% {
//             transform: translateX(-10%) translateY(0%) rotate(0deg);
//           }
//           50% {
//             transform: translateX(10%) translateY(-5%) rotate(180deg);
//           }
//           100% {
//             transform: translateX(-10%) translateY(0%) rotate(360deg);
//           }
//         }

//         @keyframes cinematicReveal {
//           from {
//             opacity: 0;
//             transform: translateY(80px) scale(0.96);
//             filter: blur(18px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0px) scale(1);
//             filter: blur(0px);
//           }
//         }

//         @keyframes floatingParticles {
//           0% {
//             transform: translateY(0px) translateX(0px);
//           }
//           50% {
//             transform: translateY(-30px) translateX(10px);
//           }
//           100% {
//             transform: translateY(0px) translateX(0px);
//           }
//         }

//         @keyframes videoGlow {
//           0%,100% {
//             opacity: 0.3;
//           }
//           50% {
//             opacity: 0.7;
//           }
//         }
//           from {
//             opacity: 0;
//             transform: translateY(80px) scale(0.96);
//             filter: blur(18px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0px) scale(1);
//             filter: blur(0px);
//           }
//         }

//         @keyframes gridMove {
//           from {
//             background-position: 0px 0px;
//           }
//           to {
//             background-position: 120px 120px;
//           }
//         }

//         .glass {
//           backdrop-filter: blur(22px);
//         }

//         .smooth {
//           transition: all 0.5s cubic-bezier(0.16,1,0.3,1);
//         }

//         .card-hover:hover {
//           transform: translateY(-8px);
//           box-shadow: 0 20px 60px rgba(0,0,0,0.35);
//         }

//          .shimmer::before {
//           content: "";
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
//           transform: translateX(-120%);
//           animation: shimmer 5s linear infinite;
//         }

//         .tech-card:hover .tech-overlay {
//           opacity: 1;
//         }

//         .beam-animation {
//           animation: slideBeam 6s linear infinite;
//         }

//         .pulse-glow {
//           animation: pulseGlow 5s ease-in-out infinite;
//         }

//          .rotate-grid {
//           animation: rotateGrid 20s linear infinite;
//         }

//         .floating-card {
//           animation: floatingCard 8s ease-in-out infinite;
//         }

//          .marquee-track {
//           width: max-content;
//           animation: marquee 28s linear infinite;
//         }

//         .cinematic-reveal {
//           animation: cinematicReveal 1.2s cubic-bezier(0.16,1,0.3,1);
//         }

//         .luxury-grid {
//           background-image:
//             linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
//           background-size: 120px 120px;
//           animation: gridMove 20s linear infinite;
//         }

//         .aurora-bg {
//           animation: aurora 24s linear infinite;
//         }

//         .hero-title span {
//           display: block;
//           overflow: hidden;
//         }

//         .hero-title span div {
//           animation: cinematicReveal 1s cubic-bezier(0.16,1,0.3,1);
//         }

//         .floating-particle {
//           animation: floatingParticles 10s ease-in-out infinite;
//         }

//         .video-glow {
//           animation: videoGlow 8s ease-in-out infinite;
//         }

//         .premium-overlay {
//           background: linear-gradient(
//             to bottom,
//             rgba(0,0,0,0.15),
//             rgba(0,0,0,0.75)
//           );
//         }

//         .hero-title span div {
//           animation: cinematicReveal 1s cubic-bezier(0.16,1,0.3,1);
//         }
//       `}</style>

//       <div className="absolute inset-0 overflow-hidden">
//         <img
//           src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
//           alt="AI Background"
//           className="absolute inset-0 h-full w-full object-cover scale-110 mix-blend-screen opacity-45"
//         />

//         <img
//           src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
//           alt="Cloud Infrastructure"
//           className="absolute right-0 top-0 h-full w-full object-cover mix-blend-overlay opacity-35"
//         />
//         <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
//         >
//           <source
//             src="https://cdn.coverr.co/videos/coverr-programming-on-a-computer-1563743651907?download=1080p"
//             type="video/mp4"
//           />
//         </video>
//       </div>

//       <div className={`absolute inset-0 ${darkMode ? 'bg-black/55' : 'bg-white/60'}`} />

//       <div className="luxury-grid absolute inset-0 opacity-[0.08]" />

//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(0,255,255,0.08),transparent_25%)]" />

//       <div className={`aurora-bg absolute left-[-10%] top-[-10%] h-[700px] w-[700px] rounded-full bg-gradient-to-r ${currentTheme.primary} blur-[140px] opacity-[0.12]`} />

//       <div className="floating-particle absolute left-[8%] top-[20%] h-24 w-24 rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-xl" />

//       <div className="floating-particle absolute right-[10%] top-[30%] h-40 w-40 rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 blur-2xl" style={{ animationDelay: '2s' }} />

//       <div className="floating-particle absolute bottom-[10%] left-[20%] h-32 w-32 rounded-full border border-emerald-400/20 bg-emerald-400/10 blur-2xl" style={{ animationDelay: '4s' }} />

//       <div
//         className={`absolute left-[10%] top-[10%] h-[400px] w-[400px] rounded-full blur-3xl bg-gradient-to-r ${currentTheme.primary} opacity-20 animate-[float_10s_ease-in-out_infinite]`}
//         style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
//       />

//       <div
//         className="absolute right-[10%] bottom-[10%] h-[400px] w-[400px] rounded-full bg-fuchsia-500/10 blur-3xl animate-[glow_8s_ease-in-out_infinite]"
//         style={{ transform: `translate(-${mousePosition.x}px, -${mousePosition.y}px)` }}
//       />

//       <div className="fixed left-1/2 top-6 z-50 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-2xl md:flex">
//         <button
//           onClick={() => setDarkMode(!darkMode)}
//           className={`smooth flex h-10 w-10 items-center justify-center rounded-full ${glassBg}`}
//         >
//           {darkMode ? "☀️" : "🌙"}
//         </button>

//         {Object.keys(themes).map((theme) => (
//           <button
//             key={theme}
//             onClick={() => setActiveTheme(theme as keyof typeof themes)}
//             className={`smooth rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] ${
//               activeTheme === theme
//                 ? "bg-white text-black"
//                 : `${glassBg} ${textSecondary}`
//             }`}
//           >
//             {theme}
//           </button>
//         ))}
//       </div>

//       <header className="fixed left-0 right-0 top-0 z-40 px-6 pt-6">
//         <div
//           className={`glass mx-auto flex max-w-7xl items-center justify-between rounded-full border px-7 py-4 ${glassBg} ${borderClass}`}
//         >
//           <div className="flex items-center gap-4">
//             <div
//               className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r ${currentTheme.primary} font-semibold text-black`}
//             >
//               TC
//             </div>

//             <h1 className="text-sm font-semibold tracking-[0.35em]">
//               THARAGESH C
//             </h1>
//           </div>

//           <nav className={`hidden items-center gap-8 text-sm md:flex ${textSecondary}`}>
//             <a href="#about" className="smooth hover:text-white">
//               About
//             </a>
//             <a href="#experience" className="smooth hover:text-white">
//               Experience
//             </a>
//             <a href="#projects" className="smooth hover:text-white">
//               Projects
//             </a>
//             <a href="#contact" className="smooth hover:text-white">
//               Contact
//             </a>
//           </nav>
//         </div>
//       </header>

//       <section className="relative z-10 flex min-h-screen items-center px-6 pt-32 cinematic-reveal">
//         <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
//           <div>
//             <div
//               className={`glass mb-6 inline-flex items-center gap-3 rounded-full border px-5 py-3 ${glassBg} ${borderClass}`}
//             >
//               <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
//               <span className={`text-xs uppercase tracking-[0.28em] ${currentTheme.accent}`}>
//                 Backend Engineer • AI Systems • Cloud Architecture
//               </span>
//             </div>

//             <h2 className="hero-title text-[2.8rem] sm:text-[4rem] md:text-[5rem] lg:text-[6.5rem] font-semibold leading-[0.88] md:leading-[0.82] tracking-[-0.07em] md:tracking-[-0.09em]">
//               <span><div>Elite backend</div></span>
//               <span><div style={{ animationDelay: '0.15s' }}>engineering &</div></span>
//               <span><div style={{ animationDelay: '0.3s' }}>AI systems</div></span>
//               <span><div style={{ animationDelay: '0.45s' }}>for modern</div></span>
//               <span><div style={{ animationDelay: '0.6s' }}>companies.</div></span>
//             </h2>

//             <p className={`mt-6 sm:mt-8 max-w-xl text-base sm:text-lg leading-relaxed ${textSecondary}`}>
//               Backend Engineer and Data Science Professional specializing in scalable REST APIs, AI-powered systems, cloud-native infrastructure and DevOps automation.
//             </p>

//             <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4">
//               <a href="#projects" className={`smooth rounded-full px-8 py-4 ${currentTheme.button}`}>
//                 View Projects
//               </a>

//               <a
//                 href="mailto:tharagesh.cs@gmail.com"
//                 className={`smooth rounded-full border px-8 py-4 ${glassBg} ${borderClass}`}
//               >
//                 Contact Me
//               </a>
//             </div>
//           </div>

//           <div className="relative flex justify-center cinematic-reveal">
//             <div className={`absolute h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px] rounded-full border ${borderClass}`} />

//             <div
//               className={`video-glow glass card-hover smooth shimmer relative overflow-hidden rounded-[40px] border p-4 ${glassBg} ${borderClass}`}
//               style={{
//                 transform: `perspective(1600px) rotateY(${mousePosition.x / 14}deg) rotateX(${-mousePosition.y / 14}deg)`
//               }}
//             >
//               <div className="premium-overlay absolute inset-0 z-10 opacity-70" />

//               <video
//                 autoPlay
//                 muted
//                 loop
//                 playsInline
//                 className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-screen"
//               >
//                 <source
//                   src="https://cdn.coverr.co/videos/coverr-man-working-on-holographic-interface-1564592186318?download=1080p"
//                   type="video/mp4"
//                 />
//               </video>

//               <div className="absolute bottom-6 left-6 z-20">
//                 <div className={`inline-flex items-center gap-3 rounded-full border px-5 py-3 ${glassBg} ${borderClass}`}>
//                   <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
//                   <span className="text-xs uppercase tracking-[0.28em]">
//                     Available For Opportunities
//                   </span>
//                 </div>
//               </div>

//               <img
//                 src={tharageshimg}
//                 alt="Tharagesh"
//                 className="h-[340px] w-[260px] sm:h-[440px] sm:w-[340px] lg:h-[520px] lg:w-[400px] rounded-[30px] object-cover"
//                 />
//             </div>
//           </div>
//         </div>
//       </section>

//       <section id="about" className="relative z-10 px-4 sm:px-6 py-20 sm:py-28">
//         <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
//           <div>
//             <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>
//               About
//             </p>

//             <h3 className="text-5xl font-semibold leading-tight tracking-[-0.05em] md:text-6xl">
//               Backend engineering,
//               <br />
//               AI systems & cloud innovation.
//             </h3>
//           </div>

//           <div>
//             <p className={`text-lg leading-[1.9] ${textSecondary}`}>
//               I'm Tharagesh C, a Backend Engineer and Data Science Professional with experience building scalable backend systems, AI-powered applications, enterprise APIs and cloud-native infrastructure.
//             </p>
//           </div>
//         </div>
//       </section>

//       <section className="relative z-10 overflow-hidden px-4 sm:px-6 py-20 sm:py-2">
//         <div className="mx-auto max-w-7xl">
//           <div className="mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
//             <div>
//               <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>
//                 Engineering Excellence
//               </p>

//               <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">
//                 Building scalable
//                 <br />
//                 systems with impact.
//               </h3>
//             </div>

//             <p className={`max-w-2xl text-lg leading-relaxed ${textSecondary}`}>
//               Combining backend engineering, cloud infrastructure, AI systems and DevOps automation to build production-grade digital experiences.
//             </p>
//           </div>

//           <div className="grid gap-8 lg:grid-cols-3">
//             {achievements.map((item, index) => (
//               <div
//                 key={index}
//                 className={`tech-card glass card-hover smooth group relative overflow-hidden rounded-[42px] border p-10 ${glassBg} ${borderClass}`}
//               >
//                 <div className="tech-overlay absolute inset-0 opacity-0 smooth bg-gradient-to-br from-white/[0.06] to-transparent" />

//                 <div className={`pulse-glow mb-10 flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-r ${currentTheme.primary} text-4xl text-black shadow-[0_0_40px_rgba(255,255,255,0.08)]`}>
//                   {item.icon}
//                 </div>

//                 <div className="mb-5 flex items-center justify-between">
//                   <h4 className="text-3xl font-semibold tracking-[-0.05em]">
//                     {item.title}
//                   </h4>

//                   <div className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.24em] ${glassBg} ${borderClass}`}>
//                     {item.metric}
//                   </div>
//                 </div>

//                 <p className={`leading-relaxed ${textSecondary}`}>
//                   {item.description}
//                 </p>

//                 <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-40">
//                   <div className={`beam-animation h-full w-[40%] bg-gradient-to-r ${currentTheme.primary}`} />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="relative z-10 px-4 sm:px-6 py-20 sm:py-28 overflow-hidden">
//         <div className={`glass mx-auto max-w-7xl overflow-hidden rounded-[50px] border p-12 md:p-16 ${glassBg} ${borderClass}`}>
//           <div className="mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
//             <div>
//               <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>
//                 Technical Expertise
//               </p>

//               <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">
//                 Core Technologies
//                 <br />
//                 & Engineering Stack.
//               </h3>
//             </div>

//             <p className={`max-w-2xl text-lg leading-relaxed ${textSecondary}`}>
//               Modern backend engineering stack focused on scalable infrastructure, cloud-native systems, AI workflows and high-performance architectures.
//             </p>
//           </div>

//           <div className="grid gap-8 lg:grid-cols-2">
//             {techStack.map((tech, index) => (
//               <div
//                 key={index}
//                 className={`tech-card glass smooth card-hover relative overflow-hidden rounded-[38px] border p-8 ${glassBg} ${borderClass}`}
//               >
//                 <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-white/[0.03] blur-3xl" />

//                 <div className="mb-8 flex items-start justify-between gap-6">
//                   <div>
//                     <div className={`mb-4 inline-flex rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>
//                       {tech.category}
//                     </div>

//                     <h4 className="text-3xl font-semibold tracking-[-0.05em]">
//                       {tech.name}
//                     </h4>
//                   </div>

//                   <div className="relative flex h-24 w-24 items-center justify-center">
//                     <div className={`rotate-grid absolute h-full w-full rounded-full border ${borderClass}`} />

//                     <div className={`glass flex h-16 w-16 items-center justify-center rounded-full border text-lg font-semibold ${glassBg} ${borderClass}`}>
//                       {tech.level}%
//                     </div>
//                   </div>
//                 </div>

//                 <p className={`max-w-xl leading-relaxed ${textSecondary}`}>
//                   {tech.description}
//                 </p>

//                 <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
//                   <div
//                     className={`relative h-full rounded-full bg-gradient-to-r ${currentTheme.primary}`}
//                     style={{ width: `${tech.level}%` }}
//                   >
//                     <div className="beam-animation absolute inset-0 bg-white/30" />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="relative z-10 overflow-hidden py-10">
//         <div className="marquee-track flex gap-6 whitespace-nowrap opacity-70">
//           {[...stats, ...stats].map((item, index) => (
//             <div
//               key={index}
//               className={`glass flex items-center gap-4 rounded-full border px-8 py-4 text-sm uppercase tracking-[0.3em] ${glassBg} ${borderClass}`}
//             >
//               <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
//               <span>{item}</span>
//             </div>
//           ))}
//         </div>
//       </section>

//       <section className="relative z-10 px-6 py-20 overflow-hidden">
//         <div className="mx-auto max-w-7xl">
//           <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
//             <div>
//               <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>
//                 Client Impression
//               </p>

//               <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">
//                 Built for
//                 <br />
//                 modern companies.
//               </h3>
//             </div>

//             <p className={`max-w-2xl text-lg leading-relaxed ${textSecondary}`}>
//               This portfolio is designed to communicate strong engineering capability, production-grade thinking and enterprise-level execution.
//             </p>
//           </div>

//           <div className="grid gap-8 lg:grid-cols-3">
//             <div className={`floating-card glass rounded-[42px] border p-10 ${glassBg} ${borderClass}`}>
//               <div className={`mb-8 inline-flex rounded-full bg-gradient-to-r px-5 py-2 text-xs uppercase tracking-[0.3em] text-black ${currentTheme.primary}`}>
//                 Architecture
//               </div>

//               <h4 className="text-4xl font-semibold tracking-[-0.05em] leading-tight">
//                 Enterprise-ready backend systems.
//               </h4>

//               <p className={`mt-6 leading-relaxed ${textSecondary}`}>
//                 Focused on scalable API systems, cloud-native infrastructure and intelligent engineering workflows.
//               </p>
//             </div>

//             <div className={`floating-card glass rounded-[42px] border p-10 ${glassBg} ${borderClass}`} style={{ animationDelay: '1s' }}>
//               <div className={`mb-8 inline-flex rounded-full bg-gradient-to-r px-5 py-2 text-xs uppercase tracking-[0.3em] text-black ${currentTheme.primary}`}>
//                 Performance
//               </div>

//               <h4 className="text-4xl font-semibold tracking-[-0.05em] leading-tight">
//                 Built with modern engineering standards.
//               </h4>

//               <p className={`mt-6 leading-relaxed ${textSecondary}`}>
//                 Strong understanding of deployment systems, DevOps automation, backend optimization and scalable architectures.
//               </p>
//             </div>

//             <div className={`floating-card glass rounded-[42px] border p-10 ${glassBg} ${borderClass}`} style={{ animationDelay: '2s' }}>
//               <div className={`mb-8 inline-flex rounded-full bg-gradient-to-r px-5 py-2 text-xs uppercase tracking-[0.3em] text-black ${currentTheme.primary}`}>
//                 Innovation
//               </div>

//               <h4 className="text-4xl font-semibold tracking-[-0.05em] leading-tight">
//                 AI + cloud integrated engineering.
//               </h4>

//               <p className={`mt-6 leading-relaxed ${textSecondary}`}>
//                 Combining backend engineering, AI systems and cloud automation to create future-ready digital platforms.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section id="experience" className="relative z-10 px-4 sm:px-6 py-20 sm:py-10 cinematic-reveal">
//         <div className="mx-auto max-w-7xl">

//           <div className="mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
//             <div>
//               <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>
//                 Work History
//               </p>
//               <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">
//                 Career
//                 <br />
//                 timeline.
//               </h3>
//             </div>
//             <p className={`max-w-2xl text-lg leading-relaxed ${textSecondary}`}>
//               Two years of building production-grade backend systems, cloud infrastructure and ML pipelines for real companies.
//             </p>
//           </div>

//           <div className="relative">
//             {/* Vertical connecting line */}
//             <div className="absolute left-[3.5rem] top-0 bottom-0 w-px hidden lg:block bg-gradient-to-b from-transparent via-white/20 to-transparent" />

//             <div className="space-y-10">

//               {/* ── Datayaan Solutions ── */}
//               <div className="relative flex gap-8">

//                 {/* Timeline node */}
//                 <div className="hidden lg:flex flex-col items-center gap-3 pt-10">
//                   <div className={`pulse-glow relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r ${currentTheme.primary} text-sm font-bold text-black shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>
//                     DS
//                   </div>
//                   <div className="flex flex-col items-center gap-1.5">
//                     <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${currentTheme.primary} opacity-60`} />
//                     <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${currentTheme.primary} opacity-40`} />
//                     <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${currentTheme.primary} opacity-20`} />
//                   </div>
//                 </div>

//                 {/* Card */}
//                 <div className={`tech-card glass card-hover smooth shimmer group relative flex-1 overflow-hidden rounded-[42px] border ${glassBg} ${borderClass}`}>

//                   {/* Giant watermark */}
//                   <div className="pointer-events-none absolute right-[-2rem] top-1/2 -translate-y-1/2 select-none text-[8rem] font-semibold leading-none tracking-[-0.08em] text-white opacity-[0.028] lg:text-[13rem]">
//                     DATAYAAN
//                   </div>

//                   {/* Header strip */}
//                   <div className={`flex flex-wrap items-center justify-between gap-4 border-b px-8 py-5 ${borderClass}`}>
//                     <div className="flex items-center gap-4">
//                       <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r ${currentTheme.primary} text-xs font-bold text-black lg:hidden`}>DS</div>
//                       <div>
//                         <h4 className="text-xl font-semibold tracking-[-0.04em]">Datayaan Solutions Pvt Ltd.</h4>
//                         <p className={`text-xs uppercase tracking-[0.25em] mt-1 ${textSecondary}`}>Chennai, India</p>
//                       </div>
//                     </div>
//                     <div className={`flex items-center gap-3 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>
//                       Backend Engineer &nbsp;·&nbsp; Jul 2023 – Nov 2025
//                     </div>
//                   </div>

//                   {/* Impact metrics strip */}
//                   <div className={`grid grid-cols-2 gap-px border-b sm:grid-cols-4 ${borderClass}`} style={{ background: 'rgba(255,255,255,0.04)' }}>
//                     {[
//                       { value: "50+", label: "REST APIs Built" },
//                       { value: "40%", label: "Security Boost" },
//                       { value: "30%", label: "Cost Reduced" },
//                       { value: "35%", label: "Debug Time Cut" },
//                     ].map((stat) => (
//                       <div key={stat.label} className={`flex flex-col items-center gap-1 px-6 py-5 ${glassBg}`}>
//                         <span className="text-3xl font-semibold tracking-[-0.06em]">{stat.value}</span>
//                         <span className={`text-center text-[10px] uppercase tracking-[0.22em] ${textSecondary}`}>{stat.label}</span>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Bullet points */}
//                   <div className="grid gap-8 p-8 lg:grid-cols-2">
//                     <div className="space-y-4">
//                       {[
//                         "Developed 50+ production REST APIs with OAuth 2.0 and RBAC, increasing backend security by 40% and data accessibility by 50%.",
//                         "Pioneered ML-powered voice assistant backend enabling real-time voice communication with 90% adoption and 15% latency drop.",
//                         "Automated AWS EC2 spot instance lifecycle using Python, improving uptime by 30%.",
//                       ].map((point, i) => (
//                         <div key={i} className="flex items-start gap-3">
//                           <div className={`mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
//                           <p className={`text-sm leading-relaxed ${textSecondary}`}>{point}</p>
//                         </div>
//                       ))}
//                     </div>
//                     <div className="space-y-4">
//                       {[
//                         "Built automated AWS cost-optimization workflows, reducing operational expenses by 30% and vulnerabilities by 45%.",
//                         "Engineered Python + CloudWatch/CloudTrail monitoring tools, cutting debugging time by 35%.",
//                         "Transitioned InfluxDB to Python-based solutions, improving database performance by 20%.",
//                       ].map((point, i) => (
//                         <div key={i} className="flex items-start gap-3">
//                           <div className={`mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
//                           <p className={`text-sm leading-relaxed ${textSecondary}`}>{point}</p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Mini marquee tech tags */}
//                   <div className={`overflow-hidden border-t ${borderClass}`}>
//                     <div className="marquee-track flex gap-4 py-4">
//                       {[...["Python","Django","Flask","AWS EC2","Lambda","Docker","PostgreSQL","OAuth 2.0","CloudWatch","Terraform","CI/CD","Route53"], ...["Python","Django","Flask","AWS EC2","Lambda","Docker","PostgreSQL","OAuth 2.0","CloudWatch","Terraform","CI/CD","Route53"]].map((tag, i) => (
//                         <div key={i} className={`flex-shrink-0 rounded-full border px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] ${glassBg} ${borderClass}`}>{tag}</div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Beam */}
//                   <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-50">
//                     <div className={`beam-animation h-full w-[35%] bg-gradient-to-r ${currentTheme.primary}`} />
//                   </div>
//                 </div>
//               </div>

//               {/* ── DataMites ── */}
//               <div className="relative flex gap-8">

//                 {/* Timeline node */}
//                 <div className="hidden lg:flex flex-col items-center pt-10">
//                   <div className={`pulse-glow relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r ${currentTheme.primary} text-sm font-bold text-black shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>
//                     DM
//                   </div>
//                 </div>

//                 {/* Card */}
//                 <div className={`tech-card glass card-hover smooth shimmer group relative flex-1 overflow-hidden rounded-[42px] border ${glassBg} ${borderClass}`}>

//                   {/* Giant watermark */}
//                   <div className="pointer-events-none absolute right-[-2rem] top-1/2 -translate-y-1/2 select-none text-[8rem] font-semibold leading-none tracking-[-0.08em] text-white opacity-[0.028] lg:text-[13rem]">
//                     DATAMITES
//                   </div>

//                   {/* Header strip */}
//                   <div className={`flex flex-wrap items-center justify-between gap-4 border-b px-8 py-5 ${borderClass}`}>
//                     <div className="flex items-center gap-4">
//                       <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r ${currentTheme.primary} text-xs font-bold text-black lg:hidden`}>DM</div>
//                       <div>
//                         <h4 className="text-xl font-semibold tracking-[-0.04em]">DataMites®</h4>
//                         <p className={`text-xs uppercase tracking-[0.25em] mt-1 ${textSecondary}`}>Chennai, India</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
//                       <div className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>
//                         Data Science Intern &nbsp;·&nbsp; Nov 2025 – Present
//                       </div>
//                     </div>
//                   </div>

//                   {/* Impact metrics strip */}
//                   <div className={`grid grid-cols-2 gap-px border-b sm:grid-cols-4 ${borderClass}`} style={{ background: 'rgba(255,255,255,0.04)' }}>
//                     {[
//                       { value: "300+", label: "Learning Hours" },
//                       { value: "10", label: "Modules Covered" },
//                       { value: "4", label: "ML Projects Built" },
//                       { value: "7+", label: "Models Benchmarked" },
//                     ].map((stat) => (
//                       <div key={stat.label} className={`flex flex-col items-center gap-1 px-6 py-5 ${glassBg}`}>
//                         <span className="text-3xl font-semibold tracking-[-0.06em]">{stat.value}</span>
//                         <span className={`text-center text-[10px] uppercase tracking-[0.22em] ${textSecondary}`}>{stat.label}</span>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Bullet points */}
//                   <div className="grid gap-8 p-8 lg:grid-cols-2">
//                     <div className="space-y-4">
//                       {[
//                         "Completed CDS program covering Python, Statistics, ML, SQL/MongoDB, Big Data and BI — 300+ hours across 10 modules.",
//                         "Applied supervised learning (Ridge, Random Forest, XGBoost, SVM) and unsupervised techniques (K-Means, PCA).",
//                       ].map((point, i) => (
//                         <div key={i} className="flex items-start gap-3">
//                           <div className={`mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
//                           <p className={`text-sm leading-relaxed ${textSecondary}`}>{point}</p>
//                         </div>
//                       ))}
//                     </div>
//                     <div className="space-y-4">
//                       {[
//                         "Executed 4 end-to-end ML projects: data wrangling, EDA, feature engineering, hyperparameter tuning and model evaluation.",
//                         "Performed cross-validation, RMSE/R² benchmarking and RandomizedSearchCV / GridSearchCV optimization.",
//                       ].map((point, i) => (
//                         <div key={i} className="flex items-start gap-3">
//                           <div className={`mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
//                           <p className={`text-sm leading-relaxed ${textSecondary}`}>{point}</p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Mini marquee tech tags */}
//                   <div className={`overflow-hidden border-t ${borderClass}`}>
//                     <div className="marquee-track flex gap-4 py-4">
//                       {[...["Scikit-learn","XGBoost","Pandas","NumPy","Matplotlib","Seaborn","PCA","K-Means","Ridge Regression","Random Forest","NLTK","SQL"], ...["Scikit-learn","XGBoost","Pandas","NumPy","Matplotlib","Seaborn","PCA","K-Means","Ridge Regression","Random Forest","NLTK","SQL"]].map((tag, i) => (
//                         <div key={i} className={`flex-shrink-0 rounded-full border px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] ${glassBg} ${borderClass}`}>{tag}</div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Beam */}
//                   <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-50">
//                     <div className={`beam-animation h-full w-[35%] bg-gradient-to-r ${currentTheme.primary}`} style={{ animationDelay: '3s' }} />
//                   </div>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="relative z-10 px-4 sm:px-6 py-10 cinematic-reveal">
//         <div className="mx-auto max-w-7xl">
//           <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
//             <div>
//               <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>Education & Credentials</p>
//               <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">
//                 Academic<br />foundation.
//               </h3>
//             </div>
//           </div>

//           <div className="grid gap-6 lg:grid-cols-2">
//             {/* Education */}
//             <div className={`tech-card glass card-hover smooth relative overflow-hidden rounded-[42px] border p-10 ${glassBg} ${borderClass}`}>
//               <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-40">
//                 <div className={`beam-animation h-full w-[40%] bg-gradient-to-r ${currentTheme.primary}`} />
//               </div>
//               <div className={`mb-6 inline-flex rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>
//                 Education
//               </div>
//               <h4 className="text-2xl font-semibold tracking-[-0.04em]">Sathyabama University</h4>
//               <p className={`mt-2 text-sm ${textSecondary}`}>B.E. Computer Science • GPA: 8.84</p>
//               <p className={`mt-1 text-xs uppercase tracking-[0.2em] ${textSecondary}`}>Chennai, India • 2023</p>
//             </div>

//             {/* Certifications */}
//             <div className={`tech-card glass card-hover smooth relative overflow-hidden rounded-[42px] border p-10 ${glassBg} ${borderClass}`}>
//               <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-40">
//                 <div className={`beam-animation h-full w-[40%] bg-gradient-to-r ${currentTheme.primary}`} style={{ animationDelay: '2s' }} />
//               </div>
//               <div className={`mb-6 inline-flex rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>
//                 Certifications
//               </div>
//               <div className="space-y-4">
//                 {[
//                   { title: "Python Certification", issuer: "IIT Madras" },
//                   { title: "Data Science Certification", issuer: "Sathyabama University" },
//                   { title: "Machine Learning Specialization", issuer: "Udemy" },
//                   { title: "Certified Data Scientist (CDS)", issuer: "DataMites® — In Progress" },
//                 ].map((cert) => (
//                   <div key={cert.title} className="flex items-center justify-between">
//                     <div>
//                       <p className="text-sm font-semibold">{cert.title}</p>
//                       <p className={`text-xs uppercase tracking-[0.2em] ${textSecondary}`}>{cert.issuer}</p>
//                     </div>
//                     <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="relative z-10 overflow-hidden px-6 py-20 cinematic-reveal">
//         <div className={`glass mx-auto grid max-w-7xl gap-8 rounded-[50px] border p-10 md:grid-cols-4 ${glassBg} ${borderClass}`}>
//           <div>
//             <p className={`text-sm uppercase tracking-[0.3em] ${textSecondary}`}>
//               Experience
//             </p>
//             <h4 className="mt-5 text-5xl font-semibold tracking-[-0.06em]">
//               2+
//             </h4>
//             <p className={`mt-3 ${textSecondary}`}>
//               Years Engineering Experience
//             </p>
//           </div>

//           <div>
//             <p className={`text-sm uppercase tracking-[0.3em] ${textSecondary}`}>
//               Cloud
//             </p>
//             <h4 className="mt-5 text-5xl font-semibold tracking-[-0.06em]">
//               AWS
//             </h4>
//             <p className={`mt-3 ${textSecondary}`}>
//               Cloud & Infrastructure Systems
//             </p>
//           </div>

//           <div>
//             <p className={`text-sm uppercase tracking-[0.3em] ${textSecondary}`}>
//               Focus
//             </p>
//             <h4 className="mt-5 text-5xl font-semibold tracking-[-0.06em]">
//               AI
//             </h4>
//             <p className={`mt-3 ${textSecondary}`}>
//               ML + Intelligent Backend Systems
//             </p>
//           </div>

//           <div>
//             <p className={`text-sm uppercase tracking-[0.3em] ${textSecondary}`}>
//               Stack
//             </p>
//             <h4 className="mt-5 text-5xl font-semibold tracking-[-0.06em]">
//               DevOps
//             </h4>
//             <p className={`mt-3 ${textSecondary}`}>
//               CI/CD + Automation Pipelines
//             </p>
//           </div>
//         </div>
//       </section>

//       <section id="projects" className="relative z-10 px-4 sm:px-6 py-5 sm:py-15 cinematic-reveal">
//         <div className="mx-auto max-w-7xl">
//           <div className="mb-16">
//             <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>
//               Featured Projects
//             </p>

//             <h3 className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
//               Selected Work.
//             </h3>
//           </div>

//           <div className="space-y-8">
//             {projects.map((project, index) => (
//               <div
//                 key={index}
//                 className={`tech-card glass card-hover smooth shimmer relative overflow-hidden rounded-[42px] border ${glassBg} ${borderClass}`}
//               >
//                 {/* Beam */}
//                 <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-40">
//                   <div className={`beam-animation h-full w-[40%] bg-gradient-to-r ${currentTheme.primary}`} style={{ animationDelay: `${index * 2}s` }} />
//                 </div>

//                 <div className="p-10">
//                   <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
//                     <div>
//                       <p className={`mb-3 text-sm uppercase tracking-[0.25em] ${textSecondary}`}>
//                         {project.category}
//                       </p>
//                       <h4 className="text-4xl font-semibold tracking-[-0.04em]">
//                         {project.title}
//                       </h4>
//                     </div>
//                     <a>
//                       href={project.link}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className={`flex-shrink-0 rounded-full border px-6 py-3 text-xs uppercase tracking-[0.28em] smooth hover:bg-white hover:text-black ${glassBg} ${borderClass}`}
//                       View →
//                     </a>
//                   </div>

//                   <p className={`mb-8 max-w-3xl text-base leading-relaxed ${textSecondary}`}>
//                     {project.description}
//                   </p>

//                   {/* Metrics row */}
//                   <div className="flex flex-wrap gap-4">
//                     {project.metrics.map((m) => (
//                       <div key={m.label} className={`rounded-2xl border px-6 py-3 ${glassBg} ${borderClass}`}>
//                         <div className="text-2xl font-semibold tracking-[-0.05em]">{m.value}</div>
//                         <div className={`text-[10px] uppercase tracking-[0.22em] ${textSecondary}`}>{m.label}</div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <div className="fixed bottom-8 right-8 z-50 hidden md:block">
//         {!assistantOpen ? (
//           <button
//             onClick={() => setAssistantOpen(true)}
//             className={`glass smooth rounded-[28px] border p-5 ${glassBg} ${borderClass}`}
//           >
//             <p className={`text-xs uppercase tracking-[0.3em] ${currentTheme.accent}`}>
//               AI Assistant
//             </p>

//             <h4 className="mt-3 text-lg font-semibold">
//               Engineering Support
//             </h4>
//           </button>
//         ) : (
//           <div
//             className={`glass w-[92vw] max-w-[380px] overflow-hidden rounded-[32px] border ${glassBg} ${borderClass}`}
//           >
//             <div className={`flex items-center justify-between border-b px-5 py-4 ${borderClass}`}>
//               <div>
//                 <p className={`text-xs uppercase tracking-[0.3em] ${currentTheme.accent}`}>
//                   AI Assistant
//                 </p>
//                 <h4 className="mt-1 text-lg font-semibold">
//                   Engineering Support
//                 </h4>
//               </div>

//               <button
//                 onClick={() => setAssistantOpen(false)}
//                 className={`rounded-full border px-3 py-1 text-sm ${borderClass}`}
//               >
//                 ✕
//               </button>
//             </div>

//             <div className="h-[320px] space-y-4 overflow-y-auto p-5">
//               {assistantMessages.map((message, index) => (
//                 <div
//                   key={index}
//                   className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
//                     message.role === "assistant"
//                       ? darkMode
//                         ? "border border-cyan-400/10 bg-cyan-400/10 text-zinc-100"
//                         : "border border-cyan-200 bg-cyan-50 text-slate-800"
//                       : `ml-auto ${glassBg}`
//                   }`}
//                 >
//                   {message.content}
//                 </div>
//               ))}
//             </div>

//             <div className={`border-t p-4 ${borderClass}`}>
//               <div className="flex items-center gap-3">
//                 <input
//                   value={assistantInput}
//                   onChange={(e) => setAssistantInput(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter") {
//                       handleAssistantSend();
//                     }
//                   }}
//                   placeholder="Ask about AWS, AI, Backend..."
//                   className={`flex-1 rounded-2xl border px-4 py-3 text-sm outline-none ${glassBg} ${borderClass} ${textPrimary}`}
//                 />

//                 <button
//                   onClick={handleAssistantSend}
//                   className={`rounded-2xl px-5 py-3 text-sm font-medium ${currentTheme.button}`}
//                 >
//                   Send
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       <section id="contact" className="relative z-10 px-4 sm:px-6 pb-20 sm:pb-24 pt-10">
//         <div
//           className={`glass mx-auto max-w-7xl rounded-[50px] border p-16 text-center md:p-24 ${glassBg} ${borderClass}`}
//         >
//           <p className={`mb-6 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>
//             Contact
//           </p>

//           <h3 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl">
//             Let’s build something unforgettable.
//           </h3>

//           <div className="mt-12 flex flex-col sm:flex-row flex-wrap justify-center gap-5">
//             <a
//               href="mailto:tharagesh.cs@gmail.com"
//               className={`smooth rounded-full px-8 py-4 ${currentTheme.button}`}
//             >
//               tharagesh.cs@gmail.com
//             </a>

//             <a
//               href="https://github.com/Tharagesh-2001"
//               target="_blank"
//               rel="noopener noreferrer"
//               className={`smooth rounded-full border px-8 py-4 ${glassBg} ${borderClass}`}
//             >
//               GitHub
//             </a>

//             <a
//               href="https://www.linkedin.com/in/tharagesh-c-51a8aa1b0/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className={`smooth rounded-full border px-8 py-4 ${glassBg} ${borderClass}`}
//             >
//               LinkedIn
//             </a>
//             <a
//               href="/Tharagesh_Resume_Updated.pdf"
//               download="Tharagesh_C_Resume.pdf"
//               className={`smooth rounded-full border px-8 py-4 flex items-center gap-2 ${glassBg} ${borderClass}`}
//             >
//             <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
//               <polyline points="7 10 12 15 17 10"/>
//               <line x1="12" y1="15" x2="12" y2="3"/>
//             </svg>
//             Download CV
//           </a>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }





import { useEffect, useState, useRef, useCallback } from "react";
import tharageshimg from "./assets/tharagesh.jpg";

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const observers = useRef<Map<string, IntersectionObserver>>(new Map());

  const observe = useCallback((id: string, el: HTMLElement | null) => {
    if (!el || revealed.has(id)) return;
    if (observers.current.has(id)) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed((prev) => new Set([...prev, id]));
          obs.disconnect();
          observers.current.delete(id);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    observers.current.set(id, obs);
  }, [revealed]);

  return { revealed, observe };
}
// ─── Add BEFORE PortfolioWebsite ─────────────────────────────────────────────
function MagneticWrapper({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [xy, setXY] = useState({ x: 0, y: 0 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setXY({
      x: (e.clientX - r.left - r.width / 2) * 0.38,
      y: (e.clientY - r.top - r.height / 2) * 0.38,
    });
  }, []);

  const onLeave = useCallback(() => setXY({ x: 0, y: 0 }), []);

  return (
    <div
      ref={ref}
      className={`inline-block ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform: `translate(${xy.x}px, ${xy.y}px)`,
        transition:
          xy.x === 0 && xy.y === 0
            ? "transform 0.55s cubic-bezier(0.16,1,0.3,1)"
            : "transform 0.1s linear",
      }}
    >
      {children}
    </div>
  );
}

// ─── Add BEFORE PortfolioWebsite ─────────────────────────────────────────────
function CounterStat({
  value, suffix, label, trigger, glassBg, textSecondary,
}: {
  value: number; suffix: string; label: string; trigger: boolean;
  glassBg: string; textSecondary: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) { setCount(0); return; }
    const duration = 1700;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setCount(Math.floor(eased * value));
      if (t < 1) requestAnimationFrame(tick);
      else setCount(value);
    };
    requestAnimationFrame(tick);
  }, [trigger, value]);

  return (
    <div className={`flex flex-col items-center gap-1 px-6 py-5 ${glassBg}`}>
      <span className="text-3xl font-semibold tracking-[-0.06em]">
        {count}{suffix}
      </span>
      <span className={`text-center text-[10px] uppercase tracking-[0.22em] ${textSecondary}`}>
        {label}
      </span>
    </div>
  );
}

// ─── Add BEFORE PortfolioWebsite ─────────────────────────────────────────────
function useTextScramble(text: string, active = true, speed = 32) {
  const [output, setOutput] = useState(text);
  const CHARS = "!<>—=+*^?~@%&ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  useEffect(() => {
    if (!active) { setOutput(text); return; }
    let frame = 0;
    const total = Math.ceil(text.length * 1.4);
    let raf: number;
    let last = 0;

    const tick = (ts: number) => {
      if (ts - last < speed) { raf = requestAnimationFrame(tick); return; }
      last = ts;
      const revealed = Math.floor((frame / total) * text.length);
      setOutput(
        text.split("").map((char, i) => {
          if (char === " " || char === "•") return char;
          if (i < revealed) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        }).join("")
      );
      frame++;
      if (frame <= total) raf = requestAnimationFrame(tick);
      else setOutput(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, text]);

  return output;
}

export default function PortfolioWebsite() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorHover, setCursorHover] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [aiTyping, setAiTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { revealed, observe } = useScrollReveal();
  const badgeText = "Gen AI Engineer • RAG • Agentic AI • LLM Systems";
  const scrambledBadge = useTextScramble(badgeText, !loading);

  const themes = {
    cyber: { bg: "bg-black", primary: "from-cyan-400 to-blue-500", accent: "text-cyan-200", button: "bg-cyan-300 text-black", glow: "rgba(34,211,238,0.15)" },
    luxury: { bg: "bg-[#0f0b14]", primary: "from-amber-300 to-orange-400", accent: "text-amber-200", button: "bg-amber-200 text-black", glow: "rgba(251,191,36,0.15)" },
    royal: { bg: "bg-[#0b0615]", primary: "from-violet-400 to-fuchsia-500", accent: "text-violet-200", button: "bg-violet-300 text-black", glow: "rgba(167,139,250,0.15)" },
    emerald: { bg: "bg-[#07110d]", primary: "from-emerald-400 to-green-500", accent: "text-emerald-200", button: "bg-emerald-300 text-black", glow: "rgba(52,211,153,0.15)" },
  };

  const [activeTheme, setActiveTheme] = useState<keyof typeof themes>("cyber");
  const currentTheme = themes[activeTheme];

  const [assistantMessages, setAssistantMessages] = useState([
    { role: "assistant", content: "Hi! I'm Tharagesh's AI assistant, powered by Claude. Ask me anything about his skills, experience, or projects." },
  ]);

  // ── Loading screen ──────────────────────────────────────────────────────────
  useEffect(() => {
    const steps = [0, 20, 45, 70, 90, 100];
    let i = 0;
    const tick = () => {
      if (i < steps.length) {
        setLoadProgress(steps[i]);
        i++;
        setTimeout(tick, i === steps.length ? 0 : 280 + Math.random() * 180);
      } else {
        setTimeout(() => setLoading(false), 400);
      }
    };
    tick();
  }, []);

  // ── Mouse tracking ──────────────────────────────────────────────────────────
  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX / 35, y: e.clientY / 35 });
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // ── Cursor hover detection ──────────────────────────────────────────────────
  useEffect(() => {
    const enter = () => setCursorHover(true);
    const leave = () => setCursorHover(false);
    const els = document.querySelectorAll("a, button, [data-hover]");
    els.forEach((el) => { el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave); });
    return () => els.forEach((el) => { el.removeEventListener("mouseenter", enter); el.removeEventListener("mouseleave", leave); });
  }, [loading]);

  // ── Auto scroll messages ────────────────────────────────────────────────────
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [assistantMessages]);

  // ── Real Claude AI Assistant ─────────────────────────────────────────────────
  const handleAssistantSend = async () => {
    if (!assistantInput.trim() || aiTyping) return;
    const userMsg = { role: "user", content: assistantInput };
    setAssistantMessages((prev) => [...prev, userMsg]);
    setAssistantInput("");
    setAiTyping(true);

    try {
      const systemPrompt = `You are the AI assistant for Tharagesh C's portfolio website. Answer questions about him concisely and professionally (2-4 sentences max).

ABOUT THARAGESH:

- Generative AI Engineer with 3+ years of experience in LLMs, RAG, Prompt Engineering, LangChain, Vector Databases, and Agentic AI
- Specialized in building Enterprise AI Assistants, Conversational AI Systems, and Workflow Automation Platforms
- Core Skills: Python, FastAPI, LangChain, OpenAI APIs, MCP, FAISS, Pinecone, Docker, AWS, Azure, SQL
- Expertise in Semantic Search, Embeddings, Document Intelligence, Contextual Question Answering, and AI Orchestration
- Developed AI-powered Investment Research Assistants using RAG, Vector Search, and LLMs
- Built Generative AI Compliance Intelligence Platforms for Investment Banking workflows
- Designed Multi-Agent AI Systems with autonomous reasoning, task planning, and tool integration
- Experience deploying scalable AI applications using Docker, AWS, REST APIs, and CI/CD pipelines
- Education: B.E. Computer Science, Sathyabama University, GPA 8.84
- Certifications: Python Certification (IIT Madras), Data Science Certification, Machine Learning Specialization
- GitHub: Tharagesh-2001
- LinkedIn: tharagesh-c-51a8aa1b0
- Email: tharagesh.cst@gmail.com
- Open to: Generative AI Engineer, AI Engineer, LLM Engineer, RAG Engineer, Agentic AI Engineer, AI Solutions Architect

Keep answers friendly, sharp, and under 4 sentences.`;

      const history = assistantMessages.map((m) => ({ role: m.role as "user" | "assistant", content: m.content }));

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [...history, { role: "user", content: assistantInput }],
        }),
      });

      const data = await res.json();
      const reply = data.content?.[0]?.text || "I couldn't fetch a response right now. Please try again!";
      setAssistantMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setAssistantMessages((prev) => [...prev, { role: "assistant", content: "Connection issue — please try again in a moment." }]);
    } finally {
      setAiTyping(false);
    }
  };

  const achievements = [
  {
    title: "Enterprise RAG Systems",
    metric: "10+ Deployments",
    icon: "🧠",
    description:
      "Built Retrieval-Augmented Generation systems with vector search, embeddings, and enterprise knowledge retrieval."
  },
  {
    title: "Conversational AI",
    metric: "LLM Assistants",
    icon: "🤖",
    description:
      "Developed intelligent AI assistants for contextual Q&A, financial document search, and research summarization."
  },
  {
    title: "Agentic AI Workflows",
    metric: "Multi-Agent Systems",
    icon: "⚡",
    description:
      "Designed autonomous AI workflows using LangChain, tool-based agents, contextual reasoning, and workflow orchestration."
  }
];

  const techStack = [
  {
    name: "Generative AI",
    level: 95,
    category: "AI",
    description:
      "LLMs, Prompt Engineering, RAG, Agentic AI, OpenAI APIs, AWS Bedrock"
  },
  {
    name: "LangChain Ecosystem",
    level: 95,
    category: "Framework",
    description:
      "LangChain, MCP, LlamaIndex, RetrievalQA, Chains, Agents, Memory"
  },
  {
    name: "Vector Search",
    level: 92,
    category: "Retrieval",
    description:
      "FAISS, Pinecone, Embeddings, Semantic Search, Knowledge Retrieval"
  },
  {
    name: "Python & Frameworks",
    level: 95,
    category: "Backend",
    description:
      "Python, Flask, Django, FastAPI, REST APIs, Microservices, Data Processing"
  },
  {
    name: "Cloud & DevOps",
    level: 90,
    category: "Infrastructure",
    description:
      "AWS, Docker, CI/CD, Cloud Deployments, Monitoring & Automation"
  },
  {
    name: "Data & Analytics",
    level: 88,
    category: "Data",
    description:
      "SQL, PostgreSQL, Pandas, NumPy, Scikit-learn, ML Workflows"
  }
];

  const stats = [
  "Generative AI",
  "RAG Pipelines",
  "LangChain",
  "Agentic AI",
  "Vector Search",
  "Prompt Engineering",
  "OpenAI APIs",
  "Semantic Search",
  "Enterprise AI",
  "LLM Applications"
];

  const projects = [
  {
    title: "AI-Powered Investment Research Assistant",
    category: "RAG • LangChain • OpenAI • FastAPI",
    description:
      "Built enterprise-grade conversational AI for financial document search, contextual Q&A, research summarization, semantic retrieval and knowledge discovery.",
    metrics: [
      { value: "LLM", label: "Powered" },
      { value: "RAG", label: "Architecture" },
      { value: "AI", label: "Assistant" }
    ],
    link: "https://github.com/Tharagesh-2001"
  },
  {
    title: "Generative AI Compliance Intelligence Platform",
    category: "LLM • Vector Search • Compliance AI",
    description:
      "Automated policy interpretation, onboarding document analysis, entity extraction, contextual summarization and compliance workflows.",
    metrics: [
      { value: "NLP", label: "Extraction" },
      { value: "AI", label: "Automation" },
      { value: "RAG", label: "Search" }
    ],
    link: "https://github.com/Tharagesh-2001"
  },
  {
    title: "Multi-Agent AI Workflow Platform",
    category: "Agentic AI • LangChain • Enterprise AI",
    description:
      "Built autonomous AI agents capable of task planning, workflow execution, research automation, contextual reasoning and tool integration.",
    metrics: [
      { value: "Multi", label: "Agent" },
      { value: "LLM", label: "Driven" },
      { value: "Auto", label: "Workflow" }
    ],
    link: "https://github.com/Tharagesh-2001"
  }
];

  const textPrimary = darkMode ? "text-white" : "text-slate-900";
  const textSecondary = darkMode ? "text-zinc-300" : "text-slate-600";
  const borderClass = darkMode ? "border-white/10" : "border-black/10";
  const glassBg = darkMode ? "bg-white/[0.04]" : "bg-white/70";

  // ── Reveal helper ────────────────────────────────────────────────────────────
  const revealClass = (id: string) =>
    `transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${revealed.has(id) ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-12 blur-sm"}`;

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[999]">
        <style>{`
          @keyframes loaderPulse { 0%,100%{opacity:0.4;transform:scale(1)} 50%{opacity:1;transform:scale(1.06)} }
          @keyframes loaderFade { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        `}</style>
        <div style={{ animation: "loaderFade 0.6s ease forwards" }} className="flex flex-col items-center gap-8">
          <div style={{ animation: "loaderPulse 2s ease-in-out infinite" }} className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br from-cyan-400 to-blue-500 text-2xl font-bold text-black">TC</div>
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.5em] text-zinc-500 mb-2">Initializing</p>
            <p className="text-white text-2xl font-semibold tracking-[-0.04em]">THARAGESH C</p>
          </div>
          <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 ease-out" style={{ width: `${loadProgress}%` }} />
          </div>
          <p className="text-zinc-600 text-xs tracking-[0.3em] uppercase">{loadProgress < 40 ? "Loading assets..." : loadProgress < 80 ? "Building experience..." : "Almost ready..."}</p>
        </div>
      </div>
    );
  }

  return (
    <main className={`relative min-h-screen overflow-hidden transition-all duration-500 ${currentTheme.bg} ${textPrimary}`}>

      {/* ── Custom Cursor ──────────────────────────────────────────────────────── */}
      <div
        className="fixed top-0 left-0 z-[999] pointer-events-none mix-blend-difference"
        style={{ transform: `translate(${cursorPos.x - (cursorHover ? 24 : 8)}px, ${cursorPos.y - (cursorHover ? 24 : 8)}px)`, transition: "transform 0.08s linear, width 0.3s ease, height 0.3s ease, background 0.3s ease", width: cursorHover ? 48 : 16, height: cursorHover ? 48 : 16, borderRadius: "50%", background: cursorHover ? "rgba(255,255,255,0.9)" : "white" }}
      />
      <div
        className="fixed top-0 left-0 z-[998] pointer-events-none"
        style={{ transform: `translate(${cursorPos.x - 20}px, ${cursorPos.y - 20}px)`, transition: "transform 0.18s ease, opacity 0.3s ease", width: 40, height: 40, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.25)", opacity: cursorHover ? 0 : 0.6 }}
      />

      <style>{`
        * { cursor: none !important; }
        html { scroll-behavior: smooth; }
        @keyframes float { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-20px)} }
        @keyframes glow { 0%,100%{opacity:0.4} 50%{opacity:0.9} }
        @keyframes shimmer { 0%{transform:translateX(-120%)} 100%{transform:translateX(120%)} }
        @keyframes rotateGrid { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes pulseGlow { 0%,100%{opacity:0.3;transform:scale(1)} 50%{opacity:0.8;transform:scale(1.08)} }
        @keyframes slideBeam { 0%{transform:translateX(-150%)} 100%{transform:translateX(150%)} }
        @keyframes marquee { 0%{transform:translateX(0%)} 100%{transform:translateX(-50%)} }
        @keyframes floatingCard { 0%,100%{transform:translateY(0px)} 50%{transform:translateY(-12px)} }
        @keyframes aurora { 0%{transform:translateX(-10%) translateY(0%) rotate(0deg)} 50%{transform:translateX(10%) translateY(-5%) rotate(180deg)} 100%{transform:translateX(-10%) translateY(0%) rotate(360deg)} }
        @keyframes gridMove { from{background-position:0px 0px} to{background-position:120px 120px} }
        @keyframes videoGlow { 0%,100%{opacity:0.3} 50%{opacity:0.7} }
        @keyframes floatingParticles { 0%{transform:translateY(0px) translateX(0px)} 50%{transform:translateY(-30px) translateX(10px)} 100%{transform:translateY(0px) translateX(0px)} }
        @keyframes typingDot { 0%,80%,100%{transform:scale(0.6);opacity:0.4} 40%{transform:scale(1);opacity:1} }
        @keyframes mobileNavIn { from{opacity:0;transform:translateY(-12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes loaderIn { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        .glass { backdrop-filter: blur(22px); }
        .smooth { transition: all 0.5s cubic-bezier(0.16,1,0.3,1); }
        .card-hover:hover { transform: translateY(-8px); box-shadow: 0 20px 60px rgba(0,0,0,0.35); }
        .shimmer::before { content:""; position:absolute; inset:0; background:linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent); transform:translateX(-120%); animation:shimmer 5s linear infinite; }
        .tech-card:hover .tech-overlay { opacity:1; }
        .beam-animation { animation: slideBeam 6s linear infinite; }
        .pulse-glow { animation: pulseGlow 5s ease-in-out infinite; }
        .rotate-grid { animation: rotateGrid 20s linear infinite; }
        .floating-card { animation: floatingCard 8s ease-in-out infinite; }
        .marquee-track { width:max-content; animation:marquee 28s linear infinite; }
        .luxury-grid { background-image:linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px); background-size:120px 120px; animation:gridMove 20s linear infinite; }
        .aurora-bg { animation: aurora 24s linear infinite; }
        .floating-particle { animation: floatingParticles 10s ease-in-out infinite; }
        .video-glow { animation: videoGlow 8s ease-in-out infinite; }
        .premium-overlay { background: linear-gradient(to bottom,rgba(0,0,0,0.15),rgba(0,0,0,0.75)); }
        .typing-dot { animation: typingDot 1.4s ease-in-out infinite; }
        .mobile-nav-in { animation: mobileNavIn 0.35s cubic-bezier(0.16,1,0.3,1) forwards; }
        .page-in { animation: loaderIn 0.8s cubic-bezier(0.16,1,0.3,1) forwards; }
        .hero-title span { display:block; overflow:hidden; }
      `}</style>

      {/* ── BG Layers ──────────────────────────────────────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" alt="" className="absolute inset-0 h-full w-full object-cover scale-110 mix-blend-screen opacity-45" />
        <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" alt="" className="absolute right-0 top-0 h-full w-full object-cover mix-blend-overlay opacity-35" />
        <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen">
          <source src="https://cdn.coverr.co/videos/coverr-programming-on-a-computer-1563743651907?download=1080p" type="video/mp4" />
        </video>
      </div>
      <div className={`absolute inset-0 ${darkMode ? "bg-black/55" : "bg-white/60"}`} />
      <div className="luxury-grid absolute inset-0 opacity-[0.08]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(0,255,255,0.08),transparent_25%)]" />
      <div className={`aurora-bg absolute left-[-10%] top-[-10%] h-[700px] w-[700px] rounded-full bg-gradient-to-r ${currentTheme.primary} blur-[140px] opacity-[0.12]`} />
      <div className="floating-particle absolute left-[8%] top-[20%] h-24 w-24 rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-xl" />
      <div className="floating-particle absolute right-[10%] top-[30%] h-40 w-40 rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 blur-2xl" style={{ animationDelay: "2s" }} />
      <div className="floating-particle absolute bottom-[10%] left-[20%] h-32 w-32 rounded-full border border-emerald-400/20 bg-emerald-400/10 blur-2xl" style={{ animationDelay: "4s" }} />
      <div className={`absolute left-[10%] top-[10%] h-[400px] w-[400px] rounded-full blur-3xl bg-gradient-to-r ${currentTheme.primary} opacity-20 animate-[float_10s_ease-in-out_infinite]`} style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }} />
      <div className="absolute right-[10%] bottom-[10%] h-[400px] w-[400px] rounded-full bg-fuchsia-500/10 blur-3xl animate-[glow_8s_ease-in-out_infinite]" style={{ transform: `translate(-${mousePosition.x}px, -${mousePosition.y}px)` }} />

      {/* ── Theme Bar ──────────────────────────────────────────────────────────── */}
      <div className="fixed left-1/2 top-6 z-50 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-2xl md:flex">
        <button onClick={() => setDarkMode(!darkMode)} className={`smooth flex h-10 w-10 items-center justify-center rounded-full ${glassBg}`}>{darkMode ? "☀️" : "🌙"}</button>
        {Object.keys(themes).map((theme) => (
          <button key={theme} onClick={() => setActiveTheme(theme as keyof typeof themes)} className={`smooth rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] ${activeTheme === theme ? "bg-white text-black" : `${glassBg} ${textSecondary}`}`}>{theme}</button>
        ))}
      </div>

      {/* ── Header ─────────────────────────────────────────────────────────────── */}
      <header className="fixed left-0 right-0 top-0 z-40 px-6 pt-6">
        <div className={`glass mx-auto flex max-w-7xl items-center justify-between rounded-full border px-7 py-4 ${glassBg} ${borderClass}`}>
          <div className="flex items-center gap-4">
            <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r ${currentTheme.primary} font-semibold text-black`}>TC</div>
            <h1 className="text-sm font-semibold tracking-[0.35em]">THARAGESH C</h1>
          </div>
          <nav className={`hidden items-center gap-8 text-sm md:flex ${textSecondary}`}>
            {["about", "experience", "projects", "contact"].map((s) => (
              <a key={s} href={`#${s}`} className="smooth hover:text-white capitalize">{s}</a>
            ))}
          </nav>
          {/* Mobile hamburger */}
          <button onClick={() => setMobileNavOpen(!mobileNavOpen)} className={`flex md:hidden h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border ${glassBg} ${borderClass}`}>
            <span className={`block h-px w-5 bg-current transition-all duration-300 ${mobileNavOpen ? "rotate-45 translate-y-[4px]" : ""}`} />
            <span className={`block h-px w-5 bg-current transition-all duration-300 ${mobileNavOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px w-5 bg-current transition-all duration-300 ${mobileNavOpen ? "-rotate-45 -translate-y-[4px]" : ""}`} />
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileNavOpen && (
          <div className={`mobile-nav-in mx-6 mt-3 overflow-hidden rounded-[28px] border ${glassBg} ${borderClass} glass md:hidden`}>
            {["about", "experience", "projects", "contact"].map((s) => (
              <a key={s} href={`#${s}`} onClick={() => setMobileNavOpen(false)} className={`flex items-center justify-between px-7 py-5 text-sm uppercase tracking-[0.25em] border-b last:border-0 ${borderClass} ${textSecondary} hover:text-white smooth`}>
                {s}
                <span className="text-xs opacity-40">→</span>
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── Hero ───────────────────────────────────────────────────────────────── */}
      <section className="relative z-10 flex min-h-screen items-center px-6 pt-32 page-in">
        <div className="mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">
          <div>
            <div className={`glass mb-6 inline-flex items-center gap-3 rounded-full border px-5 py-3 ${glassBg} ${borderClass}`}>
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className={`text-xs uppercase tracking-[0.28em] ${currentTheme.accent}`}>Gen AI Engineer • RAG • Agentic AI • LLM Systems</span>
            </div>
            <h2 className="hero-title text-[2.8rem] sm:text-[4rem] md:text-[5rem] lg:text-[6.5rem] font-semibold leading-[0.88] md:leading-[0.82] tracking-[-0.07em] md:tracking-[-0.09em]">
              <span><div style={{ animation: "loaderIn 0.9s 0.1s both cubic-bezier(0.16,1,0.3,1)" }}>Enterprise Generative AI</div></span>
              <span><div style={{ animation: "loaderIn 0.9s 0.22s both cubic-bezier(0.16,1,0.3,1)" }}>Solutions for Modern </div></span>
              <span><div style={{ animation: "loaderIn 0.9s 0.34s both cubic-bezier(0.16,1,0.3,1)" }}>Organization.</div></span>
            </h2>
            <p className={`mt-6 sm:mt-8 max-w-xl text-base sm:text-lg leading-relaxed ${textSecondary}`} style={{ animation: "loaderIn 0.9s 0.7s both cubic-bezier(0.16,1,0.3,1)" }}>
              Generative AI Engineer with expertise in LLMs, RAG, LangChain, Vector Databases, Prompt Engineering, Agentic AI and Enterprise AI Assistants for Investment Banking solutions.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4" style={{ animation: "loaderIn 0.9s 0.85s both cubic-bezier(0.16,1,0.3,1)" }}>
              <MagneticWrapper>
                <a href="#projects" className={`smooth rounded-full px-8 py-4 ${currentTheme.button}`}>View Projects</a>
              </MagneticWrapper>
              <MagneticWrapper>
                <a href="mailto:tharagesh.cs@gmail.com" className={`smooth rounded-full border px-8 py-4 ${glassBg} ${borderClass}`}>Contact Me</a>
              </MagneticWrapper>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className={`absolute h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px] rounded-full border ${borderClass}`} />
            <div
              className={`video-glow glass card-hover smooth shimmer relative overflow-hidden rounded-[40px] border p-4 ${glassBg} ${borderClass}`}
              style={{ transform: `perspective(1600px) rotateY(${mousePosition.x / 14}deg) rotateX(${-mousePosition.y / 14}deg)` }}
            >
              <div className="premium-overlay absolute inset-0 z-10 opacity-70" />
              <video autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-screen">
                <source src="https://cdn.coverr.co/videos/coverr-man-working-on-holographic-interface-1564592186318?download=1080p" type="video/mp4" />
              </video>
              <div className="absolute bottom-6 left-6 z-20">
                <div className={`inline-flex items-center gap-3 rounded-full border px-5 py-3 ${glassBg} ${borderClass}`}>
                  <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs uppercase tracking-[0.28em]">Available For Opportunities</span>
                </div>
              </div>
              <img src={tharageshimg} alt="Tharagesh" className="h-[340px] w-[260px] sm:h-[440px] sm:w-[340px] lg:h-[520px] lg:w-[400px] rounded-[30px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ── About ──────────────────────────────────────────────────────────────── */}
      <section id="about" ref={(el) => observe("about", el)} className={`relative z-10 px-4 sm:px-6 py-20 sm:py-28 ${revealClass("about")}`}>
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>About</p>
            <h3 className="text-5xl font-semibold leading-tight tracking-[-0.05em] md:text-6xl">Generative AI,<br />LLM Engineering & Enterprise Automation.</h3>
          </div>
          <div>
            <p className={`text-lg leading-[1.9] ${textSecondary}`}>I'm Tharagesh C, a Generative AI Engineer specializing in Retrieval-Augmented Generation (RAG), Prompt Engineering, Vector Databases, Agentic AI workflows, and Conversational AI systems for Investment Banking and Financial Services.</p>
          </div>
        </div>
      </section>

      {/* ── Achievements ───────────────────────────────────────────────────────── */}
      <section ref={(el) => observe("ach", el)} className={`relative z-10 overflow-hidden px-4 sm:px-6 py-20 sm:py-2 ${revealClass("ach")}`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>Engineering Excellence</p>
              <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">Building Enterprise<br />AI Systems.</h3>
            </div>
            <p className={`max-w-2xl text-lg leading-relaxed ${textSecondary}`}>Building enterprise-grade Generative AI systems using LLMs, RAG, Vector Databases, Agentic AI and modern cloud infrastructure.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {achievements.map((item, i) => (
              <div key={i} className={`tech-card glass card-hover smooth group relative overflow-hidden rounded-[42px] border p-10 ${glassBg} ${borderClass}`} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="tech-overlay absolute inset-0 opacity-0 smooth bg-gradient-to-br from-white/[0.06] to-transparent" />
                <div className={`pulse-glow mb-10 flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-r ${currentTheme.primary} text-4xl text-black shadow-[0_0_40px_rgba(255,255,255,0.08)]`}>{item.icon}</div>
                <div className="mb-5 flex items-center justify-between">
                  <h4 className="text-3xl font-semibold tracking-[-0.05em]">{item.title}</h4>
                  <div className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.24em] ${glassBg} ${borderClass}`}>{item.metric}</div>
                </div>
                <p className={`leading-relaxed ${textSecondary}`}>{item.description}</p>
                <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-40">
                  <div className={`beam-animation h-full w-[40%] bg-gradient-to-r ${currentTheme.primary}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Stack ─────────────────────────────────────────────────────────── */}
      <section ref={(el) => observe("tech", el)} className={`relative z-10 px-4 sm:px-6 py-20 sm:py-28 overflow-hidden ${revealClass("tech")}`}>
        <div className={`glass mx-auto max-w-7xl overflow-hidden rounded-[50px] border p-12 md:p-16 ${glassBg} ${borderClass}`}>
          <div className="mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>Technical Expertise</p>
              <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">Generative AI<br />& Engineering Stack.</h3>
            </div>
            <p className={`max-w-2xl text-lg leading-relaxed ${textSecondary}`}>Enterprise Generative AI stack focused on LLM applications, RAG systems, agentic workflows, semantic search and scalable AI infrastructure.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {techStack.map((tech, i) => (
              <div key={i} className={`tech-card glass smooth card-hover relative overflow-hidden rounded-[38px] border p-8 ${glassBg} ${borderClass}`} style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-white/[0.03] blur-3xl" />
                <div className="mb-8 flex items-start justify-between gap-6">
                  <div>
                    <div className={`mb-4 inline-flex rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>{tech.category}</div>
                    <h4 className="text-3xl font-semibold tracking-[-0.05em]">{tech.name}</h4>
                  </div>
                  <div className="relative flex h-24 w-24 items-center justify-center">
                    <div className={`rotate-grid absolute h-full w-full rounded-full border ${borderClass}`} />
                    <div className={`glass flex h-16 w-16 items-center justify-center rounded-full border text-lg font-semibold ${glassBg} ${borderClass}`}>{tech.level}%</div>
                  </div>
                </div>
                <p className={`max-w-xl leading-relaxed ${textSecondary}`}>{tech.description}</p>
                <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className={`relative h-full rounded-full bg-gradient-to-r ${currentTheme.primary}`} style={{ width: revealed.has("tech") ? `${tech.level}%` : "0%", transition: `width 1.2s ${i * 0.1 + 0.3}s cubic-bezier(0.16,1,0.3,1)` }}>
                    <div className="beam-animation absolute inset-0 bg-white/30" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marquee ────────────────────────────────────────────────────────────── */}
      <section className="relative z-10 overflow-hidden py-10">
        <div className="marquee-track flex gap-6 whitespace-nowrap opacity-70">
          {[...stats, ...stats].map((item, i) => (
            <div key={i} className={`glass flex items-center gap-4 rounded-full border px-8 py-4 text-sm uppercase tracking-[0.3em] ${glassBg} ${borderClass}`}>
              <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Value Props ────────────────────────────────────────────────────────── */}
      <section ref={(el) => observe("vals", el)} className={`relative z-10 px-6 py-20 overflow-hidden ${revealClass("vals")}`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>Client Impression</p>
              <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">Built for<br />modern companies.</h3>
            </div>
            <p className={`max-w-2xl text-lg leading-relaxed ${textSecondary}`}>This portfolio is designed to communicate strong engineering capability, production-grade thinking and enterprise-level execution.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              { badge: "Architecture", title: "AI Architecture.", body: "Enterprise-grade LLM and RAG systems for production environments.", delay: "0s" },
              { badge: "Performance", title: "Agentic Workflows.", body: "Autonomous AI agents with planning, reasoning and tool execution.", delay: "1s" },
              { badge: "Innovation", title: "Business Impact.", body: "Generative AI solutions that automate research, compliance and knowledge workflows.", delay: "2s" },
            ].map((c, i) => (
              <div key={i} className={`floating-card glass rounded-[42px] border p-10 ${glassBg} ${borderClass}`} style={{ animationDelay: c.delay }}>
                <div className={`mb-8 inline-flex rounded-full bg-gradient-to-r px-5 py-2 text-xs uppercase tracking-[0.3em] text-black ${currentTheme.primary}`}>{c.badge}</div>
                <h4 className="text-4xl font-semibold tracking-[-0.05em] leading-tight">{c.title}</h4>
                <p className={`mt-6 leading-relaxed ${textSecondary}`}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ─────────────────────────────────────────────────────────── */}
      <section id="experience" ref={(el) => observe("exp", el)} className={`relative z-10 px-4 sm:px-6 py-20 sm:py-10 ${revealClass("exp")}`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>Work History</p>
              <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">Career<br />timeline.</h3>
            </div>
            <p className={`max-w-2xl text-lg leading-relaxed ${textSecondary}`}>Specialized in building production-ready LLM applications, RAG pipelines, conversational AI systems, and enterprise AI platforms using modern cloud technologies.</p>
          </div>
          <div className="relative">
            <div className="absolute left-[3.5rem] top-0 bottom-0 w-px hidden lg:block bg-gradient-to-b from-transparent via-white/20 to-transparent" />
            <div className="space-y-10">

              {/* Datayaan */}
              <div className="relative flex gap-8">
                <div className="hidden lg:flex flex-col items-center gap-3 pt-10">
                  <div className={`pulse-glow relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r ${currentTheme.primary} text-sm font-bold text-black shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>DS</div>
                  <div className="flex flex-col items-center gap-1.5">
                    {[0.6, 0.4, 0.2].map((op, i) => <div key={i} className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${currentTheme.primary}`} style={{ opacity: op }} />)}
                  </div>
                </div>
                <div className={`tech-card glass card-hover smooth shimmer group relative flex-1 overflow-hidden rounded-[42px] border ${glassBg} ${borderClass}`}>
                  <div className="pointer-events-none absolute right-[-2rem] top-1/2 -translate-y-1/2 select-none text-[8rem] font-semibold leading-none tracking-[-0.08em] text-white opacity-[0.06] lg:text-[13rem]">DATAYAAN</div>
                  <div className={`flex flex-wrap items-center justify-between gap-4 border-b px-8 py-5 ${borderClass}`}>
                    <div className="flex items-center gap-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r ${currentTheme.primary} text-xs font-bold text-black lg:hidden`}>DS</div>
                      <div>
                        <h4 className="text-xl font-semibold tracking-[-0.04em]">Datayaan Solutions Pvt Ltd.</h4>
                        <p className={`text-xs uppercase tracking-[0.25em] mt-1 ${textSecondary}`}>Chennai, India</p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-3 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>Senior Software Engineer (GenAI) · Jul 2023 – Nov 2025</div>
                  </div>
          
                  <div className={`grid grid-cols-2 gap-px border-b sm:grid-cols-4 ${borderClass}`} style={{ background: "rgba(255,255,255,0.04)" }}>
                    {[
                      { value: 50, suffix: "+", label: "LLM Solutions" },
                      { value: 40, suffix: "%", label: "RAG Pipelines" },
                      { value: 30, suffix: "%", label: "AI Assistants" },
                      { value: 35, suffix: "%", label: "Agentic Workflows" },
                    ].map((s) => (
                      <CounterStat key={s.label} value={s.value} suffix={s.suffix} label={s.label}
                        trigger={revealed.has("exp")} glassBg={glassBg} textSecondary={textSecondary} />
                    ))}
                  </div>
                  <div className="grid gap-8 p-8 lg:grid-cols-2">
                    <div className="space-y-4">
                      {[
 "Developed enterprise Generative AI solutions using LLMs, Prompt Engineering and RAG.",
 "Built Conversational AI Assistants for Financial Document Search and Contextual Q&A.",
 "Implemented Semantic Search and Embedding Pipelines using Vector Databases."
].map((p, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
                          <p className={`text-sm leading-relaxed ${textSecondary}`}>{p}</p>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-4">
                      {["Designed Compliance Intelligence platforms for Investment Banking workflows.",
 "Built Multi-Agent AI systems using LangChain and tool-based agents.",
 "Developed AI microservices using FastAPI, Docker and AWS."].map((p, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
                          <p className={`text-sm leading-relaxed ${textSecondary}`}>{p}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`overflow-hidden border-t ${borderClass}`}>
                    <div className="marquee-track flex gap-4 py-4">
                      {[...[ "LangChain", "RAG", "OpenAI", "FAISS", "Pinecone", "Embeddings", "Prompt Engineering", "Agentic AI", "MCP", "FastAPI", "Docker", "AWS"],...["Python","Django","Flask","AWS EC2","Lambda","Docker","PostgreSQL","OAuth 2.0","CloudWatch","Terraform","CI/CD","Route53"]].map((tag, i) => (
                        <div key={i} className={`flex-shrink-0 rounded-full border px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] ${glassBg} ${borderClass}`}>{tag}</div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-50">
                    <div className={`beam-animation h-full w-[35%] bg-gradient-to-r ${currentTheme.primary}`} />
                  </div>
                </div>
              </div>

              {/* DataMites */}
              <div className="relative flex gap-8">
                <div className="hidden lg:flex flex-col items-center pt-10">
                  <div className={`pulse-glow relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r ${currentTheme.primary} text-sm font-bold text-black shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>DM</div>
                </div>
                <div className={`tech-card glass card-hover smooth shimmer group relative flex-1 overflow-hidden rounded-[42px] border ${glassBg} ${borderClass}`}>
                  <div className="pointer-events-none absolute right-[-2rem] top-1/2 -translate-y-1/2 select-none text-[8rem] font-semibold leading-none tracking-[-0.08em] text-white opacity-[0.06] lg:text-[13rem]">DATAMITES</div>
                  <div className={`flex flex-wrap items-center justify-between gap-4 border-b px-8 py-5 ${borderClass}`}>
                    <div className="flex items-center gap-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r ${currentTheme.primary} text-xs font-bold text-black lg:hidden`}>DM</div>
                      <div>
                        <h4 className="text-xl font-semibold tracking-[-0.04em]">DataMites®</h4>
                        <p className={`text-xs uppercase tracking-[0.25em] mt-1 ${textSecondary}`}>Chennai, India</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      <div className={`rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>Data Science Intern · Nov 2025 – Present</div>
                    </div>
                  </div>
                  <div className={`grid grid-cols-2 gap-px border-b sm:grid-cols-4 ${borderClass}`} style={{ background: "rgba(255,255,255,0.04)" }}>
                    {[
                      { value: 300, suffix: "+", label: "Learning Hours" },
                      { value: 10, suffix: "", label: "Modules Covered" },
                      { value: 4, suffix: "", label: "ML Projects Built" },
                      { value: 7, suffix: "+", label: "Models Benchmarked" },
                    ].map((s) => (
                      <CounterStat key={s.label} value={s.value} suffix={s.suffix} label={s.label}
                        trigger={revealed.has("exp")} glassBg={glassBg} textSecondary={textSecondary} />
                    ))}
                  </div>
                  <div className="grid gap-8 p-8 lg:grid-cols-2">
                    <div className="space-y-4">
                      {["Completed CDS program covering Python, Statistics, ML, SQL/MongoDB, Big Data and BI — 300+ hours across 10 modules.", "Applied supervised learning (Ridge, Random Forest, XGBoost, SVM) and unsupervised techniques (K-Means, PCA)."].map((p, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
                          <p className={`text-sm leading-relaxed ${textSecondary}`}>{p}</p>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-4">
                      {["Executed 4 end-to-end ML projects: data wrangling, EDA, feature engineering, hyperparameter tuning and model evaluation.", "Performed cross-validation, RMSE/R² benchmarking and RandomizedSearchCV / GridSearchCV optimization."].map((p, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
                          <p className={`text-sm leading-relaxed ${textSecondary}`}>{p}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`overflow-hidden border-t ${borderClass}`}>
                    <div className="marquee-track flex gap-4 py-4">
                      {[...["Scikit-learn","XGBoost","Pandas","NumPy","Matplotlib","Seaborn","PCA","K-Means","Ridge Regression","Random Forest","NLTK","SQL"],...["Scikit-learn","XGBoost","Pandas","NumPy","Matplotlib","Seaborn","PCA","K-Means","Ridge Regression","Random Forest","NLTK","SQL"]].map((tag, i) => (
                        <div key={i} className={`flex-shrink-0 rounded-full border px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] ${glassBg} ${borderClass}`}>{tag}</div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-50">
                    <div className={`beam-animation h-full w-[35%] bg-gradient-to-r ${currentTheme.primary}`} style={{ animationDelay: "3s" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Education ──────────────────────────────────────────────────────────── */}
      <section ref={(el) => observe("edu", el)} className={`relative z-10 px-4 sm:px-6 py-10 ${revealClass("edu")}`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>Education & Credentials</p>
              <h3 className="text-5xl font-semibold tracking-[-0.06em] md:text-7xl leading-[0.92]">Academic<br />foundation.</h3>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className={`tech-card glass card-hover smooth relative overflow-hidden rounded-[42px] border p-10 ${glassBg} ${borderClass}`}>
              <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-40"><div className={`beam-animation h-full w-[40%] bg-gradient-to-r ${currentTheme.primary}`} /></div>
              <div className={`mb-6 inline-flex rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>Education</div>
              <h4 className="text-2xl font-semibold tracking-[-0.04em]">Sathyabama University</h4>
              <p className={`mt-2 text-sm ${textSecondary}`}>B.E. Computer Science • GPA: 8.84</p>
              <p className={`mt-1 text-xs uppercase tracking-[0.2em] ${textSecondary}`}>Chennai, India • 2023</p>
            </div>
            <div className={`tech-card glass card-hover smooth relative overflow-hidden rounded-[42px] border p-10 ${glassBg} ${borderClass}`}>
              <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-40"><div className={`beam-animation h-full w-[40%] bg-gradient-to-r ${currentTheme.primary}`} style={{ animationDelay: "2s" }} /></div>
              <div className={`mb-6 inline-flex rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.28em] ${glassBg} ${borderClass}`}>Certifications</div>
              <div className="space-y-4">
                {[{ title: "Python Certification", issuer: "IIT Madras" }, { title: "Data Science Certification", issuer: "Sathyabama University" }, { title: "Machine Learning Specialization", issuer: "Udemy" }, { title: "Certified Data Scientist (CDS)", issuer: "DataMites® — In Progress" }].map((cert) => (
                  <div key={cert.title} className="flex items-center justify-between">
                    <div><p className="text-sm font-semibold">{cert.title}</p><p className={`text-xs uppercase tracking-[0.2em] ${textSecondary}`}>{cert.issuer}</p></div>
                    <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${currentTheme.primary}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ──────────────────────────────────────────────────────────── */}
      <section ref={(el) => observe("statsbar", el)} className={`relative z-10 overflow-hidden px-6 py-20 ${revealClass("statsbar")}`}>
        <div className={`glass mx-auto grid max-w-7xl gap-8 rounded-[50px] border p-10 md:grid-cols-4 ${glassBg} ${borderClass}`}>
          {[
 { label: "Experience", val: "3+", sub: "Years Building AI Solutions" },
 { label: "Specialty", val: "RAG", sub: "Enterprise Retrieval Systems" },
 { label: "Focus", val: "LLMs", sub: "Generative AI Applications" },
 { label: "Stack", val: "GenAI", sub: "Agentic AI & Automation" }
].map((s, i) => (
            <div key={i}>
              <p className={`text-sm uppercase tracking-[0.3em] ${textSecondary}`}>{s.label}</p>
              <h4 className="mt-5 text-5xl font-semibold tracking-[-0.06em]">{s.val}</h4>
              <p className={`mt-3 ${textSecondary}`}>{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Projects ───────────────────────────────────────────────────────────── */}
      <section id="projects" ref={(el) => observe("proj", el)} className={`relative z-10 px-4 sm:px-6 py-5 sm:py-15 ${revealClass("proj")}`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-16">
            <p className={`mb-5 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>Featured Projects</p>
            <h3 className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">Selected Work.</h3>
          </div>
          <div className="space-y-8">
            {projects.map((project, index) => (
              <div key={index} className={`tech-card glass card-hover smooth shimmer relative overflow-hidden rounded-[42px] border ${glassBg} ${borderClass}`} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden opacity-40">
                  <div className={`beam-animation h-full w-[40%] bg-gradient-to-r ${currentTheme.primary}`} style={{ animationDelay: `${index * 2}s` }} />
                </div>
                <div className="p-10">
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className={`mb-3 text-sm uppercase tracking-[0.25em] ${textSecondary}`}>{project.category}</p>
                      <h4 className="text-4xl font-semibold tracking-[-0.04em]">{project.title}</h4>
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-shrink-0 rounded-full border px-6 py-3 text-xs uppercase tracking-[0.28em] smooth hover:bg-white hover:text-black ${glassBg} ${borderClass}`}
                    >
                      View →
                    </a>
                  </div>
                  <p className={`mb-8 max-w-3xl text-base leading-relaxed ${textSecondary}`}>{project.description}</p>
                  <div className="flex flex-wrap gap-4">
                    {project.metrics.map((m) => (
                      <div key={m.label} className={`rounded-2xl border px-6 py-3 ${glassBg} ${borderClass}`}>
                        <div className="text-2xl font-semibold tracking-[-0.05em]">{m.value}</div>
                        <div className={`text-[10px] uppercase tracking-[0.22em] ${textSecondary}`}>{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Real Claude AI Assistant ──────────────────────────────────────────── */}
      <div className="fixed bottom-8 right-8 z-50 hidden md:block">
        {!assistantOpen ? (
          <button onClick={() => setAssistantOpen(true)} className={`glass smooth rounded-[28px] border p-5 ${glassBg} ${borderClass} hover:scale-105`}>
            <div className="flex items-center gap-2 mb-1">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className={`text-xs uppercase tracking-[0.3em] ${currentTheme.accent}`}>AI Assistant</p>
            </div>
            <h4 className="mt-2 text-lg font-semibold">Ask me anything</h4>
            <p className={`text-xs mt-1 ${textSecondary}`}>Powered by Claude</p>
          </button>
        ) : (
          <div className={`glass w-[92vw] max-w-[400px] overflow-hidden rounded-[32px] border ${glassBg} ${borderClass}`}>
            <div className={`flex items-center justify-between border-b px-5 py-4 ${borderClass}`}>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <p className={`text-xs uppercase tracking-[0.3em] ${currentTheme.accent}`}>AI Assistant</p>
                  <h4 className="mt-0.5 text-sm font-semibold">Powered by Claude</h4>
                </div>
              </div>
              <button onClick={() => setAssistantOpen(false)} className={`rounded-full border px-3 py-1 text-sm ${borderClass} hover:bg-white/10`}>✕</button>
            </div>
            <div className="h-[320px] space-y-4 overflow-y-auto p-5 scroll-smooth">
              {assistantMessages.map((message, i) => (
                <div key={i} className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "assistant" ? darkMode ? "border border-cyan-400/10 bg-cyan-400/10 text-zinc-100" : "border border-cyan-200 bg-cyan-50 text-slate-800" : `ml-auto ${glassBg}`}`}>
                  {message.content}
                </div>
              ))}
              {aiTyping && (
                <div className={`max-w-[90%] rounded-2xl px-4 py-3 ${darkMode ? "border border-cyan-400/10 bg-cyan-400/10" : "border border-cyan-200 bg-cyan-50"}`}>
                  <div className="flex items-center gap-1.5">
                    {[0, 0.2, 0.4].map((d, i) => <div key={i} className="typing-dot h-2 w-2 rounded-full bg-current opacity-60" style={{ animationDelay: `${d}s` }} />)}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className={`border-t p-4 ${borderClass}`}>
              <div className="flex items-center gap-3">
                <input
                  value={assistantInput}
                  onChange={(e) => setAssistantInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleAssistantSend(); }}
                  placeholder="Ask about GenAI, RAG, LangChain, AI Agents..."
                  className={`flex-1 rounded-2xl border px-4 py-3 text-sm outline-none ${glassBg} ${borderClass} ${textPrimary} placeholder:opacity-40`}
                  disabled={aiTyping}
                />
                <button onClick={handleAssistantSend} disabled={aiTyping} className={`rounded-2xl px-5 py-3 text-sm font-medium ${currentTheme.button} disabled:opacity-40`}>
                  {aiTyping ? "..." : "Send"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Contact ────────────────────────────────────────────────────────────── */}
      <section id="contact" ref={(el) => observe("contact", el)} className={`relative z-10 px-4 sm:px-6 pb-20 sm:pb-24 pt-10 ${revealClass("contact")}`}>
        <div className={`glass mx-auto max-w-7xl rounded-[50px] border p-12 md:p-20 ${glassBg} ${borderClass}`}>
          <div className="text-center mb-12">
            <p className={`mb-6 text-sm uppercase tracking-[0.35em] ${textSecondary}`}>Contact</p>
            <h3 className="text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl">Let's build something unforgettable.</h3>
          </div>

          {/* Availability status card */}
          <div className={`mx-auto mb-10 flex max-w-md items-center justify-center gap-4 rounded-[28px] border px-6 py-4 ${glassBg} ${borderClass}`}>
            <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <div className="text-center">
              <p className="text-sm font-semibold">Currently open to opportunities</p>
              <p className={`text-xs mt-0.5 uppercase tracking-[0.2em] ${textSecondary}`}>Generative AI · LLM Engineering · RAG · Agentic AI</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <a href="mailto:tharagesh.cs@gmail.com" className={`smooth rounded-full px-8 py-4 text-center ${currentTheme.button}`}>tharagesh.cs@gmail.com</a>
            <a href="https://github.com/Tharagesh-2001" target="_blank" rel="noopener noreferrer" className={`smooth rounded-full border px-8 py-4 text-center ${glassBg} ${borderClass}`}>GitHub</a>
            <a href="https://www.linkedin.com/in/tharagesh-c-51a8aa1b0/" target="_blank" rel="noopener noreferrer" className={`smooth rounded-full border px-8 py-4 text-center ${glassBg} ${borderClass}`}>LinkedIn</a>
            <a
              href="/Tharagesh_Resume_Updated.pdf"
              download="Tharagesh_C_Resume.pdf"
              className={`smooth rounded-full border px-8 py-4 flex items-center justify-center gap-2 ${glassBg} ${borderClass}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download CV
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}