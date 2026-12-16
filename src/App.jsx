
import { useState } from "react";
import "./index.css";

const tulips = [
  {
    x: 105,
    y: 160,
    angle: -20,
    color: "#a64f9e",
    light: "#d58acb",
    message: "I still smile when your name pops up on my phone. You have no idea how much those little moments mean to me. ❤️",
  },
  {
    x: 175,
    y: 120,
    angle: -10,
    color: "#93438f",
    light: "#cb82c4",
    message: "I love sharing even the most random parts of my day with you. Somehow, even the ordinary things feel special when you're part of them.",
  },
  {
    x: 250,
    y: 100,
    angle: 0,
    color: "#a44d9e",
    light: "#d997d2",
    message: "If I had to choose all over again, I'd still choose you. Even with the silly arguments and all our little dramas. 😂💜",
  },
  {
    x: 325,
    y: 125,
    angle: 12,
    color: "#984a99",
    light: "#d28bcf",
    message: "I hope you never question how much you mean to me. I may not always find the perfect words, but I hope my actions show you.",
  },
  {
    x: 395,
    y: 165,
    angle: 22,
    color: "#a957a5",
    light: "#d997d0",
    message: "Your laugh is one of my favourite sounds. I hope life always gives you reasons to smile like that. ❤️",
  },
  {
    x: 155,
    y: 230,
    angle: -10,
    color: "#a24c9c",
    light: "#d28bca",
    message: "I'm proud of you, baby. Even on the days when you feel like you're not doing enough, I see you trying.",
  },
  {
    x: 295,
    y: 220,
    angle: 10,
    color: "#91428f",
    light: "#c97ec2",
    message: "We won't have perfect days all the time, but I'm happy it's you I'm making memories with. 💜",
  },
];

function Tulip({ flower, index, selected, onSelect }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(index);
    }
  };

  return (
    <g
      transform={`translate(${flower.x} ${flower.y}) rotate(${flower.angle})`}
      className={`tulip ${selected ? "selected-tulip" : ""}`}
    >
      {/* Stem */}
      <path
        d="M0 20 C-5 100 8 190 0 300"
        stroke="#527d49"
        strokeWidth="7"
        fill="none"
        strokeLinecap="round"
      />

      {/* Left leaf */}
      <path
        d="M0 175 C-45 115 -100 130 -76 174 C-56 207 -22 199 0 175Z"
        fill="#67955a"
        stroke="#477548"
        strokeWidth="1.5"
      />

      <path
        d="M-2 179 Q-39 155 -76 158"
        fill="none"
        stroke="#a8c58b"
        strokeWidth="2"
        pointerEvents="none"
      />

      {/* Right leaf */}
      <path
        d="M2 225 C50 155 93 170 68 215 C48 245 20 243 2 225Z"
        fill="#54894f"
        stroke="#477548"
        strokeWidth="1.5"
      />

      <path
        d="M5 228 Q39 202 69 191"
        fill="none"
        stroke="#a8c58b"
        strokeWidth="2"
        pointerEvents="none"
      />

      {/* Flower petals - each one can be clicked */}
      <g className="petal-group">
        <path
          className="petal"
          d="M-15 32 C-47 15 -55 -28 -37 -72 C-12 -53 -6 -5 -5 32Z"
          fill={flower.color}
          onClick={() => onSelect(index)}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex="0"
          aria-label={`Left back petal, tulip ${index + 1}`}
        />

        <path
          className="petal"
          d="M10 32 C5 -12 15 -68 36 -85 C58 -49 48 4 24 32Z"
          fill={flower.color}
          onClick={() => onSelect(index)}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex="0"
          aria-label={`Right back petal, tulip ${index + 1}`}
        />

        <path
          className="petal"
          d="M-7 34 C-48 27 -67 -12 -43 -57 C-21 -45 -10 -5 -7 34Z"
          fill={flower.light}
          onClick={() => onSelect(index)}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex="0"
          aria-label={`Left petal, tulip ${index + 1}`}
        />

        <path
          className="petal"
          d="M-13 35 C-26 -13 -20 -81 1 -103 C23 -78 22 -12 11 35Z"
          fill="#dda1d8"
          onClick={() => onSelect(index)}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex="0"
          aria-label={`Centre petal, tulip ${index + 1}`}
        />

        <path
          className="petal"
          d="M7 34 C13 -5 29 -46 51 -59 C72 -15 51 26 7 34Z"
          fill={flower.light}
          onClick={() => onSelect(index)}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex="0"
          aria-label={`Right petal, tulip ${index + 1}`}
        />

        {/* Decorative petal lines */}
        <g pointerEvents="none" opacity=".55">
          <path
            d="M-30 5 Q-28 -25 -23 -43"
            stroke="#f5c9ef"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M1 20 Q8 -25 7 -70"
            stroke="#f5c9ef"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M30 5 Q40 -20 42 -38"
            stroke="#f5c9ef"
            strokeWidth="3"
            fill="none"
          />
        </g>
      </g>

      {/* Selected flower glow */}
      {selected && (
        <ellipse
          cx="0"
          cy="-25"
          rx="58"
          ry="78"
          className="selection-glow"
          pointerEvents="none"
        />
      )}
    </g>
  );
}

function Bouquet({ selected, onSelect }) {
  return (
    <svg
      viewBox="0 0 500 570"
      className="bouquet-svg"
      role="group"
      aria-label="Bouquet of seven purple tulips"
    >
      <defs>
        <linearGradient id="paperBack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffaf4" />
          <stop offset="100%" stopColor="#dfc6d5" />
        </linearGradient>

        <linearGradient id="paperFront" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4ef" />
          <stop offset="100%" stopColor="#d6adbf" />
        </linearGradient>

        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e3b0d7" />
          <stop offset="100%" stopColor="#87518f" />
        </linearGradient>
      </defs>

      {/* Shadow */}
      <ellipse
        cx="250"
        cy="505"
        rx="170"
        ry="20"
        fill="#8e658f"
        opacity=".14"
      />

      {/* Back wrapping paper */}
      <path
        d="M65 300 Q250 375 435 300 L350 520 Q250 570 150 520Z"
        fill="url(#paperBack)"
        stroke="#d8bed0"
        strokeWidth="2"
      />

      {/* Tulips */}
      {tulips.map((flower, index) => (
        <Tulip
          key={index}
          flower={flower}
          index={index}
          selected={selected === index}
          onSelect={onSelect}
        />
      ))}

      {/* Front paper */}
      <path
        d="M65 300 Q150 385 250 400 Q350 385 435 300 L350 520 Q250 570 150 520Z"
        fill="url(#paperFront)"
        stroke="#d3b1c5"
        strokeWidth="2"
      />

      {/* Paper folds */}
      <path
        d="M65 300 L190 500 L150 520"
        fill="none"
        stroke="#fffaf7"
        strokeWidth="4"
      />

      <path
        d="M435 300 L310 500 L350 520"
        fill="none"
        stroke="#c59ab5"
        strokeWidth="4"
        opacity=".65"
      />

      {/* Ribbon tails */}
      <path
        d="M232 425 L150 505 L215 490 L250 435Z"
        fill="#a86c9e"
      />

      <path
        d="M268 425 L350 505 L285 490 L250 435Z"
        fill="#825184"
      />

      {/* Ribbon bow */}
      <path
        d="M242 415 C190 370 166 412 205 439 L250 430Z"
        fill="url(#ribbon)"
        stroke="#89568c"
        strokeWidth="2"
      />

      <path
        d="M258 415 C310 370 334 412 295 439 L250 430Z"
        fill="#c18bb8"
        stroke="#89568c"
        strokeWidth="2"
      />

      <ellipse
        cx="250"
        cy="423"
        rx="17"
        ry="15"
        fill="#e6b8dc"
        stroke="#89568c"
        strokeWidth="2"
      />
    </svg>
  );
}

function FloatingPetals() {
  return (
    <div className="floating-container" aria-hidden="true">
      {Array.from({ length: 20 }, (_, index) => (
        <span
          key={index}
          className="floating-petal"
          style={{
            left: `${(index * 17 + 5) % 100}%`,
            animationDelay: `${index * 0.6}s`,
            animationDuration: `${9 + (index % 5) * 2}s`,
          }}
        >
          {index % 3 === 0 ? "✿" : index % 3 === 1 ? "♥" : "✧"}
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [opened, setOpened] = useState(false);

  return (
    <main className="garden">
      <FloatingPetals />

      <div className="page-content">
        <div className="decorative-stars">✧ ♡ ✧</div>

        <p className="eyebrow">A LITTLE SURPRISE FOR YOU</p>

        <h1 className="main-title">Hey, my love</h1>

        {!opened && (
          <div className="hint-message">
            <span className="hint-emoji">👀💜</span>
            <p>
              So, about that TikTok you sent me this morning... 😂
            </p>
            <p className="hint-small">
              I saw it, baby. I couldn't let that little hint go unnoticed.
            </p>
          </div>
        )}

        <p className="intro">
          I wish I could turn up at your door with a real bouquet.
          Since I can't right now, I made you a little something instead. ❤️
        </p>

        <div className="bouquet-wrapper">
          <div className="bouquet-glow" />
          <Bouquet selected={selected} onSelect={setSelected} />
        </div>

        <div className="flower-note" aria-live="polite">
          {selected === null ? (
            <p>
              Every tulip has something I want to tell you.
              Tap any petal to find out. 💜
            </p>
          ) : (
            <div key={selected} className="note-animation">
              <span className="note-heart">💜</span>
              <p>{tulips[selected].message}</p>
              <small>TULIP {selected + 1} OF 7</small>
            </div>
          )}
        </div>

        {!opened && (
          <button
            className="gift-button"
            onClick={() => setOpened(true)}
          >
            There's a little note for you 💌
          </button>
        )}

        {opened && (
          <section className="love-letter">
            <div className="letter-icon">💌</div>

            <p className="letter-eyebrow">A LITTLE NOTE FROM ME</p>

            <h2>For you, baby</h2>

            <div className="letter-body">
              <p>
                You sent me flowers this morning, and I honestly
                wasn't sure whether you were dropping a hint or
                just sharing a cute TikTok with me. 😂💜
              </p>

              <p>
                Either way, it stayed on my mind. I wish I could
                have shown up with a real bouquet and watched
                your face light up when I handed it to you.
              </p>

              <p>
                Since I couldn't do that today, I made these
                little purple tulips for you. I know they're
                not the real thing, but I hope they still make
                you smile.
              </p>

              <p>
                And honestly, you shouldn't have to hint or
                ask to deserve flowers. You deserve them on
                ordinary days, random mornings and those
                moments when you least expect them.
              </p>

              <p>
                I hope you like your little surprise, baby.
                One day, I want to give you the real bouquet
                and see that smile for myself. ❤️🌷
              </p>
            </div>

            <div className="letter-ending">
              <span>With lots of love,</span>
              <strong>Yours ❤️</strong>
              <div>♡ ✧ ♡</div>
            </div>

            <button
              className="close-letter"
              onClick={() => setOpened(false)}
            >
              Back to my flowers ♡
            </button>
          </section>
        )}

        <footer>MADE WITH LOVE, JUST FOR YOU ♡</footer>
      </div>
    </main>
  );
}
