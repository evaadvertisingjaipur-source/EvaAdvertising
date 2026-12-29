/* ==========================================================================
   EVA ADVERTISING — SITE CONTENT
   --------------------------------------------------------------------------
   Is ek file se poori website ka text, images aur videos control hote hain.
   HTML/CSS chhedne ki zaroorat nahi.

   IMAGE BADALNA:
     1. Nayi photo  assets/img/products/  (ya services/, work/) me daalo
     2. Neeche us item ka  image: "..."  path badal do
     - focus: "50% 30%"  -> photo ka kaunsa hissa dikhe (x% y%), optional
     - fit: "contain"    -> poori photo dikhao (kuch na kate), khaali jagah
                            me usi photo ka blur aata hai. Na likho to site
                            khud tay karti hai: bahut chaudi/lambi photo
                            "contain", baaki "cover" (box bhar kar).
     - Jis product me abhi  art: "..."  hai (illustration), wahan
       image: "assets/img/products/xyz.jpg"  likh do — photo illustration ki
       jagah le legi.

   OUR WORK me photo / video jodna: sabse neeche  work: [ ... ]  dekho.
   ========================================================================== */

window.EVA = {
  business: {
    name: "EVA Advertising",
    tagline: "A Branding Hub",
    phone: "+917300269191",          // tel: link ke liye
    phoneDisplay: "73002 69191",     // screen par dikhne wala
    whatsapp: "917300269191",        // country code ke saath, bina + ke
    email: "eva.advertisingjaipur@gmail.com",
    addressLines: ["10A, Sudarshanpura, Bais Godam", "Jaipur, Rajasthan 302006"],
    mapsLink:
      "https://www.google.com/maps/search/?api=1&query=EVA+Advertising%2C+10A+Sudarshanpura%2C+Bais+Godam%2C+Jaipur+302006",
    mapsEmbed:
      "https://www.google.com/maps?q=10A%2C+Sudarshanpura%2C+Bais+Godam%2C+Jaipur%2C+Rajasthan+302006&z=16&output=embed",

    // Timings (India time). Index 0 = Sunday ... 6 = Saturday. null = closed.
    hours: [
      null,                 // Sunday
      ["11:00", "19:00"],   // Monday
      ["11:00", "19:00"],   // Tuesday
      ["11:00", "19:00"],   // Wednesday
      ["11:00", "19:00"],   // Thursday
      ["14:30", "19:00"],   // Friday
      ["11:00", "19:00"],   // Saturday
    ],
  },

  /* Products room ke neeche chhota note ("Some images are representative").
     Jab SAARE products/services me client ki asli photos lag jaayein,
     tab isse false kar dena. */
  showRepresentativeNote: true,

  /* ----------------------------------------------------------------------
     SERVICES (8)
     ---------------------------------------------------------------------- */
  services: [
    {
      id: "acp-sign-boards",
      title: "ACP Sign Boards",
      blurb: "Strong, clean-finish boards for shops, offices and showrooms.",
      detail:
        "Aluminium composite panel (ACP) boards give your shop front a sharp, premium finish that holds up outdoors. Pair them with acrylic or LED lettering for a sign that looks good in daylight and after dark.",
      image: "assets/img/work/acp-sign-board-hotel.webp",   // client ka kaam
      focus: "45% 50%",
      fit: "contain",
      icon: "panel",
    },
    {
      id: "led-signage",
      title: "LED Signage",
      blurb: "Illuminated signs that keep your brand visible day and night.",
      detail:
        "Bright, energy-efficient LED signs in the shape, size and colour your brand needs — from slim letter signs to full illuminated boards.",
      image: "assets/img/work/backlit-3d-letters-hindi.webp",   // client ka kaam
      focus: "45% 35%",
      fit: "contain",
      icon: "bulb",
    },
    {
      id: "flex-printing",
      title: "Flex Printing",
      blurb: "Large-format prints for banners, backdrops and boards.",
      detail:
        "High-resolution flex and vinyl printing in the size you need — banners, backdrops, standees, shop boards and more.",
      image: "assets/img/services/flex-printing.webp",
      focus: "50% 35%",
      icon: "print",
    },
    {
      id: "shop-branding",
      title: "Shop Branding",
      blurb: "A complete, consistent look for your shop front and interior.",
      detail:
        "Signage, glass graphics and in-store displays designed together, so your shop looks like one brand from the street to the counter.",
      image: "assets/img/work/3d-led-letters-reception.webp",   // client ka kaam
      focus: "50% 55%",
      fit: "contain",
      icon: "shop",
    },
    {
      id: "vehicle-branding",
      title: "Vehicle Branding",
      blurb: "Turn cars, vans and autos into moving advertisements.",
      detail:
        "Vinyl graphics and wraps that carry your brand across the city — on a single car or a whole fleet.",
      image: "assets/img/services/vehicle-branding.webp",
      focus: "50% 50%",
      icon: "van",
    },
    {
      id: "hoardings",
      title: "Hoardings",
      blurb: "Large outdoor hoardings for high-visibility locations.",
      detail:
        "Big, bold outdoor hoardings that put your message where people are looking — printed, mounted and ready to be seen.",
      image: "assets/img/services/hoardings.webp",
      focus: "70% 50%",
      icon: "billboard",
    },
    {
      id: "wall-branding",
      title: "Wall Branding",
      blurb: "Painted and printed graphics for indoor and outdoor walls.",
      detail:
        "Turn a blank wall into brand space — wall paintings, printed wall graphics and wraps for shops, offices and outdoor walls.",
      image: "assets/img/services/wall-branding.webp",
      focus: "60% 50%",
      icon: "wall",
    },
    {
      id: "exhibition-event-branding",
      title: "Exhibition & Event Branding",
      blurb: "Stalls, backdrops, standees and signage for your big day.",
      detail:
        "Everything your stall or event needs to stand out — backdrops, standees, banners, stage and stall branding.",
      image: "assets/img/services/exhibition-event-branding.webp",
      focus: "45% 55%",
      icon: "stage",
    },
  ],

  /* ----------------------------------------------------------------------
     PRODUCTS (13)
     hue: card ka neon colour.  image: photo  |  art: CSS illustration.
     ---------------------------------------------------------------------- */
  products: [
    // ---- client ke asli kaam ki photos ----
    {
      id: "3d-led-board",
      title: "3D LED Boards",
      blurb: "Raised 3D letters with built-in LED lighting for a bold, premium shop front.",
      image: "assets/img/work/backlit-3d-letters-building.webp",
      fit: "contain",
      hue: "#ffb347",
    },
    {
      id: "neon-sign-board",
      title: "Neon Sign Board",
      blurb: "Custom neon-style signs for cafés, shops, homes and events.",
      image: "assets/img/work/neon-sign-script.webp",
      focus: "40% 40%",
      hue: "#fff1d6",
    },
    {
      id: "inner-cutting-led-board",
      title: "Inner Cutting LED Board",
      blurb: "Letters precision-cut into the panel and lit from within for a sharp, clean glow.",
      image: "assets/img/work/inner-cutting-led-board.webp",
      fit: "contain",
      hue: "#ffd27a",
    },
    {
      id: "glow-sign-board",
      title: "Glow Sign Board",
      blurb: "Backlit sign boards that stay bright and readable after dark.",
      image: "assets/img/work/glow-sign-board.webp",
      fit: "contain",
      hue: "#9fe8ff",
    },
    {
      id: "lollipop-led-board",
      title: "Lollipop LED Board",
      blurb: "Round, double-sided projecting signs that catch eyes from both directions.",
      image: "assets/img/work/lollipop-sign-board.webp",
      focus: "50% 42%",
      hue: "#ff5a5f",
    },
    {
      id: "house-name-plates",
      title: "House Name Plates",
      blurb: "Custom-designed name plates that give your entrance a personal touch.",
      image: "assets/img/work/led-house-name-plate.webp",
      fit: "contain",
      hue: "#ffcf8a",
    },
    {
      id: "salon-spa-branding",
      title: "Salon & Thai Spa Branding",
      blurb: "Signage and interior branding made for salons, spas and wellness studios.",
      image: "assets/img/work/backlit-salon-sign.webp",
      focus: "52% 50%",
      hue: "#ff6fb5",
    },

    // ---- in ki asli photo abhi nahi aayi: illustration / stock photo ----
    {
      id: "led-fabric-board",
      title: "LED Fabric Board",
      blurb: "Fabric-face light boxes with smooth, even lighting and rich colour.",
      art: "fabric",
      hue: "#c58bff",
    },
    {
      id: "diamond-led-board",
      title: "Diamond LED Board",
      blurb: "Sparkling diamond-finish LED lettering that stands out in any market.",
      art: "diamond",
      hue: "#8fd3ff",
    },
    {
      id: "mirror-led-board",
      title: "Mirror LED Board",
      blurb: "Mirror-finish boards with LED lighting for a sleek, modern look.",
      art: "mirror",
      hue: "#7df9ff",
    },
    {
      id: "led-board-for-mandir",
      title: "LED Board for Mandir",
      blurb: "Illuminated boards designed for temples and home mandirs.",
      art: "mandir",
      hue: "#ff9d2e",
    },
    {
      id: "wedding-welcome-board",
      title: "Wedding Welcome Boards",
      blurb: "Personalised welcome boards that greet your guests in style.",
      image: "assets/img/products/wedding-welcome-board.webp",   // stock photo
      focus: "50% 62%",
      hue: "#ff9ec7",
    },
    {
      id: "stepney-cover-ads",
      title: "Ad on Stepney Cover",
      blurb: "Printed spare-wheel covers that carry your brand wherever the vehicle goes.",
      art: "stepney",
      hue: "#ff5a5f",
    },
  ],

  /* ----------------------------------------------------------------------
     OUR WORK — client ke kaam ki photos / videos
     ----------------------------------------------------------------------
     Photos 6-6 ke pages me dikhti hain: scroll karne par agla page aata hai.
     Saari photos ke baad videos ka carousel aata hai (play par video modal
     me chalti hai). "View all" par sab ek saath gallery me.
     Order badalna ho to lines upar-neeche kar do. (Videos list me kahin bhi
     likho, site unhe photos ke baad hi dikhati hai.)

     Nayi photo jodna:
       1. File  assets/img/work/  me daalo (JPG/WebP, 1600px tak chaudi)
       2. Yahan ek line jodo:
          { type: "image", src: "assets/img/work/meri-photo.jpg", title: "3D LED board" },

     Video jodna (file  assets/video/  me):
          { type: "video", src: "assets/video/install-1.mp4",
            poster: "assets/img/work/install-1-poster.jpg", title: "Night view" },
       Video MP4 (H.264), 1080p ya kam, ~15 MB ke andar rakho.
       poster = video ka thumbnail (portrait video ke liye portrait photo).

     title me kaam ka type likha hai, customer ka naam nahi.
     ---------------------------------------------------------------------- */
  work: [
    { type: "image", src: "assets/img/work/backlit-3d-letters-building.webp", title: "Backlit 3D letters" },
    { type: "image", src: "assets/img/work/neon-sign-script.webp", title: "Custom neon sign", focus: "40% 40%" },
    { type: "image", src: "assets/img/work/backlit-3d-letters-hindi.webp", title: "Backlit Hindi letters" },
    { type: "image", src: "assets/img/work/lollipop-sign-board.webp", title: "Lollipop sign board", focus: "50% 42%" },
    { type: "image", src: "assets/img/work/3d-led-letters-reception.webp", title: "3D LED letters, reception" },
    { type: "image", src: "assets/img/work/neon-sign-beauty-salon.webp", title: "Neon sign, beauty salon" },
    { type: "image", src: "assets/img/work/gold-backlit-letters.webp", title: "Gold-finish backlit letters" },
    { type: "image", src: "assets/img/work/led-acrylic-sign.webp", title: "LED acrylic sign" },
    { type: "image", src: "assets/img/work/glow-sign-board.webp", title: "Glow sign board" },
    { type: "image", src: "assets/img/work/acp-sign-board-hotel.webp", title: "ACP sign board, hotel" },
    { type: "image", src: "assets/img/work/acp-led-letter-board.webp", title: "ACP board, glowing letters" },
    { type: "image", src: "assets/img/work/backlit-salon-sign.webp", title: "Backlit salon sign" },
    { type: "image", src: "assets/img/work/led-house-name-plate.webp", title: "LED house name plate" },
    { type: "image", src: "assets/img/work/round-led-logo-sign.webp", title: "Round LED logo sign" },
    { type: "image", src: "assets/img/work/neon-sign-wedding.webp", title: "Wedding neon sign" },
    { type: "image", src: "assets/img/work/neon-sign-hindi.webp", title: "Neon sign in Hindi" },
    { type: "image", src: "assets/img/work/led-arch-sign-cafe.webp", title: "LED arch sign, café" },
    { type: "image", src: "assets/img/work/backlit-menu-board.webp", title: "Backlit menu board" },
    { type: "image", src: "assets/img/work/illuminated-display-cubes.webp", title: "Illuminated display cubes" },
    { type: "image", src: "assets/img/work/led-frame-board.webp", title: "LED frame board" },
    { type: "image", src: "assets/img/work/inner-cutting-led-board.webp", title: "Inner cutting LED board" },

    // ---- videos ----
    {
      type: "video", src: "assets/video/backlit-3d-letters-making.mp4",
      poster: "assets/img/work/poster-backlit-3d-letters-making.webp", title: "Backlit 3D letters in the making"
    },
    {
      type: "video", src: "assets/video/trending1.mp4",
      poster: "assets/img/work/poster-trending1.webp", title: "3D LED video screen, night view"
    },
    {
      type: "video", src: "assets/video/led-sign-board.mp4",
      poster: "assets/img/work/poster-led-sign-board.webp", title: "LED sign board with 3D letters"
    },
    {
      type: "video", src: "assets/video/3d-letter-board.mp4",
      poster: "assets/img/work/poster-3d-letter-board.webp", title: "3D letter sign board"
    },
    {
      type: "video", src: "assets/video/display-cubes.mp4",
      poster: "assets/img/work/poster-display-cubes.webp", title: "Illuminated display cubes"
    },
    {
      type: "video", src: "assets/video/led-display-board.mp4",
      poster: "assets/img/work/poster-led-display-board.webp", title: "LED product display board"
    },
    {
      type: "video", src: "assets/video/trending2.mp4",
      poster: "assets/img/work/poster-trending2.webp", title: "LED video screen on a shop front"
    },
  ],
};
