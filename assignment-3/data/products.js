const products = {
  cakes: [
    {
      id: 1,
      name: "Mousse",
      image: "Mousse.jpg",
      description:
        "The Lightest Chocolate Cake in Town! (Approximately 2.5 LBS)",
      price: 2200
    },

    {
      id: 2,
      name: "Ferrero Classic",
      image: "FerreroClassic.jpg",
      description:
        "Made From 100% Ferrero Hazelnut Chocolate & Roasted Nuts! (Approximately 2.5 LBS)",
      price: 2600
    },

    {
      id: 3,
      name: "Nutella",
      image: "Nutella.jpg",
      description:
        "Made From 100% Nutella & Imported Cream! (Approximately 2.5 LBS)",
      price: 2400
    },

    {
      id: 4,
      name: "Heaven",
      image: "Heaven.jpg",
      description:
        "Light Chocolate Icing & Double Layer of Soft Chocolate Sponge! (Approximately 2.5 LBS)",
      price: 2300
    },

    {
      id: 5,
      name: "German Fudge",
      image: "GermanFudge.jpg",
      description:
        "Authentic Fudge So Light That It Melts in Your Mouth! (Approximately 2.5 LBS)",
      price: 2200
    },

    {
      id: 6,
      name: "Lotus Three Milk",
      image: "LotusThreeMilk.jpg",
      description:
        "Lotus Biscoff Spread on Top With Cream Cheese and a Fluffy Vanilla Milky Sponge With Lotus Crumbs on Sides (Approximately 2.5 LBS)",
      price: 3400
    },

    {
      id: 7,
      name: "Parisian 7 Layers",
      image: "Parisian7Layers.jpg",
      description:
        "Our New Super Moist Chocolate Sponge is Layered With Dark, Milk, and White Chocolate Mousses, All Topped With a Rich Chocolate Icing to Make the Parisian 7 Layers (Approximately 2.5 LBS)",
      price: 2900
    },

    {
      id: 8,
      name: "Coffee",
      image: "Coffee.jpg",
      description:
        "Light Crème Cheese Icing With a ‘sweet Sense of Coffee’! (Approximately 2.5 LBS)",
      price: 2300
    },

    {
      id: 9,
      name: "Pistachio Three Milk",
      image: "Pistachio3Milk.jpg",
      description:
        "Light and Creamy Artisan Chocolate Icing Topped With Disc and Sprinkled With Imported Cocoa on Top (Approximately 2.5 LBS)",
      price: 2700
    },

    {
      id: 10,
      name: "Three Milk",
      image: "ThreeMilk.jpg",
      description:
        "Vanilla Sponge Cake in Three Kind of Milk; Whole Milk, Evaporated Milk and Condensed Milk! (Approximately 2.5 LBS)",
      price: 2400
    },

    {
      id: 11,
      name: "Belgian Malt",
      image: "BelgianMalt.jpg",
      description:
        "Made From Purest Belgian Chocolate! (Approximately 2.5 LBS)",
      price: 2700
    },

    {
      id: 12,
      name: "Milky Malt",
      image: "MilkyMalt.jpg",
      description:
        "Imported Malt Blended With Premium Cocoa & Fresh Cream! (Approximately 2.5 LBS)",
      price: 1900
    },

    {
      id: 13,
      name: "Dairy Milk",
      image: "DairyMilk.jpg",
      description:
        "A luscious chocolate mousse cake made with lots of love and heavenly magic! (Approximately 2.5 LBS)",
      price: 2500
    },

    {
      id: 14,
      name: "Ferrero Rocher",
      image: "FerreroROcher.jpg",
      description:
        "The Lightest Chocolate Cake in Town! (Approximately 2.5 LBS)",
      price: 3600
    },

    {
      id: 15,
      name: "Dubai Dreamcake",
      image: "DubaiDreamCake.jpg",
      description:
        "Crisp pistachio kadayif and silky milk chocolate topped with a thick chocolate disk crowned over in our house moist sponge.",
      price: 3400
    },

    {
      id: 16,
      name: "Hershey's Cake",
      image: "Hershey'sCake.jpg",
      description:
        "Our New Chocolate Sponge With a New Creamy Fudge Icing, Layered With a Thin Silky Imported Chocolate (Approximately 2.5 LBS)",
      price: 2000
    },

    {
      id: 17,
      name: "Pistachio",
      image: "Pisrachio.jpg",
      description:
        "Light and Creamy Artisan Chocolate Icing Topped With Disc and Sprinkled With Imported Cocoa on Top (Approximately 2.5 LBS)",
      price: 3400
    }
  ],

  sundaes: [
    {
      id: 101,
      name: "Lotus",
      image: "sundae1.jpg",
      description:
        "Caramel With Rock Salt Topped Over Brownie, Crème Cheese, Short Bread Biscuits & Rich Chocolate!",
      price: 500
    },

    {
      id: 102,
      name: "Tres Berry Leches",
      image: "sundae2.jpg",
      description:
        "Introducing a new cake sponge soaked in three types of milk with tangy mixed berry compote",
      price: 550
    },

    {
      id: 103,
      name: "Lotus Three Milk",
      image: "sundae3.jpg",
      description:
        "Made With 100% Belgian Speculoos Spread With a Layer of Super Moist Tres Leches and a Blended Rich Chocolate Over Crushed Cookie in the Center",
      price: 500
    },

    {
      id: 104,
      name: "Three Milk",
      image: "sundae4.jpg",
      description:
        "Moist Sponge Soaked in Evaporated Milk, Condensed Milk & Whole Milk Having Smooth Chocolate Between the Layers!",
      price: 500
    },

    {
      id: 105,
      name: "Galaxy",
      image: "sundae5.jpg",
      description:
        "Oreo Fudge Brownie, Crème Cheese, Short Bread Biscuits & Galaxy Chocolate!",
      price: 500
    },

    {
      id: 106,
      name: "Nutella",
      image: "sundae6.jpg",
      description:
        "Roasted Nuts, Super Moist Brownie, Crème Cheese & Lots of Nutella!",
      price: 500
    }
  ],

  cookies: [
    {
      id: 201,
      name: "Red Velvet",
      image: "cookie1.jpg",
      description:
        "Soft Red Velvet Cookie Dough Blended With Dark Chocolate Chunks and Imported Cream Cheese",
      price: 370
    },

    {
      id: 202,
      name: "Triple Chocolate",
      image: "cookieNone.jpg",
      description:
        "Finest Belgian Milk, Dark & White Chocolate Chunks Thrown Into a Cookie Dough Which is Made of Pure Butter",
      price: 370
    },

    {
      id: 203,
      name: "Double Chocolate",
      image: "cookie3.jpg",
      description:
        "Made With Deeply Nutty Brown Butter and Loaded With Thick-cut Dark Chocolate Chunks. Rich, Warm, and Irresistibly Gooey in Every Bite",
      price: 370
    },

    {
      id: 204,
      name: "Nutella Filled Cookie",
      image: "cookieNone.jpg",
      description:
        "Chocolate Chunk Cookies Made With Butter & Center Filled With 100% Hazelnut Spread.",
      price: 370
    },

    {
      id: 205,
      name: "Chocolate Marble",
      image: "cookie5.jpg",
      description:
        "A Beautiful Swirl of Chocolate and Vanilla Cookie Dough, Lightly Sprinkled With Sea Salt to Enhance Every Sweet, Buttery Bite",
      price: 370
    }
  ]
};

module.exports = products;