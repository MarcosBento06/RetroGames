
import "./HeroBanner.css";

function RetroController() {
  return (
    <svg
      className="hero-controller"
      viewBox="0 0 520 320"
      role="img"
      aria-label="Controle de videogame retrô"
    >
      <g transform="rotate(-9 260 160)">
        {/* Corpo do controle */}
        <path
          d="M100 100 Q115 55 165 65 L355 65 Q405 55 420 100
             L465 230 Q475 270 435 278 L370 280
             Q340 275 315 235 L205 235
             Q180 275 150 280 L85 278
             Q45 270 55 230 Z"
          fill="#171b17"
          stroke="#aaff00"
          strokeWidth="9"
        />

        <path
          d="M112 105 Q125 80 165 83 L355 83 Q395 80 408 105
             L442 225 Q450 255 420 258 L375 258
             Q350 255 325 215 L195 215
             Q170 255 145 258 L100 258
             Q70 255 78 225 Z"
          fill="#303a2c"
        />

        {/* Direcional */}
        <g fill="#aaff00">
          <rect x="135" y="120" width="28" height="100" rx="5" />
          <rect x="99" y="156" width="100" height="28" rx="5" />
        </g>

        {/* Botões de ação */}
        <g fill="#aaff00" stroke="#d5ff72" strokeWidth="3">
          <circle cx="350" cy="130" r="19" />
          <circle cx="397" cy="170" r="19" />
          <circle cx="303" cy="177" r="19" />
          <circle cx="350" cy="215" r="19" />
        </g>

        {/* Botões centrais */}
        <rect x="218" y="150" width="35" height="12" rx="6" fill="#111" />
        <rect x="270" y="150" width="35" height="12" rx="6" fill="#111" />

        {/* Detalhes */}
        <rect x="220" y="90" width="80" height="12" rx="6" fill="#aaff00" opacity=".65" />
        <circle cx="175" cy="95" r="6" fill="#aaff00" />
        <circle cx="345" cy="95" r="6" fill="#aaff00" />
      </g>
    </svg>
  );
}

export default function HeroBanner() {
  return (
    <section className="retro-hero">
      <div className="hero-content">
        <span className="hero-eyebrow">
          <span className="hero-dot" />
          O UNIVERSO DOS JOGOS RETRÔ
        </span>

        <h1>
          Clássicos de ontem,
          <span> diversão de sempre.</span>
        </h1>

        <p>
          Os melhores jogos retrô em um só lugar.
          Reviva grandes momentos dos videogames.
        </p>
        
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="hero-glow" />
        <div className="hero-pixel hero-pixel-one" />
        <div className="hero-pixel hero-pixel-two" />
        <div className="hero-pixel hero-pixel-three" />
        <RetroController />
      </div>
    </section>
  );
}
