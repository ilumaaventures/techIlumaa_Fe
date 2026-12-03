import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Search,
  Route,
  Palette,
  Code2,
  Rocket,
  TrendingUp,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Discover",
    desc: "Understanding your business, users, objectives, and opportunities.",
    icon: Search,
  },
  {
    num: "02",
    title: "Strategy",
    desc: "Defining the roadmap, technology stack, and implementation plan.",
    icon: Route,
  },
  {
    num: "03",
    title: "Design",
    desc: "Creating intuitive user experiences and premium digital interfaces.",
    icon: Palette,
  },
  {
    num: "04",
    title: "Build",
    desc: "Developing secure, scalable, and high-performance digital platforms.",
    icon: Code2,
  },
  {
    num: "05",
    title: "Deploy",
    desc: "Launching optimized solutions with cloud-native infrastructure.",
    icon: Rocket,
  },
  {
    num: "06",
    title: "Scale",
    desc: "Continuous optimization, innovation, and long-term technology support.",
    icon: TrendingUp,
  },
];

const ProcessSection = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-interactive-layout",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!contentRef.current) return undefined;

    gsap.fromTo(
      contentRef.current,
      { opacity: 0.35, x: 18 },
      {
        opacity: 1,
        x: 0,
        duration: 0.42,
        ease: "power2.out",
        overwrite: true,
      }
    );
  }, [activeStep]);

  const ActiveIcon = steps[activeStep].icon;

  return (
    <section className="process-section" ref={sectionRef}>
      <div className="process-bg-orb process-bg-orb-one" aria-hidden="true" />
      <div className="process-bg-orb process-bg-orb-two" aria-hidden="true" />
      <div className="process-bg-grid" aria-hidden="true" />

      <div className="section-inner process-content-wrap">
        <div className="section-header-center">
          <p className="eyebrow-accent">Our Process</p>

          <h2 className="section-title">
            A Structured Approach
            <br />
            to Digital Innovation
          </h2>
        </div>

        <div className="process-interactive-layout">
          <div
            className="process-step-list"
            role="tablist"
            aria-label="Our process steps"
          >
            {steps.map((step, index) => {
              const StepIcon = step.icon;

              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  id={`process-tab-${step.num}`}
                  aria-selected={activeStep === index}
                  aria-controls="process-step-panel"
                  className={`process-step-option ${
                    activeStep === index ? "is-active" : ""
                  }`}
                  onClick={() => setActiveStep(index)}
                >
                  <span
                    className="process-option-num"
                    aria-hidden="true"
                  >
                    <StepIcon size={20} strokeWidth={1.8} />
                  </span>

                  <span className="process-option-title">
                    {step.title}
                  </span>

                  <span
                    className="process-option-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="process-detail-panel"
            id="process-step-panel"
            role="tabpanel"
            aria-labelledby={`process-tab-${steps[activeStep].num}`}
            ref={contentRef}
          >
            <div className="process-detail-topline">
              <span className="process-detail-label">
                {steps[activeStep].title}
              </span>
            </div>

            <div className="process-detail-mark" aria-hidden="true">
              <ActiveIcon size={82} strokeWidth={1.3} />
            </div>

            <h3 className="process-detail-title">
              {steps[activeStep].title}
            </h3>

            <p className="process-detail-desc">
              {steps[activeStep].desc}
            </p>

            <div className="process-detail-track" aria-hidden="true">
              <span
                style={{
                  width: `${((activeStep + 1) / steps.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;