import React from "react";

const PageNotFound = () => {
  return (
    <div className="not-found-page">
      <style>{`
        .not-found-page {
          --ink: #1d2a24;
          --green: #56a66b;
          --cream: #f7f4ed;
          min-height: 100vh;
          display: grid;
          place-items: center;
          overflow: hidden;
          position: relative;
          box-sizing: border-box;
          padding: 32px 20px;
          background:
            radial-gradient(circle at 12% 18%, rgba(86, 166, 107, .12), transparent 20rem),
            linear-gradient(135deg, #faf9f5 0%, #f1f5ec 100%);
          color: var(--ink);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .not-found-page * { box-sizing: border-box; }

        .orb {
          position: absolute;
          border-radius: 999px;
          filter: blur(1px);
          pointer-events: none;
          animation: float 7s ease-in-out infinite;
        }

        .orb-one {
          width: 260px;
          height: 260px;
          right: -90px;
          top: -100px;
          border: 1px solid rgba(86, 166, 107, .18);
        }

        .orb-two {
          width: 170px;
          height: 170px;
          left: -75px;
          bottom: -55px;
          background: rgba(86, 166, 107, .08);
          animation-delay: -3.5s;
        }

        .not-found-card {
          width: min(680px, 100%);
          min-height: 520px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          position: relative;
          z-index: 1;
          padding: 52px 32px 46px;
          border: 1px solid rgba(29, 42, 36, .08);
          border-radius: 32px;
          background: rgba(255, 255, 255, .72);
          box-shadow: 0 24px 70px rgba(47, 77, 56, .12);
          backdrop-filter: blur(14px);
          animation: card-in .75s cubic-bezier(.2, .8, .2, 1) both;
        }

        .illustration {
          width: 240px;
          height: 180px;
          margin-bottom: 12px;
          filter: drop-shadow(0 16px 14px rgba(62, 99, 73, .12));
        }

        .planet {
          transform-origin: 120px 91px;
          animation: planet-drift 5s ease-in-out infinite;
        }

        .astronaut {
          transform-origin: 164px 82px;
          animation: spin-soft 7s ease-in-out infinite;
        }

        .spark { animation: pulse 2.4s ease-in-out infinite; }
        .spark.two { animation-delay: .8s; }
        .spark.three { animation-delay: 1.6s; }

        .error-code {
          margin: 4px 0 8px;
          font-size: clamp(68px, 12vw, 104px);
          line-height: .9;
          letter-spacing: -.08em;
          font-weight: 800;
          color: var(--green);
        }

        .not-found-card h1 {
          margin: 14px 0 10px;
          font-size: clamp(25px, 5vw, 38px);
          line-height: 1.15;
          letter-spacing: -.03em;
        }

        .not-found-card p {
          max-width: 480px;
          margin: 0;
          color: #6d7771;
          font-size: 16px;
          line-height: 1.7;
        }

        .home-button {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 28px;
          padding: 14px 22px;
          border: 0;
          border-radius: 999px;
          background: var(--ink);
          color: white;
          text-decoration: none;
          font-weight: 700;
          box-shadow: 0 12px 24px rgba(29, 42, 36, .18);
          transition: transform .25s ease, box-shadow .25s ease, background .25s ease;
        }

        .home-button:hover {
          transform: translateY(-3px);
          background: #2d4437;
          box-shadow: 0 16px 28px rgba(29, 42, 36, .22);
        }

        .home-button:active { transform: translateY(-1px); }

        .home-button svg { transition: transform .25s ease; }
        .home-button:hover svg { transform: translateX(-3px); }

        @keyframes card-in {
          from { opacity: 0; transform: translateY(24px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes planet-drift {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-7px) rotate(2deg); }
        }

        @keyframes spin-soft {
          0%, 100% { transform: rotate(-5deg) translateY(0); }
          50% { transform: rotate(5deg) translateY(-4px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(14px); }
        }

        @keyframes pulse {
          0%, 100% { opacity: .25; transform: scale(.8); }
          50% { opacity: 1; transform: scale(1.15); }
        }

        @media (max-width: 600px) {
          .not-found-page { padding: 16px; }
          .not-found-card {
            min-height: calc(100vh - 32px);
            padding: 38px 20px;
            border-radius: 24px;
          }
          .illustration { width: 210px; height: 158px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .not-found-page * { animation: none !important; transition: none !important; }
        }
      `}</style>

      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <main className="not-found-card" aria-labelledby="not-found-title">
        <svg className="illustration" viewBox="0 0 240 180" role="img" aria-label="Lost in space">
          <g fill="none" stroke="#1d2a24" strokeLinecap="round" strokeLinejoin="round">
            <path d="M28 134c35 18 149 21 184-1" stroke="#d8dfd5" strokeWidth="2" strokeDasharray="5 8" />
            <g className="planet">
              <ellipse cx="120" cy="91" rx="76" rx="76" fill="#56a66b" stroke="none" opacity=".14" />
              <circle cx="120" cy="91" r="42" fill="#69b77c" strokeWidth="3" />
              <path d="M91 77c13 7 27 7 41 0M96 104c15-6 31-5 48 2" stroke="#eaf3e9" strokeWidth="4" />
              <ellipse cx="120" cy="91" rx="62" ry="16" transform="rotate(-12 120 91)" stroke="#1d2a24" strokeWidth="3" />
              <path d="M65 83c16-8 31-8 46-2" stroke="#56a66b" strokeWidth="5" />
            </g>

            <g className="astronaut">
              <circle cx="164" cy="69" r="21" fill="#f9faf7" strokeWidth="3" />
              <path d="M154 70c5-10 16-11 22-3" stroke="#56a66b" strokeWidth="4" />
              <circle cx="164" cy="69" r="14" fill="#dbe8dc" stroke="none" />
              <path d="M153 88c9-5 18-5 27 0l8 24c-11 7-31 8-43 0z" fill="#f9faf7" strokeWidth="3" />
              <path d="M148 96l-22 15M181 98l19 14M159 112l-8 23M174 112l10 20" strokeWidth="6" />
              <circle cx="125" cy="112" r="5" fill="#56a66b" stroke="none" />
              <circle cx="201" cy="113" r="5" fill="#56a66b" stroke="none" />
            </g>

            <g fill="#56a66b" stroke="none">
              <circle className="spark" cx="55" cy="54" r="4" />
              <circle className="spark two" cx="194" cy="38" r="3" />
              <circle className="spark three" cx="78" cy="126" r="3" />
            </g>
          </g>
        </svg>

        <div className="error-code">404</div>
        <h1 id="not-found-title">Looks like you're lost</h1>
        <p>The page you're looking for may have moved, changed, or drifted off into another galaxy.</p>

        <a className="home-button" href={"/" }aria-label="Go back to the homepage">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to home
        </a>
      </main>
    </div>
  );
};

export default PageNotFound;
