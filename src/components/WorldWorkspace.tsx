"use client";

import AppIcon from "@/components/AppIcon";
import type { ScenarioSelection } from "@/lib/project";

type WorldWorkspaceProps = {
  selectedScenario: ScenarioSelection | null;
  onChooseScenario: () => void;
};

const mapModes = [
  "POLITICAL",
  "TERRAIN",
  "POPULATION",
  "ECONOMY",
  "INDUSTRY",
  "MILITARY"
];

export default function WorldWorkspace({
  selectedScenario,
  onChooseScenario
}: WorldWorkspaceProps) {
  return (
    <section className="world-workspace">
      <div className="page-heading world-heading">
        <div>
          <span className="section-eyebrow">
            STRATEGIC COMMAND
          </span>

          <h1>World overview</h1>

          <p>
            The map is the centre of your world.
          </p>
        </div>

        <button
          type="button"
          className="secondary-action"
          onClick={onChooseScenario}
        >
          <AppIcon name="plus" size={16} />
          SELECT SCENARIO
        </button>
      </div>

      <div className="world-stat-grid">
        {[
          {
            label: "SIMULATION DATE",
            value: "—",
            icon: "clock" as const
          },
          {
            label: "ACTIVE NATION",
            value: "—",
            icon: "globe" as const
          },
          {
            label: "TREASURY",
            value: "—",
            icon: "chart" as const
          },
          {
            label: "POPULATION",
            value: "—",
            icon: "people" as const
          }
        ].map((stat) => (
          <div className="world-stat-card" key={stat.label}>
            <div className="world-stat-icon">
              <AppIcon name={stat.icon} size={18} />
            </div>

            <div>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          </div>
        ))}
      </div>

      <div className="world-layout">
        <div className="world-map-column">
          <div className="map-workspace-header">
            <div>
              <span className="section-eyebrow">
                CARTOGRAPHIC VIEW
              </span>

              <h2>Global theatre</h2>
            </div>

            <span className="map-coordinates">
              WORLD / 001
            </span>
          </div>

          <div className="map-modes">
            {mapModes.map((mode, index) => (
              <span
                className={
                  index === 0
                    ? "map-mode-chip active"
                    : "map-mode-chip"
                }
                key={mode}
              >
                {mode}
              </span>
            ))}
          </div>

          <div className="world-map-canvas">
            <svg
              className="workspace-map-art"
              viewBox="0 0 900 510"
              role="img"
              aria-label="Illustrative world map without historical country borders"
            >
              <defs>
                <pattern
                  id="workspace-grid"
                  width="36"
                  height="36"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M36 0H0V36"
                    fill="none"
                    stroke="#80909D"
                    strokeWidth=".6"
                    opacity=".17"
                  />
                </pattern>

                <radialGradient id="workspace-light">
                  <stop offset="0%" stopColor="#C6A76B" stopOpacity=".16" />
                  <stop offset="100%" stopColor="#C6A76B" stopOpacity="0" />
                </radialGradient>

                <linearGradient
                  id="workspace-land"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#617A81" />
                  <stop offset="100%" stopColor="#273F52" />
                </linearGradient>
              </defs>

              <rect
                width="900"
                height="510"
                fill="url(#workspace-grid)"
              />

              <ellipse
                cx="450"
                cy="255"
                rx="445"
                ry="250"
                fill="url(#workspace-light)"
              />

              <g
                fill="none"
                stroke="#9AAAB0"
                strokeWidth=".8"
                opacity=".13"
              >
                <ellipse cx="450" cy="255" rx="390" ry="188" />
                <ellipse cx="450" cy="255" rx="285" ry="188" />
                <ellipse cx="450" cy="255" rx="160" ry="188" />
                <path d="M20 255H880M450 12V498" />
              </g>

              <g
                fill="url(#workspace-land)"
                stroke="#A5A992"
                strokeWidth="1.2"
                strokeLinejoin="round"
              >
                <path d="M65 112 104 75 159 67 207 89 228 122 211 145 180 160 164 192 134 198 111 174 80 157Z" />

                <path d="M166 191 190 211 205 242 196 281 214 323 197 360 178 344 163 304 151 268 139 234Z" />

                <path d="M210 334 241 342 266 374 256 421 232 468 214 446 197 410 193 371Z" />

                <path d="M376 120 408 96 449 102 463 123 446 150 423 155 403 174 378 154Z" />

                <path d="M389 178 432 161 468 179 490 224 472 272 453 318 421 345 397 311 379 271 367 222Z" />

                <path d="M454 99 495 72 553 77 585 91 626 81 681 101 727 117 776 150 750 175 705 171 677 194 637 187 610 212 575 195 540 212 519 185 480 175Z" />

                <path d="M594 213 616 223 627 257 609 282 591 254Z" />

                <path d="M651 244 679 255 693 281 679 300 656 291Z" />

                <path d="M705 345 747 329 786 345 804 374 783 402 742 407 708 388Z" />
              </g>

              <g
                fill="none"
                stroke="#D0B477"
                strokeWidth="1.4"
                strokeDasharray="5 8"
                opacity=".55"
              >
                <path d="M185 145Q315 52 414 131" />
                <path d="M414 131Q555 52 700 149" />
                <path d="M414 131Q435 241 598 248" />
              </g>

              <g fill="#D4BA81">
                <circle cx="414" cy="131" r="3" />
                <circle cx="185" cy="145" r="3" />
                <circle cx="700" cy="149" r="3" />
              </g>

              <g
                fill="#E6DDC9"
                opacity=".45"
                fontSize="11"
                letterSpacing="4"
              >
                <text x="104" y="56">NORTH AMERICA</text>
                <text x="210" y="489">SOUTH AMERICA</text>
                <text x="395" y="360">AFRICA</text>
                <text x="411" y="83">EUROPE</text>
                <text x="650" y="60">ASIA</text>
                <text x="724" y="429">OCEANIA</text>
              </g>
            </svg>

            <div className="map-canvas-top">
              <span>GLOBAL THEATRE</span>
              <span>ILLUSTRATIVE MAP</span>
            </div>

            <div className="map-canvas-center">
              <div className="map-empty-symbol">
                <AppIcon name="globe" size={31} />
              </div>

              <strong>
                {selectedScenario
                  ? selectedScenario.title
                  : "YOUR WORLD AWAITS"}
              </strong>

              <p>
                {selectedScenario
                  ? "Your scenario has been selected. Choose a campaign to populate the world."
                  : "Select a historical scenario to begin."}
              </p>

              <button
                type="button"
                className="map-empty-action"
                onClick={onChooseScenario}
              >
                CHOOSE SCENARIO
                <AppIcon name="arrow-right" size={15} />
              </button>
            </div>

            <div className="map-canvas-bottom">
              <span>WORLD PROJECTION</span>
              <span>GLOBAL VIEW</span>
            </div>
          </div>

          <div className="map-caption-row">
            <span>
              <span className="legend-dot" />
              COUNTRY TERRITORY
            </span>

            <span>
              <span className="legend-line" />
              INTERNATIONAL BOUNDARY
            </span>
          </div>
        </div>

        <aside className="world-inspector">
          <div className="inspector-heading">
            <span className="section-eyebrow">
              INTELLIGENCE
            </span>

            <h2>Country overview</h2>
          </div>

          <div className="inspector-empty">
            <div className="inspector-empty-icon">
              <AppIcon name="land" size={27} />
            </div>

            <strong>No country selected</strong>

            <p>
              Country statistics and administration
              details will appear here when a world
              campaign is loaded.
            </p>
          </div>

          <div className="inspector-divider" />

          <div className="inspector-information">
            <div>
              <AppIcon name="people" size={17} />
              <span>Population</span>
              <strong>—</strong>
            </div>

            <div>
              <AppIcon name="building" size={17} />
              <span>Economy</span>
              <strong>—</strong>
            </div>

            <div>
              <AppIcon name="shield" size={17} />
              <span>Military</span>
              <strong>—</strong>
            </div>

            <div>
              <AppIcon name="chart" size={17} />
              <span>Stability</span>
              <strong>—</strong>
            </div>
          </div>

          <div className="inspector-footer">
            <span>SELECT A NATION</span>
            <AppIcon name="arrow-right" size={16} />
          </div>
        </aside>
      </div>

      <div className="world-bottom-panels">
        <section className="world-bottom-card">
          <span className="section-eyebrow">
            WORLD EVENTS
          </span>

          <h3>Historical chronicle</h3>

          <p>
            World events will appear here during
            an active campaign.
          </p>
        </section>

        <section className="world-bottom-card">
          <span className="section-eyebrow">
            COMMAND OVERVIEW
          </span>

          <h3>National administration</h3>

          <p>
            Government, economy, diplomacy and
            military information will be presented
            according to the selected nation.
          </p>
        </section>
      </div>
    </section>
  );
            }
