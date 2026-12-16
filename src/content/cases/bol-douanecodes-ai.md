---
title: "Douanecodes met AI bij bol."
order: 1
intro: "Door nieuwe Europese ontbossingsregels (EUDR) had bol. een juiste douanecode nodig voor 18 miljoen producten. Vaste regels vingen het grootste deel af, maar voor 320.000 producten werkte dat niet. Een AI-agent, gebouwd met Aigentic, classificeerde die restgroep met 98% nauwkeurigheid."
thumbnail: "/assets/images/668fa8d8f3a31810f96786d0_Aigentic - case.png"
background: "/assets/images/668fa8d8f3a31810f96786d0_Aigentic - case.png"
technologies:
  - "ai"
  - "kotlin"
video: "/assets/videos/flock-video-slomo.mp4"
---

Volgens de Europese ontbossingsverordening (EUDR) moeten retailers bewijzen dat hun producten niet zorgen voor ontbossing. Dit geldt voor grondstoffen zoals hout, rubber, cacao, koffie, soja, palmolie en leer. De HS-code (douanecode) bepaalt of een product onder deze regels valt.

Voor bol. leverde dat een duidelijke taak op. We moesten de juiste douanecode koppelen aan 18 miljoen producten. Met vaste regels lukte dat voor bijna de hele catalogus. Maar er bleven 320.000 producten over. De titels, beschrijvingen en specificaties daarvan waren te wisselend of te vaag voor simpele regels. En met de hand uitzoeken was op deze schaal geen optie.

We hebben AI niet zomaar op de hele catalogus gezet. We kozen voor een simpele verdeling. Vaste regels doen het grote werk. Een AI-agent pakt de 320.000 lastige gevallen op waar taalbegrip en context voor nodig zijn. Deze agent is gebouwd met [Aigentic](https://aigentic.io), onze open-source Kotlin-library. Hij leest de productteksten en specificaties en kiest de juiste HS-code.

Bij dit soort regels telt elke fout. En bij honderdduizenden producten tellen kosten en snelheid net zo hard mee. Daarom begonnen we klein. We zetten een simpele review in Excel op zodat experts de uitkomsten konden nakijken en aanpassen. Zo maakten we een gecontroleerde dataset van 500 producten. Daarmee verbeterden we de agent en konden we de kwaliteit eerlijk meten. De ingebouwde monitoring van Aigentic hield ondertussen de tokenkosten, snelheid en volledige logs bij. Zo bleef elke keuze met de uitleg daarbij terug te vinden. En we konden vooraf precies uitrekenen wat opschalen zou kosten.

Op die testset van 500 producten haalde de AI-agent 98% nauwkeurigheid (met een 95%-betrouwbaarheidsinterval van 96,77% tot 99,23%). Zo kon bol. de 320.000 overgebleven producten automatisch indelen. Het werkt op grote schaal, alles is te controleren en de kosten blijven voorspelbaar.
