# DECISIONS — EVA Advertising website

Har bada decision: kya kiya, kyun, kya alternatives the, aur result kya raha.

---

## 2026-12-28 — Pehla build

### 1. Stack: plain HTML + CSS + JS, koi build step nahi

- **Approach:** Ek `index.html`, ek stylesheet, do JS files (`content.js`, `main.js`). GSAP (ScrollTrigger + ScrollToPlugin) `assets/js/vendor/` me vendored hai.
- **Kyun:** GitHub Pages par seedha deploy (push = live). Client ke account me koi Actions/Node setup nahi chahiye. Baad me photos badalna sirf file + ek line ka kaam hai.
- **Alternatives:** Vite + React (build step aur Actions workflow lagta, is size ki site ke liye faayda nahi). GSAP ko CDN se load karna (CDN down ho to poora effect band, isliye vendored).
- **Result:** Aman ne plan approve kiya. Page ka JS ~160 KB, CSS ~45 KB, fonts ~80 KB.

### 2. "Enter the room" effect ka design

- **Approach:** Stage `position: fixed` hai aur ek khaali spacer page ko scroll length deta hai. Scroll position ek number `u` me badalta hai (1 unit = ek screen height). Har room ka "hold" hota hai, phir "doorway transition": agla room beech me ek chhote glowing doorway se full screen tak badhta hai, aur purane room ka content camera ke paas se nikal jaata hai. Zoom exponential hai, isliye speed ek jaisi lagti hai. Scroll rukne par site agle rest point par snap ho jaati hai (direction ke hisaab se).
- **Kyun:** Aman ko "scroll down ka effect na aae, enter the room ka effect aae" chahiye tha. Sirf `transform` aur `opacity` animate hote hain, to phone par bhi smooth rehta hai.
- **Alternatives:** CSS scroll-driven animations (Safari/Firefox support abhi adhoora). Asli 3D `translateZ` perspective (text blur hota hai, bade layers bhaari). GSAP ka pin + timeline (corridor ki perspective math ke liye apna render function zyada saaf tha).
- **Result:** Chrome me test kiya: wheel ka ek notch = agla room / agla product; nav links, direct links (`#products`), Home/End/PageUp keys sahi jagah rukte hain. 17 screen sizes (320×568 se 2560×1440) par content fit hota hai.
- **Raaste me mile bugs (fix ho chuke):**
  - Products se wapas jaane par product card doosre rooms ke upar dikhta tha (CSS `visibility` override). Ab card sirf visible room ke andar dikhta hai.
  - Menu se "Work" par jaane par snapping kabhi-kabhi Contact tak dhakel deti thi (GSAP ka inertia projection). Ab snap apne function se hota hai aur menu jump ke dauran band rehta hai.

### 3. Products = showroom corridor

- **Approach:** 13 product cards depth me lage hain, baari-baari left/right. Scroll karne par har card door se paas aata hai aur side se nikal jaata hai.
- **Kyun:** 13 items ek screen me fit nahi hote, aur room ke andar normal scroll effect tod deta. Corridor me zoom chalta rehta hai ("website zoom hoti rahe").
- **Alternatives:** Grid + modal (static lagta), horizontal carousel (zoom ka feel toot ta).
- **Result:** Card ki resting position heading aur counter ke beech ki jagah se calculate hoti hai, isliye chhoti screens par bhi nahi katta.

### 4. Images: free-licence stock + CSS illustrations

- **Approach:** 8 services aur 6 products ke liye Pexels ki photos (Pexels License: commercial use free, attribution zaroori nahi). Baaki 7 products (Inner Cutting, Lollipop, LED Fabric, Diamond, Mirror, Mandir, Stepney Cover) ke liye CSS se bane illustrations. Products room me chhota note: "Images are representative".
- **Kyun:** Aman ne "internet se utha lo" kaha tha, lekin Google/IndiaMART se doosron ki product photos client ki commercial site par lagana copyright risk hai aur kisi aur ka kaam client ke naam se dikhata. Aman ne "Stock + illustrations" option chuna.
- **Alternatives:** Openverse ki CC0 photos try ki — quality kharab thi (purane Flickr snapshots, doosre brands ke signs), isliye chhod di. Unsplash ka search endpoint bot-block tha.
- **Result:** Sources ki list `assets/img/CREDITS.md` me hai. Client ki photos aane par `content.js` me path badalna hai aur `showRepresentativeNote: false` karna hai.

### 5. Our Work me stock photos nahi

- **Approach:** `work` list khaali hai to "Coming soon" frames aur "Ask for our latest work on WhatsApp" button dikhta hai.
- **Kyun:** Stock photos ko "Our Work" bol kar dikhana jhootha portfolio hota.
- **Result:** Gallery + lightbox (images aur videos) ka code ready hai; `content.js` me entries jodte hi chal padega.

### 6. Enquiry form → WhatsApp

- **Approach:** Form (naam, phone, kis cheez me interest, details) bharne par `wa.me/917300269191` par pehle se likha message khulta hai. Saath me Call aur Email buttons.
- **Kyun:** GitHub Pages par backend nahi hota. Aman ne confirm kiya ki 7300269191 WhatsApp par hai.
- **Alternatives:** Formspree jaisi third-party service (free limit, client ka data teesri party ke paas).

### 7. Reduced motion aur fallback

- **Approach:** Jis device par "reduce motion" on hai, ya screen ki height 500px se kam hai (landscape phone), ya JS/GSAP load na ho, wahan site normal vertical page ki tarah khulti hai. Reduced-motion wale visitor ko footer me effect on karne ka button milta hai.
- **Kyun:** Zoom animation kuch logon ko chakkar/ulti jaisa mehsoos karwa sakti hai; ye standard accessibility practice hai.
- **Dhyan rahe:** Windows me "Animation effects" off ho to demo me effect nahi dikhega. `?fly=1` se force kar sakte ho.

### 8. Theme aur fonts

- **Approach:** Dark neon (Aman ne chuna). Brand red `#ED3237` logo se liya. Har room ka apna neon accent (red, amber, cyan, pink, violet, red). Fonts: Montserrat (logo se milta hai), Tilt Neon (neon sign headings), Sacramento (script). Teeno self-hosted.
- **Kyun:** LED/neon ka kaam dark background par sabse achha dikhta hai. Self-hosted fonts = koi bahari request nahi, tez load.

### 9. SEO aur deploy

- **Approach:** `CNAME` (evaadvertising.com), `.nojekyll`, canonical + Open Graph tags, 1200×630 preview image, LocalBusiness JSON-LD (address, phone, timings, services), `sitemap.xml`, `robots.txt`, `404.html`, favicons, web manifest.
- **Dhyan rahe:** Services/products ke naam JS se render hote hain. Google JS chala leta hai, aur `<noscript>` + JSON-LD me bhi naam hain.

---

## 2026-12-28 — Client ke kaam ki photos lagayi

Aman ne client ki 23 WhatsApp photos `assets/img/work/` me daali.

### 10. Photos ko web ke liye taiyaar kiya, originals alag rakhi

- **Approach:** Har photo ki web copy banayi: saaf naam, sign par crop (khaali andhera hataya), 1600px tak, WebP. Do tedhi photos 90° ghumayi. Originals `_originals/work/` me move ki aur `.gitignore` me daali.
- **Kyun:** WhatsApp ke naam (spaces, brackets) URL me kharab lagte hain, aur originals ko publish karne ka koi faayda nahi (4.5 MB extra). Aman ne "alag folder me move" chuna.
- **Alternatives:** Originals wahin chhodna (site ke saath publish hoti), ya delete karna (Aman ne nahi chuna).
- **Result:** 21 web photos, total ~1.3 MB. Originals PC par safe hain.

### 11. Kaunsi photo kahan lagi, kaunsi nahi

- **Our Work gallery:** 21 photos. Room me pehli 6, "View all" par poori gallery grid, click par lightbox.
- **Products me stock/illustration ki jagah:** 3D LED Boards, Neon Sign Board, Inner Cutting LED Board, Glow Sign Board, Lollipop LED Board, House Name Plates, Salon & Thai Spa Branding. Ye 7 ab list me sabse pehle hain.
- **Services me stock ki jagah:** ACP Sign Boards, LED Signage, Shop Branding.
- **Do photos nahi lagayi:**
  - Name plate ki doosri (door se li hui) photo: wahi plate paas wali photo me behtar dikhti hai.
  - glassesbyahana ki doosri photo: usme do log saaf pehchaan me aate hain; wahi sign bina logon ke pehli photo me hai.
- **Do photos crop ki:**
  - Building wali photo se phone ka watermark ("vivo ... ZEISS" + date) hataya.
  - Workshop wall wali photo me Google ka "G" logo tha; sirf "चरण पादुका" neon rakha. Kisi aur company ka logo client ki site par product ki tarah dikhana theek nahi.
- **Captions:** kaam ka type ("Backlit 3D letters"), customer ka naam nahi. Naam galat likhne ka risk nahi, aur customer ki marzi ke bina uska naam text me nahi aata (photo me sign par to dikhta hi hai).

### 12. Photo ko kaatne ke bajaye poora dikhana ("smart fit")

- **Approach:** Sign ki photos aksar bahut chaudi hoti hain. 4:3 card me "cover" karne par naam kat jaata. Ab agar photo apne box se kaafi chaudi ya lambi ho to poori dikhti hai aur khaali jagah me usi photo ka blur aata hai. `focus` diya ho to "cover", `fit` diya ho to wahi.
- **Kyun:** "राजस्थान स्टेट ओपन स्कू" jaisa kata hua naam kharab lagta. Aur aage Aman nayi photo jode to use har baar crop tay nahi karna padega.
- **Alternatives:** Har photo ke liye alag 4:3 crop (chaude signs me mumkin hi nahi), ya sirf "contain" kaali patti ke saath (sasta dikhta).

### 13. Private naam wali photos

- **Approach:** Ghar ki name plate (parivaar ke naam + makaan number) aur couple ke naam wala wedding neon draft me lagaye hain.
- **Kyun:** Aman ne chuna: "abhi lagao, client confirm kare". Site abhi live nahi hai.
- **Live karne se pehle:** client apne in do customers se OK le. Mana karein to `content.js` se wo entry hata do (name plate ke liye product me `image` ki jagah koi aur photo ya purani stock photo).

---

## 2026-12-28 — Tagline, Work ke pages, videos

Aman ne 5 videos `assets/video/` me daali aur teen changes maange.

### 14. Tagline "A Branding Hub"

- **Approach:** Hero ki badi headline "Your brand, in lights." (jo maine likhi thi) ki jagah client ki tagline **"A Branding Hub"**. Social preview image bhi badli. Contact ki line "Let's put your brand in lights." ko "Let's build your brand." kiya, taaki purani line kahin na bache.
- **Kyun:** Aman ne kaha tagline yahi hai (logo par bhi yahi likha hai).

### 15. Work room me saari photos scroll par (pages)

- **Approach:** 21 photos 6-6 ke pages me (6, 6, 6, 3). Work room ka "hold" lamba kiya; har page ek rest point hai. Transition baaki site jaisa: saamne wala page zoom hokar camera ke paas se nikalta hai (tiles ek-ek karke fade), agla page peeche se ubharta hai. Neeche counter + dots (dot par click se us page par). Photos page-by-page load hoti hain (ek saath 21 nahi).
- **Kyun:** Aman ko chahiye tha ki scroll karne par 6 photos "beautiful transition" ke saath badlein aur sab dikhein. Pehle sirf 6 dikhti thi, baaki "View all" me thi.
- **Alternatives:** Room ke andar normal scroll (zoom effect tod deta), ya auto-slideshow (visitor ke haath me control nahi rehta).
- **Result:** Wheel ka ek notch = agla page; 4 photo pages, phir videos, phir Contact. 17 screen sizes par fit.

### 16. Videos: carousel + modal player

- **Approach:** Work room ka aakhri page = paanchon videos ke portrait cards (thumbnail + play). Desktop par paanchon ek line me, chhoti screen par swipe/arrows. Play par video lightbox modal me khulti aur chalti hai; band karne par ruk jaati hai. "View all" gallery me bhi videos hain.
- **Web copies:** saaf naam, har video ka thumbnail (`poster-*.webp`), 15 MB wali video 576×1024 par dobara encode ki (5.8 MB). Baaki 4 pehle se chhoti thi, unhe bina quality khoye copy kiya. Total 15 MB. Originals `_originals/video/` me.
- **Audio:** paanchon me tez audio hai (reel ka music lagta hai). Maine mute karne ki salah di thi (agar music kisi aur ka hai to commercial site par copyright risk). **Aman ne audio rakhna chuna.** Client dekh le ki music ka haq uske paas hai; warna `ffmpeg -i in.mp4 -c:v copy -an out.mp4` se audio hat jaata hai.
- **Captions:** kaam ka type, customer ka naam nahi. Maine video dekh kar likhe hain, client badal sakta hai.

---

## 2026-12-29 — Do aur videos (trending1, trending2)

### 17. LED video screen ki do videos carousel me jodi

- **Approach:** `trending1.mp4` (raat, 3D LED video screen) aur `trending2.mp4` (dukaan ke upar LED screen) video carousel ke aakhir me jodi. Ab 7 videos hain; desktop par carousel arrows se scroll hota hai. Dono ke thumbnails banaye.
- **Files jaisi thi waisi rakhi:** dono pehle se chhoti (2.9 MB, 1.7 MB) aur web-ready thi, aur naam Aman ne khud diye the. Isliye na rename, na re-encode, na move.
- **Landscape video:** carousel ke cards portrait hain. `trending2` landscape hai, to uska card chaukor banta hai (site thumbnail dekh kar khud tay karti hai), taaki screen kate nahi.
- **Lagane se pehle poocha:**
  - Naam "trending" tha aur trending1 download ki hui reel jaisi lagi, isliye poocha ki ye client ka apna kaam hai ya nahi. **Aman: dono client ka apna kaam hai.** Kisi aur ki video "Our Work" me nahi lagti.
  - trending2 ke aakhri ~4 second me ek aadmi ka chehra saaf dikhta hai. **Aman: poori video lagao.**
- **Audio:** pehle wale decision ke mutabik rakha hai (point 16).

### 18. Purani stock photos hatayi

- **Approach:** 8 stock photos delete ki jo client ki asli photos lagne ke baad kahin use nahi ho rahi thi (5 products ki, 3 services ki; total 561 KB).
- **Kyun:** Aman ne approve kiya. Bekaar files site ke saath publish hoti rehti.
- **Delete se pehle check:** `content.js` me koi product/service unhe use nahi karta, aur HTML/CSS/JS me kahin reference nahi tha.
- **Wapas chahiye ho to:** ye Pexels ki photos thi, dobara download ho sakti hain. Abhi bhi 6 stock photos use ho rahi hain (list `assets/img/CREDITS.md` me).

### 19. Aman ki nayi service images aur product ke naye naam

Aman ne `assets/img/services/` me 5 images badli aur 2 nayi daali, aur `content.js` / `index.html` me khud kuch naam badle.

- **Images kyun nahi dikh rahi thi:** nayi files `.jpeg` thi (`flex-printing.jpeg`), jabki `content.js` purane `.webp` naam dhoondh raha tha. Paths `.jpeg` kiye. **Yaad rakhne wali baat:** photo badalte waqt extension bhi same hona chahiye, warna `content.js` me path badalna padta hai.
- **Do nayi images:** "LED FABRIC BOARD" → LED Fabric Board product. "DIAMOND BOARD (LED LOGO PROJECTOR)" me logo projector tha, to Aman ke kehne par product ka naam **Diamond LED Board → LED Logo Projector** kiya aur description nayi likhi. Dono files ko saaf naam diye (`led-fabric-board.jpeg`, `led-logo-projector.jpeg`).
- **Aman ne jo naam badle the** (3D Mirror LED Letters, CNC Cutting LED Board, 3D+2D LED Board, Signage For Reception, LED Screen): unki descriptions naye naam ke hisaab se likhi. "LED Screen" me mirror illustration ki jagah client ki apni video (dukaan wali LED screen) ka frame lagaya.
- **About:** "ACP Clapping" (typo) Outdoor & Events se hataya, kyunki "ACP Cladding" Signage me pehle se hai.
- **Chhota phone:** About ki Signage line lambi hone se 320×568 par 3px bahar ja rahi thi; us size ke liye spacing kasi.
- **Risk jo bataya:** 7 nayi images me se kuch internet / doosri company ki lagti hain (Fabric Board wali par "ESPRINT TABELA" likha hai, printer wali me film ka poster hai). Aman ke kehne par lagayi hain. Source `assets/img/CREDITS.md` me "not recorded" likha hai.

### 20. Do call numbers, closing 9 PM, aakhri do illustrations hati

- **Call ke do numbers:** 78914 43466 (naya) aur 73002 69191. WhatsApp purane number (73002 69191) par hi hai. Aman ne yahi kaha.
  - **Approach:** `content.js` me `phones` list. Contact section ke Call card me dono numbers tap-to-call. Jahan ek hi "Call" button hai (hero, neeche wali bar, desktop ka floating button), wahan tap par chhota popup khulta hai jisme dono numbers aur "Open now · closes 9:00 PM" dikhta hai.
  - **Kyun popup:** ek button do number dial nahi kar sakta, aur kaunsa "main" hai ye tay nahi tha. Aman ne popup chuna.
  - **Alternative:** button seedha ek number lagaye aur dono sirf Contact me dikhein (ek tap kam, lekin ek number chhup jaata).
  - Ek hi number rakhoge to popup nahi aayega, button seedha dial karega.
- **Closing time 9:00 PM:** sab khule dino par (Mon–Thu aur Sat 11:00 AM – 9:00 PM, Fri 2:30 PM – 9:00 PM, Sun closed). `content.js`, page ka fallback text aur Google wala data (JSON-LD) teeno me badla.
- **Mandir aur Stepney:** Aman ki do nayi images lagi, files ko saaf naam diye (`mandir-led-board.jpeg`, `stepney-cover.jpeg`). Ab kisi product me illustration nahi hai.
- **Aman ne khud badla:** Work ke lagbhag saare captions. Wo `content.js` se aate hain, kuch toota nahi.

### 21. Call numbers ka order: 73002 69191 pehle

- **Kya hua:** Aman ne `index.html` me Contact card me 73002 69191 upar kiya, lekin site par nahi dikha. Wo HTML sirf bina-JavaScript wala fallback hai; asli order `content.js` ki `phones` list se aata hai.
- **Approach:** `phones` list me 73002 69191 pehle kiya. Isse Contact card, Call popup aur enquiry form ki "Prefer to talk" line, teeno me wahi pehle aata hai. `index.html` ke fallbacks (hero / dock ka `tel:` link, noscript, meta description, Google wala JSON-LD) bhi usi order me kiye.
- **Alternative:** sirf Contact section me order ulta karna (popup me 78914 43466 pehle rehta). Aman ne "har jagah pehle" chuna; ek hi list se sab jagah same order rehta hai.
- **Yaad rakhne wali baat:** number ya unka order badalna ho to `content.js` me badlo, `index.html` me nahi.
- **Result:** desktop (1366×768) aur phone (360×640) dono par Chrome me check kiya: card, popup aur enquiry line me 73002 69191 pehle, WhatsApp wahi number, koi error nahi.

### 22. Testimonials section (Reviews room), abhi live par band

Aman ne testimonials section maanga, "Indian aur Muslim naam" wale customers ke saath, aur cards scroll par chalne wale.

- **Content ka faisla:** bane-banaye naam aur reviews **nahi** likhe. Site live hai (evaadvertising.com), aur nakli customer reviews visitors ko gumraah karte hain; India me ye misleading advertisement / unfair trade practice maana ja sakta hai, jokhim client par aata hai. Aman ne chuna: **abhi sample cards, live par chhupa**.
  - `content.js` me `reviews: []`. Jin entries par `sample: true` hai wo sirf `?reviews=1` wale preview link par dikhti hain, aur un par "Sample" ka tag aata hai.
  - Jab tak ek bhi asli review (bina `sample`) nahi hai, poora room aur menu ka "Reviews" link page se hata diye jaate hain. Asli review daalte hi dono apne aap aa jaate hain; koi alag switch nahi.
  - **Alternative:** asli reviews turant lagana (Aman ke paas abhi nahi the), ya ek `showReviews` switch (hataya, kyunki usse sample cards galti se live ho sakte the).
- **Layout ka faisla:** Aman ne "ek line me sideways slide" chuna. Cards ek horizontal line me; scroll down karne par line left khisakti hai, beech wala card bada aur chamakta hai, aas-paas ke chhote aur halke. Har scroll step = ek card, phir Contact.
  - **Alternative:** Work jaisa "3 cards ka poora set badle" (zoom + fade). Sideways slide chuna kyunki phone par ek baar me ek card saaf padha jaata hai aur cards ki ginti screen size par nirbhar nahi karti.
  - Dots, desktop ke arrows, side wale card par click aur phone par sideways swipe, sab usi card par le jaate hain.
  - Bina 3D mode (reduced motion / chhoti screen) me wahi line ungli se sideways scroll hoti hai.
- **Jagah:** "Our work" ke baad, "Contact" se pehle. Menu me "Reviews", heading "Testimonials", hara neon rang. Room ke number (01, 02 …) ab `main.js` lagata hai, isliye Reviews hone par Contact 06 ho jaata hai, warna 05.
- **Result (Chrome, puppeteer):**
  - Bina `?reviews=1`: room aur link page par nahi, timeline pehle jaisi (16.26 units), menu jumps pehle jaise, koi error nahi.
  - `?reviews=1`: 5 screen sizes (320×568 se 1920×1080) par card beech me, har card safe area me fit; wheel se card 1→6→Contact aur wapas; arrows, dots, side card click, phone swipe sab chale; Contact par koi review card nahi dikhta.
  - 17 screen sizes ka fit check dono haalat me "ok". Static mode me page par horizontal overflow 0.
  - Asli phone, Safari ya Firefox par test nahi hua.

### 23. Asli Google reviews lage, Testimonials section live

Aman ne client ke 6 asli Google reviews diye (Sarjeet, Hemant Jattav, Mohammed Shahid, Faheem Qureshi, Nazim Siddiqui, Eesar Ahmed) aur kaha ki unhe "bada / zyada tareef wala" bana do.

- **Shabd nahi badhaye.** Reviews asli logon ke naam se hain; unke naam par wo likhna jo unhone nahi kaha, nakli review hi hota, aur asli review Google par saamne dikhta hai. Aman ko ye bataya, unhone "chhote reviews bade akshar me" chuna.
  - Sirf bade/chhote akshar theek kiye: "VERY GOOD SERVICE" → "Very good service", "Led" → "LED", naam "sarjeet" → "Sarjeet", "NAzim" → "Nazim". Koi shabd joda ya hataya nahi.
  - **Alternative:** sab reviews ek hi size me (chhote reviews wale cards khaali lagte).
- **Design:** 60 characters tak ka review bade, bold akshar me card ke beech me aata hai (poster jaisa); 130 tak thoda bada; usse lamba normal size me. Size text ki lambai se apne aap tay hota hai.
- **Stars:** Aman ne bataya ki chhe ke chhe ne 5 star diye (paste me stars nahi the). Naam ke neeche "Google review" likha hai.
- **Sample entries hata di.** Asli reviews hone se section aur menu ka "Reviews" link ab bina `?reviews=1` ke dikhte hain. Timeline 16.26 se 20.02 units ho gayi (6 cards).
- **Arrows:** desktop par cards ke upar the aur side wale card ke akshar dhak rahe the; unhe neeche dots ke dono taraf rakha.
- **Result (Chrome, puppeteer):** 5 screen sizes par har card beech me aur fit, lamba review 320×568 par bhi poora dikhta hai (kata nahi); wheel se Work → 6 reviews → Contact aur wapas; arrows, dots, side card, phone swipe chale. 17 sizes ka fit check "ok", menu jumps theek (Contact ab 20.02 par), Work room ka test theek, koi console error nahi. Asli phone, Safari, Firefox par test nahi hua.

### 24. On-page SEO (isi ek page par)

Aman ne on-page SEO maanga. Audit me mila: description 227 akshar (Google ~155 dikhata hai), poore page par "Jaipur" sirf 4 baar, 15 images bina alt text, services ka description page ke text me tha hi nahi (sirf popup khulne par banta tha), aur poori site ek URL par.

- **Scope ka faisla:** Aman ne "isi page ka SEO" chuna. **Alternative:** har service ka alag page (jaise `/led-signage-jaipur/`); "LED signage in Jaipur" jaisi search ke liye wo zyada asardaar hai, lekin kaam aur naya text zyada. Abhi nahi kiya; aage kar sakte hain.
- **Service area:** Aman ne "poora Rajasthan" bataya. Text aur Google ke data me "Jaipur" aur "Rajasthan" likha; koi aur sheher andaze se nahi joda.
- **Kya badla:**
  - Description 152 akshar ki, search wale shabdon ke saath ("Sign board maker in Jaipur ..."). Title waisa hi (63 akshar, theek tha).
  - Hero ki line aur About ka pehla vakya: "sign board maker", "Jaipur", "across Rajasthan" jode. Baaki look wahi.
  - Har service ki `detail` ab tile ke andar text ke roop me bhi hai (screen par nahi dikhti, popup me wahi text dikhta hai), taaki Google padh sake. Shabd 678 se 872 hue.
  - 15 images par alt text (8 service tiles, 7 video posters). Alt me sirf cheez ka naam hai; "by EVA Advertising" nahi likha, kyunki kuch service photos representative hain.
  - Google ka business data (JSON-LD): `WebSite` joda (search me site ka naam), service area Jaipur + Rajasthan, map link, aur services ke saath 13 products ki list. Products ko bhi "Service" type diya, kyunki "Product" type par Google daam / rating maangta hai jo hamare paas nahi.
  - `main.js` ab phone, timings aur services / products ki list `content.js` se us data me bhar deta hai. **Kyun:** Aman naam aur numbers `content.js` me badalte hain; pehle Google wala data haath se alag badalna padta tha aur purana reh jaata (services ke do naam purane hi the).
  - `robots` meta (badi image preview ki ijazat), `geo.region` / `geo.placename`, `lang="en-IN"`, social image ka alt, khaali heading bhari, `sitemap.xml` ki date.
  - Do services ke naam Aman ne badle the ("Steel Backlit LED Board", "LED Boards For Lobby") par description purani thi; naye naam ke hisaab se likhi (pehle products me bhi yahi tay hua tha).
- **Jo jaan-boojh kar nahi kiya:**
  - Reviews ka star-rating markup: Google apni hi site par lage reviews ke stars nahi dikhata aur ise niyam ke khilaaf maanta hai.
  - Map ke exact coordinates, Instagram / Facebook / Google Business ke links: mere paas nahi hain, andaze se nahi daale.
  - Chhupa hua keyword text ya shabd thoosna.
- **Result (Chrome, puppeteer):** description 152 akshar, bina alt wali images 15 se 0, business data sahi parse hota hai (2 phone, timings, 8 services, 13 products, Jaipur + Rajasthan), service popup pehle jaisa chalta hai; 17 screen sizes ka fit check "ok", menu jumps theek, koi console error nahi. Google ke apne Rich Results Test me check nahi kiya (wo push ke baad live URL par hota hai).
- **Yaad rahe:** on-page SEO se ranking ki guarantee nahi hoti. Local search me sabse zyada asar Google Business Profile, reviews aur Search Console ka hota hai; wo kaam client ke Google account se honge (README me list hai).

### 25. Instagram, Google listing aur exact map pin

Aman ne Instagram (`eva__advertising`), Google Business ka share link aur Google Maps ka exact pin diya. Facebook abhi nahi hai.

- **Google listing ka link:** Aman ke Maps URL me business ka naam ("LED Boards Jaipur") path me tha, aur naam baad me "EVA Advertising" hoga. Isliye listing ki ID wala link banaya (`https://www.google.com/maps?cid=15487058343497796928`); ye naam badalne par bhi wahi listing kholta hai. **Alternative:** `share.google` wala chhota link (ye bhi chalta, par kahan jaata hai ye dikhta nahi) ya naam wala lamba URL.
- **Kahan laga:** `content.js` me `mapsLink` (Get directions / Open in Google Maps), `geo` (26.8946846, 75.7923341), `social.instagram`. Google ke business data me `geo`, `hasMap` aur `sameAs` (Instagram + Google listing). `main.js` inhe `content.js` se bharta hai.
- **Contact ka map** ab address ki jagah exact pin par khulta hai. Map me listing ka naam jaan-boojh kar nahi dikhaya (coordinates se pin lagaya), kyunki listing ka naam abhi website ke naam se alag hai.
- **Facebook (baad me aaya):** Aman ne link diya jiske naam me "Mohd Toqid Ali" hai. Puchne par bataya ki ye business ka hi Page hai, naam baad me "EVA Advertising" hoga. ID wala link lagaya (`https://www.facebook.com/profile.php?id=61590215854949`) taaki naam badalne par na toote; `rdid` / `share_url` wale tracking hisse hata diye. Facebook automated request block karta hai, isliye link khol kar check nahi ho paaya; Aman ek baar browser me khol kar dekh le.
- **Screen par Instagram ka button nahi lagaya**; sirf Google ke data me hai. Aman chahe to Contact section me jod sakte hain.
- **Naam ka farq (zaroori):** Google listing ka naam "LED Boards Jaipur" hai, website par "EVA Advertising". Link par asar nahi padta, lekin Google ke niyam me listing ka naam business ka asli naam hona chahiye (keyword wala naam suspend ho sakta hai), aur naam website se alag hone par Google dono ko jodne me kamzor padta hai. Client ko jaldi "EVA Advertising" kar lena chahiye.
- **Result:** dono modes me links aur map sahi (Chrome); pin Sudarshanpura Main Rd par dikhta hai; koi page error nahi.

---

## Client se confirm karne wali cheezein (maine assume ki hain)

1. **"Add On Stephanie Cover"** ko maine **"Ad on Stepney Cover"** (gaadi ke spare wheel cover par advertisement) samjha hai. Galat ho to `content.js` me naam/description badalna hai.
2. **Timing:** Monday ka khulne ka time (11:00 AM) Google ke screenshot se liya tha; closing time ab Aman ke kehne par 9:00 PM hai. Google Business Profile par bhi 9:00 PM kar dena, warna wahan 7:00 PM dikhega.
3. **Saara English copy** (About paragraph, hero ke neeche ki line, har service/product ki description) maine likha hai. Headline ab client ki tagline "A Branding Hub" hai. Koi number, saal ya client ka naam nahi daala. Client ek baar padh kar approve kar de.
4. **Map** address se pin dikhata hai. Client ki Google Business listing ka exact link mile to `content.js` ke `mapsLink` me daal dena.
5. **Mandir board** illustration me "ॐ" aur "शुभ लाभ" likha hai; client chahe to badal sakta hai.
6. **Photo → product ka match** maine photo dekh kar kiya hai (jaise ZENTRO board = Glow Sign Board, "HE | SHE | THEY" = Inner Cutting, glassesbyahana = Shop Branding). Client ek baar dekh le ki har product ke neeche sahi kaam ki photo hai.
7. **Name plate aur wedding neon** ke customers se OK (upar point 13).
8. **Videos ka music:** client ke paas use karne ka haq hai ya nahi (upar point 16).
9. **trending2 me dikhne wala aadmi:** use website par dikhne se koi aitraaz na ho (upar point 17).
10. **7 representative images ka source:** kahan se aayi aur commercial use ki ijazat hai ya nahi (upar point 19). Client ki apni photos mil jaayein to sabse achha.
11. **Customer reviews:** 6 Google reviews lage hain (upar point 23). Client confirm kare ki chhe ke chhe 5 star ke hain aur naam / shabd Google par jaise hain waise hi hain. Lambe, detail wale reviews chahiye to client apne customers se Google par likhwaye; website par unke shabd badhane nahi hain.
12. **SEO:** Instagram, Google listing aur exact pin lag gaye (upar point 25). Facebook Page bhi lag gaya. Baaki: Facebook Page ka naam ("Mohd Toqid Ali") aur Google listing ka naam ("LED Boards Jaipur") dono "EVA Advertising" karna; service area "poora Rajasthan" (Aman ne bataya) client confirm kar de.
13. **Do services ki nayi description** ("Steel Backlit LED Board", "LED Boards For Lobby") maine naye naam ke hisaab se likhi hai (upar point 24). Client padh kar approve kar de.
