---
title: "Van een webshop naar een AI-shoppingervaring"
subtitle: "AI-agents in grote organisaties: hoe doe je dat en wat zijn de uitdagingen?"
order: 0
intro: "Met Steijn, de AI-assistent van Albert Heijn, plannen en bestellen klanten hun boodschappen en doen ze ideeën op voor recepten en aanbiedingen. Albert Heijn noemt dat Agentic Shopping, en het wordt een steeds belangrijker kanaal. Onze AI engineer Sjors Engels bouwde in het innovatieteam mee aan Steijn en hielp een team van domeinexperts op gang. Een chatagent ontwikkelen binnen een grote organisatie heeft zijn uitdagingen. Sjors kwam er vier tegen, van cultuur tot techniek."
thumbnail: "/assets/images/albert-heijn-steijn-ai-shopping.jpg"
background: "/assets/images/albert-heijn-steijn-ai-shopping.jpg"
technologies:
  - "ai"
video: "/assets/videos/flock-video-slomo.mp4"
---

<h2 class="h4">1. Van innovatieteam naar de hele organisatie</h2>

In een bedrijf is er vaak een enthousiaste kern rondom AI. Bij Albert Heijn was dat het innovatieteam, waar Sjors in werkte. In het begin was dat team zelf verantwoordelijk voor de koppeling van Steijn met de domeinen, zoals producten en bonus. Maar de domeinteams kennen hun eigen domein het best: producten, recepten, search, bonus etc. Het product search team weet bijvoorbeeld precies hoe klanten naar producten zoeken.

Hoe krijg je die teams mee? Flock en Albert Heijn dachten daar hetzelfde over: betrekken, laten meedenken en eigenaarschap geven. Tijdens een speciale versnellingsperiode begeleidde Sjors één samengesteld team, met mensen uit die domeinteams en data scientists. Sjors begon bij het gewenste resultaat: wat moet een AI-agent voor dit domein kunnen? Dat verlegde de aandacht van de beperkingen van de techniek naar de mogelijkheden. Omdat het team dat resultaat zelf formuleerde, wilde het de verantwoordelijkheid ook oppakken. Daarna verbeterden we samen het zoeken, sorteren en filteren van producten via Steijn.

<h2 class="h4">2. Niet de UI testen, maar het gedrag</h2>

Zodra meerdere teams tegelijk aan één agent bouwen, komt de volgende vraag: hoe weet je dat het systeem zich blijft gedragen zoals jij wilt? Testers noemen dat regressie: iets wat gisteren goed ging en vandaag niet meer.

Een webshop test je op wat er op het scherm staat en of het werkt. Bij een agent moet je gedrag valideren, en dat vraagt een andere manier van denken en ontwerpen. Je schrijft scenario's, bijvoorbeeld: wie een goedkoop product zoekt, krijgt het goedkoopste vooraan. De gesprekken laten we door AI beoordelen. De scores over alle scenario's vormen samen één totaalscore, waarmee we de kwaliteit van de agent kunnen volgen.

<h2 class="h4">3. De valkuil van de overvolle prompt</h2>

Wie meet, ziet ook waar de agent ontspoort. Hij valt in herhaling, schakelt over naar de verkeerde taal of gaat zelf producten filteren in plaats van opnieuw te zoeken. De verleiding is groot om voor elk geval een extra regel aan de prompt toe te voegen. Maar de context van een AI is beperkt: hoe meer erin staat, hoe minder elke regel opvalt.

Eén voorbeeld. Steijn werkt met een hoofdagent en gespecialiseerde domeinagents. Een van die domeinagents somde alle producten op, terwijl we van de hoofdagent juist een samenvatting wilden. In de hoofdagent kregen we dat pas werkend met strenge, overdreven eisen en een uitgebreide uitleg met voorbeelden. Voor zo'n klein randgeval kostte dat veel te veel ruimte in de prompt. Zo'n lange instructie gaat de rest van de prompt overheersen, en dat moet je dan op andere plekken weer compenseren. Daarom hebben we het aangepast waar het ontstond: in de domeinagent zelf. Zo bleef de prompt van de hoofdagent vrij van een regel voor één randgeval.

<h2 class="h4">4. Slim omgaan met snelheid</h2>

Gespecialiseerde agents houden de prompts schoon, maar ze kosten tijd. Een LLM is van nature niet snel, en elke extra denkstap en elk overleg tussen agents merkt de klant als wachten. Dus kies je per stap welk model je inzet. Soms konden we een trage LLM-call vervangen door een snel decision model.

Eén knelpunt zat op een plek waar we het niet verwachtten: producten filteren op basis van de titel. Dat lijkt simpel voor een LLM, maar hoe minder relevant de titels van producten zijn, hoe langer de AI erover blijft nadenken en afwegen of het product relevant zou kunnen zijn. Daarom laten we de LLM nu een categorie kiezen, waar moeilijk over te twisten valt, en filteren we daarop.

Een agent bouwen vraagt dat je anders over software nadenkt. Je test gesprekken in plaats van schermen, elke regel in de prompt vecht om aandacht en elke denkstap kost de klant wachttijd. Dat maakt het lastig, en eerlijk gezegd ook erg leuk om te doen.

Wil je met AI dichter bij je klant komen? Onze consultants denken graag met je mee.
