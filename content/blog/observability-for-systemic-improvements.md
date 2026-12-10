---
title: "Observability for Systemic Improvements"
date: 2025-12-26T08:37:17+01:00
draft: true
---

W tym poście przedstawie use case dla distributed tracing jako narzędzie wspierające tech debt management framework w Systemie składających się z tysięcy endpointów.

# Jakich usprawnień szukaliśmy w tym momencie?
- kultura devops, observability i traktowanie swoich API jak roślin doniczkowych, które trzeba doglądać
- przekonanie inzynierii ze to jest ich core responsibility, przekonanie innych ze mainteance musi isc przed wzrostem. Liczby i dane przy takiej kalibracji są bardzo pomocne. Inaczej będziemy przeciągać line i wygra silniejszy 
- framework do zarzadzania tech debt (osobny post) - namierzanie, klasyfikcja, priorytezacja, planowanie i spłacanie. Aktualny system opierajacy sie na proaktywnosci nie dzialal (wiele tech debt niesklasyfikowane, złe priorytety, chaotyczne próby kilka razy w roku, zdaniem wielu mocno przerośnięty)

# Nie wystarczy dać narzędzie (zmiana kultury)

Nie wszyscy widzą wartość w monitorowaniu API, w scaleups na pewnym etapie staje się to bardzo istotne. Jeśli masz pecha i twój sales team jest zbyt skuteczny, to moze się 
okazac ze twoj sytem nie jest na to gotowy. Drastyczna degradacja wydajności przy. Rola tech leadershipu jest promowanie kultury 'everyone test' i traktowania
systemu jak rośliny doniczkowej, której trzeba doglądać i palcem sprawdzać czy nie ma za sucho. Nie dla wszystkich to działa, a nie zawsze mamy zasoby
na zostawienie ludziom przestrzeni do nauki na wlasnych bledach. W tym momencie zdalem sobie sprawe ze musimy przejsc w tryb stawiania oczekiwan.

# Oczekiwania

- p95 < 200ms for API response
- replace ORM (performance and other factors)
- identify other commonly repeated issues


# Przygotowania

- Fill ownership gaps
- Coverage metrics
- Tech debt framework

Na tym etapie zaczęliśmy dawać wyzwania związane z przygotowanie: jak to zrobicie? skąd wiemy ze system nie degraduje?

# Egzekucja

- 


