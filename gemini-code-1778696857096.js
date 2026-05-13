import React, { useState, useEffect, useMemo } from 'react';

// --- PALETTE ---
const PALETTE = {
  primary: "#222D65", // Deep Navy (Unselected)
  selected: "#8E1838", // Crimson (Selected)
  bg: "#F8F9FA",
  text: "#212529",
  white: "#FFFFFF",
  border: "#DEE2E6"
};

// NOTE: DATA SOURCE [cite: 1, 2, 3]
const ARTWORKS = [
  // Full 250 works would be mapped here from the provided CSV/JSX
  { id: 1, title: "Apollo 11 stones", culture: "Namibia", tags: ["Charcoal on stone", "profile", "portable", "Therianthrope", "Silhouette", "Strict Profile", "Animal-human hybrid", "Shamanistic object"] },
  { id: 2, title: "Great Hall of the Bulls", culture: "Lascaux, France", tags: ["Twisted perspective", "pigment on rock", "Composite View", "Herds of bulls", "hunting magic", "Ritual space", "Paleolithic", "Lascaux"] },
  // ... continuing through 250
];

const IdentifierQuiz = () => {
  const [view, setView] = useState('home'); // home, quiz, study, replay
  const [currentGroup, setCurrentGroup] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [incorrectList, setIncorrectList] = useState([]); // Tracks IDs for Replay Mode
  
  // Logic to determine if we show Image or Text (50/50 split)
  const isImageRound = currentIndex % 2 === 0;

  // Generate 14 options (8 correct + 6 plausible distractors)
  const currentOptions = useMemo(() => {
    const correct = ARTWORKS[currentIndex].tags;
    const allOtherTags = ARTWORKS.filter(a => a.id !== ARTWORKS[currentIndex].id).flatMap(a => a.tags);
    const distractors = [...new Set(allOtherTags)].sort(() => 0.5 - Math.random()).slice(0, 6);
    return [...correct, ...distractors].sort(() => 0.5 - Math.random());
  }, [currentIndex]);

  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else if (selectedTags.length < 8) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const checkAnswer = () => {
    const correctCount = selectedTags.filter(tag => ARTWORKS[currentIndex].tags.includes(tag)).length;
    const incorrectCount = 8 - correctCount;

    if (incorrectCount >= 2) {
      setIncorrectList(prev => [...new Set([...prev, ARTWORKS[currentIndex].id])]);
    }
    
    // Move to next or finish
    if (currentIndex < ARTWORKS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedTags([]);
    } else {
      setView('home');
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: PALETTE.bg, minHeight: '100vh', fontFamily: 'system-ui' }}>
      {/* HEADER SECTION */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1 style={{ color: PALETTE.primary }}>AP Art History Master Quiz</h1>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
          Selected: {selectedTags.length} / 8
        </div>
      </div>

      {view === 'home' && (
        <div style={{ display: 'grid', gap: '15px' }}>
          <button onClick={() => setView('quiz')} style={btnStyle}>Start Quiz Mode (Groups of 25)</button>
          <button onClick={() => setView('study')} style={btnStyle}>Free Study Mode (Flashcards)</button>
          <button onClick={() => setView('replay')} disabled={incorrectList.length === 0} style={btnStyle}>
            Replay Mode ({incorrectList.length} works to review)
          </button>
        </div>
      )}

      {(view === 'quiz' || view === 'replay') && (
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          {/* MEDIA CONTENT */}
          <div style={{ padding: '40px', backgroundColor: '#eee', borderRadius: '12px', marginBottom: '20px' }}>
            {isImageRound ? (
              <div>
                <p>.title}]</p>
                <small>(Image source: Smarthistory/Wikipedia)</small>
              </div>
            ) : (
              <div>
                <h2 style={{ margin: 0 }}>{ARTWORKS[currentIndex].title}</h2>
                <p style={{ color: '#666' }}>{ARTWORKS[currentIndex].culture}</p>
              </div>
            )}
          </div>

          {/* IDENTIFIER BUTTONS */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {currentOptions.map(tag => (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                style={{
                  ...tagBtnStyle,
                  backgroundColor: selectedTags.includes(tag) ? PALETTE.selected : PALETTE.primary
                }}
              >
                {tag}
              </button>
            ))}
          </div>

          <button 
            disabled={selectedTags.length !== 8}
            onClick={checkAnswer}
            style={{ ...btnStyle, marginTop: '30px', width: '100%' }}
          >
            Submit Answer
          </button>
        </div>
      )}
    </div>
  );
};

const btnStyle = {
  padding: '15px 30px',
  backgroundColor: PALETTE.primary,
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '1rem'
};

const tagBtnStyle = {
  padding: '12px',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  transition: '0.2s background-color'
};

export default IdentifierQuiz;