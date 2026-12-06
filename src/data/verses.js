// OWNER: Daniel. This file IS our "database". Add as many verses as you can (aim 20+).
// Each verse: { id, text, reference, needs: [need ids from needs.js], reflection: [paragraphs], translation? }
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
    reflection: [
      'Jesus offers a peace unlike the fragile calm that depends on circumstances going well. His peace is a gift—steady, personal, and rooted in his presence even when life feels uncertain.',
      'You may not be able to solve every problem today, but you can receive Christ’s peace in the midst of it. Let this promise remind you that anxiety does not have the final word and hope remains.',
      'Take a slow breath and release one worry into God’s care. Then name one sign of hope you can hold onto today.',
    ],
  },
  {
    id: 'phil-4-6',
    text: 'Do not be anxious about anything, but in everything, by prayer and petition, with thanksgiving, present your requests to God.',
    reference: 'Philippians 4:6',
    needs: ['anxiety'],
    reflection: [
      'Paul does not deny the reality of worry or imply that every concern is trivial. Instead, he offers a loving alternative: bring every burden to God through prayer, trusting that nothing is too small or too heavy to place before him.',
      'Prayer is both a surrender and an offering. As you name your needs honestly, ask God to shape your heart with thanksgiving, remembering the ways he has carried you before. Gratitude does not ignore present pain; it makes room for hope within it.',
      'Take one concern, write it down, and turn it into a simple prayer. Then pause and release it to God, entrusting the outcome to his care while taking the next faithful step.',
    ],
  },
  {
    id: 'isaiah-41-10',
    text: 'Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.',
    reference: 'Isaiah 41:10',
    needs: ['strength', 'faith'],
    reflection: [
      'These words were spoken to people facing uncertainty, not to promise a life without difficulty, but to assure them that God would be with them. When fear feels overwhelming, this promise invites you to remember that you do not have to face the moment alone.',
      'God’s strength may come as courage for one more step, help from someone you trust, or the patience to keep going. You can acknowledge what feels hard while still leaning on the promise of God’s presence.',
      'Name one situation that is weighing on you. Take a moment to ask God for strength and help, then consider one small next step you can take today.',
    ],
  },
  {
    id: 'joshua-1-9',
    text: 'Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
    reference: 'Joshua 1:9',
    needs: ['strength'],
    reflection: [
      'Courage is not the absence of fear, but the choice to trust God while fear is still present. Joshua needed this reminder as he prepared to lead a people through an uncertain future, and the same assurance can steady you when a new responsibility or challenge feels overwhelming.',
      'God’s promise was not merely that Joshua would succeed on his own. It was that the Lord would remain with him wherever he went. His strength becomes a daily provision—enough for the next conversation, decision, or act of obedience.',
      'Today, ask God for courage for one specific situation. Do not wait to feel completely fearless; take the smallest faithful step, knowing that you do not go alone.',
    ],
  },
  {
    id: 'romans-15-13',
    text: 'May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope.',
    reference: 'Romans 15:13',
    needs: ['hope'],
    reflection: [
      'God is described here as the source of hope, not simply the giver of a positive outlook. Real hope is grounded in who he is and rests in the truth that he is able to work within circumstances we cannot fully understand.',
      'As trust grows, God fills our lives with a joy and peace that can coexist with difficult emotions. They do not erase grief or uncertainty; they provide a deeper foundation beneath them. Overflowing hope means that this peace becomes something we can share with others.',
      'Consider where your hope feels depleted today. Spend a moment remembering one faithful thing God has done, ask him to fill you anew, and look for a simple way to encourage someone else.',
    ],
  },
  {
    id: 'hebrews-11-1',
    text: 'Now faith is confidence in what we hope for and assurance about what we do not see.',
    reference: 'Hebrews 11:1',
    needs: ['faith', 'hope'],
    reflection: [
      'Faith reaches beyond what is visible and gives substance to the hopes that God places within us. It is not pretending that everything is certain; it is choosing to trust the character of God when the outcome is not yet clear.',
      'Biblical faith is active and lived over time. It looks like obedience in uncertainty, patience when answers are delayed, and willingness to take the next faithful step even when we cannot see the whole path.',
      'Name one hope you are holding before God. Thank him for his faithfulness in the past, then commit to one small act of trust today rather than carrying the burden of seeing every outcome in advance.',
    ],
  },
  {
    id: 'john-3-16',
    text: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.',
    reference: 'John 3:16',
    needs: ['hope'],
    reflection: [
      'This verse begins with God’s love rather than human performance. The good news is not that we earn a place in God’s family, but that he willingly moved toward a world in need through the gift of his Son.',
      'God’s love is both personal and wide enough for everyone. To believe in Jesus means to receive his grace, entrust ourselves to him, and allow that hope to shape how we understand life and the future.',
      'Take a quiet moment to receive the promise of this verse as personal: you are deeply loved. Ask God to help you live today with gratitude and renewed confidence in the eternal life he offers.',
    ]
  },
  {
    id: 'psalm-23-1',
    translation: 'KJV',
    text: 'The Lord is my shepherd; I shall not want.',
    reference: 'Psalm 23:1',
    needs: ['faith', 'hope'],
    reflection: [
      'The shepherd image is one of attentive care: a shepherd leads, protects, and stays near. It does not mean every day will feel easy; it offers a picture of being guided through both calm and difficult seasons.',
      'When you are unsure what you need, pause and name it plainly. Trust can include asking God for direction and receiving practical care from people around you.',
      'Think of one area where you feel uncertain today. Ask for guidance, then choose one small step you can take with the support available to you.',
    ],
  },
  {
    id: 'psalm-34-18',
    translation: 'KJV',
    text: 'The Lord is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.',
    reference: 'Psalm 34:18',
    needs: ['anxiety', 'hope'],
    reflection: [
      'This verse speaks of God drawing near to people in deep pain. It does not ask you to hide grief or recover on a schedule; it offers companionship in the middle of sorrow.',
      'You can bring your hurt honestly to God, even when you do not have the right words. Letting a trusted person sit with you can also be one way of receiving care.',
      'If today feels heavy, name what hurts and take one gentle next step, such as resting, praying, or reaching out to someone safe.',
    ],
  },
  {
    id: 'psalm-55-22',
    translation: 'KJV',
    text: 'Cast thy burden upon the Lord, and he shall sustain thee: he shall never suffer the righteous to be moved.',
    reference: 'Psalm 55:22',
    needs: ['anxiety', 'faith'],
    reflection: [
      'The invitation is to bring what weighs on you to God rather than carrying it alone. Trust does not require pretending the burden is small or refusing practical help.',
      'Some problems need patient action as well as prayer. Ask for wisdom about what is yours to do, and allow God and trusted people to support you with what is too much to hold by yourself.',
      'Name one burden you are carrying. Offer it in a simple prayer, then identify one helpful action or person you can turn to today.',
    ],
  },
  {
    id: 'psalm-121-1-2',
    translation: 'KJV',
    text: 'I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the Lord, which made heaven and earth.',
    reference: 'Psalm 121:1-2',
    needs: ['strength', 'faith'],
    reflection: [
      'The psalmist looks beyond the immediate trouble and remembers where help comes from. This is not a denial of difficulty; it is a way of finding a wider perspective within it.',
      'Help may come through prayer, a wise friend, a professional, or a practical resource. Receiving support is not a failure of faith.',
      'Look up from one worry for a moment and remember a source of help you can reach today. Take the next step knowing you do not have to take it alone.',
    ],
  },
  {
    id: 'isaiah-40-31',
    translation: 'KJV',
    text: 'But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.',
    reference: 'Isaiah 40:31',
    needs: ['strength', 'hope'],
    reflection: [
      'Waiting in this promise is an active trust, not a demand to have endless energy. Renewal can mean receiving enough strength for the next part of the journey, including the wisdom to rest.',
      'Some days call for a bold step, and other days call for simply continuing at a slower pace. Both can be faithful ways forward.',
      'Notice what your body and heart need today. Ask God for renewed strength, and choose a pace that lets you keep going without ignoring your limits.',
    ],
  },
  {
    id: 'lamentations-3-22-23',
    translation: 'KJV',
    text: "It is of the Lord's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.",
    reference: 'Lamentations 3:22-23',
    needs: ['hope', 'faith'],
    reflection: [
      'These words were written amid suffering, which makes their hope especially honest. They do not say that pain has disappeared; they point to compassion that remains present within it.',
      'A new morning does not erase yesterday, but it can bring another opportunity to receive care and begin again. You do not have to solve everything at once.',
      'Name one small mercy you noticed recently. Let it be enough for this moment, and ask for strength for the next step rather than the whole road.',
    ],
  },
  {
    id: 'matthew-11-28',
    translation: 'KJV',
    text: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',
    reference: 'Matthew 11:28',
    needs: ['anxiety', 'strength'],
    reflection: [
      'Jesus speaks this invitation to people who are tired and carrying too much. Rest is not something you must earn by finishing every task first.',
      'Rest can include prayer, sleep, setting a boundary, or asking someone else to help. Caring for your limits can be part of faithful living.',
      'Ask yourself what kind of rest you need today. Make room for one small pause, and let yourself receive it without guilt.',
    ],
  },
  {
    id: 'romans-8-28',
    translation: 'KJV',
    text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
    reference: 'Romans 8:28',
    needs: ['hope', 'faith'],
    reflection: [
      'This promise does not call painful things good or ask you to understand why they happened. It offers hope that suffering is not beyond God\'s ability to meet, redeem, and work through.',
      'You may not see the whole story from where you stand today. It is enough to be honest about what hurts and take the next wise step in front of you.',
      'Bring one unresolved situation to God. Ask for help to notice where goodness or support may be growing, without forcing yourself to have all the answers now.',
    ],
  },
  {
    id: '2-corinthians-12-9',
    translation: 'KJV',
    text: 'And he said unto me, My grace is sufficient for thee: for my strength is made perfect in weakness.',
    reference: '2 Corinthians 12:9',
    needs: ['strength', 'faith'],
    reflection: [
      'Paul describes grace meeting him in weakness, not weakness being something he had to hide. This verse makes room to admit that you need help.',
      'Strength may look less like doing everything alone and more like receiving support, asking for wisdom, or continuing gently through a hard season.',
      'Where are you demanding more of yourself than you can give? Ask for grace there, and consider one person you could let support you.',
    ],
  },
  {
    id: 'philippians-4-13',
    translation: 'KJV',
    text: 'I can do all things through Christ which strengtheneth me.',
    reference: 'Philippians 4:13',
    needs: ['strength', 'faith'],
    reflection: [
      'Paul wrote these words while describing how he had learned to endure both abundance and need. They are not a promise that every goal will happen, but a reminder that Christ can sustain us through changing circumstances.',
      'You do not have to prove your strength by doing everything. Sometimes relying on Christ means accepting limits and asking for help.',
      'Think about the challenge immediately in front of you. Ask for strength for that step, rather than expecting yourself to solve everything at once.',
    ],
  },
  {
    id: '1-peter-5-7',
    translation: 'KJV',
    text: 'Casting all your care upon him; for he careth for you.',
    reference: '1 Peter 5:7',
    needs: ['anxiety', 'hope'],
    reflection: [
      'The verse gives a reason to bring your worries to God: you are cared for. You do not need to make your concerns sound more spiritual or less serious before you pray.',
      'Casting a worry on God may be something you do more than once. When it returns, you can name it again and seek practical support where you need it.',
      'Choose one care that is occupying your thoughts. Tell God about it plainly, then take a slow breath and consider what support would help today.',
    ],
  },
  {
    id: 'psalm-27-1',
    translation: 'KJV',
    text: 'The Lord is my light and my salvation; whom shall I fear? the Lord is the strength of my life; of whom shall I be afraid?',
    reference: 'Psalm 27:1',
    needs: ['anxiety', 'faith'],
    reflection: [
      'The psalmist names fear and answers it by remembering who God is. Courage here is not pretending that nothing is frightening; it is choosing where to turn while fear is present.',
      'When the way ahead feels unclear, you may only see enough for one step. Ask for light for that step, and let someone you trust walk alongside you if you need support.',
      'Name one fear without judging yourself for having it. Ask God for courage and clarity for what is directly in front of you today.',
    ],
  },
  {
    id: 'deuteronomy-31-8',
    translation: 'KJV',
    text: 'And the Lord, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.',
    reference: 'Deuteronomy 31:8',
    needs: ['strength', 'faith'],
    reflection: [
      'These words were spoken to someone facing a major transition. They offer reassurance of God\'s presence, not a guarantee that every change will feel easy.',
      'You can move into an uncertain season one decision at a time. It is okay to seek advice, prepare carefully, and lean on people who care about you.',
      'Think of one change or challenge ahead. Ask for steadiness for the next step, and remember that you are not required to see the entire path today.',
    ],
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
