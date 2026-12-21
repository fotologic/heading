/*
  Heading: all the words the app uses.
  Edit freely. Keep the quotation marks and commas as they are.

  In "say" and "ask", {s} is replaced by the subject (or by what the student types).
  {S} is the same with a capital letter. Where there are several phrasings in [ ], one is chosen at random.
  Nouns are given as [singular, plural].
*/
window.WHERE = {

  /* Column 1: what you photograph */
  subjects: [
    { id: "love", label: "Free time",
      gloss: "An activity, a hobby, a place or a thing you know and love. What you choose to do rather than what you have to do.",
      s: "the things I love doing",
      nouns: [["habit","habits"],["ritual","rituals"],["season","seasons"],["kit","kits"],["practice","practices"]],
      titles: ["By heart", "Practice", "Saturdays", "The long game", "Close up", "Weekends", "My time", "At liberty", "Invested", "When I can", "The joy factor", "Out of time", "Uninhibited"] },

    { id: "everyday", label: "The everyday",
      gloss: "Things you walk past or use all the time. How does photographing them change what they mean for you and for others?",
      s: "ordinary things",
      nouns: [["kettle","kettles"],["doorstep","doorsteps"],["puddle","puddles"],["receipt","receipts"],["bin","bins"],["bus stop","bus stops"]],
      titles: ["Nothing much", "The usual", "Things as they are", "Ordinary time", "Same as ever", "Most days", "The overlooked", "Missing, presumed unseen", "Repetitions", "Here, there and everywhere", "Something and nothing", "Never noticed, honest"] },

    { id: "family", label: "Friends and family",
      gloss: "The people you’re closest to. You’re an insider with a privileged view. Intimacy brings responsibility.",
      s: "the people closest to me",
      nouns: [["sister","sisters"],["cousin","cousins"],["grandmother","grandmothers"],["best friend","best friends"],["uncle","uncles"]],
      titles: ["Next of kin", "Present company", "Family resemblance", "Our side", "Close relations", "Our space", "You and me", "We too", "Understandings", "Love language", "Sharing and caring", "Nurtured", "Growing up", "Family snaps", "Framing the family", "Not just a family affair"] },

    { id: "street", label: "The street",
      gloss: "The unpredictable collision of bodies, movement, signs and transport in public places. How much permission do you need?",
      s: "strangers in public",
      nouns: [["pavement","pavements"],["crossing","crossings"],["queue","queues"],["passer-by","passers-by"],["shop window","shop windows"]],
      titles: ["Request stop", "Excuse me", "Rush hour", "Everyone else", "Passing through", "Strange meeting", "Ghosts", "Shadowplay", "In transit", "Undercover", "Crossing place", "Moving on"] },

    { id: "urban", label: "Urban landscape and architecture",
      gloss: "Buildings and the spaces between them. How places are made, used and changed.",
      s: "the city’s buildings",
      nouns: [["stairwell","stairwells"],["car park","car parks"],["railing","railings"],["rooftop","rooftops"],["underpass","underpasses"]],
      titles: ["No through road", "Planning permission", "Under construction", "The new estate", "Ground floor", "Common parts", "Thresholds", "On the periphery", "Town planning", "Edgelands", "Off road", "The corners", "Zebra crossing", "A room with a view"] },

    { id: "domestic", label: "Domestic space",
      gloss: "Kitchens, bedrooms, hallways. What a home says about the people who live in it.",
      s: "rooms at home",
      nouns: [["kitchen","kitchens"],["hallway","hallways"],["curtain","curtains"],["sofa","sofas"],["landing","landings"]],
      titles: ["Indoors", "Everything in its place", "House rules", "Lights off", "At home", "Inside out", "Wallpaper", "Washing up", "Taking out the rubbish", "Dinner time", "Alarm clocks", "Hoovering", "My mess", "Blocked drains"] },

    { id: "nature", label: "Natural forms",
      gloss: "Trees, bodies, rocks, water and weather. Looking very closely at things nobody designed.",
      s: "the natural world",
      nouns: [["leaf","leaves"],["shell","shells"],["stone","stones"],["root","roots"],["tree","trees"],["river","rivers"]],
      titles: ["Unplanned", "Specimens", "Left to grow", "Overgrown", "Growth", "In season", "Under the microscope", "Hidden order", "Invisible forces", "Flows and folds", "From a distance", "Smooth to the touch", "Veins", "Liquidity", "Fogging", "Formations"] },

    { id: "fashion", label: "Fashion",
      gloss: "Clothes and how people wear them. What that shows or hides about who they are.",
      s: "what people wear",
      nouns: [["coat","coats"],["uniform","uniforms"],["shoe","shoes"],["sleeve","sleeves"],["tie","ties"]],
      titles: ["Dress code", "Hand-me-downs", "Second skin", "Off the peg", "What I wore", "Uniform", "Skin deep", "Performance", "Catwalk", "Ambiguity", "On show", "Strike a pose", "Streetwear", "Tribes", "Tear sheet", "Against the backdrop", "Fashion victims", "The dressing-up box", "Not just a pretty face"] }
  ],

  /* Column 2: how you work */
  methods: [
    { id: "portrait", label: "Environmental portraiture",
      gloss: "Photographing people out in the world. The location tells us something a studio couldn’t.",
      say: ["Portraits made among {s}", "Portraits where the setting matters as much as the sitter"], short: "Portraits in place",
      titles: ["Sitters", "In their element", "Where they stand", "At home", "Off camera", "Out and about", "Encounters", "Worlding", "This way, that way", "Hands together", "No smiling", "Over there"] },

    { id: "typology", label: "Typologies",
      gloss: "Photographing many examples of one kind of thing in exactly the same way, then showing them together so the differences appear.",
      say: ["{S}, photographed the same way every time", "A catalogue of {s}"], short: "Typology",
      titles: ["Same again", "The full set", "Catalogue", "Examples", "One of each", "Collections", "Filing system", "Behind glass", "Display strategy", "Countdown", "Tally sheet", "Patterns and templates", "Repetition and pattern"] },

    { id: "return", label: "Time and return",
      gloss: "Going back to the same place or person again and again, and letting the photographs show what changes.",
      say: ["Returning to {s}, again and again", "{S}, photographed over a whole year"], short: "Time and return",
      titles: ["Again, again", "Every other day", "The second time", "Same time next week", "Still here", "Time after time", "Revisiting", "Déjà vu", "Come again?", "Passing time", "Always and forever", "Lost in time", "Clockwatching", "Ticking away"] },

    { id: "chance", label: "Chance and play",
      gloss: "Setting yourself rules or playing games and allowing them to help make the pictures. You’ll find things you couldn’t have planned.",
      say: ["Letting chance choose among {s}", "{S}, according to rules I made up"], short: "Chance procedures",
      titles: ["Heads or tails", "House rules", "Pick a card", "Left to chance", "Rules of the game", "Undecided", "A roll of the dice", "Freedom and constraint", "Unpredictable", "Viewfinders", "The cards", "Sleight of hand", "Chance-sent things", "Serendipity", "Shooting from the hip", "A cast of the dice", "Playing games, breaking the rules", "More or less", "Surprise, surprise"] },

    { id: "darkroom", label: "Darkroom experiments",
      gloss: "Working with light-sensitive materials and chemistry: photograms, chemigrams, enlargements and mistakes worth keeping.",
      say: ["{S}, printed by hand in the dark", "Photograms and chemigrams of {s}"], short: "Darkroom",
      titles: ["Safelight", "Fixed", "Contact", "Wet prints", "Under the enlarger", "Focus finding", "The cutting room", "Lights out", "Atmosphere", "Developing", "Hanging up to dry", "The right filter", "Stop bath", "Chemical reactions", "Happy accidents"] },

    { id: "studio", label: "The Studio",
      gloss: "Controlling the light, the background and the pose. You build the picture instead of finding it.",
      say: ["Bringing {s} into the studio", "{S}, against a plain background"], short: "Studio",
      titles: ["Against a white wall", "Hold still", "Set pieces", "On the table", "Backdrop", "Reflectors", "Flash light", "Tethered", "Controlled chaos", "Dressing up", "The eyes", "High lights, low lights", "Raising the tripod", "Look this way"] },

    { id: "montage", label: "Montage and collage",
      gloss: "Cutting, layering and combining images until they say more than the sum of their parts.",
      say: ["{S}, cut up and put back together", "Joining photographs of {s} until they say something new"], short: "Montage",
      titles: ["Cut and paste", "Spare parts", "The joins", "Pieces", "Fragments", "Laid out", "Jigsaw", "Assembly", "Scissors and glue", "More than the sum of the parts", "From here and there", "Found photos", "Re-made", "Second hand pictures", "Press cuttings", "Some old, some borrowed, some new"] },

    { id: "text", label: "Image and text",
      gloss: "Putting words with your photographs, whether captions, found text or your own writing, and watching each change the other.",
      say: ["{S}, in pictures and words", "Words placed beside photographs of {s}"], short: "Image and text",
      titles: ["Small print", "Caption required", "Some of the wrong words", "Footnotes", "In other words", "See it, say it", "This is not a pipe", "Misleading statements", "Typophoto", "One thing or another", "Photo stories", "Photopoetry"] },

    { id: "movement", label: "Movement",
      gloss: "Photographing things in motion, with blur, long exposures or a sequence of frames.",
      say: ["{S} in motion", "{S}, photographed on the move"], short: "Movement",
      titles: ["Blur", "On the move", "Thirty seconds", "Not quite still", "Passing through", "Still moving", "Smudges", "In motion", "Gritty, grainy, blurry", "Streaks", "Light leaks", "Speed freak", "Timelapses", "Move it"] },

    { id: "abstract", label: "Abstraction",
      gloss: "Pattern, texture, shape and colour. What the subject is matters less than how it’s organised inside the frame.",
      say: ["{S}, seen as shape and colour", "{S}, until it’s hard to tell what you’re looking at"], short: "Abstraction",
      titles: ["Surfaces", "Out of shape", "Close enough", "Edges", "Out of focus", "Lining up", "Diagonals", "Shapeshifting", "Form factor", "Structures", "Parallel lines", "Colour chart", "Flattening", "Negative space", "Harmony and discord", "Tonal variations", "Flat against the window", "The view from here", "Landscapes undone", "Photographs are flat", "Apocalyptic wallpaper", "A field of non-colour", "The indecisive moment", "Inward, outward"] },

    { id: "self", label: "Self-portraiture and performance",
      gloss: "Putting yourself in front of the camera, as yourself or as someone else.",
      say: ["Putting myself among {s}", "Performing for the camera among {s}"], short: "Self-portrait",
      titles: ["Me, again", "Stand-in", "Self-timer", "Playing myself", "Me, myself and I", "Performing for the camera", "Pretending", "Dress-up", "Mirrors and windows", "Stepping out", "Who me?"] }
  ],

  /* Column 3: what it’s about */
  ideas: [
    { id: "intimacy", label: "Intimacy",
      gloss: "Closeness between people, and between photographer and subject. How near can you get, and how near should you?",
      ask: ["How close can I get to {s}?", "What does it mean to be close to {s}?"], tail: ["and the question of how close to get", "and the distance between us"], noun: "intimacy",
      titles: ["Too close", "Barely touching", "Arm’s length", "Tokens of affection", "Within reach", "The approach", "Permission granted", "You, me, we", "Our own thing", "Who we are now", "What we want"] },

    { id: "memory", label: "Memory",
      gloss: "How photographs hold on to the past, and how they change it. Family albums, found photographs, archives.",
      ask: ["What can photographs of {s} remember?", "Do photographs of {s} keep a memory, or replace it?"], tail: ["and what photographs remember", "and what gets forgotten"], noun: "memory",
      titles: ["Half remembered", "From memory", "Forgotten lessons", "Before it had a name", "The album", "Holding on", "The desk drawer", "Sealed with a kiss", "Memento mori", "Memory box", "Time capsule", "The indecisive memento", "Shadows fixed forever"] },

    { id: "time", label: "Time",
      gloss: "What a photograph does to a moment: stopping it, stretching it, or showing it passing.",
      ask: ["What does a photograph do to the time spent with {s}?", "Can a still photograph show {s} changing?"], tail: ["and what a photograph does to time", "and the time it takes to notice"], noun: "time",
      titles: ["In the meantime", "Borrowed time", "Later than you think", "Much later", "The long exposure", "Stopwatch", "Fractions", "Still moving", "Anticipation", "Split second", "Now and then", "Clocks for seeing", "Exposure time", "Stopping time", "A parcel of time", "The delayed rays of a star", "A year’s worth of dust", "Ongoing moments", "Still going"] },

    { id: "place", label: "Place and belonging",
      gloss: "Where you’re from, where you live now, and whether either feels like home.",
      ask: ["Can {s} feel like home?", "What makes {s} feel like home?"], tail: ["and the question of where I belong", "and what makes a place feel like home"], noun: "belonging",
      titles: ["No place for me", "Outside the house", "Home, more or less", "Where I’m from", "The far side", "Shoes in the hall", "Homecoming", "The lights are on", "Dinnertime", "Welcoming"] },

    { id: "identity", label: "Gender and identity",
      gloss: "How we’re seen and how we see ourselves. Femininity, masculinity, and everything between and beyond them.",
      ask: ["What does a photograph of {s} say about who we are?", "Who are we expected to be among {s}?"], tail: ["and who we’re expected to be", "and the roles we play"], noun: "identity",
      titles: ["Playing the part", "Who’s asking?", "Little women", "Boys don’t", "Dressing up", "Trying it on for size", "Body talk", "Under my skin", "The real me", "Great expectations", "Rules of the game", "Smash the patriarchy", "Taking up space"] },

    { id: "body", label: "The body",
      gloss: "Bodies as they really are: ageing, resting, working, cared for.",
      ask: ["Where is the body among {s}?", "How is the body shaped by {s}?"], tail: ["and the bodies that pass through", "and the people who look after it all"], noun: "the body",
      titles: ["Bodies in time", "Resting", "Hold still", "Skin tone", "Fragile", "The tender touch", "Bedscapes", "Beauty spot", "Dog tired", "Relaxation", "Holding on"] },

    { id: "ecology", label: "Ecology",
      gloss: "How people have shaped the natural world, and what’s being lost. Landscapes that were made, not found.",
      ask: ["What grows back among {s}?", "What will be left of {s} in a hundred years?"], tail: ["and what’s being lost", "and what the land remembers"], noun: "ecology",
      titles: ["Unseen roads", "Soft ground", "After the flood", "Weeds", "The undertow", "Constructed landscapes", "Edgelands", "The garden", "Food for thought", "The potting shed", "Slash and burn", "The warming world", "Regeneration", "Rewilding", "Allotments"] },

    { id: "light", label: "Light",
      gloss: "Light as the subject: shadows, reflections, the time of day.",
      ask: ["What does light do to {s}?", "Can light be the real subject of a photograph of {s}?"], tail: ["in every kind of light", "and where the light falls"], noun: "light",
      titles: ["Darkness, backlit", "A change in the light", "The curtain edges", "Light works", "First light", "Dusk", "Before sunrise", "Shadowplay", "Falloff", "The surface of things", "Reflected glory", "The blue hour", "Equivalents", "Aubade", "Noticing the light", "Shadow catchers", "Light travels in straight lines", "A window on the world", "Magic", "Light left on the screen", "Shadows fixed forever"] },

    { id: "truth", label: "Truth and fiction",
      gloss: "Photographs look true. What happens when you stage, edit or invent?",
      ask: ["Can a photograph of {s} lie?", "How much of a photograph of {s} is invented?"], tail: ["true stories and invented ones", "and how much of it is true"], noun: "truth and fiction",
      titles: ["Almost true", "Fabrications", "A version of events", "The decoy", "Some of the truth", "The grey area", "Documentary uncertainty", "Double vision", "Believable fictions", "Seeing isn’t believing", "Doubt", "Unreliable facts", "Documentary style", "Snapshot lies", "Photographs are illusions", "Photography is slippery", "Signs that don’t say what they mean"] },

    { id: "power", label: "Power and visibility",
      gloss: "Who gets photographed, who does the photographing, and who is left out.",
      ask: ["Who gets to photograph {s}?", "Who is missing from photographs of {s}?"], tail: ["and who gets left out", "and who decides what gets seen"], noun: "visibility",
      titles: ["The embargo", "Without a witness", "Who’s counting", "Out of the picture", "Permission", "Power games", "Coercion", "The other side of the fence", "Out of shot", "Unrepresented", "The polling station", "Protest shots", "Have your say", "Who holds the power?", "The cold-hearted eye", "Powerful weapon", "Balancing the scales", "Use at your peril", "Surface values"] }
  ],

  /* Stage 2 switches. Each end REPLACES the "how" half of the second line with its own "say".
     Only one of these can be on at a time, except Felt/Thought, which changes the kind of line:
     Felt turns it into a question, Thought into a short statement of what it studies. */
  switches: [
    { id: "snap",
      left:  { label: "Snapshot", say: "Snapshots of {s}", titles: ["Point and shoot","Off the cuff","Snapshots"] },
      right: { label: "Composed", say: "Carefully composed photographs of {s}", titles: ["Measured","Set square","Hold still"] } },
    { id: "plan",
      left:  { label: "Instinctive", say: "{S}, photographed on impulse", titles: ["Gut feeling","On a whim","Without thinking"] },
      right: { label: "Planned", say: "{S}, photographed to a plan", titles: ["The plan","Rehearsal","Shot list"] } },
    { id: "feel", shape: true,
      left:  { label: "Felt", titles: ["Close to home","Tender","Feelings, mostly"] },
      right: { label: "Thought", titles: ["Working it out","A proposition","In theory"] } },
    { id: "medium",
      left:  { label: "Film", say: "{S}, on film", titles: ["Thirty-six frames","Latent","Undeveloped"] },
      right: { label: "Digital", say: "{S}, on a phone", titles: ["Camera roll","Delete later","Storage full"] } },
    { id: "colour",
      left:  { label: "Colour", say: "{S}, in colour", titles: ["True colours","Local colour","Off-white"] },
      right: { label: "Black and white", say: "{S}, in black and white", titles: ["Black and white","Grey areas","Monochrome"] } }
  ],

  /* Titles that could belong to almost anything */
  anything: ["A minor key", "The end of the beginning", "Not solving but moving", "What remains unsaid", "Somewhere near the middle", "The rest is guesswork", "Nearly visible", "In no particular order", "What nobody asked", "A hunch", "Five words for the sea", "Still to come", "Of no fixed shape", "The trouble with endings", "A slow turning", "Only in passing", "Afterwards", "An open secret", "Exposure", "Developing", "Negative", "Positive", "In the frame", "Point of view", "Off camera", "Wide angle", "Depth of field", "Close up", "Second look", "Taken", "Overexposed", "Grain", "Focus", "Common ground", "Making do", "Small change", "Standing room", "Holding pattern", "Second nature", "Fair weather", "Lost property", "Nothing to see here", "Make yourself at home", "Mind how you go", "Keeping up appearances", "Back to back", "For the record", "On the surface", "Taking place", "Settling in", "Plain sight", "Room to breathe", "Getting on", "Making a scene", "A perfect tangle", "Pushing the boundaries", "Life lessons", "After the taking", "This, not that", "Why this, and not that?", "Where to place the edges", "Eyes wide shut", "Running themes", "New ways of looking", "At war with the obvious", "Where does the frame fall?", "A sentence without grammar", "Messages without a code", "Smacks of trouble", "Keep going", "Less is more (more or less)", "Plenty of context for thought"],

  /* First lines with a gap. n = singular noun, N = plural noun */
  gaps: ["The last {n}","{N}, again","Without the {n}","The same {n}","The other {n}","Another {n}"]
};
