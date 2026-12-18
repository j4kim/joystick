# Arcade

## Fonctionnement général

Le projet relie un encodeur rotatif, un joystick USB et plusieurs applications
de jeu. L'Arduino lit l'encodeur et envoie ses événements (`up`, `down`, `press`,
`longpress`, etc.) au programme Node.js via le port série.

`main.js` ouvre ce port et transmet les événements à `Listener.js`. Le listener
les remet au handler actif : le menu permet de naviguer et de lancer Dom At Home,
un jeu RetroArch, ou le mode de diagnostic du joystick. Chaque handler définit
le comportement des commandes dans son contexte, par exemple changer le volume
ou quitter l'application en cours.

Le joystick USB est un périphérique distinct de l'encodeur. `Joystick.js` lit
ses états HID ; dans Dom At Home, il les convertit en frappes clavier, tandis
que le handler « Joystick (debug) » affiche les états reçus et leur correspondance
dans le terminal. Le bouton de l'encodeur permet de quitter ces modes et de
revenir au menu.

## Joystick

`Joystick.js` lit les entrées du joystick USB et les transforme en événements
clavier pour Dom At Home :
- joystick: haut, droite, bas, gauche
- boutons frontaux: A, B
- boutons face: tab, X, Y, enter
- boutons latéraux: L, R
- monnayeur: M

### Mode debug

Lancez l'application avec `node main.js`, puis choisissez « Joystick (debug) »
dans le menu. Les états bruts et leur correspondance clavier s'affichent dans
le terminal. Maintenez le bouton de l'encodeur pour revenir au menu.
