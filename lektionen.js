// Lerninhalte nach den vier Themen der Übersicht. Jede Lektion: titel, kap (Kapitel im Buch), min, kurz, inhalt (HTML), merke, probier
const LEKTIONEN = {
grund: [
{
titel: "Worum geht es im Buch?", kap: "Einleitung", min: 4,
kurz: "Warum fast alle Kundengespräche schiefgehen und warum das nicht die Schuld der Kunden ist.",
inhalt: `
<p><b>The Mom Test</b> von Rob Fitzpatrick (2013) ist ein kurzes, sehr praktisches Buch. Es beantwortet eine Frage: <b>Wie spreche ich mit Kunden, damit ich die Wahrheit erfahre, obwohl alle nett zu mir sein wollen?</b></p>
<p>Fitzpatrick vergleicht Kundengespräche mit einer Ausgrabung. Die Wahrheit liegt irgendwo im Boden, aber sie ist zerbrechlich. Mit jedem groben Werkzeug, also mit jeder schlechten Frage, machst du ein Stück davon kaputt.</p>
<h4>Das eigentliche Problem: falsche Bestätigung</h4>
<p>Schlechte Gespräche sind nicht einfach nutzlos, sie sind <b>gefährlich</b>. Du hörst „Klingt toll!“ und „Das würde ich sofort nutzen!“, fühlst dich bestätigt und steckst Monate in ein Produkt, das am Ende niemand kauft. Das Buch nennt das <b>falsche Positive</b>.</p>
<div class="tipp"><b>Der Kerngedanke:</b> Es ist nicht die Aufgabe der Kunden, dir die Wahrheit zu sagen. Es ist deine Aufgabe, sie herauszufinden, und zwar mit Fragen, bei denen Lügen gar nicht erst möglich sind.</div>
<h4>Für wen das Buch ist</h4>
<ul>
<li>Gründer und Gründerinnen, die eine Idee prüfen wollen</li>
<li>Produktmanager, Designer und Entwickler, die etwas Neues bauen</li>
<li>Alle, die verkaufen oder herausfinden müssen, was Kunden wirklich brauchen</li>
</ul>
<p>Die Methode funktioniert für B2B und B2C, für Software, Dienstleistungen und physische Produkte gleichermaßen.</p>
<h4>Aufbau des Buchs</h4>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Kapitel</th><th>Inhalt</th><th>Thema im Lernhub</th></tr>
<tr><td>1–4</td><td>Gute Fragen stellen, schlechte Daten erkennen, wichtige Fragen finden, locker bleiben</td><td>Gute Fragen stellen · An Kunden herankommen</td></tr>
<tr><td>5–6</td><td>Commitment einfordern, Gesprächspartner finden</td><td>Der Prozess · An Kunden herankommen</td></tr>
<tr><td>7–8</td><td>Zielgruppe wählen, den Prozess im Team organisieren</td><td>An Kunden herankommen · Der Prozess</td></tr>
</table></div>`,
merke: ["Schlechte Kundengespräche liefern falsche Bestätigung. Das ist schlimmer als gar keine Daten.", "Niemand ist verpflichtet, dir die Wahrheit zu sagen. Du musst sie mit den richtigen Fragen herausholen.", "Die Methode gilt für jede Art von Produkt und Kundschaft."],
probier: "Erinnere dich an das letzte Mal, als jemand deine Idee (oder ein Projekt) gelobt hat. Hat die Person danach irgendetwas getan, also Zeit, Geld oder einen Kontakt investiert? Wenn nicht, war es vermutlich nur Höflichkeit."
},
{
titel: "Die drei Regeln des Mom Tests", kap: "Kapitel 1", min: 6,
kurz: "Selbst deine Mutter kann dich nicht anlügen, wenn du die richtigen Fragen stellst.",
inhalt: `
<p>Der Name kommt von einer einfachen Überlegung: Deine Mutter liebt dich und will dich nicht enttäuschen. Fragst du sie, ob deine Geschäftsidee gut ist, sagt sie Ja. Eine gute Frage ist so gestellt, dass <b>sogar deine Mutter</b> dir eine ehrliche, nützliche Antwort geben muss.</p>
<h4>Ein Beispiel: die Kochbuch-App</h4>
<p>Stell dir vor, du willst eine Kochbuch-App für Tablets bauen und fragst deine Mutter.</p>
<div class="vergleich">
<div class="schlecht"><b>So nicht</b>
<p class="dialog"><b>Du:</b> Ich hab eine Idee für eine Kochbuch-App. Wie findest du das?<br><b>Mutter:</b> Oh, das klingt toll!<br><b>Du:</b> Würdest du die kaufen?<br><b>Mutter:</b> Na klar, mein Schatz!</p>
<p>Ergebnis: Du fühlst dich bestätigt und hast nichts gelernt.</p></div>
<div class="gut"><b>So besser</b>
<p class="dialog"><b>Du:</b> Wofür nutzt du dein Tablet eigentlich?<br><b>Mutter:</b> E-Mails, Kreuzworträtsel, manchmal Rezepte.<br><b>Du:</b> Wann hast du zuletzt ein neues Rezept gesucht? Wie lief das?<br><b>Mutter:</b> Letzte Woche, kostenlos im Internet. Am Ende hab ich doch das Alte gekocht.<br><b>Du:</b> Hast du schon mal Geld für Rezepte oder Koch-Apps ausgegeben?<br><b>Mutter:</b> Nein, nie.</p>
<p>Ergebnis: Echte Fakten. Sie kocht eher Bekanntes und zahlt nicht für Rezepte.</p></div>
</div>
<p>Im zweiten Gespräch wird die App <b>gar nicht erwähnt</b>. Trotzdem erfährst du viel mehr, auch wenn es weniger angenehm ist.</p>
<h4>Die drei Regeln</h4>
<ol class="schritte">
<li><b>Sprich über ihr Leben, nicht über deine Idee.</b> Sobald du deine Idee vorstellst, reagieren die Leute darauf, und zwar höflich. Über ihren Alltag können sie ehrlich und kompetent reden.</li>
<li><b>Frag nach konkreten Situationen in der Vergangenheit, nicht nach Meinungen über die Zukunft.</b> „Würdest du …?“ und „Wie viel würdest du zahlen?“ führen zu optimistischen Vermutungen. „Wann ist das zuletzt passiert?“ führt zu Fakten.</li>
<li><b>Rede weniger, hör mehr zu.</b> Solange du redest, lernst du nichts. Je mehr du erklärst, desto mehr steuerst du die Antworten.</li>
</ol>
<div class="warn"><b>Wichtig:</b> Der Mom Test bedeutet nicht, dass du lügen oder deine Idee verstecken musst. Es geht darum, das Gespräch auf das zu lenken, worüber die andere Person verlässlich Auskunft geben kann: ihr eigenes Verhalten.</div>`,
merke: ["Eine Frage besteht den Mom Test, wenn selbst jemand, der dich schonen will, nicht lügen kann.", "Regel 1: über ihr Leben reden, nicht über deine Idee.", "Regel 2: konkrete Vergangenheit statt Meinungen über die Zukunft.", "Regel 3: weniger reden, mehr zuhören."],
probier: "Nimm eine eigene Idee und schreib drei Fragen dazu auf, in denen deine Idee gar nicht vorkommt, sondern nur der Alltag deiner Zielgruppe."
}
],
kunden: [
{
titel: "Die richtige Zielgruppe wählen", kap: "Kapitel 7", min: 4,
kurz: "Startups verhungern nicht, sie ertrinken: Warum Fokus auf ein enges Kundensegment so wichtig ist.",
inhalt: `
<p>Eines der wichtigsten Kapitel. Viele Gründer sagen: „Unser Produkt ist für alle!“ Das klingt nach einem großen Markt, ist aber ein Problem.</p>
<h4>Warum zu breit schadet</h4>
<ul>
<li><b>Widersprüchliche Signale:</b> Jede Person hat andere Probleme. Du hörst überall etwas anderes und weißt nicht, was du bauen sollst.</li>
<li><b>Kein Fortschritt:</b> Du kannst nichts lernen, wenn sich nichts wiederholt.</li>
<li><b>Kein Marketing:</b> „Alle“ kannst du nirgends gezielt erreichen.</li>
</ul>
<div class="tipp"><b>Startups verhungern nicht, sie ertrinken.</b> Sie scheitern selten an zu wenigen Möglichkeiten, sondern an zu vielen: zu viele Zielgruppen, Features und Ideen gleichzeitig.</div>
<div class="warn"><b>Warnsignal:</b> Wenn du in deinen Gesprächen keine wiederkehrenden Probleme und Ziele findest, ist dein Kundensegment noch nicht spezifisch genug.</div>
<h4>Lieber klein anfangen</h4>
<p>Eine kleine, klar umrissene Gruppe, die dein Produkt dringend braucht, ist am Anfang viel wertvoller als ein riesiger, diffuser Markt. Von dort kannst du später wachsen.</p>`,
merke: ["„Für alle“ heißt in der Praxis: für niemanden.", "Startups ertrinken an zu vielen Optionen.", "Keine wiederkehrenden Probleme heißt: Segment zu breit.", "Erst eine kleine Gruppe gewinnen, dann wachsen."],
probier: "Beschreib deine Zielgruppe in einem Satz. Enthält er Wörter wie „alle“, „jeder“ oder „Unternehmen“? Dann ist er zu breit. Weiter geht es in der nächsten Lektion."
},
{
titel: "Kunden-Slicing und Wer-Wo-Paare", kap: "Kapitel 7", min: 6,
kurz: "Eine Methode, um eine breite Zielgruppe Schritt für Schritt auf ein konkretes, erreichbares Segment herunterzubrechen.",
inhalt: `
<p>Beim <b>Kunden-Slicing</b> nimmst du eine breite Gruppe und schneidest sie mit Fragen immer weiter zu, bis du eine Gruppe hast, die du konkret ansprechen kannst.</p>
<h4>Die Slicing-Fragen</h4>
<ol class="schritte">
<li>Welche Art von Person innerhalb der Gruppe will das <b>am dringendsten</b>?</li>
<li>Würden es alle in der Gruppe kaufen oder nur ein Teil? <b>Welcher</b> Teil?</li>
<li><b>Warum</b> will dieser Teil es? Was ist ihr konkretes Problem oder Ziel?</li>
<li>Hat jeder in der Gruppe diese Motivation oder nur einige? Welche weiteren Motivationen gibt es?</li>
<li>Welche <b>anderen</b> Menschen haben dieselbe Motivation?</li>
<li>Was tun diese Menschen <b>heute</b>, um ihr Ziel zu erreichen oder ihr Problem zu umgehen?</li>
<li><b>Wo</b> findest du sie? Wo findest du Menschen, die diese Behelfslösung nutzen?</li>
</ol>
<h4>Ein Beispiel</h4>
<div class="loop"><span>„Menschen, die gesünder essen wollen“</span><i>→</i><span>Berufstätige mit wenig Zeit</span><i>→</i><span>Eltern, die abends für die Familie kochen</span><i>→</i><span>…, die sich in Eltern-Foren Wochenpläne teilen</span></div>
<p>Das letzte Segment ist konkret: Du weißt, <b>wer</b> sie sind und <b>wo</b> du sie findest, und sie zeigen mit ihren geteilten Plänen bereits, dass das Thema ihnen wichtig ist.</p>
<h4>Wer-Wo-Paare</h4>
<p>Ein gutes Kundensegment ist ein <b>Wer-Wo-Paar</b>: Du weißt, wer die Kunden sind, <b>und</b> wo du sie erreichst. Wenn du nicht weißt, wo du sie triffst, ist das Segment noch zu ungenau.</p>
<h4>Welches Segment zuerst?</h4>
<p>Wenn du mehrere gute Kandidaten hast, wähle das, das am <b>profitabelsten</b>, am <b>leichtesten zu erreichen</b> und für dich am <b>lohnendsten</b> ist, also eine Gruppe, für die du gerne baust.</p>`,
merke: ["Kunden-Slicing: breite Gruppe mit Fragen immer weiter eingrenzen.", "Besonders wichtig: Was tun sie heute, und wo findest du sie?", "Ein gutes Segment ist ein Wer-Wo-Paar.", "Zuerst das Segment wählen, das profitabel, erreichbar und lohnend ist."],
probier: "Nimm deine Zielgruppe aus der letzten Übung und geh die sieben Slicing-Fragen durch, bis du ein Wer-Wo-Paar hast."
},
{
titel: "Gesprächspartner finden: direkt ansprechen", kap: "Kapitel 6", min: 5,
kurz: "Kalte Kontakte, glückliche Zufälle, gute Anlässe und Landingpages.",
inhalt: `
<p>Alles schön und gut, aber mit wem sollst du überhaupt reden? Kapitel 6 zeigt drei Wege: zu den Kunden <b>hingehen</b>, sie <b>zu dir holen</b> und <b>warme Intros</b> bekommen. Hier geht es um den ersten Weg.</p>
<h4>Kalte Gespräche</h4>
<p>Kalte E-Mails, Anrufe oder Ansprachen sind mühsam, und die meisten Leute reagieren nicht. Das ist normal. Wenn nur wenige antworten, reicht das für den Anfang.</p>
<div class="tipp"><b>Das Ziel kalter Gespräche ist, keine mehr führen zu müssen.</b> Jedes gute Gespräch bringt dir Empfehlungen, und bald kommst du über warme Kontakte weiter.</div>
<h4>Zufälle nutzen</h4>
<p>Manchmal sitzt die perfekte Gesprächspartnerin neben dir auf einer Feier oder im Zug. Weil ein gutes Gespräch locker ist und nur ein paar Minuten dauert, kannst du solche Gelegenheiten direkt nutzen, ohne Termin.</p>
<h4>Einen guten Anlass finden</h4>
<p>Menschen sprechen gern über ihre Arbeit und ihre Probleme, wenn es einen nachvollziehbaren Grund gibt. Ehrliche Anlässe sind z. B. ein Rechercheprojekt, ein Artikel oder einfach echtes Interesse an ihrem Fachgebiet.</p>
<h4>Dort sein, wo die Kunden sind</h4>
<p>Fachveranstaltungen, Branchentreffen, Foren und Online-Communities. Wo sich deine Zielgruppe trifft, kannst du locker ins Gespräch kommen.</p>
<h4>Landingpages</h4>
<p>Eine einfache Seite, die das Problem beschreibt und um eine E-Mail-Adresse bittet. Der eigentliche Wert liegt nicht in der Anmeldezahl, sondern darin, dass du den Leuten danach schreiben und um ein Gespräch bitten kannst.</p>`,
merke: ["Drei Wege: hingehen, zu dir holen, warme Intros.", "Kalte Kontakte sind mühsam, aber ein Startpunkt. Ziel: bald keine mehr zu brauchen.", "Lockere Gespräche lassen sich spontan führen, also Zufälle nutzen.", "Landingpages sind vor allem ein Weg zu Gesprächen."],
probier: "Schreib fünf Orte auf (online oder offline), an denen sich deine Zielgruppe regelmäßig aufhält."
},
{
titel: "Kunden zu dir holen & warme Intros", kap: "Kapitel 6", min: 5,
kurz: "Wenn die Kunden zu dir kommen und andere dich vorstellen, wird alles einfacher.",
inhalt: `
<p>Kalte Kontakte sind anstrengend. Viel angenehmer ist es, wenn die Kunden zu dir kommen oder jemand dich vorstellt.</p>
<h4>Kunden zu dir holen</h4>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Weg</th><th>Wie es funktioniert</th></tr>
<tr><td>Treffen organisieren</td><td>Veranstalte ein Meetup oder einen Stammtisch für deine Zielgruppe. Als Gastgeber kommst du automatisch mit allen ins Gespräch und wirkst glaubwürdig.</td></tr>
<tr><td>Vorträge & Workshops</td><td>Wer etwas Nützliches zu einem Thema erzählt, wird hinterher von genau den richtigen Leuten angesprochen.</td></tr>
<tr><td>Fachlich schreiben</td><td>Ein Blog oder Newsletter für eine Nische macht dich sichtbar und gibt Leuten einen Grund, sich bei dir zu melden.</td></tr>
</table></div>
<h4>Warme Intros schaffen</h4>
<ul>
<li><b>Jeder kennt jemanden:</b> Frag im Freundes- und Bekanntenkreis gezielt herum. Über wenige Ecken erreichst du fast jeden.</li>
<li><b>Berater aus der Branche:</b> Erfahrene Leute aus dem Feld haben Netzwerke und öffnen Türen.</li>
<li><b>Hochschulen:</b> Professorinnen und Professoren haben oft Kontakte in die Industrie und helfen gern.</li>
<li><b>Investoren:</b> Haben große Netzwerke und ein Interesse daran, dir zu helfen.</li>
<li><b>Gefallen einlösen:</b> Frag Leute, denen du schon einmal geholfen hast.</li>
</ul>
<div class="tipp"><b>Der Schneeball-Effekt:</b> Wenn du jedes gute Gespräch mit „Mit wem sollte ich noch sprechen?“ beendest, wächst dein Netzwerk von selbst. Manche Gesprächspartner werden sogar zu dauerhaften Beratern.</div>`,
merke: ["Kunden zu dir holen: Treffen organisieren, Vorträge halten, fachlich schreiben.", "Warme Intros über Bekannte, Branchenberater, Hochschulen, Investoren und alte Gefallen.", "Jedes Gespräch mit der Frage nach weiteren Kontakten beenden."],
probier: "Schreib drei Personen auf, die jemanden aus deiner Zielgruppe kennen könnten, und überleg, wie du sie um ein Intro bittest."
},
{
titel: "Die Anfrage: so bittest du um ein Gespräch", kap: "Kapitel 6", min: 5,
kurz: "Eine fünfteilige Struktur für Anfragen, die beantwortet werden, plus: wo und wie viele Gespräche.",
inhalt: `
<p>Wenn du jemanden um ein Gespräch bittest, sollte klar sein, worum es geht und warum gerade diese Person. Das Buch schlägt eine Struktur mit fünf Teilen vor:</p>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Teil</th><th>Bedeutung</th><th>Beispiel</th></tr>
<tr><td><b>V</b>ision</td><td>Was willst du verbessern?</td><td>„Ich möchte Handwerksbetrieben die Büroarbeit erleichtern.“</td></tr>
<tr><td><b>F</b>raming</td><td>Wo stehst du, was suchst du?</td><td>„Wir stehen ganz am Anfang und haben noch nichts zu verkaufen.“</td></tr>
<tr><td><b>W</b>eakness</td><td>Wobei brauchst du Hilfe?</td><td>„Uns fehlt noch der Einblick, wie die Abrechnung im Alltag wirklich läuft.“</td></tr>
<tr><td><b>P</b>edestal</td><td>Warum gerade diese Person?</td><td>„Sie führen seit 20 Jahren einen Betrieb und kennen das wie kaum jemand.“</td></tr>
<tr><td><b>A</b>sk</td><td>Die konkrete Bitte</td><td>„Hätten Sie nächste Woche 20 Minuten für einen Kaffee?“</td></tr>
</table></div>
<p>Die Struktur funktioniert, weil sie ehrlich ist: Du willst lernen, nicht verkaufen. Und Menschen helfen gern, wenn man sie respektvoll um Rat fragt.</p>
<pre><code>Hallo Frau Becker,

ich möchte Handwerksbetrieben die Büroarbeit erleichtern. Wir stehen noch
ganz am Anfang und haben nichts zu verkaufen. Was uns fehlt, ist ein
echter Einblick, wie Angebote und Abrechnungen im Alltag laufen.

Sie führen Ihren Betrieb seit vielen Jahren und könnten uns da sehr helfen.
Hätten Sie nächste Woche 20 Minuten Zeit für ein kurzes Gespräch?

Viele Grüße</code></pre>
<h4>Wo du dich triffst</h4>
<p>Am besten in der Umgebung der Kunden, z. B. in ihrem Büro oder ihrer Werkstatt. Dort siehst du nebenbei, wie sie arbeiten, und bekommst Hinweise, die dir sonst entgehen. Ein Café geht für lockere Gespräche auch. Telefonate sind okay, liefern aber weniger Eindrücke.</p>
<h4>Wie viele Gespräche?</h4>
<p>Es gibt keine feste Zahl. Führ so lange Gespräche, <b>bis du nichts Neues mehr hörst</b>. Wenn sich die Antworten wiederholen und dich nichts mehr überrascht, hast du für deine aktuellen Fragen genug gelernt.</p>`,
merke: ["Anfrage-Struktur: Vision, Framing, Weakness, Pedestal, Ask.", "Ehrlich sagen, dass du lernen und nicht verkaufen willst.", "Treffen am besten im Umfeld des Kunden.", "So viele Gespräche, bis du nichts Neues mehr hörst."],
probier: "Schreib mit der Fünf-Teile-Struktur eine Anfrage an eine konkrete Person aus deiner Zielgruppe. Halte sie unter 100 Wörtern."
},
{
titel: "Locker bleiben", kap: "Kapitel 4", min: 4,
kurz: "Warum formelle Interviews schlechtere Daten liefern als ein kurzes Gespräch an der Kaffeemaschine.",
inhalt: `
<p>Viele denken bei Kundengesprächen an ein formelles Interview: Termin vereinbaren, Fragebogen, Konferenzraum. Das Buch rät davon ab, zumindest am Anfang.</p>
<h4>Das Problem mit formellen Meetings</h4>
<ul>
<li><b>Aufwändig:</b> Termine finden, anreisen, vorbereiten. Du schaffst nur wenige davon.</li>
<li><b>Verzerrt:</b> Sobald etwas „Interview“ heißt, setzen Menschen ihr Sonntagsgesicht auf und sagen, was sie für die richtige Antwort halten.</li>
<li><b>Unnötig:</b> Viele Fragen lassen sich in fünf Minuten nebenbei klären.</li>
</ul>
<h4>So geht's locker</h4>
<ul>
<li>Lass Wörter wie „Interview“, „Umfrage“ oder „Feedback-Termin“ weg.</li>
<li>Führ einfach ein interessiertes Gespräch über ihre Arbeit oder ihren Alltag, z. B. auf Events, beim Kaffee oder am Telefon.</li>
<li>Ein gutes Gespräch kann <b>fünf bis zehn Minuten</b> dauern.</li>
<li>Gib <b>so wenig wie möglich</b> über deine Idee preis und lenk das Gespräch trotzdem in die richtige Richtung.</li>
</ul>
<div class="tipp"><b>Faustregel:</b> Wenn es sich anfühlt, als würde dir die Person einen Gefallen tun, ist das Gespräch zu formell.</div>
<h4>Wann formell okay ist</h4>
<p>Später, wenn du etwas zeigen kannst und um ein konkretes Commitment bitten willst, sind richtige Termine sinnvoll. Für die frühen Lerngespräche gilt aber: so locker wie möglich. Mehr dazu im Thema „Der Prozess“.</p>`,
merke: ["Frühe Gespräche sollten locker und kurz sein, nicht wie ein Interview.", "Formelle Settings verzerren die Antworten.", "Fühlt es sich wie ein Gefallen an, ist es zu formell.", "So wenig wie möglich über die Idee verraten."],
probier: "Überleg dir, wo du deine Zielgruppe ganz nebenbei triffst (Events, Vereine, Arbeit, Online-Communities) und eine Einstiegsfrage, die nicht nach Interview klingt."
}
],
fragen: [
{
titel: "Gute und schlechte Fragen", kap: "Kapitel 1", min: 6,
kurz: "Ein Katalog typischer Fragen, und warum manche davon nichts taugen.",
inhalt: `
<p>Das Buch geht eine Reihe typischer Fragen durch. Die Faustregel: Fragt die Frage nach einer <b>Meinung</b> oder einer <b>Zukunftsvermutung</b>, ist sie schlecht. Fragt sie nach <b>Fakten aus dem Leben</b> der Person, ist sie gut.</p>
<h4>Schlechte Fragen</h4>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Frage</th><th>Warum schlecht</th></tr>
<tr><td>„Findest du die Idee gut?“</td><td>Nur der Markt kann das beurteilen. Alles andere ist Meinung, meist eine höfliche.</td></tr>
<tr><td>„Würdest du ein Produkt kaufen, das X kann?“</td><td>Hypothetisch. Menschen sind bei Zukunftsfragen zu optimistisch und wollen dich nicht enttäuschen.</td></tr>
<tr><td>„Wie viel würdest du dafür zahlen?“</td><td>Genauso hypothetisch. Die Zahl wirkt präzise und verleitet dich, ihr zu glauben.</td></tr>
<tr><td>„Würdest du X € für Y bezahlen?“</td><td>Dieselbe Falle, nur mit fertigem Preis.</td></tr>
</table></div>
<h4>Mit Vorsicht</h4>
<p><b>„Was wäre dein Traumprodukt?“</b> Die Antwort selbst ist wenig wert, denn Kunden sind keine Produktdesigner. Wertvoll wird sie erst mit Nachfragen: <i>Warum</i> wäre das wichtig? Was würde es dir ermöglichen?</p>
<h4>Gute Fragen</h4>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Frage</th><th>Was du erfährst</th></tr>
<tr><td>„Warum machst du dir die Mühe?“</td><td>Die Motivation hinter einem Verhalten. Führt vom vermuteten zum echten Problem.</td></tr>
<tr><td>„Was sind die Folgen davon?“</td><td>Ob das Problem richtig wehtut (dafür zahlt man) oder nur nervt (damit lebt man).</td></tr>
<tr><td>„Erzähl mir vom letzten Mal, als das passiert ist.“</td><td>Echtes Verhalten statt Selbstbild. Noch besser: Lass es dir zeigen, z. B. den Arbeitsablauf.</td></tr>
<tr><td>„Was hast du schon ausprobiert?“</td><td>Welche Lösungen es gibt, was sie kosten, was gut und schlecht daran ist. Wer nie gesucht hat, kauft auch deine Lösung nicht.</td></tr>
<tr><td>„Wie gehst du heute damit um?“</td><td>Die aktuelle Behelfslösung und ihren Preis. Das ist dein realistischer Preisanker.</td></tr>
<tr><td>„Woher kommt das Geld dafür?“</td><td>Vor allem im B2B: Wer hat das Budget, wer entscheidet, wie läuft ein Kauf ab?</td></tr>
<tr><td>„Mit wem sollte ich noch sprechen?“</td><td>Empfehlungen. Mit dieser Frage sollte jedes Gespräch enden.</td></tr>
<tr><td>„Gibt es noch etwas, das ich hätte fragen sollen?“</td><td>Themen, an die du nicht gedacht hast. Oft kommt hier das Wichtigste.</td></tr>
</table></div>
<div class="tipp"><b>Fakten schlagen Meinungen:</b> Statt „Wie wichtig ist dir Zeitersparnis?“ frag „Wie lange hast du letzte Woche dafür gebraucht?“. Die erste Antwort ist ein Gefühl, die zweite eine Zahl aus der Realität.</div>`,
merke: ["Meinungen und Zukunftsvermutungen sind wertlos, Fakten aus der Vergangenheit sind Gold.", "Fragen nach Preis und Kaufabsicht („Würdest du …?“) sind die häufigsten Fallen.", "Gute Fragen drehen sich um Motivation, Folgen, bisherige Versuche, aktuelle Lösungen und Geld.", "Jedes Gespräch endet mit: „Mit wem sollte ich noch sprechen?“"],
probier: "Teste dich im Quizbereich mit dem „Fragen-Trainer“: Du bekommst Fragen und entscheidest, ob sie den Mom Test bestehen."
},
{
titel: "Schlechte Daten: Komplimente, Fluff, Ideen", kap: "Kapitel 2", min: 6,
kurz: "Drei Arten von Antworten, die sich gut anfühlen, aber nichts aussagen, und wie du damit umgehst.",
inhalt: `
<p>Auch mit guten Fragen bekommst du nicht automatisch gute Daten. Drei Arten von Antworten musst du erkennen und richtig behandeln:</p>
<div class="loop"><span>Komplimente → ignorieren</span><span>Fluff → verankern</span><span>Ideen → darunter graben</span></div>
<h4>1. Komplimente</h4>
<p>„Wow, das ist ja cool!“ fühlt sich großartig an, sagt aber nichts. Komplimente kosten nichts, also sind sie auch nichts wert. Wenn eins kommt, nimm es freundlich hin und lenk zurück auf Fakten:</p>
<p class="dialog"><b>Sie:</b> Das klingt echt super!<br><b>Du:</b> Danke! Wie machst du das denn im Moment?</p>
<div class="warn"><b>Warnsignale im Team:</b> „Wir bekommen total positives Feedback.“ „Alle, mit denen wir gesprochen haben, lieben die Idee.“ Solche Sätze klingen nach Erfolg, sind aber oft ein Zeichen, dass ihr nur Komplimente gesammelt habt.</div>
<h4>2. Fluff</h4>
<p>Fluff sind <b>vage Aussagen</b>, die nach Information klingen, aber keine sind. Es gibt drei Arten:</p>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Art</th><th>Typische Formulierung</th></tr>
<tr><td>Verallgemeinerung</td><td>„Ich mache normalerweise …“, „Ich mache immer …“, „Ich mache nie …“</td></tr>
<tr><td>Zukunftsversprechen</td><td>„Ich würde …“, „Ich werde …“</td></tr>
<tr><td>Hypothetisches Vielleicht</td><td>„Ich könnte …“, „Vielleicht würde ich …“</td></tr>
</table></div>
<p>Manche Fragen <b>erzeugen</b> Fluff, z. B. „Machst du jemals …?“, „Würdest du jemals …?“, „Was machst du normalerweise …?“ oder „Könntest du dir vorstellen …?“.</p>
<p><b>Verankern</b> heißt: zurück zu einem konkreten Ereignis. „Du sagst, du planst immer am Sonntag. Wann hast du das zuletzt gemacht? Wie lief das genau?“ Oft stellt sich heraus, dass „immer“ eher „einmal vor drei Monaten“ bedeutet.</p>
<h4>3. Ideen</h4>
<p>Kunden schlagen gern Features und Lösungen vor. Schreib sie auf, aber setz sie nicht einfach auf deine To-do-Liste. Eine Idee ist ein Hinweis auf ein Problem oder einen Wunsch dahinter. Wie du darunter gräbst, zeigt die nächste Lektion.</p>`,
merke: ["Komplimente sind wertlos: freundlich annehmen und auf Fakten zurücklenken.", "Fluff (immer, normalerweise, würde, könnte) mit einer konkreten Situation aus der Vergangenheit verankern.", "Ideen und Feature-Wünsche notieren, aber die Motivation dahinter erforschen.", "„Alle lieben unsere Idee“ ist ein Warnsignal, kein Erfolg."],
probier: "Achte im nächsten Gespräch (egal worüber) auf die Wörter „immer“, „normalerweise“ und „würde“. Frag dann nach: „Wann war das zuletzt?“ Du wirst überrascht sein, wie oft die Antwort anders ausfällt."
},
{
titel: "Unter die Oberfläche graben", kap: "Kapitel 2", min: 5,
kurz: "Feature-Wünsche und starke Gefühle sind Hinweise. Mit den richtigen Nachfragen findest du, was dahintersteckt.",
inhalt: `
<p>Menschen wissen sehr genau, <b>welche Probleme</b> sie haben, aber selten, <b>wie man sie am besten löst</b>. Ein Feature-Wunsch ist deshalb kein Bauauftrag, sondern eine Spur.</p>
<h4>Nachfragen bei Feature-Wünschen</h4>
<ul>
<li>„Warum möchtest du das?“</li>
<li>„Was würde dir das ermöglichen?“</li>
<li>„Wie kommst du im Moment ohne zurecht?“</li>
<li>„Sollen wir den Start verschieben, um das einzubauen, oder geht es auch ohne?“</li>
<li>„Wie würde das in deinen Alltag passen?“</li>
</ul>
<div class="tipp"><b>Ein typisches Muster:</b> Ein Kunde wünscht sich eine bestimmte Funktion, z. B. einen Export in ein bestimmtes Format. Beim Nachfragen zeigt sich, dass er die Daten eigentlich nur seinem Chef zeigen muss, und dafür reicht eine viel einfachere Lösung. Hättest du den Wunsch einfach umgesetzt, hättest du das falsche Problem gelöst.</div>
<h4>Nachfragen bei Gefühlen</h4>
<p>Wenn jemand sich aufregt, begeistert ist oder seufzt, ist das ein Signal. Hier liegt etwas Wichtiges. Hake nach:</p>
<ul>
<li>„Erzähl mir mehr darüber.“</li>
<li>„Das scheint dich richtig zu ärgern. Da steckt bestimmt eine Geschichte dahinter.“</li>
<li>„Was macht das so schlimm?“</li>
<li>„Warum konntest du das bisher nicht lösen?“</li>
<li>„Du wirkst richtig begeistert. Ist das für dich eine große Sache?“</li>
</ul>
<h4>Was du herausfinden willst</h4>
<p>Unter jeder Idee und jedem Gefühl stecken meist eine dieser Fragen: Welches <b>Ziel</b> hat die Person? Welches <b>Problem</b> steht ihr im Weg? Welche <b>Behelfslösung</b> nutzt sie bisher? Und wie viel ist ihr eine bessere Lösung <b>wert</b>?</p>`,
merke: ["Kunden kennen ihre Probleme, aber nicht die beste Lösung.", "Feature-Wünsche sind Spuren: Frag nach dem Warum und dem Wozu.", "Starke Gefühle zeigen, wo etwas Wichtiges liegt. Hake dort nach.", "Ziel: Motivation, Hindernis, aktuelle Lösung und Wert verstehen."],
probier: "Denk an einen Wunsch, den jemand zuletzt an dich herangetragen hat (Kollege, Kunde, Freund). Stell dir die fünf Nachfragen von oben. Steckt vielleicht ein ganz anderes Bedürfnis dahinter?"
},
{
titel: "Pitch-Modus, Ego und Anerkennung", kap: "Kapitel 2", min: 4,
kurz: "Warum du nicht pitchen, nicht um Bestätigung bitten und dein Herzblut nicht zur Schau stellen solltest.",
inhalt: `
<h4>Nicht pitchen</h4>
<p>Sobald du anfängst, deine Idee zu verkaufen, wechselt die andere Person in den Bewertungsmodus und wird höflich. Statt über ihr Leben zu sprechen, kommentiert sie deine Idee. Genau das willst du vermeiden.</p>
<p>Passiert es trotzdem, und das passiert jedem, dann sag es offen:</p>
<p class="dialog"><b>Du:</b> Oh, sorry, ich bin gerade voll in den Pitch-Modus gerutscht, ich bin einfach begeistert von dem Projekt. Lass uns zurück zu dem gehen, was du vorhin über … gesagt hast.</p>
<h4>Nicht nach Bestätigung fischen</h4>
<p>„Was hältst du davon?“ oder „Ist das nicht cool?“ sind Bitten um ein Kompliment. Du bekommst es, aber du lernst nichts.</p>
<h4>Das Pathos-Problem</h4>
<p>Wenn du zeigst, wie viel dir die Idee bedeutet („Ich habe meinen Job dafür gekündigt“), fühlt sich dein Gegenüber verpflichtet, dich zu schonen. Je mehr Ego und Herzblut du zeigst, desto mehr Komplimente und desto weniger Wahrheit bekommst du.</p>
<div class="vergleich">
<div class="schlecht"><b>Ego im Spiel</b><p>„Das ist mein Herzensprojekt, ich arbeite seit einem Jahr daran. Was meinst du?“</p></div>
<div class="gut"><b>Neutral</b><p>„Wir schauen uns gerade an, wie Leute X machen. Wie läuft das bei dir?“</p></div>
</div>
<div class="tipp"><b>Hilfreiche Haltung:</b> Du bist Forscher, nicht Verkäufer. Dein Ziel in frühen Gesprächen ist, etwas zu lernen, nicht jemanden zu überzeugen.</div>`,
merke: ["Pitchen schaltet dein Gegenüber in den Höflichkeitsmodus.", "Ertappst du dich beim Pitchen: kurz entschuldigen und zurücklenken.", "Fisch nicht nach Bestätigung („Ist das nicht cool?“).", "Je mehr Herzblut du zeigst, desto mehr wirst du geschont."],
probier: "Formuliere einen neutralen Einstiegssatz für Gespräche zu deiner Idee, der weder die Idee verrät noch zeigt, wie viel sie dir bedeutet."
},
{
titel: "Die wichtigen Fragen stellen", kap: "Kapitel 3", min: 6,
kurz: "Unangenehme Fragen, schlechte Nachrichten und das große Bild, bevor du ins Detail gehst.",
inhalt: `
<p>Gute Fragen allein reichen nicht. Du musst auch die <b>wichtigen</b> Fragen stellen, also die, deren Antwort deine Pläne tatsächlich verändern kann.</p>
<h4>Hab Angst vor deinen Fragen</h4>
<p>In jedem Gespräch sollte es <b>mindestens eine Frage geben, vor der du Angst hast</b>. Das sind meist die Fragen, die dein Geschäftsmodell kippen könnten: „Würdest du dafür wirklich Geld ausgeben?“ „Ist das Problem für dich überhaupt wichtig?“ „Wer entscheidet bei euch, und würde diese Person mitmachen?“</p>
<p>Ein Gedankenexperiment hilft: <b>Stell dir vor, dein Projekt ist gescheitert. Was war wahrscheinlich der Grund?</b> Genau diese Gründe solltest du in Gesprächen prüfen.</p>
<h4>Lieb schlechte Nachrichten</h4>
<p>Eine Antwort, die deine Idee widerlegt, ist <b>kein Misserfolg, sondern Lernen</b>. Sie spart dir Monate an Arbeit. Auch eine lauwarme Reaktion ist eine Information: Sie heißt, dass das Problem wohl nicht dringend genug ist.</p>
<h4>Look before you zoom</h4>
<p>Ein häufiger Fehler: Du stürzt dich zu früh auf <b>dein</b> Problem.</p>
<div class="vergleich">
<div class="schlecht"><b>Zu früh gezoomt</b><p>„Was ist dein größtes Problem beim Organisieren von Rezepten?“</p><p>Die Person nennt irgendetwas, auch wenn ihr das Thema eigentlich egal ist.</p></div>
<div class="gut"><b>Erst das große Bild</b><p>„Was sind gerade deine größten Herausforderungen beim Kochen?“</p><p>Taucht dein Thema von selbst auf, ist es wichtig. Wenn nicht, ist das eine wichtige Erkenntnis.</p></div>
</div>
<p>Wichtiger Prüfstein: <b>Hat die Person schon versucht, das Problem zu lösen?</b> Wenn nicht, ist es vermutlich nicht wichtig genug, um dafür zu bezahlen.</p>
<h4>Deine 3 großen Fragen</h4>
<p>Bereite vor jeder Gesprächsrunde die <b>drei wichtigsten Dinge</b> vor, die du gerade lernen musst. Sie ändern sich mit der Zeit: Anfangs geht es um Probleme, später um Kaufprozesse und Preise. So hast du einen roten Faden und vergisst im Gespräch nicht das Entscheidende.</p>
<div class="warn"><b>Grenzen der Methode:</b> Gespräche reduzieren vor allem das <b>Marktrisiko</b> (Wollen die Leute das?). Ob du es technisch bauen kannst oder ob es sich verbreitet (<b>Produktrisiko</b>), findest du nur durch Bauen und Testen heraus.</div>`,
merke: ["Vor mindestens einer Frage pro Gespräch solltest du Angst haben.", "Schlechte Nachrichten sind Lernen, kein Misserfolg. Lauwarm ist auch eine Antwort.", "Look before you zoom: Erst prüfen, ob das Problem überhaupt wichtig ist.", "Bereite immer deine 3 großen Fragen vor.", "Gespräche klären Marktrisiko, nicht Produktrisiko."],
probier: "Mach das Gedankenexperiment: Dein Projekt ist in einem Jahr gescheitert. Schreib die drei wahrscheinlichsten Gründe auf. Daraus werden deine 3 großen Fragen."
}
],
prozess: [
{
titel: "Vor dem Gespräch", kap: "Kapitel 8", min: 4,
kurz: "Wer nicht weiß, was er lernen will, braucht das Gespräch gar nicht erst zu führen.",
inhalt: `
<p>Kapitel 8 macht aus allem einen wiederholbaren Prozess. Er besteht aus drei Phasen:</p>
<div class="loop"><span>1 · Vorbereiten</span><i>→</i><span>2 · Gespräch führen</span><i>→</i><span>3 · Auswerten</span><i>↺</i></div>
<h4>Die Vorbereitung</h4>
<p>Sie muss nicht lang dauern, aber sie ist entscheidend. Kläre vorab, am besten gemeinsam im Team:</p>
<ul>
<li><b>Fokus:</b> Mit welchem Kundensegment sprichst du?</li>
<li><b>Deine 3 großen Fragen:</b> Was musst du gerade am dringendsten lernen?</li>
<li><b>Deine beste Vermutung:</b> Was glaubst du, was diese Person antwortet und was ihr wichtig ist? So merkst du, wenn du überrascht wirst.</li>
<li><b>Gewünschtes Commitment:</b> Falls du etwas zeigst, worum bittest du am Ende?</li>
<li><b>Was du schon weißt:</b> Lässt sich etwas vorab recherchieren (Website, LinkedIn)? Dann musst du im Gespräch nicht danach fragen.</li>
</ul>
<div class="warn"><b>Faustregel:</b> Wenn du nicht weißt, was du in einem Gespräch lernen willst, solltest du es gar nicht erst führen.</div>
<h4>Checkliste zum Kopieren</h4>
<pre><code>Gespräch mit: ____________   Segment: ____________
Meine 3 großen Fragen:
  1. ____________
  2. ____________
  3. ____________
Meine Vermutung, was sie antworten: ____________
Gewünschtes Commitment am Ende: ____________
Schon recherchiert: ____________</code></pre>`,
merke: ["Prozess: vorbereiten, Gespräch führen, auswerten, wiederholen.", "Vorher klären: Segment, 3 große Fragen, Vermutungen, gewünschtes Commitment.", "Was du recherchieren kannst, musst du nicht fragen.", "Kein Lernziel? Dann kein Gespräch."],
probier: "Kopier die Checkliste und füll sie für dein nächstes Gespräch aus."
},
{
titel: "Während des Gesprächs: Notizen", kap: "Kapitel 8", min: 4,
kurz: "Wörtliche Zitate und ein paar Kürzel machen Notizen schnell auswertbar.",
inhalt: `
<p>Ohne Notizen verschwimmt alles nach ein paar Gesprächen, und du erinnerst dich vor allem an das, was du hören wolltest.</p>
<h4>So machst du gute Notizen</h4>
<ul>
<li><b>Wörtlich zitieren</b>, wo es geht. Deine Interpretation kannst du später hinzufügen.</li>
<li><b>Zu zweit</b> ist ideal: Eine Person fragt, die andere schreibt mit.</li>
<li><b>Mit Kürzeln</b> markieren, was für eine Art Information es ist.</li>
<li>Notizen an einem <b>gemeinsamen Ort</b> ablegen, auf den das ganze Team Zugriff hat.</li>
</ul>
<h4>Kürzel für die Notizen</h4>
<p>Das Buch empfiehlt kleine Symbole am Rand. Welche du genau nimmst, ist egal. Wichtig sind die Kategorien:</p>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Kürzel (Beispiel)</th><th>Bedeutung</th></tr>
<tr><td><code>:)</code> <code>:(</code> <code>:|</code></td><td>Gefühle: Begeisterung, Ärger, Verlegenheit</td></tr>
<tr><td><code>!</code></td><td>Problem oder Schmerzpunkt</td></tr>
<tr><td><code>Z</code></td><td>Ziel oder Aufgabe, die erledigt werden soll</td></tr>
<tr><td><code>H</code></td><td>Hindernis</td></tr>
<tr><td><code>B</code></td><td>Behelfslösung, die heute genutzt wird</td></tr>
<tr><td><code>i</code></td><td>Hintergrund, Kontext</td></tr>
<tr><td><code>[ ]</code></td><td>Feature-Wunsch oder Idee</td></tr>
<tr><td><code>€</code></td><td>Geld, Budget, Kaufprozess</td></tr>
<tr><td><code>@</code></td><td>Erwähnte Person (möglicher Kontakt)</td></tr>
<tr><td><code>*</code></td><td>Folgeaufgabe, nächster Schritt</td></tr>
</table></div>
<div class="tipp"><b>Tipp:</b> Markiere Gefühle besonders sorgfältig. Wo jemand sich ärgert oder begeistert, steckt meist das Wichtigste.</div>`,
merke: ["Wörtliche Zitate statt eigener Interpretation.", "Idealerweise zu zweit: eine Person fragt, eine schreibt.", "Kürzel für Gefühle, Probleme, Ziele, Hindernisse, Behelfslösungen, Wünsche, Geld, Personen, Folgeaufgaben.", "Notizen gemeinsam im Team ablegen."],
probier: "Leg dir eine Notizvorlage (z. B. in einer Tabelle oder Notiz-App) mit den Kürzeln an, damit du beim nächsten Gespräch sofort loslegen kannst."
},
{
titel: "Commitment und Fortschritt", kap: "Kapitel 5", min: 5,
kurz: "Nette Worte kosten nichts. Echtes Interesse zeigt sich daran, was jemand aufgibt.",
inhalt: `
<p>Irgendwann reicht Zuhören nicht mehr. Wenn du etwas Konkretes hast, eine Idee, einen Prototyp, ein Angebot, musst du herausfinden, ob das Interesse echt ist. Dafür gibt es zwei Begriffe:</p>
<ul>
<li><b>Commitment:</b> Die Person gibt etwas Wertvolles auf, um weiterzumachen.</li>
<li><b>Fortschritt (Advancement):</b> Die Person geht einen Schritt weiter in Richtung Kauf.</li>
</ul>
<h4>Die drei Währungen</h4>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Währung</th><th>Beispiele</th></tr>
<tr><td>Zeit</td><td>Ein Folgetermin mit klarem Ziel, Feedback zu Entwürfen geben, ein Produkt über längere Zeit ernsthaft testen</td></tr>
<tr><td>Reputation</td><td>Vorstellung bei Kollegen oder beim Chef bzw. Entscheider, ein öffentliches Testimonial, eine Fallstudie</td></tr>
<tr><td>Geld</td><td>Absichtserklärung (Letter of Intent), Vorbestellung, Anzahlung</td></tr>
</table></div>
<div class="tipp"><b>Faustregel:</b> Je mehr jemand aufgibt, desto ernster kannst du seine netten Worte nehmen.</div>
<h4>Gespräche haben ein Ergebnis</h4>
<p>Ein Meeting, in dem du etwas zeigst oder vorschlägst, kann <b>gelingen oder scheitern</b>. Gelungen ist es, wenn es mit einem Commitment oder einem klaren nächsten Schritt endet. Wenn du nach einem solchen Meeting nicht weißt, was als Nächstes passiert, war es verschwendet.</p>
<p>Frühe, lockere Lerngespräche brauchen das nicht. Sobald du aber etwas vorstellst, solltest du am Ende immer um einen konkreten nächsten Schritt bitten.</p>`,
merke: ["Komplimente sind keine Commitments.", "Die drei Währungen: Zeit, Reputation, Geld.", "Je mehr jemand aufgibt, desto mehr zählt sein Lob.", "Jedes Pitch- oder Demo-Meeting endet mit einem konkreten nächsten Schritt."],
probier: "Überleg dir für dein Projekt je ein mögliches Commitment in Zeit, Reputation und Geld, um das du jemanden am Ende eines Gesprächs bitten könntest."
},
{
titel: "Zombie-Leads und Meetings bewerten", kap: "Kapitel 5", min: 5,
kurz: "Ein klares Nein ist besser als ein ewiges Vielleicht. So bewertest du, wie ein Gespräch wirklich gelaufen ist.",
inhalt: `
<p>Ein <b>Zombie-Lead</b> ist ein Kontakt, der nie Nein sagt, aber auch nie Ja. Er findet alles „super interessant“, meldet sich aber nicht. Solche Kontakte fühlen sich nach Fortschritt an, sind aber keiner.</p>
<div class="warn">Ein Lead ist erst <b>echt</b>, wenn du ihm eine <b>konkrete Chance gegeben hast, dich abzulehnen</b>, also um ein Commitment gebeten hast.</div>
<h4>Typische Meeting-Enden bewertet</h4>
<div class="tbl-wrap"><table class="tbl gross">
<tr><th>Aussage</th><th>Bewertung</th></tr>
<tr><td>„Das ist so cool, ich liebe es!“</td><td><span class="wert schlecht">Schwach</span> Kompliment. Kein Commitment.</td></tr>
<tr><td>„Sieht super aus. Sag Bescheid, wenn es fertig ist.“</td><td><span class="wert schlecht">Schwach</span> Hinhalten. Frag nach einem konkreten Schritt, z. B. einem Test.</td></tr>
<tr><td>„Ich kenne ein paar Leute, die du kennenlernen solltest.“</td><td><span class="wert mittel">Vage</span> Klingt gut, ist aber vage. Bitte direkt um die konkreten Intros.</td></tr>
<tr><td>„Ich würde das sofort kaufen.“</td><td><span class="wert schlecht">Schwach</span> Fluff. Biete eine Vorbestellung an und schau, was passiert.</td></tr>
<tr><td>„Wie geht es jetzt weiter?“</td><td><span class="wert gut">Gut</span> Gutes Zeichen. Die Person will Fortschritt.</td></tr>
<tr><td>„Wann kann der Test starten?“</td><td><span class="wert gut">Gut</span> Commitment in Zeit.</td></tr>
<tr><td>„Kannst du nächste Woche mit meinem Team sprechen?“</td><td><span class="wert gut">Gut</span> Fortschritt und Reputation.</td></tr>
<tr><td>„Kann ich den Prototyp kaufen?“</td><td><span class="wert gut">Sehr gut</span> Das beste Signal: Geld für etwas Unfertiges.</td></tr>
</table></div>
<h4>Warum Meetings lauwarm enden</h4>
<ul>
<li>Du hast <b>nicht um ein Commitment gebeten</b>, aus Angst vor einem Nein.</li>
<li>Die Person ist <b>nur höflich</b> und will dich nicht vor den Kopf stoßen.</li>
</ul>
<p>In beiden Fällen hilft eine klare Bitte am Ende. Ein Nein tut kurz weh, aber es spart dir Wochen, in denen du einem Zombie hinterherläufst.</p>`,
merke: ["Zombie-Leads sagen nie Nein, aber auch nie Ja.", "Echt ist ein Lead erst, wenn er dich konkret ablehnen konnte.", "Lob, „Sag Bescheid“ und „Ich würde kaufen“ sind keine Fortschritte.", "Ein klares Nein ist wertvoller als ein ewiges Vielleicht."],
probier: "Geh deine aktuellen Kontakte oder offenen Anfragen durch. Wer davon ist ein Zombie? Überleg dir für jeden eine konkrete Bitte, die ein klares Ja oder Nein auslöst."
},
{
titel: "Early Evangelists finden", kap: "Kapitel 5", min: 4,
kurz: "Die ersten Kunden, die so dringend eine Lösung brauchen, dass sie auch eine unfertige nehmen.",
inhalt: `
<p>Deine ersten Kunden sind keine Durchschnittskunden. Es sind Menschen mit einem so drängenden Problem, dass sie auch eine halbfertige, fehlerhafte Lösung nehmen und dir dabei helfen, sie besser zu machen. Das Buch nennt sie (nach Steve Blank) <b>Early Evangelists</b>.</p>
<h4>Woran du sie erkennst</h4>
<ol class="schritte">
<li>Sie <b>haben</b> das Problem.</li>
<li>Sie <b>wissen</b>, dass sie es haben.</li>
<li>Sie haben das <b>Budget</b>, es zu lösen.</li>
<li>Sie haben sich schon eine eigene <b>Behelfslösung gebastelt</b>.</li>
</ol>
<p>Der vierte Punkt ist besonders aussagekräftig. Wer Excel-Tabellen, Skripte oder Zettelsysteme baut, um ein Problem zu umgehen, zeigt dir, dass es ihm wirklich wichtig ist.</p>
<h4>Vorverkauf als Test</h4>
<p>Der härteste Test ist Geld: eine Vorbestellung, eine Anzahlung oder eine Absichtserklärung. Crowdfunding-Kampagnen sind im Grunde ein großer Vorverkauf. Wer vor dem Bau zahlt, meint es ernst.</p>
<div class="tipp"><b>Tipp:</b> Behandle Early Evangelists wie Partner. Sie geben dir ehrliches Feedback, empfehlen dich weiter und werden oft zu deinen besten Fürsprechern.</div>`,
merke: ["Early Evangelists: haben das Problem, wissen davon, haben Budget, haben eine Behelfslösung.", "Selbstgebaute Behelfslösungen sind ein starkes Signal für echten Bedarf.", "Vorverkäufe sind der härteste und ehrlichste Test."],
probier: "Wer in deinem Umfeld hat sich schon eine eigene Behelfslösung für dein Problemfeld gebaut (Tabelle, Skript, Zettel)? Das sind deine ersten Gesprächspartner."
},
{
titel: "Nach dem Gespräch: als Team lernen", kap: "Kapitel 8", min: 4,
kurz: "Kundenwissen muss beim ganzen Team ankommen, sonst entsteht ein Lern-Engpass.",
inhalt: `
<h4>Der Lern-Engpass</h4>
<p>In vielen Teams führt nur eine Person die Kundengespräche, z. B. die Gründerin mit Vertriebshintergrund. Alle anderen müssen ihr glauben, was sie erzählt. Das nennt das Buch den <b>Lern-Engpass</b> (Learning Bottleneck).</p>
<p>Die Folgen: Diskussionen werden zu Meinungsstreits („Die Kunden wollen X!“ – „Woher weißt du das?“), und die Person wird zum Flaschenhals für jede Entscheidung.</p>
<h4>So verhinderst du ihn</h4>
<ul>
<li><b>Alle machen mit:</b> Auch Entwickler und Designer sollten Gespräche führen oder dabei sein.</li>
<li><b>Gemeinsam vorbereiten:</b> Das Team legt die 3 großen Fragen zusammen fest.</li>
<li><b>Gemeinsam auswerten:</b> Nach Gesprächen die Notizen zusammen durchgehen, mit wörtlichen Zitaten statt Zusammenfassungen.</li>
</ul>
<h4>Die Auswertung</h4>
<ol class="schritte">
<li>Notizen gemeinsam durchgehen. Was war neu, was war überraschend?</li>
<li>Haben sich eure Vermutungen bestätigt oder nicht?</li>
<li>Was ändert sich an euren Plänen, eurem Segment oder eurem Produkt?</li>
<li>Wie lauten jetzt eure 3 großen Fragen?</li>
</ol>
<div class="tipp"><b>Notizen sind nutzlos, wenn ihr sie nie anschaut.</b> Plant feste Zeiten für die Auswertung ein.</div>
<h4>Gespräche sind ein Werkzeug</h4>
<p>Kundengespräche sind kein Selbstzweck. Manchmal ist es schneller, etwas zu bauen und zu testen. Und manchmal müsst ihr einfach eine Entscheidung treffen. Die Gespräche helfen, diese Entscheidung mit Fakten statt Bauchgefühl zu treffen.</p>`,
merke: ["Lern-Engpass: Nur eine Person kennt die Kunden, alle anderen müssen glauben.", "Das ganze Team führt Gespräche und wertet sie gemeinsam aus.", "Nach jeder Runde: Was war neu? Was ändert sich? Was sind die neuen 3 großen Fragen?", "Notizen nützen nur, wenn ihr sie anschaut."],
probier: "Plane eine 30-minütige Auswertungsrunde nach deinen nächsten drei Gesprächen und lade dazu alle ein, die am Projekt beteiligt sind."
},
{
titel: "Warnsignale und Fazit", kap: "Fazit", min: 5,
kurz: "Woran du merkst, dass ein Gespräch schiefläuft, und alles Wichtige auf einer Seite.",
inhalt: `
<h4>Warnsignale: Du machst etwas falsch, wenn …</h4>
<ul>
<li>du mehr redest als dein Gegenüber.</li>
<li>die Person dich oder deine Idee lobt.</li>
<li>du deine Idee vorgestellt hast und nicht weißt, wie es weitergeht.</li>
<li>du keine Notizen hast.</li>
<li>du die Notizen nicht mit dem Team besprochen hast.</li>
<li>eine überraschende Antwort nichts an deinen Plänen geändert hat.</li>
<li>du vor keiner deiner Fragen Angst hattest.</li>
<li>du nicht genau weißt, auf welche Art von Kunde du dich konzentrierst.</li>
</ul>
<h4>Das Buch in fünf Sätzen</h4>
<ol class="schritte">
<li>Sprich über ihr Leben, nicht über deine Idee.</li>
<li>Frag nach konkreter Vergangenheit, nicht nach Meinungen über die Zukunft.</li>
<li>Ignoriere Komplimente, verankere Fluff, grab unter Ideen.</li>
<li>Bitte um Commitment in Zeit, Reputation oder Geld, damit du weißt, woran du bist.</li>
<li>Wähle ein enges Kundensegment und lerne als Team in einem festen Prozess.</li>
</ol>
<div class="tipp">Im Bereich <b>Nachschlagen</b> findest du alle <b>Faustregeln</b> des Buchs als Spickzettel. Im Quizbereich kannst du dein Wissen testen und mit dem <b>Fragen-Trainer</b> üben, gute von schlechten Fragen zu unterscheiden.</div>
<p>Das Buch selbst ist kurz (rund 130 Seiten) und voller Beispiele und Dialoge. Wenn dir diese Zusammenfassung geholfen hat, lohnt es sich, es zum Nachschlagen griffbereit zu haben.</p>`,
merke: ["Mehr reden als zuhören, Lob, keine Notizen und keine Angst vor Fragen sind Warnsignale.", "Überraschungen müssen Pläne verändern, sonst hörst du nicht zu.", "Kern des Buchs: über ihr Leben reden, Vergangenheit statt Zukunft, Commitment statt Komplimente, enges Segment, Team-Prozess."],
probier: "Führ diese Woche ein einziges Gespräch nach dem Mom Test. Danach geh die Warnsignale durch: Welche haben zugetroffen?"
}
]
};

const GLOSSAR = [
  ["Mom Test", "Eine Frage besteht ihn, wenn selbst jemand, der dich schonen will (wie deine Mutter), dich nicht anlügen kann, weil sie nach Fakten statt Meinungen fragt."],
  ["Falsches Positiv", "Scheinbare Bestätigung, z. B. Lob für deine Idee, die dich in die falsche Richtung laufen lässt."],
  ["Kompliment", "Lob für dich oder deine Idee. Kostet nichts und ist deshalb als Information wertlos."],
  ["Fluff", "Vage Aussagen: Verallgemeinerungen („normalerweise“), Zukunftsversprechen („ich würde“) und Hypothesen („ich könnte“)."],
  ["Verankern", "Fluff auf eine konkrete Situation in der Vergangenheit zurückführen: „Wann war das zuletzt?“"],
  ["Pitch-Modus", "Du verkaufst deine Idee statt zuzuhören. Dein Gegenüber wird dann höflich statt ehrlich."],
  ["Pathos-Problem", "Wenn du zeigst, wie viel dir die Idee bedeutet, fühlt sich dein Gegenüber verpflichtet, dich zu schonen."],
  ["Look before you zoom", "Erst prüfen, ob ein Problem überhaupt wichtig ist, bevor du dich darauf konzentrierst."],
  ["3 große Fragen", "Die drei wichtigsten Dinge, die du in der aktuellen Gesprächsrunde lernen musst."],
  ["Marktrisiko / Produktrisiko", "Marktrisiko: Wollen die Leute das? (klärbar durch Gespräche) Produktrisiko: Können wir es bauen und verbreiten? (klärbar durch Bauen)"],
  ["Commitment", "Die Person gibt etwas Wertvolles auf: Zeit, Reputation oder Geld."],
  ["Fortschritt (Advancement)", "Die Person geht einen konkreten Schritt weiter Richtung Kauf, z. B. ein Folgetermin mit dem Entscheider."],
  ["Zombie-Lead", "Ein Kontakt, der nie Nein und nie Ja sagt. Fühlt sich nach Fortschritt an, ist aber keiner."],
  ["Early Evangelist", "Früher Kunde, der das Problem hat, davon weiß, Budget hat und schon eine Behelfslösung nutzt."],
  ["Behelfslösung (Workaround)", "Was Menschen heute tun, um ein Problem zu umgehen, z. B. Tabellen, Skripte, Zettel. Starkes Signal für echten Bedarf."],
  ["Vision, Framing, Weakness, Pedestal, Ask", "Fünfteilige Struktur für eine Gesprächsanfrage: Ziel, Stand, Wissenslücke, Wertschätzung, konkrete Bitte."],
  ["Kunden-Slicing", "Eine breite Zielgruppe mit gezielten Fragen schrittweise auf ein konkretes Segment eingrenzen."],
  ["Wer-Wo-Paar", "Ein Kundensegment, bei dem du weißt, wer die Kunden sind und wo du sie findest."],
  ["Lern-Engpass", "Nur eine Person im Team spricht mit Kunden. Alle anderen müssen ihr glauben."]
];
