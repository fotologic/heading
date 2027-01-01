/* Something to try: short experiments for the Decide step.
   m = how you work (the method's id in words.js), or "any" for anyone.
   t = the experiment. a = who it's after, if anyone (all from The Photographer's Playbook, Aperture, 2014).
   s, i = the subjects and ideas it suits (ids from words.js). k = words in a title that should bring it up (singular).
   w = true if it works with any subject: the app then adds "Try it with windows", using the student's own subject.
   go = true if it could send someone somewhere unfamiliar: adds the line about telling someone.
   Edited in the Claude Doc "Heading: something to try". */
window.HEADING_TRY = {
  book: "https://store.aperture.org/products/the-photographers-playbook",
  after: "Afterwards, ask yourself: what did doing it this way change?",
  safe: "Tell someone where you’re going, or take a friend.",
  list: [
    { m: "any", t: "Photograph for a whole month without looking at any of your pictures.", i: "time knowing", w: true },
    { m: "any", t: "Use a single focal length for your entire investigation.", i: "space knowing", w: true },
    { m: "any", t: "Photograph everything at the widest/smallest aperture setting on your camera.", i: "space light knowing", w: true },
    { m: "any", t: "Photograph something you can’t see.", a: "Gerry Badger", i: "unsayable absence knowing", k: "wind silence invisible ghost air sound absence missing" },
    { m: "any", t: "Make photographs that you think will be unsuccessful. How bad were they?", a: "Adam Bell", i: "beauty knowing", k: "mistake failure ugly", w: true },
    { m: "any", t: "Make a photograph for a photographer you admire.", a: "Lucas Blalock", i: "meaning", w: true },
    { m: "any", t: "Stop photographing for a whole week. Make a list or short descriptions of everything you were tempted to photograph.", a: "Aleix Plademunt", s: "everyday", i: "absence knowing" },

    { m: "documentary", t: "Photograph a room as if for an estate agent. Then photograph it as if for a detective.", s: "domestic urban", i: "truth meaning absence space", k: "room bedroom kitchen house home window door hallway stair" },
    { m: "documentary", t: "Make photographs of things that you think nobody else has noticed.", a: "Melanie Bonajo", s: "everyday street things nature", i: "knowing", k: "overlooked unnoticed ordinary", w: true },
    { m: "documentary", t: "Make some photographs that tell the truth.", a: "Gregory Halpern", s: "family me events", i: "truth power", k: "truth lie honest", w: true },
    { m: "documentary", t: "Make a photograph that looks like it was made in the future.", a: "Will Rogan", s: "tech urban", i: "time truth ecology", k: "future", w: true },

    { m: "news", t: "Go to an event. Photograph everything except the event.", s: "events love street", i: "power absence", k: "crowd festival match concert wedding party football" },
    { m: "news", t: "Tell a story in eight photos or less.", a: "Jane Evelyn Atwood", s: "family events love street", i: "meaning", k: "story", w: true },
    { m: "news", t: "Imagine you met an extra-terrestrial and had to explain what life was like on Earth using only 5 photographs. Which would you share?", a: "Jeff Jacobson", s: "everyday nature tech", i: "meaning power ecology" },

    { m: "portrait", t: "Make a portrait of a friend with the friend out of the picture.", s: "family domestic things", i: "absence identity intimacy", k: "friend portrait bedroom" },
    { m: "portrait", t: "Attempt to photograph someone’s aura.", a: "Bill Armstrong", s: "family me", i: "unsayable light identity", k: "friend face" },
    { m: "portrait", t: "Make photographs of a group that you belong to.", a: "Greta Pratt", s: "love family events", i: "identity place", k: "team club family friend group" },
    { m: "portrait", t: "Do a fashion shoot in a really depressing place.", a: "Paul Schiek", s: "fashion urban", i: "beauty place", k: "clothes fashion dress shoe" },

    { m: "typology", t: "Find twelve of the same thing before lunch. Stand in the same place for each.", s: "everyday street urban things domestic nature", i: "knowing", k: "window door chair shoe tree bin car sign", w: true },
    { m: "typology", t: "Make a typology with one picture that doesn’t belong. See if anyone notices.", s: "things everyday urban fashion", i: "truth knowing", k: "window door chair shoe tree", w: true },
    { m: "typology", t: "Try to photograph everything you consume in a single hour/day.", a: "Jacqueline Hassink", s: "everyday domestic things tech", i: "time body ecology material", k: "food breakfast rubbish screen phone" },
    { m: "typology", t: "Make an alphabet of photographs.", a: "Susan Meiselas", s: "street urban everyday things", i: "meaning", k: "sign letter", w: true },

    { m: "return", t: "Find an old family photograph. Stand where the photographer stood and take it again.", s: "family domestic me", i: "memory time absence place", k: "family childhood mother father grandparent" },
    { m: "return", t: "Revisit the same place repeatedly, starting at 7am and ending at 7pm. You may make several visits over a number of days.", a: "James Benning", s: "urban nature street domestic", i: "time place light", k: "window light shadow street park sky", w: true },
    { m: "return", t: "Photograph the same park bench at least 30 times.", a: "Alessandra Sanguinetti", s: "nature street urban everyday", i: "time place", k: "bench park chair tree" },

    { m: "chance", t: "Never look through the viewfinder or at the screen when you press the shutter.", s: "street events me", i: "knowing", w: true },
    { m: "chance", t: "Use a random number generator app (or dice) to decide where you go and where you point the camera.", go: true, s: "street urban", i: "place knowing" },
    { m: "chance", t: "Ask someone else to make your photographs for you. Give them very precise instructions.", a: "Tim Barber", s: "me family", i: "power meaning", w: true },
    { m: "chance", t: "Photograph with your non-dominant eye. You may need to wear an eye patch to cover the dominant one.", a: "Melinda Gibson", i: "body knowing", k: "eye", w: true },
    { m: "chance", t: "Photograph algorithmically.", a: "Trevor Paglen", s: "tech urban", i: "power knowing", k: "data computer phone screen", w: true },

    { m: "darkroom", t: "Make a photogram portrait of someone using only what’s in their pockets.", s: "family things fashion", i: "identity absence intimacy", k: "portrait pocket friend" },
    { m: "darkroom", t: "Leave an object on photographic paper on a windowsill for a week. Don’t fix the print. Decide who gets to see it before it changes.", s: "things nature domestic", i: "time light memory material", k: "window windowsill leaf flower sun shadow light" },
    { m: "darkroom", t: "If you have access to a darkroom, bend, fold, crumple, tear, or carve the paper before you use it.", a: "Catharine Maloney", i: "material beauty", k: "paper skin tear", w: true },

    { m: "studio", t: "Light an apple as if it had done something wrong.", s: "things", i: "light meaning power", k: "fruit food apple" },
    { m: "studio", t: "Build a landscape on a table. Keep photographing it until somebody believes it.", s: "things nature domestic", i: "truth space", k: "landscape mountain sea" },
    { m: "studio", t: "Use photographs to prove a scientific or mathematical theory.", a: "John Baldessari", s: "nature tech", i: "truth knowing", k: "science water light shadow" },
    { m: "studio", t: "Choose one of your favourite photographs. Try to recreate it as precisely as possible.", a: "J Carrier and Takashi Homma", i: "truth memory meaning" },
    { m: "studio", t: "Photograph a book in as many different ways as possible.", a: "Willie Osterman", s: "things domestic", i: "material knowing", k: "book" },
    { m: "studio", t: "Buy something inexpensive from a charity shop or flea market. Photograph it as if it’s unbelievably valuable.", a: "Sarah Palmer", s: "things fashion love", i: "beauty truth material", k: "toy shop object" },

    { m: "montage", t: "Make a collage by only taking things away.", i: "absence material", w: true },
    { m: "montage", t: "Combine family photographs with new images made by you.", a: "Theo Baart", s: "family me", i: "memory time identity", k: "family childhood mother father" },
    { m: "montage", t: "Photograph a clockwork orange.", a: "Sasha Rudensky", s: "things", i: "unsayable meaning", k: "orange fruit" },

    { m: "layer", t: "Photograph with your phone. Then take carefully composed pictures of the pictures on the phone screen.", s: "tech everyday", i: "material meaning space", k: "phone screen reflection window", w: true },
    { m: "layer", t: "Project a photograph of a place onto somebody who has never been there.", s: "family me domestic", i: "place memory body light", k: "home wall skin" },
    { m: "layer", t: "Try to photograph a nightmare.", a: "Miranda July", s: "me domestic", i: "unsayable truth memory", k: "dream sleep bed night dark fear" },
    { m: "layer", t: "Make photographs that are half inside and half outside.", a: "Gary Schneider", s: "domestic urban street nature", i: "space light place", k: "window door glass curtain room threshold reflection" },

    { m: "text", t: "Photograph only shop signs. Put them in an order that says something.", s: "street urban events", i: "meaning", k: "shop sign window market street" },
    { m: "text", t: "Put one photograph, one object and one text together to present or reveal an enigma. All of the items can be found, including the photograph.", a: "Michael Ashkin", s: "things family", i: "meaning unsayable memory", k: "secret mystery object" },
    { m: "text", t: "Choose, or randomly select, an interesting word e.g. heist or funambulist. Make a set of photographs inspired by the word.", a: "Robin Maddock", i: "meaning unsayable", k: "word" },
    { m: "text", t: "Read the first page of a story. Make photographs suggested by the words in it.", a: "Darin Mickey", i: "meaning unsayable", k: "book story" },

    { m: "movement", t: "Keep the camera still. Allow the world to move.", s: "street events urban nature domestic", i: "time", k: "window crowd traffic train water curtain", w: true },
    { m: "movement", t: "Photograph something that never moves so that it seems to be moving.", s: "urban things nature", i: "truth time", k: "building tree statue chair wall" },
    { m: "movement", t: "Make exposures that last as long as one breath.", s: "me nature family", i: "body time light intimacy", k: "breath sleep", w: true },
    { m: "movement", t: "Photograph one hand clapping.", a: "Raimundas Malašauskas", s: "me", i: "body unsayable absence", k: "hand silence" },

    { m: "moving", t: "Make short videos that are like photographs.", s: "everyday nature domestic street", i: "time", k: "window curtain water shadow", w: true },
    { m: "moving", t: "Film one place and record the sound in another. Put them together.", s: "urban street nature domestic", i: "place truth meaning", k: "sound silence" },

    { m: "walking", t: "Take a bus to the end of the line. Photograph what you find.", go: true, s: "street urban", i: "place", k: "bus road edge suburb" },
    { m: "walking", t: "Throw darts at a map (or a digital equivalent). Photograph there.", go: true, s: "street urban nature", i: "place", k: "map" },
    { m: "walking", t: "Walk a route you know well, four times as slowly as usual.", s: "street everyday urban nature", i: "time place knowing", k: "street road path walk" },
    { m: "walking", t: "Go for a walk. Set the timer on your phone to 5 minutes. Make a photograph every time the alarm sounds. Keep going until you have at least 20 photographs.", a: "Lewis Chaplin", s: "street nature urban everyday", i: "time", k: "street path walk" },
    { m: "walking", t: "Draw a shape on a map of your local area. Try to walk it. Make photos along the way, standing as close to the line as possible.", a: "Matthew Connors", go: true, s: "street urban nature", i: "place space power", k: "map line path fence" },

    { m: "close", t: "Get so near that nobody can name it. Take one step back. Stop when they can.", s: "things nature fashion everyday", i: "knowing material body", k: "skin texture rust fabric flower insect", w: true },
    { m: "close", t: "Spend an hour photographing one square metre of ground.", s: "nature everyday street", i: "ecology knowing place", k: "ground pavement grass garden soil" },
    { m: "close", t: "Photograph a secret.", a: "Jaap Scheeren", s: "me family", i: "intimacy unsayable truth", k: "secret" },

    { m: "abstract", t: "Photograph a piece of music with nothing musical in the picture.", i: "unsayable", k: "music sound rhythm" },
    { m: "abstract", t: "Make 20 beautiful photographs of a blank piece of A4 paper.", a: "Denis Defibaugh", s: "things", i: "light beauty material", k: "paper white shadow light" },
    { m: "abstract", t: "Make a photograph of nothing.", a: "Amy Elkins", i: "absence unsayable space", k: "nothing empty emptiness silence" },
    { m: "abstract", t: "Photograph black and white subjects in colour.", a: "John Pfahl", s: "urban things fashion", i: "light beauty", k: "black white colour" },

    { m: "self", t: "Make a self-portrait in which you’re very hard to find.", s: "me domestic", i: "identity absence truth power", k: "me self mirror reflection" },
    { m: "self", t: "Make a set of photographs by an imaginary photographer you have invented. What’s it like photographing as someone else?", a: "Adam Broomberg and Oliver Chanarin", s: "me", i: "identity truth power", w: true }
  ]
};
