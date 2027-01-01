/* Something to try: short experiments for the Decide step.
   m = how you work (the method's id in words.js), or "any" for anyone.
   t = the experiment. a = who it's after, if anyone (all from The Photographer's Playbook, Aperture, 2014).
   go = true if it could send someone somewhere unfamiliar: adds the line about telling someone.
   Edited in the Claude Doc "Heading: something to try". */
window.HEADING_TRY = {
  book: "https://store.aperture.org/products/the-photographers-playbook",
  after: "Afterwards, ask yourself: what did doing it this way change?",
  safe: "Tell someone where you’re going, or take a friend.",
  list: [
    { m: "any", t: "Photograph for a whole month without looking at any of your pictures." },
    { m: "any", t: "Use a single focal length for your entire investigation." },
    { m: "any", t: "Photograph everything at the widest/smallest aperture setting on your camera." },
    { m: "any", t: "Photograph something you can’t see.", a: "Gerry Badger" },
    { m: "any", t: "Make photographs that you think will be unsuccessful. How bad were they?", a: "Adam Bell" },
    { m: "any", t: "Make a photograph for a photographer you admire.", a: "Lucas Blalock" },
    { m: "any", t: "Stop photographing for a whole week. Make a list or short descriptions of everything you were tempted to photograph.", a: "Aleix Plademunt" },

    { m: "documentary", t: "Photograph a room as if for an estate agent. Then photograph it as if for a detective." },
    { m: "documentary", t: "Make photographs of things that you think nobody else has noticed.", a: "Melanie Bonajo" },
    { m: "documentary", t: "Make some photographs that tell the truth.", a: "Gregory Halpern" },
    { m: "documentary", t: "Make a photograph that looks like it was made in the future.", a: "Will Rogan" },

    { m: "news", t: "Go to an event. Photograph everything except the event." },
    { m: "news", t: "Tell a story in eight photos or less.", a: "Jane Evelyn Atwood" },
    { m: "news", t: "Imagine you met an extra-terrestrial and had to explain what life was like on Earth using only 5 photographs. Which would you share?", a: "Jeff Jacobson" },

    { m: "portrait", t: "Make a portrait of a friend with the friend out of the picture." },
    { m: "portrait", t: "Attempt to photograph someone’s aura.", a: "Bill Armstrong" },
    { m: "portrait", t: "Make photographs of a group that you belong to.", a: "Greta Pratt" },
    { m: "portrait", t: "Do a fashion shoot in a really depressing place.", a: "Paul Schiek" },

    { m: "typology", t: "Find twelve of the same thing before lunch. Stand in the same place for each." },
    { m: "typology", t: "Make a typology with one picture that doesn’t belong. See if anyone notices." },
    { m: "typology", t: "Try to photograph everything you consume in a single hour/day.", a: "Jacqueline Hassink" },
    { m: "typology", t: "Make an alphabet of photographs.", a: "Susan Meiselas" },

    { m: "return", t: "Find an old family photograph. Stand where the photographer stood and take it again." },
    { m: "return", t: "Revisit the same place repeatedly, starting at 7am and ending at 7pm. You may make several visits over a number of days.", a: "James Benning" },
    { m: "return", t: "Photograph the same park bench at least 30 times.", a: "Alessandra Sanguinetti" },

    { m: "chance", t: "Never look through the viewfinder or at the screen when you press the shutter." },
    { m: "chance", t: "Use a random number generator app (or dice) to decide where you go and where you point the camera.", go: true },
    { m: "chance", t: "Ask someone else to make your photographs for you. Give them very precise instructions.", a: "Tim Barber" },
    { m: "chance", t: "Photograph with your non-dominant eye. You may need to wear an eye patch to cover the dominant one.", a: "Melinda Gibson" },
    { m: "chance", t: "Photograph algorithmically.", a: "Trevor Paglen" },

    { m: "darkroom", t: "Make a photogram portrait of someone using only what’s in their pockets." },
    { m: "darkroom", t: "Leave an object on photographic paper on a windowsill for a week. Don’t fix the print. Decide who gets to see it before it changes." },
    { m: "darkroom", t: "If you have access to a darkroom, bend, fold, crumple, tear, or carve the paper before you use it.", a: "Catharine Maloney" },

    { m: "studio", t: "Light an apple as if it had done something wrong." },
    { m: "studio", t: "Build a landscape on a table. Keep photographing it until somebody believes it." },
    { m: "studio", t: "Use photographs to prove a scientific or mathematical theory.", a: "John Baldessari" },
    { m: "studio", t: "Choose one of your favourite photographs. Try to recreate it as precisely as possible.", a: "J Carrier and Takashi Homma" },
    { m: "studio", t: "Photograph a book in as many different ways as possible.", a: "Willie Osterman" },
    { m: "studio", t: "Buy something inexpensive from a charity shop or flea market. Photograph it as if it’s unbelievably valuable.", a: "Sarah Palmer" },

    { m: "montage", t: "Make a collage by only taking things away." },
    { m: "montage", t: "Combine family photographs with new images made by you.", a: "Theo Baart" },
    { m: "montage", t: "Photograph a clockwork orange.", a: "Sasha Rudensky" },

    { m: "layer", t: "Photograph with your phone. Then take carefully composed pictures of the pictures on the phone screen." },
    { m: "layer", t: "Project a photograph of a place onto somebody who has never been there." },
    { m: "layer", t: "Try to photograph a nightmare.", a: "Miranda July" },
    { m: "layer", t: "Make photographs that are half inside and half outside.", a: "Gary Schneider" },

    { m: "text", t: "Photograph only shop signs. Put them in an order that says something." },
    { m: "text", t: "Put one photograph, one object and one text together to present or reveal an enigma. All of the items can be found, including the photograph.", a: "Michael Ashkin" },
    { m: "text", t: "Choose, or randomly select, an interesting word e.g. heist or funambulist. Make a set of photographs inspired by the word.", a: "Robin Maddock" },
    { m: "text", t: "Read the first page of a story. Make photographs suggested by the words in it.", a: "Darin Mickey" },

    { m: "movement", t: "Keep the camera still. Allow the world to move." },
    { m: "movement", t: "Photograph something that never moves so that it seems to be moving." },
    { m: "movement", t: "Make exposures that last as long as one breath." },
    { m: "movement", t: "Photograph one hand clapping.", a: "Raimundas Malašauskas" },

    { m: "moving", t: "Make short videos that are like photographs." },
    { m: "moving", t: "Film one place and record the sound in another. Put them together." },

    { m: "walking", t: "Take a bus to the end of the line. Photograph what you find.", go: true },
    { m: "walking", t: "Throw darts at a map (or a digital equivalent). Photograph there.", go: true },
    { m: "walking", t: "Walk a route you know well, four times as slowly as usual." },
    { m: "walking", t: "Go for a walk. Set the timer on your phone to 5 minutes. Make a photograph every time the alarm sounds. Keep going until you have at least 20 photographs.", a: "Lewis Chaplin" },
    { m: "walking", t: "Draw a shape on a map of your local area. Try to walk it. Make photos along the way, standing as close to the line as possible.", a: "Matthew Connors", go: true },

    { m: "close", t: "Get so near that nobody can name it. Take one step back. Stop when they can." },
    { m: "close", t: "Spend an hour photographing one square metre of ground." },
    { m: "close", t: "Photograph a secret.", a: "Jaap Scheeren" },

    { m: "abstract", t: "Photograph a piece of music with nothing musical in the picture." },
    { m: "abstract", t: "Make 20 beautiful photographs of a blank piece of A4 paper.", a: "Denis Defibaugh" },
    { m: "abstract", t: "Make a photograph of nothing.", a: "Amy Elkins" },
    { m: "abstract", t: "Photograph black and white subjects in colour.", a: "John Pfahl" },

    { m: "self", t: "Make a self-portrait in which you’re very hard to find." },
    { m: "self", t: "Make a set of photographs by an imaginary photographer you have invented. What’s it like photographing as someone else?", a: "Adam Broomberg and Oliver Chanarin" }
  ]
};
