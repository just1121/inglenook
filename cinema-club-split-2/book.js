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
      alt: "A formal dinner on a lawn at dusk, with guests at round tables in front of an ivy-covered stone building. Beside it, a smaller photograph of Sofia Coppola with two guests in a candlelit salon.",
      transcript: [
        "Cartier presents a summer film and conversation series in the Napa Valley"
      ]
    },
    {
      alt: "Two photographs side by side: an audience watching an outdoor screen at night under string lights, and a red velvet banquette lounge lit by rows of candles.",
      transcript: []
    },
    {
      alt: "Text page listing nine programming ideas.",
      transcript: [
        "Programming Ideas",
        "1. Cartier Ambassadors Choose. Cartier ambassadors choose and discuss a film.",
        "2. Festival Rewind. Two or three films from Telluride or Venice, brought here after the festival wraps for very special screenings. One to two days.",
        "3. Classic Comedies of the 1940s. Chosen by Francis Ford Coppola, with special guests and events.",
        "4. Writer Programs a Movie. Jonathan Franzen programs Melancholia. Conversation to follow the screening.",
        "5. Couples Conversation. A screening of a film that turns on how couples talk to each other, followed by a conversation with featured guests (Zadie Smith and Nick Laird, etc.) on how couples talk about movies, books and everything else.",
        "6. Creative Couples. A creative couple (Dave Eggers and Vendela Vida; Kirsten Dunst and Jesse Plemons, etc.) chooses a film, with a conversation built around how others influence our views and experience of a movie.",
        "7. Chef Dinner with a Filmmaker. A chef dinner with Alexander Payne (or other filmmaker) and a film of his choosing, conversation to follow. Chefs like Enrique Olvera (Pujol), Rita Sodi and Jody Williams (Via Carota), or Thomas Keller (The French Laundry).",
        "8. Writer and Actor in Conversation. Writer Tommy Orange (Native American, bestselling author) and actor Lily Gladstone choose a film, Native-focused or not.",
        "Special: Surprise Special Guest. An unexpected filmmaker (or other person: Bill Murray) makes a “surprise” visit to give a 30-second intro to the film. For example, Werner Herzog gives a Herzogian introduction."
      ]
    },
    {
      alt: "Three photographs: a Cartier Cinema Club doorway at night with a red curtain and an usher, a Cartier Cinema Club talk with three people seated on stage beneath a screen reading Sofia Coppola, Marie Antoinette, 20th Anniversary, and a red Cartier concession stand.",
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
