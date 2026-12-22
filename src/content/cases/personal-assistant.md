---
title: "Een eigen Jarvis op je laptop"
subtitle: "Hoe bouw je samen aan software als iedereen met agents werkt?"
order: 0
intro: "Tijdens onze hackweek op Mykonos begonnen Flockers Julius, Angelo, Sjors en Roman aan een persoonlijke assistent: eentje die meedenkt, onthoudt wat je eerder zei en volledig op je eigen computer draait. Het project bleek Ausdauer te hebben: het overleefde de hackweek, en drie maanden later komen er nog steeds nieuwe features bij. We leerden veel over lokale AI, maar misschien nog wel meer over samenwerken in een tijd waarin agents een groot deel van de code schrijven."
thumbnail: "/assets/images/personal-assistant-logo.svg"
background: "/assets/images/personal-assistant-logo-wide.svg"
technologies:
  - "ai"
  - "rust"
  - "type-script"
  - "react"
video: "/assets/videos/flock-video-slomo.mp4"
---

<h2 class="h4">Een sparringpartner die van jou is</h2>

Welke developer wil er nou geen Jarvis, de digitale butler van Iron Man? Die van ons is in de eerste plaats een denktool. Je legt een idee voor, de assistent stelt vragen en geeft tegengas. Wat eruit komt, onthoudt hij voor de volgende keer. Daarnaast helpt hij met je mail, je notities, je agenda en je taken, en voert hij geplande opdrachten uit, zoals elke maandagochtend een overzicht van je week.

Zo'n assistent weet al snel veel over je. Daarom draait de LLM lokaal, staan je gesprekken in een encrypted database op je eigen computer en gaat er niets naar buiten zonder jouw toestemming. Een lokaal model is wel trager en minder slim dan de grote modellen in de cloud, maar voor dit soort dagelijkse klussen is het krachtig genoeg.

<h2 class="h4">Als code schrijven niet meer de bottleneck is</h2>

Het grootste deel van de code is geschreven met hulp van agents. Iedereen kan in een middag een complete feature bouwen en mergen. Maar hoe weet je dan nog wat je collega's maken, en of het samen één product blijft? Drie dingen hielpen ons daarbij.

<h2 class="h4">1. Leg vast waarom, niet alleen wat</h2>

We zijn begonnen met het opstellen van een aantal ADR's (Architecture Decision Records) om de intenties en keuzes vast te leggen. Deze geven vervolgens ook een houvast voor de agents, en tijdens het ontwikkelen zie je ook weleens dat er voortschrijdend inzicht is.

<h2 class="h4">2. Laat het zien</h2>

Een grote pull request vol gegenereerde code lees je niet even tussendoor. Een filmpje van een minuut kijk je wel. Daarom delen we bij nieuwe features vaak een korte demovideo, die de agent zelf opneemt: hij klikt door de app en zet er ondertiteling bij. Je collega ziet meteen wat er verandert en of het klopt met wat jullie voor ogen hadden.

<h2 class="h4">3. Trek duidelijke grenzen, met hex arch en Wirespec</h2>

We kozen voor een hexagonale architectuur. Zo blijft de core los van extensies als Gmail en de LLM, en kunnen we er naast elkaar aan werken. Het API-contract tussen backend en frontend leggen we vast in <a href="/cases/wirespec">Wirespec</a>, onze eigen contract language. Momenteel zijn we ook aan het verkennen of het <a href="https://www.aigentic.io/docs/platform" target="_blank" rel="noopener">Aigentic Platform</a> een goede fit zou kunnen zijn.

<h2 class="h4">Van Kotlin naar Rust</h2>

Die architectuur betaalde zich uit toen we een maand na de start van gedachten veranderden. De backend was geschreven in Kotlin, voor ons vertrouwd terrein. Toch stapten we over op Rust, vanwege de performance, het lagere geheugengebruik en de feedback van de compiler. Die compiler is streng en precies, en daar hebben niet alleen wij wat aan, maar ook onze agents. Het contract bleef hetzelfde en de tests verhuisden mee, zodat we konden controleren of de nieuwe versie hetzelfde deed als de oude.

<h2 class="h4">Zelf proberen?</h2>

De assistent is open source. Neem een kijkje op <a href="https://github.com/flock-community/personal-assistant" target="_blank" rel="noopener">GitHub</a>, of kom eens met ons sparren. Dat kan ook nog gewoon met een mens.
