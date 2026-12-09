
import { useState } from 'react'

import { Link } from 'react-router-dom'

import { company, stats } from '../../data/company.js'
import { services } from '../../data/services.js'
import { projects } from '../../data/projects.js'
import { processSteps } from '../../data/technologies.js'

import rackywebImage from '../../assets/rackyweb.jpeg'

import Button from '../../components/Button/Button.jsx'
import Section from '../../components/Section/Section.jsx'
import Counter from '../../components/Counter/Counter.jsx'
import ProjectCard from '../../components/ProjectCard/ProjectCard.jsx'
import ProcessStep from '../../components/ProcessStep/ProcessStep.jsx'
import Modal from '../../components/Modal/Modal.jsx'


function OrbitVisual() {
  return (
    <div className="relative w-full max-w-[560px] aspect-square mx-auto">

      {/* OUTER ORBIT */}
      <div className="absolute inset-[12%] rounded-full border border-white/[0.07]" />

      {/* ELECTRIC ORBIT */}
      <div className="absolute inset-[23%] rounded-full border border-electric-400/20 animate-[spin_18s_linear_infinite]" />

      {/* VIOLET ORBIT */}
      <div className="absolute inset-[34%] rounded-full border border-violet-400/20 animate-[spin_13s_linear_infinite_reverse]" />

      {/* CENTER GLOW */}
      <div className="absolute inset-[43%] rounded-full bg-gradient-to-br from-electric-500 to-violet-500 blur-2xl opacity-30" />

      {/* CENTER LOGO */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-[2rem] border border-white/15 bg-navy-900/90 backdrop-blur-xl shadow-[0_0_100px_rgba(76,141,255,0.2)] flex items-center justify-center">

          <div className="absolute inset-2 rounded-[1.5rem] border border-electric-400/20 pointer-events-none" />

         {/* RACKYWEB IMAGE */}
<div className="relative w-full h-full p-4 flex items-center justify-center bg-slate-900 rounded-[1.8rem] overflow-hidden">

  <div className="rounded-full overflow-hidden">
    <img
      src={rackywebImage}
      alt="Rackyweb Technologies Logo"
      className="w-full h-full object-contain rounded-full"
    />
  </div>

</div>
        </div>
      </div>

      {/* AI ORBIT LABEL */}
      <div className="absolute top-[14%] right-[13%] glass-orbit">
        <span>AI</span>
      </div>

      {/* WEB ORBIT LABEL */}
      <div className="absolute bottom-[19%] left-[10%] glass-orbit">
        <span>WEB</span>
      </div>

      {/* CODE ORBIT LABEL */}
      <div className="absolute bottom-[10%] right-[24%] glass-orbit">
        <span>CODE</span>
      </div>

      {/* FLOATING DOT */}
      <div className="absolute top-[31%] left-[7%] w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(95,240,220,.8)]" />

      {/* FLOATING DOT */}
      <div className="absolute bottom-[30%] right-[7%] w-2 h-2 rounded-full bg-electric-400 shadow-[0_0_18px_rgba(111,163,255,.8)]" />

    </div>
  )
}


function ServicePreview({ service, index, onOpen }) {
  return (
    <Section
      delay={index * 70}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.025] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-electric-400/30 hover:bg-white/[0.045]"
    >

      <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full bg-electric-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative">

        <div className="flex items-start justify-between">

          <span className="font-mono text-xs text-electric-400">
            0{index + 1}
          </span>

          <span className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-ink-500 group-hover:text-electric-400 group-hover:border-electric-400/30 transition-all">
            ↗
          </span>

        </div>

        <div className="mt-12">

          <h3 className="font-display text-xl font-semibold text-ink-50">
            {service.title}
          </h3>

          <p className="text-sm leading-7 text-ink-500 mt-3">
            {service.short}
          </p>

        </div>

        <button
          type="button"
          onClick={() => onOpen(service)}
          className="mt-7 text-xs font-mono uppercase tracking-[0.18em] text-ink-400 hover:text-electric-400 transition-colors"
        >
          Explore service →
        </button>

      </div>

    </Section>
  )
}


export default function Home() {

  const [activeService, setActiveService] = useState(null)

  return (
    <div className="relative overflow-hidden bg-[#040711] text-ink-50">

      {/* =========================
          HERO
      ========================== */}

      <section className="relative min-h-[calc(100vh-80px)] flex items-center bg-[radial-gradient(circle_at_12%_10%,rgba(59,130,246,0.20),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(124,58,237,0.16),transparent_30%),radial-gradient(circle_at_55%_85%,rgba(14,165,233,0.07),transparent_28%),linear-gradient(135deg,#040711_0%,#081020_45%,#060914_100%)]">

        <div className="absolute inset-0 grid-lines opacity-20 pointer-events-none" />

        <div className="absolute -top-48 -left-40 w-[36rem] h-[36rem] rounded-full bg-electric-500/10 blur-[120px] pointer-events-none" />

        <div className="absolute -bottom-48 -right-40 w-[36rem] h-[36rem] rounded-full bg-violet-500/10 blur-[120px] pointer-events-none" />

        <div className="container-page section-pad relative grid lg:grid-cols-[1.05fr_.95fr] gap-12 xl:gap-20 items-center py-20 md:py-28">

          {/* TEXT */}

          <div className="reveal">

            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2">

              <span className="relative flex w-2 h-2">

                <span className="absolute inline-flex w-full h-full rounded-full bg-cyan-400 opacity-60 animate-ping" />

                <span className="relative inline-flex rounded-full w-2 h-2 bg-cyan-400" />

              </span>

              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-400">
                {company.name}
              </span>

            </div>

            <h1 className="font-display font-bold text-[clamp(3.2rem,7vw,6.8rem)] leading-[.92] tracking-[-0.06em] text-ink-50 mt-8 max-w-4xl">

              We build
              <br />

              <span className="gradient-text">
                what comes next.
              </span>

            </h1>

            <p className="text-ink-300 text-base md:text-lg leading-8 mt-8 max-w-xl">
              {company.description}
            </p>

            <p className="text-sm md:text-base leading-7 text-ink-500 mt-4 max-w-xl">

              <span className="text-ink-200">
                Built for impact.
              </span>{' '}

              Designed for growth. We turn ambitious ideas into dependable
              digital products that help businesses move forward.

            </p>

            <div className="flex flex-wrap gap-3 mt-9">

              <Button
                to="/contact"
                variant="primary"
              >
                Start a Project →
              </Button>

              <Button
                to="/projects"
                variant="outline"
              >
                Explore Our Work
              </Button>

            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 mt-9 text-xs text-ink-600">

              <span>
                Web Development
              </span>

              <span>
                Software
              </span>

              <span>
                Artificial Intelligence
              </span>

            </div>

          </div>

          {/* HERO VISUAL */}

          <div
            className="reveal"
            style={{ animationDelay: '160ms' }}
          >
            <OrbitVisual />
          </div>

        </div>

      </section>


      {/* =========================
          COMPANY POSITIONING
      ========================== */}

      <section className="relative border-y border-white/[0.07] bg-[linear-gradient(90deg,#080d19_0%,#101a2d_50%,#080d19_100%)]">

        <div className="container-page section-pad py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <p className="font-display text-sm md:text-base text-ink-300">

            <span className="text-electric-400">
              01
            </span>{' '}
            — Based in Nigeria. Building for the world.

          </p>

          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-600">
            Digital products • intelligent systems • human experiences
          </p>

        </div>

      </section>


      {/* =========================
          STATS
      ========================== */}

      <section className="section-pad py-20 md:py-28 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.08),transparent_38%),linear-gradient(180deg,#060a14_0%,#080d19_50%,#050811_100%)] relative">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.07),transparent_45%)] pointer-events-none" />

        <div className="container-page grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-3xl overflow-hidden border border-white/[0.06]">

          {stats.map((stat) => (

            <div
              key={stat.label}
              className="bg-[#0b1220]/90 px-6 py-8 md:px-8 md:py-10 backdrop-blur-sm"
            >

              <Counter
                value={stat.value}
                suffix={stat.suffix}
              />

              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-600 mt-3">
                {stat.label}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* =========================
          INTRODUCTION
      ========================== */}

      <section className="section-pad py-20 md:py-32 bg-[radial-gradient(circle_at_82%_45%,rgba(59,130,246,0.06),transparent_30%),linear-gradient(180deg,#070b15_0%,#0c1322_52%,#070b14_100%)] border-y border-white/[0.045]">

        <div className="container-page grid lg:grid-cols-[.75fr_1.25fr] gap-12 lg:gap-24">

          <Section>

            <span className="eyebrow">
              The Rackyweb Approach
            </span>

            <h2 className="font-display font-semibold text-3xl md:text-5xl leading-tight tracking-tight text-ink-50 mt-5">
              Not just another software company.
            </h2>

          </Section>

          <Section delay={100}>

            <p className="text-xl md:text-2xl leading-9 text-ink-300">
              We take ideas, problems and opportunities and turn them into
              useful digital products.
            </p>

            <p className="text-ink-500 leading-8 mt-6 max-w-2xl">
              From a business that needs its first serious website to an
              organization that needs custom software or intelligent
              automation, Rackyweb Technologies focuses on technology that
              actually has a purpose.
            </p>

            <p className="text-ink-400 leading-8 mt-5 max-w-2xl">

              <span className="text-ink-200">
                Built with purpose. Delivered with precision.
              </span>{' '}

              Every solution is designed to create real value, strengthen
              your digital presence and give your business room to grow.

            </p>

            <Link
              to="/about"
              className="inline-flex mt-8 font-mono text-xs uppercase tracking-[0.18em] text-electric-400 hover:text-electric-300"
            >
              Discover the company →
            </Link>

          </Section>

        </div>

      </section>


      {/* =========================
          SERVICES
      ========================== */}

      <section className="section-pad py-20 md:py-32 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.10),transparent_30%),linear-gradient(135deg,#0b1222_0%,#101827_52%,#080e1b_100%)] border-y border-white/[0.06]">

        <div className="container-page">

          <Section className="max-w-2xl mb-12">

            <span className="eyebrow">
              Capabilities
            </span>

            <h2 className="font-display font-semibold text-3xl md:text-5xl text-ink-50 mt-5">
              Technology with a reason behind it.
            </h2>

            <p className="text-ink-500 leading-7 mt-5">
              Our work sits where software, design and intelligent technology
              meet.
            </p>

            <p className="text-ink-400 leading-7 mt-4">
              We don't build digital products simply to look good —
              we build them to help your business perform, compete and grow.
            </p>

          </Section>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

            {services.slice(0, 6).map((service, index) => (

              <ServicePreview
                key={service.id || service.title}
                service={service}
                index={index}
                onOpen={setActiveService}
              />

            ))}

          </div>

          <div className="mt-8">

            <Button
              to="/services"
              variant="outline"
            >
              View all services →
            </Button>

          </div>

        </div>

      </section>


      {/* =========================
    DEVELOPER TOOLKIT
========================== */}

<section className="section-pad py-24 md:py-32 bg-[radial-gradient(circle_at_15%_30%,rgba(59,130,246,0.12),transparent_32%),radial-gradient(circle_at_85%_70%,rgba(124,58,237,0.12),transparent_32%),linear-gradient(135deg,#070b15_0%,#0c1322_50%,#050811_100%)] border-y border-white/[0.06]">

  <div className="container-page">

    <Section className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[linear-gradient(135deg,rgba(59,130,246,0.10),rgba(255,255,255,0.025)_48%,rgba(124,58,237,0.10))] p-8 md:p-14">

      <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-electric-500/10 blur-[100px]" />

      <div className="relative grid lg:grid-cols-[1fr_auto] gap-10 items-center">

        <div>

          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric-400">
            Rackyweb Developer Toolkit
          </span>

          <h2 className="font-display font-bold text-3xl md:text-5xl text-ink-50 mt-6 tracking-tight">
            Your Code.
            <br />

            <span className="gradient-text">
              Your Tools. Your Creativity.
            </span>
          </h2>

          <p className="text-ink-400 leading-8 mt-6 max-w-2xl">
            Access free online tools built to make development easier.
            Format JSON, generate QR codes, create secure passwords,
            convert Base64, format HTML and CSS, and work smarter
            with Rackyweb Developer Toolkit.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">

            <Button
              to="/developer-toolkit"
              variant="primary"
            >
              Explore Free Developer Tools →
            </Button>

          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 text-xs text-ink-500">

            <span>Free Online Tools</span>
            <span>Developer Utilities</span>
            <span>No Account Required</span>

          </div>

        </div>

        <div className="hidden md:flex w-40 h-40 lg:w-48 lg:h-48 rounded-[2rem] border border-white/10 bg-navy-950/70 backdrop-blur-xl items-center justify-center">

          <div className="text-center">

            <span className="block font-mono text-5xl font-bold gradient-text">
              {"</>"}
            </span>

            <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-ink-500 mt-3">
              Developer Tools
            </span>

          </div>

        </div>

      </div>

    </Section>

  </div>

</section>


      {/* =========================
          FOUNDER
      ========================== */}

      <section className="section-pad py-24 md:py-36 bg-[radial-gradient(circle_at_15%_50%,rgba(37,99,235,0.07),transparent_28%),radial-gradient(circle_at_85%_50%,rgba(124,58,237,0.06),transparent_28%),linear-gradient(180deg,#070b14_0%,#0d1322_50%,#070a12_100%)]">

        <div className="container-page">

          <Section className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[linear-gradient(135deg,rgba(59,130,246,0.08),rgba(255,255,255,0.025)_48%,rgba(124,58,237,0.07))] p-8 md:p-14">

            <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-violet-500/10 blur-[100px]" />

            <div className="relative grid md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">

              <div className="w-28 h-28 md:w-36 md:h-36 rounded-[2rem] border border-white/10 bg-gradient-to-br from-electric-500/20 via-violet-500/15 to-transparent flex items-center justify-center">

                <span className="font-display text-5xl md:text-6xl font-bold gradient-text">
                  EP
                </span>

              </div>

              <div>

                <span className="eyebrow">
                  Founder
                </span>

                <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink-50 mt-3">
                  Edward Prince Akachukwu
                </h2>

                <p className="text-electric-400 font-mono text-xs uppercase tracking-[0.15em] mt-2">
                  Founder & Technology Developer
                </p>

                <p className="text-ink-400 leading-7 mt-5 max-w-3xl">
                  Rackyweb Technologies was founded with a simple ambition:
                  build technology that solves real problems and make those
                  solutions accessible beyond borders.
                </p>

                <div className="flex flex-wrap gap-3 mt-7">

                  <Button
                    href={company.portfolio}
                    variant="outline"
                  >
                    View Founder Portfolio
                  </Button>

                  <Button
                    href={company.whatsapp}
                    variant="primary"
                  >
                    Talk to Rackyweb
                  </Button>

                </div>

              </div>

            </div>

          </Section>

        </div>

      </section>


      {/* =========================
          PROJECTS & PORTFOLIO
      ========================== */}

      <section className="section-pad py-20 md:py-32 bg-[radial-gradient(circle_at_50%_15%,rgba(59,130,246,0.055),transparent_30%),linear-gradient(180deg,#060a12_0%,#090e19_50%,#050811_100%)] border-y border-white/[0.045]">

        <div className="container-page">

          <Section className="max-w-3xl mb-14">

            <span className="eyebrow">
              What We've Built
            </span>

            <h2 className="font-display font-semibold text-3xl md:text-5xl lg:text-6xl text-ink-50 mt-5 tracking-tight">

              Real work.
              <br />

              <span className="gradient-text">
                Real things we've built.
              </span>

            </h2>

            <p className="text-ink-500 leading-8 mt-6 max-w-2xl">
              Explore Rackyweb Technologies projects, digital products and
              selected work from our founder and development journey.
            </p>

          </Section>


          {/* FOUNDER PORTFOLIO */}

          <Section className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[linear-gradient(135deg,rgba(59,130,246,0.10),rgba(255,255,255,0.025)_48%,rgba(124,58,237,0.08))] p-8 md:p-12 mb-6">

            <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-electric-500/10 blur-[100px]" />

            <div className="relative grid lg:grid-cols-[1fr_auto] gap-10 items-center">

              <div>

                <div className="flex items-center gap-3">

                  <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(95,240,220,.7)]" />

                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric-400">
                    Founder Portfolio
                  </span>

                </div>

                <h3 className="font-display font-semibold text-3xl md:text-4xl text-ink-50 mt-6">
                  Edward Prince Akachukwu
                </h3>

                <p className="text-electric-400 font-mono text-xs uppercase tracking-[0.16em] mt-3">
                  Founder • Developer • Technology Builder
                </p>

                <p className="text-ink-400 leading-8 mt-6 max-w-2xl">
                  Explore the personal portfolio of Rackyweb Technologies'
                  founder, including his development journey, technical
                  skills, projects, experiments and technology work.
                </p>

                <div className="flex flex-wrap gap-3 mt-8">

                  <Button
                    href="https://rackyweb-web.github.io/Edward-portfolio/"
                    variant="primary"
                  >
                    View Portfolio →
                  </Button>

                </div>

              </div>

              <div className="hidden md:flex w-40 h-40 lg:w-48 lg:h-48 rounded-[2rem] border border-white/10 bg-navy-950/70 backdrop-blur-xl items-center justify-center">

                <div className="text-center">

                  <span className="block font-display text-6xl font-bold gradient-text">
                    EP
                  </span>

                  <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-ink-600 mt-2">
                    Portfolio
                  </span>

                </div>

              </div>

            </div>

          </Section>


          {/* RACKYWEB PROJECTS */}

          <div className="grid md:grid-cols-2 gap-6">

            {projects
              .filter((project) => !project.placeholder)
              .slice(0, 6)
              .map((project, index) => (

                <Section
                  key={project.id || project.title}
                  delay={index * 80}
                >

                  <ProjectCard
                    project={project}
                  />

                </Section>

              ))}

          </div>


          {/* NO PROJECTS FALLBACK */}

          {projects.filter((project) => !project.placeholder).length === 0 && (

            <div className="rounded-[2rem] border border-dashed border-white/10 bg-white/[0.015] py-20 px-6 text-center">

              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-600">
                works and projects released
              </span>

              <p className="text-ink-400 mt-4 max-w-lg mx-auto leading-7">
                We're continuously building new websites, software and
                technology projects.
              </p>

            </div>

          )}


          {/* VIEW ALL WORK */}

          <Section className="mt-10 flex flex-wrap gap-3">

            <Button
              to="/projects"
              variant="outline"
            >
              Explore Rackyweb Projects →
            </Button>

            <Button
              href="https://rackyweb-web.github.io/Edward-portfolio/"
              variant="ghost"
            >
              Visit Full Portfolio →
            </Button>

          </Section>

        </div>

      </section>


      {/* =========================
          PROCESS
      ========================== */}

      <section className="section-pad py-20 md:py-32 bg-[radial-gradient(circle_at_90%_10%,rgba(91,33,182,0.14),transparent_28%),linear-gradient(135deg,#0b1325_0%,#10192b_50%,#0a101e_100%)] border-y border-white/[0.07]">

        <div className="container-page">

          <Section className="max-w-xl mb-12">

            <span className="eyebrow">
              How We Work
            </span>

            <h2 className="font-display font-semibold text-3xl md:text-5xl text-ink-50 mt-5">
              From idea to something real.
            </h2>

            <p className="text-ink-400 leading-7 mt-5">
              A clear process. Thoughtful execution. Technology built around
              what your business actually needs.
            </p>

          </Section>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            {processSteps.slice(0, 4).map((step, index) => (

              <Section
                key={step.id || index}
                delay={index * 80}
              >

                <ProcessStep
                  step={step}
                  index={index}
                />

              </Section>

            ))}

          </div>

        </div>

      </section>


      {/* =========================
          FINAL CTA
      ========================== */}

      <section className="section-pad py-28 md:py-40 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.16),transparent_32%),radial-gradient(circle_at_78%_20%,rgba(124,58,237,0.12),transparent_28%),linear-gradient(135deg,#050711_0%,#090e1b_50%,#05060d_100%)] border-t border-white/[0.06]">

        <div className="container-page text-center">

          <Section>

            <span className="eyebrow">
              Start Something
            </span>

            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl tracking-[-0.04em] text-ink-50 mt-5">

              Have an idea?
              <br />

              <span className="gradient-text">
                Let's build it.
              </span>

            </h2>

            <p className="text-ink-500 max-w-xl mx-auto leading-7 mt-6">
              Tell us what you're trying to create, improve or automate.
              We'll help turn the idea into a practical digital solution
              built for real-world results.
            </p>

            <div className="flex justify-center flex-wrap gap-3 mt-9">

              <Button
                to="/contact"
                variant="primary"
              >
                Start a Project →
              </Button>

              <Button
                href={company.whatsapp}
                variant="outline"
              >
                WhatsApp Us
              </Button>

            </div>

          </Section>

        </div>

      </section>


      {/* =========================
          SERVICE MODAL
      ========================== */}

      <Modal
        open={!!activeService}
        onClose={() => setActiveService(null)}
      >

        {activeService && (

          <div>

            <span className="eyebrow">
              Service
            </span>

            <h3 className="font-display font-semibold text-2xl text-ink-50 mt-3">
              {activeService.title}
            </h3>

            <p className="text-ink-400 leading-7 mt-5">
              {activeService.details || activeService.short}
            </p>

            <Button
              to="/contact"
              variant="primary"
              className="mt-7"
            >
              Discuss This Service →
            </Button>

          </div>

        )}

      </Modal>

    </div>
  )
}
