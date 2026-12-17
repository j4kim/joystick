tell application "Terminal"
	activate -- Met le terminal au premier plan
	
	-- Vérifie si une fenêtre est ouverte
	if (count of windows) = 0 then
		-- Si aucune fenêtre n'est ouverte, en crée une nouvelle
		do script "/usr/local/bin/node /Users/admin/arcade-launcher/main.js"
	else
		-- Exécute le script dans la fenêtre active
		do script "/usr/local/bin/node /Users/admin/arcade-launcher/main.js" in front window
	end if
end tell