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

## De uitdaging

Onder de Europese ontbossingsverordening (EUDR) moeten retailers kunnen aantonen dat producten met gereguleerde grondstoffen — zoals hout, rubber, cacao, koffie, soja, palmolie en leer — niet bijdragen aan ontbossing. Of een product onder die regels valt, wordt bepaald aan de hand van de zogeheten HS-code (douanecode).

Voor bol. betekende dat één concrete opgave: de juiste douanecode koppelen aan een catalogus van **18 miljoen producten**. Met vaste regels lukte dat voor het overgrote deel van het assortiment. Toch bleven er **320.000 producten** over waarbij producttitels, omschrijvingen en specificaties te gevarieerd of te dubbelzinnig waren voor een regelgebaseerd systeem. Handmatig uitzoeken was op die schaal geen optie.

## De aanpak: regels waar het kan, AI waar het moet

In plaats van AI los te laten op de hele catalogus, kozen we voor een nuchtere verdeling: deterministische regels doen het bulkwerk, en een gespecialiseerde AI-agent pakt de 320.000 lastige gevallen op waarin taalbegrip en context nodig zijn.

De classificatie-agent is gebouwd met [Aigentic](https://aigentic.io), onze open-source Kotlin-library voor het bouwen van AI-agents. De agent leest de beschikbare productomschrijvingen en specificaties en bepaalt op basis daarvan de bijbehorende HS-code.

## Validatie en grip op kosten

Bij compliance telt elke fout, en bij honderdduizenden producten tellen kosten en doorlooptijd net zo hard mee. Daarom richtten we het proces in op aantoonbare kwaliteit en voorspelbaarheid:

- **Stapsgewijze validatie met domeinexperts:** We begonnen klein en richtten een toegankelijke reviewflow in (via Excel) waarmee experts classificaties konden controleren en corrigeren.
- **Golden dataset:** Uit die iteraties ontstond een gecontroleerde referentie-set van **500 producten**, waarmee we de agent gericht verbeterden en objectief konden meten.
- **Kosten, snelheid en herleidbaarheid:** Met de ingebouwde monitoring van Aigentic hielden we tokenkosten, latency en volledige run-logs bij. Elke classificatie én de onderbouwing ervan bleven terug te lezen, en de kosten voor opschaling naar de volledige restgroep waren vooraf scherp door te rekenen.

## Het resultaat

Op de gecontroleerde set van **500 producten** behaalde de AI-agent **98% nauwkeurigheid** (met een 95%-betrouwbaarheidsinterval van 96,77% tot 99,23%). Daarmee kon bol. de **320.000 producten** die geen regel kon plaatsen geautomatiseerd classificeren — schaalbaar, controleerbaar en zonder verrassingen in de kosten.
