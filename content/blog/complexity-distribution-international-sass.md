---
title: "Complexity Distribution International Sass"
date: 2026-01-16T18:15:08+01:00
draft: true
series: ["Blitz and Pieces"]
---

# Złozonosc przy budowie z agresywnymi planami ekspansji

W moim poście opisze rózne podejścia do budowanie skalowalnej architektury, dla systemów o których wiem ze dynamiczny wzrost i wariacja logiki będzie nie do powstrzymania.

## Mój przykład
Piszę to z poziomu moich doświadczeń w Chabber, InoVirtue oraz Optio w latach 2019-2025.

Chabber - dostawca kadry do horeca na godziny. Bardzo szybki bootstrap, jeszcze szybszy sukces. Niestety plany ekspansji stanęly na Covid. Na podstawie dzisiaj dostępnych informacji mozemy stwierdzic, ze tworzenie systemu

InoVirtue - zbudujmy SASS i pivoty co kilka miesięcy. Po kilku iteracjach mieliśmy tyle building blocks i pluginów, ze moglismy wejsc do dowolnej branzy i spróbować swoich sił

Optio - 

## Toggle points

Namierz toggle points, czyli punkty zwrotne swojego systemu. Zaaranzuj swoja architekture wkoło nich. Toggle points powinno być kilka

ED tech - school
MED tech - unit type,  

## Hoist as much as possible

- Trzymaj je centralnie za abstrakcją, duze pokrycie testami. To jest serce twojego systemu ktore zadecyduje o mozliwosciach ekspansji
- data driven UI

## Don't abstract to much

Enterprise business rules engines to zło, juz lepiej zbuduj to sam

## Less if -> more code

- code repeatition is fine
- dry is about repeating logic that is going to change for the same reason, not same code that is going to change for different reasons

## More if -> less code

## Overrides framework
Simply because it's always there, define it on day one. Build that based on identified toggle points

## Prepare to expansion
- at least thinking about it is an preparation as well
- encourage expansion thinking
- well designed code is hopefuly not to expensive (link to radical approach for code craftsmanship expectations) 

## Sweet point
- definitely hoist up and abstract (nie za duzo zeby nie wdepnac w inner platform effect, soft coding lub Database-as-an-IPC (lub EAV - Entity-Attribute-Value)
- share carefuly
    - internal APIs with clear ownership
    - 
- data driven UI 
- persistence matters
    - null everything
    - everything EAV with denormalisation skyrocketing 
    - unique constraints

## Declarativeness in AI times
- opportunity to build all the core business logic surroundings in minutes (UI, infrastructure)
- can act as trusted source of truth for documentation
