// OWNER: Daniel
// BIBLY VERSE DATABASE
// Contains 57 Bible verses with reflections and category matching.

export const VERSES = [
  // FAITH, ANXIETY, HOPE AND STRENGTH VERSES

  {
    id: 'psalm-46-10',
    text: 'Be still, and know that I am God.',
    reference: 'Psalm 46:10',
    needs: ['faith', 'anxiety'],
    reflection: [
      'In a busy world, being still reminds us to trust God instead of trying to control everything.',
      'God invites us to experience His presence and find peace even when life is difficult.',
      'Spend five minutes in quiet prayer today and remind yourself to trust God.'
    ],
  },
  {
    id: 'john-14-27',
    text: 'Peace I leave with you; my peace I give you.',
    reference: 'John 14:27',
    needs: ['anxiety', 'hope', 'peace'],
    reflection: [
      'Jesus offers a peace that does not depend on everything going perfectly.',
      'His peace can remain with us even when life feels uncertain.',
      'Take a moment to pray and ask God to fill your heart with peace.'
    ],
  },
  {
    id: 'phil-4-6',
    text: 'Do not be anxious about anything, but in everything, by prayer and petition, with thanksgiving, present your requests to God.',
    reference: 'Philippians 4:6',
    needs: ['anxiety', 'gratitude'],
    reflection: [
      'God invites us to bring every concern to Him through prayer.',
      'Prayer helps us remember that we are not carrying our problems alone.',
      'Turn one worry into a prayer and thank God for His continued care.'
    ],
  },
  {
    id: 'isaiah-41-10',
    text: 'Do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.',
    reference: 'Isaiah 41:10',
    needs: ['strength', 'faith'],
    reflection: [
      'God promises His presence to those who trust Him.',
      'His strength helps us face challenges one step at a time.',
      'Ask God for strength in one area where you need help today.'
    ],
  },
  {
    id: 'joshua-1-9',
    text: 'Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
    reference: 'Joshua 1:9',
    needs: ['strength', 'faith'],
    reflection: [
      'Courage means trusting God even when we feel uncertain.',
      'God promises to remain with us through new responsibilities and challenges.',
      'Take one positive step today, trusting that God is with you.'
    ],
  },
  {
    id: 'romans-15-13',
    text: 'May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope.',
    reference: 'Romans 15:13',
    needs: ['hope', 'peace'],
    reflection: [
      'God is the source of genuine hope and lasting encouragement.',
      'Trusting Him helps us experience joy and peace even during difficult seasons.',
      'Remember one blessing in your life and thank God for it today.'
    ],
  },
  {
    id: 'hebrews-11-1',
    text: 'Now faith is confidence in what we hope for and assurance about what we do not see.',
    reference: 'Hebrews 11:1',
    needs: ['faith', 'hope'],
    reflection: [
      'Faith means trusting God even when we cannot see the outcome.',
      'It encourages us to remain confident in His promises.',
      'Choose one situation today where you can demonstrate trust in God.'
    ],
  },
  {
    id: 'john-3-16',
    text: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.',
    reference: 'John 3:16',
    needs: ['hope', 'faith'],
    reflection: [
      'God demonstrated His incredible love through the gift of Jesus Christ.',
      'His love is available to everyone who believes in Him.',
      'Remember that you are loved by God and allow that love to guide your actions.'
    ],
  },
  {
    id: 'psalm-23-1',
    translation: 'KJV',
    text: 'The Lord is my shepherd; I shall not want.',
    reference: 'Psalm 23:1',
    needs: ['faith', 'hope'],
    reflection: [
      'God is our shepherd who guides, protects and provides for us.',
      'We can trust Him even when the road ahead is uncertain.',
      'Ask God to guide your decisions and direct your steps today.'
    ],
  },
  {
    id: 'psalm-34-18',
    translation: 'KJV',
    text: 'The Lord is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.',
    reference: 'Psalm 34:18',
    needs: ['anxiety', 'hope', 'healing'],
    reflection: [
      'God draws near to those who are experiencing pain and sorrow.',
      'We can honestly bring our struggles before Him without fear.',
      'Spend time in prayer and seek encouragement from someone you trust.'
    ],
  },
  {
    id: 'psalm-55-22',
    translation: 'KJV',
    text: 'Cast thy burden upon the Lord, and he shall sustain thee: he shall never suffer the righteous to be moved.',
    reference: 'Psalm 55:22',
    needs: ['anxiety', 'faith'],
    reflection: [
      'God invites us to bring our burdens to Him instead of carrying them alone.',
      'Trusting God gives us strength to face difficult situations.',
      'Tell God about one burden you are carrying and ask Him for help.'
    ],
  },
  {
    id: 'psalm-121-1-2',
    translation: 'KJV',
    text: 'I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the Lord, which made heaven and earth.',
    reference: 'Psalm 121:1-2',
    needs: ['strength', 'faith'],
    reflection: [
      'Our help comes from God, the Creator of heaven and earth.',
      'When we feel weak, we can remember that His power is greater than our difficulties.',
      'Look to God for guidance and take one positive step today.'
    ],
  },
  {
    id: 'isaiah-40-31',
    translation: 'KJV',
    text: 'But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.',
    reference: 'Isaiah 40:31',
    needs: ['strength', 'hope'],
    reflection: [
      'Waiting on God teaches us patience and dependence on His strength.',
      'God can renew our courage when we feel tired or discouraged.',
      'Ask God for strength to continue through whatever you are facing.'
    ],
  },
  {
    id: 'lamentations-3-22-23',
    translation: 'KJV',
    text: "It is of the Lord's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.",
    reference: 'Lamentations 3:22-23',
    needs: ['hope', 'faith', 'gratitude'],
    reflection: [
      'God’s mercy is renewed every morning, reminding us that His love never fails.',
      'Every new day gives us another opportunity to experience His goodness.',
      'Identify one thing you are grateful for today and thank God.'
    ],
  },
  {
    id: 'matthew-11-28',
    translation: 'KJV',
    text: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',
    reference: 'Matthew 11:28',
    needs: ['anxiety', 'strength', 'peace'],
    reflection: [
      'Jesus invites everyone who is tired and burdened to come to Him.',
      'God understands our struggles and offers rest for our souls.',
      'Take a moment to rest, pray and place your worries in God’s hands.'
    ],
  },
  {
    id: 'romans-8-28',
    translation: 'KJV',
    text: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.',
    reference: 'Romans 8:28',
    needs: ['hope', 'faith'],
    reflection: [
      'God can bring good even out of situations we do not understand.',
      'We may not understand every experience, but we can continue trusting His purpose.',
      'Ask God to help you remain hopeful through every season of life.'
    ],
  },
  {
    id: '2-corinthians-12-9',
    translation: 'KJV',
    text: 'And he said unto me, My grace is sufficient for thee: for my strength is made perfect in weakness.',
    reference: '2 Corinthians 12:9',
    needs: ['strength', 'faith'],
    reflection: [
      'God’s grace is sufficient even when we feel weak.',
      'We do not have to depend entirely on our own strength because God is always ready to help.',
      'Ask God to give you grace and strength for the challenges ahead.'
    ],
  },
  {
    id: 'philippians-4-13',
    translation: 'KJV',
    text: 'I can do all things through Christ which strengtheneth me.',
    reference: 'Philippians 4:13',
    needs: ['strength', 'faith'],
    reflection: [
      'Christ gives us strength to face different circumstances in life.',
      'Our confidence should come from depending on Him rather than relying only on ourselves.',
      'Ask Christ for strength as you face your responsibilities today.'
    ],
  },
  {
    id: '1-peter-5-7',
    translation: 'KJV',
    text: 'Casting all your care upon him; for he careth for you.',
    reference: '1 Peter 5:7',
    needs: ['anxiety', 'hope'],
    reflection: [
      'God cares about every detail of our lives.',
      'We can bring our worries to Him because His love is constant.',
      'Share your concerns with God in prayer and trust His care.'
    ],
  },
  {
    id: 'psalm-27-1',
    translation: 'KJV',
    text: 'The Lord is my light and my salvation; whom shall I fear? the Lord is the strength of my life; of whom shall I be afraid?',
    reference: 'Psalm 27:1',
    needs: ['anxiety', 'faith', 'strength'],
    reflection: [
      'God is our light when life feels uncertain and our strength when challenges arise.',
      'Remembering His presence helps us approach difficulties with courage.',
      'Ask God to guide you and give you courage today.'
    ],
  },
  {
    id: 'deuteronomy-31-8',
    translation: 'KJV',
    text: 'And the Lord, he it is that doth go before thee; he will be with thee, he will not fail thee, neither forsake thee: fear not, neither be dismayed.',
    reference: 'Deuteronomy 31:8',
    needs: ['strength', 'faith', 'hope'],
    reflection: [
      'God goes before us and promises never to abandon those who trust Him.',
      'We can face new experiences knowing that His presence remains with us.',
      'Pray for guidance as you take your next step.'
    ],
  },

  // PEACE VERSES

  {
    id: 'john-16-33',
    translation: 'KJV',
    text: 'These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.',
    reference: 'John 16:33',
    needs: ['peace', 'hope'],
    reflection: [
      'Jesus reminds us that peace does not mean living without problems.',
      'His presence gives us comfort even when life becomes difficult.',
      'Pray about a situation disturbing your peace and remember that Christ has overcome the world.'
    ],
  },
  {
    id: 'colossians-3-15',
    translation: 'KJV',
    text: 'And let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.',
    reference: 'Colossians 3:15',
    needs: ['peace', 'gratitude'],
    reflection: [
      'God invites us to allow His peace to guide our thoughts and relationships.',
      'A peaceful heart makes room for kindness, forgiveness and understanding.',
      'Make a conscious effort to respond peacefully to others today.'
    ],
  },
  {
    id: 'isaiah-26-3',
    translation: 'KJV',
    text: 'Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.',
    reference: 'Isaiah 26:3',
    needs: ['peace', 'faith'],
    reflection: [
      'God promises peace to those who keep their minds focused on Him.',
      'Trusting God helps us remain calm even when life becomes uncertain.',
      'Spend time focusing on Gods promises today.'
    ],
  },
  {
    id: 'psalm-29-11',
    translation: 'KJV',
    text: 'The LORD will give strength unto his people; the LORD will bless his people with peace.',
    reference: 'Psalm 29:11',
    needs: ['peace', 'strength'],
    reflection: [
      'God is able to give His people both strength and peace.',
      'His peace reminds us that we are not facing life alone.',
      'Ask God to strengthen your heart and give you peace.'
    ],
  },
  {
    id: 'proverbs-16-7',
    translation: 'KJV',
    text: 'When a mans ways please the LORD, he maketh even his enemies to be at peace with him.',
    reference: 'Proverbs 16:7',
    needs: ['peace', 'wisdom'],
    reflection: [
      'Living according to Gods principles can positively influence our relationships.',
      'God teaches us to pursue peace through our actions.',
      'Choose kindness and understanding in your relationships today.'
    ],
  },
  {
    id: 'psalm-4-8',
    translation: 'KJV',
    text: 'I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.',
    reference: 'Psalm 4:8',
    needs: ['peace', 'faith'],
    reflection: [
      'God provides comfort and reassurance even at the end of a difficult day.',
      'We can rest knowing that God watches over us.',
      'End your day with a prayer of trust and thanksgiving.'
    ],
  },
  {
    id: 'romans-12-18',
    translation: 'KJV',
    text: 'If it be possible, as much as lieth in you, live peaceably with all men.',
    reference: 'Romans 12:18',
    needs: ['peace', 'wisdom'],
    reflection: [
      'God encourages us to maintain peaceful relationships with others.',
      'Peace sometimes requires patience, forgiveness and understanding.',
      'Make an effort to settle disagreements peacefully.'
    ],
  },
  {
    id: 'psalm-119-165',
    translation: 'KJV',
    text: 'Great peace have they which love thy law: and nothing shall offend them.',
    reference: 'Psalm 119:165',
    needs: ['peace', 'faith'],
    reflection: [
      'Gods Word provides guidance and stability for our lives.',
      'Following His teachings helps us develop a peaceful heart.',
      'Read a portion of Scripture and reflect on its message today.'
    ],
  },
  {
    id: '2-thessalonians-3-16',
    translation: 'KJV',
    text: 'Now the Lord of peace himself give you peace always by all means. The Lord be with you all.',
    reference: '2 Thessalonians 3:16',
    needs: ['peace', 'hope'],
    reflection: [
      'God is the ultimate source of lasting peace.',
      'His presence can comfort us in different circumstances.',
      'Ask the Lord to guide your thoughts and actions with His peace.'
    ],
  },

  // GRATITUDE VERSES

  {
    id: 'psalm-107-1',
    translation: 'KJV',
    text: 'O give thanks unto the LORD, for he is good: for his mercy endureth for ever.',
    reference: 'Psalm 107:1',
    needs: ['gratitude', 'hope'],
    reflection: [
      'Gratitude begins when we recognise the goodness of God in our lives.',
      'Remembering His blessings helps us develop a thankful heart.',
      'Write down three things you are grateful for today and thank God.'
    ],
  },
  {
    id: '1-thessalonians-5-18',
    translation: 'KJV',
    text: 'In every thing give thanks: for this is the will of God in Christ Jesus concerning you.',
    reference: '1 Thessalonians 5:18',
    needs: ['gratitude', 'faith'],
    reflection: [
      'This verse teaches us to maintain a thankful attitude through different seasons of life.',
      'Gratitude helps us recognise the blessings that remain even during challenging moments.',
      'Think of one blessing you experienced today and thank God for it.'
    ],
  },
  {
    id: 'psalm-100-4',
    translation: 'KJV',
    text: 'Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.',
    reference: 'Psalm 100:4',
    needs: ['gratitude', 'faith'],
    reflection: [
      'Thanksgiving is an important part of our relationship with God.',
      'A grateful heart recognises Gods goodness and faithfulness.',
      'Begin your prayers today by thanking God for His blessings.'
    ],
  },
  {
    id: 'colossians-3-17',
    translation: 'KJV',
    text: 'And whatsoever ye do in word or deed, do all in the name of the Lord Jesus, giving thanks to God and the Father by him.',
    reference: 'Colossians 3:17',
    needs: ['gratitude', 'faith'],
    reflection: [
      'Our words and actions should reflect gratitude towards God.',
      'We can honour God through the way we live every day.',
      'Show gratitude through your words and actions today.'
    ],
  },
  {
    id: 'psalm-9-1',
    translation: 'KJV',
    text: 'I will praise thee, O LORD, with my whole heart; I will shew forth all thy marvellous works.',
    reference: 'Psalm 9:1',
    needs: ['gratitude', 'hope'],
    reflection: [
      'David teaches us to praise God sincerely and wholeheartedly.',
      'Remembering Gods wonderful works strengthens our faith.',
      'Think about something God has done for you and praise Him.'
    ],
  },
  {
    id: 'ephesians-5-20',
    translation: 'KJV',
    text: 'Giving thanks always for all things unto God and the Father in the name of our Lord Jesus Christ.',
    reference: 'Ephesians 5:20',
    needs: ['gratitude', 'faith'],
    reflection: [
      'God encourages us to develop a consistent attitude of thanksgiving.',
      'Gratitude helps us recognise His presence in everyday life.',
      'Make thanksgiving a regular part of your daily prayers.'
    ],
  },
  {
    id: 'psalm-103-2',
    translation: 'KJV',
    text: 'Bless the LORD, O my soul, and forget not all his benefits.',
    reference: 'Psalm 103:2',
    needs: ['gratitude', 'hope'],
    reflection: [
      'We should never forget the goodness God has shown us.',
      'Remembering His blessings encourages a thankful heart.',
      'Take time to remember and appreciate Gods blessings.'
    ],
  },
  {
    id: '1-chronicles-16-34',
    translation: 'KJV',
    text: 'O give thanks unto the LORD; for he is good; for his mercy endureth for ever.',
    reference: '1 Chronicles 16:34',
    needs: ['gratitude', 'faith'],
    reflection: [
      'Gods goodness and mercy are reasons to remain thankful.',
      'His love continues through every season of life.',
      'Thank God for His mercy and faithfulness today.'
    ],
  },
  {
    id: 'psalm-118-24',
    translation: 'KJV',
    text: 'This is the day which the LORD hath made; we will rejoice and be glad in it.',
    reference: 'Psalm 118:24',
    needs: ['gratitude', 'hope'],
    reflection: [
      'Every new day is an opportunity to recognise Gods goodness.',
      'Choosing gratitude helps us appreciate the present moment.',
      'Find a reason to rejoice and thank God today.'
    ],
  },

  // WISDOM VERSES

  {
    id: 'james-1-5',
    translation: 'KJV',
    text: 'If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.',
    reference: 'James 1:5',
    needs: ['wisdom', 'faith'],
    reflection: [
      'God invites us to ask Him for wisdom whenever we are uncertain about what to do.',
      'Wisdom helps us make decisions that reflect truth, patience and understanding.',
      'Before making an important decision, ask God for wisdom and guidance.'
    ],
  },
  {
    id: 'proverbs-3-5-6',
    translation: 'KJV',
    text: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',
    reference: 'Proverbs 3:5-6',
    needs: ['wisdom', 'faith'],
    reflection: [
      'Our understanding is limited, but God sees the bigger picture.',
      'Trusting Him means allowing His guidance to influence our decisions.',
      'Ask God to direct your choices and help you follow the right path.'
    ],
  },
  {
    id: 'proverbs-2-6',
    translation: 'KJV',
    text: 'For the LORD giveth wisdom: out of his mouth cometh knowledge and understanding.',
    reference: 'Proverbs 2:6',
    needs: ['wisdom', 'faith'],
    reflection: [
      'True wisdom comes from God.',
      'His Word helps us develop knowledge and understanding.',
      'Ask God to help you make wise decisions today.'
    ],
  },
  {
    id: 'proverbs-4-7',
    translation: 'KJV',
    text: 'Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding.',
    reference: 'Proverbs 4:7',
    needs: ['wisdom', 'faith'],
    reflection: [
      'Wisdom is valuable because it helps us make good choices.',
      'Understanding helps us apply knowledge correctly.',
      'Make learning and wise decision-making a priority.'
    ],
  },
  {
    id: 'james-3-17',
    translation: 'KJV',
    text: 'But the wisdom that is from above is first pure, then peaceable, gentle, and easy to be intreated, full of mercy and good fruits, without partiality, and without hypocrisy.',
    reference: 'James 3:17',
    needs: ['wisdom', 'peace'],
    reflection: [
      'Godly wisdom produces good character and peaceful behaviour.',
      'True wisdom involves kindness, mercy and fairness.',
      'Allow wisdom to guide the way you treat others.'
    ],
  },
  {
    id: 'proverbs-19-20',
    translation: 'KJV',
    text: 'Hear counsel, and receive instruction, that thou mayest be wise in thy latter end.',
    reference: 'Proverbs 19:20',
    needs: ['wisdom'],
    reflection: [
      'Wisdom includes being willing to learn from others.',
      'Good advice and correction can help us grow.',
      'Listen carefully when someone gives you helpful advice.'
    ],
  },
  {
    id: 'proverbs-13-20',
    translation: 'KJV',
    text: 'He that walketh with wise men shall be wise: but a companion of fools shall be destroyed.',
    reference: 'Proverbs 13:20',
    needs: ['wisdom'],
    reflection: [
      'The people we spend time with can influence our decisions.',
      'Surrounding ourselves with wise people encourages growth.',
      'Build friendships with people who encourage positive choices.'
    ],
  },
  {
    id: 'ecclesiastes-7-12',
    translation: 'KJV',
    text: 'For wisdom is a defence, and money is a defence: but the excellency of knowledge is, that wisdom giveth life to them that have it.',
    reference: 'Ecclesiastes 7:12',
    needs: ['wisdom', 'faith'],
    reflection: [
      'Wisdom helps us approach challenges with understanding.',
      'Knowledge becomes more valuable when applied wisely.',
      'Think carefully before making important decisions.'
    ],
  },
  {
    id: 'proverbs-15-22',
    translation: 'KJV',
    text: 'Without counsel purposes are disappointed: but in the multitude of counsellors they are established.',
    reference: 'Proverbs 15:22',
    needs: ['wisdom'],
    reflection: [
      'Seeking good advice can help us make better plans.',
      'Different perspectives can help us understand situations clearly.',
      'Seek trustworthy advice before making a major decision.'
    ],
  },

  // HEALING VERSES

  {
    id: 'jeremiah-17-14',
    translation: 'KJV',
    text: 'Heal me, O LORD, and I shall be healed; save me, and I shall be saved: for thou art my praise.',
    reference: 'Jeremiah 17:14',
    needs: ['healing', 'faith'],
    reflection: [
      'Jeremiah expresses confidence in God as the source of healing and restoration.',
      'God understands our struggles and invites us to bring our needs before Him.',
      'Pray for healing, strength and the support you need today.'
    ],
  },
  {
    id: 'psalm-147-3',
    translation: 'KJV',
    text: 'He healeth the broken in heart, and bindeth up their wounds.',
    reference: 'Psalm 147:3',
    needs: ['healing', 'hope'],
    reflection: [
      'God shows compassion towards people experiencing pain and sorrow.',
      'Healing can take time, and God can provide comfort through His Word and the people around us.',
      'Ask God for restoration and allow yourself to receive encouragement and support.'
    ],
  },
  {
    id: 'exodus-15-26',
    translation: 'KJV',
    text: 'For I am the LORD that healeth thee.',
    reference: 'Exodus 15:26',
    needs: ['healing', 'faith'],
    reflection: [
      'God reveals Himself as the source of healing.',
      'We can bring our needs before Him in prayer.',
      'Pray for healing and strength for yourself and others.'
    ],
  },
  {
    id: 'malachi-4-2',
    translation: 'KJV',
    text: 'But unto you that fear my name shall the Sun of righteousness arise with healing in his wings.',
    reference: 'Malachi 4:2',
    needs: ['healing', 'hope'],
    reflection: [
      'God offers hope and restoration to those who trust Him.',
      'His promises remind us that difficult seasons do not last forever.',
      'Hold on to Gods promises and continue trusting Him.'
    ],
  },
  {
    id: 'jeremiah-30-17',
    translation: 'KJV',
    text: 'For I will restore health unto thee, and I will heal thee of thy wounds, saith the LORD.',
    reference: 'Jeremiah 30:17',
    needs: ['healing', 'hope'],
    reflection: [
      'God promises restoration and care for His people.',
      'His words remind us that healing and renewal are possible.',
      'Ask God for restoration and the strength to keep moving forward.'
    ],
  },
  {
    id: 'psalm-30-2',
    translation: 'KJV',
    text: 'O LORD my God, I cried unto thee, and thou hast healed me.',
    reference: 'Psalm 30:2',
    needs: ['healing', 'faith'],
    reflection: [
      'David acknowledges God as the one who answered his cry.',
      'Prayer gives us an opportunity to bring our needs before God.',
      'Thank God for His care and ask Him for continued strength.'
    ],
  },
  {
    id: 'psalm-41-3',
    translation: 'KJV',
    text: 'The LORD will strengthen him upon the bed of languishing: thou wilt make all his bed in his sickness.',
    reference: 'Psalm 41:3',
    needs: ['healing', 'strength'],
    reflection: [
      'God shows compassion to those experiencing illness.',
      'His care can bring comfort during difficult moments.',
      'Pray for anyone who is unwell and offer them encouragement.'
    ],
  },
  {
    id: '3-john-1-2',
    translation: 'KJV',
    text: 'Beloved, I wish above all things that thou mayest prosper and be in health, even as thy soul prospereth.',
    reference: '3 John 1:2',
    needs: ['healing', 'hope'],
    reflection: [
      'This verse expresses a desire for both physical and spiritual well-being.',
      'God cares about our overall well-being.',
      'Pray for health, spiritual growth and strength.'
    ],
  },
  {
    id: 'matthew-9-35',
    translation: 'KJV',
    text: 'And Jesus went about all the cities and villages, teaching in their synagogues, and preaching the gospel of the kingdom, and healing every sickness and every disease among the people.',
    reference: 'Matthew 9:35',
    needs: ['healing', 'faith'],
    reflection: [
      'Jesus demonstrated compassion through His ministry of healing.',
      'His actions remind us of Gods love for people who are suffering.',
      'Follow Jesus example by showing compassion and supporting others.'
    ],
  },
];

// GET A VERSE USING ITS ID

export const getVerseById = (id) =>
  VERSES.find((v) => v.id === id) ?? VERSES[0];

// GET VERSES BASED ON A USER'S NEED

export const getVersesByNeed = (needId) =>
  VERSES.filter((v) => v.needs.includes(needId));

// GET A DAILY VERSE
// The verse changes each day at midnight.

export function getDailyVerse(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((date - start) / 86400000);
  return VERSES[dayOfYear % VERSES.length];
}