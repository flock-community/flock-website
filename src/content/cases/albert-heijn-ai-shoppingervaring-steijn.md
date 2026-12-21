---
title: "Van een webshop naar een AI-shoppingervaring"
subtitle: "Waar klanten écht blij van worden. Hoe doe je dat als grote organisatie?"
order: 0
intro: "Boodschappen doen met AI – door Albert Heijn Agentic Shopping genoemd – wordt een steeds belangrijker kanaal. Met Steijn, de AI-assistent van Albert Heijn, plannen en bestellen klanten niet alleen hun boodschappen, maar doen ze ook inspiratie op voor recepten en aanbiedingen. Om dat waar te maken, schakelde Albert Heijn de consultants van Flock in. Onze rol? Meebouwen aan Steijn en de teams helpen er zelf eigenaar van te worden. Onze AI engineer Sjors Engels werkte mee in het innovatieteam en deelt de vier uitdagingen die hij tegenkwam – van cultuur tot techniek."
thumbnail: "/assets/images/668fa8d8f3a31810f96786d0_Aigentic - case.png"
background: "/assets/images/668fa8d8f3a31810f96786d0_Aigentic - case.png"
technologies:
  - "ai"
video: "/assets/videos/flock-video-slomo.mp4"
---

<h2 class="h4">1. Van innovatieteam naar de hele organisatie</h2>

Binnen veel bedrijven is er wel een enthousiaste kern rondom AI, zoals het innovatieteam waarin onze engineer werkte. Maar om echt impact te maken, heb je de domeinteams nodig, zoals de teams voor product search, bonus en recepten. Zij kennen hun eigen domein als geen ander: het product search team weet bijvoorbeeld precies hoe klanten naar producten zoeken. Hoe krijg je hen mee? Daar zaten Flock en Albert Heijn op één lijn: betrekken, mee laten denken en eigenaarschap geven. Tijdens een speciale versnellingsperiode begeleidde Sjors het product search team en het bonusteam. We begonnen bij de basis – wat verwachten jullie eigenlijk van een AI-agent? – en werkten vervolgens als één team samen om producten vindbaar te maken via Steijn.

<h2 class="h4">2. Niet de UI testen, maar het gedrag</h2>

Zodra meerdere teams tegelijk aan een AI-agent bouwen, doemt de volgende vraag op: hoe weet je zeker dat het systeem zich blijft gedragen zoals jij wilt, zonder regressie? Voor Quality Assurance (QA) vraagt dit om een compleet andere mindset. Je checkt niet langer of een knop werkt of iets wel of niet op het scherm staat; je valideert gedrag. Dat betekent scenario's bedenken om gesprekken te testen. En hoe test je een gesprek op schaal? Precies: óók met AI. Door gesprekken automatisch te scoren over alle scenario's heen, krijgen we een totaalscore die we continu kunnen volgen. Zo wordt de kwaliteit van een agent echt meetbaar.

<h2 class="h4">3. De valkuil van de overvolle prompt</h2>

Met die meetbaarheid zie je al snel waar een AI nog ontspoort. Hij valt in herhaling, schakelt over naar de verkeerde taal of gaat zelf producten filteren in plaats van een nieuwe zoekopdracht te doen. De verleiding is groot om voor elke edge case een extra regel aan de prompt toe te voegen, maar de context van een AI is beperkt: hoe meer je erin stopt, hoe minder de details opvallen. Zo somde een domeinagent bijvoorbeeld alle producten op, terwijl we in de hoofdagent juist een samenvatting wilden. Dat oplossen in de hoofdagent kostte een hele alinea aan instructies – zonder garantie op succes. De echte oplossing lag bij de bron: het gedrag direct in de domeinagent zelf aanpassen.

<h2 class="h4">4. Slim omgaan met snelheid</h2>

Werken met meerdere gespecialiseerde agents houdt je prompts dus schoon, maar brengt meteen een nieuwe uitdaging met zich mee: wachttijd. Een LLM is van nature niet snel, en elke extra denkstap of communicatie tussen agents merkt de klant direct. Je moet daarom scherp kiezen waar je welk model inzet. In sommige gevallen konden we een trage LLM-call bijvoorbeeld vervangen door een snel decision model. Ook zagen we verrassende knelpunten, zoals het filteren van producten op basis van de titel. Dat klinkt simpel, maar hoe minder relevant de producten zijn, hoe langer de AI erover nadenkt.

Een chatagent als Steijn bouwen vraagt van een organisatie dat ze fundamenteel anders naar software kijkt – zowel technisch als menselijk. Developers enthousiasmeren voor AI doe je niet alleen met de juiste tools, maar vooral met inspiratie en eigenaarschap.

Wil je jouw organisatie hierin ook verder helpen en met AI dichter bij je klant komen? Onze consultants denken graag met je mee.
