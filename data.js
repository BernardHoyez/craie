const S='https://craies.pages.dev/';
// [titre, "Nom:chemin|..."] : menu du site
const MENU=[
['Roche','Craie, nature:la-craie/|Milieu de formation:milieu_formation/|La mer de la craie:la-mer-de-la-craie/|Le climat d’alors:le-climat-dalors/|Genèse de la craie:craie/|Silex, nature:a-propos/test/|Origine de la silice:a-propos/test/origine_silice_silex/|Genèse du silex:a-propos/test/formation_silex/|Silex particuliers:silex_particuliers_formation/|Noms des silex:silex_terminologie/|Marnes:marnes/|Dolomie:dolomie/|Genèse de la dolomie:dolomie_formation/|Craie durcie:les-hard-grounds/'],
['Dépôt','Sédimentation:sedimentation/|Ondulations:geometries/|Déformations péné-contemporaines:deformations-pene-contemporaines/|Diagenèse:diagenese/'],
['Âge','Datation:datation/|Crétacé:le-cretace/|Étages:etages/|Cénomanien:cenomanien/|Turonien:turonien/|Coniacien:coniacien/|Santonien:santonien/|Campanien:campanien/|Séquences:evenementielle/|Cycles:stratigraphie_cyclique/|Forçage astronomique:forcage_astronomique/|Méthodologie:methodes_cyclostrati/|Stratigraphie chimique:stratigraphie_chimique/|Carbone 13:delta_c_13/|Oxygène 18:delta_18_o/|Proxies:marqueurs_chimiques/'],
['Événements','Présentation:evenement/|Liste:liste_evenementielle/|Volcaniques:volcaniques/|Sismiques:sismiques_evenements/|Chimiques:chimiques_evenements/|Courantologiques:courantologiques_evenements/'],
['Faune','Fossiles:fossiles/|Macrofaune:macrofaune-2/|Céphalopodes:cephalopodes/|Bivalves:bivalves/|Échinoïdes:echinoides/|Autres groupes:autres_macrofossiles/|Micro et nannofaune:microfaune-2/|Coccolithes:coccolithes/|Foraminifères:foraminiferes/|Dinoflagellés:dinoflagelles-2/|Ichnofaune:ichnofaune-2/'],
['Tectonique','Cartographie:cartographie/|Héritage:tectonique_blocs/|Contexte global:tectonique_contexte/|Déformations:structures/|Fractures:fracturation/|Plis:tectonique_plis/|Stylolithes:tectonique_stylolithes/'],
['Paysages','Géomorphologie:geomorphologie/|Recul des falaises:recul/|Éboulements:eboulements/|Karst:karst/|Manche:manche/|Glaciations:glaciations/|Beaux sites:top_sites/'],
['Circuits','Présentation:circuits/|Le Havre:circuits/havre_excursions/|Fécamp:circuits/fecamp_excursions/|Saint-Valéry:circuits_stvalery/|Dieppe:excursions_dieppe/|Criel:circuits_criel/|Ault:circuit_ault/|Ailleurs:ailleurs/|E-terrain:e_terrain/'],
['Usages','Présentation:usages/|Tourisme:tourisme/|Extraction:extraction/|Hydrogéologie:hydrogeologie/|Sélection:en_resume/']
].map(([t,l])=>[t,l.split('|').map(x=>x.split(':'))]);
