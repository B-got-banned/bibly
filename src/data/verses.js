// OWNER: Daniel. This file IS our "database". Add as many verses as you can (aim 20+).
// Each verse: { id, text, reference, needs: [need ids from needs.js], reflection: [paragraphs] }
export const VERSES = [
  {
    id: 'psalm-46-10',
    text: 'Be still, and know that I am God.',
    reference: 'Psalm 46:10',
    needs: ['faith', 'anxiety'],
    reflection: [
      'In a world that demands constant movement, "being still" is a radical act of faith. This promise isn\'t just about silence; it\'s about a deep, internal surrender. It invites us to pause our striving and recognize the sovereign presence of the Divine in every moment.',
      'When we stop trying to control every outcome, we create space for God to move. To "know" in this context is to experience an intimate assurance that transcends intellectual understanding. It is the peace that guards our hearts even when the storms around us haven\'t yet ceased.',
      'Today, find five minutes to physically sit in silence. Let your breath slow down. As thoughts of worry arise, gently repeat the words: "Be still."',
    ],
  },
  {
    id: 'john-14-27',
    text: 'Peace I leave with you; my peace I give you.',
    reference: 'John 14:27',
    needs: ['anxiety', 'hope'],
    reflection: ['TODO: write reflection'],
  },
  {
    id: 'phil-4-6',
    text: 'Do not be anxious about anything, but in everything, by prayer and petition, with thanksgiving, present your requests to God.',
    reference: 'Philippians 4:6',
    needs: ['anxiety'],
    reflection: ['TODO: write reflection'],
  },
  {
    id: 'isaiah-41-10',
    text: 'Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.',
    reference: 'Isaiah 41:10',
    needs: ['strength', 'faith'],
    reflection: ['TODO: write reflection'],
  },
  {
    id: 'joshua-1-9',
    text: 'Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
    reference: 'Joshua 1:9',
    needs: ['strength'],
    reflection: ['TODO: write reflection'],
  },
  {
    id: 'romans-15-13',
    text: 'May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope.',
    reference: 'Romans 15:13',
    needs: ['hope'],
    reflection: ['TODO: write reflection'],
  },
  {
    id: 'hebrews-11-1',
    text: 'Now faith is confidence in what we hope for and assurance about what we do not see.',
    reference: 'Hebrews 11:1',
    needs: ['faith', 'hope'],
    reflection: ['TODO: write reflection'],
  },
];

export const getVerseById = (id) => VERSES.find((v) => v.id === id) ?? VERSES[0];
export const getVersesByNeed = (needId) => VERSES.filter((v) => v.needs.includes(needId));

// Same verse all day, changes at midnight.
export function getDailyVerse(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - start) / 86400000);
  return VERSES[dayOfYear % VERSES.length];
}
