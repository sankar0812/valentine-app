import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const [stage, setStage] = useState('intro'); // intro, question, accepted, journey
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonMessage, setNoButtonMessage] = useState('');
  const [noHoverCount, setNoHoverCount] = useState(0);
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [particles, setParticles] = useState([]);
  const [showMemories, setShowMemories] = useState(false);
  const [currentMemory, setCurrentMemory] = useState(0);
  const [heartsCollected, setHeartsCollected] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const canvasRef = useRef(null);
  const audioRef = useRef(null);

  // Memories/moments to display
  const memories = [
    {
      emoji: '🌟',
      title: 'First Meet',
      text: 'The day our story began...',
      color: '#FFD700'
    },
    {
      emoji: '😊',
      title: 'First Smile',
      text: 'When you smiled, my world lit up',
      color: '#FF6B9D'
    },
    {
      emoji: '💬',
      title: 'Endless Talks',
      text: 'Hours felt like minutes with you',
      color: '#87CEEB'
    },
    {
      emoji: '🎵',
      title: 'Our Song',
      text: 'Every beat reminds me of us',
      color: '#DDA0DD'
    },
    {
      emoji: '🌙',
      title: 'Late Nights',
      text: 'Talking under the stars',
      color: '#4169E1'
    },
    {
      emoji: '💝',
      title: 'This Moment',
      text: 'Will you make it perfect?',
      color: '#FF1493'
    }
  ];

  const noMessages = [
    "Wait wait wait! (Monkey sad) 🐵💔",
    "Eruma is crying now 😢",
    "My heart is breaking... 💔",
    "Please don't do this! 🥺",
    "Think about all our moments! 💭",
    "You're making Monkey cry! 😭",
    "Eruma won't forgive you 💔",
    "My tears are real! 😢",
    "Last chance to change your mind! 🥺",
    "Why you do this to me? 💔"
  ];

  // Initialize canvas particles
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const particlesArray = [];
      const numberOfParticles = 100;

      class Particle {
        constructor() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.size = Math.random() * 3 + 1;
          this.speedX = Math.random() * 1 - 0.5;
          this.speedY = Math.random() * 1 - 0.5;
          this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
          this.x += this.speedX;
          this.y += this.speedY;

          if (this.x > canvas.width) this.x = 0;
          if (this.x < 0) this.x = canvas.width;
          if (this.y > canvas.height) this.y = 0;
          if (this.y < 0) this.y = canvas.height;
        }

        draw() {
          ctx.fillStyle = `rgba(255, 182, 193, ${this.opacity})`;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }

      function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particlesArray.forEach(particle => {
          particle.update();
          particle.draw();
        });
        requestAnimationFrame(animate);
      }

      animate();
    }
  }, []);

  // Create floating hearts periodically
  useEffect(() => {
    const interval = setInterval(() => {
      if (stage === 'question' || stage === 'accepted') {
        const newHeart = {
          id: Date.now(),
          x: Math.random() * window.innerWidth,
          emoji: ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)]
        };
        setFloatingHearts(prev => [...prev, newHeart]);
        
        setTimeout(() => {
          setFloatingHearts(prev => prev.filter(h => h.id !== newHeart.id));
        }, 4000);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [stage]);

  const handleNoHover = () => {
    const maxX = window.innerWidth - 250;
    const maxY = window.innerHeight - 250;
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;
    
    setNoButtonPosition({ x: randomX, y: randomY });
    setNoButtonMessage(noMessages[noHoverCount % noMessages.length]);
    setNoHoverCount(prev => prev + 1);
    setYesButtonSize(prev => Math.min(prev + 0.2, 3));

    // Shake screen effect
    document.body.style.animation = 'shake 0.5s';
    setTimeout(() => {
      document.body.style.animation = '';
    }, 500);
  };

  const handleYesClick = () => {
    setStage('accepted');
    createFireworks();
    createConfetti();
    
    // Play celebration sound (optional)
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  };

  const createFireworks = () => {
    const fireworksContainer = document.createElement('div');
    fireworksContainer.className = 'fireworks-container';
    document.body.appendChild(fireworksContainer);

    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.left = Math.random() * 100 + '%';
        firework.style.top = Math.random() * 50 + 25 + '%';
        fireworksContainer.appendChild(firework);

        setTimeout(() => firework.remove(), 1500);
      }, i * 300);
    }

    setTimeout(() => fireworksContainer.remove(), 3000);
  };

  const createConfetti = () => {
    const colors = ['#f43f5e', '#ec4899', '#f472b6', '#fda4af', '#fecdd3', '#FFD700', '#87CEEB'];
    const shapes = ['circle', 'square', 'triangle'];
    
    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.className = `confetti confetti-${shapes[Math.floor(Math.random() * shapes.length)]}`;
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 6000);
      }, i * 30);
    }
  };

  const startExperience = () => {
    setStage('question');
  };

  const showOurJourney = () => {
    setShowMemories(true);
    setCurrentMemory(0);
  };

  const nextMemory = () => {
    if (currentMemory < memories.length - 1) {
      setCurrentMemory(prev => prev + 1);
    } else {
      setShowMemories(false);
      setStage('journey');
    }
  };

  const collectHeart = (heartId) => {
    setFloatingHearts(prev => prev.filter(h => h.id !== heartId));
    setHeartsCollected(prev => prev + 1);
  };

  return (
    <div className="app">
      <canvas ref={canvasRef} className="particle-canvas"></canvas>
      
      {/* Floating hearts that can be collected */}
      {floatingHearts.map(heart => (
        <motion.div
          key={heart.id}
          className="floating-heart-interactive"
          style={{ left: heart.x }}
          initial={{ y: window.innerHeight, opacity: 0, rotate: 0 }}
          animate={{ 
            y: -100, 
            opacity: [0, 1, 1, 0],
            rotate: 360
          }}
          transition={{ duration: 4, ease: "easeOut" }}
          onClick={() => collectHeart(heart.id)}
        >
          {heart.emoji}
        </motion.div>
      ))}

      {/* Hearts collected counter */}
      {heartsCollected > 0 && (
        <motion.div 
          className="hearts-counter"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
        >
          💝 {heartsCollected}
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {/* INTRO STAGE */}
        {stage === 'intro' && (
          <motion.div
            key="intro"
            className="intro-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="intro-content"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="envelope"
                animate={{ 
                  rotateY: [0, 180, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                💌
              </motion.div>
              
              <motion.h1 
                className="intro-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                Dear Madhu,
              </motion.h1>
              
              <motion.p 
                className="intro-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                I have something special to ask you...
              </motion.p>

              <motion.p 
                className="intro-subtext"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                A question that's been dancing in my heart 💫
              </motion.p>

              <motion.button
                className="intro-button"
                onClick={startExperience}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, -5, 0] }}
                whileTap={{ scale: 0.95 }}
              >
                Open The Letter 💝
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* MEMORIES OVERLAY */}
        {showMemories && (
          <motion.div
            className="memories-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="memory-card"
              key={currentMemory}
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 20 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{ borderColor: memories[currentMemory].color }}
            >
              <motion.div
                className="memory-emoji"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {memories[currentMemory].emoji}
              </motion.div>
              
              <h2 className="memory-title">{memories[currentMemory].title}</h2>
              <p className="memory-text">{memories[currentMemory].text}</p>
              
              <motion.button
                className="memory-next-button"
                onClick={nextMemory}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {currentMemory === memories.length - 1 ? 'Continue 💕' : 'Next Memory →'}
              </motion.button>

              <div className="memory-progress">
                {memories.map((_, index) => (
                  <div
                    key={index}
                    className={`progress-dot ${index === currentMemory ? 'active' : ''} ${index < currentMemory ? 'completed' : ''}`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* QUESTION STAGE */}
        {stage === 'question' && (
          <motion.div
            key="question"
            className="card"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20 
            }}
          >
            {/* Glowing heart background */}
            <motion.div
              className="glow-heart"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              ❤️
            </motion.div>

            <motion.div 
              className="question-header"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                className="heart-ring"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                💕💖💗💝💕💖💗💝
              </motion.div>
              
              <h1 className="title">
                <span className="madhu-name">Madhu</span>,
              </h1>
            </motion.div>
            
            <motion.h2 
              className="question"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              Will you be my
              <motion.span 
                className="valentine-text"
                animate={{ 
                  color: ['#FF1493', '#FF69B4', '#FF1493'],
                  textShadow: [
                    '0 0 10px #FF1493',
                    '0 0 20px #FF69B4',
                    '0 0 10px #FF1493'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Valentine
              </motion.span>
              ? 💝
            </motion.h2>
            
            <motion.p 
              className="subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              🐵 Monkey and Eruma are waiting... 💕
              <br />
              <span style={{ fontSize: '0.9em', opacity: 0.8 }}>
                (Hint: The "No" button is quite playful 😉)
              </span>
            </motion.p>

            <motion.button
              className="memories-trigger"
              onClick={showOurJourney}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              transition={{ delay: 1 }}
            >
              ✨ Remember Our Journey
            </motion.button>

            <div className="buttons-container">
              <motion.button
                className="yes-button"
                onClick={handleYesClick}
                style={{ 
                  transform: `scale(${yesButtonSize})`,
                  transition: 'transform 0.3s ease'
                }}
                whileHover={{ 
                  scale: yesButtonSize * 1.15,
                  boxShadow: '0 0 30px rgba(255, 20, 147, 0.6)'
                }}
                whileTap={{ scale: yesButtonSize * 0.95 }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
              >
                <motion.span
                  animate={{
                    textShadow: [
                      '0 0 5px #fff',
                      '0 0 15px #fff',
                      '0 0 5px #fff'
                    ]
                  }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  YES! 💕
                </motion.span>
                <motion.span
                  className="heart-pulse"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity 
                  }}
                >
                  ❤️
                </motion.span>
              </motion.button>

              <motion.div
                className="no-button-wrapper"
                initial={{ opacity: 0, x: 50 }}
                animate={{
                  opacity: 1,
                  x: noButtonPosition.x,
                  y: noButtonPosition.y,
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 20,
                  opacity: { delay: 0.9, duration: 0.5 }
                }}
              >
                <button
                  className="no-button"
                  onMouseEnter={handleNoHover}
                  onClick={handleNoHover}
                  onTouchStart={handleNoHover}
                >
                  <span>NO</span>
                  <span className="no-emoji">😢</span>
                </button>
                
                <AnimatePresence>
                  {noButtonMessage && (
                    <motion.div
                      className="no-message"
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                    >
                      {noButtonMessage}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {noHoverCount > 0 && (
              <motion.div
                className="hint-message"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Tries to say no: {noHoverCount} 😅
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ACCEPTED STAGE */}
        {stage === 'accepted' && (
          <motion.div
            key="accepted"
            className="celebration-card"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 200, 
              damping: 15 
            }}
          >
            {/* Orbiting hearts */}
            <motion.div className="orbit-container">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((degree, index) => (
                <motion.div
                  key={index}
                  className="orbit-heart"
                  style={{
                    '--degree': `${degree}deg`,
                  }}
                  animate={{
                    rotate: 360
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                    delay: index * 0.2
                  }}
                >
                  {['❤️', '💕', '💖', '💗', '💝', '💓', '💞', '💘'][index]}
                </motion.div>
              ))}
            </motion.div>

            <motion.h1 
              className="celebration-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.span
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              >
                🎉
              </motion.span>
              {' '}YAAAAY!!!{' '}
              <motion.span
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, -10, 10, 0]
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatDelay: 1,
                  delay: 0.2
                }}
              >
                🎉
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="celebration-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Best decision EVER made! 💯
            </motion.p>

            <motion.div 
              className="couple-scene"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: 0.7,
                type: "spring",
                stiffness: 200,
                damping: 10
              }}
            >
              <motion.div
                className="couple-container"
                animate={{ 
                  y: [0, -15, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                {/* Monkey */}
                <motion.div
                  className="monkey"
                  animate={{
                    rotate: [0, -5, 5, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="emoji-char">🐵</div>
                  <div className="char-label">Monkey</div>
                </motion.div>

                {/* Connecting heart */}
                <motion.div
                  className="connecting-heart"
                  animate={{
                    scale: [1, 1.5, 1],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  💕
                </motion.div>

                {/* Eruma */}
                <motion.div
                  className="eruma"
                  animate={{
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  <div className="emoji-char">🦌</div>
                  <div className="char-label">Eruma</div>
                </motion.div>
              </motion.div>
              
              {/* Hearts raining from above */}
              <motion.div
                className="heart-rain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="rain-heart"
                    style={{
                      left: `${10 + i * 10}%`,
                    }}
                    animate={{
                      y: [-20, 400],
                      opacity: [0, 1, 0],
                      rotate: [0, 360]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "linear"
                    }}
                  >
                    {['❤️', '💕', '💖'][i % 3]}
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="love-messages"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <motion.p 
                className="love-message"
                animate={{
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                I love you so much! ❤️
              </motion.p>
              
              <motion.p
                className="love-submessage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                You make every day special 💫
              </motion.p>

              <motion.p
                className="love-submessage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
              >
                Forever grateful you said YES! 🌟
              </motion.p>
            </motion.div>

            <motion.button
              className="celebrate-more-button"
              onClick={() => setStage('journey')}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 }}
              whileHover={{ scale: 1.1, rotate: [0, -3, 3, 0] }}
              whileTap={{ scale: 0.95 }}
            >
              Our Journey Continues 💝
            </motion.button>
          </motion.div>
        )}

        {/* JOURNEY/FUTURE STAGE */}
        {stage === 'journey' && (
          <motion.div
            key="journey"
            className="journey-card"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.h1
              className="journey-title"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              Our Beautiful Journey 🌈
            </motion.h1>

            <div className="timeline">
              <motion.div 
                className="timeline-item"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="timeline-icon">📅</div>
                <h3>Today</h3>
                <p>You said YES! The best Valentine's Day ever! 💕</p>
              </motion.div>

              <motion.div 
                className="timeline-item"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="timeline-icon">🌸</div>
                <h3>Tomorrow</h3>
                <p>More adventures, more laughs, more memories together</p>
              </motion.div>

              <motion.div 
                className="timeline-item"
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                <div className="timeline-icon">✨</div>
                <h3>Forever</h3>
                <p>Creating our own love story, one day at a time 💫</p>
              </motion.div>
            </div>

            <motion.div
              className="journey-footer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <p className="journey-quote">
                "Every love story is beautiful, but ours is my favorite" 💝
              </p>
              
              <motion.button
                className="restart-button"
                onClick={() => {
                  setStage('intro');
                  setNoHoverCount(0);
                  setYesButtonSize(1);
                  setNoButtonPosition({ x: 0, y: 0 });
                  setHeartsCollected(0);
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                Experience Again 🔄
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden audio element for optional sound */}
      <audio ref={audioRef} src="https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3" />
    </div>
  );
}

export default App;