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
    // Call ke numbers. Jitne chaho likho; pehla number sabse upar dikhta hai.
    //   number  = tel: link ke liye (+91 ke saath)
    //   display = screen par dikhne wala
    // Ek se zyada number ho to "Call" button dabane par chhota popup khulta hai
    // jisme saare numbers hote hain. Ek hi number ho to seedha dial hota hai.
    phones: [
      { number: "+917300269191", display: "73002 69191" },
      { number: "+917891443466", display: "78914 43466" },
    ],
    whatsapp: "917300269191",        // WhatsApp ka number: country code ke saath, bina + ke
    email: "eva.advertisingjaipur@gmail.com",
    addressLines: ["10A, Sudarshanpura, Bais Godam", "Jaipur, Rajasthan 302006"],
    // Google Maps par business ki apni listing. Ye link listing ki ID se bana hai,
    // isliye Google par business ka naam badalne se nahi tootta.
    mapsLink: "https://www.google.com/maps?cid=15487058343497796928",
    // Dukaan ka exact pin (Google Maps se). Contact section ka map isi par khulta hai.
    geo: { lat: 26.8946846, lng: 75.7923341 },
    mapsEmbed: "https://www.google.com/maps?q=26.8946846,75.7923341&z=17&output=embed",

    // Social profiles. Google ko bataye jaate hain ki ye isi business ke hain.
    // Jo abhi nahi hai use "" hi rehne do; ban jaaye to yahan link daal dena.
    // Facebook ka link Page ki ID se bana hai, isliye Page ka naam badalne se nahi tootta.
    social: {
      instagram: "https://www.instagram.com/eva__advertising/",
      facebook: "https://www.facebook.com/profile.php?id=61590215854949",
    },

    // Timings (India time). Index 0 = Sunday ... 6 = Saturday. null = closed.
    hours: [
      null,                 // Sunday
      ["11:00", "21:00"],   // Monday
      ["11:00", "21:00"],   // Tuesday
      ["11:00", "21:00"],   // Wednesday
      ["11:00", "21:00"],   // Thursday
      ["14:30", "21:00"],   // Friday
      ["11:00", "21:00"],   // Saturday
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
      title: "Steel Backlit LED Board",
      blurb: "Steel letters with LED back-lighting that keep your name visible day and night.",
      detail:
        "Stainless-steel letters with LEDs fitted behind them, so each letter stands out against a soft halo of light. A premium sign for shop fronts, offices and showrooms in Jaipur and across Rajasthan.",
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
      image: "assets/img/services/flex-printing.jpeg",
      focus: "50% 55%",
      icon: "print",
    },
    {
      id: "shop-branding",
      title: "LED Boards For Lobby",
      blurb: "Illuminated logo and name boards for lobbies and reception walls.",
      detail:
        "LED-lit logo signs and name boards made for indoor spaces: office lobbies, reception walls, showrooms and clinics. Sized and finished to suit the wall they go on.",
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
      image: "assets/img/services/vehicle-branding.jpeg",
      focus: "50% 42%",
      icon: "van",
    },
    {
      id: "hoardings",
      title: "Hoardings",
      blurb: "Large outdoor hoardings for high-visibility locations.",
      detail:
        "Big, bold outdoor hoardings that put your message where people are looking — printed, mounted and ready to be seen, in Jaipur and across Rajasthan.",
      image: "assets/img/services/hoardings.jpeg",
      focus: "50% 50%",
      icon: "billboard",
    },
    {
      id: "wall-branding",
      title: "Wall Branding",
      blurb: "Painted and printed graphics for indoor and outdoor walls.",
      detail:
        "Turn a blank wall into brand space — wall paintings, printed wall graphics and wraps for shops, offices and outdoor walls.",
      image: "assets/img/services/wall-branding.jpeg",
      focus: "40% 38%",
      icon: "wall",
    },
    {
      id: "exhibition-event-branding",
      title: "Exhibition & Event Branding",
      blurb: "Stalls, backdrops, standees and signage for your big day.",
      detail:
        "Everything your stall or event needs to stand out — backdrops, standees, banners, stage and stall branding.",
      image: "assets/img/services/exhibition-event-branding.jpeg",
      focus: "50% 52%",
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
      title: "3D Mirror LED Letters",
      blurb: "Mirror-finish 3D letters with LED back-lighting for a bold, premium front.",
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
      title: "CNC Cutting LED Board",
      blurb: "Letters CNC-cut into the panel and lit from within for a sharp, clean glow.",
      image: "assets/img/work/inner-cutting-led-board.webp",
      fit: "contain",
      hue: "#ffd27a",
    },
    {
      id: "glow-sign-board",
      title: "3D+2D LED Board",
      blurb: "Raised 3D letters and flat 2D graphics together on one LED-lit board.",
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
      title: "Signage For Reception",
      blurb: "Logo signs for the reception wall that greet every visitor with your brand.",
      image: "assets/img/work/backlit-salon-sign.webp",
      focus: "52% 50%",
      hue: "#ff6fb5",
    },

    {
      id: "led-screen",
      title: "LED Screen",
      blurb: "Full-colour LED video screens that play moving ads, day and night.",
      image: "assets/img/work/poster-trending2.webp",   // client ki apni video ka frame
      focus: "42% 50%",
      hue: "#7df9ff",
    },

    // ---- in ki asli photo abhi nahi aayi: representative photo / illustration ----
    {
      id: "led-fabric-board",
      title: "LED Fabric Board",
      blurb: "Fabric-face light boxes with smooth, even lighting and rich colour.",
      image: "assets/img/services/led-fabric-board.jpeg",   // representative photo
      focus: "50% 45%",
      hue: "#c58bff",
    },
    {
      id: "led-logo-projector",
      title: "LED Logo Projector",
      blurb: "Projects your logo onto a floor or wall in sharp, bright light.",
      image: "assets/img/services/led-logo-projector.jpeg",   // representative photo
      fit: "contain",
      hue: "#ff7ad9",
    },
    {
      id: "led-board-for-mandir",
      title: "LED Board for Mandir",
      blurb: "Illuminated boards designed for temples and home mandirs.",      
      image: "assets/img/services/mandir-led-board.jpeg",
      fit: "contain",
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
      image: "assets/img/services/stepney-cover.jpeg",   // representative photo
      focus: "50% 50%",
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
    { type: "image", src: "assets/img/work/backlit-3d-letters-hindi.webp", title: "Backlit Steel Letter Board" },
    { type: "image", src: "assets/img/work/lollipop-sign-board.webp", title: "Lollipop sign board", focus: "50% 42%" },
    { type: "image", src: "assets/img/work/3d-led-letters-reception.webp", title: "3D LED letters, reception" },
    { type: "image", src: "assets/img/work/neon-sign-beauty-salon.webp", title: "Neon sign, beauty salon" },
    { type: "image", src: "assets/img/work/gold-backlit-letters.webp", title: "Steel With 8MM Acrylic Letters" },
    { type: "image", src: "assets/img/work/led-acrylic-sign.webp", title: "LED Cutout Box" },
    { type: "image", src: "assets/img/work/glow-sign-board.webp", title: "3D + CNC Cut LED Board" },
    { type: "image", src: "assets/img/work/acp-sign-board-hotel.webp", title: "ACP sign board, hotel" },
    { type: "image", src: "assets/img/work/acp-led-letter-board.webp", title: "Light + Nonlit Letters Board" },
    { type: "image", src: "assets/img/work/backlit-salon-sign.webp", title: "Embossed LED Board" },
    { type: "image", src: "assets/img/work/led-house-name-plate.webp", title: "Steel LED Name Plate For House" },
    { type: "image", src: "assets/img/work/round-led-logo-sign.webp", title: "MS LED LOGO For Rooftop" },
    { type: "image", src: "assets/img/work/neon-sign-wedding.webp", title: "Wedding neon sign" },
    { type: "image", src: "assets/img/work/neon-sign-hindi.webp", title: "Neon sign in Hindi" },
    { type: "image", src: "assets/img/work/led-arch-sign-cafe.webp", title: "Oval Shape LED Board" },
    { type: "image", src: "assets/img/work/backlit-menu-board.webp", title: "Clipon Board" },
    { type: "image", src: "assets/img/work/illuminated-display-cubes.webp", title: "Illuminated display cubes" },
    { type: "image", src: "assets/img/work/led-frame-board.webp", title: "Acrylic CNC Cut LED Box" },
    { type: "image", src: "assets/img/work/inner-cutting-led-board.webp", title: "CNC Cut 2D LED Board" },

    // ---- videos ----
    {
      type: "video", src: "assets/video/backlit-3d-letters-making.mp4",
      poster: "assets/img/work/poster-backlit-3d-letters-making.webp", title: "Steel Backlit LED Board"
    },
    {
      type: "video", src: "assets/video/trending1.mp4",
      poster: "assets/img/work/poster-trending1.webp", title: "P4/P5 LED Screen"
    },
    {
      type: "video", src: "assets/video/led-sign-board.mp4",
      poster: "assets/img/work/poster-led-sign-board.webp", title: "Aluminium Letters LED Board"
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
      poster: "assets/img/work/poster-led-display-board.webp", title: "UV Printed LED Board"
    },
    {
      type: "video", src: "assets/video/trending2.mp4",
      poster: "assets/img/work/poster-trending2.webp", title: "P4/P5 LED Screen For Outdoor"
    },
  ],

  /* ----------------------------------------------------------------------
     REVIEWS / TESTIMONIALS
     Cards ek line me hote hain aur scroll karne par sideways khisakte hain.
     Section "Our work" ke baad aur "Contact" se pehle aata hai.

     Ye customers ke ASLI Google reviews hain. Shabd wahi hain jo customer ne
     likhe (sirf bade/chhote akshar theek kiye hain). Inhe badhana ya inme
     tareef jodna nahi hai: asli review Google par sabko dikhta hai.

     NAYA REVIEW JODNA (Google Business ya WhatsApp se, customer ke apne shabd):
       { name: "Customer ka naam", role: "Google review", rating: 5,
         text: "Customer ne jo likha, wahi." },
     - rating: customer ne jitne star diye (1 se 5). Na likho to stars nahi dikhte.
     - role: naam ke neeche ki chhoti line (jaise "Google review" ya dukaan /
       area). Optional hai.
     - Chhota review (ek line) card par bade akshar me aata hai, lamba review
       normal size me. ~250 characters se lamba phone par "..." se kat jaata hai.
     - Saare reviews hata doge to poora section aur menu ka "Reviews" link
       apne aap chhup jaayenge.
     - Sirf design check karne ke liye kisi entry me  sample: true  likh sakte
       ho: wo live site par nahi dikhti, sirf  ?reviews=1  wale link par.
     ---------------------------------------------------------------------- */
  reviews: [
    {
      name: "Sarjeet", role: "Google review", rating: 5,
      text: "I had a great experience with this team. Their products, especially the custom boards, are the best quality available. The staff is incredibly professional, dedicated, and truly perfect at what they do."
    },
    { name: "Hemant Jattav", role: "Google review", rating: 5, text: "Good service on time" },
    { name: "Mohammed Shahid", role: "Google review", rating: 5, text: "Very good service" },
    { name: "Faheem Qureshi", role: "Google review", rating: 5, text: "Excellent service in LED board & branding" },
    { name: "Nazim Siddiqui", role: "Google review", rating: 5, text: "Neon board & sunboard in finishing" },
    { name: "Eesar Ahmed", role: "Google review", rating: 5, text: "Finishing in LED board" },
  ],
};
