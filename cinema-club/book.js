/*
  Flipbook content. Edit freely.

  - title: shown as the browser tab name and used for the viewer's accessible label.
  - pages: one entry per PDF page, in order.
      alt:        short description of the imagery on the page (read by screen readers).
      transcript: the page's text, one string per paragraph. Visually hidden, read by
                  screen readers. Use [] for pages without text.
      hotspots:   optional clickable areas. left/top/width/height are percentages of the
                  page width and height. label is the accessible name.
  If the PDF gains or loses pages, add or remove entries here to match.
*/
window.FLIPBOOK_BOOK = {
  title: "Cartier Cinema Club at Inglenook",
  pages: [
    {
      alt: "Cover: the Inglenook chateau lit at dusk beyond the vineyard, with wooded hills behind.",
      transcript: [
        "Cartier Cinema Club at Inglenook",
        "Napa Valley, California"
      ]
    },
    {
      alt: "Francis Ford Coppola and Sofia Coppola at an evening event.",
      transcript: [
        "Francis Ford Coppola and Sofia Coppola welcome you to a weekend of film and conversation"
      ]
    },
    {
      alt: "A red velvet banquette lounge lit by candles, set against a green planted wall.",
      transcript: []
    },
    {
      alt: "A doorway at night under a sign reading Cartier Cinema Club, with a red curtain and an usher in uniform.",
      transcript: [
        "Sofia Coppola presents",
        "Cartier Cinema Club Mini-Festival",
        "Friday",
        "Evening screening with hors d’oeuvres, followed by a talk-back and questions",
        "Saturday",
        "Late-day screening and moderated panel",
        "Before the screening: a garden party on the lawn",
        "or",
        "After the screening: a party or ball",
        "Sunday",
        "Morning brunch and screening, with short remarks by Sofia Coppola"
      ]
    },
    {
      alt: "Three photographs: Inglenook bottles in an ice tub, a candlelit table with red flowers in the barrel cave, and a red Cartier concession stand.",
      transcript: []
    },
    {
      alt: "A bottle of Inglenook Rubicon beside a vase of flowers on a polished table.",
      transcript: [
        "Themes",
        "Adult Conversation",
        "A screening with featured guests, focusing on the dynamic of how couples talk about movies (and books, and everything else).",
        "Adult Conversation #2",
        "A screening with featured guests, focused on how we influence, and are influenced by, others’ reception of a film. (Your best friend hates a movie you love…)",
        "Artist’s Choice",
        "A non-filmic artist chooses a film, with a moderated discussion after.",
        "Communal Dinner / Banquet",
        "A special dinner and screening of a film with a notable filmmaker."
      ]
    },
    {
      alt: "Aerial view of the Inglenook chateau, its courtyard and fountain, framed by tall trees.",
      transcript: []
    },
    {
      alt: "The Inglenook chateau seen through sunlit vineyard rows.",
      transcript: [
        "Special Moments",
        "Rare Extra Special Guest",
        "An unexpected filmmaker (or other person: Bill Murray, Kirsten Dunst) makes a “surprise” visit to give a 30-second intro to the film. For example, Werner Herzog gives a Herzogian introduction."
      ]
    },
    {
      alt: "Vineyard rows beneath forested hills in warm light.",
      transcript: []
    },
    {
      alt: "Cartier and Inglenook logos.",
      transcript: []
    }
  ]
};
