/*
  Heading: all the words the app uses.
  Edit freely. Keep the quotation marks and commas as they are.

  "s" lists things to photograph for each subject; they fill the gaps in the seed lines.
  "think" lists ideas to think about for each subject; with each idea's "ways", they are the idea words in the seeds.
  "history" is the short note on how long photographers have been drawn to each subject.
  "verbs" (methods) come first in the verb seed; "titles" feed the title tray, with one from "anything" each time.
  In the tray and interrupt lists, … marks the gap where a thing or idea goes.
*/
window.WHERE = {

  /* Column 1: what you photograph */
  subjects: [
    { id: "love", label: "Pastimes",
      gloss: "An activity, a hobby, a place or a thing you know and love. What you choose to do rather than what you have to do.",
      history: "Photography began as a pastime itself. Its early practitioners were mostly wealthy amateurs with time to spare, and photographic societies sprang up across Britain from the 1850s. In 1871 Bank Holidays gave working people days off, and in 1888 the first Kodak put a camera in their hands, so holidays and seaside trips soon filled albums. Faster shutters let photographers freeze athletes mid-stride, and later generations photographed dance halls and subcultures from the inside. Photographs of leisure show what people do with their freedom, and reveal who has the time and money to enjoy it.",
      s: ["the things I love doing", "what I do at weekends", "my free time", "the places I go to unwind", "the things I collect", "my hobbies", "team sports", "the music I listen to", "gaming", "cooking", "the gym", "dancing", "gigs", "playing an instrument", "clothes", "hanging out with friends", "reading", "TV", "watching films", "clubs and societies", "the things I make", "my favourite places", "sport", "activities", "the groups I belong to", "the teams I support", "performing", "nights out", "entertainment"],
      think: ["leisure", "freedom", "passion", "pleasure", "self-expression", "allegiance", "identity", "belonging", "being social"],
      titles: ["By heart", "Practice", "Saturdays", "The long game", "Close up", "Weekends", "My time", "At liberty", "Invested", "When I can", "The joy factor", "Out of time", "Uninhibited"] },

    { id: "everyday", label: "The everyday",
      gloss: "Things you walk past or use all the time. How does photographing them change what they mean for you and for others?",
      history: "Some of the very first photographs show nothing remarkable: a view from an upstairs window, a broom propped in a doorway. Early exposures were so long that only still, ordinary things could be recorded, and the camera took in everything in front of it, the overlooked included. Photographers have returned to the unspectacular ever since, in books and magazines and, from the 1970s, in colour, which many critics then thought too commercial for art. The camera phone is the newest chapter of a very old interest: looking hard at what everyone else walks past.",
      s: ["ordinary things", "the overlooked", "things I use every day", "what I walk past", "daily routines", "small things", "the journey to school", "breakfast", "queues", "bins and recycling", "kitchen cupboards", "screens", "receipts and tickets", "waiting rooms", "the same view every day", "lost property", "pavements", "gutters", "fences", "waiting", "journeys", "the unspectacular", "abandoned things", "things out of place", "the unnoticed"],
      think: ["the mundane", "the extraordinary in the ordinary", "the marvellous in the everyday", "the infra-ordinary", "everydayness", "this-ness", "routine", "the liminal", "the undervalued", "the marginal", "who gets under-represented", "noticing", "attending to"],
      titles: ["Nothing much", "The usual", "Things as they are", "Ordinary time", "Same as ever", "Most days", "The overlooked", "Missing, presumed unseen", "Repetitions", "Here, there and everywhere", "Something and nothing", "Never noticed, honest"] },

    { id: "family", label: "Friends and family",
      gloss: "The people you’re closest to. You’re an insider with a privileged view. Intimacy brings responsibility.",
      history: "Portraits were what most people wanted from photography from the start. By the 1860s there were studios on high streets all over Britain, and small card portraits were swapped and collected in albums. Cheap cameras at the end of the century made the family the most photographed subject there is. The family album tends to keep the happy version, birthdays and holidays. Photographers have often turned to what albums leave out, such as illness, ageing, arguments and boredom, using the privileged view that only someone close can have.",
      s: ["the people closest to me", "my family", "my friends", "the people I live with", "family rituals", "the people I grew up with", "grandparents", "brothers and sisters", "family celebrations", "mealtimes", "old family photographs", "the people who look after me", "friendships", "cousins", "family traditions", "special occasions", "parties", "celebrations", "the people I trust", "the company I keep", "the languages we speak at home"],
      think: ["portraiture", "eye contact", "closeness", "familiarity", "trust", "sharing", "heritage", "language", "culture", "being included", "love", "comfort", "safety", "being known", "being held", "what gets kept", "the snapshot aesthetic"],
      titles: ["Next of kin", "Present company", "Family resemblance", "Our side", "Close relations", "Our space", "You and me", "We too", "Understandings", "Love language", "Sharing and caring", "Nurtured", "Growing up", "Family snaps", "Framing the family", "Not just a family affair"] },

    { id: "me", label: "The self",
      gloss: "You, as subject. How you see yourself, how others see you, and the gap between the two.",
      history: "Photography’s first staged picture was a self-portrait. In 1840 one of the medium’s inventors photographed himself as a drowned man, in protest at being overlooked, so the photographic self began as a fiction. Victorian sitters posed in studios with props that told the world who they hoped to be. Automatic photo booths, from the 1920s, let people photograph themselves cheaply and in private, and pull faces. Later photographers performed other selves for the camera, trying on roles to show how identity is made. The front-facing phone camera made the self the most photographed subject of all, which leaves the old question of what a self-portrait can honestly show.",
      s: ["my face", "my reflection", "my shadow", "my hands", "my body", "how I see myself", "how others see me", "my moods", "my habits", "my bedroom", "my belongings", "my handwriting", "who I used to be", "who I want to be", "my name", "my selfies", "my heritage", "a day in my life"],
      think: ["identity", "self-image", "the gaze", "performance", "privacy", "authenticity", "vulnerability", "the selfie", "self-presentation", "the inner life", "growing up"],
      titles: ["Mirror, mirror", "Self-evident", "Not quite me", "Who’s asking?", "Second person", "Likeness", "Under my skin", "Hard to say", "Me, again", "In my own words", "Self-possessed", "Reflections", "Halfway to someone else", "Stand-in"] },

    { id: "street", label: "The street",
      gloss: "The unpredictable collision of bodies, movement, signs and transport in public places. How much permission do you need?",
      history: "The street was a problem for early photographers. Exposures took minutes, so anything moving vanished: one of the earliest street views, made in Paris in 1838, shows a busy boulevard that looks empty apart from a man standing still to have his boots polished. Faster film and small handheld cameras, especially from the 1920s, let photographers work in crowds, often unnoticed. That raised questions about permission and privacy that have never been settled. Street photography has always been driven by chance encounters with strangers, and by the uneasy pleasure of watching people who don’t know they are being watched.",
      s: ["strangers in public", "the high street", "people on the move", "crowds", "street corners", "public life", "markets", "bus stops", "shop windows", "protests", "rush hour", "the streets at night", "signs and graffiti", "people waiting", "festivals", "pavements", "advertising", "public space", "encounters", "shops", "people watching"],
      think: ["anonymity", "observation", "presence", "confrontation", "encounter", "negotiation", "voyeurism", "the spectacular", "serendipity", "chance", "proximity and distance", "alienation", "confusion", "boredom", "noise", "getting lost", "the snapshot aesthetic", "commerce"],
      titles: ["Request stop", "Excuse me", "Rush hour", "Everyone else", "Passing through", "Strange meeting", "Ghosts", "Shadowplay", "In transit", "Undercover", "Crossing place", "Moving on"] },

    { id: "events", label: "Events",
      gloss: "Occasions when people gather: celebrations, ceremonies, matches, gigs and protests. Things happen fast, and the edges are often more interesting than the main stage.",
      history: "Early wedding photographs were usually taken in a studio, not at the ceremony, because cameras were slow and heavy. As cameras got lighter, photographers followed people into churches, stadiums and town squares. Big public events became a test for press photographers, who jostled for the best position and raced to get pictures into the next edition. Today almost everyone at an event is taking pictures on a phone. Wedding photography is one of the few places where people still pay a professional, because they want pictures they could never take themselves.",
      s: ["weddings", "festivals", "carnival", "match days", "gigs", "parties", "school events", "religious festivals", "protests", "openings", "the crowd", "the morning after", "birthdays", "prom", "graduations", "the guests"],
      think: ["the occasion", "ceremony", "crowds", "anticipation", "dressing up", "the official photographer", "the edges of the event", "situations", "the build-up", "celebration"],
      titles: ["The big day", "Guest list", "Before the speeches", "Best behaviour", "Plus one", "After the party", "Front row", "Once in a lifetime", "Confetti", "Smile, please", "Dressed up", "The last dance"] },
    { id: "urban", label: "Urban landscape and architecture",
      gloss: "Buildings and the spaces between them. How places are made, used and changed.",
      history: "Buildings were ideal subjects for early photography because they kept still. In 1851 the French government sent photographers to record the country’s historic monuments, and in 1875 a society was founded in London to photograph old buildings before they were demolished. From the start, photographing the city meant recording change: keeping a record of what was disappearing while celebrating what was going up. In the 1970s some photographers deliberately turned to car parks and industrial estates, places no one had thought worth a picture, and asked what they said about how we live.",
      s: ["the city’s buildings", "cityscapes", "in-between spaces", "stations", "car parks", "building sites", "barriers and fences", "parks and gardens", "urban trees", "infrastructure", "the edges of the city", "places in transition", "common ground", "housing estates", "bridges", "underpasses", "empty spaces", "rooftops", "playgrounds"],
      think: ["gentrification", "change and regeneration", "surveillance", "poverty and wealth", "common spaces", "transport", "commerce", "who the city is for"],
      titles: ["No through road", "Planning permission", "Under construction", "The new estate", "Ground floor", "Common parts", "Thresholds", "On the periphery", "Town planning", "Edgelands", "Off road", "The corners", "Zebra crossing", "A room with a view"] },

    { id: "domestic", label: "The home",
      gloss: "Kitchens, bedrooms, hallways. What a home says about the people who live in it.",
      history: "For a long time the home was too dark to photograph. Early materials needed bright daylight, so interiors were rare until flash powder arrived in the late 1880s. Flash took cameras into the homes of the poor, where reformers used photographs of overcrowded rooms to argue for better housing. Meanwhile magazines and advertising sold an ideal of the perfect home. Later photographers turned to their own rooms, mess and boredom included, and to what a home shows about family and class. Home is also where photographs have always lived, in albums and on mantelpieces.",
      s: ["rooms at home", "the kitchen table", "household objects", "what home looks like", "the things we keep", "shared spaces at home", "bedrooms", "windows", "the stairs", "bathroom cabinets", "washing and drying", "furniture", "clutter", "houseplants", "front doors", "other people’s homes", "food", "cooking", "mealtimes", "daily chores", "personal space", "what’s on display at home", "mess", "downtime"],
      think: ["being looked after", "warmth", "boredom", "ritual", "escape", "oppression", "togetherness", "order and mess", "display", "family"],
      titles: ["Indoors", "Everything in its place", "House rules", "Lights off", "At home", "Inside out", "Wallpaper", "Washing up", "Taking out the rubbish", "Dinner time", "Alarm clocks", "Hoovering", "My mess", "Blocked drains"] },

    { id: "things", label: "Still life",
      gloss: "Objects, arranged or found, and what they say about the people who keep them, use them or throw them away.",
      history: "Still life came to photography from painting, along with its flowers and skulls, the skulls a reminder that everything decays. It suited early photography because objects did not move during long exposures, and some of the earliest published photographs show shelves of china and glass arranged like a shop display. In the twentieth century still life went two ways: artists photographed ordinary objects close up as pure shape and light, while advertising learned to make products look irresistible. Choosing an object to photograph is still a way of asking what we value, and why.",
      s: ["the objects I own", "things on my desk", "things found on the ground", "what’s in my bag", "packaging", "broken things", "things I can’t throw away", "souvenirs", "collections", "the contents of a drawer", "tools", "things that belonged to someone else", "food", "things arranged on a table", "rubbish", "gifts", "things on a windowsill"],
      think: ["value", "ownership", "memory", "mortality", "arrangement", "consumption", "the gift", "use and uselessness", "the meaning of things", "beauty", "touch", "display", "admiration", "keeping things close", "grouping", "the object and the thing"],
      titles: ["Still life", "Nature morte", "Arrangement", "Objects of affection", "Pocket contents", "Bottom drawer", "Belongings", "Bric-a-brac", "Hold on to this", "Fruit bowl", "Leftovers", "Keepsakes", "Lost and found", "Table manners"] },

    { id: "nature", label: "Nature",
      gloss: "Trees, bodies, rocks, water and weather. Looking very closely at things nobody designed.",
      history: "Nature was there at photography’s beginning. In the 1840s seaweeds were laid directly on light-sensitive paper to make what is often called the first book illustrated with photographs. Photographers soon followed scientists and surveyors across continents, and their views of mountains and rivers helped to sell land to settlers and tourists. In the 1920s close-ups of plants showed nature as sculpture and pattern. Landscape photographs carry ideas about beauty and ownership, and now about what we have done to the land and what is being lost.",
      s: ["the natural world", "trees", "weather", "water", "names carved into trees and stones", "the plants that grow in cracks", "the sea", "rivers", "gardens", "birds", "the countryside", "wild places in the city", "the seasons", "landscape", "forests", "wasteland", "paths", "views", "relics and ruins", "the edges of suburbia", "patterns in nature", "textures"],
      think: ["rhythm", "pattern", "texture", "perspective", "finding", "ownership", "restricted access", "common ground", "the pastoral", "history", "intervention", "movement"],
      titles: ["Unplanned", "Specimens", "Left to grow", "Overgrown", "Growth", "In season", "Under the microscope", "Hidden order", "Invisible forces", "Flows and folds", "From a distance", "Smooth to the touch", "Veins", "Liquidity", "Fogging", "Formations"] },
    { id: "tech", label: "Technologies",
      gloss: "Machines, screens, laboratories and the systems we can’t see, including the camera itself. How technology looks, and how it changes the way we look.",
      history: "Photography began as a scientific instrument as well as an art. Early photographers recorded the movement of animals, the surface of the moon and things too fast or too small to see. Factories, bridges and power stations became subjects in their own right, and later the instruments of laboratories and hospitals. The camera has been a machine photographing other machines ever since, and its pictures have shaped how we imagine progress, and what it costs.",
      s: ["screens in the dark", "cables and connectors", "laboratories", "machines at rest", "broken devices", "charging points", "server rooms", "the inside of things", "instruments and dials", "scientific diagrams", "things under the microscope", "wind turbines", "power stations", "robots and automata", "the glow of a phone", "cameras"],
      think: ["progress", "obsolescence", "the invisible", "the scientific image", "the machine eye", "surveillance", "data", "the artificial", "control", "wonder", "repair", "the human and the machine"],
      titles: ["Machine eye", "Signal and noise", "Instructions for use", "Out of order", "Standby", "The ghost in the machine", "Moving parts", "Low battery", "System error", "In the lab", "Spare parts", "Made to last"] },

    { id: "fashion", label: "Fashion",
      gloss: "Clothes and how people wear them. What that shows or hides about who they are.",
      history: "Clothes have been central to photography since the first portrait studios, where people dressed in their best to look the part. By the 1910s fashion magazines had begun to replace drawings with photographs, and fashion photography became a place where art and commerce met. Documentary photographers meanwhile recorded what ordinary people actually wore, from work clothes to the uniforms of subcultures. Clothes in photographs carry signals about class, gender, belonging and rebellion, which is why the same jacket can look completely different on a catwalk and on a street corner.",
      s: ["what people wear", "uniforms", "second-hand clothes", "getting dressed", "what my friends wear", "the clothes I keep", "school uniform", "trainers", "hair", "jewellery", "workwear", "charity shops", "my wardrobe", "street style", "make-up", "hand-me-downs", "subcultures", "shop displays", "music scenes", "bodies", "the latest trend", "vivid colours"],
      think: ["elegance", "style", "attraction", "tribe", "trend", "shape", "texture", "commerce", "selling"],
      titles: ["Dress code", "Hand-me-downs", "Second skin", "Off the peg", "What I wore", "Uniform", "Skin deep", "Performance", "Catwalk", "Ambiguity", "On show", "Strike a pose", "Streetwear", "Tribes", "Tear sheet", "Against the backdrop", "Fashion victims", "The dressing-up box", "Not just a pretty face"] }
  ],

  /* Column 2: how you work */
  methods: [
    { id: "documentary", label: "Documentary style",
      gloss: "Pictures with the look of a record, made with an artist’s eye. Walker Evans’s term for work in the grey area between document and art.", s: ["shopfronts", "workplaces", "high streets", "people at work", "signs", "buildings as they are", "everyday interiors", "small towns", "markets", "the way things are"],
      think: ["the record", "the document", "the grey area", "the look of a document", "objectivity", "the vernacular", "plainness", "deadpan", "evidence", "care", "the mugshot", "the medical image", "the crime scene"],
      verbs: ["Documenting", "Recording", "Observing", "Analysing", "Noticing", "Framing"], short: "Documentary style",
      titles: ["As found", "On record", "Matter of fact", "Fly on the wall", "Field work", "Witness", "Day in, day out", "The facts of the matter", "Nothing added", "In plain view", "Straight photography"] },

    { id: "news", label: "Photojournalism",
      gloss: "Photographs that report what is happening, for the news and the public record. Now anyone with a phone can do it.",
      s: ["local events", "protests and marches", "the morning after", "community meetings", "a story in your area", "people affected by a decision", "queues", "notices and announcements", "what’s happening on your street", "the aftermath"],
      think: ["the story", "the event", "citizen journalism", "witness", "access", "the courtroom", "the photo essay", "news value", "the front page", "ethics", "the deadline"],
      verbs: ["Reporting", "Covering", "Following", "Witnessing", "Investigating", "Telling"],
      short: "Photojournalism",
      titles: ["On the ground", "Eyewitness", "Developing story", "The day after", "Below the fold", "Local news", "Off the record", "Caught on camera", "Here and now", "Breaking"] },
    { id: "portrait", label: "Environmental portraiture",
      gloss: "Photographing people out in the world. The location tells us something a studio couldn’t.", s: ["people at work", "neighbours", "shopkeepers", "people in their rooms", "people and their things", "local characters", "people where they belong", "club members", "people at home"],
      think: ["encounter", "respect", "consent", "the gaze", "belonging", "identity", "dignity", "collaboration"],
      verbs: ["Meeting", "Portraying", "Sitting with", "Encountering", "Respecting", "Collaborating with", "Negotiating with"], short: "Portraits in place",
      titles: ["Sitters", "In their element", "Where they stand", "At home", "Off camera", "Out and about", "Encounters", "Worlding", "This way, that way", "Hands together", "No smiling", "Over there"] },

    { id: "typology", label: "Typologies",
      gloss: "Photographing many examples of one kind of thing in exactly the same way, then showing them together so the differences appear.", s: ["front doors", "shop shutters", "chicken shops", "front gardens", "satellite dishes", "estate signs", "corner shops", "bus stops", "plastic bags", "the same thing in many places", "post boxes", "manhole covers", "shoes", "houses on one street"],
      think: ["classification", "difference", "repetition", "sameness", "the collection", "order", "comparison", "deadpan", "the archive"],
      verbs: ["Collecting", "Cataloguing", "Sorting", "Comparing", "Displaying", "Arranging"], short: "Typology",
      titles: ["Same again", "The full set", "Catalogue", "Examples", "One of each", "Collections", "Filing system", "Behind glass", "Display strategy", "Countdown", "Tally sheet", "Patterns and templates", "Repetition and pattern"] },

    { id: "return", label: "Time and return",
      gloss: "Going back to the same place or person again and again, and letting the photographs show what changes.", s: ["the same view", "the same tree", "a window", "a person over a year", "a room", "a street corner", "the sky", "a building going up", "a garden through the seasons", "the walk to school"],
      think: ["change", "duration", "the seasons", "ageing", "patience", "ritual", "repetition", "time passing"],
      verbs: ["Revisiting", "Returning to", "Repeating", "Noticing", "Waiting for"], short: "Time and return",
      titles: ["Again, again", "Every other day", "The second time", "Same time next week", "Still here", "Time after time", "Revisiting", "Déjà vu", "Come again?", "Passing time", "Always and forever", "Lost in time", "Clockwatching", "Ticking away"] },

    { id: "chance", label: "Chance and play",
      gloss: "Setting yourself rules or playing games and allowing them to help make the pictures. You’ll find things you couldn’t have planned.", s: ["whatever the dice choose", "the tenth thing you see", "what’s behind you", "the view every hundred steps", "things found by accident", "colours", "what’s on the floor", "strangers’ shoes"],
      think: ["chance", "play", "rules", "surprise", "the accidental", "games", "constraint", "freedom"],
      verbs: ["Playing with", "Gambling on", "Embracing", "Risking", "Wondering about", "Imagining", "Attempting", "Accepting"], short: "Chance procedures",
      titles: ["Heads or tails", "House rules", "Pick a card", "Left to chance", "Rules of the game", "Undecided", "A roll of the dice", "Freedom and constraint", "Unpredictable", "Viewfinders", "The cards", "Sleight of hand", "Chance-sent things", "Serendipity", "Shooting from the hip", "A cast of the dice", "Playing games, breaking the rules", "More or less", "Surprise, surprise"] },

    { id: "darkroom", label: "Darkroom experiments",
      gloss: "Working with light, chemistry and light-sensitive materials. Photograms, cyanotypes, lumen prints, pinhole cameras and mistakes worth keeping.", s: ["leaves", "lace", "hands", "things that cast shadows", "old negatives", "feathers", "glass", "keys", "threads", "flowers", "liquids", "sunlight", "things on a windowsill"],
      think: ["light", "chemistry", "the accidental", "the photogram", "materiality", "touch", "the index", "transformation", "cyanotype", "the ambrotype", "the lumen print", "the pinhole camera"],
      verbs: ["Developing", "Printing", "Drawing with light on", "Dealing with", "Observing the effects of", "Experimenting with"], short: "Darkroom",
      titles: ["Safelight", "Fixed", "Contact", "Wet prints", "Under the enlarger", "Focus finding", "The cutting room", "Lights out", "Atmosphere", "Developing", "Hanging up to dry", "The right filter", "Stop bath", "Chemical reactions", "Happy accidents"] },

    { id: "studio", label: "The Studio",
      gloss: "Controlling the light, the background and the pose. You build the picture instead of finding it.", s: ["objects on a table", "faces", "fabric", "fruit", "flowers", "props", "hands", "friends posing", "backdrops"],
      think: ["control", "artifice", "the set-up", "lighting", "performance", "illusion", "staging", "precision", "the cinematic"],
      verbs: ["Staging", "Arranging", "Lighting", "Adjusting", "Judging", "Controlling"], short: "Studio",
      titles: ["Against a white wall", "Hold still", "Set pieces", "On the table", "Backdrop", "Reflectors", "Flash light", "Tethered", "Controlled chaos", "Dressing up", "The eyes", "High lights, low lights", "Raising the tripod", "Look this way"] },

    { id: "montage", label: "Montage and collage",
      gloss: "Cutting, layering and combining images until they say more than the sum of their parts.", s: ["magazines", "old photographs", "maps", "faces", "newspapers", "found pictures", "textures", "words", "landscapes", "bodies"],
      think: ["juxtaposition", "fragments", "surrealism", "reassembly", "the cut", "appropriation", "dreams", "collision"],
      verbs: ["Cutting up", "Reassembling", "Combining", "Juxtaposing", "Swapping", "Arranging", "Experimenting with"], short: "Montage",
      titles: ["Cut and paste", "Spare parts", "The joins", "Pieces", "Fragments", "Laid out", "Jigsaw", "Assembly", "Scissors and glue", "More than the sum of the parts", "From here and there", "Found photos", "Re-made", "Second hand pictures", "Press cuttings", "Some old, some borrowed, some new"] },

    { id: "layer", label: "Layering",
      gloss: "Multiple exposures and projection: one image laid over another, in the camera or by projecting onto walls, objects and people.", s: ["faces", "windows", "trees", "walls", "projected images", "bodies", "old photographs", "cities at night", "reflections", "patterns"],
      think: ["memory", "doubling", "ghosts", "transparency", "the uncanny", "time", "dreams", "superimposition"],
      verbs: ["Layering", "Projecting onto", "Superimposing", "Combining", "Multiplying", "Adjusting", "Editing"], short: "Layering",
      titles: ["Double exposure", "Overlay", "Ghosts", "Superimposed", "Two at once", "Projections", "Second sight", "Transparency", "Afterimage", "Seeing double", "Layer by layer"] },

    { id: "text", label: "Image and text",
      gloss: "Putting words with your photographs, whether captions, found text or your own writing, and watching each change the other.", s: ["signs", "handwriting", "letters", "labels", "diaries", "captions", "notices", "maps", "receipts", "overheard words"],
      think: ["meaning", "narrative", "context", "the gap between word and image", "storytelling", "the implied story", "irony", "voice"],
      verbs: ["Writing about", "Captioning", "Naming", "Editing", "Juxtaposing", "Changing", "Affecting"], short: "Image and text",
      titles: ["Small print", "Caption required", "Some of the wrong words", "Footnotes", "In other words", "See it, say it", "This is not a pipe", "Misleading statements", "Typophoto", "One thing or another", "Photo stories", "Photopoetry"] },

    { id: "movement", label: "Movement",
      gloss: "Photographing things in motion, with blur, long exposures or a sequence of frames.", s: ["dancers", "traffic", "crowds", "water", "wind", "sport", "trains", "animals", "swings", "lights at night", "light trails", "fireworks", "clouds", "the night sky"],
      think: ["speed", "blur", "energy", "time", "rhythm", "the decisive moment", "flow", "duration", "the long exposure", "light painting", "timelapse", "the sequence", "the optical unconscious"],
      verbs: ["Following", "Chasing", "Blurring", "Waiting for", "Anticipating", "Describing"], short: "Movement",
      titles: ["Blur", "On the move", "Thirty seconds", "Not quite still", "Passing through", "Still moving", "Smudges", "In motion", "Gritty, grainy, blurry", "Streaks", "Light leaks", "Speed freak", "Timelapses", "Move it"] },

    { id: "moving", label: "Moving image",
      gloss: "Film, video and animation made with a camera. Duration, sound and the edit join the frame as things to decide.",
      s: ["stop motion", "GIFs and loops", "a short film", "a single take", "a day in a minute", "hands at work", "a walk filmed", "the view from a window", "found footage", "your street on film"],
      think: ["the edit", "film montage", "sound", "the loop", "the still and the moving", "the cinematic", "the single take", "stop motion", "found footage"],
      verbs: ["Filming", "Editing", "Looping", "Animating", "Cutting", "Sequencing"],
      short: "Moving image",
      titles: ["Rolling", "Take one", "Cut", "Loop", "Twenty-four frames", "Slow motion", "Fade to black", "Rewind", "Moving pictures", "The long take", "Frame by frame", "Credits"] },
    { id: "walking", label: "Walking",
      gloss: "Making work on foot: drifting, following a route, mapping. The walk shapes the pictures as much as the camera does.", s: ["routes", "paths", "corners", "what you pass", "edges", "footbridges", "alleys", "signposts", "the way home", "shortcuts"],
      think: ["the dérive", "wandering", "getting lost", "the journey", "mapping", "desire lines", "rhythm", "drifting", "attention"],
      verbs: ["Walking through", "Wandering through", "Mapping", "Getting lost in", "Discovering", "Becoming aware of"], short: "Walking",
      titles: ["On foot","The long way round","Detours","Off the map","Wandering","Route planner","Footnotes","Lost and found"] },

    { id: "close", label: "Close-up",
      gloss: "Getting near: details, textures and things too small to notice. Scale changes what a thing seems to be.", s: ["skin", "surfaces", "insects", "fabric", "cracks", "peeling paint", "rust", "fingertips", "leaves", "the inside of flowers"],
      think: ["scale", "texture", "detail", "abstraction", "intimacy", "the unseen", "the optical unconscious", "magnification", "touch"],
      verbs: ["Getting close to", "Magnifying", "Examining", "Analysing", "Observing", "Objectifying"], short: "Close-up",
      titles: ["Up close", "In detail", "Closer still", "Magnified", "Grain", "The small print", "Under the lens", "Within reach", "Too close for comfort", "Fine detail", "Near enough"] },

    { id: "abstract", label: "Abstraction",
      gloss: "Pattern, texture, shape and colour. What the subject is matters less than how it’s organised inside the frame.", s: ["walls", "shadows", "reflections", "patterns", "colour", "road markings", "windows", "water", "architecture", "light on surfaces"],
      think: ["form", "line", "shape", "colour", "rhythm", "flatness", "pattern", "ambiguity"],
      verbs: ["Abstracting", "Flattening", "Reducing", "Mystifying", "Obscuring", "Obfuscating", "Disrupting", "Compressing", "Framing"], short: "Abstraction",
      titles: ["Surfaces", "Out of shape", "Close enough", "Edges", "Out of focus", "Lining up", "Diagonals", "Shapeshifting", "Form factor", "Structures", "Parallel lines", "Colour chart", "Flattening", "Negative space", "Harmony and discord", "Tonal variations", "Flat against the window", "The view from here", "Landscapes undone", "Photographs are flat", "Apocalyptic wallpaper", "A field of non-colour", "The indecisive moment", "Inward, outward"] },

    { id: "self", label: "Self-portraiture and performance",
      gloss: "Putting yourself in front of the camera, as yourself or as someone else.", s: ["my face", "my reflection", "costumes", "my shadow", "my hands", "my bedroom", "characters", "disguises", "old clothes", "mirrors"],
      think: ["identity", "performance", "role play", "the mask", "self-image", "transformation", "fiction", "the gaze"],
      verbs: ["Performing", "Becoming", "Playing", "Displaying", "Fictionalising", "Claiming", "Projecting"], short: "Self-portrait",
      titles: ["Me, again", "Stand-in", "Self-timer", "Playing myself", "Me, myself and I", "Performing for the camera", "Pretending", "Dress-up", "Mirrors and windows", "Stepping out", "Who me?"] }
  ],

  /* Column 3: what it’s about */
  ideas: [
    { id: "intimacy", label: "Intimacy",
      gloss: "Closeness between people, and between photographer and subject. How near can you get, and how near should you?", noun: "intimacy", ways: ["consent", "trust", "closeness", "privacy", "disclosure", "exchange", "tenderness", "eye contact", "the distance between us"],
      titles: ["Too close", "Barely touching", "Arm’s length", "Tokens of affection", "Within reach", "The approach", "Permission granted", "You, me, we", "Our own thing", "Who we are now", "What we want"] },

    { id: "memory", label: "Memory",
      gloss: "How photographs hold on to the past, and how they change it. Family albums, found photographs, archives.", noun: "memory", ways: ["memorials", "remembrance", "memorialisation", "nostalgia", "the family album", "relics", "the archive", "forgetting", "re-photographing", "what gets forgotten"],
      titles: ["Half remembered", "From memory", "Forgotten lessons", "Before it had a name", "The album", "Holding on", "The desk drawer", "Sealed with a kiss", "Memento mori", "Memory box", "Time capsule", "The indecisive memento", "Shadows fixed forever"] },
    { id: "absence", label: "Absence",
      gloss: "What isn’t there any more, or never was. Empty rooms, missing people and the gaps a photograph can’t fill. Every photograph shows something that has gone.", noun: "absence", ways: ["emptiness", "the empty chair", "what’s left behind", "loss", "grief", "mourning", "the missing", "empty rooms", "traces of use", "the space someone left", "disappearance", "waiting for someone", "the last photograph"],
      titles: ["Not here", "Left behind", "What remains", "The empty chair", "Last seen", "Nobody home", "Vacancy", "Missing", "After", "Gone", "Room for one more", "In their absence"] },

    { id: "time", label: "Time",
      gloss: "What a photograph does to a moment: stopping it, stretching it, or showing it passing.", noun: "time", ways: ["mortality", "ephemerality", "waiting", "duration", "stillness", "memento mori", "the (in)decisive moment", "ritual", "the Anthropocene", "time passing"],
      titles: ["In the meantime", "Borrowed time", "Later than you think", "Much later", "The long exposure", "Stopwatch", "Fractions", "Still moving", "Anticipation", "Split second", "Now and then", "Clocks for seeing", "Exposure time", "Stopping time", "A parcel of time", "The delayed rays of a star", "A year’s worth of dust", "Ongoing moments", "Still going"] },

    { id: "place", label: "Place and belonging",
      gloss: "Where you’re from, where you live now, and whether either feels like home.", noun: "belonging", ways: ["gentrification", "displacement", "home", "migration", "roots", "community", "the local"],
      titles: ["No place for me", "Outside the house", "Home, more or less", "Where I’m from", "The far side", "Shoes in the hall", "Homecoming", "The lights are on", "Dinnertime", "Welcoming"] },

    { id: "identity", label: "Gender and identity",
      gloss: "How we’re seen and how we see ourselves. Femininity, masculinity, and everything between and beyond them.", noun: "identity", ways: ["feminism", "the gaze", "masculinity", "self-image", "stereotypes", "status", "representation", "the roles we play"],
      titles: ["Playing the part", "Who’s asking?", "Little women", "Boys don’t", "Dressing up", "Trying it on for size", "Body talk", "Under my skin", "The real me", "Great expectations", "Rules of the game", "Smash the patriarchy", "Taking up space"] },

    { id: "body", label: "The body",
      gloss: "Bodies as they really are: ageing, resting, working, cared for.", noun: "the body", ways: ["objectification", "care", "ageing", "labour", "performance", "rest", "touch"],
      titles: ["Bodies in time", "Resting", "Hold still", "Skin tone", "Fragile", "The tender touch", "Bedscapes", "Beauty spot", "Dog tired", "Relaxation", "Holding on"] },

    { id: "ecology", label: "Ecology",
      gloss: "How people have shaped the natural world, and what’s being lost. Landscapes that were made, not found.", noun: "ecology", ways: ["the Anthropocene", "extraction", "regeneration", "waste", "rewilding", "climate", "the altered landscape", "what’s being lost"],
      titles: ["Unseen roads", "Soft ground", "After the flood", "Weeds", "The undertow", "Constructed landscapes", "Edgelands", "The garden", "Food for thought", "The potting shed", "Slash and burn", "The warming world", "Regeneration", "Rewilding", "Allotments"] },

    { id: "light", label: "Light",
      gloss: "Light as the subject: shadows, reflections, the time of day.", noun: "light", ways: ["radiant energy", "shadow", "exposure", "darkness", "reflection", "the index", "the time of day"],
      titles: ["Darkness, backlit", "A change in the light", "The curtain edges", "Light works", "First light", "Dusk", "Before sunrise", "Shadowplay", "Falloff", "The surface of things", "Reflected glory", "The blue hour", "Equivalents", "Aubade", "Noticing the light", "Shadow catchers", "Light travels in straight lines", "A window on the world", "Magic", "Light left on the screen", "Shadows fixed forever"] },
    { id: "space", label: "Space",
      gloss: "What happens when the world is flattened into a rectangle. Depth, distance, focus, and what the camera brings together or pulls apart.", noun: "space", ways: ["flattening", "depth of field", "focus", "perspective", "the vantage point", "foreground and background", "scale", "near and far", "the frame", "cropping", "empty space", "layers", "what’s hidden behind", "the picture plane"],
      titles: ["Near and far", "Flatland", "Depth of field", "The picture plane", "Foreground", "Shallow focus", "Vanishing points", "In between", "Negative space", "Out of reach", "Folded space", "Room to breathe"] },
    { id: "material", label: "Materiality",
      gloss: "The photograph as a thing: the print, the paper, the chemistry, the book, the zine, the wall and the screen. What a photograph is made of changes what it means.", noun: "materiality", ways: ["the print", "paper and surface", "grain and noise", "chemistry", "the size of the print", "the book", "the zine", "the wall", "photosculpture", "touch", "the screen", "damage and wear", "the object"],
      titles: ["Handle with care", "Object lesson", "Fibre based", "Silver and gelatin", "Surface tension", "Fold here", "Wet print", "Print run", "The thing itself", "Not to scale", "Paper weight", "Hold it in your hands"] },

    { id: "truth", label: "Truth and fiction",
      gloss: "Photographs look true. What happens when you stage, edit or invent?", noun: "truth and fiction", ways: ["indeterminacy", "ambiguity", "evidence", "manipulation", "staging", "authenticity", "half-truths", "belief"],
      titles: ["Almost true", "Fabrications", "A version of events", "The decoy", "Some of the truth", "The grey area", "Documentary uncertainty", "Double vision", "Believable fictions", "Seeing isn’t believing", "Doubt", "Unreliable facts", "Documentary style", "Snapshot lies", "Photographs are illusions", "Photography is slippery", "Signs that don’t say what they mean"] },

    { id: "knowing", label: "Seeing and knowing",
      gloss: "Photography as a way of finding things out: observation, evidence and measurement, and how much the person looking changes what is seen.", noun: "observation", ways: ["observation", "analysis", "objectivity and subjectivity", "evidence", "measurement", "the scientific image", "the specimen", "chemical reactions", "the record", "classification"],
      titles: ["Field notes", "Observations", "Under the microscope", "Specimen", "Exhibit A", "Control", "The experiment", "Lab conditions", "Proof", "Hypothesis", "Results may vary", "Fair test", "Sample size"] },
    { id: "beauty", label: "Beauty and ugliness",
      gloss: "What makes a picture satisfying, and what happens when you disturb it. Balance and harmony, but also the awkward, the disgusting and the abject. Who decides what is beautiful?", noun: "beauty", ways: ["balance", "harmony", "discord", "tension", "symmetry", "the awkward", "ugliness", "disgust", "the abject", "the grotesque", "taste", "the sublime", "the pleasing and the strange"],
      titles: ["Pretty ugly", "Unsightly", "Fair and foul", "Bad taste", "Off balance", "Too much", "Abject", "Lovely", "Discord", "Beautiful things", "Hard to look at", "The awkward age"] },

    { id: "power", label: "Power and visibility",
      gloss: "Who gets photographed, who does the photographing, and who is left out.", noun: "visibility", ways: ["politics", "democracy", "protest", "surveillance", "propaganda", "status", "display", "persuasion", "social justice", "gentrification", "exchange", "who gets left out"],
      titles: ["The embargo", "Without a witness", "Who’s counting", "Out of the picture", "Permission", "Power games", "Coercion", "The other side of the fence", "Out of shot", "Unrepresented", "The polling station", "Protest shots", "Have your say", "Who holds the power?", "The cold-hearted eye", "Powerful weapon", "Balancing the scales", "Use at your peril", "Surface values"] },

    { id: "meaning", label: "Meaning and context",
      gloss: "How photographs mean: what’s in them, how they’re made, and where and how they’re seen. Move a picture and its meaning moves too.", noun: "meaning",
      ways: ["content","form","context","the frame","cropping","juxtaposition","sequence","the implied story","captions","display","persuasion","circulation","indeterminacy","the wildness of photographs"],
      titles: ["In context","Out of context","Reading between the lines","Second reading","Depends who’s asking","Change of scene","Messages without a code"] },

    { id: "unsayable", label: "The ineffable",
      gloss: "Ineffable means too great or too strange to be put into words. Silence, wonder, the uncanny: the feeling a photograph gives you that you can’t explain.", noun: "the unsayable",
      ways: ["the ineffable","silence","wonder","the uncanny","the unseen","the punctum","what stays unsaid"],
      titles: ["Lost for words","Unspoken","Nothing to add","Speechless","The quiet part","Beyond words","Something and nothing"] }
  ],

  /* Stage 2 switches. Each end REPLACES the "how" half of the second line with its own "say".
     Only one of these can be on at a time, except Felt/Thought, which changes the kind of line:
     Felt turns it into a question, Thought into a short statement of what it studies. */
  /* Titles that could belong to almost anything */
  anything: ["A minor key", "The end of the beginning", "Not solving but moving", "What remains unsaid", "Somewhere near the middle", "The rest is guesswork", "Nearly visible", "In no particular order", "What nobody asked", "A hunch", "Five words for the sea", "Still to come", "Of no fixed shape", "The trouble with endings", "A slow turning", "Only in passing", "Afterwards", "An open secret", "Exposure", "Developing", "Negative", "Positive", "In the frame", "Point of view", "Off camera", "Wide angle", "Depth of field", "Close up", "Second look", "Taken", "Overexposed", "Grain", "Focus", "Common ground", "Making do", "Small change", "Standing room", "Holding pattern", "Second nature", "Fair weather", "Lost property", "Nothing to see here", "Make yourself at home", "Mind how you go", "Keeping up appearances", "Back to back", "For the record", "On the surface", "Taking place", "Settling in", "Plain sight", "Room to breathe", "Getting on", "Making a scene", "A perfect tangle", "Pushing the boundaries", "Life lessons", "After the taking", "This, not that", "Why this, and not that?", "Where to place the edges", "Eyes wide shut", "Running themes", "New ways of looking", "At war with the obvious", "Where does the frame fall?", "A sentence without grammar", "Messages without a code", "Smacks of trouble", "Keep going", "Less is more (more or less)", "Plenty of context for thought"],

  /* Interrupt: one press at the end, ideally by someone else */
  /* Word tray (stage 1, mockup): lists students build their own subtitles from */
  tray: {
    verbs: ["Noticing", "Attending to", "Finding", "Paying attention to", "Observing", "Looking at", "Looking again at", "Re-seeing", "Analysing", "Investigating", "Documenting", "Recording", "Capturing", "Collecting", "Cataloguing", "Mapping", "Following", "Revisiting", "Listening to", "Measuring", "Framing", "Staging", "Arranging", "Constructing", "Imagining", "Questioning", "Challenging", "Celebrating", "Mourning", "Elevating", "Embracing", "Playing with", "Getting close to", "Searching for", "Inventing", "Hiding", "Making", "Reconstructing", "Considering", "Returning to", "Picturing", "Memorialising", "Reflecting on", "Concentrating on"],
    questions: ["Why photograph …?", "Why look at …?", "What is missing from …?", "Who gets to photograph …?", "What does light do to …?", "What happens to … when no one is looking?", "When is it not OK to photograph …?", "How close can I get to …?", "Who are … for?", "What can’t be said about …?", "Are … worth a second look?", "What can … teach us about photography?", "What happens when I photograph …?", "How does photography help me to notice …?", "What can photography teach us about …?", "How does photography change my relationship to …?", "What do photographs of … remember?", "Can a photograph show … changing?", "Can … feel like home?", "Where is the body in …?", "What will be left of …?", "What can a photograph of … prove?", "Who is missing from photographs of …?", "What do photographs of … mean?"],
    descriptions: ["A study of …", "A record of …", "A journey into …", "An inside look at …", "The ethics of …", "The politics of …", "The poetry of …", "The art of …", "The role of …", "The other side of …", "The search for …", "Photographic strategies for …", "An attempt to photograph …", "Capturing the essence of …", "Wondering about …", "An analysis of …", "Peeling back the surface of …", "An engagement with …", "A catalogue of …"],
    quotations: ["“Only five minutes every day are interesting. I want to show the rest.” Hans-Peter Feldmann", "“The camera is an instrument that teaches people how to see without a camera.” Dorothea Lange", "“I photograph to find out what something will look like photographed.” Garry Winogrand", "“A photograph is a secret about a secret.” Diane Arbus", "“To photograph is to appropriate the thing photographed.” Susan Sontag"],
    /* Credits: who a statement or borrowed term comes from. Not always a direct quotation; shown as "after …" */
    credits: {
      "Photographs can hurt": "Ariella Azoulay",
      "Nothing is ordinary": "Alvin Langdon Coburn",
      "The camera is never neutral": "John Tagg",
      "Every picture leaves something out": "Garry Winogrand",
      "Seeing isn’t believing": "John Berger",
      "Photography is theft": "Seiichi Furuya",
      "Photographs start with everything": "John Szarkowski",
      "Photographs deal in surfaces": "Tod Papageorge",
      "Photographs can’t tell stories": "Garry Winogrand",
      "Photographs organise chaos": "Roger Ballen",
      "Photographs are commodities": "Clive Scott",
      "Photographs are inadequate and overwhelming": "John Tagg",
      "There are too many photographs": "Joachim Schmid",
      "A photograph can never be still": "Thomas Nail",
      "Reality is a photocollage": "Luigi Ghirri",
      "A photograph is a consolation": "Thierry de Duve",
      "Photographs are acts of love": "Hervé Guibert",
      "Photographs are like footprints or death masks": "Susan Sontag",
      "Stupidly there": "Abigail Solomon-Godeau",
      "Mirrors with a memory": "Oliver Wendell Holmes Sr",
      "A vulgar addiction": "Thomas Bernhard",
      "A pile of fragments": "Italo Calvino",
      "Silent surfaces": "Vilém Flusser",
      "A universe of dots": "Don DeLillo",
      "Certificates of presence": "Roland Barthes",
      "Concrete fictions": "John Szarkowski",
      "Everything is propaganda": "Dorothea Lange",
      "All photographs are manipulations": "Martha Rosler",
      "A photographer is a kind of tourist": "Susan Sontag",
      "Technical perfection is boring": "Andreas Feininger",
      "You have to be ready for luck": "Neil Leifer",
      "Photographs are fictions based on reality": "Martin Parr",
      "f/8 and be there": "Weegee",
      "Photography is 99.9% failure": "Alex Webb",
      "Everything is interesting, even your doorstep": "Anna Fox",
      "It’s easy to be a competent photographer": "Chuck Close",
      "Photographers are detail workers": "Allan Sekula"
    },
    statements: ["Photographs can hurt", "Nothing is ordinary", "The camera is never neutral", "Every picture leaves something out", "Seeing isn’t believing", "Photography is theft", "Photographs start with everything", "Photographs deal in surfaces", "Photographs can’t tell stories", "Photographs organise chaos", "Photographs are commodities", "Photographs are inadequate and overwhelming", "There are too many photographs", "A photograph can never be still", "Reality is a photocollage", "A photograph is a consolation", "Photographs are acts of love", "Photographs are like footprints or death masks", "Everything is propaganda", "All photographs are manipulations", "A photographer is a kind of tourist", "Technical perfection is boring", "You have to be ready for luck", "Photographs are fictions based on reality", "f/8 and be there", "Photography is 99.9% failure", "Everything is interesting, even your doorstep", "It’s easy to be a competent photographer", "Photographers are detail workers"],
    borrowed: ["Terrain vague", "Convulsive beauty", "Et in Arcadia ego", "Transitional objects", "The flâneuse", "Memento mori", "The uncanny", "Edgelands", "Vernacular", "Wabi-sabi", "Are-bure-boke", "Making strange", "Mise en scène", "The sublime", "Mirrors and windows", "Happy accidents", "Mise en abyme", "Conversation piece", "Uncommon places", "The everyday", "Stupidly there", "What things look like photographed", "New facts", "Pictures within pictures", "The grey area", "Documentary uncertainty", "The poetic image", "The ethics of looking", "Paying attention", "Slowing down", "Personal effects", "Clocks for seeing", "The adventure of photography", "Objects and things", "Mirrors with a memory", "A vulgar addiction", "A pile of fragments", "Silent surfaces", "A universe of dots", "Certificates of presence", "Concrete fictions"],
    /* Ideas the tray leaves out (verbs, clauses) and singular ideas it makes plural */
    ideaSkip: ["attending to", "noticing", "finding", "getting lost", "re-photographing", "staging", "keeping things close", "the index", "what gets kept", "who gets under-represented", "who the city is for"],
    ideaPlural: {"shadow": "shadows", "reflection": "reflections", "encounter": "encounters", "texture": "textures", "shape": "shapes", "pattern": "patterns", "trend": "trends", "tribe": "tribes", "sequence": "sequences", "the specimen": "specimens", "the selfie": "selfies", "the gift": "gifts", "intervention": "interventions", "ritual": "rituals", "memorial": "memorials"}
  },
  interrupt: {
    /* About: questions with a gap (…) for the thing being photographed. Each must read for a plural (housing estates), a singular (breakfast) and an idea (encounters, the overlooked) */
    about: ["Who would hate a photograph of …?", "What would a photograph of … leave out?", "Who else has a stake in …?", "Try photographing … from where you’d never normally stand.", "How would someone from another country photograph …?", "What’s the most boring photograph of … you could make? Make it.", "Have you thought about photographing … at night?", "Is there a sound that goes with …? Can a photograph show it?", "What would you miss most if … disappeared?", "Try photographing … in the rain.", "Who else has photographed …? Find one, then do something different.", "Try photographing … as if for an estate agent. Then as if for the police.", "Photograph … in the morning and again in the evening. What changed?", "What’s just outside the frame when you photograph …?", "Have you thought about photographing … from knee height?", "Could you photograph … without showing anything directly?", "What do you already believe about …? Try to photograph the opposite."],
    /* Practical: plain instructions a teacher might give, easy to follow or refuse */
    practical: ["Make notes.", "Use one camera and stick with it.", "Shoot on film.", "Go at a different time of day.", "Use a tripod.", "Work in black and white.", "Ask permission first.", "Take twelve photographs on the first day. No more.", "Shoot everything square.", "Use one lens only.", "Decide where to stand before you raise the camera.", "Take someone with you.", "Go out when it rains.", "Go back when the light changes.", "Walk there.", "Make a panorama.", "Make multiple exposures.", "Use a long lens."],
    /* Quizzical: suggestions in the spirit of Oblique Strategies */
    quizzical: ["Start with the edges.", "Get too close.", "Don’t look through the viewfinder.", "Take some dice.", "Start at the end.", "Go back to your second idea.", "Make the mistake on purpose.", "Photograph what’s behind you.", "Only after dark.", "Within a hundred steps of home.", "Through a window.", "Only what’s left behind.", "What would you do if nobody would ever see it?", "Leave out the obvious.", "Make it smaller.", "Wait longer than is comfortable.", "One roll of film. No more.", "Turn round.", "What did you nearly photograph?", "What happens to the quality of your looking when you have your camera with you?", "How does a camera change your seeing?", "Finish the project you began. (Mark Power)", "Nothing happens when you sit at home. (Elliott Erwitt)", "Learn what to leave out. (after Gertrude Käsebier)", "Display the prints upside down.", "Give the camera to someone else.", "Don’t explain.", "Go back later.", "Shoot backwards.", "Photograph your journey, not the destination.", "Delete every other image.", "Stop before you’ve finished.", "Show them in reverse order.", "Hide."]
  },
};
