import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Users,
  Cog,
  Zap,
  Bot,
  ListChecks,
  Handshake,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    id: "human-centered",
    title: "Human-Centered Innovation",
    titleLines: ["Human-Centered", "Innovation"],
    desc: "Technology built around people, business goals, and real-world outcomes.",
    icon: Users,
    rotY: 28,
    rotZ: 2.5,
    tz: -32,
    ty: 10,
    hoverRotY: 22,
    hoverRotZ: 2.5,
  },
  {
    id: "enterprise-expertise",
    title: "Enterprise Expertise",
    titleLines: ["Enterprise", "Expertise"],
    desc: "Scalable solutions engineered with modern technologies and industry best practices.",
    icon: Cog,
    rotY: 18,
    tz: -14,
    ty: 4,
  },
  {
    id: "future-ready",
    title: "Future-Ready Platforms",
    titleLines: ["Future-Ready", "Platforms"],
    desc: "Architectures designed to evolve with changing business requirements.",
    icon: Zap,
    rotY: 9,
    tz: 0,
    ty: 0,
  },
  {
    id: "ai-intelligence",
    title: "AI-Driven Intelligence",
    titleLines: ["AI-Driven", "Intelligence"],
    desc: "Practical AI solutions that improve efficiency and unlock new business opportunities.",
    icon: Bot,
    rotY: -9,
    tz: 0,
    ty: 0,
  },
  {
    id: "delivery",
    title: "End-to-End Delivery",
    titleLines: ["End-to-End", "Delivery"],
    desc: "From strategy and design to development, deployment, and ongoing optimization.",
    icon: ListChecks,
    rotY: -18,
    tz: -14,
    ty: 4,
  },
  {
    id: "partnership",
    title: "Long-Term Partnership",
    titleLines: ["Long-Term", "Partnership"],
    desc: "We work as an extension of your team, supporting continuous innovation and growth.",
    icon: Handshake,
    rotY: -28,
    tz: -32,
    ty: 10,
    hoverRotY: -22,
  },
];

const WhyChooseSection = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    if (!sectionRef.current) return undefined;

    const section = sectionRef.current;
    let removePointerListeners = () => {};
    const ctx = gsap.context(() => {
      const slots = section.querySelectorAll(".why-card-slot");
      const headers = section.querySelectorAll(".why-header-anim");

      gsap.fromTo(
        slots,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 78%" },
        }
      );

      gsap.fromTo(
        headers,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: { trigger: section, start: "top 82%" },
        }
      );

      const stage = stageRef.current;
      const track = trackRef.current;
      if (stage && track && window.matchMedia("(min-width: 1024px)").matches) {
        const handleMouseMove = (event) => {
          const rect = stage.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          gsap.to(track, {
            rotateY: x * 8,
            rotateX: -y * 3,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto",
            transformPerspective: 1100,
          });
        };
        const handleMouseLeave = () => {
          gsap.to(track, {
            rotateY: 0,
            rotateX: 0,
            duration: 0.7,
            ease: "power3.out",
            overwrite: "auto",
          });
        };
        stage.addEventListener("mousemove", handleMouseMove);
        stage.addEventListener("mouseleave", handleMouseLeave);
        removePointerListeners = () => {
          stage.removeEventListener("mousemove", handleMouseMove);
          stage.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
    }, sectionRef);

    return () => {
      removePointerListeners();
      ctx.revert();
    };
  }, []);

  return (
    <section id="why-choose" className="why-section" ref={sectionRef}>
      {/* Animated background layers; independent from card transforms. */}
      <div className="why-bg-motion" aria-hidden="true">
        <span className="why-bg-orb why-bg-orb-one" />
        <span className="why-bg-orb why-bg-orb-two" />
        <span className="why-bg-orb why-bg-orb-three" />
        <span className="why-bg-grid" />
      </div>
      <div className="why-ambient-glow" aria-hidden="true" />

      <div className="section-inner relative z-10">
        <div className="why-header text-center">
          <p className="why-eyebrow why-header-anim">WHY CHOOSE ILUMAA</p>
          <h2 className="why-title why-header-anim">
            Your Technology Partner
            <br />
            for <span className="why-title-accent">Sustainable Growth</span>
          </h2>
          <p className="why-subtitle why-header-anim">
            More than solutions. A long-term partner for what's next.
          </p>
        </div>

        <div className="why-perspective-stage" ref={stageRef}>
          <div className="why-arc-track" ref={trackRef}>
            {reasons.map((reason, index) => {
              const IconComponent = reason.icon;
              const isHovered = hoveredIdx === index;
              return (
                <div
                  key={reason.id}
                  className="why-card-slot"
                  style={{ zIndex: isHovered ? 20 : reasons.length - index }}
                >
                  <div
                    className={`why-arc-card${isHovered ? " is-hovered" : ""}`}
                    style={{
                      "--base-rot": `${reason.rotY}deg`,
                      "--base-rot-z": `${reason.rotZ || 0}deg`,
                      "--base-tz": `${reason.tz}px`,
                      "--base-ty": `${reason.ty}px`,
                      "--hover-rot": `${reason.hoverRotY !== undefined ? reason.hoverRotY : 0}deg`,
                      "--hover-rot-z": `${reason.hoverRotZ !== undefined ? reason.hoverRotZ : 0}deg`,
                    }}
                    onMouseEnter={() => setHoveredIdx(index)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onTouchStart={() => setHoveredIdx(index)}
                    onTouchEnd={() => setHoveredIdx(null)}
                  >
                    <div className="why-card-top-shine" />
                    <div className="why-icon-pill">
                      <IconComponent className="why-card-icon" />
                    </div>
                    <h3 className="why-card-title">
                      {reason.titleLines.map((line, lineIndex) => (
                        <span key={lineIndex} className="block">{line}</span>
                      ))}
                    </h3>
                    <p className="why-card-desc">{reason.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
export default WhyChooseSection;
