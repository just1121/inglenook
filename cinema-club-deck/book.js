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
      alt: "Text page on a dark background listing ten programming ideas.",
      transcript: [
        "Programming Ideas",
        "1. Sofia Coppola and A24 Team-Up. Special screenings of upcoming and past A24 films.",
        "2. Cartier Ambassadors Choose. Cartier ambassadors choose and discuss a film.",
        "3. Telluride and Venice Rewind. Two or three films from Telluride or Venice, brought here after the festival wraps for very special screenings. One to two days.",
        "4. Classic Comedies of the 1940s. Selected and presented by Francis Ford Coppola, with special guests and events.",
        "5. Jonathan Franzen and Melancholia. Writer programs a movie. Conversation to follow the screening.",
        "6. Couples Conversation. A screening of a film that turns on how couples talk to each other, followed by a conversation with featured guests (Zadie Smith and Nick Laird, etc.) on how couples talk about movies, books and everything else.",
        "7. Creative Couples. A creative couple (Dave Eggers and Vendela Vida; Kirsten Dunst and Jesse Plemons, etc.) chooses a film, with a conversation built around how others influence our views and experience of a movie.",
        "8. Dinner with Alexander Payne. Dinner with Alexander Payne and a film of his choosing, or one of his own. Conversation to follow.",
        "9. Tommy Orange and Lily Gladstone in Conversation. Tommy Orange (Native American writer, bestselling author) and Lily Gladstone choose a film, Native-focused or not.",
        "Special: Surprise Special Guest. An unexpected filmmaker (or other person: Bill Murray) makes a “surprise” visit to give a 30-second intro to the film. For example, Werner Herzog gives a Herzogian introduction."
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
