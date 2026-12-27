/**
 * SINGLE SOURCE OF TRUTH FOR ALL COPY AND MEDIA.
 *
 * Everything you'd want to change without touching components lives here:
 * texts (EN + DE), image/video paths, links, section meta.
 *
 * Brand guide rules that the copy must keep obeying:
 *  - Headlines never end with a period.
 *  - AIRBALL / AIRBALLER / AIRBALLERS used precisely
 *    (brand / product / people).
 *  - Sign-off is always "AIRBALL — Play. Compete. Connect."
 */

export type Lang = 'en' | 'de';

export interface WorkSpec {
  label: string;
  value: string;
}

export interface DetailSection {
  /** Small display heading. Never ends with a period. */
  heading: string;
  body: string;
}

export interface DetailImage {
  src: string;
  alt: string;
  /** CSS aspect-ratio for a hero that is not 3:2, e.g. '1 / 1' for a photo that needs its height. */
  aspect?: string;
  /** A different photo for phones (below the `roomy` screen), shown at 3:2. */
  srcNarrow?: string;
}

export interface Person {
  name: string;
  role: string;
  bio: string;
  photo: DetailImage;
}

/** The panel that opens when a card is clicked. */
export interface WorkDetail {
  /** Display headline inside the panel. Never ends with a period. */
  title: string;
  lead: string;
  /** Wide image directly under the lead. */
  hero?: DetailImage;
  /** The substance of the page — one heading and paragraph per block. */
  sections?: DetailSection[];
  /** A link under the sections, e.g. to the full rules. */
  link?: { label: string; href: string };
  /** Portrait images shown as a row beneath the sections. */
  gallery?: DetailImage[];
  /** Short locked lines, set as a stack of yellow-marked statements. */
  values?: string[];
  /** Heading above the people grid. */
  peopleTitle?: string;
  people?: Person[];
  body?: string[];
  specs?: WorkSpec[];
}

export interface Work {
  id: string;
  num: string;
  /**
   * Media lives in /public — swap the file, keep the path.
   *
   * `focal` is a CSS object-position. Full-bleed cards crop hard on wide
   * viewports, so a portrait frame needs to say which part must survive.
   */
  media: {
    type: 'video' | 'image';
    src: string;
    /**
     * VP9 alternative, offered before `src`. Browsers take the first source
     * they can decode, so Chrome and Firefox get the smaller file and Safari
     * falls through to the H.264 one.
     */
    srcWebm?: string;
    /**
     * Art direction for phone-shaped cards. A full-viewport card on a phone is
     * roughly 1:2.7, so a landscape frame loses about three quarters of its
     * width to the crop and stops being the photo that was chosen. Where that
     * matters, a portrait cut of the same picture is set here and swapped in
     * below the `roomy` breakpoint.
     */
    srcNarrow?: string;
    poster?: string;
    alt: string;
    focal?: string;
  };
  /** Cursor label over the media, and the verb on the open control. */
  tag: string;
  title: string;
  meta: [string, string];
  detail: WorkDetail;
}

export interface ContactContent {
  /** Display headline. Never ends with a period. */
  title: string;
  /** The small question above the paragraph. */
  eyebrow: string;
  body: string;
  image: DetailImage;
  socialsLabel: string;
  contactLabel: string;
  locationLabel: string;
  location: string;
}

export interface SiteContent {
  nav: { waitlist: string; instagram: string; contact: string; menuLabel: string };
  contact: ContactContent;
  /**
   * The load sequence cycles these places, then settles on the master line.
   * "Anywhere Is An Arena" made literal — each one is somewhere a court has
   * actually been set up, so the claim is evidence rather than a slogan.
   */
  loader: { places: string[]; resolve: string };
  /** UI strings for the detail panel that opens from a card. */
  detail: { open: string; close: string; specsLabel: string };
  works: Work[];
  ticker: string[];
  /** The closing section: the shop, with the waitlist kept as a small field. */
  shopCta: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    waitlistLabel: string;
    waitlistBody: string;
  };
  waitlist: {
    eyebrow: string;
    title: string;
    body: string;
    firstName: string;
    lastName: string;
    placeholder: string;
    cta: string;
    errorName: string;
    note: string;
    successTitle: string;
    successBody: string;
    errorInvalid: string;
    errorGeneric: string;
  };
  footer: { location: string; rights: string; imprint: string; privacy: string; guide: string; rules: string };
  cursor: { watch: string; view: string };
}

/** Media paths are shared across languages — only the alt text differs. */
const MEDIA = {
  /** Card 01. The clip carries the game, so it opens the page. 54s montage shot in portrait: beach, hall, pitch, padel. */
  gameVideo: '/media/airballer.mp4',
  gameVideoWebm: '/media/airballer.webm',
  /** First frame of the clip, so the card shows the same image before playback. */
  gameVideoPoster: '/media/airballer-poster.jpg',
  /** Card 02. From behind, PLAY COMPETE CONNECT on the shirt; focal low so the lettering stays in a wide card. */
  airballerCard: '/media/airballer-card.jpg',
  airballerCardNarrow: '/media/airballer-card-narrow.jpg',
  /** Card 03. Wide screens: the crew on the grass. Phones: the founders below the Uhrturm, sky and shade extended to fit a tall card. The team page's hero swaps the two. */
  teamCard: '/media/team-card.jpg',
  teamCardNarrow: '/media/team-card-narrow.jpg',
} as const;

export const SOCIAL = {
  instagram: 'https://www.instagram.com/airball.at/',
  handle: '@airball.at',
  linkedin: 'https://www.linkedin.com/company/airballers',
  email: 'sales@airball.at',
} as const;

const en: SiteContent = {
  nav: { waitlist: 'Waitlist', instagram: 'Instagram', contact: 'Contact', menuLabel: 'Menu' },
  contact: {
    title: 'Don’t wait for an invite',
    eyebrow: 'Wanna connect?',
    body: 'We answer. Whether you want a court of your own, a game in your city, or you just played somewhere new and want to tell us where. Write.',
    image: {
      src: '/media/contact/connect.jpg',
      alt: 'An AIRBALLER walking off the court',
    },
    socialsLabel: 'Socials',
    contactLabel: 'Contact',
    locationLabel: 'Location',
    location: 'Graz, Austria',
  },
  loader: {
    places: ['A park', 'A rooftop', 'A beach', 'A courtyard', 'A car park', 'A gym floor'],
    resolve: 'Anywhere',
  },
  detail: { open: 'Details', close: 'Close', specsLabel: 'Specs' },
  works: [
    {
      id: 'game',
      num: '01',
      media: {
        type: 'video',
        src: MEDIA.gameVideo,
        srcWebm: MEDIA.gameVideoWebm,
        poster: MEDIA.gameVideoPoster,
        alt: 'A rally around the AIRBALLER',
      },
      tag: 'Watch',
      title: 'The Game',
      meta: ['Three Contacts', '1v1 / 2v2'],
      detail: {
        title: 'This is how we play',
        lead: 'Easy to learn. Hard to put down. Pick a mode, pick a side, and run it back.',
        link: { label: 'Read the full rules', href: '/rules' },
        sections: [
          {
            heading: 'Pick Your Side',
            body: '1v1 or 2v2. Two players or two teams face off around the Airballer. Rock-paper-scissors decides who serves first. That is tradition.',
          },
          {
            heading: 'Strike The Ball Onto The Airballer',
            body: 'Serve or attack by playing the ball onto the rebound surface. The bounce sends it flying. Where it goes next is your opponent’s problem.',
          },
          {
            heading: 'Up To Three Contacts',
            body: 'The receiving team has up to three contacts to control the ball and play it back onto the Airballer. Use all three, or smash it back first-touch.',
          },
          {
            heading: 'Ball Hits The Ground, Point Over',
            body: 'If the ball touches the ground on your side of the rally, the point goes to the other team. First to 11, win by two. Then rematch. Always rematch.',
          },
          {
            heading: 'The Game Mode',
            body: 'Choose your mode before the match. Football rules mean feet, chest and head only. Padel rules give a team three touches in 2v2 and a player two in 1v1. Or full-body mode, where every touch counts.',
          },
        ],
        hero: { src: '/media/game/beach-rally-wide.jpg', alt: 'A serve on a beach court, the ball flying towards the AIRBALLER' },
        gallery: [
          { src: '/media/game/dig.jpg', alt: 'A player diving for the ball in the sand beside the AIRBALLER' },
          { src: '/media/game/football.jpg', alt: 'Football mode: heading the ball over the AIRBALLER' },
          { src: '/media/game/padel-indoor.jpg', alt: 'Padel mode indoors, the racket low over the AIRBALLER' },
        ],
        specs: [
          { label: 'Format', value: '1v1 or 2v2' },
          { label: 'Contacts', value: 'Up to three' },
          { label: 'Modes', value: 'Football, padel, full body' },
          { label: 'Scoring', value: 'First to 11, win by two' },
        ],
      },
    },
    {
      id: 'airballer',
      num: '02',
      media: {
        type: 'image',
        src: MEDIA.airballerCard,
        srcNarrow: MEDIA.airballerCardNarrow,
        focal: 'center 80%',
        alt: 'A player from behind, PLAY COMPETE CONNECT across the back of the shirt',
      },
      tag: 'The product',
      title: 'The Airballer',
      meta: ['Product', '2026'],
      detail: {
        title: 'One court, one backpack',
        lead: 'The portable rebound sport. Real sport that still fits in a backpack. Born in Graz, for the world.',
        hero: { src: '/media/airballer/field-rally-wide.jpg', alt: 'A player stretching for the ball over the AIRBALLER on a sports field' },
        sections: [
          {
            heading: 'The Court',
            body: 'An inflatable rebound court, Ø 100 cm. Drop it on the ground and the arena is set. No lines to paint, no net to hang, no goal to carry.',
          },
          {
            heading: 'Built To Take Hits',
            body: 'Made to be smashed, dived over and played on all day, then packed away in minutes.',
          },
          {
            heading: 'Setup In Minutes',
            body: 'Unroll, inflate, play. Minutes, not hours. The pump is part of the kit. No power outlet, no tools, no assembly manual.',
          },
          {
            heading: 'Any Surface',
            body: "Grass, sand, indoor floors, rooftops. If you can stand on it, you can play on it. The Airballer doesn't care where, as long as it's flat. That's the point.",
          },
        ],
        gallery: [
          { src: '/media/airballer/sand-top.jpg', alt: 'The AIRBALLER in the sand, the A mark on its top' },
          { src: '/media/airballer/uhrturm-court.jpg', alt: 'The AIRBALLER on the grass below the Uhrturm in Graz' },
          { src: '/media/airballer/grass-court.jpg', alt: 'The AIRBALLER set up on a football pitch' },
        ],
        specs: [
          { label: 'Court', value: 'Ø 100 cm, inflatable' },
          { label: 'Carry', value: 'Fits in a backpack' },
          { label: 'Setup', value: 'Minutes, not hours' },
        ],
      },
    },
    {
      id: 'movement',
      num: '03',
      media: {
        type: 'image',
        src: MEDIA.teamCard,
        srcNarrow: MEDIA.teamCardNarrow,
        alt: 'Three of the AIRBALL crew resting on the grass in PLAY COMPETE CONNECT shirts, one sitting on a ball',
      },
      tag: 'Join us',
      title: 'From Ballers For Ballers',
      meta: ['The Team', 'Graz, AT'],
      detail: {
        title: 'From Ballers. For Ballers.',
        lead: 'Airball is a sport. A very portable sport. One that turns any patch of ground into a court and any stranger into an opponent.',
        hero: { src: '/media/team/uhrturm.jpg', alt: 'The three founders with the AIRBALLER below the Uhrturm, the clock tower of Graz', aspect: '1 / 1', srcNarrow: MEDIA.teamCard },
        body: [
          'Our roots are on the pitches of Graz, Austria. The three of us grew up playing football everywhere we were allowed to, and a few places we weren’t. Then we got older, the stadiums got further away and the excuses got easier. So we built the Airballer: real competition that fits in a backpack.',
          'We are the first Airballers. You’re next.',
        ],
        values: [
          'Anywhere is an arena',
          'Real sport, not a gadget',
          'Three contacts, no excuses',
          'Play. Compete. Connect.',
        ],
        peopleTitle: 'We are what we play',
        people: [
          {
            name: 'Alexander',
            role: 'Founder',
            bio: 'Airball is Alexander’s brainchild. He saw an arena in every park, beach and rooftop, and built the plan to prove it. Runs the vision, the product and the big picture, and still takes the first rally at every event.',
            photo: { src: '/media/team/alexander.jpg', alt: 'Alexander' },
          },
          {
            name: 'Claudio',
            role: 'Co-founder',
            bio: 'First to believe in the idea and first on the court when it counts. Runs the community, the marketing and the rematches. Everything that turns a product into a crew.',
            photo: { src: '/media/team/claudio.jpg', alt: 'Claudio' },
          },
          {
            name: 'Luca',
            role: 'Co-founder',
            bio: 'The one who gets the Airballer from our backpacks into yours. Runs sales and partnerships, from the first pitch to the last handshake, and makes sure every ball actually drops.',
            photo: { src: '/media/team/luca.jpg', alt: 'Luca' },
          },
        ],
        specs: [
          { label: 'Home', value: 'Graz, Austria' },
          { label: 'Founders', value: 'Three' },
          { label: 'Next', value: 'You' },
        ],
      },
    },
  ],
  ticker: ['Play. Compete. Connect.', 'Anywhere Is An Arena'],
  shopCta: {
    eyebrow: 'Basic in stock · Pro and Premium ship from January 2027',
    title: 'Get your court',
    body: 'Three setups, one court. Basic is in stock and ships straight away; Pro and Premium are on pre-order and ship from January 2027. First production run, limited numbers.',
    cta: 'Open the shop',
    waitlistLabel: 'Not ordering yet?',
    waitlistBody: 'Leave your address and we write when there is news worth an email.',
  },
  waitlist: {
    eyebrow: 'Limited first run · Summer 2026',
    title: 'Join the waitlist',
    body: 'The first AIRBALLERS ship this summer. Get on the list and be first on the court.',
    firstName: 'First name',
    lastName: 'Last name',
    placeholder: 'your@email.com',
    cta: 'Join',
    errorName: 'Enter your first and last name',
    note: 'No spam. Only when there is something to say.',
    successTitle: "You're on the list",
    successBody: "Welcome, Airballer. We'll be in touch before the first units drop.",
    errorInvalid: 'Enter a valid email address',
    errorGeneric: 'Something went wrong. Try again.',
  },
  footer: {
    location: 'Graz, Austria',
    rights: '© 2026 AIRBALL GmbH',
    imprint: 'Imprint',
    privacy: 'Privacy',
    guide: 'Manual & safety',
    rules: 'Rules',
  },
  cursor: { watch: 'Watch', view: 'View' },
};

const de: SiteContent = {
  nav: { waitlist: 'Warteliste', instagram: 'Instagram', contact: 'Kontakt', menuLabel: 'Menü' },
  contact: {
    title: 'Warte nicht auf eine Einladung',
    eyebrow: 'Wanna connect?',
    body: 'Wir antworten. Ob du einen eigenen Court willst, ein Spiel in deiner Stadt, oder gerade irgendwo Neues gespielt hast und uns erzählen willst wo. Schreib uns.',
    image: {
      src: '/media/contact/connect.jpg',
      alt: 'Ein AIRBALLER verlässt den Court',
    },
    socialsLabel: 'Socials',
    contactLabel: 'Kontakt',
    locationLabel: 'Ort',
    location: 'Graz, Österreich',
  },
  loader: {
    places: ['Ein Park', 'Ein Dach', 'Ein Strand', 'Ein Hof', 'Ein Parkdeck', 'Eine Halle'],
    resolve: 'Überall',
  },
  detail: { open: 'Details', close: 'Schließen', specsLabel: 'Daten' },
  works: [
    {
      id: 'game',
      num: '01',
      media: {
        type: 'video',
        src: MEDIA.gameVideo,
        srcWebm: MEDIA.gameVideoWebm,
        poster: MEDIA.gameVideoPoster,
        alt: 'Ein Ballwechsel am AIRBALLER',
      },
      tag: 'Ansehen',
      title: 'Das Spiel',
      meta: ['Drei Kontakte', '1v1 / 2v2'],
      detail: {
        title: 'So spielen wir',
        lead: 'Schnell gelernt. Schwer wieder wegzulegen. Modus wählen, Seite wählen, und noch eine Runde.',
        link: { label: 'Das ganze Regelwerk', href: '/regeln' },
        sections: [
          {
            heading: 'Wähl Deine Seite',
            body: '1v1 oder 2v2. Zwei Spieler oder zwei Teams stehen sich rund um den Airballer gegenüber. Schere, Stein, Papier entscheidet, wer aufschlägt. Das ist Tradition.',
          },
          {
            heading: 'Spiel Den Ball Auf Den Airballer',
            body: 'Aufschlag oder Angriff: den Ball auf die Rebound-Fläche spielen. Der Absprung schickt ihn los. Wo er landet, ist das Problem des Gegners.',
          },
          {
            heading: 'Bis Zu Drei Kontakte',
            body: 'Das annehmende Team hat bis zu drei Kontakte, um den Ball zu kontrollieren und zurück auf den Airballer zu spielen. Alle drei nutzen, oder direkt aus der Annahme zurückhämmern.',
          },
          {
            heading: 'Ball Am Boden, Punkt Vorbei',
            body: 'Berührt der Ball auf deiner Seite den Boden, geht der Punkt ans andere Team. Bis 11, mit zwei Punkten Vorsprung. Dann Revanche. Immer Revanche.',
          },
          {
            heading: 'Der Spielmodus',
            body: 'Modus vor dem Match festlegen. Bei Fußball-Regeln zählen nur Fuß, Brust und Kopf. Bei Padel-Regeln hat ein Team im 2v2 drei Kontakte, im 1v1 hast du zwei. Oder Ganzkörper, da zählt jede Berührung.',
          },
        ],
        hero: { src: '/media/game/beach-rally-wide.jpg', alt: 'Aufschlag auf dem Beachplatz, der Ball fliegt auf den AIRBALLER zu' },
        gallery: [
          { src: '/media/game/dig.jpg', alt: 'Eine Spielerin hechtet im Sand neben dem AIRBALLER nach dem Ball' },
          { src: '/media/game/football.jpg', alt: 'Fußball-Modus: Kopfball über den AIRBALLER' },
          { src: '/media/game/padel-indoor.jpg', alt: 'Padel-Modus in der Halle, der Schläger knapp über dem AIRBALLER' },
        ],
        specs: [
          { label: 'Format', value: '1v1 oder 2v2' },
          { label: 'Kontakte', value: 'Bis zu drei' },
          { label: 'Modi', value: 'Fußball, Padel, Ganzkörper' },
          { label: 'Zählweise', value: 'Bis 11, zwei Punkte Vorsprung' },
        ],
      },
    },
    {
      id: 'airballer',
      num: '02',
      media: {
        type: 'image',
        src: MEDIA.airballerCard,
        srcNarrow: MEDIA.airballerCardNarrow,
        focal: 'center 80%',
        alt: 'Ein Spieler von hinten, PLAY COMPETE CONNECT auf dem Rücken des Shirts',
      },
      tag: 'Das Produkt',
      title: 'Der Airballer',
      meta: ['Produkt', '2026'],
      detail: {
        title: 'Ein Court, ein Rucksack',
        lead: 'Der tragbare Rebound-Sport. Echter Sport, der in einen Rucksack passt. Entstanden in Graz, gebaut für überall.',
        hero: { src: '/media/airballer/field-rally-wide.jpg', alt: 'Eine Spielerin streckt sich auf dem Sportplatz über dem AIRBALLER nach dem Ball' },
        sections: [
          {
            heading: 'Der Court',
            body: 'Ein aufblasbarer Rebound-Court, Ø 100 cm. Hinlegen und die Arena steht. Keine Linien ziehen, kein Netz spannen, kein Tor schleppen.',
          },
          {
            heading: 'Hält Was Aus',
            body: 'Gebaut zum Draufhauen, Drüberhechten und Durchspielen, und in Minuten wieder verpackt.',
          },
          {
            heading: 'Aufbau In Minuten',
            body: 'Ausrollen, aufpumpen, spielen. Minuten, keine Stunden. Die Pumpe gehört dazu. Keine Steckdose, kein Werkzeug, keine Aufbauanleitung.',
          },
          {
            heading: 'Jeder Untergrund',
            body: 'Wiese, Sand, Hallenboden, Dachterrasse. Worauf du stehen kannst, darauf kannst du spielen. Dem Airballer ist egal wo, solange es eben ist. Genau das ist der Punkt.',
          },
        ],
        gallery: [
          { src: '/media/airballer/sand-top.jpg', alt: 'Der AIRBALLER im Sand, oben das A-Logo' },
          { src: '/media/airballer/uhrturm-court.jpg', alt: 'Der AIRBALLER auf der Wiese unter dem Grazer Uhrturm' },
          { src: '/media/airballer/grass-court.jpg', alt: 'Der AIRBALLER aufgebaut auf einem Fußballplatz' },
        ],
        specs: [
          { label: 'Court', value: 'Ø 100 cm, aufblasbar' },
          { label: 'Transport', value: 'Passt in den Rucksack' },
          { label: 'Aufbau', value: 'Minuten, keine Stunden' },
        ],
      },
    },
    {
      id: 'movement',
      num: '03',
      media: {
        type: 'image',
        src: MEDIA.teamCard,
        srcNarrow: MEDIA.teamCardNarrow,
        alt: 'Drei aus der AIRBALL-Crew in PLAY-COMPETE-CONNECT-Shirts auf der Wiese, einer sitzt auf einem Ball',
      },
      tag: 'Mach mit',
      title: 'From Ballers For Ballers',
      meta: ['Das Team', 'Graz, AT'],
      detail: {
        title: 'From Ballers. For Ballers.',
        lead: 'Airball ist ein Sport. Ein sehr tragbarer Sport. Einer, der jedes Stück Boden zum Court macht und jeden Fremden zum Gegner.',
        hero: { src: '/media/team/uhrturm.jpg', alt: 'Die drei Gründer mit dem AIRBALLER unter dem Grazer Uhrturm', aspect: '1 / 1', srcNarrow: MEDIA.teamCard },
        body: [
          'Unsere Wurzeln liegen auf den Plätzen von Graz. Wir drei sind mit Fußball aufgewachsen und haben überall gespielt, wo man uns ließ, und an ein paar Orten, wo man es nicht tat. Dann wurden wir älter, die Stadien weiter weg und die Ausreden leichter. Also haben wir den Airballer gebaut: echter Wettkampf, der in einen Rucksack passt.',
          'Wir sind die ersten Airballers. Du bist der Nächste.',
        ],
        values: [
          'Anywhere is an arena',
          'Echter Sport, kein Gadget',
          'Drei Kontakte, keine Ausreden',
          'Play. Compete. Connect.',
        ],
        peopleTitle: 'Wir sind, was wir spielen',
        people: [
          {
            name: 'Alexander',
            role: 'Gründer',
            bio: 'Airball ist Alexanders Idee. Er hat in jedem Park, an jedem Strand und auf jedem Dach eine Arena gesehen, und den Plan gebaut, um es zu beweisen. Verantwortet Vision, Produkt und das große Ganze, und spielt bei jedem Event den ersten Ballwechsel.',
            photo: { src: '/media/team/alexander.jpg', alt: 'Alexander' },
          },
          {
            name: 'Claudio',
            role: 'Co-Gründer',
            bio: 'Der Erste, der an die Idee geglaubt hat, und der Erste am Court, wenn es zählt. Verantwortet Community, Marketing und die Revanchen. Alles, was aus einem Produkt eine Crew macht.',
            photo: { src: '/media/team/claudio.jpg', alt: 'Claudio' },
          },
          {
            name: 'Luca',
            role: 'Co-Gründer',
            bio: 'Der, der den Airballer aus unseren Rucksäcken in eure bringt. Verantwortet Vertrieb und Partnerschaften, vom ersten Pitch bis zum letzten Handschlag, und sorgt dafür, dass jeder Ball auch wirklich fällt.',
            photo: { src: '/media/team/luca.jpg', alt: 'Luca' },
          },
        ],
        specs: [
          { label: 'Zuhause', value: 'Graz, Österreich' },
          { label: 'Gründer', value: 'Drei' },
          { label: 'Als Nächstes', value: 'Du' },
        ],
      },
    },
  ],
  ticker: ['Play. Compete. Connect.', 'Anywhere Is An Arena'],
  shopCta: {
    eyebrow: 'Basic sofort lieferbar · Pro und Premium ab Jänner 2027',
    title: 'Hol dir deinen Court',
    body: 'Drei Setups, ein Court. Basic ist ab sofort lieferbar und geht direkt raus. Pro und Premium sind vorbestellbar, Versand ab Jänner 2027. Erste Produktion, begrenzte Stückzahl.',
    cta: 'Zum Shop',
    waitlistLabel: 'Noch nicht so weit?',
    waitlistBody: 'Trag deine Adresse ein, wir schreiben, wenn es etwas gibt, das eine Mail wert ist.',
  },
  waitlist: {
    eyebrow: 'Limitierte erste Auflage · Sommer 2026',
    title: 'Auf die Warteliste',
    body: 'Die ersten AIRBALLERS kommen diesen Sommer. Trag dich ein und steh als Erster am Court.',
    firstName: 'Vorname',
    lastName: 'Nachname',
    placeholder: 'deine@email.com',
    cta: 'Eintragen',
    errorName: 'Bitte Vor- und Nachname eingeben',
    note: 'Kein Spam. Nur, wenn es etwas zu sagen gibt.',
    successTitle: 'Du bist auf der Liste',
    successBody: 'Willkommen, Airballer. Wir melden uns, bevor die ersten Einheiten rausgehen.',
    errorInvalid: 'Bitte gültige E-Mail-Adresse eingeben',
    errorGeneric: 'Da ist etwas schiefgelaufen. Bitte nochmal.',
  },
  footer: {
    location: 'Graz, Österreich',
    rights: '© 2026 AIRBALL GmbH',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    guide: 'Anleitung & Sicherheit',
    rules: 'Regelwerk',
  },
  cursor: { watch: 'Ansehen', view: 'Ansehen' },
};

export const CONTENT: Record<Lang, SiteContent> = { en, de };
