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
      alt: "Text page on a dark background listing five ideas.",
      transcript: [
        "Cartier Cinema Club at Inglenook: Five Ideas",
        "1. Cartier Cinema Club Mini-Festival. Sofia Coppola presents a weekend of screenings: Friday night with hors d’oeuvres and a talk-back, Saturday with a moderated panel and a garden party or ball, Sunday brunch with short remarks by Sofia Coppola. Themed conversations with featured guests, an artist’s choice, a communal dinner, and a rare extra special guest.",
        "2. Telluride (and maybe Venice) Rewind. Two or three films from Telluride (Venice), brought here after the festival wraps for very special screenings. One to two days.",
        "3. Hollywood and Napa. Luminaries from Hollywood choose a classic Hollywood film, with a talk-back and questions. One to three films over one to three days, interspersed with films about or filmed in Napa Valley.",
        "4. Sofia Coppola and A24 Team-Up. Special screenings of upcoming and past A24 films.",
        "5. Classic Comedies of the 1940s. Selected and presented by Francis Ford Coppola, with special guests and events."
      ]
    },
    {
      alt: "Three photographs: a Cartier Cinema Club doorway at night with a red curtain and an usher, a candlelit table beside wine barrels, and a red Cartier concession stand.",
      transcript: []
    },
    {
      alt: "The Inglenook chateau and its courtyard fountain seen from above, framed by tall trees.",
      transcript: []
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
