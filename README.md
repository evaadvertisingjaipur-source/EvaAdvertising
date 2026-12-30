# EVA Advertising — website

Static website (plain HTML + CSS + JS, koi build step nahi). GitHub Pages par deploy hoti hai, domain **evaadvertising.com**.

Scroll karne par page neeche nahi jaata — camera aage badhta hai aur har section ek "room" ki tarah zoom hokar khulta hai (Intro → About → Services → Products → Our Work → Contact).

## Local par dekhna

```bash
python -m http.server 8000
```

phir browser me `http://localhost:8000` kholo. (Koi bhi static server chalega, jaise VS Code ka Live Server.)

## Content badalna — sirf ek file

Saara text, images aur videos [assets/js/content.js](assets/js/content.js) se aate hain. HTML/CSS chhedne ki zaroorat nahi.

| Kaam | Kya karna hai |
| --- | --- |
| Call ke numbers, WhatsApp, email, address, timings | `business` block edit karo. `phones` me jitne chaho numbers likho: ek se zyada hon to "Call" button par popup khulta hai, ek ho to seedha dial hota hai. `whatsapp` alag se hai. |
| Service ka text / photo | `services` list me us item ko edit karo |
| Product ka text / photo | `products` list me us item ko edit karo |
| Naya product jodna | `products` list me ek naya `{ ... }` block copy-paste karo |
| Client ki photos / videos (Our Work) | `work` list me entries jodo (neeche dekho) |

### Product ki photo lagana

1. Photo `assets/img/products/` me daalo (JPG ya WebP, ~1100px chaudi, 150 KB ke aas-paas).
2. `content.js` me us product ka `image` path badlo.
3. Jis product me abhi `art: "..."` hai (CSS illustration), wahan `image: "assets/img/products/xyz.jpg"` likh do. Photo illustration ki jagah le legi.
4. `focus: "50% 30%"` se control hota hai ki photo ka kaunsa hissa card me dikhe (x% y%).

### Our Work me photos / videos

Files `assets/img/work/` aur `assets/video/` me daalo, phir `content.js` ke `work: []` me:

```js
work: [
  { type: "image", src: "assets/img/work/shop-front-1.jpg", title: "3D LED board" },
  { type: "video", src: "assets/video/install-1.mp4",
    poster: "assets/img/work/install-1-poster.jpg", title: "Night view" },
],
```

- Photos 6-6 ke pages me dikhti hain. Scroll karne par maujooda 6 photos zoom hokar nikal jaati hain aur agli 6 aati hain. Neeche counter ("Photos 7–12 of 21") aur dots hain.
- Saari photos ke baad **videos ka carousel** aata hai (desktop par ek line me, phone par swipe). Play dabane par video modal me khulkar chalti hai. Videos list me kahin bhi likho, site unhe photos ke baad hi dikhati hai.
- "View all" button sab kuch ek gallery grid me kholta hai; photo par click karne se bada view (lightbox) khulta hai.
- Video ke saath `poster` (thumbnail photo) dena behtar hai, warna video ka pehla frame dikhta hai.
- List khaali ho to site par "Coming soon" frames dikhte hain.
- `title` me kaam ka type likho ("3D LED board"), customer ka naam nahi.
- Photo bahut chaudi ya lambi ho to site use kaatne ke bajaye poori dikhati hai (peeche usi photo ka blur). Zabardasti karna ho to entry me `fit: "contain"` ya `fit: "cover"` likh do.
- Client ki **original** files `_originals/` folder me rakho (`_originals/work/` photos, `_originals/video/` videos). Ye folder `.gitignore` me hai, yaani PC par rehta hai aur site ke saath publish nahi hota. `assets/img/work/` aur `assets/video/` me sirf web ke liye taiyaar (crop + chhoti size) copies rakho.
- Video: MP4 (H.264), 1080p ya kam, ~15 MB ke andar. GitHub ki ek file ki limit 100 MB hai, aur badi videos site ko slow karengi — lambi videos YouTube par daal kar link karna behtar hai.

### Client ki asli photos lagne ke baad

Jab **saare** products aur services me client ki asli photos lag jaayein, tab `content.js` me `showRepresentativeNote: false` kar do. Isse Products room ka "Some images are representative" note hat jaayega.

### Reviews / testimonials

"Our work" ke baad **Testimonials** section hai. Isme client ke 6 asli Google reviews lage hain; wo `content.js` ke `reviews: []` se aate hain.

- **Naya review jodna** (Google Business ya WhatsApp se, customer ke apne shabd):

  ```js
  { name: "Customer ka naam", role: "Google review", rating: 5,
    text: "Customer ne jo likha, wahi." },
  ```

  `rating` = customer ne jitne star diye. `role` naam ke neeche ki chhoti line hai (optional).
- **Chhota review** (ek line) card par bade akshar me aata hai, lamba review normal size me. ~250 characters se lamba review phone par "…" se kat jaata hai.
- **Shabd mat badhana:** reviews me tareef jodna ya unhe lamba karna nahi hai. Ye asli logon ke naam se hain aur asli review Google par sabko dikhta hai; nakli / badhaye hue reviews visitors ko gumraah karte hain aur client ke liye kanooni jokhim hain. Lambe reviews chahiye to client apne customers se Google par likhwaye.
- Saare reviews hata doge to section aur menu ka "Reviews" link apne aap chhup jaate hain.
- Sirf design check karne ke liye kisi entry me `sample: true` likh sakte ho: wo live par nahi dikhti, sirf `?reviews=1` wale link par ("Sample" tag ke saath).

### SEO (Google me dikhna)

Page par ye sab laga hua hai: title, ~150 akshar ki description, canonical, social preview, har image par alt text, `sitemap.xml`, `robots.txt`, aur Google ke liye business data (naam, pata, phone, timings, service area "Jaipur + Rajasthan", services aur products ki list).

- **Phone, timings, services ya products badle?** Sirf `content.js` badlo. `main.js` Google wale business data me ye cheezein apne aap update kar deta hai.
- **Service ka text:** har service ki `detail` line popup me dikhti hai aur Google ke padhne ke liye page me bhi rehti hai. Isme saaf likho ki service kya hai; shabd thoosna nahi hai.
- **Social links aur map:** `content.js` ke `business` me `social` (Instagram, Facebook), `mapsLink` (Google listing) aur `geo` (exact pin) hain. Facebook page ban jaaye to `facebook: ""` me link daal do; Google ko apne aap bata diya jaata hai.
- **Title / description** badalni ho to `index.html` ke `<head>` me (`<title>` aur `meta name="description"`). Description 155 akshar ke andar rakho.
- **Naya page ya bada badlav** ho to `sitemap.xml` me `lastmod` ki date badal do.

Code ke bahar ke kaam (ye ranking par sabse zyada asar daalte hain, aur client ke Google account se hi honge):

1. **Google Search Console** me `evaadvertising.com` add karke `https://evaadvertising.com/sitemap.xml` submit karo.
2. **Google Business Profile** me website link `https://evaadvertising.com` daalo, timings 9:00 PM karo, aur naam / pata / phone bilkul website jaisa rakho.
3. GitHub → Settings → Pages me **Enforce HTTPS** tick karo.
4. Khush customers se **Google par review** likhwate raho.

## GitHub Pages par deploy (client ke account se)

1. Client ke GitHub account me naya **public** repository banao (free plan par Pages ke liye public zaroori hai), jaise `evaadvertising`.
2. Is folder se push karo:

   ```bash
   git init
   git add .
   git commit -m "EVA Advertising website"
   git branch -M main
   git remote add origin https://github.com/<client-username>/evaadvertising.git
   git push -u origin main
   ```

3. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder: `/ (root)` → Save.
4. Usi page par **Custom domain** me `evaadvertising.com` likho → Save. (`CNAME` file repo me pehle se hai.)
5. Domain registrar (jahan se domain liya hai) ke DNS me ye records lagao:

   | Type | Host | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `<client-username>.github.io` |

6. DNS phailne ke baad (kuch minute se 24 ghante) Settings → Pages me **Enforce HTTPS** tick kar do.

Uske baad har `git push` par site apne aap update ho jaati hai.

### Deploy ke baad

Upar "SEO (Google me dikhna)" wale 4 kaam kar do (Search Console, Google Business Profile, Enforce HTTPS, reviews).

## Folder structure

```
index.html            page ka structure (rooms)
404.html              galat link par dikhne wala page
CNAME                 custom domain (GitHub Pages)
.nojekyll             GitHub ko bolta hai: files jaisi hain waisi serve karo
robots.txt, sitemap.xml, site.webmanifest, favicon.ico
assets/
  css/style.css       saara design
  js/content.js       <-- CONTENT YAHAN SE BADLO
  js/main.js          scroll/zoom engine + interactions
  js/vendor/          GSAP (ScrollTrigger, ScrollToPlugin)
  fonts/              Montserrat, Tilt Neon, Sacramento (self-hosted)
  img/                logo sizes, og-image, services/, products/, work/
  video/              client ki videos
_originals/           client ki original photos aur videos (git me nahi jaati, publish nahi hoti)
LOGO EVA.png          original logo (source file)
DECISIONS.md          kya decide kiya aur kyun
```

## Jaanne layak baatein

- **Scroll effect** `assets/js/main.js` ke `FLY MODE` section me hai. Speed/feel ke numbers upar ek jagah hain: `T` (doorway transition ki lambai), `GAP` (do product cards ke beech ka scroll), `WGAP` (Work room ke do pages ke beech ka scroll), `DOOR_START`, `CARD_RATIO`. Work room me ek page par kitni photos, ye `PER_PAGE` se tay hota hai.
- **Reduced motion:** jis device par "animations off / reduce motion" setting on hai, wahan site normal scroll wale page ki tarah khulti hai (accessibility). Footer me "Turn on 3D scroll effect" button se wo visitor effect on kar sakta hai. Agar aapke PC par effect na dikhe to pehle ye setting check karo (Windows: Settings → Accessibility → Visual effects → Animation effects).
- **Testing ke URL:** `?fly=0` normal page dikhata hai, `?fly=1` effect force karta hai.
- **Enquiry form** kisi server par data nahi bhejta. Wo WhatsApp (7300269191) me pehle se likha hua message kholta hai.
- **Logo badalna ho** to `assets/img/` ke `logo-*.png/.webp`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.jpg` aur root ki `favicon.ico` dobara banani hongi.
- **Image credits / licences:** [assets/img/CREDITS.md](assets/img/CREDITS.md).
