// TA COLLECTION. Une ligne par enregistrement, champs séparés par des points-virgules :
// date (AAAA-MM-JJ) ou saison (2024 ou 2024-2025) ; compétition ; affiche ; résultat ; note (facultative)
// Football : importé du fichier Excel. F1 et baseball : vides, à remplir depuis le tableau de bord.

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
2010;Friendly;USA – Brésil;;ESPN · 3,07 Go
2025-2026;UEFA Supercup;Paris Saint Germain – Tottenham Hotspur;;Canal + Foot · 5,67 Go
1990;Coupe du Monde 1990;Brésil – Argentine;0-1;963 Mo
2010;Coupe du Monde 2010;Pays Bas – Espagne;0-1 a.p.;Al Jazeera · 1,31 Go
2014;Coupe du Monde 2014;Equateur – France;0-0;SATFEED · 6,22 Go
2018;Coupe du Monde 2018;Portugal – Espagne;3-3;3,65 Go
2018;Coupe du Monde 2018;France – Argentine;4-3;2,2 Go · Manque la deuxième mi-temps
2018;Coupe du Monde 2018;France – Croatie;4-2;12,5 Go
2004;Euro 2004;France – Angleterre;2-1;243 Mo
2008;Euro 2008;République Tchèque – Portugal;1-3;3,14 Go
2012;Euro 2012;Portugal – Espagne;0-0 (2-4 t.a.b.);Bein Sports · 1,37 Go · Rediffusion coupée en première mi-temps
2024;Euro 2024;Hongrie – Suisse;1-3;3,32 Go
2024;Euro 2024;Géorgie – République Tchèque;1-1;2,14 Go
2025;Euro Féminin 2025;Islande – Finlande;0-1;France 4 · 3,69 Go
2025;Euro Féminin 2025;Belgique – Italie;0-1;France 4 · 3,84 Go
2025;Euro Féminin 2025;Danemark – Suède;0-1;France 4 · 3,82 Go
2025;Coupe d'Afrique des Nations 2025;Maroc – Zambie;3-0;SATFEED · 25,2 Go
2025;Arab Cup;Comores – Arabie Saoudite;1-3;4,07 Go
2025;Arab Cup;Koweit – Jordanie;1-3;3,91 Go
2025;Arab Cup;Bahrein – Algérie;1-5;4,09 Go
2025;Arab Cup;Soudan – Irak;0-2;3,77 Go
2026-2027;UEFA Supercup;Paris Saint Germain – Aston Villa;2-1;1,59 Go
1989-1990;Ligue des Champions;AC Milan – Benfica;1-0;876 Mo · Coupe des Clubs Champions
1994-1995;Ligue des Champions;Paris Saint Germain – Bayern Munich;2-0;386 Mo
1994-1995;Ligue des Champions;Bayern Munich – Paris Saint Germain;0-1;775 Mo
1994-1995;Ligue des Champions;AC Milan – Paris Saint Germain;2-0;2,82 Go
1997-1998;Ligue des Champions;Steaua Bucarest – Paris Saint Germain;3-0;2,08 Go
1997-1998;Ligue des Champions;Bayern Munich – Paris Saint Germain;5-1;2,65 Go
1998-1999;Ligue des Champions;Manchester United – Bayern Munich;2-1;1,08 Go
1999-2000;Ligue des Champions;Real Madrid – Valence;3-0;2,17 Go
2000-2001;Ligue des Champions;Rosenborg – Paris Saint Germain;3-1;2 Go
2000-2001;Ligue des Champions;Paris Saint Germain – Rosenborg;7-2;2,72 Go
2000-2001;Ligue des Champions;AC Milan – Paris Saint Germain;1-1;686 Mo
2006-2007;Ligue des Champions;AC Milan – Manchester United;3-0;621 Mo
2007-2008;Ligue des Champions;AS Roma – Manchester United;0-2;337 Mo
2007-2008;Ligue des Champions;FC Barcelone – Manchester United;0-0;2,23 Go
2008-2009;Ligue des Champions;Real Madrid – Juventus;0-2;561 Mo
2009-2010;Ligue des Champions;Chelsea – Inter Milan;0-1;313 Mo
2011-2012;Ligue des Champions;Chelsea – FC Barcelone;1-0;352 Mo
2014-2015;Ligue des Champions;Juventus – Real Madrid;2-1;6,64 Go
2015-2016;Ligue des Champions;Real Madrid – Atletico de Madrid;1-1 (5-3 t.a.b.);2,7 Go
2021-2022;Ligue des Champions;Liverpool – Real Madrid;0-1;4,38 Go
2025-2026;Ligue des Champions;FC Barcelone – Paris Saint Germain;1-2;5,75 Go
2025-2026;Ligue des Champions;Bayer Leverkusen – Paris Saint Germain;2-7;3,75 Go
2025-2026;Ligue des Champions Féminine;Paris Saint Germain – Real Madrid;1-2;4,37 Go
1992-1993;Coupe UEFA;Paris Saint Germain – Anderlecht;0-0;648 Mo
1992-1993;Coupe UEFA;Paris Saint Germain – Juventus;0-1;714 Mo
2001-2002;Coupe UEFA;Paris Saint Germain – Rapid Vienne;4-0;773 Mo
2010-2011;Europa League;BATE Borisov – Paris Saint Germain;2-2;2,77 Go
1993-1994;Coupe des Coupes;APOEL Nicosie – Paris Saint Germain;0-1;354 Mo
1993-1994;Coupe des Coupes;Paris Saint Germain – APOEL Nicosie;2-0;628 Mo
1995-1996;Coupe des Coupes;Celtic Glasgow – Paris Saint Germain;0-3;940 Mo
1995-1996;Coupe des Coupes;Paris Saint Germain – Rapid Vienne;1-0;820 Mo
1996-1997;Coupe des Coupes;Paris Saint Germain – AEK Athènes;0-0;326 Mo
2024-2025;CAF Confederation Cup;Simba SC – RS Berkane;1-1;3,83 Go
1994-1995;Coupe de France;Paris Saint Germain – Strasbourg;1-0;874 Mo
2001-2002;Coupe de France;Paris Saint Germain – Lorient;0-1;803 Mo
2002-2003;Coupe de France;Paris Saint Germain – Olympique de Marseille;2-1 a.p.;1,06 Go
2003-2004;Coupe de France;Olympique de Marseille – Paris Saint Germain;1-2 a.p.;728 Mo
2003-2004;Coupe de France;Nantes – Paris Saint Germain;1-1 (3-4 t.a.b.);3,28 Go
2005-2006;Coupe de France;Olympique de Marseille – Paris Saint Germain;1-2;445 Mo
2008-2009;Coupe de France;Rodez – Paris Saint Germain;3-1 a.p.;3,62 Go
2015-2016;Coupe de France;Olympique de Marseille – Paris Saint Germain;2-4;3,34 Go
2024-2025;Coupe de France;Paris Saint Germain – Reims;3-0;4,72 Go
2025-2026;Coupe de France;Lens – Nice;3-1;4,97 Go
2002-2003;Coupe de la Ligue;Paris Saint Germain – Nantes;2-3;647 Mo
2004-2005;Coupe de la Ligue;Olympique de Marseille – Paris Saint Germain;2-3;2,07 Go
1996-1997;Ligue 1;Paris Saint Germain – Strasbourg;2-1;976 Mo
1998-1999;Ligue 1;Olympique Lyonnais – Paris Saint Germain;1-1;930 Mo
1999-2000;Ligue 1;Olympique de Marseille – Paris Saint Germain;4-1;555 Mo
2000-2001;Ligue 1;Saint-Étienne – Sedan;0-2;549 Mo
2000-2001;Ligue 1;Sedan – Auxerre;1-0;554 Mo
2001-2002;Ligue 1;Paris Saint Germain – Rennes;3-0;1,62 Go
2001-2002;Ligue 1;Paris Saint Germain – Montpellier;0-0;3,15 Go
2001-2002;Ligue 1;Paris Saint Germain – Bastia;1-0;Foot + · 720 Mo
2001-2002;Ligue 1;Olympique de Marseille – Paris Saint Germain;1-0;765 Mo
2001-2002;Ligue 1;Lille – Paris Saint Germain;1-0;2,22 Go
2002-2003;Ligue 1;Paris Saint Germain – Olympique de Marseille;3-0;1,93 Go
2002-2003;Ligue 1;Lens – Paris Saint Germain;3-2;764 Mo
2002-2003;Ligue 1;Olympique de Marseille – Paris Saint Germain;0-3;2,54 Go
2003-2004;Ligue 1;Olympique de Marseille – Paris Saint Germain;0-1;358 Mo
2003-2004;Ligue 1;Paris Saint Germain – Olympique de Marseille;2-1;1,26 Go
2006-2007;Ligue 1;Paris Saint Germain – AS Monaco;4-2;2,7 Go
2008-2009;Ligue 1;Olympique de Marseille – Paris Saint Germain;2-4;2,67 Go
2010-2011;Ligue 1;Multiplex (37e journée);;966 Mo
2011-2012;Ligue 1;Multiplex (1re journée);;2,15 Go
2011-2012;Ligue 1;Paris Saint Germain – Montpellier;2-2;792 Mo
2011-2012;Ligue 1;Nancy – Paris Saint Germain;2-1;866 Mo
2011-2012;Ligue 1;Lille – Paris Saint Germain;2-1;897 Mo
2011-2012;La Liga;FC Barcelone – Real Madrid;1-2;2,87 Go
2025-2026;La Liga;Getafe – Real Madrid;0-1;6,48 Go
2023-2024;Bundesliga;Stuttgart – Bayern Munich;3-1;4,25 Go
2008-2009;Premier League;Liverpool – Arsenal;4-4;2,94 Go
2011-2012;Premier League;Manchester City – Queens Park Rangers;3-2;Sky Sports · 2,63 Go
1999-2000;Serie A;Juventus – Reggina;1-1;Tele + · 512 Mo
1999-2000;Serie A;Reggina – Fiorentina;2-2;Tele + · 503 Mo
1999-2000;Serie A;Parme – Lazio;1-2;RAI · 369 Mo
1999-2000;Serie A;Lazio – AC Milan;4-4;SportMania · 2,17 Go
1999-2000;Serie A;Inter Milan – AC Milan;1-2;Tele + · 277 Mo
1999-2000;Serie A;AS Roma – Lazio;4-1;Stream · 349 Mo
1999-2000;Serie A;AC Milan – Reggina;2-2;Tele + · 587 Mo
1999-2000;Serie A;Bari – Inter Milan;2-1;Tele + · 368 Mo
1999-2000;Serie A;AC Milan – Juventus;2-0;SportMania · 2,28 Go
1999-2000;Serie A;Inter Milan – Reggina;1-1;Tele + · 350 Mo
1999-2000;Serie A;Vérone – Udinese;2-2;Tele + · 630 Mo
1999-2000;Serie A;Bologne – Lazio;2-3;SportMania · 338 Mo
1999-2000;Serie A;Lazio – Reggina;3-0;Stream · 629 Mo · Manque la première mi-temps
2000-2001;Serie A;AS Roma – Parme;3-1;2,68 Go
2004-2005;Serie A;AS Roma – Juventus;1-2;354 Mo
2008-2009;Serie A;Juventus – AC Milan;4-2;244 Mo
2026;Liga Profesional Argentina;Newell's Old Boys – San Lorenzo;0-0;794 Mo
2026;Liga Profesional Argentina;River Plate – Boca Juniors;0-1;1,12 Go
2026;Liga Profesional Argentina;Vélez Sarsfield – Newell's Old Boys;1-1;1,73 Go
2026;Liga Profesional Argentina;Lanús – Independiente;1-3;1004 Mo
`,
  f1: `
`,
  baseball: `
`,
};
