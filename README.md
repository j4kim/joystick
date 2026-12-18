# Arcade

## Architecture cible

Modes:
- `menu`: permet de choisir l'application à lancer parmi Dom At Home et les jeux RetroArch
- `retroarch`: lance un jeu sur RetroArch
- `domathome`: lance joystick.js pour émuler des entrées clavier pour Dom At Home, puis lance Dom At Home en mode Kiosk sur Chrome. Lorsqu'on quitte ce mode, il faut libérer le périphérique USB utilisé par joystick.js pour pouvoir l'utiliser sur RetroArch.

- Serial listener écoute les événements de l'encodeur rotatif connecté au Arduino:
    - `up`/`down` en mode menu: sélectionne le jeu à lancer
    - `up`/`down` en jeu: modifie le volume du Mac
    - `enter` en mode menu: lance le jeu sélectionné
    - `enter` en jeu: quitte le jeu et passe en mode menu

## Joystick

`Joystick.js` lit les entrées du joystick USB et les transforme en événements
clavier pour Dom At Home : gauche, haut, droite, bas, A, B, tab, X, Y, enter,
M, R et L.

### Mode debug

Lancez l'application avec `node main.js`, puis choisissez « Joystick (debug) »
dans le menu. Les états bruts et leur correspondance clavier s'affichent dans
le terminal. Maintenez le bouton de l'encodeur pour revenir au menu.
