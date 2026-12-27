/**
 * IMPRINT AND PRIVACY COPY.
 *
 * The imprint follows the shop's legal notice in Shopify, which is the master
 * for the company's details. The privacy notice does not: it describes this
 * site, which does different things from the shop, and it is written against
 * what the site actually does today:
 *
 *  - the sign-up form posts an email address and language (first and last
 *    name too, from the older long form) to a Google Apps Script that appends
 *    a row to a Google Sheet, together with the campaign tags and referrer
 *    captured in attribution.ts,
 *  - those addresses are added to the shop's customer list in Shopify, which
 *    sends the emails,
 *  - Cloudflare serves the site and keeps request logs,
 *  - Cloudflare Web Analytics counts visits without a cookie or a fingerprint,
 *  - `airball.lang` in localStorage remembers the language choice,
 *  - `airball.cart` in localStorage holds the basket, but only once the shop is
 *    live, which is why that paragraph is conditional,
 *  - fonts and videos are bundled, so no request leaves for a third party,
 *  - links to the Shopify shop and to Instagram and LinkedIn load nothing
 *    until clicked,
 *  - there is no advertising and no cookie of any kind.
 *
 * If any of that changes, this file has to change with it. The line that
 * decides whether a consent banner is needed is whether something is written to
 * or read from the visitor's device. Everything here stays on the right side of
 * it; a pixel, an embedded map or a video from a third party would not.
 *
 * Anything still missing is marked TODO below and shown on the page as a
 * visible gap rather than quietly omitted.
 */

import type { Lang } from '@/content/site';
import { SHOP_LIVE } from '@/content/shop';

/*
 * The cart paragraph, which only tells the truth once the shop exists.
 *
 * With the shop off, nothing writes airball.cart and describing it would be a
 * privacy notice for something that never happens: wrong in the direction that
 * matters, because it invites a reader to look for storage they will not find
 * and makes the rest of the page less believable. Tied to SHOP_LIVE so the two
 * cannot drift.
 */
const storage: Record<Lang, string[]> = {
  en: SHOP_LIVE
    ? [
        'The only things stored on your device are two entries in your browser’s local storage. airball.lang remembers whether you chose German or English. airball.cart holds what you put in the shopping cart, as product names and quantities, so it is still there if you close the tab and come back. Neither contains anything about who you are, neither leaves your browser until you choose to go to the checkout, and clearing your browser data removes both.',
        'Storing the cart needs no consent because it is strictly necessary to provide something you explicitly asked for, namely a shop that remembers what you selected. That is the same exemption a login session falls under.',
      ]
    : [
        'The only thing stored on your device is an entry called airball.lang in your browser’s local storage, which remembers whether you chose German or English. It contains nothing else and never leaves your browser. Clearing your browser data removes it.',
      ],
  de: SHOP_LIVE
    ? [
        'Das Einzige, was auf deinem Gerät gespeichert wird, sind zwei Einträge im lokalen Speicher deines Browsers. airball.lang merkt sich, ob du Deutsch oder Englisch gewählt hast. airball.cart enthält, was du in den Warenkorb gelegt hast, als Produktnamen und Mengen, damit es noch da ist, wenn du den Tab schließt und wiederkommst. Keiner der beiden enthält etwas darüber, wer du bist, keiner verlässt deinen Browser, bis du selbst zur Kasse gehst, und wenn du deine Browserdaten löschst, sind beide weg.',
        'Für das Speichern des Warenkorbs ist keine Einwilligung nötig, weil es unbedingt erforderlich ist, um etwas bereitzustellen, das du ausdrücklich verlangt hast, nämlich einen Shop, der sich deine Auswahl merkt. Das ist dieselbe Ausnahme, unter die auch eine Login-Sitzung fällt.',
      ]
    : [
        'Das Einzige, was auf deinem Gerät gespeichert wird, ist ein Eintrag namens airball.lang im lokalen Speicher deines Browsers, der sich merkt, ob du Deutsch oder Englisch gewählt hast. Er enthält sonst nichts und verlässt deinen Browser nie. Wenn du deine Browserdaten löschst, ist er weg.',
      ],
};

export interface LegalSection {
  heading: string;
  /** Paragraphs. */
  body?: string[];
  /** Rendered as a list under the paragraphs. */
  items?: string[];
  /** Downloads or other links, rendered as buttons under everything else. */
  links?: { label: string; href: string }[];
}

export interface LegalDocument {
  title: string;
  /**
   * Shown in a marked band at the top, for anything still missing. Left out
   * once a document is complete: a standing "provisional" band on a finished
   * page teaches readers to ignore the band.
   */
  notice?: string;
  updated: string;
  sections: LegalSection[];
}

export interface LegalContent {
  back: string;
  imprint: LegalDocument;
  privacy: LegalDocument;
  guide: LegalDocument;
}

/*
 * The company, as registered. Copied from the shop's legal notice in Shopify,
 * which is the master, with two corrections made there by hand: the street is
 * Lange Gasse, as on the shop's own address, and the address to write to is
 * sales@, the one the shop, its footer and every order mail use.
 */
const COMPANY = 'AIRBALL GmbH';
const ADDRESS_DE = 'Lange Gasse 47/2, 8010 Graz, Österreich';
const ADDRESS_EN = 'Lange Gasse 47/2, 8010 Graz, Austria';
const CONTACT_EMAIL = 'sales@airball.at';
const PHONE = '+43 664 9555 190';
const REGISTER_NUMBER = 'FN 688642i';
const SHOP_PRIVACY = 'shop.airball.at/policies/privacy-policy';

const en: LegalContent = {
  back: 'Back to airball.at',
  imprint: {
    title: 'Imprint',
    notice:
      'The VAT identification number and the trade licence details are still to be added and will appear here as soon as they are issued.',
    updated: 'Last updated: 7 November 2026',
    sections: [
      {
        heading: 'Provider and contact',
        body: [COMPANY, ADDRESS_EN, `Email: ${CONTACT_EMAIL}`, `Telephone: ${PHONE}`],
      },
      {
        heading: 'Company register',
        items: [
          'Legal form: Austrian limited liability company (GmbH)',
          'Registered office: Graz, Austria',
          `Company register number: ${REGISTER_NUMBER}`,
          'Register court: Landesgericht für Zivilrechtssachen Graz (Regional Court for Civil Matters Graz)',
          // TODO(legal): fill in once issued.
          'VAT identification number: to be added',
        ],
      },
      {
        heading: 'Managing directors',
        body: ['Alexander Kager and Claudio Lipp, each authorised to represent the company individually.'],
      },
      {
        heading: 'Trade licence and chamber membership',
        items: [
          'Member of the Wirtschaftskammer Steiermark (Styrian Chamber of Commerce)',
          'Applicable professional rules: Austrian Trade Regulation Act 1994 (GewO), available at ris.bka.gv.at',
          // TODO(legal): take these three from the GISA extract.
          'Trade licence, professional association and trade authority: to be added',
        ],
      },
      {
        heading: 'Corporate purpose',
        body: [
          'Development, marketing and distribution of sports and leisure equipment, trading in goods of all kinds, organisation and implementation of sports and leisure events, and the acquisition, administration, marketing and exploitation of trademarks, licences and other intellectual property rights.',
        ],
      },
      {
        heading: 'Disclosure under § 25 Austrian Media Act',
        body: [
          `Media owner: ${COMPANY}, ${ADDRESS_EN}`,
          'Managing directors: Alexander Kager and Claudio Lipp',
          'Shareholders: Alexander Kager 55%, Claudio Lipp 35%, Luca Puster 10%',
          'Editorial policy: information about AIRBALL, the AIRBALLER, the products and services offered, sports and leisure events, the AIRBALL community and product- and sports-related news. The website also presents and promotes the products and services of AIRBALL GmbH.',
        ],
      },
      {
        heading: 'Copyright and third-party rights',
        body: [
          'Content published on this website, including trademarks, logos, texts, photographs, videos, graphics and designs, may be protected by copyright, trademark, design or other intellectual property rights. Any use beyond statutory limitations requires the consent of the relevant rights holder. Unless stated otherwise, rights in content created by AIRBALL or validly transferred to AIRBALL are held by AIRBALL GmbH. Third-party rights remain unaffected.',
        ],
      },
      {
        heading: 'Consumer dispute resolution',
        body: [
          'We are neither obliged nor willing to take part in dispute resolution proceedings before a consumer arbitration board. If something goes wrong, write to us and we will sort it out with you directly.',
        ],
      },
      {
        heading: 'Country-specific information',
        body: [
          'Where the law of a country we actively deliver to requires additional information, it is given in the online shop at shop.airball.at, in its legal notice and terms.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy',
    updated: 'Last updated: 7 November 2026',
    sections: [
      {
        heading: 'Who is responsible',
        body: [
          `${COMPANY}, ${ADDRESS_EN}, is the controller for the processing described here. For any question about your data, write to ${CONTACT_EMAIL}.`,
          'This notice covers airball.at. Our online shop at shop.airball.at has its own privacy policy, which is linked further down.',
        ],
      },
      {
        heading: 'Signing up for news',
        body: [
          'If you leave your email address on this site, we store it together with the language the site was set to and the time you signed up. If you signed up through the earlier, longer form, we also have the first and last name you entered there.',
          'We also record which link brought you here: the campaign tags in the address, if there were any, and the address of the page you followed a link from, without its query string. This tells us that a signup came from, say, Instagram. It says nothing about who you are, is read only at the moment you submit the form, and is never stored on your device.',
          'We use your address to send you news about AIRBALL by email, such as product launches, dates and offers for the community, and only when there is something worth an email. We do not pass the list to anyone for their own advertising.',
          `The legal basis is your consent under Article 6(1)(a) GDPR. You can withdraw it at any time, through the unsubscribe link in every email or by writing to ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: 'Where your signup is stored',
        body: [
          'Signups are written into a Google Sheet using a Google Apps Script, operated by Google Ireland Limited, Dublin, Ireland. Google acts as a processor for us, and data may be transferred to servers in the United States on the basis of the EU Commission adequacy decision for the EU-US Data Privacy Framework.',
          'To send our emails, we add the addresses to our customer list at Shopify International Limited, Dublin, Ireland, which is also where our shop runs. Shopify acts as a processor for us. Data may be transferred to Canada, for which an adequacy decision of the EU Commission exists, and to the United States on the basis of the EU-US Data Privacy Framework.',
          'We keep your signup until you unsubscribe or ask us to delete it.',
        ],
      },
      {
        heading: 'Hosting and server logs',
        body: [
          'The site is hosted by Cloudflare, Inc. Serving a page necessarily involves your IP address, and Cloudflare records technical request data such as the time, the page requested and the browser used, in order to deliver the site and defend it against attacks.',
          'The legal basis is our legitimate interest in operating a secure website under Article 6(1)(f) GDPR.',
        ],
      },
      {
        heading: 'Visitor statistics',
        body: [
          'We use Cloudflare Web Analytics to see how many people visit and which pages they reach. It sets no cookie, stores nothing on your device and builds no fingerprint, so it cannot recognise you again or follow you to another site. What we see are totals: visits, referring sites, countries, browsers and loading times.',
          'The legal basis is our legitimate interest in understanding whether the site works under Article 6(1)(f) GDPR. Because nothing is stored on or read from your device, this needs no consent, which is why you are not being asked to accept anything.',
        ],
      },
      {
        heading: 'Cookies and tracking',
        body: [
          'This site sets no cookies. It runs no advertising, no tracking pixels and no cross-site profiling, and it embeds nothing from a third party.',
          ...storage.en,
          'Fonts and videos are delivered from our own server, so loading the page sends no request to any external service.',
        ],
      },
      {
        heading: 'Our online shop',
        body: [
          `The links to the shop take you to shop.airball.at, which runs on Shopify. They are ordinary links: nothing is loaded from the shop until you click. Everything you do in the shop, from the basket to payment and delivery, is covered by the shop’s own privacy policy at ${SHOP_PRIVACY}.`,
        ],
      },
      {
        heading: 'Links to Instagram and LinkedIn',
        body: [
          'The footer and the contact panel link to our Instagram and LinkedIn profiles. These are ordinary links: nothing is loaded from those services until you click, and no data reaches them beforehand. Once you follow a link, the privacy policy of the respective provider applies.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          `Under the GDPR you have the right to access your data, to have it corrected or deleted, to have its processing restricted, to object to processing, and to receive it in a portable format. To exercise any of these, write to ${CONTACT_EMAIL}.`,
          'You also have the right to complain to the Austrian Data Protection Authority, Barichgasse 40-42, 1030 Vienna, dsb.gv.at.',
        ],
      },
    ],
  },
  guide: {
    title: 'Manual & safety',
    updated: 'AIRBALLER v3 · Safety & Quick Start Guide 1.3 (08/2026) · User manual 1.2 (07/2026)',
    sections: [
      {
        heading: 'Read before you first play',
        body: [
          'Here are the full user manual and the Safety & Quick Start Guide for the AIRBALLER v3. The printed guide comes with every AIRBALLER, carries the safety-critical instructions in twelve languages and stays with the product. The user manual explains everything in more detail, in German and English.',
        ],
        links: [
          { label: 'Safety & Quick Start Guide (PDF, 12 languages)', href: '/downloads/airballer-v3-safety-quick-start-guide.pdf' },
          { label: 'User manual German / English (PDF)', href: '/downloads/airballer-v3-gebrauchsanleitung-user-manual.pdf' },
        ],
      },
      {
        heading: 'Product data',
        items: [
          'Model: AIRBALLER V3 / AB-V3',
          'Nominal size: approx. Ø 100 cm × H 40 cm',
          'Maximum safe operating pressure: 15.3 kPa / 0.153 bar / 2.22 PSI',
          `Manufacturer: ${COMPANY}, ${ADDRESS_EN}`,
          `Contact: ${CONTACT_EMAIL}`,
          'Batch/lot number: see permanent marking on the product',
        ],
      },
      {
        heading: 'Safety at a glance',
        items: [
          'For ball rebound sports use only. Do not use as a trampoline, seat, climbing device, playground product or flotation device.',
          'Do not stand, sit, lie, jump or climb on the product.',
          'Never exceed the maximum safe operating pressure of 15.3 kPa / 0.153 bar / 2.22 PSI.',
          'Before every use inspect the surface, seams/bonds, valve, pressure, identification marking and setup area. Do not use if damaged, deformed or leaking.',
          'Use only on a level, stable, clean, dry and non-slip surface. Keep at least 2 m of clear safety space in all directions.',
          'Setup, inflation and deflation must be carried out by a responsible adult. Minors may use the product only under direct supervision.',
          'Do not use on or immediately near water, traffic areas, stairs, slopes or escape routes.',
          'Keep away from open flames, heat, sharp objects and chemicals.',
          'Use only a compatible pump with a reliable pressure gauge. Do not use high-pressure compressors or tyre inflators.',
          'Heat and direct sunlight can increase internal pressure. Check pressure and carefully reduce it if necessary; never exceed 15.3 kPa.',
          'Do not use in strong or gusty wind. Stop use if wind moves or lifts the product.',
          'Do not technically modify the product or use unapproved accessories.',
          'Keep plastic bags, film and small accessories away from children. Suffocation and ingestion hazard.',
        ],
      },
      {
        heading: 'Stop immediately',
        body: [
          'Stop use immediately if the AIRBALLER moves or lifts, deforms abnormally, audibly loses air, seams/bonds lift, the valve is defective or the surface becomes slippery.',
        ],
      },
      {
        heading: 'Quick start',
        items: [
          '1. Fully unfold the AIRBALLER and inspect the valve, seams/bonds and surface for damage.',
          '2. Inflate slowly while continuously monitoring pressure. Never exceed 15.3 kPa.',
          '3. Fully close the valve, allow the product to rest for at least 10 minutes, then recheck pressure, shape and airtightness.',
          '4. Before play keep a 2 m clear safety zone. Maximum four active players. Use only a suitable ball and clean sports shoes without metal studs/spikes.',
          '5. After use deflate slowly, dry completely and store clean and dry, protected from heat, frost and sharp objects.',
        ],
      },
      {
        heading: 'Damage and repair',
        body: [
          'Do not attempt improvised repairs to structural damage, seam/bond separation, local bulges, valve defects or recurring pressure loss. Take the product out of service and contact AIRBALL. Do not burn; dispose of in accordance with local rules.',
        ],
      },
      {
        heading: 'Accident, incident or product failure',
        body: [
          `Stop use immediately and secure the product against further use. Keep the product and packaging, record the model, batch/lot number, purchase date and sequence of events, and tell us at ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
};

const de: LegalContent = {
  back: 'Zurück zu airball.at',
  imprint: {
    title: 'Impressum',
    notice:
      'Die UID-Nummer und die Angaben zur Gewerbeberechtigung werden nachgetragen, sobald sie vorliegen.',
    updated: 'Stand: 7. November 2026',
    sections: [
      {
        heading: 'Anbieter und Kontakt',
        body: [COMPANY, ADDRESS_DE, `E-Mail: ${CONTACT_EMAIL}`, `Telefon: ${PHONE}`],
      },
      {
        heading: 'Firmenbuch',
        items: [
          'Rechtsform: Gesellschaft mit beschränkter Haftung',
          'Sitz: Graz, Österreich',
          `Firmenbuchnummer: ${REGISTER_NUMBER}`,
          'Firmenbuchgericht: Landesgericht für Zivilrechtssachen Graz',
          // TODO(legal): nachtragen, sobald vergeben.
          'UID-Nummer: wird nachgetragen',
        ],
      },
      {
        heading: 'Geschäftsführung',
        body: ['Alexander Kager und Claudio Lipp, jeweils einzelvertretungsbefugt.'],
      },
      {
        heading: 'Gewerbe und Kammerzugehörigkeit',
        items: [
          'Mitglied der Wirtschaftskammer Steiermark',
          'Berufsrecht: Gewerbeordnung 1994 (GewO), abrufbar unter ris.bka.gv.at',
          // TODO(legal): aus dem GISA-Auszug übernehmen.
          'Gewerbeberechtigung, Fachorganisation und Gewerbebehörde: werden nachgetragen',
        ],
      },
      {
        heading: 'Unternehmensgegenstand',
        body: [
          'Entwicklung, Vermarktung und Vertrieb von Sport- und Freizeitgeräten, Handel mit Waren aller Art, Organisation und Durchführung von Sport- und Freizeitveranstaltungen sowie Erwerb, Verwaltung, Vermarktung und Verwertung von Marken-, Lizenz- und sonstigen Immaterialgüterrechten.',
        ],
      },
      {
        heading: 'Offenlegung nach § 25 Mediengesetz',
        body: [
          `Medieninhaber: ${COMPANY}, ${ADDRESS_DE}`,
          'Geschäftsführer: Alexander Kager und Claudio Lipp',
          'Gesellschafter: Alexander Kager 55 %, Claudio Lipp 35 %, Luca Puster 10 %',
          'Grundlegende Richtung: Information über AIRBALL, den AIRBALLER, die angebotenen Produkte und Dienstleistungen, Sport- und Freizeitveranstaltungen, die AIRBALL Community sowie produkt- und sportbezogene Neuigkeiten. Die Website dient außerdem der Präsentation und Förderung der Produkte und Leistungen der AIRBALL GmbH.',
        ],
      },
      {
        heading: 'Urheberrecht und Rechte Dritter',
        body: [
          'Die auf dieser Website veröffentlichten Inhalte, insbesondere Marken, Logos, Texte, Fotografien, Videos, Grafiken und Designs, können urheberrechtlich, markenrechtlich, designrechtlich oder durch sonstige Immaterialgüterrechte geschützt sein. Eine Nutzung außerhalb der gesetzlichen Schranken bedarf der Zustimmung des jeweiligen Rechteinhabers. Soweit nicht anders angegeben, liegen die Rechte an von AIRBALL selbst erstellten oder wirksam auf AIRBALL übertragenen Inhalten bei der AIRBALL GmbH. Rechte Dritter bleiben unberührt.',
        ],
      },
      {
        heading: 'Verbraucherschlichtung',
        body: [
          'Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Wenn etwas schiefläuft, schreib uns, dann klären wir das direkt mit dir.',
        ],
      },
      {
        heading: 'Länderbezogene Pflichtinformationen',
        body: [
          'Soweit das Recht eines Landes, in das wir aktiv liefern, zusätzliche Angaben verlangt, stehen diese im Onlineshop unter shop.airball.at, im dortigen Impressum und in den AGB.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Datenschutz',
    updated: 'Stand: 7. November 2026',
    sections: [
      {
        heading: 'Verantwortlich',
        body: [
          `Verantwortlich für die hier beschriebene Verarbeitung ist die ${COMPANY}, ${ADDRESS_DE}. Bei Fragen zu deinen Daten schreib an ${CONTACT_EMAIL}.`,
          'Diese Erklärung gilt für airball.at. Für unseren Onlineshop unter shop.airball.at gilt dessen eigene Datenschutzerklärung, die weiter unten verlinkt ist.',
        ],
      },
      {
        heading: 'Die Anmeldung für Neuigkeiten',
        body: [
          'Wenn du auf dieser Seite deine E-Mail-Adresse einträgst, speichern wir sie zusammen mit der eingestellten Sprache und dem Zeitpunkt der Anmeldung. Hast du dich über das frühere, ausführlichere Formular eingetragen, haben wir außerdem den Vor- und Nachnamen, den du dort angegeben hast.',
          'Außerdem halten wir fest, über welchen Link du gekommen bist: die Kampagnen-Parameter in der Adresse, falls vorhanden, und die Adresse der Seite, von der aus du den Link angeklickt hast, ohne deren Suchparameter. Damit sehen wir, dass eine Anmeldung zum Beispiel über Instagram kam. Über deine Person sagt das nichts aus, es wird erst im Moment des Absendens ausgelesen und niemals auf deinem Gerät gespeichert.',
          'Wir verwenden deine Adresse, um dir Neuigkeiten zu AIRBALL per E-Mail zu schicken, etwa zum Verkaufsstart, zu Terminen und zu Angeboten für die Community, und nur dann, wenn es etwas gibt, das eine Mail wert ist. Wir geben die Liste nicht an andere für deren Werbung weiter.',
          `Rechtsgrundlage ist deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO. Du kannst sie jederzeit widerrufen, über den Abmeldelink in jeder Mail oder mit einer Nachricht an ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: 'Wo deine Anmeldung gespeichert wird',
        body: [
          'Die Anmeldungen werden über ein Google Apps Script in ein Google Sheet geschrieben, betrieben von Google Ireland Limited, Dublin, Irland. Google ist dabei unser Auftragsverarbeiter. Eine Übermittlung auf Server in den USA ist möglich, gestützt auf den Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework.',
          'Für den Versand unserer Mails übernehmen wir die Adressen in unsere Kundenliste bei Shopify International Limited, Dublin, Irland, wo auch unser Shop läuft. Shopify ist dabei unser Auftragsverarbeiter. Eine Übermittlung nach Kanada ist möglich, wofür ein Angemessenheitsbeschluss der EU-Kommission besteht, sowie in die USA, gestützt auf das EU-US Data Privacy Framework.',
          'Wir speichern deine Anmeldung, bis du dich abmeldest oder die Löschung verlangst.',
        ],
      },
      {
        heading: 'Hosting und Server-Logs',
        body: [
          'Die Seite wird von Cloudflare, Inc. gehostet. Beim Ausliefern einer Seite wird zwangsläufig deine IP-Adresse verarbeitet, und Cloudflare protokolliert technische Daten wie Zeitpunkt, aufgerufene Seite und verwendeten Browser, um die Seite auszuliefern und vor Angriffen zu schützen.',
          'Rechtsgrundlage ist unser berechtigtes Interesse am sicheren Betrieb der Website nach Art. 6 Abs. 1 lit. f DSGVO.',
        ],
      },
      {
        heading: 'Besucherstatistik',
        body: [
          'Wir nutzen Cloudflare Web Analytics, um zu sehen, wie viele Menschen die Seite besuchen und welche Bereiche sie erreichen. Es setzt kein Cookie, speichert nichts auf deinem Gerät und bildet keinen Fingerabdruck. Es kann dich also weder wiedererkennen noch auf andere Seiten verfolgen. Wir sehen Summen: Besuche, verweisende Seiten, Länder, Browser und Ladezeiten.',
          'Rechtsgrundlage ist unser berechtigtes Interesse daran zu verstehen, ob die Seite funktioniert, nach Art. 6 Abs. 1 lit. f DSGVO. Da nichts auf deinem Gerät gespeichert oder ausgelesen wird, ist dafür keine Einwilligung nötig. Deshalb wirst du auch nicht gefragt, irgendetwas zu akzeptieren.',
        ],
      },
      {
        heading: 'Cookies und Tracking',
        body: [
          'Diese Seite setzt keine Cookies. Es läuft keine Werbung, kein Tracking-Pixel, keine seitenübergreifende Profilbildung, und es ist nichts von Dritten eingebettet.',
          ...storage.de,
          'Schriften und Videos liegen auf unserem eigenen Server. Beim Laden der Seite geht also keine Anfrage an einen externen Dienst.',
        ],
      },
      {
        heading: 'Unser Onlineshop',
        body: [
          `Die Links zum Shop führen zu shop.airball.at, der mit Shopify betrieben wird. Das sind gewöhnliche Links: Vor dem Klick wird nichts vom Shop geladen. Für alles, was du im Shop tust, vom Warenkorb über die Zahlung bis zur Lieferung, gilt die Datenschutzerklärung des Shops unter ${SHOP_PRIVACY}.`,
        ],
      },
      {
        heading: 'Links zu Instagram und LinkedIn',
        body: [
          'Im Footer und im Kontaktbereich verlinken wir unsere Profile auf Instagram und LinkedIn. Das sind gewöhnliche Links: Vor dem Klick wird nichts von diesen Diensten geladen und es gehen keine Daten an sie. Sobald du einem Link folgst, gilt die Datenschutzerklärung des jeweiligen Anbieters.',
        ],
      },
      {
        heading: 'Deine Rechte',
        body: [
          `Nach der DSGVO hast du das Recht auf Auskunft über deine Daten, auf Berichtigung, auf Löschung, auf Einschränkung der Verarbeitung, auf Widerspruch gegen die Verarbeitung und auf Datenübertragbarkeit. Für all das genügt eine Nachricht an ${CONTACT_EMAIL}.`,
          'Außerdem hast du das Recht, dich bei der Österreichischen Datenschutzbehörde zu beschweren, Barichgasse 40-42, 1030 Wien, dsb.gv.at.',
        ],
      },
    ],
  },
  guide: {
    title: 'Anleitung & Sicherheit',
    updated: 'AIRBALLER v3 · Safety & Quick Start Guide 1.3 (08/2026) · Gebrauchsanleitung 1.2 (07/2026)',
    sections: [
      {
        heading: 'Vor dem ersten Spiel lesen',
        body: [
          'Hier findest du die vollständige Gebrauchsanleitung und den Safety & Quick Start Guide für den AIRBALLER v3. Der gedruckte Guide liegt jedem AIRBALLER bei, enthält die sicherheitsrelevanten Hinweise in zwölf Sprachen und bleibt beim Produkt. Die Gebrauchsanleitung erklärt alles ausführlicher, auf Deutsch und Englisch.',
        ],
        links: [
          { label: 'Safety & Quick Start Guide (PDF, 12 Sprachen)', href: '/downloads/airballer-v3-safety-quick-start-guide.pdf' },
          { label: 'Gebrauchsanleitung Deutsch / Englisch (PDF)', href: '/downloads/airballer-v3-gebrauchsanleitung-user-manual.pdf' },
        ],
      },
      {
        heading: 'Produktdaten',
        items: [
          'Modell: AIRBALLER V3 / AB-V3',
          'Nennmaß: ca. Ø 100 cm × H 40 cm',
          'Maximaler sicherer Betriebsdruck: 15,3 kPa / 0,153 bar / 2,22 PSI',
          `Hersteller: ${COMPANY}, ${ADDRESS_DE}`,
          `Kontakt: ${CONTACT_EMAIL}`,
          'Batch-/Chargennummer: siehe dauerhafte Kennzeichnung am Produkt',
        ],
      },
      {
        heading: 'Sicherheit auf einen Blick',
        items: [
          'Nur als Ball-Rebound-Sportgerät verwenden. Nicht als Trampolin, Sitz-, Kletter-, Spielplatz- oder Schwimmgerät verwenden.',
          'Nicht darauf stehen, sitzen, liegen, springen oder klettern.',
          'Maximal sicheren Betriebsdruck von 15,3 kPa / 0,153 bar / 2,22 PSI niemals überschreiten.',
          'Vor jeder Verwendung Oberfläche, Nähte/Verklebungen, Ventil, Druck, Kennzeichnung und Untergrund prüfen. Bei Schäden, Verformung oder Luftverlust nicht verwenden.',
          'Nur auf ebener, stabiler, sauberer, trockener und rutschfester Fläche verwenden. Mindestens 2 m freie Sicherheitszone in alle Richtungen einhalten.',
          'Aufbau, Aufpumpen und Entlüften durch eine verantwortliche erwachsene Person. Minderjährige nur unter unmittelbarer Aufsicht verwenden.',
          'Nicht auf oder unmittelbar neben Wasser, Verkehrsflächen, Treppen, Abhängen oder Fluchtwegen verwenden.',
          'Von offenem Feuer, Hitze, scharfen Gegenständen und Chemikalien fernhalten.',
          'Nur eine kompatible Pumpe mit zuverlässiger Druckanzeige verwenden. Keine Hochdruck-Kompressoren oder Reifenfüllgeräte verwenden.',
          'Wärme und direkte Sonne können den Innendruck erhöhen. Druck kontrollieren und bei Bedarf vorsichtig reduzieren; niemals über 15,3 kPa.',
          'Nicht bei starkem oder böigem Wind verwenden. Nutzung stoppen, wenn Wind das Produkt verschiebt oder anhebt.',
          'Produkt nicht technisch verändern und kein nicht freigegebenes Zubehör verwenden.',
          'Plastikbeutel, Folien und kleine Zubehörteile von Kindern fernhalten. Erstickungs- und Verschluckungsgefahr.',
        ],
      },
      {
        heading: 'Sofort stoppen',
        body: [
          'Nutzung sofort beenden, wenn sich der AIRBALLER verschiebt oder anhebt, ungewöhnlich verformt, hörbar Luft verliert, sich Nähte/Verklebungen lösen, das Ventil defekt ist oder die Oberfläche rutschig wird.',
        ],
      },
      {
        heading: 'Schnellstart',
        items: [
          '1. AIRBALLER vollständig ausbreiten und Ventil, Nähte/Verklebungen und Oberfläche auf Schäden prüfen.',
          '2. Langsam aufpumpen und Druck fortlaufend kontrollieren. 15,3 kPa niemals überschreiten.',
          '3. Ventil vollständig schließen, Produkt mindestens 10 Minuten ruhen lassen und Druck, Form und Dichtigkeit erneut prüfen.',
          '4. Vor Spielbeginn 2 m Sicherheitszone freihalten. Maximal vier aktive Spieler. Nur geeigneten Ball und saubere Sportschuhe ohne Metallstollen/Spikes verwenden.',
          '5. Nach Gebrauch langsam entlüften, vollständig trocknen und sauber, trocken sowie vor Hitze, Frost und scharfen Gegenständen geschützt lagern.',
        ],
      },
      {
        heading: 'Schäden und Reparatur',
        body: [
          'Strukturelle Schäden, Naht-/Klebeablösungen, lokale Beulen, Ventildefekte oder wiederkehrender Druckverlust dürfen nicht improvisiert repariert werden. Produkt außer Betrieb nehmen und AIRBALL kontaktieren. Nicht verbrennen; nach lokalen Vorschriften entsorgen.',
        ],
      },
      {
        heading: 'Unfall, Vorfall oder Produktversagen',
        body: [
          `Nutzung sofort beenden und das Produkt gegen weitere Nutzung sichern. Produkt und Verpackung aufbewahren, Modell, Batch-/Chargennummer, Kaufdatum und den Ablauf notieren und uns unter ${CONTACT_EMAIL} informieren.`,
        ],
      },
    ],
  },
};

export const LEGAL: Record<Lang, LegalContent> = { en, de };

/** The two paths the footer links to, and which document each one shows. */
export const LEGAL_ROUTES = {
  '/imprint': 'imprint',
  '/privacy': 'privacy',
  '/guide': 'guide',
  '/anleitung': 'guide',
  '/manual': 'guide',
} as const;

export type LegalKey = (typeof LEGAL_ROUTES)[keyof typeof LEGAL_ROUTES];

/** Returns which legal document a path asks for, if any. */
export function legalKeyForPath(pathname: string): LegalKey | null {
  // Tolerate a trailing slash, since a hand-typed URL often has one.
  const clean = pathname.replace(/\/+$/, '') || '/';
  return LEGAL_ROUTES[clean as keyof typeof LEGAL_ROUTES] ?? null;
}
