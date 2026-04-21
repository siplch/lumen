// ═══════════════════════════════════════════════════════════════════════════
// LUMEN — Contemplation Content
// ═══════════════════════════════════════════════════════════════════════════
// Each contemplation has four stages (Seeing, Understanding, Ascending, Resting).
// Each stage has three depths: short, medium, long.
// Use *asterisks* around words you want displayed in italic candle-gold.
// To add a new contemplation, copy any block and edit it — then add its key
// to the CONTEMPLATIONS object at the bottom.
// ═══════════════════════════════════════════════════════════════════════════

const SUNSET = {
  title: 'A Sunset',
  subtitle: 'The beauty that fades',
  epigraph: '"The heavens declare the glory of God." — Psalm 19:1',
  stages: {
    seeing: {
      voice: 'director',
      short: [
        "Before anything else — just look.",
        "What color does the light carry right now? Not what you'd call it in a sentence. What it actually is.",
        "Notice how it moves. How it will not hold still for you."
      ],
      medium: [
        "Before anything else — just look.",
        "What color does the light carry right now? Not what you'd call it in a sentence. What it actually is.",
        "Notice how it moves. How it will not hold still for you.",
        "Where does your eye want to go? The horizon, the clouds, the place where orange becomes violet?",
        "And notice the feeling. Is it ache? Stillness? Gratitude? Something you don't have a word for?"
      ],
      long: [
        "Before anything else — just look.",
        "What color does the light carry right now? Not what you'd call it in a sentence. What it actually is.",
        "Notice how it moves. How it will not hold still for you.",
        "Where does your eye want to go? The horizon, the clouds, the place where orange becomes violet?",
        "And notice the feeling. Is it ache? Stillness? Gratitude? Something you don't have a word for?",
        "Stay here a moment. Don't analyze yet. Don't reach for meaning.",
        "The sunset is not asking to be understood. It is asking to be seen."
      ]
    },
    understanding: {
      voice: 'thomistic',
      short: [
        "Aquinas names three marks of the beautiful: integritas, consonantia, claritas. Wholeness, harmony, radiance.",
        "A sunset carries all three — but claritas is what strikes first. The radiance. Light itself made visible through its passage.",
        "The sun is not more present at sunset than at noon. It is more *seen*. Beauty here is a matter of disclosure."
      ],
      medium: [
        "Aquinas names three marks of the beautiful: integritas, consonantia, claritas. Wholeness, harmony, radiance.",
        "A sunset carries all three — but claritas is what strikes first. The radiance. Light itself made visible through its passage.",
        "The sun is not more present at sunset than at noon. It is more *seen*. Beauty here is a matter of disclosure.",
        "Consonantia is there too: the proportion of the colors, the way no band of hue fights another. The gradient is a harmony.",
        "And integritas — the sunset is a whole thing, not a heap of colors. Remove the horizon and you lose it. Remove the clouds and you lose it. It holds together."
      ],
      long: [
        "Aquinas names three marks of the beautiful: integritas, consonantia, claritas. Wholeness, harmony, radiance.",
        "A sunset carries all three — but claritas is what strikes first. The radiance. Light itself made visible through its passage.",
        "The sun is not more present at sunset than at noon. It is more *seen*. Beauty here is a matter of disclosure.",
        "Consonantia is there too: the proportion of the colors, the way no band of hue fights another. The gradient is a harmony.",
        "And integritas — the sunset is a whole thing, not a heap of colors. Remove the horizon and you lose it. Remove the clouds and you lose it. It holds together.",
        "Aristotle would add: this beauty has a form. A structure the intellect can grasp. That is why it satisfies — not merely pleases — the one who sees it.",
        "The eye is delighted because the mind has found something ordered. Beauty is not in the senses alone. It is in the meeting of sense and reason."
      ]
    },
    ascending: {
      voice: 'augustinian',
      short: [
        "But here is the Platonic turn: the sunset is beautiful, and yet it is not Beauty.",
        "It fades. Tomorrow's will be different. If you loved *this* sunset, you will lose it.",
        "And so Augustine: 'Late have I loved Thee, O Beauty ever ancient, ever new.'",
        "The sunset is a word. The Word it speaks is God."
      ],
      medium: [
        "But here is the Platonic turn: the sunset is beautiful, and yet it is not Beauty.",
        "It fades. Tomorrow's will be different. If you loved *this* sunset, you will lose it.",
        "Everything that is beautiful *participates in* Beauty. It is beautiful by borrowing, not by being.",
        "And so Augustine: 'Late have I loved Thee, O Beauty ever ancient, ever new. Late have I loved Thee!'",
        "'Thou wert with me, and I was not with Thee. These things kept me far from Thee — and yet, if they had not been in Thee, they would not have been at all.'",
        "The sunset is a word. The Word it speaks is God."
      ],
      long: [
        "But here is the Platonic turn: the sunset is beautiful, and yet it is not Beauty.",
        "It fades. Tomorrow's will be different. If you loved *this* sunset, you will lose it.",
        "Everything that is beautiful *participates in* Beauty. It is beautiful by borrowing, not by being.",
        "And so Augustine: 'Late have I loved Thee, O Beauty ever ancient, ever new. Late have I loved Thee!'",
        "'Thou wert with me, and I was not with Thee. These things kept me far from Thee — and yet, if they had not been in Thee, they would not have been at all.'",
        "Think of what this means. The ache you felt a moment ago — that you could not hold the sunset, could not stop it — was the right ache.",
        "You were made for a Beauty that does not fade. Every beautiful thing points you home and refuses to *be* home.",
        "The sunset is a word. The Word it speaks is God."
      ]
    },
    resting: {
      voice: 'director',
      short: [
        "Stay here.",
        "You do not need to say anything."
      ],
      medium: [
        "Stay here.",
        "You do not need to say anything.",
        "If a prayer rises, let it. If silence is what comes, let that."
      ],
      long: [
        "Stay here.",
        "You do not need to say anything.",
        "If a prayer rises, let it. If silence is what comes, let that.",
        "'O Lord my God, Thou art very great; Thou art clothed with honor and majesty, who coverest Thyself with light as with a garment.' (Psalm 104)",
        "Rest in Him."
      ]
    }
  }
};

const CHANT = {
  title: 'Gregorian Chant',
  subtitle: 'Sung prayer, ordered in time',
  epigraph: '"Sing to the Lord a new song." — Psalm 96:1',
  stages: {
    seeing: {
      voice: 'director',
      short: [
        "First, listen. Not to interpret — just to receive.",
        "Notice how the voices move as one. No harmony in the modern sense. A single line, shared.",
        "Where does the melody rise? Where does it rest?"
      ],
      medium: [
        "First, listen. Not to interpret — just to receive.",
        "Notice how the voices move as one. No harmony in the modern sense. A single line, shared.",
        "Where does the melody rise? Where does it rest?",
        "Notice the breath. The silences between phrases are as much the music as the notes.",
        "And notice your own body. Chant slows the one who listens. Your breathing may already be changing."
      ],
      long: [
        "First, listen. Not to interpret — just to receive.",
        "Notice how the voices move as one. No harmony in the modern sense. A single line, shared.",
        "Where does the melody rise? Where does it rest?",
        "Notice the breath. The silences between phrases are as much the music as the notes.",
        "And notice your own body. Chant slows the one who listens. Your breathing may already be changing.",
        "There is no rhythm you can march to, no pulse you can count. Chant moves the way prayer moves — by phrase, by intention, by the shape of the word being sung.",
        "Let it do to you what it was made to do."
      ]
    },
    understanding: {
      voice: 'thomistic',
      short: [
        "Beauty, says Aquinas, is in consonantia — due proportion. Chant is almost pure consonantia.",
        "Each note stands in ordered relation to the next. No ornament. No excess.",
        "The intellect perceives the order, and the will is drawn to it. That is why chant teaches prayer."
      ],
      medium: [
        "Beauty, says Aquinas, is in consonantia — due proportion. Chant is almost pure consonantia.",
        "Each note stands in ordered relation to the next. No ornament. No excess.",
        "The intellect perceives the order, and the will is drawn to it. That is why chant teaches prayer.",
        "Integritas: the line is whole. Nothing can be added without breaking it; nothing can be removed.",
        "Claritas: the meaning shines through the text. Music serves the Word. In chant, music never competes with what is sung."
      ],
      long: [
        "Beauty, says Aquinas, is in consonantia — due proportion. Chant is almost pure consonantia.",
        "Each note stands in ordered relation to the next. No ornament. No excess.",
        "The intellect perceives the order, and the will is drawn to it. That is why chant teaches prayer.",
        "Integritas: the line is whole. Nothing can be added without breaking it; nothing can be removed.",
        "Claritas: the meaning shines through the text. Music serves the Word. In chant, music never competes with what is sung.",
        "Aristotle would add: the form of chant is its function. Its structure exists to let the psalm be prayed, not to draw attention to itself.",
        "This is beauty that disappears into its purpose — and becomes more beautiful for it."
      ]
    },
    ascending: {
      voice: 'augustinian',
      short: [
        "Augustine knew the danger of loving the music more than the Word it carries.",
        "And yet, he wrote, 'when these truths are sung, they are more firmly fixed in the mind than if they were not sung.'",
        "Chant is the soul's ascent given voice. Ordered sound, lifting ordered love."
      ],
      medium: [
        "Augustine knew the danger of loving the music more than the Word it carries.",
        "'Yet when I call to mind the tears I shed at the songs of Thy Church, in the beginning of my recovered faith… I acknowledge the great usefulness of this practice.'",
        "Chant is the soul's ascent given voice. Ordered sound, lifting ordered love.",
        "Every phrase that rises is a small ascent. Every cadence that rests is a small Sabbath.",
        "The monks who sing this have been praying it for a thousand years. You are not alone in this sound. You are joining it."
      ],
      long: [
        "Augustine knew the danger of loving the music more than the Word it carries.",
        "'Yet when I call to mind the tears I shed at the songs of Thy Church, in the beginning of my recovered faith… I acknowledge the great usefulness of this practice.'",
        "Chant is the soul's ascent given voice. Ordered sound, lifting ordered love.",
        "Every phrase that rises is a small ascent. Every cadence that rests is a small Sabbath.",
        "The monks who sing this have been praying it for a thousand years. You are not alone in this sound. You are joining it.",
        "And what is sung is Scripture. The Church puts the Word of God on your breath and asks you to give it back to Him.",
        "The beauty you hear is the beauty of a soul turning toward its Source."
      ]
    },
    resting: {
      voice: 'director',
      short: [
        "Let the last note hang.",
        "Silence is not the end of the music. It is where the music was going."
      ],
      medium: [
        "Let the last note hang.",
        "Silence is not the end of the music. It is where the music was going.",
        "Rest in the silence as you rested in the sound."
      ],
      long: [
        "Let the last note hang.",
        "Silence is not the end of the music. It is where the music was going.",
        "Rest in the silence as you rested in the sound.",
        "'Be still, and know that I am God.' (Psalm 46)",
        "He is here."
      ]
    }
  }
};

const FACE = {
  title: 'A Human Face',
  subtitle: 'The Image, made visible',
  epigraph: '"So God created man in His own image." — Genesis 1:27',
  stages: {
    seeing: {
      voice: 'director',
      short: [
        "Bring someone to mind — someone loved, or even someone seen in passing today.",
        "See their face. Not a photograph. The face.",
        "Notice what you notice first. The eyes? A small asymmetry? A habitual expression?"
      ],
      medium: [
        "Bring someone to mind — someone loved, or even someone seen in passing today.",
        "See their face. Not a photograph. The face.",
        "Notice what you notice first. The eyes? A small asymmetry? A habitual expression?",
        "A face is never generic. No two are the same, in all of history.",
        "And yet you knew, in the first instant, that it was a face — not a landscape, not a machine. Something in you answered something in it."
      ],
      long: [
        "Bring someone to mind — someone loved, or even someone seen in passing today.",
        "See their face. Not a photograph. The face.",
        "Notice what you notice first. The eyes? A small asymmetry? A habitual expression?",
        "A face is never generic. No two are the same, in all of history.",
        "And yet you knew, in the first instant, that it was a face — not a landscape, not a machine. Something in you answered something in it.",
        "Stay with the particularity. The real face, with its real lines, its real history written into it.",
        "This one. Not one of a kind — *the* one."
      ]
    },
    understanding: {
      voice: 'thomistic',
      short: [
        "A face is the beauty that most fully unites Aquinas's three marks.",
        "Integritas: every feature belongs to this person and no other. Remove one and you lose them.",
        "Consonantia: the features are proportioned to one another in a way no machine could design. Claritas: the soul shines through the flesh."
      ],
      medium: [
        "A face is the beauty that most fully unites Aquinas's three marks.",
        "Integritas: every feature belongs to this person and no other. Remove one and you lose them.",
        "Consonantia: the features are proportioned to one another in a way no machine could design. There is a mathematics to a face, but the mathematics is secondary to the life.",
        "Claritas: the soul shines through the flesh. A face is not merely seen; it is *encountered*.",
        "Aristotle: the form of a face is the form of a person. The body is not the container of the soul. It is the soul's visibility."
      ],
      long: [
        "A face is the beauty that most fully unites Aquinas's three marks.",
        "Integritas: every feature belongs to this person and no other. Remove one and you lose them.",
        "Consonantia: the features are proportioned to one another in a way no machine could design. There is a mathematics to a face, but the mathematics is secondary to the life.",
        "Claritas: the soul shines through the flesh. A face is not merely seen; it is *encountered*.",
        "Aristotle: the form of a face is the form of a person. The body is not the container of the soul. It is the soul's visibility.",
        "This is why we cannot look at a face the way we look at a rock. A face *faces* us. It calls for response.",
        "To see a face rightly is already to be in relation."
      ]
    },
    ascending: {
      voice: 'augustinian',
      short: [
        "Every face is the Image of God. Not a metaphor — a metaphysical fact.",
        "The one you are seeing was willed into being by the same Love that holds the stars.",
        "And more: Christ took a face. God is no longer invisible."
      ],
      medium: [
        "Every face is the Image of God. Not a metaphor — a metaphysical fact.",
        "The one you are seeing was willed into being by the same Love that holds the stars. Before the foundation of the world, this face was known.",
        "And more: Christ took a face. God is no longer invisible. The face you saw this morning on the street shares a likeness with the Face that will judge the world in mercy.",
        "Augustine: 'Thou hast made us for Thyself, O Lord, and our heart is restless until it rests in Thee.'",
        "The restlessness you feel when you love another face — that ache that no embrace quite resolves — is the sign. You are made for a Face that does not turn away."
      ],
      long: [
        "Every face is the Image of God. Not a metaphor — a metaphysical fact.",
        "The one you are seeing was willed into being by the same Love that holds the stars. Before the foundation of the world, this face was known.",
        "And more: Christ took a face. God is no longer invisible. The face you saw this morning on the street shares a likeness with the Face that will judge the world in mercy.",
        "Augustine: 'Thou hast made us for Thyself, O Lord, and our heart is restless until it rests in Thee.'",
        "The restlessness you feel when you love another face — that ache that no embrace quite resolves — is the sign. You are made for a Face that does not turn away.",
        "'We shall see Him as He is.' (1 John 3:2) This is the hope. Not ideas about God. His Face.",
        "Every beloved face is a rehearsal for the Beatific Vision."
      ]
    },
    resting: {
      voice: 'director',
      short: [
        "Hold the face you have been seeing.",
        "Pray for them. One breath is enough."
      ],
      medium: [
        "Hold the face you have been seeing.",
        "Pray for them. One breath is enough.",
        "And let the Lord look at you in return."
      ],
      long: [
        "Hold the face you have been seeing.",
        "Pray for them. One breath is enough.",
        "And let the Lord look at you in return.",
        "'The Lord make His face to shine upon thee, and be gracious unto thee.' (Numbers 6:25)",
        "Receive His gaze."
      ]
    }
  }
};

const EUCHARIST = {
  title: 'The Eucharist',
  subtitle: 'The Beauty who is Beloved',
  epigraph: '"This is My Body, given for you." — Luke 22:19',
  stages: {
    seeing: {
      voice: 'director',
      short: [
        "The Host is before you. Or imagine it now — white, round, still.",
        "It does not look like much. That is the first thing to see.",
        "No radiance, no majesty to the eyes. Only bread."
      ],
      medium: [
        "The Host is before you. Or imagine it now — white, round, still.",
        "It does not look like much. That is the first thing to see.",
        "No radiance, no majesty to the eyes. Only bread.",
        "And yet the whole Church kneels. The whole Church has knelt for two thousand years.",
        "Something is here that is not seen by seeing."
      ],
      long: [
        "The Host is before you. Or imagine it now — white, round, still.",
        "It does not look like much. That is the first thing to see.",
        "No radiance, no majesty to the eyes. Only bread.",
        "And yet the whole Church kneels. The whole Church has knelt for two thousand years.",
        "Something is here that is not seen by seeing.",
        "Let the strangeness of this sink in. Every other contemplation begins with beauty apparent to the senses.",
        "This one begins with a beauty that hides itself — and asks to be trusted before it is seen."
      ]
    },
    understanding: {
      voice: 'thomistic',
      short: [
        "Aquinas wrote the hymns of the Eucharist — Adoro Te Devote, Pange Lingua. He knew what he was touching.",
        "The accidents remain — the look, the taste, the shape of bread. The substance is Christ.",
        "This is not a beauty that the senses verify. It is a beauty that reason receives from faith and then finds to be more real than anything the senses can report."
      ],
      medium: [
        "Aquinas wrote the hymns of the Eucharist — Adoro Te Devote, Pange Lingua. He knew what he was touching.",
        "The accidents remain — the look, the taste, the shape of bread. The substance is Christ.",
        "This is not a beauty that the senses verify. It is a beauty that reason receives from faith and then finds to be more real than anything the senses can report.",
        "'Visus, tactus, gustus in te fallitur / Sed auditu solo tuto creditur.' — 'Sight, touch, and taste in Thee are each deceived; / The ear alone most safely is believed.'",
        "Every other beauty points upward by what it shows. This Beauty points upward by what it hides."
      ],
      long: [
        "Aquinas wrote the hymns of the Eucharist — Adoro Te Devote, Pange Lingua. He knew what he was touching.",
        "The accidents remain — the look, the taste, the shape of bread. The substance is Christ.",
        "This is not a beauty that the senses verify. It is a beauty that reason receives from faith and then finds to be more real than anything the senses can report.",
        "'Visus, tactus, gustus in te fallitur / Sed auditu solo tuto creditur.' — 'Sight, touch, and taste in Thee are each deceived; / The ear alone most safely is believed.'",
        "Every other beauty points upward by what it shows. This Beauty points upward by what it hides.",
        "Integritas here is total: the whole Christ is present in every particle. Consonantia is total: this is the harmony of all creation with its Maker. Claritas is total — but veiled, so that faith may have its proper act.",
        "The philosophers' marks of beauty are here fulfilled, and then exceeded."
      ]
    },
    ascending: {
      voice: 'augustinian',
      short: [
        "But here the ascent is strange. In every other contemplation, you rise from the beauty to Beauty Itself.",
        "Here, you do not rise. He descends.",
        "'The Word became flesh and dwelt among us' — and still dwells. This Bread is that same Word, given."
      ],
      medium: [
        "But here the ascent is strange. In every other contemplation, you rise from the beauty to Beauty Itself.",
        "Here, you do not rise. He descends.",
        "'The Word became flesh and dwelt among us' — and still dwells. This Bread is that same Word, given.",
        "Augustine, at his conversion, heard a child's voice: 'Tolle, lege.' Take and read. Here Christ says: *Take and eat.*",
        "Every other beauty was a pointer home. This is home, come out to meet you on the road."
      ],
      long: [
        "But here the ascent is strange. In every other contemplation, you rise from the beauty to Beauty Itself.",
        "Here, you do not rise. He descends.",
        "'The Word became flesh and dwelt among us' — and still dwells. This Bread is that same Word, given.",
        "Augustine, at his conversion, heard a child's voice: 'Tolle, lege.' Take and read. Here Christ says: *Take and eat.*",
        "Every other beauty was a pointer home. This is home, come out to meet you on the road.",
        "You have sought the Beautiful through sunsets and faces and chant. All of them were real. All of them pointed here.",
        "'Late have I loved Thee, O Beauty ever ancient, ever new.' The Beauty Augustine loved late is the Beauty you adore now."
      ]
    },
    resting: {
      voice: 'director',
      short: [
        "He is here.",
        "You do not need to do anything else."
      ],
      medium: [
        "He is here.",
        "You do not need to do anything else.",
        "Adore, in whatever words come — or none."
      ],
      long: [
        "He is here.",
        "You do not need to do anything else.",
        "Adore, in whatever words come — or none.",
        "'My Lord and my God.' (John 20:28)",
        "Let Him love you."
      ]
    }
  }
};

const PROOF = {
  title: 'A Mathematical Proof',
  subtitle: 'The beauty of what must be',
  epigraph: '"In the beginning was the Logos." — John 1:1',
  stages: {
    seeing: {
      voice: 'director',
      short: [
        "Bring to mind a proof you have understood — the Pythagorean theorem, the infinitude of primes, anything.",
        "See the moment when it clicked. When the conclusion was not just stated, but *seen* to be necessary.",
        "Stay there. That moment is what we are contemplating."
      ],
      medium: [
        "Bring to mind a proof you have understood — the Pythagorean theorem, the infinitude of primes, anything.",
        "See the moment when it clicked. When the conclusion was not just stated, but *seen* to be necessary.",
        "Stay there. That moment is what we are contemplating.",
        "Notice: you did not *decide* it was true. You saw that it could not be otherwise.",
        "Something in you bowed to something in the proof. The mind recognized what the mind did not invent."
      ],
      long: [
        "Bring to mind a proof you have understood — the Pythagorean theorem, the infinitude of primes, anything.",
        "See the moment when it clicked. When the conclusion was not just stated, but *seen* to be necessary.",
        "Stay there. That moment is what we are contemplating.",
        "Notice: you did not *decide* it was true. You saw that it could not be otherwise.",
        "Something in you bowed to something in the proof. The mind recognized what the mind did not invent.",
        "Mathematicians use the word 'elegant.' Not 'useful,' not 'clever' — *elegant*. They know they are in the presence of beauty.",
        "Let yourself be surprised that this counts as beauty at all. It does."
      ]
    },
    understanding: {
      voice: 'thomistic',
      short: [
        "This is consonantia at its purest — proportion, harmony, order. No color, no sound. Only form.",
        "Aquinas: beauty is that which, being seen, pleases. A proof, being seen, pleases the intellect with the pure pleasure of truth grasped.",
        "Claritas: the necessity of the conclusion shines. Integritas: remove one step and the whole collapses."
      ],
      medium: [
        "This is consonantia at its purest — proportion, harmony, order. No color, no sound. Only form.",
        "Aquinas: beauty is that which, being seen, pleases. A proof, being seen, pleases the intellect with the pure pleasure of truth grasped.",
        "Claritas: the necessity of the conclusion shines. Integritas: remove one step and the whole collapses.",
        "Aristotle saw this. For him, the highest happiness was contemplation — theoria — the mind at rest in what is true.",
        "A proof is a small taste of that. The intellect stops moving because it has arrived."
      ],
      long: [
        "This is consonantia at its purest — proportion, harmony, order. No color, no sound. Only form.",
        "Aquinas: beauty is that which, being seen, pleases. A proof, being seen, pleases the intellect with the pure pleasure of truth grasped.",
        "Claritas: the necessity of the conclusion shines. Integritas: remove one step and the whole collapses.",
        "Aristotle saw this. For him, the highest happiness was contemplation — theoria — the mind at rest in what is true.",
        "A proof is a small taste of that. The intellect stops moving because it has arrived.",
        "And notice what kind of object a proof is. It is not made of matter. It does not exist in time. It was true before anyone thought it, and will be true after everyone forgets it.",
        "You have been contemplating something *eternal*."
      ]
    },
    ascending: {
      voice: 'augustinian',
      short: [
        "This is Augustine's argument, and it is yours. You have worked on it.",
        "Eternal truths exist. You did not make them. No one did. They are not in space or time.",
        "And yet they *are*. Where do they live? In what mind?"
      ],
      medium: [
        "This is Augustine's argument, and it is yours. You have worked on it.",
        "Eternal truths exist. You did not make them. No one did. They are not in space or time.",
        "And yet they *are*. Where do they live? In what mind?",
        "Augustine in De Libero Arbitrio II: the eternal truths are above the human mind. They are not changed by us; we are judged by them.",
        "What is above the human mind and eternal? Nothing less than God.",
        "The beauty of a proof is the beauty of a divine thought, briefly visible in a creaturely one."
      ],
      long: [
        "This is Augustine's argument, and it is yours. You have worked on it.",
        "Eternal truths exist. You did not make them. No one did. They are not in space or time.",
        "And yet they *are*. Where do they live? In what mind?",
        "Augustine in De Libero Arbitrio II: the eternal truths are above the human mind. They are not changed by us; we are judged by them.",
        "What is above the human mind and eternal? Nothing less than God.",
        "The beauty of a proof is the beauty of a divine thought, briefly visible in a creaturely one.",
        "When you saw that the proof was necessary, you were seeing — dimly, by created light — what God sees eternally and by His own light.",
        "The Logos in whom all things hold together is the same Logos who made the square of the hypotenuse equal to the sum of the squares of the other two sides."
      ]
    },
    resting: {
      voice: 'director',
      short: [
        "The truth you saw was not yours.",
        "It was given. Thank Him."
      ],
      medium: [
        "The truth you saw was not yours.",
        "It was given. Thank Him.",
        "All understanding is a small gift of His understanding."
      ],
      long: [
        "The truth you saw was not yours.",
        "It was given. Thank Him.",
        "All understanding is a small gift of His understanding.",
        "'In Thy light shall we see light.' (Psalm 36:9)",
        "Rest in the Light that lit your mind."
      ]
    }
  }
};

// ═══════════════════════════════════════════════════════════════════════════
// THE REGISTRY — add new contemplations here
// ═══════════════════════════════════════════════════════════════════════════

const CONTEMPLATIONS = {
  sunset: SUNSET,
  chant: CHANT,
  face: FACE,
  eucharist: EUCHARIST,
  proof: PROOF
};
