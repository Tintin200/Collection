// TA COLLECTION. Une ligne par enregistrement, champs séparés par des points-virgules :
// date (AAAA-MM-JJ) ou saison (2024 ou 2024-2025) ; compétition ; affiche ; résultat ; note (facultative)
// Football : importé du fichier Excel. F1 et baseball : encore des EXEMPLES à remplacer.

const COLLECTION = {
  football: `
1998;Coupe du Monde 1998;France – Paraguay;;Canal + · 451 Mo
2002;Coupe du Monde 2002;Allemagne – Irlande;;TF1 · 1,21 Go
2002;Coupe du Monde 2002;Brésil – Turquie;;TF1 · 1,31 Go
2002;Coupe du Monde 2002;France – Sénégal;;TF1 · 1,34 Go
2002;Coupe du Monde 2002;Paraguay – Afrique du Sud;;TF1 · 2,13 Go
2006;Coupe du Monde 2006;Allemagne – Costa Rica;;TF1 · 1,14 Go
2006;Coupe du Monde 2006;Espagne – France;;TF1 · 662 Mo
2006;Coupe du Monde 2006;Brésil – France;;TF1 · 692 Mo
2006;Coupe du Monde 2006;Portugal – France;;Sky Sport HD · 2,80 Go · Multi-Langue
2006;Coupe du Monde 2006;Italie – France;;TF1 · 2,11 Go
2010;Coupe du Monde 2010;Cérémonie d'Ouverture;;2 Cnopt 2 · 3,29 Go
2010;Coupe du Monde 2010;Afrique du Sud – Mexique;;2 Cnopt 2 · 12,3 Go
2010;Coupe du Monde 2010;Uruguay – France;;2 Cnopt 2 · 10,2 Go
2010;Coupe du Monde 2010;France – Mexique;;2 Cnopt 2 · 12,8 Go
2010;Coupe du Monde 2010;Pays Bas – Japon;;2 Cnopt 2 · 9,52 Go
2010;Coupe du Monde 2010;Paraguay – Japon;;2 Cnopt 2 · 11,5 Go
2014;Coupe du Monde 2014;Brésil – Croatie;;TF1 · 2,51 Go
2014;Coupe du Monde 2014;France – Honduras;;SATFEED · 6,20 Go
2014;Coupe du Monde 2014;Brésil – Cameroun;;Bein Sports 1 · 4,10 Go
2014;Coupe du Monde 2014;Suisse – France;;SATFEED · 6,77 Go
2014;Coupe du Monde 2014;Portugal – Ghana;;Bein Sports 1 · 1,48 Go
2014;Coupe du Monde 2014;Corée du Sud – Algérie;;Bein Sports 1 · 2,16 Go
2014;Coupe du Monde 2014;Argentine – Suisse;;Bein Sports 1 · 5,69 Go
2014;Coupe du Monde 2014;Pays Bas – Costa Rica;;Bein Sports 1 · 6,07 Go
2025;Qualifiers South American WC 2026;Equateur – Brésil;;L'Equipe · 4,41 Go
2025;Qualifiers African WC 2026;Cap Vert – Eswatini;;L'Equipe Live Foot · 3,21 Go
2025;Concacaf Qualifiers WC 2026;Haiti – Nicaragua;;CBS Sports · 2,83 Go
2025;Concacaf Qualifiers WC 2026;Jamaique – Curacao;;CBS Sports · 3,38 Go
2000;Euro 2000;France – Italie;;TF1 · 2,74 Go
2004;Euro 2004;Italie – Bulgarie;;France 3 · 4,34 Go
2004;Euro 2004;Portugal – Grèce;;France 2 · 699 Mo
2008;Euro 2008;Suisse – République Tchèque;;TF1 · 641 Mo
2008;Euro 2008;Portugal – Turquie;;TF1 · 550 Mo · Commence à partir de la 7ème minute de Jeu
2008;Euro 2008;Suisse – Turquie;;TF1 · 664 Mo
2008;Euro 2008;Suisse – Portugal;;RTBF La Deux · 679 Mo
2008;Euro 2008;Turquie – République Tchèque;;TF1 · 622 Mo · Quelques Glitchs sur l'Enregistrement
2008;Euro 2008;Autriche – Croatie;;TF1 · 630 Mo
2008;Euro 2008;Allemagne – Pologne;;M6 · 607 Mo
2008;Euro 2008;Croatie – Allemagne;;M6 · 638 Mo
2008;Euro 2008;Autriche – Pologne;;M6 · 665 Mo
2008;Euro 2008;Autriche – Allemagne;;M6 · 607 Mo
2008;Euro 2008;Pologne – Croatie;;RTBF La Deux · 648 Mo
2008;Euro 2008;Roumanie – France;;M6 · 641 Mo
2008;Euro 2008;Pays Bas – Italie;;M6 · 590 Mo · Commence à partir de la 2ème minute de Jeu
2008;Euro 2008;Pays Bas – Italie;;HD Suisse · 11,2 Go · Multi-Langue
2008;Euro 2008;Italie – Roumanie;;TF1 · 630 Mo
2008;Euro 2008;Pays Bas – France;;TF1 · 657 Mo
2008;Euro 2008;France – Italie;;W9 · 645 Mo · Quelques Glitchs sur l'Enregistrement
2008;Euro 2008;Pays Bas – Roumanie;;W9 · 585 Mo
2008;Euro 2008;Espagne – Russie;;TF1 · 615 Mo
2008;Euro 2008;Grèce – Suède;;M6 · 654 Mo · Beaucoup de Glitchs sur l'Enregistrement
2008;Euro 2008;Grèce – Russie;;TF1 · 586 Mo
2008;Euro 2008;Portugal – Allemagne;;TF1 · 307 Mo · Beaucoup de Glitchs sur l'Enregistrement
2008;Euro 2008;Russie – Pays Bas;;M6 · 694 Mo
2008;Euro 2008;Allemagne – Turquie;;TF1 · 868 Mo
2008;Euro 2008;Russie – Espagne;;M6 · 710 Mo
2008;Euro 2008;Allemagne – Espagne;;TF1 · 782 Mo
2012;Euro 2012;France – Angleterre;;Cnopt 1 · 11,7 Go
2024;Euro 2024;Slovénie – Danemark;;Bein Sports 1 · 2,93 Go
2024;Euro 2024;Serbie – Angleterre;;TF1 · 2,96 Go
2024;Euro 2024;Turquie – Géorgie;;Bein Sports 1 · 1,66 Go · Manque les 20 dernières minutes
2024;Euro 2024;Ukraine – Belgique;;Bein Sports 1 · 1,39 Go · Manque la deuxième mi-temps
2024;Euro 2024;Turquie – Portugal;;Bein Sports 1 · 5,87 Go
2024;Euro 2024;Espagne – Géorgie;;M6 · 2,59 Go · Manque les 10 dernières minutes
2024;Euro 2024;Angleterre – Slovaquie;;Bein Sports 1 · 6,74 Go
2024;Euro 2024;Suisse – Italie;;Bein Sports 1 · 1,45 Go
2024;Euro 2024;Pays-Bas – Turquie;;TF1 · 3,68 Go
2024;Euro 2024;Angleterre – Suisse;;M6 · 2,61 Go · Manque les Prolongations + Penalty
2024;Euro 2024;Espagne – France;;TF1 · 3,33 Go
2011;Friendly;Portugal – Argentine;;ESPN · 4,24 Go
2025;Arab Cup;Tunisia – Syria;;Bein Sports MENA · 4,91 Go
2025;Arab Cup;Qatar – Palestine;;Bein Sports MENA · 2,74 Go
2025;Arab Cup;Maroc – Comores;;Bein Sports MENA · 2,71 Go
2025;Arab Cup;Egypte – Koweit;;Bein Sports MENA · 2,58 Go
2025;Arab Cup;Arabie Saoudite – Oman;;MBC Masr 2 · 2,05 Go
2025;Arab Cup;Algérie – Soudan;;Bein Sports MENA · 2,98 Go
2025;Arab Cup;Irak – Bahrein;;Bein Sports MENA · 3 Go
2025;Arab Cup;Jordanie – Emirats Arabes Unis;;Bein Sports MENA · 2,93 Go
2025;Arab Cup;Palestine – Tunisia;;Bein Sports MENA · 3,96 Go
2025;Arab Cup;Syrie – Qatar;;Bein Sports MENA · 3,90 Go
2025;Arab Cup;Oman – Maroc;;Bein Sports MENA · 4,01 Go
2008-2009;Ligue des Champions;Porto – Manchester United;;ART Sport 4 · 769 Mo
2009-2010;Ligue des Champions;Olympique Lyonnais – Bayern Munich;;TF1 · 585 Mo
2012-2013;Ligue des Champions;Borussia Dortmund – Bayern Munich;;TF1 · 893 Mo
2013-2014;Ligue des Champions;Real Madrid – Atletico de Madrid;;TF1 · 1,16 Go
2016-2017;Ligue des Champions;AS Monaco – Manchester City;;Canal + · 3,41 Go
2023-2024;Europa League;AS Roma – Bayer Leverkusen;;RMC Sport 1 · 2,81 Go
2023-2024;Europa League;Bayer Leverkusen – AS Roma;;RMC Sport 1 · 2,93 Go
2021-2022;Europa Conference League;La Gantoise – PAOK;;Tipik · 1,07 Go
2023-2024;Serie A;Frosinone – Salernitana;;Sky Calcio · 3,15 Go
2023-2024;Serie A;Inter Milan – Torino;;Zona DAZN · 3,14 Go
2023-2024;Serie A;Juventus – AC Milan;;Zona DAZN · 3,05 Go
2023-2024;Premier League;Manchester United – Arsenal;;Canal + · 2,98 Go · Après Match Inclus
2014-2015;Ligue des Champions;FC Barcelone – Paris Saint-Germain;;Canal + · 3,39 Go
2024-2025;Ligue des Champions;Paris Saint Germain – Gérone;;Canal + · 2,16 Go · Manque la deuxième mi-temps
2024-2025;Ligue des Champions;Paris Saint Germain – Liverpool;;Canal + Live 1 · 4,30 Go
2024-2025;Ligue des Champions;Liverpool – Paris Saint Germain;;Canal + Foot · 6,13 Go
2024-2025;Ligue des Champions;Paris Saint Germain – Aston Villa;;Canal + · 3,25 Go
2024-2025;Ligue des Champions;Paris Saint Germain – Arsenal;;Canal + · 3,34 Go
2024-2025;Ligue des Champions;Paris Saint Germain – Inter Milan;;Canal + · 17,6 Go · Français + Sound Stadium
2025-2026;Ligue 1;Paris Saint Germain – Olympique Lyonnais;;Ligue 1 + · 1,96 Go
2023-2024;La Liga;Deportivo Alavès – Atletico de Madrid;;La Liga TV BAR · 1,55 Go · Commence à la 25ème Minutes
2025-2026;La Liga;Celta Vigo – Atletico de Madrid;;Movistar LaLiga · 5,17 Go
2003-2004;Ligue des Champions;Real Madrid – AS Monaco;;TF1 · 1,43 Go
2003-2004;Ligue des Champions;AS Monaco – Real Madrid;;TF1 · 622 Mo
2005-2006;Ligue des Champions;Real Madrid – Olympiacos;;La 1 (TVE) · 3,42 Go
2011-2012;Ligue des Champions;Real Madrid – Bayern Munich;;Canal + · 1,21 Go
2008-2009;Ligue des Champions;FC Barcelone – Lyon;;TF1 · 650 Mo
2008-2009;Ligue des Champions;Chelsea – FC Barcelone;;Canal + España · 1,03 Go
2009-2010;Ligue des Champions;Arsenal – FC Barcelone;;Canal + France · 1,60 Go
2009-2010;Ligue des Champions;FC Barcelone – Inter Milan;;ITV 1 · 2,18 Go
2010-2011;Ligue des Champions;FC Barcelone – Manchester United;;TF1 · 3,88 Go
2012-2013;Ligue des Champions;FC Barcelone – AC Milan;;TVE HD / Bein Sports 1 · 1,43 Go · Versions FR et ES
2012-2013;Ligue des Champions;FC Barcelone – Bayern Munich;;Canal + France · 1,01 Go
2022-2023;Europa League;FC Barcelone – Manchester United;;RMC Story · 2,03 Go
2024-2025;Ligue des Champions;Inter Milan – FC Barcelone;;Canal + Foot · 3,20 Go
2025-2026;La Liga;Rayo Vallecano – FC Barcelona;;DAZN LaLiga · 5,17 Go
2024-2025;Scottish PremierShip;Glasgow Rangers – Celtic Glasgow;;Sky Sports Main Event · 4,01 Go
2024-2025;Scottish PremierShip;Celtic Glasgow – Glasgow Rangers;;Sky Sports Football · 2,59 Go
2016-2017;La Liga;Real Madrid – FC Barcelone;;Movistar Partidazo · 6,92 Go
2024-2025;La Liga;Real Madrid – FC Barcelone;;DAZN La Liga · 6,11 Go
2024-2025;Copa del Rey;Fc Barcelone – Real Madrid;;La 1 · 3,32 Go
2010-2011;Ligue des Champions;FC Barcelone – Real Madrid;;TF1 · 862 Mo
2025-2026;Ligue 1;Paris SG – Olympique de Marseille;;Ligue 1 + · 2,69 Go
`,
  f1: `
1993-04-11;Championnat du monde 1993;Grand Prix d'Europe (Donington);Vainqueur : Senna
1996-05-19;Championnat du monde 1996;Grand Prix de Monaco;Vainqueur : Panis
2008-11-02;Championnat du monde 2008;Grand Prix du Brésil;Vainqueur : Massa
2011-06-12;Championnat du monde 2011;Grand Prix du Canada;Vainqueur : Button
2020-09-06;Championnat du monde 2020;Grand Prix d'Italie;Vainqueur : Gasly
2021-12-12;Championnat du monde 2021;Grand Prix d'Abou Dabi;Vainqueur : Verstappen
`,
  baseball: `
2001-11-04;World Series, match 7;Arizona Diamondbacks – New York Yankees;3-2
2004-10-27;World Series, match 4;St. Louis Cardinals – Boston Red Sox;0-3
2016-11-02;World Series, match 7;Cleveland Indians – Chicago Cubs;7-8
2024-10-25;World Series, match 1;Los Angeles Dodgers – New York Yankees;6-3
`,
};
