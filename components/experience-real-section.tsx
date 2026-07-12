import type { CSSProperties } from "react";

export function ExperienceRealSection() {
  return (
    <section className="cirus-experience" aria-labelledby="experience-title">
      <div className="cirus-experience__inner">
        <div className="work-heading">
          <span className="eyebrow">EXPERIENCIA REAL</span>
          <h2 id="experience-title">Soluciones que puedo crear para vos</h2>
          <p>
            Webs, tiendas, sistemas y reportes claros para ordenar y hacer crecer
            tu negocio.
          </p>
        </div>

        <div className="experience-grid">
          <article className="work-card">
            <div className="work-visual work-visual-web" aria-hidden="true">
              <div className="work-browser">
                <div className="work-browser-bar">
                  <span />
                  <span />
                  <span />
                  <i />
                </div>
                <div className="work-browser-content">
                  <div className="work-image-panel">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <circle cx="8" cy="10" r="1.6" />
                      <path d="m4.5 17 5-5 3.5 3.5 2.2-2.2 4.3 4.7" />
                    </svg>
                  </div>
                  <div className="work-lines">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="work-primary-pill">
                    <span />
                  </div>
                </div>
              </div>
            </div>
            <h3>P&aacute;gina web</h3>
            <p>Sitios modernos, r&aacute;pidos y pensados para convertir.</p>
          </article>

          <article className="work-card">
            <div className="work-visual work-visual-shop" aria-hidden="true">
              <div className="work-product">
                <div className="work-product-image">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <circle cx="8" cy="10" r="1.6" />
                    <path d="m4.5 17 5-5 3.5 3.5 2.2-2.2 4.3 4.7" />
                  </svg>
                </div>
                <span className="work-product-line wide" />
                <span className="work-product-line" />
                <div className="work-product-actions">
                  <div className="work-qty">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14" />
                    </svg>
                    <span />
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                  <div className="work-add">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="work-cart">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="8" cy="21" r="1" />
                  <circle cx="19" cy="21" r="1" />
                  <path d="M2.05 2.05h2l2.7 12.55a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.95-1.57L20 7H5.12" />
                </svg>
                <span>1</span>
              </div>
            </div>
            <h3>Tienda online</h3>
            <p>Cat&aacute;logo, carrito y pagos en una experiencia simple.</p>
          </article>

          <article className="work-card">
            <div className="work-visual work-visual-systems" aria-hidden="true">
              <div className="work-systems-stage">
              <svg className="work-system-lines" viewBox="0 0 174 116" fill="none">
                <path d="M87 58 L18 22" />
                <path d="M87 58 L156 22" />
                <path d="M87 58 L18 94" />
                <path d="M87 58 L156 94" />
              </svg>
              <span className="work-data-flow flow-a" />
              <span className="work-data-flow flow-b" />
              <span className="work-data-flow flow-c" />
              <span className="work-data-flow flow-d" />

              <div className="work-node node-database">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <ellipse cx="12" cy="5" rx="8" ry="3" />
                  <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
                  <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
                </svg>
              </div>
              <div className="work-node node-users">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="work-node node-server">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="8" rx="2" />
                  <rect x="2" y="13" width="20" height="8" rx="2" />
                  <path d="M6 7h.01M6 17h.01" />
                </svg>
              </div>
              <div className="work-node node-file">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M8 13h8M8 17h5" />
                </svg>
              </div>
              <div className="work-hub">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m21 16-9 5-9-5V8l9-5 9 5v8Z" />
                  <path d="M3.3 7.5 12 12l8.7-4.5M12 22V12" />
                </svg>
              </div>
              </div>
            </div>
            <h3>Sistemas</h3>
            <p>Procesos conectados y soluciones creadas a medida.</p>
          </article>

          <article className="work-card">
            <div className="work-visual work-visual-stats" aria-hidden="true">
              <div className="work-dashboard">
                <div className="work-chart">
                  <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="cirus-stat-area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      className="work-area"
                      d="M0 38 C5 37 19 31 29 31 C38 30 48 36 57 34 C67 32 76 21 86 20 C95 19 105 26 114 26 C124 25 133 16 143 15 C152 13 162 20 171 19 C181 18 195 9 200 7 L200 60 L0 60 Z"
                    />
                    <path
                      className="work-line"
                      d="M0 38 C5 37 19 31 29 31 C38 30 48 36 57 34 C67 32 76 21 86 20 C95 19 105 26 114 26 C124 25 133 16 143 15 C152 13 162 20 171 19 C181 18 195 9 200 7"
                      pathLength="200"
                    />
                  </svg>
                </div>
                <div className="work-bars">
                  <span style={{ "--bar-height": "45%", "--bar-delay": "0ms" } as CSSProperties} />
                  <span style={{ "--bar-height": "62%", "--bar-delay": "90ms" } as CSSProperties} />
                  <span style={{ "--bar-height": "52%", "--bar-delay": "180ms" } as CSSProperties} />
                  <span style={{ "--bar-height": "78%", "--bar-delay": "270ms" } as CSSProperties} />
                  <span style={{ "--bar-height": "68%", "--bar-delay": "360ms" } as CSSProperties} />
                </div>
                <div className="work-donut">
                  <span />
                </div>
              </div>
            </div>
            <h3>Estad&iacute;sticas</h3>
            <p>M&eacute;tricas claras para entender y decidir mejor.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
