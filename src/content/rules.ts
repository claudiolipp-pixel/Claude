import type { LegalDocument } from '@/content/legal';

/*
 * The official base rules, from AIRball_Regelwerk (Version 2.0). German is
 * the source; English is a translation of it. Only typing slips were fixed
 * (spacing, one spelling of AIRBALLER). The illustrations carry their own
 * German labels, so the English page shows the same pictures.
 */

const IMG = (n: number) => `/rules/rule-${String(n).padStart(2, '0')}.webp`;

export const RULES_DE: LegalDocument = {
  title: 'Regelwerk',
  updated: 'Offizielles Basis-Regelwerk · Version 2.0 · Anywhere is an Arena · No Referee',
  sections: [
    {
      heading: 'Das Spiel',
      body: [
        'Zwei Teams spielen den Ball mit maximal drei Kontakten auf den AIRBALLER, sodass er abspringt und vom anderen Team weitergespielt werden muss. Schafft ein Team keinen gültigen Rückschlag auf den AIRBALLER oder berührt der Ball den Boden, erhält das andere Team einen Punkt.',
        'Die wichtigsten Regeln gibt es auch als Kurz-Guide auf einer Seite, zum Ausdrucken und Mitnehmen.',
      ],
      links: [{ label: 'Kurz-Guide Spielregeln (PDF, Deutsch und Englisch)', href: '/downloads/airball-spielregeln-kurzguide.pdf' }],
    },
    {
      heading: 'No-Referee-Grundsatz',
      body: [
        'AIRBALL wird ohne Schiedsrichter gespielt. Wenn eine Situation nicht sofort eindeutig ist, wird nicht diskutiert: Der Ballwechsel wird wiederholt.',
        'Kurzentscheidung auf dem Court:',
      ],
      items: [
        'Point: Fehler ist klar sichtbar. Punkt für das andere Team.',
        'Replay: Situation ist unklar oder strittig. Ballwechsel wiederholen.',
        'Play: kein klarer Fehler. Weiterspielen.',
      ],
    },
    {
      heading: '1. Equipment und Spielfeld',
      image: { src: IMG(1), alt: 'Spielfeld: AIRBALLER mit Ø 100 cm und 40 cm Höhe in der Mitte, vier Spieler:innen rundherum, mindestens 6 m freier Raum, kein Out.' },
      items: [
        '1.1 Das zentrale Spielgerät heißt AIRBALLER. Er ist aufblasbar, 40 cm hoch und 100 cm im Durchmesser.',
        '1.1 Der AIRBALLER steht zu Beginn jedes Ballwechsels stabil in der Mitte des Spielbereichs.',
        '1.1 Wird der AIRBALLER durch Wind, Untergrund oder Berührung deutlich verschoben, wird der Ballwechsel wiederholt, außer der Fehler war absichtlich.',
        '1.2 AIRBALL kann überall gespielt werden: Rasen, Sand, Halle, Park, Strand oder Eventfläche.',
        '1.2 Es gibt keine fixen Außenlinien und kein Out.',
        '1.2 Empfohlen sind mindestens 6 Meter freier Raum rund um den AIRBALLER.',
        '1.2 Der Untergrund muss frei von Steinen, Glas, Löchern und sonstigen Gefahren sein.',
        '1.3 Gespielt wird mit einem gut kontrollierbaren Ball (Volleyball, Fußball, Tennisball, …).',
        '1.3 Für Only Foot wird ein Fußball oder ein Footvolley-Ball empfohlen, für Full Body ein weicher, griffiger Ball, für Padel ein Tennisball.',
        '1.3 Vor Spielbeginn einigen sich beide Teams auf einen Ball. Danach wird der Ball nicht gewechselt, außer er ist beschädigt.',
      ],
    },
    {
      heading: '2. Spieler und Spielmodi',
      image: { src: IMG(2), alt: '2 vs. 2 als Standardmodus, 1 vs. 1 als Duellmodus, und die drei Spielmodi Only Foot, Full Body und Padel.' },
      items: [
        '2.1 2 vs. 2 ist der Standardmodus. 1 vs. 1 ist der schnelle Duellmodus. Alle Regeln gelten für beide Modi, sofern nicht ausdrücklich anders angegeben.',
        '2.2 Only Foot: erlaubt sind Fuß, Bein, Knie, Brust, Schulter und Kopf. Nicht erlaubt: Hand, Arm, Fangen, Tragen, Heben, Werfen. Aufschlag mit dem Kopf.',
        '2.2 Full Body: jedes Körperteil ist erlaubt. Nicht erlaubt: Fangen, Tragen, Heben, Werfen, Schieben mit längerem Kontakt. Aufschlag: freier, sauberer Schlag in einen vom Gegner erreichbaren Bereich (ausgestreckte Arme).',
        '2.2 Padel: gespielt wird mit dem Padelschläger, nicht mit dem Körper. Im 2 vs. 2 hat ein Team maximal drei Kontakte, im 1 vs. 1 ein Spieler maximal zwei. Aufschlag unter Schulterhöhe.',
        '2.2 Vor jedem Match wird klar festgelegt: Only Foot, Full Body oder Padel. Während eines Satzes wird der Modus nicht gewechselt.',
      ],
    },
    {
      heading: '3. Grundidee des Spiels',
      image: { src: IMG(3), alt: '360-Grad-Spiel: Aufschlag auf den AIRBALLER, das andere Team ist in Ballbesitz und hat maximal drei Kontakte für den Rückschlag.' },
      items: [
        'Jeder Ballwechsel beginnt mit einem Aufschlag auf den AIRBALLER.',
        'Nach jedem gültigen Kontakt des Balls mit dem AIRBALLER wechselt der Ballbesitz zum anderen Team.',
        'Das Team in Ballbesitz hat maximal drei Kontakte, um den Ball wieder auf den AIRBALLER zu spielen. Bei 1 vs. 1 kann auf maximal zwei Kontakte reduziert werden.',
        'Nach dem Aufschlag wird 360 Grad rund um den AIRBALLER gespielt. Es gibt keine eigene Hälfte und keine feste Spielrichtung.',
      ],
    },
    {
      heading: '4. Ballkontakte',
      image: { src: IMG(4), alt: 'Ballkontakte: maximal drei Kontakte, nach dem Aufschlag mindestens zwei. Vier Kontakte oder ein direkter Rückschlag nach dem Aufschlag sind Fehler.' },
      items: [
        '4.1 Ein Team darf den Ball maximal drei Mal berühren, bevor der Ball wieder den AIRBALLER berührt. Im Padel-Modus gilt im 1 vs. 1: maximal zwei Kontakte.',
        '4.1 Der Rückschlag auf den AIRBALLER darf grundsätzlich auch mit dem ersten oder zweiten Kontakt erfolgen. Ausnahme: Nach einem Aufschlag sind mindestens zwei Kontakte des annehmenden Teams vorgeschrieben.',
        '4.1 Jede bewusste und unbewusste Ballberührung zählt als Kontakt, außer ein Block liegt vor.',
      ],
    },
    {
      heading: '4.2 Kein Doppelkontakt · 4.3 Sauberer Schlag',
      image: { src: IMG(5), alt: 'Im 2 vs. 2 darf derselbe Spieler nicht zweimal hintereinander spielen. Fangen, Tragen, Heben und Werfen sind nicht erlaubt.' },
      items: [
        '4.2 Im 2 vs. 2 darf derselbe Spieler den Ball nicht zweimal hintereinander berühren. Sonst erhält das andere Team einen Punkt.',
        '4.2 Im 1 vs. 1 darf ein Spieler bis zu drei Kontakte nacheinander verwenden.',
        '4.3 Ein Ballkontakt ist gültig, wenn der Ball sofort sichtbar vom Körper abspringt.',
        '4.3 Der Ball darf nicht gefangen, gehalten, getragen, gehoben oder geworfen werden. Im Zweifel gilt Replay.',
      ],
    },
    {
      heading: '5. Block',
      image: { src: IMG(6), alt: 'Block: Er zählt nicht als Kontakt. Danach hat das blockende Team weiterhin drei Kontakte.' },
      items: [
        'Blocken ist erlaubt. Ein Block ist eine unmittelbare Abwehraktion direkt nach dem gegnerischen Rückschlag vom AIRBALLER.',
        'Ein Block zählt nicht zu den drei Kontakten. Nach einem Block hat das blockende Team noch drei Kontakte.',
        'Berührt der Block den Ball und der Ball fällt direkt auf den Boden, erhält das andere Team den Punkt.',
        'Berührt der Block den Ball und der Ball geht direkt auf den AIRBALLER zurück, ist der Ballwechsel gültig, sofern der AIRBALLER nur einmal berührt wird.',
      ],
    },
    {
      heading: '6. Gültiger Rückschlag auf den AIRBALLER',
      image: { src: IMG(7), alt: 'Gültig ist genau ein Kontakt am AIRBALLER. Zwei Kontakte oder ein Ball, der liegen bleibt oder über die Oberfläche rollt, sind Fehler.' },
      items: [
        '6.1 Ein Rückschlag ist gültig, wenn der Ball den AIRBALLER genau einmal berührt und danach sichtbar abspringt.',
        '6.1 Berührt der Ball den AIRBALLER zweimal hintereinander, erhält das andere Team einen Punkt.',
        '6.1 Bleibt der Ball auf dem AIRBALLER liegen oder rollt sichtbar über die Oberfläche, erhält das andere Team einen Punkt.',
      ],
    },
    {
      heading: '6.2 Line-Rule · 6.3 Kanten- und Down-Ball · 6.4 Winkelregel',
      image: { src: IMG(8), alt: 'Line-Rule: Springt der Ball über die gedachte Mittellinie, ist er gültig. Prallt er davor nach unten oder zurück, ist es ein Fehler. Unklar heißt Replay.' },
      body: [
        'Für jeden Rückschlag gilt eine gedachte Linie. Sie verläuft durch die Mitte des AIRBALLER und steht im rechten Winkel zur Spielrichtung des angreifenden Balls. Spielrichtung ist immer die Richtung, in die die Brust des Angreifers zeigt. Der Ball muss nach dem Kontakt mit dem AIRBALLER über diese Linie hinweg auf die gegenüberliegende Hälfte abspringen.',
      ],
      items: [
        '6.2 Überspringt der Ball die gedachte Linie: gültig.',
        '6.2 Prallt der Ball vor der Linie nach unten oder zurück: Fehler.',
        '6.2 Ist nicht klar erkennbar, ob der Ball die Linie überschritten hat: Replay.',
        '6.3 Trifft der Ball die Kante und prallt nach unten weg, ist es ein Fehler des angreifenden Teams.',
        '6.3 Trifft der Ball die Kante und springt klar über die gedachte Linie weiter, bleibt der Ball im Spiel.',
        '6.3 Trifft der Ball die Kante und die Flugbahn ist nicht eindeutig, wird wiederholt.',
        '6.4 Der Einfallswinkel darf nicht geringer sein als der Austrittswinkel. Ohne Schiedsrichter wird das nicht gemessen, sondern über die Line-Rule entschieden: klar über die Linie gültig, klar nach unten oder zurück Fehler, unklar Replay.',
      ],
    },
    {
      heading: '7. Punktgewinn',
      image: { src: IMG(9), alt: 'Die acht Wege zum Punkt, rund um den AIRBALLER dargestellt.' },
      body: ['Gespielt wird mit Running Score: Jeder Ballwechsel bringt einen Punkt. Ein Team erhält einen Punkt, wenn der Gegner'],
      items: [
        'den Ball auf seiner Seite den Boden berühren lässt,',
        'den Ball nicht mit maximal drei Kontakten auf den AIRBALLER zurückspielt,',
        'den Aufschlag direkt mit dem ersten Kontakt auf den AIRBALLER zurückspielt,',
        'den Ball zweimal hintereinander durch denselben Spieler berührt (nur 2 vs. 2),',
        'den Ball zweimal auf den AIRBALLER bringt,',
        'den Ball fängt, hebt, trägt oder wirft,',
        'einen klaren Kanten- oder Down-Ball verursacht,',
        'absichtlich behindert.',
      ],
    },
    {
      heading: '8. Aufschlag',
      image: { src: IMG(10), alt: 'Aufschlag mit First und Second Serve aus mindestens 1,5 m Abstand, danach freies Bewegen rund um den AIRBALLER. Dazu die Calls Point, Play, Replay, Hinder und Fault.' },
      items: [
        '8.1 Vor dem Match wird der Spielmodus festgelegt: Only Foot oder Full Body. Der erste Aufschlag wird durch Schere-Stein-Papier entschieden. Der Gewinner entscheidet: Aufschlag oder Startposition.',
        '8.2 Jedes Team hat beim Aufschlag zwei Versuche, First Serve und Second Serve. Ist auch der zweite Aufschlag fehlerhaft, erhält das andere Team einen Punkt und den nächsten Aufschlag.',
        '8.3 Der Aufschläger steht mindestens 1,5 Meter vom AIRBALLER entfernt und sagt vor dem Aufschlag den Spielstand laut an.',
        '8.3 Der Aufschlag muss den AIRBALLER genau einmal berühren. Im Only-Foot-Modus erfolgt er mit dem Kopf, im Full-Body-Modus mit jedem Körperteil, sofern der Ball sauber und in einen vom Aufschläger erreichbaren Bereich (ausgestreckte Arme) geschlagen wird.',
        '8.3 Ein Aufschlag, der den AIRBALLER verfehlt oder nach dem Kontakt direkt nach unten oder zurück prallt, ist ein Aufschlagfehler.',
        '8.4 Der Aufschlag darf nicht direkt mit dem ersten Kontakt zurückgespielt werden. Das annehmende Team muss mindestens zwei Ballkontakte ausführen, auch im 1 vs. 1. Ein direkter Rückschlag ist ein Fehler, das aufschlagende Team erhält den Punkt.',
        '8.5 Gewinnt das aufschlagende Team den Punkt, bleibt der Aufschläger beim Aufschlag und gibt auf den anderen Gegner. Gewinnt das empfangende Team, bekommt es den Aufschlag. Im 2 vs. 2 schlagen die Spieler eines Teams bei jedem neuen Aufschlagrecht abwechselnd auf.',
      ],
    },
    {
      heading: '9. Bewegung, Raum und Behinderung',
      items: [
        'Nach dem Aufschlag dürfen sich alle Spieler frei rund um den AIRBALLER bewegen.',
        'Jeder Spieler muss dem Gegner den direkten Weg zum Ball freigeben. Körperkontakt soll vermieden werden.',
        'Berührt der Ball einen Gegenstand (Wand, Baum usw.), wird weitergespielt.',
        'Absichtliche Behinderung ist ein Fehler und bringt dem anderen Team einen Punkt. Unabsichtliche Behinderung führt zu Replay.',
        'Wer eine Behinderung reklamiert, ruft sofort „Hinder“ oder „Replay“. Spätere Reklamationen zählen nicht.',
      ],
    },
    {
      heading: '10. Zählweise und Match',
      items: [
        'Ein Satz geht bis 11 Punkte und muss mit 2 Punkten Vorsprung gewonnen werden. Bei 10:10 wird weitergespielt, bis ein Team 2 Punkte Vorsprung hat.',
        'Empfohlener Hard Cap: Bei 14:14 entscheidet der nächste Punkt.',
        'Ein Match wird „Best of 3“ gespielt. Wer zuerst 2 Sätze gewinnt, gewinnt das Match.',
        'Nach jedem Satz werden die Startpositionen gewechselt.',
      ],
    },
    {
      heading: '11. Replay-Regel',
      body: [
        'Replay ist kein Streitpunkt, sondern Teil des Spiels. Sobald eine Situation nicht eindeutig ist, wird der Ballwechsel wiederholt: bei Uneinigkeit über einen Ballkontakt, unklarer Kante, unklarer Line-Rule, unabsichtlicher Behinderung, Störung durch Personen, Tiere, Gegenstände oder fremde Bälle und bei unabsichtlichem Verrutschen des AIRBALLERS.',
        'Beim Replay bleiben Spielstand, Aufschläger und Aufschlagversuch gleich. Ausnahme: Wurde ein legaler Ballwechsel unterbrochen, beginnt der Aufschläger wieder mit First Serve.',
      ],
    },
    {
      heading: '12. Fair Play und Calls',
      items: [
        'AIRBALL wird ohne Schiedsrichter gespielt. Jeder Spieler ruft eigene Fehler selbst.',
        'Kurze Calls reichen: „Point“, „Replay“, „Play“, „Hinder“ oder „Fault“.',
        'Keine Diskussion länger als 10 Sekunden. Gibt es keine Einigung: Replay.',
        'Fair Play steht über taktischem Vorteil.',
      ],
    },
    {
      heading: '13. Ultra-Kurzregeln für neue Spieler',
      items: [
        '1. Spielt den Ball auf den AIRBALLER. Danach hat das andere Team maximal drei Kontakte; nach dem Aufschlag muss es mindestens zwei Kontakte nutzen.',
        '2. Im Team darf niemand zweimal hintereinander spielen. Block zählt nicht als Kontakt.',
        '3. Boden, Doppeltreffer am AIRBALLER oder unsauberer Schlag: Punkt für das andere Team.',
        '4. Only Foot: nur Fuß, Bein, Brust, Schulter und Kopf; Aufschlag mit Kopf. Full Body: alles erlaubt, aber nicht fangen, heben oder werfen.',
        '5. Unklar? Replay. Immer.',
      ],
    },
    {
      heading: '14. Tournament Light Rules',
      items: [
        'Matchformat: Best of 3 bis 11 Punkte. Hard Cap: 15 Punkte.',
        '2 Aufschläge pro Aufschlagrecht.',
        '1 Minute Pause zwischen den Sätzen. Ein Teamtimeout pro Match, maximal 60 Sekunden.',
        'Bei Sicherheitsrisiko wird sofort unterbrochen und wiederholt.',
      ],
    },
    {
      heading: 'Entscheidungstabelle',
      items: [
        'Aufschlag wird direkt zurückgespielt: Punkt für das aufschlagende Team',
        'Ball berührt Boden: Punkt für das andere Team',
        'Team nutzt mehr als 3 Kontakte: Punkt für das andere Team',
        'Spieler berührt im 2 vs. 2 zweimal hintereinander: Punkt für das andere Team',
        'Block berührt Ball: zählt nicht als Kontakt',
        'Ball berührt AIRBALLER zweimal: Punkt für das andere Team',
        'Ball prallt nach Kante klar nach unten oder zurück: Punkt für das andere Team',
        'Ball springt klar über gedachte Linie: Play',
        'Kante oder Linie unklar: Replay',
        'Unabsichtliche Behinderung: Replay',
        'Absichtliche Behinderung: Punkt für das andere Team',
        'Fangen, Heben, Tragen, Werfen: Punkt für das andere Team',
        'Uneinigkeit: Replay',
      ],
    },
    {
      heading: 'Designprinzip dieses Regelwerks',
      body: [
        'AIRBALL soll sofort spielbar sein: wenige Calls, klare Fehler, keine Schiedsrichterpflicht und bei jeder unklaren Situation Replay. Die Detailtiefe kann für Turniere später erweitert werden; die Einstiegsversion bleibt bewusst kurz.',
      ],
    },
  ],
};

export const RULES_EN: LegalDocument = {
  title: 'Rules',
  updated: 'Official base rules · Version 2.0 · Anywhere is an Arena · No Referee',
  sections: [
    {
      heading: 'The game',
      body: [
        'Two teams play the ball onto the AIRBALLER with no more than three touches, so that it bounces off and the other team has to keep it going. If a team fails to make a valid return onto the AIRBALLER, or the ball touches the ground, the other team scores a point.',
        'The key rules are also available as a one-page short guide, to print and take along.',
      ],
      links: [{ label: 'Short rules guide (PDF, German and English)', href: '/downloads/airball-spielregeln-kurzguide.pdf' }],
    },
    {
      heading: 'No referee',
      body: [
        'AIRBALL is played without a referee. If a situation is not immediately clear, nobody argues: the rally is replayed.',
        'Quick calls on court:',
      ],
      items: [
        'Point: the fault is clearly visible. Point to the other team.',
        'Replay: the situation is unclear or disputed. Replay the rally.',
        'Play: no clear fault. Play on.',
      ],
    },
    {
      heading: '1. Equipment and playing area',
      image: { src: IMG(1), alt: 'Playing area: the AIRBALLER, Ø 100 cm and 40 cm high, in the centre, four players around it, at least 6 m of clear space, no out.' },
      items: [
        '1.1 The central piece of equipment is the AIRBALLER. It is inflatable, 40 cm high and 100 cm in diameter.',
        '1.1 At the start of every rally the AIRBALLER stands steadily in the centre of the playing area.',
        '1.1 If wind, the ground or a touch moves the AIRBALLER noticeably, the rally is replayed, unless the fault was deliberate.',
        '1.2 AIRBALL can be played anywhere: grass, sand, indoors, park, beach or event space.',
        '1.2 There are no fixed sidelines and no out.',
        '1.2 At least 6 metres of clear space around the AIRBALLER is recommended.',
        '1.2 The ground must be free of stones, glass, holes and other hazards.',
        '1.3 Play with a ball that is easy to control (volleyball, football, tennis ball, …).',
        '1.3 For Only Foot a football or footvolley ball is recommended, for Full Body a soft ball with good grip, for Padel a tennis ball.',
        '1.3 Before the game both teams agree on one ball. It is not changed afterwards unless it is damaged.',
      ],
    },
    {
      heading: '2. Players and modes',
      image: { src: IMG(2), alt: '2 vs. 2 as the standard mode, 1 vs. 1 as the duel mode, and the three modes Only Foot, Full Body and Padel.' },
      items: [
        '2.1 2 vs. 2 is the standard mode. 1 vs. 1 is the fast duel mode. All rules apply to both unless stated otherwise.',
        '2.2 Only Foot: foot, leg, knee, chest, shoulder and head are allowed. Not allowed: hand, arm, catching, carrying, lifting, throwing. Serve with the head.',
        '2.2 Full Body: any part of the body is allowed. Not allowed: catching, carrying, lifting, throwing, pushing with prolonged contact. Serve: a free, clean hit into an area the opponent can reach (arms outstretched).',
        '2.2 Padel: played with a padel racket, not with the body. In 2 vs. 2 a team has three touches at most, in 1 vs. 1 a player has two. Serve below shoulder height.',
        '2.2 Before every match the mode is set clearly: Only Foot, Full Body or Padel. The mode is not changed during a set.',
      ],
    },
    {
      heading: '3. How the game works',
      image: { src: IMG(3), alt: '360-degree play: serve onto the AIRBALLER, the other team takes possession and has up to three touches for the return.' },
      items: [
        'Every rally starts with a serve onto the AIRBALLER.',
        'After every valid contact between ball and AIRBALLER, possession passes to the other team.',
        'The team in possession has no more than three touches to play the ball back onto the AIRBALLER. In 1 vs. 1 this can be reduced to two.',
        'After the serve, play goes 360 degrees around the AIRBALLER. There are no halves and no fixed direction of play.',
      ],
    },
    {
      heading: '4. Touches',
      image: { src: IMG(4), alt: 'Touches: three at most, at least two after the serve. Four touches, or returning the serve directly, are faults.' },
      items: [
        '4.1 A team may touch the ball no more than three times before it touches the AIRBALLER again. In Padel 1 vs. 1 it is two touches at most.',
        '4.1 The return onto the AIRBALLER may also come with the first or second touch. Exception: after a serve, the receiving team must make at least two touches.',
        '4.1 Every touch of the ball, intended or not, counts, except a block.',
      ],
    },
    {
      heading: '4.2 No double touch · 4.3 Clean hit',
      image: { src: IMG(5), alt: 'In 2 vs. 2 the same player may not play twice in a row. Catching, carrying, lifting and throwing are not allowed.' },
      items: [
        '4.2 In 2 vs. 2 the same player may not touch the ball twice in a row. Otherwise the other team scores a point.',
        '4.2 In 1 vs. 1 a player may use up to three touches in a row.',
        '4.3 A touch is valid if the ball visibly bounces off the body straight away.',
        '4.3 The ball may not be caught, held, carried, lifted or thrown. When in doubt: replay.',
      ],
    },
    {
      heading: '5. Block',
      image: { src: IMG(6), alt: 'Block: it does not count as a touch. The blocking team still has three touches afterwards.' },
      items: [
        'Blocking is allowed. A block is an immediate defensive action directly after the opponent’s return off the AIRBALLER.',
        'A block does not count towards the three touches. After a block, the blocking team still has three touches.',
        'If the block touches the ball and it drops straight to the ground, the other team scores the point.',
        'If the block touches the ball and it goes straight back onto the AIRBALLER, the rally is valid as long as the AIRBALLER is touched only once.',
      ],
    },
    {
      heading: '6. Valid return onto the AIRBALLER',
      image: { src: IMG(7), alt: 'Exactly one contact with the AIRBALLER is valid. Two contacts, or a ball that stays on or rolls across the surface, are faults.' },
      items: [
        '6.1 A return is valid if the ball touches the AIRBALLER exactly once and then visibly bounces off.',
        '6.1 If the ball touches the AIRBALLER twice in a row, the other team scores a point.',
        '6.1 If the ball stays on the AIRBALLER or visibly rolls across its surface, the other team scores a point.',
      ],
    },
    {
      heading: '6.2 Line rule · 6.3 Edge and down ball · 6.4 Angle rule',
      image: { src: IMG(8), alt: 'Line rule: a ball that bounces over the imaginary centre line is valid. One that drops down or back before it is a fault. Unclear means replay.' },
      body: [
        'Every return has an imaginary line. It runs through the centre of the AIRBALLER at right angles to the direction of the attacking ball. The direction of play is always where the attacker’s chest is facing. After touching the AIRBALLER, the ball must bounce across this line into the opposite half.',
      ],
      items: [
        '6.2 The ball clears the imaginary line: valid.',
        '6.2 The ball drops down or back before the line: fault.',
        '6.2 It is not clear whether the ball crossed the line: replay.',
        '6.3 If the ball hits the edge and drops away downwards, it is a fault by the attacking team.',
        '6.3 If the ball hits the edge and clearly bounces on across the imaginary line, it stays in play.',
        '6.3 If the ball hits the edge and its path is unclear, the rally is replayed.',
        '6.4 The angle of incidence may not be smaller than the angle of exit. Without a referee this is not measured but decided by the line rule: clearly over the line valid, clearly down or back fault, unclear replay.',
      ],
    },
    {
      heading: '7. Scoring',
      image: { src: IMG(9), alt: 'The eight ways to win a point, shown around the AIRBALLER.' },
      body: ['Play uses running score: every rally wins a point. A team scores a point when the opponent'],
      items: [
        'lets the ball touch the ground,',
        'fails to play the ball back onto the AIRBALLER within three touches,',
        'returns the serve onto the AIRBALLER with the first touch,',
        'has the same player touch the ball twice in a row (2 vs. 2 only),',
        'puts the ball onto the AIRBALLER twice,',
        'catches, lifts, carries or throws the ball,',
        'causes a clear edge or down ball,',
        'deliberately obstructs.',
      ],
    },
    {
      heading: '8. Serve',
      image: { src: IMG(10), alt: 'Serve with first and second serve from at least 1.5 m away, then free movement around the AIRBALLER, with the calls Point, Play, Replay, Hinder and Fault.' },
      items: [
        '8.1 The mode is set before the match: Only Foot or Full Body. The first serve is decided by rock, paper, scissors. The winner chooses: serve or starting position.',
        '8.2 Each team has two attempts per serve, first serve and second serve. If the second serve is also a fault, the other team scores a point and serves next.',
        '8.3 The server stands at least 1.5 metres from the AIRBALLER and calls out the score before serving.',
        '8.3 The serve must touch the AIRBALLER exactly once. In Only Foot it is played with the head; in Full Body with any part of the body, as long as the ball is hit cleanly into an area the server can reach (arms outstretched).',
        '8.3 A serve that misses the AIRBALLER, or drops straight down or back after the contact, is a service fault.',
        '8.4 The serve may not be returned with the first touch. The receiving team must make at least two touches, in 1 vs. 1 too. A direct return is a fault and the serving team scores the point.',
        '8.5 If the serving team wins the point, the same player serves again, to the other opponent. If the receiving team wins, it takes the serve. In 2 vs. 2 the players of a team take turns each time their team wins the serve.',
      ],
    },
    {
      heading: '9. Movement, space and obstruction',
      items: [
        'After the serve all players may move freely around the AIRBALLER.',
        'Every player must leave the opponent a direct path to the ball. Body contact should be avoided.',
        'If the ball touches an object (wall, tree and so on), play continues.',
        'Deliberate obstruction is a fault and gives the other team a point. Unintentional obstruction leads to a replay.',
        'Anyone claiming obstruction calls “Hinder” or “Replay” at once. Later claims do not count.',
      ],
    },
    {
      heading: '10. Scoring and match format',
      items: [
        'A set goes to 11 points and must be won by 2. At 10:10 play continues until a team leads by 2.',
        'Recommended hard cap: at 14:14 the next point decides.',
        'A match is best of 3. The first team to win 2 sets wins the match.',
        'Teams switch starting positions after every set.',
      ],
    },
    {
      heading: '11. Replay',
      body: [
        'Replay is not a dispute, it is part of the game. As soon as a situation is not clear, the rally is replayed: when players disagree about a touch, on an unclear edge, an unclear line call, unintentional obstruction, interference by people, animals, objects or other balls, and when the AIRBALLER slips unintentionally.',
        'On a replay the score, the server and the serve attempt stay the same. Exception: if a legal rally was interrupted, the server starts again with a first serve.',
      ],
    },
    {
      heading: '12. Fair play and calls',
      items: [
        'AIRBALL is played without a referee. Every player calls their own faults.',
        'Short calls are enough: “Point”, “Replay”, “Play”, “Hinder” or “Fault”.',
        'No discussion longer than 10 seconds. No agreement: replay.',
        'Fair play comes before tactical advantage.',
      ],
    },
    {
      heading: '13. Ultra-short rules for new players',
      items: [
        '1. Play the ball onto the AIRBALLER. The other team then has three touches at most; after the serve it must use at least two.',
        '2. Nobody on a team may play twice in a row. A block does not count as a touch.',
        '3. Ground, double hit on the AIRBALLER or an unclean hit: point to the other team.',
        '4. Only Foot: foot, leg, chest, shoulder and head only; serve with the head. Full Body: everything goes, but no catching, lifting or throwing.',
        '5. Unclear? Replay. Always.',
      ],
    },
    {
      heading: '14. Tournament light rules',
      items: [
        'Match format: best of 3 to 11 points. Hard cap: 15 points.',
        '2 serves per service turn.',
        '1 minute break between sets. One team timeout per match, 60 seconds at most.',
        'Any safety risk stops play at once, and the rally is replayed.',
      ],
    },
    {
      heading: 'Decision table',
      items: [
        'Serve returned directly: point to the serving team',
        'Ball touches the ground: point to the other team',
        'Team uses more than 3 touches: point to the other team',
        'Same player touches twice in a row in 2 vs. 2: point to the other team',
        'Block touches the ball: does not count as a touch',
        'Ball touches the AIRBALLER twice: point to the other team',
        'Ball clearly drops down or back off the edge: point to the other team',
        'Ball clearly bounces over the imaginary line: play',
        'Edge or line unclear: replay',
        'Unintentional obstruction: replay',
        'Deliberate obstruction: point to the other team',
        'Catching, lifting, carrying, throwing: point to the other team',
        'Disagreement: replay',
      ],
    },
    {
      heading: 'Why the rules look like this',
      body: [
        'AIRBALL should be playable straight away: few calls, clear faults, no referee needed and a replay whenever something is unclear. The detail can be extended for tournaments later; the starter version stays short on purpose.',
      ],
    },
  ],
};
