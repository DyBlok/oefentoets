window.extraQuestionData = [
  {
    "question": "Wat is het primaire doel van een Risk Register binnen een organisatie?",
    "options": [
      "Het automatisch blokkeren van alle gedetecteerde netwerkaanvallen.",
      "Het centraal documenteren, volgen en beheren van geïdentificeerde risico's, hun impact en de verantwoordelijke eigenaren.",
      "Het vervangen van het Business Continuity Plan bij een natuurramp.",
      "Het vastleggen van de salarissen van het beveiligingspersoneel."
    ],
    "answer": [
      1
    ],
    "explanation": "Een risk register is het centrale overzicht waarin risico's, hun impact, status en eigenaar worden vastgelegd. Het helpt de organisatie risico's te volgen en passende acties te beheren."
  },
  {
    "question": "Wat wordt bedoeld met de 'Risk Appetite' (risicobereidheid) van een organisatie?",
    "options": [
      "Het totale budget dat beschikbaar is voor de aanschaf van firewalls.",
      "De maximale hoeveelheid en het type risico dat een organisatie bereid is te accepteren om haar doelstellingen te behalen.",
      "De snelheid waarmee een hacker een netwerk kan binnendringen.",
      "Het aantal verplichte beveiligingsaudits per kalenderjaar."
    ],
    "answer": [
      1
    ],
    "explanation": "Risk appetite beschrijft hoeveel en welk soort risico de organisatie bereid is te aanvaarden bij het nastreven van haar doelen. Het is een grens voor besluitvorming, geen budget of technische snelheid."
  },
  {
    "question": "Welk instrument wordt gebruikt als vroegtijdig waarschuwingssignaal om aan te geven dat de risicoblootstelling van een organisatie toeneemt?",
    "options": [
      "Een Service Level Agreement (SLA)",
      "Een Key Risk Indicator (KRI)",
      "Een Underpinning Contract (UC)",
      "Een Discretionary Access Control List (DACL)"
    ],
    "answer": [
      1
    ],
    "explanation": "Een KRI (Key Risk Indicator) volgt signalen die kunnen wijzen op een toenemende risicoblootstelling. Daarmee kan de organisatie ingrijpen voordat het risico zich als incident voordoet."
  },
  {
    "question": "Wat is het belangrijkste verschil tussen een Business Continuity Plan (BCP) en een Disaster Recovery Plan (DRP)?",
    "options": [
      "Een BCP richt zich uitsluitend op het herstellen van servers, terwijl een DRP gaat over personeelszaken.",
      "Een BCP zorgt ervoor dat kritieke bedrijfsprocessen tijdens en na een verstoring blijven doordraaien, terwijl een DRP zich specifiek richt op het herstel van de IT-infrastructuur.",
      "Een DRP is wettelijk verplicht voor alle bedrijven, een BCP is altijd vrijwillig.",
      "Er is geen verschil; beide termen betekenen exact hetzelfde."
    ],
    "answer": [
      1
    ],
    "explanation": "Een BCP houdt kritieke bedrijfsactiviteiten gaande tijdens en na verstoringen. Een DRP beschrijft vooral hoe IT-systemen en infrastructuur worden hersteld."
  },
  {
    "question": "Wat beschrijft de Recovery Time Objective (RTO) het beste?",
    "options": [
      "De maximale hoeveelheid data die verloren mag gaan tijdens een storing.",
      "De maximale acceptabele tijd waarbinnen een systeem of bedrijfsproces na een verstoring weer operationeel moet zijn.",
      "De tijd die nodig is om een volledige back-up naar de cloud te uploaden.",
      "De periode tussen twee geplande penetratietesten."
    ],
    "answer": [
      1
    ],
    "explanation": "RTO is de maximale hersteltijd die acceptabel is na een verstoring. De maximaal toelaatbare hoeveelheid gegevensverlies wordt door RPO beschreven."
  },
  {
    "question": "Wat is een belangrijk nadeel van een incrementele back-up ten opzichte van een differentiële back-up tijdens het herstelproces (restore)?",
    "options": [
      "Incrementele back-ups nemen veel meer opslagruimte in beslag dan volledige back-ups.",
      "Voor herstel zijn zowel de laatste volledige back-up als alle daaropvolgende incrementele back-ups in exacte volgorde nodig.",
      "Een incrementele back-up kan alleen worden opgeslagen op magnetische tapes.",
      "Incrementele back-ups versleutelen de data niet tijdens de overdracht."
    ],
    "answer": [
      1
    ],
    "explanation": "Voor herstel uit incrementele back-ups is de laatste volledige back-up plus elke latere incrementele back-up nodig, in de juiste volgorde. Als een schakel ontbreekt, kan herstel mislukken."
  },
  {
    "question": "Wat is het voornaamste doel van een 'Table-top exercise' (papieren oefening) binnen bedrijfscontinuïteit?",
    "options": [
      "Het fysiek uitschakelen van de hoofdstroom in het primaire datacenter om de noodstroom te testen.",
      "Het in een overlegsetting doorlopen en testen van incidentrespons- en herstelprocedures met sleutelfiguren zonder productieomgevingen te verstoren.",
      "Het automatiseren van patchmanagement op Windows-servers.",
      "Het onderhandelen over de prijs van een nieuw cloudcontract."
    ],
    "answer": [
      1
    ],
    "explanation": "Een table-top exercise is een begeleide bespreking waarin betrokkenen procedures en rollen doorlopen. Zo kunnen hiaten worden ontdekt zonder een productieomgeving stil te leggen."
  },
  {
    "question": "Welke failover-configuratie biedt de hoogste beschikbaarheid (High Availability) omdat alle servers gelijktijdig verkeer verwerken en bij uitval direct elkaars taken overnemen?",
    "options": [
      "Cold standby",
      "Actief-passief",
      "Actief-actief",
      "Handmatige herstart"
    ],
    "answer": [
      2
    ],
    "explanation": "Bij actief-actief verwerken meerdere servers tegelijk verkeer. Als één server uitvalt, kunnen de andere actieve servers het werk overnemen, wat hoge beschikbaarheid geeft."
  },
  {
    "question": "Welke functie van het NIST Cybersecurity Framework (CSF) richt zich op het in kaart brengen van bedrijfsmiddelen, systemen, data en bijbehorende risico's?",
    "options": [
      "Identificeren (Identify)",
      "Beschermen (Protect)",
      "Detecteren (Detect)",
      "Reageren (Respond)"
    ],
    "answer": [
      0
    ],
    "explanation": "Identify (Identificeren) brengt bedrijfsmiddelen, systemen, gegevens en risico's in beeld. Dat overzicht vormt de basis voor passende beveiligingsmaatregelen."
  },
  {
    "question": "Welke functie binnen het NIST Cybersecurity Framework (CSF) omvat activiteiten zoals het uitvoeren van een incidentresponsplan en het beperken van de schade tijdens een actieve aanval?",
    "options": [
      "Identificeren (Identify)",
      "Beschermen (Protect)",
      "Reageren (Respond)",
      "Herstellen (Recover)"
    ],
    "answer": [
      2
    ],
    "explanation": "Respond (Reageren) omvat acties tijdens een incident, zoals het uitvoeren van responsplannen, beperken van gevolgen en coördineren van de aanpak."
  },
  {
    "question": "Wat is het doel van een Request for Proposal (RFP) in het inkoopproces (procurement)?",
    "options": [
      "Het direct opzeggen van een bestaand contract met een leverancier.",
      "Het uitnodigen van potentiële leveranciers om een gedetailleerd voorstel en prijsopgave in te dienen voor een specifieke behoefte of oplossing.",
      "Het uitvoeren van een technische penetratietest op de software van een leverancier.",
      "Het vastleggen van interne afspraken tussen twee IT-afdelingen."
    ],
    "answer": [
      1
    ],
    "explanation": "Een RFP beschrijft een behoefte en vraagt potentiële leveranciers om een voorstel en prijsopgave. De organisatie kan zo oplossingen en aanbiedingen vergelijken."
  },
  {
    "question": "Wat regelt een Service Level Agreement (SLA) tussen een klant en een externe IT-leverancier?",
    "options": [
      "Uitsluitend de boetes die de klant moet betalen bij te late betaling van facturen.",
      "De meetbare afspraken over het verwachte dienstverleningsniveau, zoals beschikbaarheid (uptime), responstijden en oplostijden.",
      "De interne werkroosters van de systeembeheerders van de klant.",
      "De broncode van de geleverde applicatie."
    ],
    "answer": [
      1
    ],
    "explanation": "Een SLA legt meetbare serviceafspraken vast, bijvoorbeeld beschikbaarheid en responstijden. Daardoor kunnen klant en leverancier prestaties toetsen aan dezelfde normen."
  },
  {
    "question": "Waarom is een 'Right of Audit'-clausule belangrijk in een contract met een kritieke IT- of cloudleverancier?",
    "options": [
      "Het geeft de leverancier het recht om op elk moment de prijzen met 20% te verhogen.",
      "Het geeft de klant (of een onafhankelijke auditor) het recht om te controleren of de leverancier zich houdt aan de afgesproken beveiligings- en complianceregels.",
      "Het verplicht de leverancier om gratis nieuwe hardware te leveren bij een storing.",
      "Het voorkomt dat de klant ooit kan overstappen naar een andere aanbieder."
    ],
    "answer": [
      1
    ],
    "explanation": "Een right-of-audit-clausule geeft de klant of auditor een afgesproken mogelijkheid om naleving van beveiligings- en compliance-eisen te controleren."
  },
  {
    "question": "Wat wordt bedoeld met 'Vendor Lock-in' bij het inkopen van IT- of clouddiensten?",
    "options": [
      "Het fysiek afsluiten van de serverruimte zodat leveranciers er niet bij kunnen.",
      "Een situatie waarin een klant zo afhankelijk is geworden van de technologie of formaten van één leverancier dat overstappen naar een andere aanbieder extreem kostbaar of complex is.",
      "Een contractvorm waarbij meerdere leveranciers samen verantwoordelijk zijn voor één dienst.",
      "Het verplichten van twee-factor-authenticatie voor alle externe leveranciers."
    ],
    "answer": [
      1
    ],
    "explanation": "Vendor lock-in ontstaat wanneer afhankelijkheid van een leverancier overstappen kostbaar of ingewikkeld maakt, bijvoorbeeld door propriëtaire technologie of dataformaten."
  },
  {
    "question": "Wat is het belangrijkste verschil tussen 'Outtasking' en volledige 'Outsourcing'?",
    "options": [
      "Bij outtasking wordt de gehele IT-afdeling overgedragen, bij outsourcing slechts één kleine taak.",
      "Bij outtasking wordt een specifieke, afgebakende taak uitbesteed terwijl de klant de regie en verantwoordelijkheid voor het proces houdt; bij outsourcing wordt een heel proces of functie overgedragen.",
      "Outtasking mag alleen plaatsvinden buiten Europa (offshoring).",
      "Outsourcing vereist geen schriftelijk contract."
    ],
    "answer": [
      1
    ],
    "explanation": "Outtasking besteedt een afgebakende taak uit terwijl de klant de regie over het proces houdt. Outsourcing draagt doorgaans een groter proces of functie over."
  },
  {
    "question": "Welk voordeel biedt 'Nearshoring' doorgaans ten opzichte van 'Offshoring'?",
    "options": [
      "Het is altijd goedkoper dan elke andere vorm van dienstverlening.",
      "Kleiner tijdzoneverschil en minder culturele of taalbarrières door geografische nabijheid.",
      "Er gelden geen privacywetten zoals de AVG/GDPR.",
      "De klant hoeft geen SLA's meer op te stellen."
    ],
    "answer": [
      1
    ],
    "explanation": "Nearshoring betekent diensten inkopen in een relatief nabij land. Nabijheid kan tijdzoneverschillen en taal- of cultuurbarrières verkleinen, al is het niet automatisch goedkoper."
  },
  {
    "question": "Wat is een belangrijk aandachtspunt bij het beëindigen van een contract met een cloudleverancier (exit-strategie)?",
    "options": [
      "Het vernietigen van alle lokale computers van de eigen medewerkers.",
      "Het tijdig en in een bruikbaar formaat terugkrijgen van alle bedrijfsdata en het aantoonbaar laten verwijderen van deze data bij de leverancier.",
      "Het overdragen van de intellectuele eigendomsrechten van de klant aan de leverancier.",
      "Het uitschakelen van alle firewalls tijdens de migratie."
    ],
    "answer": [
      1
    ],
    "explanation": "Een goede exit-strategie regelt dat de klant data tijdig in bruikbare vorm terugkrijgt en dat resterende kopieën aantoonbaar worden verwijderd."
  },
  {
    "question": "Welk Windows-onderdeel is verantwoordelijk voor het starten, stoppen en beheren van alle Windows-services op de achtergrond?",
    "options": [
      "Windows Defender Firewall",
      "Service Control Manager (SCM)",
      "Local Security Authority Subsystem Service (LSASS)",
      "Task Scheduler"
    ],
    "answer": [
      1
    ],
    "explanation": "De Service Control Manager (SCM) beheert Windows-services en voert opdrachten uit om services te starten, stoppen en configureren."
  },
  {
    "question": "Wat betekent het als een Windows-service is geconfigureerd met het type `WIN32_OWN_PROCESS`?",
    "options": [
      "De service draait uitsluitend in de kernel-modus van het besturingssysteem.",
      "De service draait in zijn eigen, geïsoleerde proces (`svchost.exe` of een eigen `.exe`) dat niet wordt gedeeld met andere services.",
      "De service kan alleen worden gestart door de gebruiker die op dat moment is ingelogd.",
      "De service wordt automatisch gedeeld tussen meerdere computers in het netwerk."
    ],
    "answer": [
      1
    ],
    "explanation": "WIN32_OWN_PROCESS betekent dat een service in een eigen proces draait in plaats van een proces te delen met andere services. Dat geeft procesisolatie."
  },
  {
    "question": "Wat is het veiligheidsrisico van een 'Unquoted Service Path' (een servicepad met spaties dat niet tussen aanhalingstekens staat) in Windows?",
    "options": [
      "De service kan niet meer automatisch opstarten bij een reboot.",
      "Een aanvaller met schrijfrechten in een bovenliggende map kan een kwaadaardig uitvoerbaar bestand plaatsen dat door Windows met de hogere rechten van de service wordt gestart.",
      "Het netwerkverkeer van de service wordt onversleuteld verzonden.",
      "Het wachtwoord van het service-account wordt zichtbaar in Taakbeheer."
    ],
    "answer": [
      1
    ],
    "explanation": "Bij een niet-afgesloten servicepad met spaties kan Windows een verkeerd pad proberen. Als een aanvaller in een eerdere map een uitvoerbaar bestand kan plaatsen, kan dat met de rechten van de service starten."
  },
  {
    "question": "Welk ingebouwd Windows-account heeft de hoogste lokale systeemrechten (zelfs hoger dan een lokale Administrator) en wordt gebruikt voor kritieke besturingssysteemprocessen?",
    "options": [
      "LOCAL SERVICE",
      "NETWORK SERVICE",
      "LocalSystem (NT AUTHORITY\\SYSTEM)",
      "Guest"
    ],
    "answer": [
      2
    ],
    "explanation": "LocalSystem, ook NT AUTHORITY\\SYSTEM, is een ingebouwd Windows-account met zeer ruime lokale systeemrechten en wordt gebruikt door kritieke processen."
  },
  {
    "question": "Welk commando gebruik je in de Windows Command Prompt om een bestaande service handmatig te starten via de Service Control Manager?",
    "options": [
      "`sc config [servicenaam] start= auto`",
      "`sc start [servicenaam]`",
      "`icacls [servicenaam] /enable`",
      "`wmic service delete [servicenaam]`"
    ],
    "answer": [
      1
    ],
    "explanation": "`sc start [servicenaam]` vraagt de Service Control Manager om de genoemde bestaande service te starten. `sc config` wijzigt configuratie, zoals het opstarttype."
  },
  {
    "question": "In welke Windows-registersleutel (Registry key) worden de configuratie-instellingen van geïnstalleerde services opgeslagen?",
    "options": [
      "`HKEY_CURRENT_USER\\Software\\Microsoft\\Windows`",
      "`HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Services`",
      "`HKEY_CLASSES_ROOT\\SystemFileAssociations`",
      "`HKEY_USERS\\.DEFAULT\\Control Panel`"
    ],
    "answer": [
      1
    ],
    "explanation": "Windows bewaart de configuratie van services onder `HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Services`. Daar staan onder meer starttype en uitvoerpad."
  },
  {
    "question": "Waaruit bestaat een Access Control List (ACL) in Windows, en wat doet een Access Control Entry (ACE)?",
    "options": [
      "Een ACL is een wachtwoordlijst; een ACE is een versleutelingssleutel.",
      "Een ACL is een lijst met beveiligingsregels voor een object, en elke ACE binnen die lijst specificeert de specifieke rechten (toestaan of weigeren) voor één gebruiker of groep.",
      "Een ACL beheert alleen firewallpoorten; een ACE beheert DNS-verzoeken.",
      "Een ACL wordt alleen gebruikt in Linux; een ACE alleen in Windows."
    ],
    "answer": [
      1
    ],
    "explanation": "Een ACL is de lijst met toegangsregels voor een object. Elke ACE is één regel die aangeeft welke rechten voor een gebruiker of groep worden toegestaan of geweigerd."
  },
  {
    "question": "Welk toegangscontrolemodel wijst toegangsrechten toe op basis van de functie of rol van een gebruiker binnen de organisatie (bijvoorbeeld 'HR-medewerker' of 'Systeembeheerder')?",
    "options": [
      "Discretionary Access Control (DAC)",
      "Mandatory Access Control (MAC)",
      "Role-Based Access Control (RBAC)",
      "Attribute-Based Access Control (ABAC)"
    ],
    "answer": [
      2
    ],
    "explanation": "RBAC koppelt rechten aan rollen binnen de organisatie. Gebruikers krijgen toegang doordat ze een passende rol hebben, zoals HR-medewerker of systeembeheerder."
  },
  {
    "question": "Wat is kenmerkend voor Mandatory Access Control (MAC)?",
    "options": [
      "Elke bestands-eigenaar mag zelf bepalen wie zijn bestanden mag lezen.",
      "Toegang wordt strikt bepaald door een centraal beveiligingsbeleid op basis van classificatielabels (bijv. Vertrouwelijk, Geheim), zonder dat gebruikers dit zelf kunnen wijzigen.",
      "Toegang is alleen gebaseerd op het IP-adres van de gebruiker.",
      "Alle gebruikers hebben standaard volledige beheerdersrechten."
    ],
    "answer": [
      1
    ],
    "explanation": "MAC gebruikt een centraal beleid en classificatielabels om toegang te bepalen. Een individuele eigenaar kan die regels niet naar eigen inzicht aanpassen."
  },
  {
    "question": "Wat is het doel van het 'Principle of Least Privilege' (principe van minimale rechten)?",
    "options": [
      "Gebruikers zoveel mogelijk rechten geven zodat de servicedesk minder tickets krijgt.",
      "Gebruikers en processen uitsluitend de minimale rechten geven die strikt noodzakelijk zijn om hun specifieke taak uit te voeren.",
      "Alle wachtwoorden elke week automatisch resetten.",
      "Alleen beheerders toegang geven tot het internet."
    ],
    "answer": [
      1
    ],
    "explanation": "Least Privilege beperkt gebruikers en processen tot de rechten die nodig zijn voor hun taak. Dat verkleint de schade als een account wordt misbruikt."
  },
  {
    "question": "Wat is in Active Directory het verschil tussen een Security Identifier (SID) en de gebruikersnaam van een account?",
    "options": [
      "De gebruikersnaam is uniek en verandert nooit, terwijl de SID elke dag wijzigt.",
      "De SID is een unieke, onveranderlijke numerieke identificatie die Windows intern gebruikt voor rechtenbeheer, zelfs als de gebruikersnaam wordt gewijzigd.",
      "Een SID wordt alleen gebruikt voor printers, niet voor gebruikersaccounts.",
      "Er is geen verschil; beide worden als platte tekst opgeslagen in de ACL."
    ],
    "answer": [
      1
    ],
    "explanation": "Een SID is de interne unieke identificatie die Windows voor een account gebruikt bij toegangscontrole. Een gebruikersnaam kan veranderen terwijl de SID gelijk blijft."
  },
  {
    "question": "Welke aanvalstechniek richt zich op het opvragen van TGS-tickets (Ticket Granting Service) voor Active Directory-accounts met een Service Principal Name (SPN), om deze vervolgens offline te kraken?",
    "options": [
      "Pass-the-Hash",
      "Kerberoasting",
      "ARP Spoofing",
      "SQL Injection"
    ],
    "answer": [
      1
    ],
    "explanation": "Kerberoasting vraagt service tickets aan voor accounts met een SPN en probeert de ticketgegevens offline te kraken om het servicewachtwoord te achterhalen."
  },
  {
    "question": "Waarom proberen aanvallers bij 'Password Spraying' één of enkele veelvoorkomende wachtwoorden uit op heel veel verschillende gebruikersaccounts, in plaats van veel wachtwoorden op één account?",
    "options": [
      "Omdat één account maar één wachtwoord tegelijk kan hebben.",
      "Om te voorkomen dat individuele accounts worden vergrendeld door het account-lockoutbeleid (brute-force bescherming).",
      "Omdat password spraying alleen werkt op Linux-servers.",
      "Omdat het sneller is om alle wachtwoorden uit het geheugen van de firewall te lezen."
    ],
    "answer": [
      1
    ],
    "explanation": "Password spraying probeert een klein aantal veelgebruikte wachtwoorden bij veel accounts. Dat verkleint de kans dat één account door herhaalde pogingen wordt vergrendeld."
  },
  {
    "question": "Welke rol vervult de Identity Provider (IdP) binnen Federated Identity Management (zoals bij SAML of OpenID Connect)?",
    "options": [
      "Het opslaan van alle bedrijfsdocumenten in de cloud.",
      "Het verifiëren van de identiteit van de gebruiker en het afgeven van een betrouwbaar authenticatietoken aan de Service Provider (applicatie).",
      "Het blokkeren van spam in de mailbox van de gebruiker.",
      "Het beheren van de fysieke toegangspasjes voor het kantoorgebouw."
    ],
    "answer": [
      1
    ],
    "explanation": "De IdP verifieert de gebruiker en geeft een token of assertion uit waarmee een gekoppelde applicatie de authenticatie kan vertrouwen. De applicatie blijft zelf bepalen welke acties zijn toegestaan."
  },
  {
    "question": "Wat is het primaire doel van het OAuth 2.0-protocol?",
    "options": [
      "Het versleutelen van harde schijven op laptops.",
      "Gedelegeerde autorisatie: een applicatie beperkte toegang geven tot bronnen van een gebruiker bij een andere dienst zonder dat het wachtwoord hoeft te worden gedeeld.",
      "Het vervangen van DNS-servers binnen een bedrijfsnetwerk.",
      "Het automatisch aanmaken van back-ups van Active Directory."
    ],
    "answer": [
      1
    ],
    "explanation": "OAuth 2.0 maakt gedelegeerde autorisatie mogelijk: een applicatie kan beperkte toegang tot bronnen krijgen zonder het wachtwoord van de gebruiker te ontvangen."
  },
  {
    "question": "Wat is het belangrijkste verschil tussen hacktivisten en statelijke actoren (nation-state actors)?",
    "options": [
      "Hacktivisten gebruiken altijd ransomware, statelijke actoren nooit.",
      "Hacktivisten worden gedreven door ideologische, politieke of maatschappelijke motieven, terwijl statelijke actoren opereren in opdracht van een overheid voor spionage, sabotage of geopolitiek gewin.",
      "Statelijke actoren werken alleen overdag, hacktivisten alleen 's nachts.",
      "Hacktivisten beschikken over onbeperkte overheidsbudgetten en zero-day exploits."
    ],
    "answer": [
      1
    ],
    "explanation": "Hacktivisten handelen vooral vanuit ideologische of politieke motieven. Statelijke actoren zijn verbonden aan of werken voor een overheid en kunnen spionage, sabotage of geopolitieke doelen nastreven."
  },
  {
    "question": "Wat houdt 'Double Extortion' (dubbele afpersing) bij een moderne ransomware-aanval in?",
    "options": [
      "De aanvaller vraagt twee keer hetzelfde bedrag in verschillende cryptovaluta.",
      "De aanvaller versleutelt niet alleen de systemen van het slachtoffer, maar steelt ook gevoelige data en dreigt deze openbaar te maken als er niet wordt betaald.",
      "De aanvaller valt tegelijkertijd het hoofdkantoor en alle leveranciers aan.",
      "De aanvaller installeert twee verschillende antivirusprogramma's op de server."
    ],
    "answer": [
      1
    ],
    "explanation": "Double extortion combineert versleuteling met datadiefstal en dreiging tot publicatie. Herstel van systemen alleen neemt het risico van openbaarmaking dus niet weg."
  },
  {
    "question": "Wat is een 'Zero-Day' kwetsbaarheid?",
    "options": [
      "Een beveiligingslek dat al jaren bekend is maar nog niet is gepatcht door de beheerder.",
      "Een kwetsbaarheid in software die bij de leverancier nog onbekend is, waardoor er op het moment van ontdekking of misbruik nog geen officiële patch beschikbaar is.",
      "Een aanval die precies om middernacht (00:00 uur) begint.",
      "Een virus dat zichzelf na nul dagen automatisch verwijdert."
    ],
    "answer": [
      1
    ],
    "explanation": "Een zero-day is een kwetsbaarheid waarvoor op het moment van gebruik nog geen officiële oplossing beschikbaar is, vaak omdat de leverancier nog geen patch heeft uitgebracht."
  },
  {
    "question": "Wat is het kenmerk van een 'Living off the Land' (LotL) aanvalstechniek?",
    "options": [
      "De aanvaller installeert een compleet nieuw besturingssysteem op de server.",
      "De aanvaller gebruikt legitieme, reeds aanwezige systeemtools (zoals PowerShell, WMIC of PsExec) om onopgemerkt te blijven voor traditionele antivirussoftware.",
      "De aanvaller richt zich uitsluitend op agrarische bedrijven.",
      "De aanvaller breekt fysiek in bij het datacenter om een USB-stick te plaatsen."
    ],
    "answer": [
      1
    ],
    "explanation": "Living off the Land gebruikt al aanwezige, legitieme systeemtools voor aanvallersactiviteiten. Daardoor kan gedrag lijken op normaal beheer en traditionele detectie ontwijken."
  },
  {
    "question": "Waarom vormen 'Insider Threats' (interne dreigingen) een bijzonder risico voor organisaties?",
    "options": [
      "Omdat interne medewerkers altijd kwade bedoelingen hebben.",
      "Omdat medewerkers (of hun gecompromitteerde accounts) al legitieme toegang hebben tot interne systemen en beveiligingsmaatregelen aan de buitenrand omzeilen.",
      "Omdat interne dreigingen nooit worden vastgelegd in logbestanden.",
      "Omdat externe firewalls alleen uitgaand verkeer controleren."
    ],
    "answer": [
      1
    ],
    "explanation": "Insiders of overgenomen interne accounts hebben al legitieme toegang. Daardoor kunnen ze beveiligingsmaatregelen aan de netwerkgrens passeren en gevoelige systemen bereiken."
  },
  {
    "question": "Waarom verschilt de prioriteitstelling in de CIA-triade (Beschikbaarheid, Integriteit, Vertrouwelijkheid) tussen IT- en OT-omgevingen?",
    "options": [
      "In OT staat Vertrouwelijkheid altijd op nummer één, gevolgd door Beschikbaarheid.",
      "In OT (industriële controlesystemen) staat Beschikbaarheid en veiligheid van fysieke processen bovenaan, omdat uitval of verstoring directe fysieke schade of gevaar voor mensenlevens kan veroorzaken.",
      "In IT is Beschikbaarheid volledig onbelangrijk.",
      "OT-systemen maken nooit gebruik van netwerkverbindingen."
    ],
    "answer": [
      1
    ],
    "explanation": "In OT kan uitval of een onjuiste wijziging fysieke processen beïnvloeden en mensen of apparatuur in gevaar brengen. Daarom wegen beschikbaarheid en veiligheid vaak zeer zwaar."
  },
  {
    "question": "Waarom is het vaak lastig om direct beveiligingspatches te installeren op Operational Technology (OT)-systemen, zoals PLC's in een fabriek?",
    "options": [
      "Omdat OT-systemen geen besturingssysteem of firmware hebben.",
      "Omdat een herstart of ongeteste patch een continu fysiek productieproces kan stilleggen of ontregelen, en systemen vaak gecertificeerd zijn in een specifieke configuratie.",
      "Omdat leveranciers van OT-apparatuur nooit updates uitbrengen.",
      "Omdat OT-systemen alleen met ponskaarten werken."
    ],
    "answer": [
      1
    ],
    "explanation": "OT-patches moeten zorgvuldig worden getest omdat herstarts of incompatibiliteit een continu proces kunnen stilleggen. Certificering en beperkte onderhoudsvensters maken snelle updates lastig."
  },
  {
    "question": "Wat is het doel van het 'Purdue-model' (Purdue Enterprise Reference Architecture) bij de beveiliging van industriële netwerken?",
    "options": [
      "Het berekenen van de jaarlijkse afschrijvingskosten van servers.",
      "Het opdelen van IT- en OT-netwerken in gestructureerde hiërarchische lagen (levels) met strikte netwerksegmentatie en een DMZ tussen het kantoornetwerk en de productieomgeving.",
      "Het trainen van AI-modellen voor gezichtsherkenning.",
      "Het opstellen van marketingplannen voor cloudproviders."
    ],
    "answer": [
      1
    ],
    "explanation": "Het Purdue-model ordent industriële omgevingen in lagen en ondersteunt scheiding tussen bedrijfs-IT en productie-OT. Een gecontroleerde DMZ beperkt directe verbindingen tussen die zones."
  },
  {
    "question": "Wat is het hoofddoel van de Europese DORA-verordening (Digital Operational Resilience Act)?",
    "options": [
      "Het reguleren van het gebruik van drones door webwinkels.",
      "Het versterken van de digitale operationele weerbaarheid van de financiële sector (banken, verzekeraars) en het stellen van strikte eisen aan ICT-risicobeheer en derde partijen.",
      "Het verbieden van alle open-source software binnen de Europese Unie.",
      "Het vaststellen van minimumtarieven voor internetabonnementen."
    ],
    "answer": [
      1
    ],
    "explanation": "DORA stelt eisen aan digitale operationele weerbaarheid in de financiële sector, waaronder ICT-risicobeheer, incidentafhandeling, tests en beheersing van derde partijen."
  },
  {
    "question": "Welke rol speelt een ISAC (Information Sharing and Analysis Center) in de cybersecurity-keten?",
    "options": [
      "Het uitdelen van boetes aan bedrijven die een datalek hebben.",
      "Een vertrouwd samenwerkingsverband waarin organisaties uit dezelfde sector (bijv. zorg, energie of financiën) dreigingsinformatie, kwetsbaarheden en best practices met elkaar delen.",
      "Het verkopen van antiviruslicenties aan particulieren.",
      "Het certificeren van nieuwe AI-algoritmen."
    ],
    "answer": [
      1
    ],
    "explanation": "Een ISAC is een vertrouwd samenwerkingsverband waar organisaties binnen een sector dreigingsinformatie en beveiligingsinzichten delen om gezamenlijk weerbaarder te worden."
  },
  {
    "question": "Wat is het verschil tussen tactische/technische CTI en strategische CTI?",
    "options": [
      "Tactische CTI is bedoeld voor de directie, strategische CTI voor de firewall.",
      "Tactische/technische CTI richt zich op concrete indicatoren en aanvalsmethoden (TTPs/IoC's) voor directe detectie en verdediging, terwijl strategische CTI hoog-over trends en risico's duidt voor besluitvorming door het management.",
      "Strategische CTI bevat alleen IP-adressen en bestandshashes.",
      "Tactische CTI wordt maar eens in de vijf jaar opgesteld."
    ],
    "answer": [
      1
    ],
    "explanation": "Tactische of technische CTI levert concrete aanvalsmethoden en indicatoren voor detectie en verdediging. Strategische CTI vat trends en risico's samen voor managementbesluiten."
  },
  {
    "question": "In de 'Pyramid of Pain' (piramide van pijn) wordt weergegeven hoe moeilijk het voor een aanvaller is als een verdediger bepaalde indicatoren blokkeert. Welk niveau veroorzaakt de meeste 'pijn' (verstoring) voor de aanvaller?",
    "options": [
      "Hash-waarden van bestanden",
      "IP-adressen",
      "Domeinnamen",
      "Tactics, Techniques, and Procedures (TTPs)"
    ],
    "answer": [
      3
    ],
    "explanation": "In de Pyramid of Pain zijn TTP's voor aanvallers het moeilijkst te veranderen. Blokkeren van zulke werkwijzen dwingt hen hun aanpak aan te passen en veroorzaakt daarom de meeste verstoring."
  },
  {
    "question": "Welke van de volgende opties is een voorbeeld van een Indicator of Compromise (IoC)?",
    "options": [
      "Een beleidsdocument over thuiswerken.",
      "Een specifieke SHA-256 bestandshash van een bekende malware-variant of een kwaadaardig C2-domein in de netwerklogs.",
      "Een lijst met alle aangeschafte laptops van het afgelopen jaar.",
      "De openingsuren van de servicedesk."
    ],
    "answer": [
      1
    ],
    "explanation": "Een IoC is een concreet spoor van mogelijke compromittering, zoals een bekende malwarehash of kwaadaardig C2-domein. Een beleids- of inventarisdocument is geen aanvalsspoor."
  },
  {
    "question": "Welke stap gaat in de Threat Intelligence Cycle direct vooraf aan de 'Analysis' (analyse)-fase?",
    "options": [
      "Dissemination (verspreiding)",
      "Processing (verwerking en normalisatie van verzamelde ruwe data)",
      "Feedback (terugkoppeling)",
      "Planning & Direction (behoeftebepaling)"
    ],
    "answer": [
      1
    ],
    "explanation": "Verzamelde ruwe informatie wordt eerst verwerkt en genormaliseerd voordat die wordt geanalyseerd. Zo kunnen gegevens uit verschillende bronnen bruikbaar worden vergeleken."
  },
  {
    "question": "Wat is het verschil tussen een 'False Positive' en een 'False Negative' bij beveiligingsdetectie?",
    "options": [
      "Een False Positive is een echte aanval die wordt gemist; een False Negative is een vals alarm.",
      "Een False Positive is een onterechte melding op legitiem gedrag (vals alarm), terwijl een False Negative een daadwerkelijke aanval is die door het detectiesysteem wordt gemist.",
      "Beide termen betekenen dat het detectiesysteem offline is.",
      "Een False Positive komt alleen voor bij firewalls, een False Negative alleen bij antivirus."
    ],
    "answer": [
      1
    ],
    "explanation": "Een false positive is een alarm bij legitiem gedrag; een false negative is een echte aanval die niet wordt gedetecteerd. Dat onderscheid helpt detectiekwaliteit gericht te verbeteren."
  },
  {
    "question": "Wat biedt een Managed Detection and Response (MDR)-dienstverlener aan een organisatie?",
    "options": [
      "Alleen de verkoop van losse hardware-firewalls zonder ondersteuning.",
      "24/7 externe monitoring, dreigingsdetectie, threat hunting en actieve begeleiding of uitvoering bij incidentrespons door gespecialiseerde analisten.",
      "Het volledig overnemen van de financiële boekhouding.",
      "Het bouwen van een nieuwe bedrijfswebsite."
    ],
    "answer": [
      1
    ],
    "explanation": "MDR levert gespecialiseerde monitoring en detectie, vaak 24/7, en kan ook threat hunting en ondersteuning bij incidentrespons bieden."
  },
  {
    "question": "Wat is de kerntaak van Endpoint Detection and Response (EDR)-software op werkstations en servers?",
    "options": [
      "Het reguleren van de kamertemperatuur in het kantoor.",
      "Het continu monitoren van procesactiviteiten, bestandsaanpassingen en netwerkverbindingen op het eindpunt, en het bieden van mogelijkheden om een besmet apparaat direct te isoleren.",
      "Het vervangen van alle switches in het datacenter.",
      "Het automatisch vertalen van e-mails naar het Engels."
    ],
    "answer": [
      1
    ],
    "explanation": "EDR observeert activiteiten op endpoints, zoals processen, bestanden en netwerkverbindingen, en helpt verdachte apparaten te onderzoeken of te isoleren."
  },
  {
    "question": "Hoe ondersteunt een SOAR-platform (Security Orchestration, Automation, and Response) een SOC-team?",
    "options": [
      "Door alle beveiligingsanalisten volledig te vervangen zodat er geen mensen meer nodig zijn.",
      "Door verschillende beveiligingstools te koppelen en repetitieve taken (zoals het verrijken van meldingen of blokkeren van een IP) te automatiseren via gestandaardiseerde playbooks.",
      "Door uitsluitend papieren rapportages uit te printen voor de directie.",
      "Door back-ups te maken van de lokale harde schijven."
    ],
    "answer": [
      1
    ],
    "explanation": "SOAR koppelt beveiligingstools en automatiseert terugkerende SOC-taken via playbooks, zoals meldingen verrijken of een indicator blokkeren."
  },
  {
    "question": "Wat is 'Alert Fatigue' (alarmmoeheid) binnen een Security Operations Center (SOC)?",
    "options": [
      "Het fysiek uitvallen van de beeldschermen in het SOC door oververhitting.",
      "Het verschijnsel waarbij analisten overweldigd raken door een enorme hoeveelheid (vaak onbelangrijke of valse) meldingen, waardoor kritieke echte aanvallen over het hoofd worden gezien.",
      "Een wettelijke verplichte rustpauze van twee uur na elk incident.",
      "Het automatisch uitschakelen van alle detectieregels in het weekend."
    ],
    "answer": [
      1
    ],
    "explanation": "Alert fatigue ontstaat wanneer te veel irrelevante of foutieve meldingen de aandacht van analisten overbelasten. Daardoor kunnen belangrijke echte aanvallen gemist worden."
  },
  {
    "question": "Waarom is tijdsynchronisatie (bijvoorbeeld via NTP) essentieel voor centrale loganalyse in een SIEM?",
    "options": [
      "Zodat medewerkers op tijd naar huis gaan.",
      "Om gebeurtenissen uit verschillende bronnen (firewalls, servers, identity-providers) in de exacte chronologische volgorde te kunnen reconstrueren tijdens een onderzoek.",
      "Omdat logbestanden anders automatisch worden verwijderd na één minuut.",
      "Om de kloksnelheid van de processor te verhogen."
    ],
    "answer": [
      1
    ],
    "explanation": "Gesynchroniseerde klokken zorgen dat loggebeurtenissen uit verschillende systemen chronologisch kunnen worden vergeleken. Dat maakt incidentreconstructie betrouwbaarder."
  },
  {
    "question": "Wat wordt bedoeld met 'Shadow AI' binnen een organisatie?",
    "options": [
      "Een speciaal beveiligd AI-model dat in een afgeschermde testomgeving draait.",
      "Het gebruik van externe AI-tools (zoals publieke chatbots) door medewerkers zonder medeweten, goedkeuring of toezicht van de IT- of securityafdeling, met risico op datalekken.",
      "Een AI-systeem dat alleen 's nachts logbestanden analyseert.",
      "Het gebruik van dark-mode in de gebruikersinterface van een SOC-tool."
    ],
    "answer": [
      1
    ],
    "explanation": "Shadow AI is niet-goedgekeurd gebruik van AI-diensten buiten toezicht van de organisatie. Medewerkers kunnen daarbij onbedoeld vertrouwelijke gegevens delen."
  },
  {
    "question": "Welk risico ontstaat wanneer een AI-detectiemodel lijdt aan 'Data Drift' (verschuiving van onderliggende data)?",
    "options": [
      "De server waarop het model draait raakt fysiek overbelast.",
      "De prestaties en nauwkeurigheid van het model nemen geleidelijk af omdat het normale gedrag of de aanvalspatronen in de praktijk zijn veranderd ten opzichte van de oorspronkelijke trainingsdata.",
      "Het model begint automatisch willekeurige bestanden te verwijderen.",
      "De licentiekosten van het model verdubbelen elke maand."
    ],
    "answer": [
      1
    ],
    "explanation": "Data drift betekent dat de data in de praktijk verandert ten opzichte van de trainingsdata. Daardoor kunnen modelprestaties en nauwkeurigheid achteruitgaan."
  },
  {
    "question": "Wat is een 'Prompt Injection'-aanval bij een Large Language Model (LLM) of AI-assistent?",
    "options": [
      "Het fysiek loskoppelen van de netwerkkabel van de AI-server.",
      "Het invoeren van verborgen of misleidende tekstinstructies om het AI-model zijn oorspronkelijke veiligheidsregels te laten negeren of gevoelige informatie te laten prijsgeven.",
      "Het trainen van een AI-model op te veel verschillende talen tegelijk.",
      "Het versnellen van de reactietijd van een chatbot."
    ],
    "answer": [
      1
    ],
    "explanation": "Prompt injection gebruikt misleidende instructies in invoer of opgehaalde inhoud om een model buiten de bedoelde taak te sturen of beschermde informatie te laten onthullen."
  },
  {
    "question": "Wat houdt 'Data Poisoning' (datavergiftiging) in bij de ontwikkeling of training van machine learning-modellen?",
    "options": [
      "Het per ongeluk verwijderen van de back-up van het AI-model.",
      "Het opzettelijk manipuleren of vervuilen van de trainingsdata door een aanvaller, zodat het model bepaalde kwaadaardige activiteiten later ten onrechte als veilig classificeert.",
      "Het versleutelen van de uitvoer van een AI-systeem.",
      "Het testen van een AI-model met synthetische gegevens."
    ],
    "answer": [
      1
    ],
    "explanation": "Data poisoning manipuleert trainingsdata zodat het model verkeerde patronen leert, bijvoorbeeld kwaadaardige activiteit als veilig te herkennen."
  },
  {
    "question": "Waarom is 'Explainability' (uitlegbaarheid / transparantie) belangrijk wanneer AI wordt ingezet voor triagering of blokkades in een SOC?",
    "options": [
      "Zodat het AI-model zelfstandig juridische contracten kan opstellen.",
      "Zodat analisten kunnen begrijpen en verifiëren welke factoren tot een bepaalde risicoscore of aanbeveling hebben geleid, en niet blind hoeven te varen op een 'black box'.",
      "Omdat wetgeving verbiedt dat AI-modellen wiskundige formules gebruiken.",
      "Zodat eindgebruikers zelf de drempelwaarden van het SOC kunnen aanpassen."
    ],
    "answer": [
      1
    ],
    "explanation": "Explainability helpt analisten begrijpen welke factoren een score of aanbeveling hebben veroorzaakt. Ze kunnen de uitkomst dan controleren in plaats van blind op een black box te vertrouwen."
  },
  {
    "question": "Welke maatregel helpt het meest om te voorkomen dat gevoelige bedrijfsgegevens uitlekken via publieke generatieve AI-diensten?",
    "options": [
      "Het verbieden van alle internetbrowsers op kantoor.",
      "Het combineren van helder beleid (acceptable use), bewustwordingstraining en technische controles (zoals DLP-filters of een goedgekeurde afgeschermde enterprise-AI-omgeving).",
      "Het elke dag handmatig controleren van de browsergeschiedenis van alle medewerkers.",
      "Het uitschakelen van twee-factor-authenticatie voor interne applicaties."
    ],
    "answer": [
      1
    ],
    "explanation": "Beleid en training maken duidelijk wat medewerkers wel en niet mogen invoeren; technische maatregelen zoals DLP of een goedgekeurde afgeschermde omgeving beperken datalekrisico verder."
  },
  {
    "question": "Een organisatie merkt dat een AI-model dat verdachte inlogpogingen beoordeelt veel vaker onterechte waarschuwingen geeft bij medewerkers die vanuit het buitenland reizen, omdat het model vrijwel alleen op kantoorverkeer is getraind. Welke fout in het ontwikkelproces verklaart dit het best?",
    "options": [
      "Het model gebruikt te veel encryptie tijdens de opslag.",
      "Onvoldoende representatieve trainingsdata (bias) waardoor legitieme variaties in gebruikersgedrag als afwijkend worden gezien.",
      "Een ontbrekende Underpinning Contract (UC) met de internetprovider.",
      "Een fout in het `sc config` commando op de domeincontroller."
    ],
    "answer": [
      1
    ],
    "explanation": "Als trainingsdata vooral kantoorverkeer bevat, kent het model legitieme reispatronen onvoldoende. Meer representatieve voorbeelden helpen bias en foutieve waarschuwingen verminderen."
  },
  {
    "question": "Tijdens een incidentonderzoek blijkt dat een aanvaller via een gecompromitteerd service-account met veel te ruime domeinrechten toegang kreeg tot de back-upserver en daar alle herstelpunten heeft gewist. Welke combinatie van maatregelen had dit scenario het meest direct kunnen beperken?",
    "options": [
      "Het gebruik van een Actief-Actief loadbalancer en een Request for Proposal (RFP).",
      "Toepassing van het Principle of Least Privilege op service-accounts in combinatie met onveranderlijke (immutable) of offline off-site back-ups.",
      "Het vaker versturen van kwartaalrapportages over threat intelligence naar de directie.",
      "Het vervangen van SAML door OAuth 2.0 voor de publieke website."
    ],
    "answer": [
      1
    ],
    "explanation": "Least Privilege beperkt wat een gecompromitteerd service-account kan bereiken. Immutable of offline off-site back-ups blijven bovendien beschermd als een aanvaller herstelpunten probeert te wissen."
  }
];
