---
title: "Van een webshop naar een AI-shoppingervaring"
subtitle: "Hoe bouw je als grote organisatie een AI-agent die door meerdere teams gedragen wordt?"
order: 0
intro: "Met Steijn, de AI-assistent van Albert Heijn, plannen en bestellen klanten hun boodschappen en doen ze ideeën op voor recepten en aanbiedingen. Albert Heijn noemt dat Agentic Shopping, en het wordt een steeds belangrijker kanaal. Onze AI engineer Sjors Engels bouwde in het innovatieteam mee aan Steijn en droeg de verantwoordelijkheid voor alles rond producten over aan de mensen die dat domein kennen. Dit zijn de vier dingen die daar lastig bleken, van cultuur tot techniek."
thumbnail: "/assets/images/albert-heijn-steijn-ai-shopping.jpg"
background: "/assets/images/albert-heijn-steijn-ai-shopping.jpg"
technologies:
  - "ai"
video: "/assets/videos/flock-video-slomo.mp4"
---

<h2 class="h4">1. Van innovatieteam naar de hele organisatie</h2>

In een bedrijf is er vaak een enthousiaste kern rondom AI. Bij Albert Heijn was dat het innovatieteam, waar Sjors in werkte. In het begin was dat team zelf verantwoordelijk voor de koppeling van Steijn met de domeinen, zoals producten en bonus. Maar de domeinteams kennen hun eigen domein het best: producten, recepten, search, bonus etc. Het product search team weet bijvoorbeeld precies hoe klanten naar producten zoeken.

Hoe krijg je die teams mee? Flock en Albert Heijn dachten daar hetzelfde over: betrekken, laten meedenken en eigenaarschap geven. Tijdens een speciale versnellingsperiode begeleidde Sjors één samengesteld team, met mensen uit die domeinteams en data scientists. We begonnen bij de basis: wat verwachten jullie eigenlijk van een AI-agent? Daarna werkten we samen aan het zoeken, sorteren en filteren van producten via Steijn. Zo droeg Sjors vanuit het innovatieteam de verantwoordelijkheid voor alles rond producten over aan dat team.

<h2 class="h4">2. Niet de UI testen, maar het gedrag</h2>

Zodra meerdere teams tegelijk aan één agent bouwen, komt de volgende vraag: hoe weet je dat het systeem zich blijft gedragen zoals jij wilt? Testers noemen dat regressie: iets wat gisteren goed ging en vandaag niet meer.

Bij een webshop controleert een tester of een knop werkt en of het juiste op het scherm staat. Bij een agent zegt dat weinig, want het gedrag zit in het gesprek. Dus bedenk je scenario's en test je gesprekken. Een voorbeeld: een klant zoekt een goedkoop product, en dan hoort het goedkoopste vooraan te staan. Dat worden er al snel te veel om met de hand na te lezen, en daarom doen we ook dat met AI: een model scoort elk gesprek, over alle scenario's heen. Samen geeft dat één totaalscore die we continu volgen. Zo is de kwaliteit van een agent een getal geworden waar teams op kunnen sturen.

<h2 class="h4">3. De valkuil van de overvolle prompt</h2>

Wie meet, ziet ook waar de agent ontspoort. Hij valt in herhaling, schakelt over naar de verkeerde taal of gaat zelf producten filteren in plaats van opnieuw te zoeken. De verleiding is groot om voor elk geval een extra regel aan de prompt toe te voegen. Maar de context van een AI is beperkt: hoe meer erin staat, hoe minder elke regel opvalt.

Eén voorbeeld. Steijn werkt met een hoofdagent en gespecialiseerde domeinagents. Een van die domeinagents somde alle producten op, terwijl we van de hoofdagent juist een samenvatting wilden. In de hoofdagent kregen we dat pas werkend met strenge, overdreven eisen en een uitgebreide uitleg met voorbeelden. Voor zo'n klein randgeval nam dat veel te veel ruimte in de prompt in. De oplossing lag bij de bron: we pasten het gedrag aan in de domeinagent zelf.

<h2 class="h4">4. Slim omgaan met snelheid</h2>

Gespecialiseerde agents houden de prompts schoon, maar ze kosten tijd. Een LLM is van nature niet snel, en elke extra denkstap en elk overleg tussen agents merkt de klant als wachten. Dus kies je per stap welk model je inzet. Soms konden we een trage LLM-call vervangen door een snel decision model.

Eén knelpunt zat op een plek waar we het niet verwachtten: producten filteren op basis van de titel. Dat klinkt simpel, maar hoe minder relevant de producten zijn, hoe langer de AI erover nadenkt. Daarom zijn we op categorie gaan filteren, zodat de niet-relevante producten er al uit zijn.

Wat we hiervan meenemen: developers krijg je mee door ze te laten meedenken en eigenaar te maken van hun eigen deel van de agent.

Wil je met AI dichter bij je klant komen? Onze consultants denken graag met je mee.
