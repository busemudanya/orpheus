import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, X, ArrowLeft, Star } from 'lucide-react';

// Mock API calls
const generateAffirmations = async (situation, metaphors) => {
  await new Promise(resolve => setTimeout(resolve, 3000));
  return {
    title: "I am confident",
    affirmations: [
      "I appreciate the little things you do for me",
      "You are a force of positivity and strength",
      "You are worthy of all the good things coming your way",
      "You are my anchor. You keep me grounded through the storms.",
      "You are a fantastic leader"
    ]
  };
};

const generateMeditation = async (thought) => {
  await new Promise(resolve => setTimeout(resolve, 3000));
  return {
    title: "Peace and Clarity",
    script: [
      "Let's begin by finding a comfortable position...",
      "Notice the sensation of your breath...",
      "Your thought about feeling lacking is just that - a thought...",
      "You are complete exactly as you are...",
      "Let this truth settle into your being..."
    ]
  };
};

function FloatingCharacter({ src, alt, delay = 0 }) {
  return (
    <div 
      style={{ 
        animation: `float 3s ease-in-out infinite`,
        animationDelay: `${delay}s`
      }}
    >
      <img src={src} alt={alt} style={{ width: '128px', height: 'auto' }} />
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </div>
  );
}

function BreathingAnimation() {
  const [scale, setScale] = useState(1);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setScale(s => s === 1 ? 1.15 : 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div 
        style={{ 
          transform: `scale(${scale})`,
          transition: 'transform 2s ease-in-out'
        }}
      >
        <img 
          src="https://i.imgur.com/8oYJ9kM.png" 
          alt="Breathing character" 
          style={{ width: '160px', height: 'auto' }}
        />
      </div>
    </div>
  );
}

function OrpheusApp() {
  const [screen, setScreen] = useState('welcome');
  const [userName, setUserName] = useState('');
  const [situation, setSituation] = useState('');
  const [metaphors, setMetaphors] = useState('');
  const [thought, setThought] = useState('');
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(600);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [sessionType, setSessionType] = useState('');
  const [rating, setRating] = useState(0);

  const startAffirmations = async () => {
    setLoading(true);
    setSessionType('affirmations');
    const result = await generateAffirmations(situation, metaphors);
    setContent(result);
    setLoading(false);
    setScreen('player');
  };

  const startMeditation = async () => {
    setLoading(true);
    setSessionType('meditation');
    const result = await generateMeditation(thought);
    setContent(result);
    setLoading(false);
    setScreen('player');
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRating = (stars) => {
    setRating(stars);
    setTimeout(() => {
      setScreen('home');
      setSituation('');
      setMetaphors('');
      setThought('');
      setContent(null);
      setRating(0);
    }, 1500);
  };

  const containerStyle = {
    minHeight: '100vh',
    height: '100%',
    color: 'white',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  };

  const buttonStyle = {
    width: '100%',
    backgroundColor: '#3b82f6',
    color: 'white',
    padding: '16px',
    borderRadius: '16px',
    fontSize: '20px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s'
  };

  const inputStyle = {
    width: '100%',
    backgroundColor: 'rgba(79, 70, 229, 0.3)',
    color: 'white',
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid rgba(79, 70, 229, 0.5)',
    fontSize: '16px',
    outline: 'none',
    boxSizing: 'border-box'
  };

  // Welcome Screen
  if (screen === 'welcome') {
    return (
      <div style={{
        minHeight: '100vh',
        height: '100%',
        color: 'white',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        backgroundImage: 'url("https://i.imgur.com/fbzJOtU.png")',
        backgroundColor: '#0f1123',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: '32px', paddingBottom: '80px' }}>
          <div>
            <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '16px' }}>Welcome to Orpheus!</h1>
            <p style={{ fontSize: '18px', color: '#d1d5db', marginBottom: '8px' }}>
              Discover affirmations and meditations tailored just for you.
            </p>
            <p style={{ fontSize: '18px', color: '#d1d5db' }}>
              Let's create your path to calm, clarity, and confidence.
            </p>
          </div>

          <div style={{ position: 'absolute', left: '40px', top: '50%', transform: 'translateY(-50%)' }}>
            <FloatingCharacter 
              src="https://i.imgur.com/S7Y4wsi.png" 
              alt="Blue character"
              delay={1.2}
            />
          </div>
          <div style={{ position: 'absolute', right: '40px', bottom: '200px' }}>
            <FloatingCharacter 
              src="https://i.imgur.com/SycdrUU.png" 
              alt="Pink character"
              delay={1.2}
            />
          </div>

          <div style={{ position: 'fixed', bottom: '24px', left: '24px', right: '24px' }}>
            <button
              onClick={() => setScreen('name')}
              style={buttonStyle}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Name Input Screen
  if (screen === 'name') {
    return (
      <div style={{ ...containerStyle, backgroundColor: '#141529' }}>
        
        <h1 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '32px' }}>What should we call you?</h1>
        
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Type something..."
          style={{
            ...inputStyle,
            marginBottom: '32px'
          }}
        />

        <div style={{ position: 'fixed', bottom: '24px', left: '24px', right: '24px' }}>
          <button
            onClick={() => setScreen('home')}
            disabled={!userName.trim()}
            style={{
              ...buttonStyle,
              backgroundColor: userName.trim() ? '#3b82f6' : '#4b5563',
              cursor: userName.trim() ? 'pointer' : 'not-allowed'
            }}
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  // Home Screen
  if (screen === 'home') {
    return (
      <div style={{ ...containerStyle, backgroundColor: '#141529' }}>
        
        <h1 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '32px' }}>What do you need right now?</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <button
            onClick={() => setScreen('meditation-input')}
            style={{
              width: '100%',
              background: 'linear-gradient(to bottom right, #4338ca, #312e81)',
              padding: '24px',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <span style={{ fontSize: '20px', fontWeight: '600', zIndex: 10, color: 'white' }}>Meditation</span>
            <FloatingCharacter 
              src="https://i.imgur.com/9j3xK8L.png" 
              alt="Meditation character"
              delay={0}
            />
          </button>

          <button
            onClick={() => setScreen('affirmations-situation')}
            style={{
              width: '100%',
              background: 'linear-gradient(to bottom right, #4338ca, #312e81)',
              padding: '24px',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <span style={{ fontSize: '20px', fontWeight: '600', zIndex: 10, color: 'white' }}>Affirmations</span>
            <FloatingCharacter 
              src="https://i.imgur.com/8oYJ9kM.png" 
              alt="Affirmations character"
              delay={1}
            />
          </button>
        </div>
      </div>
    );
  }

  // Meditation Input Screen
  if (screen === 'meditation-input') {
    return (
      <div style={{ ...containerStyle, backgroundColor: '#141529' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
          <button onClick={() => setScreen('home')} style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
            <ArrowLeft size={24} />
          </button>
          <button onClick={() => setScreen('home')} style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
            <X size={24} />
          </button>
        </div>
        
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '32px', lineHeight: '1.3' }}>
          What thought is troubling you right now?
        </h1>
        
        <textarea
          value={thought}
          onChange={(e) => setThought(e.target.value)}
          placeholder="Type something..."
          style={{
            ...inputStyle,
            height: '256px',
            marginBottom: '32px',
            resize: 'none',
            fontFamily: 'inherit'
          }}
        />

        <div style={{ position: 'fixed', bottom: '24px', left: '24px', right: '24px' }}>
          <button
            onClick={startMeditation}
            disabled={!thought.trim()}
            style={{
              ...buttonStyle,
              backgroundColor: thought.trim() ? '#3b82f6' : '#4b5563',
              cursor: thought.trim() ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>✨</span> Create
          </button>
        </div>
      </div>
    );
  }

  // Affirmations Situation Screen
  if (screen === 'affirmations-situation') {
    return (
      <div style={{ ...containerStyle, backgroundColor: '#141529' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
          <button onClick={() => setScreen('home')} style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
            <ArrowLeft size={24} />
          </button>
          <button onClick={() => setScreen('home')} style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
            <X size={24} />
          </button>
        </div>
        
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '32px', lineHeight: '1.3' }}>
          Tell us about the situation in details that you want affirmations.
        </h1>
        
        <textarea
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          placeholder="Type something..."
          style={{
            ...inputStyle,
            height: '256px',
            marginBottom: '32px',
            resize: 'none',
            fontFamily: 'inherit'
          }}
        />

        <div style={{ position: 'fixed', bottom: '24px', left: '24px', right: '24px' }}>
          <button
            onClick={() => setScreen('affirmations-metaphors')}
            disabled={!situation.trim()}
            style={{
              ...buttonStyle,
              backgroundColor: situation.trim() ? '#3b82f6' : '#4b5563',
              cursor: situation.trim() ? 'pointer' : 'not-allowed'
            }}
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  // Affirmations Metaphors Screen
  if (screen === 'affirmations-metaphors') {
    return (
      <div style={{ ...containerStyle, backgroundColor: '#141529' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
          <button onClick={() => setScreen('affirmations-situation')} style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
            <ArrowLeft size={24} />
          </button>
          <button onClick={() => setScreen('home')} style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
            <X size={24} />
          </button>
        </div>
        
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '32px', lineHeight: '1.3' }}>
          Type some words, metaphors that resonate with or sooth you.
        </h1>
        
        <textarea
          value={metaphors}
          onChange={(e) => setMetaphors(e.target.value)}
          placeholder="Type something..."
          style={{
            ...inputStyle,
            height: '256px',
            marginBottom: '32px',
            resize: 'none',
            fontFamily: 'inherit'
          }}
        />

        <div style={{ position: 'fixed', bottom: '24px', left: '24px', right: '24px' }}>
          <button
            onClick={startAffirmations}
            disabled={!metaphors.trim()}
            style={{
              ...buttonStyle,
              backgroundColor: metaphors.trim() ? '#3b82f6' : '#4b5563',
              cursor: metaphors.trim() ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>✨</span> Create
          </button>
        </div>
      </div>
    );
  }

  // Loading Screen
  if (loading) {
    return (
      <div style={{ ...containerStyle, backgroundColor: '#141529', alignItems: 'center', justifyContent: 'center' }}>
        
        <BreathingAnimation />
        
        <p style={{ fontSize: '20px', marginTop: '48px' }}>
          {sessionType === 'affirmations' ? 'Creating affirmation audio' : 'Creating meditation audio'}
        </p>
      </div>
    );
  }

  // Audio Player Screen
  if (screen === 'player' && content) {
    return (
      <div style={{ ...containerStyle, backgroundColor: '#141529' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <button onClick={() => setScreen('rating')} style={{ padding: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
            <ArrowLeft size={24} />
          </button>
          <div style={{ width: '32px' }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: '320px', height: '320px', borderRadius: '50%', overflow: 'hidden', marginBottom: '24px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}>
            <img 
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop" 
              alt="Meditation" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' }}>{content.title}</h2>

          <div style={{ width: '100%', marginBottom: '8px' }}>
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={(e) => setCurrentTime(parseInt(e.target.value))}
              style={{
                width: '100%',
                height: '4px',
                borderRadius: '8px',
                appearance: 'none',
                cursor: 'pointer',
                background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(currentTime/duration)*100}%, #4b5563 ${(currentTime/duration)*100}%, #4b5563 100%)`
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '14px', color: '#9ca3af', marginBottom: '24px' }}>
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
            <button style={{ padding: '12px', background: 'none', border: 'none', cursor: 'pointer', color: 'white', borderRadius: '50%', transition: 'background 0.2s' }}>
              <div style={{ width: '32px', height: '32px', backgroundColor: '#bfdbfe', borderRadius: '50%' }}></div>
            </button>
            <button style={{ padding: '12px', background: 'none', border: 'none', cursor: 'pointer', color: 'white', borderRadius: '50%', transition: 'background 0.2s' }}>
              <SkipBack size={32} />
            </button>
            <button 
              onClick={togglePlayPause}
              style={{ padding: '16px', backgroundColor: '#3b82f6', borderRadius: '50%', border: 'none', cursor: 'pointer', transition: 'background 0.2s' }}
            >
              {isPlaying ? <Pause size={40} fill="white" /> : <Play size={40} fill="white" />}
            </button>
            <button style={{ padding: '12px', background: 'none', border: 'none', cursor: 'pointer', color: 'white', borderRadius: '50%', transition: 'background 0.2s' }}>
              <SkipForward size={32} />
            </button>
            <button 
              onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 1.5 : playbackSpeed === 1.5 ? 2 : 1)}
              style={{ padding: '8px 16px', background: 'none', border: 'none', cursor: 'pointer', color: 'white', borderRadius: '50px', fontSize: '14px', fontWeight: '600', transition: 'background 0.2s' }}
            >
              {playbackSpeed}x
            </button>
          </div>

          <div style={{ width: '100%', backgroundColor: 'rgba(79, 70, 229, 0.2)', borderRadius: '12px', padding: '16px', marginBottom: '24px', maxHeight: '128px', overflowY: 'auto' }}>
            {(sessionType === 'affirmations' ? content.affirmations : content.script).map((line, i) => (
              <p key={i} style={{ fontSize: '14px', color: '#d1d5db', marginBottom: '8px' }}>{line}</p>
            ))}
          </div>

          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button 
              onClick={() => {
                setScreen(sessionType === 'affirmations' ? 'affirmations-metaphors' : 'meditation-input');
              }}
              style={{
                ...buttonStyle,
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <span>✨</span> Change
            </button>
            <button 
              onClick={() => setScreen('rating')}
              style={{
                ...buttonStyle,
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <span>✨</span> Save To Library
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Rating Screen
  if (screen === 'rating') {
    return (
      <div style={{ ...containerStyle, backgroundColor: '#141529', alignItems: 'center', justifyContent: 'center' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ marginBottom: '32px' }}>
            <BreathingAnimation />
          </div>
          <h2 style={{ fontSize: '30px', fontWeight: 'bold', marginBottom: '16px' }}>How helpful was this session?</h2>
          <p style={{ color: '#d1d5db' }}>Your feedback helps us personalize future sessions</p>
        </div>

        <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleRating(star)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.2s', padding: 0 }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <Star
                size={48}
                fill={star <= rating ? '#fbbf24' : 'none'}
                stroke={star <= rating ? '#fbbf24' : '#9ca3af'}
                strokeWidth={2}
              />
            </button>
          ))}
        </div>

        {rating > 0 && (
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#4ade80', fontSize: '20px', marginBottom: '8px' }}>✓ Thank you for your feedback!</p>
            <p style={{ color: '#9ca3af' }}>Redirecting to home...</p>
          </div>
        )}
      </div>
    );
  }

  return null;
}

export default OrpheusApp;