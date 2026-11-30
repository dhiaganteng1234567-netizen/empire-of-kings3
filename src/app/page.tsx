import BrowserStatus from "@/components/BrowserStatus";

import { PROJECT } from "@/lib/project";

export default function Home() {
  return (
    <main className="app-shell">
      <div
        className="ambient-light ambient-one"
        aria-hidden="true"
      />

      <div
        className="ambient-light ambient-two"
        aria-hidden="true"
      />

      {/* TOP NAVIGATION */}

      <header className="topbar">
        <a
          href="#top"
          className="brand"
          aria-label="Empire of Kings Home"
        >
          <span className="brand-emblem">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="21"
                stroke="currentColor"
                strokeWidth="1"
                opacity=".65"
              />

              <path
                d="M11 31 L16 14 L24 25 L32 14 L37 31 Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              <path
                d="M14 35 H34"
                stroke="currentColor"
                strokeWidth="2"
              />

              <circle
                cx="16"
                cy="14"
                r="2"
                fill="currentColor"
              />

              <circle
                cx="24"
                cy="25"
                r="2"
                fill="currentColor"
              />

              <circle
                cx="32"
                cy="14"
                r="2"
                fill="currentColor"
              />
            </svg>
          </span>

          <span className="brand-words">
            <strong>EMPIRE</strong>
            <span>OF KINGS</span>
          </span>
        </a>

        <div className="topbar-right">
          <span className="topbar-status">
            <span className="status-pulse" />
            OFFLINE-FIRST PROJECT
          </span>

          <span className="topbar-divider" />

          <span className="version-label">
            VER. {PROJECT.version}
          </span>
        </div>
      </header>

      {/* HERO */}

      <section
        className="hero"
        id="top"
      >
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />

            GRAND STRATEGY
            <span className="eyebrow-separator">/</span>
            HISTORICAL SANDBOX
          </div>

          <h1>
            Rewrite the
            <br />

            <em>course of history.</em>
          </h1>

          <p className="hero-description">
            A world shaped by nations, economies,
            governments, diplomacy, and the decisions
            of those who lead them.

            <br />

            <strong>
              History is the starting point.
              Your decisions shape what comes next.
            </strong>
          </p>

          <div className="hero-divider" />

          <div className="hero-facts">
            <div className="hero-fact">
              <span className="fact-number">01</span>

              <div>
                <strong>Offline First</strong>

                <span>
                  Local world simulation
                </span>
              </div>
            </div>

            <div className="hero-fact">
              <span className="fact-number">02</span>

              <div>
                <strong>Historical Scope</strong>

                <span>
                  WWI and WWII
                </span>
              </div>
            </div>

            <div className="hero-fact">
              <span className="fact-number">03</span>

              <div>
                <strong>Alternate History</strong>

                <span>
                  Decisions change outcomes
                </span>
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <a
              href="#project-scope"
              className="text-link"
            >
              EXPLORE PROJECT

              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 10 H16 M10 4 L16 10 L10 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <span className="stage-label">
              STAGE 01 / FOUNDATION
            </span>
          </div>
        </div>

        {/* CONCEPT MAP */}

        <div className="hero-visual">
          <div className="map-frame">
            <div className="map-frame-top">
              <span>
                WORLD THEATRE
              </span>

              <span className="map-reference">
                CONCEPT MAP / 001
              </span>
            </div>

            <div className="map-container">
              <svg
                viewBox="0 0 700 430"
                className="map-art"
                role="img"
                aria-label="Illustrative world map texture for the project identity"
              >
                <defs>
                  <pattern
                    id="mapGrid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M32 0 H0 V32"
                      fill="none"
                      stroke="#8A9BA8"
                      strokeWidth=".5"
                      opacity=".2"
                    />
                  </pattern>

                  <radialGradient id="mapLight">
                    <stop
                      offset="0"
                      stopColor="#B69A63"
                      stopOpacity=".18"
                    />

                    <stop
                      offset="1"
                      stopColor="#B69A63"
                      stopOpacity="0"
                    />
                  </radialGradient>

                  <linearGradient
                    id="landColor"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop
                      offset="0"
                      stopColor="#657B83"
                      stopOpacity=".8"
                    />

                    <stop
                      offset="1"
                      stopColor="#314B5D"
                      stopOpacity=".65"
                    />
                  </linearGradient>
                </defs>

                <rect
                  width="700"
                  height="430"
                  fill="url(#mapGrid)"
                />

                <ellipse
                  cx="350"
                  cy="210"
                  rx="340"
                  ry="240"
                  fill="url(#mapLight)"
                />

                <g
                  fill="none"
                  stroke="#A0AFB5"
                  strokeWidth=".8"
                  opacity=".18"
                >
                  <ellipse
                    cx="350"
                    cy="210"
                    rx="320"
                    ry="155"
                  />

                  <ellipse
                    cx="350"
                    cy="210"
                    rx="250"
                    ry="155"
                  />

                  <ellipse
                    cx="350"
                    cy="210"
                    rx="150"
                    ry="155"
                  />

                  <path d="M30 210 H670" />

                  <path d="M350 15 V405" />
                </g>

                {/* North America */}

                <path
                  d="
                    M64 83
                    L94 59
                    L139 62
                    L158 80
                    L191 83
                    L206 105
                    L190 122
                    L165 130
                    L149 153
                    L128 159
                    L119 185
                    L98 172
                    L85 148
                    L65 131
                    L48 107
                    Z
                  "
                  fill="url(#landColor)"
                  stroke="#A5A888"
                  strokeWidth="1.2"
                />

                <path
                  d="
                    M136 177
                    L156 192
                    L167 219
                    L157 244
                    L170 271
                    L155 307
                    L143 296
                    L135 266
                    L119 246
                    L112 214
                    Z
                  "
                  fill="url(#landColor)"
                  stroke="#A5A888"
                  strokeWidth="1"
                />

                {/* South America */}

                <path
                  d="
                    M181 274
                    L206 281
                    L226 306
                    L220 338
                    L207 361
                    L198 396
                    L181 374
                    L170 341
                    L163 311
                    Z
                  "
                  fill="url(#landColor)"
                  stroke="#A5A888"
                  strokeWidth="1"
                />

                {/* Europe */}

                <path
                  d="
                    M315 111
                    L343 101
                    L361 113
                    L384 110
                    L396 129
                    L384 145
                    L365 141
                    L356 161
                    L333 154
                    L317 168
                    L301 148
                    L285 139
                    L295 120
                    Z
                  "
                  fill="#B99A59"
                  fillOpacity=".64"
                  stroke="#D7BE88"
                  strokeWidth="1.3"
                />

                {/* Africa */}

                <path
                  d="
                    M309 181
                    L340 165
                    L367 173
                    L388 198
                    L379 226
                    L362 250
                    L347 288
                    L326 304
                    L309 279
                    L297 247
                    L287 216
                    L290 194
                    Z
                  "
                  fill="url(#landColor)"
                  stroke="#A5A888"
                  strokeWidth="1"
                />

                {/* Asia */}

                <path
                  d="
                    M389 91
                    L425 70
                    L468 72
                    L495 84
                    L530 79
                    L574 96
                    L618 91
                    L648 115
                    L629 137
                    L596 144
                    L570 168
                    L545 164
                    L520 187
                    L492 177
                    L474 159
                    L449 165
                    L433 150
                    L411 147
                    L395 127
                    Z
                  "
                  fill="url(#landColor)"
                  stroke="#A5A888"
                  strokeWidth="1"
                />

                {/* India and Southeast Asia */}

                <path
                  d="
                    M477 184
                    L495 193
                    L504 220
                    L492 241
                    L480 223
                    L465 204
                    Z
                  "
                  fill="url(#landColor)"
                  stroke="#A5A888"
                  strokeWidth="1"
                />

                <path
                  d="
                    M526 203
                    L550 205
                    L563 221
                    L551 235
                    L529 229
                  "
                  fill="url(#landColor)"
                  stroke="#A5A888"
                  strokeWidth="1"
                />

                {/* Australia */}

                <path
                  d="
                    M553 288
                    L587 276
                    L621 288
                    L631 315
                    L614 335
                    L579 339
                    L553 318
                  "
                  fill="url(#landColor)"
                  stroke="#A5A888"
                  strokeWidth="1"
                />

                {/* Decorative routes */}

                <g
                  fill="none"
                  stroke="#D2B477"
                  strokeWidth="1.2"
                  strokeDasharray="5 7"
                  opacity=".7"
                >
                  <path d="M180 134 Q255 63 345 123" />

                  <path d="M350 129 Q460 75 557 116" />

                  <path d="M350 153 Q390 217 475 212" />
                </g>

                {/* Points */}

                <g>
                  <circle
                    cx="350"
                    cy="128"
                    r="8"
                    fill="#D1B36E"
                    opacity=".2"
                  />

                  <circle
                    cx="350"
                    cy="128"
                    r="3"
                    fill="#E5C986"
                  />

                  <circle
                    cx="475"
                    cy="210"
                    r="3"
                    fill="#E5C986"
                  />

                  <circle
                    cx="180"
                    cy="134"
                    r="3"
                    fill="#E5C986"
                  />
                </g>

                {/* Labels */}

                <g
                  fill="#D4D2C5"
                  fontSize="10"
                  letterSpacing="3"
                  opacity=".6"
                >
                  <text x="328" y="189">
                    AFRICA
                  </text>

                  <text x="515" y="60">
                    ASIA
                  </text>

                  <text x="76" y="49">
                    NORTH AMERICA
                  </text>
                </g>
              </svg>

              <div className="map-overlay-top">
                <span>GLOBAL</span>
                <span>STRATEGIC VIEW</span>
              </div>

              <div className="map-overlay-bottom">
                <span className="map-coordinate">
                  HISTORICAL WORLD
                </span>
              </div>
            </div>

            <div className="map-frame-bottom">
              <div>
                <span className="map-caption-label">
                  PROJECT FOCUS
                </span>

                <strong>
                  GLOBAL HISTORY SIMULATION
                </strong>
              </div>

              <span className="map-era">
                1914 — 1945
              </span>
            </div>
          </div>

          <div className="visual-caption">
            <span className="caption-mark" />

            CONCEPTUAL CARTOGRAPHIC DESIGN
          </div>
        </div>
      </section>

      {/* SCENARIO SCOPE */}

      <section
        className="scope-section"
        id="project-scope"
      >
        <div className="section-label">
          <span>01</span>
          TEMPORARY SCENARIO SCOPE
        </div>

        <div className="scope-heading">
          <div>
            <h2>
              Two eras.
              <br />
              <em>One world to reshape.</em>
            </h2>
          </div>

          <p>
            The first historical content packages
            will focus exclusively on the two World
            Wars. Each scenario will eventually have
            its own historical database and starting
            conditions.
          </p>
        </div>

        <div className="scenario-grid">
          {PROJECT.temporaryScenarioFamilies.map(
            (scenario, index) => (
              <article
                className="scenario-card"
                key={scenario.id}
              >
                <div className="scenario-number">
                  0{index + 1}
                </div>

                <div className="scenario-content">
                  <span className="scenario-kicker">
                    HISTORICAL SCENARIO FAMILY
                  </span>

                  <h3>
                    {scenario.title}
                  </h3>

                  <p>
                    {scenario.id === "world-war-i"
                      ? "A global historical setting focused on the First World War and its political, economic, and territorial changes."
                      : "A global historical setting focused on the Second World War and the transformation of the international order."}
                  </p>

                  <div className="scenario-status">
                    <span className="status-circle pending" />

                    HISTORICAL DATA NOT YET LOADED
                  </div>
                </div>

                <div className="scenario-symbol">
                  {scenario.shortTitle}
                </div>
              </article>
            )
          )}
        </div>
      </section>

      {/* FOUNDATION */}

      <section
        className="foundation-section"
        id="foundation"
      >
        <div className="section-label">
          <span>02</span>
          TECHNICAL FOUNDATION
        </div>

        <div className="foundation-heading">
          <div>
            <h2>
              Built for the
              <br />
              <em>long campaign.</em>
            </h2>

            <p>
              A modular foundation designed for a
              large historical simulation, with
              local storage and offline functionality
              at its core.
            </p>
          </div>

          <div className="foundation-seal">
            <span>PROJECT</span>
            <strong>EOK</strong>
            <span>EST. 0.0.1</span>
          </div>
        </div>

        <BrowserStatus />
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-brand">
          <strong>EMPIRE OF KINGS</strong>

          <span>
            REWRITE THE COURSE OF HISTORY.
          </span>
        </div>

        <div className="footer-center">
          AN ORIGINAL GRAND STRATEGY PROJECT
        </div>

        <div className="footer-version">
          {PROJECT.version}
          <span className="footer-divider">/</span>
          STAGE 01
        </div>
      </footer>
    </main>
  );
            }
