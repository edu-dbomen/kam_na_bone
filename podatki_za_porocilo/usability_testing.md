dubi 2 test subjecta za proitotip

## tasks
1. task -> Odpre meni in izbere jed, ki jo želi jesti (pričakovano: 8s)
- uporabnik A)  Kje je celoten menu? Prikazan je samo za 3 dni (včeraj, danes, jutri). (Porabljen čas: 12s, SEQ: 5)
- uporabnik B)  Meni dneva je že prikazan, zakaj ne morem iskati tudi po hrani? Samo po lokaciji se da (Porabljen čas: 42s, SEQ: 3)
- uporabnik C)  / (Porabljen čas: 5s, SEQ: 7)
- uporabnik D) Predlaga zemljevid na prvi strani; uporabniki ne vedo, da zemljevid obstaja. (Porabljen čas: 14s, SEQ: 7)
- uporabnik E) Ni takoj videl menija; šel je gledati mnenja. (Porabljen čas: 17s, SEQ: 7)

2. task -> Izbere restavracijo, ki ustreza filtrom (pričakovano: 40s)
- uporabnik A) / (Porabljen čas: 9s, SEQ: 7)
- uporabnik B) / (Porabljen čas: 16s, SEQ: 7)
- uporabnik C) ne snappa za ceno in ponastavi filtre (Porabljen čas: 40s, SEQ: 5)
- uporabnik D) cena ne snappa na najblizjo vrednost (npr veckratnik 5), velik casa je porabu na nastavljanju tocne cene. (Porabljen čas: 27s, SEQ: 7)
- uporabnik E) Predlog: snapping pri rdečem location indicatorju v ospredju; težko brisanje filtrov. (Porabljen čas: 62s, SEQ: 6)

3. task -> Najdena restavracija, oddano mnenje in dodano med priljubljene (pričakovano: 60s) 
- uporabnik A) zakaj je privzeto na 4 zvezdice? Pričakoval bi, da morem eksplicitno nastaviti št. zvezdic (Porabljen čas: 13s, SEQ: 6)
- uporabnik B) / (Porabljen čas: 11s, SEQ: 7)
- uporabnik C) razišči je confusing -> zemljevid, zemljevid malo večji, ko skrolaš se zmanjša, skrollal bi samo po mnenju, oddaj mnenje vredu pač, imena ne bi pisal, jutri včeraj so premali gumbi, uno gor potegneš ne dela tk ko bi pričakval. (Porabljen čas: 42s, SEQ: 4)
- uporabnik D) Ni bilo naslova lokacije; predlaga iskanje po ulicah. Za prihodnje teste: bolj jasno predstaviti taske (exact wording - by borut sicr ampk ajde). Veganska hrana je omejitev, ne tip hrane; jasno pokazati, kje se nastavi omejitev (Porabljen čas: 75s, SEQ: 4)
- uporabnik E) Task ni bil rešen pravilno. Filtri pri zemljevidu niso dovolj vidni; šel je nazaj na filtre na 1. strani. Ni našel pravilne restavracije; ni mogel iskati po lokaciji, lokacija na zemljevidu ni bila vidna. (Porabljen čas: 93s, SEQ: 5)

## Questrions
1. Which part of the prototype felt most confusing or caused you to hesitate? 

- uporabnik A) Želel bi videti celoten menu (task1 problem), gumbi "včeraj" in "jutri" bi morali biti blizje eden drugemu. Ko si na mapi, bi cel menu, ki je trenutno na levi strani premaknil na desno, saj je bolj naravno.
- uporabnik B) top bar (sepravi header) je zelo pust, kot da nekaj manjka
- uporabnik C) Tisto pri zadnjem tasku (sepravi oddaja mnenja ali dodajanje lokala med priljubljene)
- uporabnik D) Najbolj confusing: task brez naslova lokacije; predlaga iskanje po ulicah.
- uporabnik E) Zemljevid na začetku; lažje brisanje filtrov; ikona naj pokaže, kakšna restavracija je; filter se ne upošteva na strani restavracije.

Q2: Was there any moment where the system reacted differently from what you expected?
- uporabnik A) ne
- uporabnik B) ne
- uporabnik C) Skrolanje
- uporabnik D) Ne; ni vedel, kje je zemljevid, in ni poznal filtrov.
- uporabnik E) Ne.

Q3: How did you decide which restaurant to choose when you were using the filters, and what information did you still feel was missing?
- uporabnik A) zbral sem naključno. Manjka celoten meni in slike hrane.
- uporabnik B) Na hitro sem preletel domačo stran, kjer vidim tudi meni in zbral tisto ki me je najbolj zanimalo.
- uporabnik C) Iskanje po filtrih, lahko bi samo napisal, kaj bi rad jedel/kaj bi filtriral, lahko bi bili suggestioni namesto vsi filtri -> lahko bi iskal, snepanje za lokacijo/ceno (do 500 m/1 km, 50 centov)
- uporabnik D) Manjka naslov lokacije (ulica); drugače fajn; možno več informacij na kartici.
- uporabnik E) Snapping; razdalja neomejena (lahko od podatkov).

Q4: Describe how leaving a review and saving a restaurant to your favourites felt compared to how you would expect it to work.
- uporabnik A) zakaj defaulta na 4 zvezdice, vse ostalo kot pricakovano
- uporabnik B) generično, ampak ok
- uporabnik C) Po pričakovanjih, ne bi dal imena
- uporabnik D) Deluje smiselno in intuitivno; možnost oddaja mnenja; uporabnik bi moral napisati mnenje; potencialno login.
- uporabnik E) Avg zvezdic pri filter sklopu (ne samo zgoraj).

Q5: If you were using this app to order at a restaurant you visit often, what would make finding your usual dish faster or easier?
- uporabnik A) V stran bi integriral slike o hrani iz google maps.
- uporabnik B) Dark mode in mogoče zgodovina ogledanih lokalov
- uporabnik C) Nič ne bi dodal
- uporabnik D) Na telefonu ponavadi; ni prepričan, ali je to ok. Načeloma išče meni, ne jedi na meniju; to pride prav, če gre kam, kjer ni bizu. Predlaga bolj natančne filtre (npr. izbere hrano, ne samo tip hrane: pomfri/piščanca danes). Načeloma je ful za to, da je na telefonu - možen naslednji test gre na fon, ker si načeloma na poti ne pa stacionarno in si zato navčajen.
- uporabnik E) Ko klikneš X, se applyja filtri; pri priljubljenih naj ne bo samo zvezdica, ampak drugo ozadje npr. default za trenutno odprto.
