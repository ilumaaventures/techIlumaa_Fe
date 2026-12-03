
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { techTracks } from "../techData";

function normalizeTitle(title) {
  if (title === "PRODUCTS & PLATFORM DEVELOPMENT") {
    return "Products & Platform Development";
  }

  return title;
}

export default function TechTabFolder({
  initialTrackId = null,
  showHeader = true,
}) {
  // Technology & Digital Solutions remains open by default
  const defaultTrackId = initialTrackId || techTracks[0]?.id || null;

  const [activeTabId, setActiveTabId] = useState(defaultTrackId);

  const activeIndex = techTracks.findIndex(
    (track) => track.id === activeTabId
  );

  const activeTrack = activeIndex >= 0 ? techTracks[activeIndex] : null;

  // Clicking a card always shows its information.
  // Clicking the same card again will NOT hide the panel.
  const handleToggleTrack = (trackId) => {
    setActiveTabId(trackId);
  };

  const handlePrevTab = () => {
    if (!techTracks.length) return;

    const currentIndex = activeIndex >= 0 ? activeIndex : 0;

    const prevIdx =
      (currentIndex - 1 + techTracks.length) % techTracks.length;

    setActiveTabId(techTracks[prevIdx].id);
  };

  const handleNextTab = () => {
    if (!techTracks.length) return;

    const currentIndex = activeIndex >= 0 ? activeIndex : 0;

    const nextIdx = (currentIndex + 1) % techTracks.length;

    setActiveTabId(techTracks[nextIdx].id);
  };

  return (
    <section className="tech-folder-section tech-tab-folder w-full">
      <div className="tech-tab-folder__inner">
        {showHeader && (
          <div className="tech-tab-folder__header">
            <div className="tech-tab-folder__eyebrow">
              <span className="tech-tab-folder__eyebrow-dot" />
              <span>Technology &amp; Digital Solutions</span>
            </div>

            <h2 className="tech-tab-folder__title">
              Building the <span>Digital Foundation</span> for Modern Businesses
            </h2>

            <p className="tech-tab-folder__description">
              We deliver enterprise-grade technology solutions that enable
              organizations to innovate faster, operate smarter, and scale with
              confidence.
            </p>
          </div>
        )}

        {/* Domain selectors: all categories stay in one horizontal row */}
        <div
          className="tech-tab-folder__tracks"
          aria-label="Technology solution categories"
        >
          {techTracks.map((track) => {
            const isActive = track.id === activeTabId;
            const Icon = track.icon;

            return (
              <button
                key={track.id}
                type="button"
                aria-expanded={isActive}
                aria-controls={`tech-track-panel-${track.id}`}
                onClick={() => handleToggleTrack(track.id)}
                className={`tech-tab-folder__track ${
                  isActive ? "is-active" : ""
                }`}
              >
                <span className="tech-tab-folder__track-icon">
                  <Icon size={19} />
                </span>

                <span className="tech-tab-folder__track-copy">
                  <span className="tech-tab-folder__track-label">
                    {track.tabLabel}
                  </span>
                </span>

                <ChevronDown
                  size={17}
                  className="tech-tab-folder__track-chevron"
                />
              </button>
            );
          })}
        </div>

        {/* Selected category information always remains visible */}
        <AnimatePresence mode="wait">
          {activeTrack && (
            <motion.div
              id={`tech-track-panel-${activeTrack.id}`}
              key={activeTrack.id}
              initial={{ opacity: 0, y: 16, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="tech-tab-folder__panel-wrap"
            >
              <div className="tech-tab-folder__panel">
                <div className="tech-tab-folder__panel-accent" />

                <div className="tech-tab-folder__panel-content">
                  <div className="tech-tab-folder__panel-heading">
                    <div className="tech-tab-folder__panel-title-group">
                      <span className="tech-tab-folder__panel-icon">
                        {(() => {
                          const ActiveIcon = activeTrack.icon;
                          return <ActiveIcon size={21} />;
                        })()}
                      </span>

                      <div>
                        <h3>{normalizeTitle(activeTrack.title)}</h3>
                        <p>{activeTrack.subtitle}</p>
                      </div>
                    </div>

                    <span className="tech-tab-folder__module-count">
                      {activeTrack.items.length} Modules Available
                    </span>
                  </div>

                  {activeTrack.summary && (
                    <p className="tech-tab-folder__summary">
                      {activeTrack.summary}
                    </p>
                  )}

                  <div className="tech-tab-folder__module-heading">
                    {activeTrack.label ||
                      "Specialized Capabilities & Modules"}
                  </div>

                  <div className="tech-tab-folder__modules">
                    {activeTrack.items.map((item, itemIndex) => (
                      <motion.div
                        key={`${activeTrack.id}-${item}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.22,
                          delay: itemIndex * 0.025,
                        }}
                        className="tech-tab-folder__module"
                      >
                        <span className="tech-tab-folder__module-check">
                          <CheckCircle2 size={15} />
                        </span>

                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="tech-tab-folder__navigation">
                    <button type="button" onClick={handlePrevTab}>
                      <ArrowLeft size={15} /> Previous
                    </button>

                    <span>
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(techTracks.length).padStart(2, "0")}
                    </span>

                    <button type="button" onClick={handleNextTab}>
                      Next <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
