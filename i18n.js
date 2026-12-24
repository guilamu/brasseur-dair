/* =============================================
   BRASSE — i18n Translation Dictionary and Engine
   ============================================= */

window.I18n = {
    lang: 'fr',
    unit: 'metric',
    translations: {
        fr: {
            // General & Header
            "app_title": "Brasseur d'Air",
            "meta_title": "BRASSE — Placement de brasseurs d'air",
            "meta_desc": "Outil de dimensionnement et placement optimal de brasseurs d'air plafonniers selon les règles BRASSE.",
            "header_subtitle": "Outil de dimensionnement & placement optimal, basé sur les publications ADEME du programme BRASSE.",
            "header_btn_why": "Pourquoi le brasseur d'air ?",
            "header_btn_sizing": "Outil Calepinage",
            "header_btn_comparatif": "Comparatif BRASSE II",
            "comparatif_title": "Comparatif brasseurs d'air — Projet BRASSE II (2025)",
            "comparatif_desc": "Tableau comparatif des 48 brasseurs d'air plafonniers testés dans le cadre du projet BRASSE II. Filtrez par marque, diamètre, bruit et performances.",
            "comparatif_hero_title": "Caractéristiques des brasseurs d'air — Projet BRASSE II",
            "comparatif_hero_desc": "Données extraites des annexes (pages 59-72) du rapport <em>« Brasseurs d'air : une solution de sobriété et d'efficacité — Caractérisation du marché et évaluation des performances »</em>, Juin 2025. &mdash; 48 configurations testées (section 9.1 aéraulique + section 9.2 acoustique).",
            "comparatif_filters": "Filtres",
            "comparatif_label_id": "ID (recherche)",
            "comparatif_label_brand": "Marque",
            "comparatif_label_model": "Modèle (recherche)",
            "comparatif_label_blades": "Nombre de pales",
            "comparatif_label_diam": "Diamètre (cm) min / max",
            "comparatif_label_dist": "Distance plafond (m) min / max",
            "comparatif_label_speeds": "Nombre de vitesses",
            "comparatif_label_db": "Bruit max dB(A) ≤",
            "comparatif_label_rpm": "RPM max ≤",
            "comparatif_label_power": "Puissance max (W) ≤",
            "comparatif_all_marques": "Toutes",
            "comparatif_all": "Tous",
            "comparatif_reset": "Réinitialiser",
            "comparatif_stats_displayed": "configuration(s) affichée(s)",
            "comparatif_stats_out_of": "sur",
            "comparatif_stats_total": "au total",
            "comparatif_th_id": "ID",
            "comparatif_th_brand": "Marque",
            "comparatif_th_model": "Modèle",
            "comparatif_th_blades": "Pales",
            "comparatif_th_diam": "Diamètre (cm)",
            "comparatif_th_dist": "Dist. plafond (m)",
            "comparatif_th_speeds": "Nb vitesses",
            "comparatif_th_rpm_min": "RPM min",
            "comparatif_th_rpm_max": "RPM max",
            "comparatif_th_db_min": "dB(A) min",
            "comparatif_th_db_max": "dB(A) max",
            "comparatif_th_p_min": "P min (W)",
            "comparatif_th_p_max": "P max (W)",
            "comparatif_th_v_min": "V. moy. min (m/s)",
            "comparatif_th_v_max": "V. moy. max (m/s)",
            "comparatif_th_ce_min": "CE min (°C)",
            "comparatif_th_ce_max": "CE max (°C)",
            "comparatif_th_details": "Détails",
            "comparatif_footer_note": "<strong>Source :</strong> Sections 9.1 (Tableaux 4 &amp; 5 : performances aérauliques) et 9.2 (niveau de puissance acoustique) du rapport BRASSE II.<br>&bull; <strong>Section 9.2</strong> (acoustique) : diamètre, nombre de pales, distance plafond, et pour chaque vitesse V1…Vn : RPM et niveau de puissance dB(A). Les colonnes RPM min/max, dB(A) min/max et nb vitesses en découlent.<br>&bull; <strong>Section 9.1</strong> (aéraulique) : puissance électrique min/max (W), vitesse moyenne min/max (m/s), cooling effect (CE) min/max (°C).<br>&bull; 46 configurations sont présentes dans les deux sections ; <em>Wixled Taliou</em> n'a que les données aérauliques et <em>RSOnline</em> n'a que les données acoustiques.<br>&bull; <strong>V. air sous … dB(A)</strong> : vitesse du plus fort réglage qui reste sous la limite choisie. BRASSE II a mesuré la vitesse d'air au premier et au dernier réglage ; entre les deux, elle est estimée d'après la vitesse de rotation.<br>&bull; Code couleur bruit : <span class=\"db-low\">vert ≤ 30 dB(A)</span> &middot; <span class=\"db-mid\">orange 30-45 dB(A)</span> &middot; <span class=\"db-high\">rouge &gt; 45 dB(A)</span>.<br>&bull; Cliquez sur un en-tête pour trier ; cliquez sur « Détails » pour voir toutes les vitesses (RPM / dB(A)).",
            "theme_toggle_title": "Changer de thème",
            "theme_toggle_label": "Basculer le thème clair / sombre",

            // Disclaimer modal (first-load validation)
            "disclaimer_title": "Avertissement",
            "disclaimer_body": "Cette application est un prototype indépendant fondé sur des travaux publics de recherche de l’ADEME. Elle n’a pas encore été validée par les équipes du projet BRASSE et ne doit pas être confondue avec l’outil officiel en cours de développement. Les résultats fournis sont donnés à titre indicatif et doivent être interprétés avec prudence.",
            "disclaimer_accept": "J'ai compris",

            // Input Panel
            "panel_settings": "📐 Paramètres",
            "room_dimensions": "Dimensions de la pièce",
            "label_length": "Longueur",
            "label_width": "Largeur",
            "label_height": "Hauteur sous plafond",
            "room_usage": "Usage de la pièce",
            "label_activity": "Type d'activité",
            "usage_chambre": "🛏️ Chambre / Repos",
            "usage_sejour": "🛋️ Séjour / Activités douces",
            "usage_bureau": "💼 Bureau / Tertiaire",
            "usage_scolaire": "🏫 Scolaire / Enseignement",
            "usage_sport": "🏃 Sport / Activités soutenues",
            "fan_count_group": "Nombre de brasseurs",
            "fan_count_label": "Brasseurs à installer",
            "fan_count_hint_auto": "Les nombres proposés respectent toutes les limites dans cette pièce.",
            "fan_count_hint_departs": "Les nombres proposés respectent toutes les limites dans cette pièce, sauf la règle 3 quand c'est indiqué.",
            "fan_count_warning_ff": "Zones allongées (facteur de forme {0}) : l'air sera réparti moins régulièrement.",
            "fan_diameter_group": "Brasseur d'air <span class=\"optional-tag\">optionnel</span>",
            "fan_diameter_label": "Diamètre du brasseur",
            "fan_diameter_hint": "Laissez vide pour un calcul automatique",
            "v_target_label": "Vitesse d'air cible",
            "dba_target_label": "Bruit max acceptable",
            "met_label": "Métabolisme",

            // Results Panel
            "panel_results": "📊 Résultats",
            "results_placeholder": "Renseignez les dimensions de votre pièce pour voir le placement optimal se mettre à jour automatiquement.",
            "card_fans": "Brasseur(s)",
            "card_diameter": "Diamètre (cm)",
            "card_mounting": "Montage",
            "card_ce": "Effet rafraîchissant (°C)",
            "constraints_title": "Critères BRASSE",
            "explanation_title": "Explication du choix",
            "view_plan": "Vue en plan",
            "view_section": "Vue en coupe",
            "metrics_title": "Métriques détaillées",
            "diameter_rec_title": "Diamètre recommandé",
            "market_note": "Afin d'optimiser l'acoustique et la pérennité de votre brasseur, privilégiez un modèle avec fixation sur rotule/pivot.",

            // Footer
            "footer_intro": "Cette application indépendante s'appuie sur les publications ADEME du programme BRASSE.",
            "footer_sources_brasse1": "BRASSE, Brasseurs d'air, une solution de sobriété et d'efficacité",
            "footer_sources_brasse1_credits": "Crédits : Envirobat BDM, Surya Consultants, ISEA Projects, ADEME.",
            "footer_sources_brasse2": "BRASSE II : Base de données des performances de 50 brasseurs d'air plafonniers à pales",
            "footer_sources_brasse2_credits": "Crédits : Surya Consultants, LASA.",
            "footer_rules_interpretation": "Les règles de calepinage, indicateurs de performance et données marché affichés ici sont une interprétation de ces travaux publics.",
            "footer_code_source": "Code source",
            "footer_version": "Version 0.10.3",
            "footer_disclaimer": "Cet outil est fourni à titre indicatif. Consultez un professionnel pour toute installation.",

            // Dynamic strings, Errors, Tooltips
            "form_factor_tooltip": "Rapport entre la plus grande et la plus petite dimension d'une zone. Plus il est proche de 1, plus la zone est proche d'un carré et plus la diffusion de l'air a des chances d'être régulière.",
            "mounting_tooltip_standard": "Montage de référence avec une retombée d'environ 0,35 fois le diamètre. C'est le cas le plus favorable pour la performance.",
            "mounting_tooltip_low_profile": "Montage plus proche du plafond, utilisé quand la hauteur manque pour un standard. Le brassage reste bon, mais la performance est un peu moins favorable.",
            

            // Constraints labels & values
            "constraint_fcc": "Facteur de couverture (FCC)",
            "constraint_ff": "Facteur de forme (FF)",
            "constraint_wall": "Distance aux murs",
            "constraint_inter": "Distance entre brasseurs",
            "constraint_mounting": "Distance du plafond aux pales",
            "constraint_blade_height": "Hauteur des pales : sécurité",
            "constraint_na_single": "Sans objet (1 seul)",
            "constraint_diameter": "Diamètre",
            "constraint_symmetry": "Symétrie",
            "constraint_blades_comfort": "Hauteur des pales : sensation d'écrasement",
            "constraint_blades_flow": "Hauteur des pales : écoulement de l'air",
            "constraint_blades_high": "Hauteur des pales : vitesse d'air",
            "criteria_th_status": "Respecté",
            "criteria_th_name": "Critère",
            "criteria_th_formula": "Formule",
            "criteria_th_target": "Borne ou cible",
            "criteria_th_value": "Configuration proposée",
            "criteria_rule": "Règle {0}",
            "criteria_symbols": "D : diamètre du brasseur. a et b : grand et petit côté de la zone de chaque brasseur ; S : sa surface. P : du centre du brasseur au mur le plus proche. E : entre les centres de deux brasseurs voisins. HSP : hauteur sous plafond. H : du sol aux pales. M : du plafond aux pales.",
            "criteria_source": "Règles de calepinage du projet BRASSE, version 1.0 (octobre 2023). Le signe ⚠️ marque un écart à une recommandation, sans dépassement d'une limite.",
            "formula_diameter": "D ≤ la plus petite valeur entre 0,4 √S, P, E ÷ 2,5 et (HSP − H minimale) ÷ 0,25",
            "formula_symmetry": "Centre à a ÷ 2 et b ÷ 2",
            "formula_ff": "FF = a ÷ b",
            "formula_fcc": "FCC = D ÷ √S",
            "formula_wall": "P ≥ D",
            "formula_inter": "E ≥ 2,5 D",
            "formula_mounting": "M = HSP − H ; M ≥ 0,25 D",
            "formula_blade_height": "H ≥ H minimale",
            "formula_blades_comfort": "H ≥ 1,4 D",
            "formula_blades_flow": "H ≥ 0,8 D",
            "formula_blades_high": "H ≤ 2 D",
            "aim_diameter": "cible : le plus grand possible",
            "aim_symmetry": "centre de la zone",
            "aim_ff_cells": "celui de la pièce ; cible : 1",
            "aim_ff_room": "au-delà, découper la pièce ; cible : 1",
            "aim_fcc": "cible : {0}",
            "aim_mounting": "cible : {0} (0,35 D)",
            "aim_brise": "guide BRISE, p. 62 ; BRASSE : {0}",
            "aim_recommended": "recommandation",
            "detail_ff_worse": "zones plus allongées que la pièce",
            "detail_ff_long": "zone allongée",
            "detail_low_profile": "low-profile : environ 15 % de vitesse d'air en moins",

            // Constraint Failures Badges
            "badge_fcc": "Diamètre hors plage pour la surface traitée",
            "badge_wall": "Distance au mur insuffisante",
            "badge_inter": "Entraxe insuffisant",
            "badge_mounting": "Distance de montage trop faible",
            "badge_blade_height": "Hauteur des pales insuffisante",

            // Canvas Labels
            "canvas_ceiling": "Plafond",
            "canvas_floor": "Sol",
            "canvas_security": "Sécurité",
            "canvas_hsp": "H",
            "canvas_mounting": "Montage {0}",

            // Limits descriptions
            "limit_surface_size": "la taille de la surface à ventiler",
            "limit_wall_distance": "la distance aux murs",
            "limit_inter_fan_distance": "la distance entre brasseurs",
            "limit_available_height": "la hauteur disponible",
            "limit_and": " et ",

            // Detailed metrics table rows
            "metric_room_area": "Surface pièce",
            "metric_cell_count": "Nb cellules",
            "metric_cell_dim": "Dim. cellule",
            "metric_cell_area": "Surface cellule",
            "metric_d_ideal": "D idéal",
            "metric_d_min": "D min (FCC = 0,2)",
            "metric_d_max_fcc": "D max (FCC = 0,4)",
            "metric_d_max_global": "D max global",
            "metric_h_mounting": "Plafond – pales",
            "metric_h_blades": "Sol – pales",
            "metric_v_air": "V air selon l'usage",

            // Explanations text parts
            "explanation_single_cell": "La pièce est traitée comme une seule zone de {0} sur {1}. Son {2} est de {3}.",
            "explanation_multi_cell": "La pièce de {0} sur {1} est découpée en {2} × {3} = {4} zones identiques de {5} sur {6}. Le {7} de chaque zone est de {8}, contre {9} pour la pièce entière.",
            "explanation_single_placement": "Le brasseur est au centre de la pièce, à {0} et {1} des murs. Le mur le plus proche est à {2}.",
            "explanation_multi_placement": "Chaque brasseur est au centre de sa zone. Le mur le plus proche est à {0} et deux brasseurs voisins sont à {1} l'un de l'autre, de centre à centre.",
            "explanation_diameter": "Le diamètre conseillé est de {0}. Tout diamètre entre {1} et {2} convient ; le plus grand est le meilleur pour le confort. Ici, il est limité par {3}.",
            "explanation_mounting": "Montage {0} : les pales tournent à {1} du sol et à {2} sous le plafond, au-dessus de la hauteur minimale de {3}.",
            "explanation_mounting_standard": "C'est la distance au plafond recommandée.",
            "explanation_mounting_low_profile": "Les pales sont au plus bas autorisé : choisissez un modèle dont les pales sont à {0} au plus du plafond. Le rapport BRASSE estime la perte de vitesse d'air à environ 15 % quand elles se rapprochent autant du plafond.",
            "explanation_performance": "Pour cet usage, la vitesse d'air à régler est de {0}, soit un effet rafraîchissant de {1}. À pleine vitesse, les modèles de cette taille testés par BRASSE II atteignent {2} (valeur médiane). Ces mesures valent dans la zone balayée par le brasseur ; l'effet est moindre dans les coins.",

            // Calculator: fields, messages and explanations
            "label_security": "Hauteur minimale des pales",
            "security_option_213": "{0} : minimum du rapport BRASSE",
            "security_option_230": "{0} : guide BRISE, lieux recevant du public",
            "security_hint": "2,30 m est proposé d'office pour les bureaux et les écoles.",
            "security_hint_imp": "7,5 ft est proposé d'office pour les bureaux et les écoles.",
            "fan_count_auto": "Automatique ({0} conseillé)",
            "fan_count_auto_none": "Automatique",
            "fan_count_option": "{0} × {1}",
            "fan_count_option_departs": "{0} × {1} (s'écarte de la règle 3)",
            "options_departs": "s'écarte de la règle 3",
            "layout_one": "{0} brasseur de {1}",
            "layout_several": "{0} brasseurs de {1}",
            "alternative_offer": "Autre proposition, si l'on accepte de s'écarter un peu de la règle 3 de BRASSE : {0}. Le facteur de forme des zones serait de {1}, au lieu de {2} au plus, et le facteur de couverture de {3}, au lieu de {4}.",
            "alternative_shown": "Cette proposition s'écarte de la règle 3 de BRASSE : le facteur de forme des zones est de {0}, au lieu de {1} au plus. En respectant toutes les règles, le calcul conseille {2}.",
            "alternative_only": "Avec ces choix, aucune implantation ne respecte la règle 3 de BRASSE. Celle-ci est la meilleure des autres : le facteur de forme des zones est de {0}, au lieu de {1} au plus.",
            "alternative_choose": "Voir cette proposition",
            "alternative_back": "Revenir à la proposition conseillée",
            "fan_count_hint_chosen": "Nombre conseillé pour cette pièce : {0}.",
            "fan_count_hint_chosen_diameter": "Nombre conseillé avec ce diamètre : {0}.",
            "fan_count_hint_none": "Aucun nombre de brasseurs ne convient avec ce diamètre.",
            "fan_diameter_placeholder": "Auto",
            "diameter_chosen_title": "Diamètre choisi",
            "diameter_reset": "Revenir au diamètre automatique",
            "diameter_slider_label": "Régler le diamètre",
            "diameter_range_none": "Aucun diamètre courant ne convient à cette implantation.",
            "notice_failures": "Ce diamètre ne respecte pas toutes les règles dans cette pièce. Les points en cause sont signalés ci-dessous.",
            "notice_large": "Très grand modèle (plus de 2,13 m) : BRASSE II n'en a pas testé, l'effet n'est donc pas estimé.",
            "notice_large_imp": "Très grand modèle (plus de 7 ft) : BRASSE II n'en a pas testé, l'effet n'est donc pas estimé.",
            "notice_untested": "BRASSE II n'a testé aucun modèle de ce diamètre : l'effet n'est donc pas estimé.",
            "notice_target": "Les modèles testés de cette taille atteignent {0} environ à pleine vitesse, moins que la vitesse visée pour cet usage ({1}). Un modèle rapide sera nécessaire.",
            "status_pass": "Respecté",
            "status_warn": "À surveiller",
            "status_fail": "Non respecté",
            "error_field_range": "{0} : indiquez une valeur entre {1} et {2}.",
            "error_ceiling": "Le plafond est trop bas : il faut au moins {0} pour garder les pales à la hauteur choisie.",
            "error_narrow": "La pièce est trop étroite : il faut au moins {0} de largeur.",
            "error_small": "La pièce est trop petite pour un brasseur de 70 cm : comptez au moins {0} de côté.",
            "error_small_imp": "La pièce est trop petite pour un brasseur de 28 in : comptez au moins {0} de côté.",
            "error_large": "Il faudrait plus de {0} brasseurs pour couvrir cette pièce à cette hauteur de plafond. Faites le calcul zone par zone.",
            "error_no_layout": "Aucune implantation ne convient avec ces choix.",
            "canvas_plan_label": "Vue de dessus d'une pièce de {0} sur {1} avec {2} brasseur(s) : {3}.",
            "canvas_section_label": "Vue de côté : plafond à {0}, pales à {1} du sol et à {2} du plafond.",
            "canvas_row": "{0} brasseur(s) visible(s) sur {1}",
            "metric_d_chosen": "D choisi",
            "metric_v_reach": "V air à pleine vitesse",
            "limit_largest_tested": "la taille du plus grand modèle testé par BRASSE II",
            "limit_largest_made": "la taille des plus grands modèles du marché",
            "explanation_other_count": "Vous avez choisi {0} brasseur(s) ; le calcul en conseille {1}.",
            "explanation_elongated": "La zone est allongée : l'air sera réparti moins régulièrement vers les extrémités.",
            "explanation_diameter_chosen": "Vous avez choisi un diamètre de {0}. Tout diamètre entre {1} et {2} convient avec cette implantation ; le plus grand est le meilleur pour le confort.",
            "explanation_long_rod": "Le plafond est haut : une tige plus longue amène les pales à {0} du sol (2 fois le diamètre). Plus haut, l'air arriverait affaibli.",
            "explanation_too_high": "La hauteur minimale empêche de descendre sous {0} (2 fois le diamètre) : l'air arrivera un peu affaibli.",

            // Tested fans, rod length and noise
            "models_fit_one_near": "1 modèle testé par BRASSE II, de diamètre proche de celui choisi (à 10 % près), convient à cette implantation.",
            "models_fit_many_near": "{0} modèles testés par BRASSE II, de diamètre proche de celui choisi (à 10 % près), conviennent à cette implantation.",
            "models_none_large": "BRASSE II n'a pas testé de très grands modèles : les essais vont de {0} à {1} de diamètre.",
            "models_fit_one": "1 modèle testé par BRASSE II convient à cette implantation.",
            "models_fit_many": "{0} modèles testés par BRASSE II conviennent à cette implantation.",
            "models_single_reaches": "Il atteint la vitesse visée ({0}) ; les valeurs sont celles du plus petit réglage qui y arrive.",
            "models_single_slow": "Il n'atteint pas la vitesse visée ({0}), même à son réglage maximal.",
            "models_reach_none": "Aucun n'atteint la vitesse visée ({0}) : les plus rapides sont en tête, à leur réglage maximal.",
            "models_reach_one": "Un seul atteint la vitesse visée ({0}) : il est en tête, au plus petit réglage qui y arrive.",
            "models_reach_many": "{1} atteignent la vitesse visée ({0}) : les plus silencieux à cette vitesse sont en tête, au plus petit réglage qui y arrive.",
            "models_none_diameter": "Aucun modèle testé par BRASSE II ne mesure entre {0} et {1}. Les essais vont de {2} à {3} de diamètre.",
            "models_none_height": "Aucun modèle testé par BRASSE II ne convient : le plafond est trop bas pour leur tige. Cherchez un modèle dont les pales sont à {0} au plus du plafond.",
            "models_drop": "testé à {0}",
            "models_title": "Modèles testés qui conviennent",
            "models_th_model": "Modèle",
            "models_th_diameter": "Diamètre",
            "models_th_setting": "Réglage",
            "models_th_speed": "Vitesse d'air",
            "models_th_effect": "Effet",
            "models_th_noise": "Bruit (LwA)",
            "models_th_power": "Puissance max",
            "models_th_rod": "Tige",
            "models_setting": "{0} sur {1}",
            "models_slow": "trop lent pour cet usage",
            "models_rod_supplied": "fournie",
            "models_rod_extra": "+ {0} environ",
            "models_more": "Voir les {0} modèles",
            "models_less": "Voir moins de modèles",
            "models_note": "Le bruit est la puissance acoustique de l'appareil (LwA), mesurée en laboratoire : le niveau entendu dans la pièce est en général plus bas. BRASSE II a mesuré la vitesse d'air au premier et au dernier réglage ; entre les deux, elle est estimée d'après la vitesse de rotation. Sous la tige figure la distance entre le plafond et les pales pendant l'essai : une tige plus courte donne moins d'air. Vérifiez que le modèle est toujours vendu.",
            "metric_rod": "Rallonge de tige",
            "rod_ask": "à voir avec le fabricant",
            "rod_optional": "{0} conseillés",
            "explanation_rod_optional": "La tige fournie place en général les pales à {1} du plafond : une rallonge d'environ {0} les amène à la distance recommandée, sans être obligatoire.",
            "models_none_security": "Avec une hauteur minimale de {0}, le choix est plus large.",
            "rod_extra": "{0} environ",
            "rod_supplied": "aucune",
            "explanation_rod": "Prévoyez une rallonge d'environ {0} : les modèles testés ont en général leurs pales à {1} du plafond avec la tige fournie. Demandez-la au fabricant, une tige ne doit être ni coupée ni modifiée.",
            "comparatif_ph_id": "ex. : 0201ACR132",
            "comparatif_ph_model": "ex. : Haiku, Louisville…",
            "comparatif_ph_db": "ex. : 45",
            "comparatif_ph_rpm": "ex. : 200",
            "comparatif_ph_power": "ex. : 30",
            "comparatif_ph_quiet": "ex. : 0,6",
            "comparatif_label_quiet_limit": "Limite de bruit choisie",
            "comparatif_label_quiet_speed": "V. air (m/s) sous cette limite ≥",
            "comparatif_th_quiet": "V. air sous {0} dB(A) (m/s)",

            // Comparison, link, printed sheet
            "copy_link": "Copier le lien",
            "copy_done": "Lien copié.",
            "copy_failed": "Copie impossible : sélectionnez le lien et copiez-le.",
            "copy_fallback_label": "Lien à copier",
            "print_sheet": "Imprimer la fiche",
            "print_title": "Fiche d'implantation de brasseurs d'air",
            "print_room": "Pièce de {0} sur {1}, hauteur sous plafond {2}. Usage : {3}.",
            "print_link": "Retrouver ce calcul : {0}",
            "options_title": "Comparer selon le nombre de brasseurs",
            "options_th_count": "Brasseurs",
            "options_th_diameter": "Diamètre",
            "options_th_zone": "Zone de chacun",
            "options_th_coverage": "Couverture",
            "options_th_speed": "Vitesse d'air maximale",
            "options_th_noise": "Bruit total (LwA)",
            "options_th_action": "Choix",
            "options_recommended": "conseillé",
            "options_choose": "Voir",
            "options_shown": "Affiché",
            "options_choose_label": "Voir l'implantation à {0} brasseur(s)",
            "options_shown_label": "Implantation à {0} brasseur(s), affichée",
            "options_note": "Couverture : diamètre rapporté au côté de la zone, entre 20 et 40 % ; plus elle est élevée, plus la zone ventilée est large. Vitesse maximale : médiane des modèles testés de cette taille. Bruit total : tous les brasseurs ensemble, avec le modèle testé le plus silencieux à {0}.",
            "install_title": "Pour la pose",
            "install_positions": "Position des brasseurs",
            "install_heights": "Pales à {0} du sol et à {1} du plafond. Rallonge de tige : {2}.",
            "install_th_fan": "Brasseur",
            "install_th_left": "Centre depuis le mur gauche du plan",
            "install_th_top": "Centre depuis le mur haut du plan",
            "install_fixing": "<strong>Support :</strong> fixer dans le béton ou un élément de structure, jamais directement sur un faux plafond. Il doit supporter 10 fois le poids de l'appareil et ses vibrations. <small>Guide BRISE, p. 69, 90 et 91</small>",
            "install_anchors": "<strong>Ancrages :</strong> au moins deux points dans la structure du bâtiment. Sous un faux plafond ou en zone sismique 4 ou 5, ajouter un câble de sécurité, fixé lui aussi à la structure. <small>Guide BRISE, p. 69, 90 et 91</small>",
            "install_ball_joint": "<strong>Suspension :</strong> par rotule, obligatoirement. Les crochets sont proscrits. <small>Guide BRISE, p. 67 et 90</small>",
            "install_lights": "<strong>Luminaires :</strong> placer de préférence les pales plus haut que les luminaires. Sinon, les en éloigner de plus de 4 fois la différence de hauteur, pour éviter l'effet stroboscopique. <small>Guide BRISE, p. 62</small>",
            "install_rod": "<strong>Tige :</strong> demander au fabricant la bonne longueur. Personne d'autre ne doit modifier une tige. <small>BRASSE, règles de calepinage, règle 7</small>",
            "install_manual": "<strong>Notice :</strong> suivre les consignes du fabricant, qui priment sur cette fiche. <small>Guide BRISE, p. 90 ; BRASSE, règle 7</small>",
            "install_source": "Positions et hauteurs : règles de calepinage du projet BRASSE, version 1.0 (octobre 2023). Pages du guide BRISE : édition de février 2025.",

            // ==================== GIVONI PAGE ====================
            "givoni_title": "Comprendre le brasseur d'air : Le Diagramme de Givoni",
            "givoni_desc": "Découvrez le diagramme bioclimatique de Givoni interactif. Comprenez comment le brasseur d'air plafonnier améliore le confort thermique de façon sobre et durable en été comme en hiver.",
            "givoni_hero_title": "Pourquoi brasser de l'air chaud apporte-t-il du confort ?",
            "givoni_hero_desc": "Contrairement à la climatisation qui refroidit la température globale d'une pièce à grand renfort d'énergie, le brasseur d'air plafonnier agit directement sur le corps humain. Le <strong>Diagramme de Givoni</strong> démontre scientifiquement ce principe : en augmentant la vitesse de l'air, nous repoussons de plusieurs degrés la zone de confort thermique naturelle, pour une consommation électrique infime.",
            
            "givoni_sim_title": "Simulateur Bioclimatique de Givoni",
            "givoni_sim_helper": "Cliquez/glissez sur le graphique ou utilisez les curseurs",
            "givoni_x_axis": "Température Sèche de l'Air (°C)",
            "givoni_y_axis_specific": "Humidité Spécifique (g d'eau / kg d'air sec)",
            
            "slider_temp_title": "🌡️ Température Ambiante",
            "slider_hum_title": "💧 Humidité Relative",
            
            "diag_status_loading": "Analyse en cours...",
            "diag_title_base": "Confort Thermique de Base",
            "diag_desc_base": "Déterminez le confort en modifiant la température et l'humidité.",
            "diag_action_base": "Recommandation passive.",
            
            "fan_sim_state_stopped": "Brasseur d'air arrêté",
            "fan_sim_effect_none": "Aucun effet de rafraîchissement nécessaire",
            
            "explain_title": "L'utilité du Brasseur d'Air expliquée",
            
            // Tabs titles
            "tab_physio": "Physiologie",
            "tab_energy": "Énergie & Coûts",
            "tab_couplage": "Couplage Clim",
            "tab_saisons": "Saisons",
            
            // Tab 1: Physiologie contents
            "physio_title1": "Le ventilateur ne refroidit pas la pièce, il refroidit la peau",
            "physio_desc1": "C'est l'un des malentendus les plus courants : un brasseur d'air n'abaisse pas la température physique (mesurée par un thermomètre classique). En revanche, il modifie la <strong>température ressentie</strong> en agissant sur les mécanismes de régulation thermique du corps humain.",
            
            "physio_title2": "Deux effets physiques majeurs",
            "physio_desc2": "<strong>1. L'accélération de l'évaporation (Effet principal) :</strong> Notre peau évapore continuellement une infime pellicule d'eau (la transpiration). Le flux d'air accélère cette évaporation. Ce changement d'état liquide-gaz est endothermique : il absorbe directement la chaleur de notre épiderme, créant une baisse immédiate de température cutanée.<br><br><strong>2. La convection forcée :</strong> Notre corps chauffe naturellement l'air qui l'entoure immédiatement, créant une enveloppe d'air chaud et isolante (la couche limite). Le brasseur d'air balaie cette enveloppe chaude pour la remplacer par l'air ambiant de la pièce (s'il est plus frais que la température corporelle, soit < 37°C), facilitant la dissipation thermique de notre corps.",
            
            "physio_title3": "L'ordre de grandeur : 1 m/s rafraîchit d'environ 3,5°C",
            "physio_desc3": "Les études issues des travaux bioclimatiques de Givoni et les normes de confort (ASHRAE 55) s'accordent sur un fait majeur : une vitesse d'air moyenne de <strong>1 m/s</strong> au niveau des occupants équivaut à un rafraîchissement ressenti de <strong>2°C à 4°C</strong> de moins. Ainsi, à 30°C dans un espace brassé, votre corps se comporte exactement comme s'il faisait 26°C ou 27°C dans une pièce sans courant d'air.",

            // Tab 2: Énergie & Coûts contents
            "energy_title1": "L'incroyable efficacité énergétique du mouvement",
            "energy_desc1": "Sur le plan thermodynamique, modifier la température globale de milliers de mètres cubes d'air demande une quantité faramineuse d'énergie (utilisation d'un compresseur et cycle de réfrigération). Mettre en mouvement ce même volume pour refroidir uniquement les corps est infiniment plus sobre.",
            "energy_stat_ratio_num": "15x à 40x",
            "energy_stat_ratio_label": "Moins d'énergie qu'une clim",
            "energy_stat_power_num": "15 à 35 W",
            "energy_stat_power_label": "Puissance type d'un BAP",
            
            "energy_title2": "Comparatif direct de consommation (Données ADEME)",
            "energy_table_th_criterion": "Critère",
            "energy_table_th_ac": "Climatiseur (Chambre 12m²)",
            "energy_table_th_fan": "Brasseur d'Air Plafonnier",
            "energy_table_td_power_name": "Puissance électrique",
            "energy_table_td_power_ac": "1 000 W à 2 000 W",
            "energy_table_td_power_fan": "<strong>15 W à 35 W</strong> (Moteur DC)",
            "energy_table_td_consumption_name": "Consommation typique",
            "energy_table_td_consumption_ac": "500 kWh / an",
            "energy_table_td_consumption_fan": "<strong>15 à 36 kWh / an</strong> (7% de la clim !)",
            "energy_table_td_cost_name": "Coût de fonctionnement",
            "energy_table_td_cost_ac": "~120 € à 150 € / an",
            "energy_table_td_cost_fan": "<strong>~3 € à 8 € / an</strong>",
            "energy_table_td_carbon_name": "Impact carbone",
            "energy_table_td_carbon_ac": "Élevé (fluides frigorigènes + élec)",
            "energy_table_td_carbon_fan": "<strong>Négligeable</strong> (pas de fluides)",

            // Tab 3: Couplage Clim contents
            "couplage_title1": "Climatisation + Brasseur : L'alliance thermodynamique gagnante",
            "couplage_desc1": "Dans les zones tropicales humides ou pendant les canicules extrêmes, la ventilation seule peut ne pas suffire pour atteindre la zone de confort. La solution idéale n'est pas d'allumer la clim à fond, mais d'adopter un <strong>fonctionnement couplé</strong>.",
            "couplage_title2": "Remonter la consigne pour diviser les factures",
            "couplage_desc2": "En faisant fonctionner simultanément un brasseur d'air plafonnier, la sensation de fraîcheur de 2°C à 3°C vous permet de régler le thermostat de votre climatisation à <strong>27°C au lieu de 25°C</strong> (ou 28°C au lieu de 26°C).<br><br>En physique des bâtiments, <strong>chaque degré supplémentaire sur la consigne de climatisation réduit la consommation d'énergie de 7% à 10%</strong>.",
            "couplage_title3": "Résultats des Simulations Dynamiques (ADEME - BRASSE)",
            "couplage_subtitle3": "Études sur Pointe-à-Pitre (Guadeloupe)",
            "couplage_desc3": "Des simulations thermiques dynamiques (STD) réalisées dans le cadre du programme public BRASSE ont prouvé l'efficacité de ce couplage :",
            "couplage_li1": "<strong>Cas N°1 (Chambre) :</strong> Le couplage (clim réglée à 27°C + BAP) réduit la facture annuelle de climatisation de <strong>27%</strong> par rapport à une clim seule réglée à 25°C. La consommation du brasseur ne pèse que 7% du total.",
            "couplage_li2": "<strong>Cas N°2 (Bureau tertiaire) :</strong> La consigne relevée à 27°C avec le brasseur d'air génère <strong>20% d'économies d'énergie</strong> sur l'année. Le brasseur d'air ne représente que 4% des consommations du bureau.",

            // Tab 4: Saisons contents
            "saisons_title1": "Le mode été : Confort direct par flux vertical",
            "saisons_desc1": "En été (ou en climat tropical permanent), le brasseur tourne le plus souvent dans le <strong>sens antihoraire</strong>, vu d'en bas, pour souffler l'air vers le bas. Ce flux d'air balaie la peau des occupants et accélère l'évaporation de la sueur. En cas de doute, suivez la notice : sous l'appareil, on doit sentir l'air descendre.",
            "saisons_title2": "Le mode hiver : La déstratification thermique",
            "saisons_desc2": "C'est une loi physique incontournable : l'air chaud (plus léger) monte par convection naturelle et s'accumule sous le plafond. Dans une pièce haute de plafond, l'écart de température peut atteindre 5°C à 10°C entre le sol et le plafond (gaspillage d'énergie massif !).<br><br>En hiver, le brasseur d'air est utilisé pour la <strong>déstratification</strong> :",
            "saisons_li1": "Il tourne en <strong>mode inverse (sens horaire, vu d'en bas)</strong> à basse vitesse pour pousser l'air vers le plafond.",
            "saisons_li2": "L'air s'étale sur le plafond et redescend doucement le long des murs sans générer de courant d'air direct froid sur les personnes.",
            "saisons_li3": "Cela homogénéise la chaleur dans toute la pièce, augmentant le confort au niveau du sol et réduisant les besoins de chauffage de l'ordre de <strong>5% à 10%</strong>.",

            // Givoni zones dictionary
            "givoni_chart_label": "Diagramme de Givoni : température en abscisse, humidité en ordonnée. Les deux curseurs placés dessous règlent les mêmes valeurs.",
            "zone_dry_name": "Température agréable, air sec",
            "zone_dry_statusText": "Air trop sec",
            "zone_dry_desc": "La température est confortable, aucun rafraîchissement n'est nécessaire. L'air est en revanche plus sec que la zone de confort, ce qui peut irriter les yeux et la gorge.",
            "zone_dry_action": "💧 Rien à refroidir. Un peu d'humidité (plantes, linge qui sèche, humidificateur) suffit.",
            "zone_dry_fanLabel": "Brasseur d'air arrêté",
            "zone_dry_fanDesc": "Aucune ventilation nécessaire pour le confort thermique.",
            "zone_humid_name": "Température agréable, air humide",
            "zone_humid_statusText": "Air trop humide",
            "zone_humid_desc": "La température est confortable, mais l'air est plus humide que la zone de confort. L'air peut sembler lourd, et l'humidité favorise la condensation et les moisissures.",
            "zone_humid_action": "🪟 Aérez ou déshumidifiez. La climatisation n'est pas nécessaire.",
            "zone_humid_fanLabel": "Brasseur d'air lent (Vitesse 1-2)",
            "zone_humid_fanDesc": "Un léger mouvement d'air suffit à rendre l'air moins lourd.",
            "comparatif_details_show": "Voir détails",
            "comparatif_details_hide": "Masquer",
            "comparatif_detail_speed": "Vitesse",
            "comparatif_detail_rpm": "Tours par minute",
            "comparatif_detail_db": "Puissance acoustique dB(A)",
            "comparatif_diam_max_label": "Diamètre maximal (cm)",
            "comparatif_dist_max_label": "Distance maximale au plafond (m)",
            "zone_comfort_name": "Zone de Confort Naturel",
            "zone_comfort_statusText": "Confort optimal",
            "zone_comfort_desc": "Température et humidité idéales. Le métabolisme régule la chaleur corporelle sans assistance active. Profitez de ce confort passif.",
            "zone_comfort_action": "✅ Conditions parfaites. Aucun traitement thermique requis.",
            "zone_comfort_fanLabel": "Brasseur d'air arrêté",
            "zone_comfort_fanDesc": "Aucune ventilation nécessaire pour le confort thermique.",

            "zone_ventilation_name": "Zone de Confort Brasseur d'Air",
            "zone_ventilation_statusText": "Ventilation efficace",
            "zone_ventilation_desc": "La sensation de chaleur est lourde ou étouffante. La mise en mouvement de l'air à 1 m/s crée une sensation de fraîcheur immédiate de 2°C à 4°C, évacuant la sueur et ramenant le ressenti dans la zone de confort.",
            "zone_ventilation_action": "🌀 Brasseur d'air activé. Évite 100% de climatisation active.",
            "zone_ventilation_fanLabel": "Brasseur d'air activé (Vitesse 2-4)",
            "zone_ventilation_fanDesc": "Génère un flux d'air rafraîchissant de 0,6 à 1,0 m/s sur la peau.",

            "zone_inertia_name": "Inertie & Ventilation Nocturne",
            "zone_inertia_statusText": "Inertie recommandée",
            "zone_inertia_desc": "Climat chaud mais très sec. La chaleur diurne peut être absorbée par l'inertie de la structure du bâtiment. Une ventilation intensive la nuit refroidit les murs qui restituent la fraîcheur en journée.",
            "zone_inertia_action": "🏢 Fermez les fenêtres le jour, ventilez fortement la nuit.",
            "zone_inertia_fanLabel": "Brasseur d'air lent (Vitesse 1-2)",
            "zone_inertia_fanDesc": "Aide à brasser l'air sec et homogénéiser la température.",

            "zone_evaporative_name": "Rafraîchissement Évaporatif",
            "zone_evaporative_statusText": "Refroidissement adiabatique",
            "zone_evaporative_desc": "Climat extrêmement chaud et très sec. Ajouter de l'humidité à l'air (par brumisation ou refroidisseur évaporatif) absorbe les calories par transition de phase de l'eau, faisant chuter la température de l'air de plusieurs degrés.",
            "zone_evaporative_action": "💦 Solution optimale : Brumisation ou rafraîchisseur adiabatique.",
            "zone_evaporative_fanLabel": "Brasseur d'air en soutien",
            "zone_evaporative_fanDesc": "Aide à diffuser l'air refroidi par évaporation.",

            "zone_heating_name": "Chauffage requis (ou Déstratification)",
            "zone_heating_statusText": "Climat froid",
            "zone_heating_desc": "Températures trop basses pour le corps habillé léger. Si vous chauffez la pièce, l'air chaud montera stagner au plafond. Utilisez le brasseur d'air à très basse vitesse ou en rotation inversée pour faire redescendre cette chaleur (déstratification).",
            "zone_heating_action": "🔥 Allumez le chauffage + Brasseur d'air en mode déstratification (sens inverse).",
            "zone_heating_fanLabel": "Mode Déstratification Hiver activé",
            "zone_heating_fanDesc": "Fait redescendre l'air chaud accumulé au plafond sans courant d'air froid.",

            "zone_climatisation_name": "Climatisation nécessaire (Couplage optimal BAP)",
            "zone_climatisation_statusText": "Rafraîchissement requis",
            "zone_climatisation_desc": "Le climat dépasse les limites physiologiques de la simple ventilation (chaleur lourde extrême ou humidité saturée empêchant l'évaporation de la sueur). Une climatisation active est requise pour déshumidifier et refroidir l'espace.",
            "zone_climatisation_action": "❄️ Climatisation active. Réglez la consigne à 27°C et activez le brasseur d'air !",
            "zone_climatisation_fanLabel": "Couplage Clim + BAP (Économies -25%)",
            "zone_climatisation_fanDesc": "Permet de relever le thermostat de clim de 2°C pour un confort identique.",

            "chart_tooltip_format": "{0}°C, {1}% HR ({2} g/kg)",
            
            "diameter_range_label": "Diamètres possibles avec cette implantation : {0} à {1}",
            "explanation_fan_position": "brasseur {0} à {1} du mur gauche et {2} du mur haut",
            "facteur_de_forme_term": "facteur de forme",
            "Standard": "Standard",
            "Low-profile": "Low-profile",
            "Non conforme": "Non conforme",

            "unit_toggle_title": "Changer de système d'unités",
            "unit_toggle_label": "Basculer entre le système métrique et impérial",
            "unit_metric": "Métrique",
            "unit_imperial": "Impérial",

            "givoni_x_axis_imp": "Température Sèche de l'Air (°F)",
            "givoni_y_axis_specific_imp": "Humidité Spécifique (grains d'eau / lb d'air sec)",
            "chart_tooltip_format_imp": "{0}°F, {1}% HR ({2} grains/lb)",

            "card_diameter_imp": "Diamètre (in)",
            "card_ce_imp": "Effet rafraîchissant (°F)",



            "zone_ventilation_desc_imp": "La sensation de chaleur est lourde ou étouffante. La mise en mouvement de l'air à 197 fpm crée une sensation de fraîcheur immédiate de 3,6°F à 7,2°F, évacuant la sueur et ramenant le ressenti dans la zone de confort.",
            "zone_ventilation_fanDesc_imp": "Génère un flux d'air rafraîchissant de 118 à 197 fpm sur la peau.",
            "zone_climatisation_action_imp": "❄️ Climatisation active. Réglez la consigne à 81°F et activez le brasseur d'air !",
            "zone_climatisation_fanDesc_imp": "Permet de relever le thermostat de clim de 3,6°F pour un confort identique.",
            "physio_desc2_imp": "<strong>1. L'accélération de l'évaporation (Effet principal) :</strong> Notre peau évapore continuellement une infime pellicule d'eau (la transpiration). Le flux d'air accélère cette évaporation. Ce changement d'état liquide-gaz est endothermique : il absorbe directement la chaleur de notre épiderme, créant une baisse immédiate de température cutanée.<br><br><strong>2. La convection forcée :</strong> Notre corps chauffe naturellement l'air qui l'entoure immédiatement, créant une enveloppe d'air chaud et isolante (la couche limite). Le brasseur d'air balaie cette enveloppe chaude pour la remplacer par l'air ambiant de la pièce (s'il est plus frais que la température corporelle, soit < 98,6°F), facilitant la dissipation thermique de notre corps.",
            "physio_title3_imp": "L'ordre de grandeur : 197 fpm rafraîchissent d'environ 6,3°F",
            "physio_desc3_imp": "Les études issues des travaux bioclimatiques de Givoni et les normes de confort (ASHRAE 55) s'accordent sur un fait majeur : une vitesse d'air moyenne de <strong>197 fpm</strong> au niveau des occupants équivaut à un rafraîchissement ressenti de <strong>3,6°F à 7,2°F</strong> de moins. Ainsi, à 86°F dans un espace brassé, votre corps se comporte exactement comme s'il faisait 79°F ou 81°F dans une pièce sans courant d'air.",
            "energy_table_th_ac_imp": "Climatiseur (Chambre 130 sq ft)",
            "couplage_desc2_imp": "En faisant fonctionner simultanément un brasseur d'air plafonnier, la sensation de fraîcheur de 3,6°F à 5,4°F vous permet de régler le thermostat de votre climatisation à <strong>81°F au lieu de 77°F</strong> (ou 82°F au lieu de 79°F).<br><br>En physique des bâtiments, <strong>relever la consigne de climatisation de 1°C, soit 1,8°F, réduit la consommation d'énergie de 7% à 10%</strong>.",
            "couplage_li1_imp": "<strong>Cas N°1 (Chambre) :</strong> Le couplage (clim réglée à 81°F + BAP) réduit la facture annuelle de climatisation de <strong>27%</strong> par rapport à une clim seule réglée à 77°F. La consommation du brasseur ne pèse que 7% du total.",
            "couplage_li2_imp": "<strong>Cas N°2 (Bureau tertiaire) :</strong> La consigne relevée à 81°F avec le brasseur d'air génère <strong>20% d'économies d'énergie</strong> sur l'année. Le brasseur d'air ne représente que 4% des consommations du bureau.",
            "saisons_desc2_imp": "C'est une loi physique incontournable : l'air chaud (plus léger) monte par convection naturelle et s'accumule sous le plafond. Dans une pièce haute de plafond, l'écart de température peut atteindre 9°F à 18°F entre le sol et le plafond (gaspillage d'énergie massif !).<br><br>En hiver, le brasseur d'air est utilisé pour la <strong>déstratification</strong> :"
        },
        en: {
            // General & Header
            "app_title": "Ceiling Fan",
            "meta_title": "BRASSE — Ceiling Fan Placement",
            "meta_desc": "Tool for sizing and optimal placement of ceiling fans according to BRASSE guidelines.",
            "header_subtitle": "Sizing & optimal placement tool, based on ADEME publications from the BRASSE program.",
            "header_btn_why": "Why a ceiling fan?",
            "header_btn_sizing": "Sizing Tool",
            "header_btn_comparatif": "BRASSE II Comparison",
            "comparatif_title": "Ceiling Fan Comparison — BRASSE II Project (2025)",
            "comparatif_desc": "Comparative table of the 48 ceiling fans tested in the BRASSE II project. Filter by brand, diameter, noise, and performance.",
            "comparatif_hero_title": "Characteristics of Ceiling Fans — BRASSE II Project",
            "comparatif_hero_desc": "Data extracted from the annexes (pages 59-72) of the report <em>\"Ceiling fans: a frugal and efficient solution — Market characterization and performance evaluation\"</em>, June 2025. &mdash; 48 configurations tested (section 9.1 airflow + section 9.2 acoustics).",
            "comparatif_filters": "Filters",
            "comparatif_label_id": "ID (search)",
            "comparatif_label_brand": "Brand",
            "comparatif_label_model": "Model (search)",
            "comparatif_label_blades": "Number of blades",
            "comparatif_label_diam": "Diameter (cm) min / max",
            "comparatif_label_dist": "Ceiling dist. (m) min / max",
            "comparatif_label_speeds": "Number of speeds",
            "comparatif_label_db": "Max noise dB(A) ≤",
            "comparatif_label_rpm": "Max RPM ≤",
            "comparatif_label_power": "Max power (W) ≤",
            "comparatif_all_marques": "All",
            "comparatif_all": "All",
            "comparatif_reset": "Reset",
            "comparatif_stats_displayed": "configuration(s) displayed",
            "comparatif_stats_out_of": "out of",
            "comparatif_stats_total": "total",
            "comparatif_th_id": "ID",
            "comparatif_th_brand": "Brand",
            "comparatif_th_model": "Model",
            "comparatif_th_blades": "Blades",
            "comparatif_th_diam": "Diameter (cm)",
            "comparatif_th_dist": "Ceiling dist. (m)",
            "comparatif_th_speeds": "No. of speeds",
            "comparatif_th_rpm_min": "Min RPM",
            "comparatif_th_rpm_max": "Max RPM",
            "comparatif_th_db_min": "Min dB(A)",
            "comparatif_th_db_max": "Max dB(A)",
            "comparatif_th_p_min": "Min P (W)",
            "comparatif_th_p_max": "Max P (W)",
            "comparatif_th_v_min": "Min avg V (m/s)",
            "comparatif_th_v_max": "Max avg V (m/s)",
            "comparatif_th_ce_min": "Min CE (°C)",
            "comparatif_th_ce_max": "Max CE (°C)",
            "comparatif_th_details": "Details",
            "comparatif_footer_note": "<strong>Source:</strong> Sections 9.1 (Tables 4 &amp; 5: aerodynamic performance) and 9.2 (sound power level) of the BRASSE II report.<br>&bull; <strong>Section 9.2</strong> (acoustics): diameter, number of blades, ceiling distance, and for each speed V1…Vn: RPM and sound power level dB(A). The columns min/max RPM, min/max dB(A) and number of speeds are derived from this.<br>&bull; <strong>Section 9.1</strong> (aerodynamics): electric power min/max (W), average velocity min/max (m/s), cooling effect (CE) min/max (°C).<br>&bull; 46 configurations are present in both sections; <em>Wixled Taliou</em> only has aerodynamic data and <em>RSOnline</em> only has acoustic data.<br>&bull; <strong>Air speed under … dB(A)</strong>: speed at the highest setting that stays within the chosen limit. BRASSE II measured air speed at the first and last settings; in between, it is estimated from the rotation speed.<br>&bull; Noise color code: <span class=\"db-low\">green ≤ 30 dB(A)</span> &middot; <span class=\"db-mid\">orange 30-45 dB(A)</span> &middot; <span class=\"db-high\">red &gt; 45 dB(A)</span>.<br>&bull; Click a header to sort; click \"Details\" to view all speeds (RPM / dB(A)).",
            "theme_toggle_title": "Change theme",
            "theme_toggle_label": "Toggle light / dark theme",

            // Disclaimer modal (first-load validation)
            "disclaimer_title": "Disclaimer",
            "disclaimer_body": "This application is an independent prototype based on public ADEME research. It has not yet been validated by the BRASSE project team and should not be confused with the official tool currently under development. The results provided are indicative and should be interpreted with caution.",
            "disclaimer_accept": "I understand",

            // Input Panel
            "panel_settings": "📐 Settings",
            "room_dimensions": "Room Dimensions",
            "label_length": "Length",
            "label_width": "Width",
            "label_height": "Ceiling height",
            "room_usage": "Room Usage",
            "label_activity": "Activity Type",
            "usage_chambre": "🛏️ Bedroom / Rest",
            "usage_sejour": "🛋️ Living Room / Light Activities",
            "usage_bureau": "💼 Office / Commercial",
            "usage_scolaire": "🏫 School / Education",
            "usage_sport": "🏃 Sports / Intense Activities",
            "fan_count_group": "Number of Fans",
            "fan_count_label": "Fans to install",
            "fan_count_hint_auto": "Every number listed stays within all the limits in this room.",
            "fan_count_hint_departs": "Every number listed stays within all the limits in this room, except rule 3 where stated.",
            "fan_count_warning_ff": "Elongated zones (form factor {0}): air will be spread less evenly.",
            "fan_diameter_group": "Ceiling Fan <span class=\"optional-tag\">optional</span>",
            "fan_diameter_label": "Fan diameter",
            "fan_diameter_hint": "Leave empty for automatic calculation",
            "v_target_label": "Target air speed",
            "dba_target_label": "Max acceptable noise",
            "met_label": "Metabolism",

            // Results Panel
            "panel_results": "📊 Results",
            "results_placeholder": "Enter the dimensions of your room to see the optimal placement update automatically.",
            "card_fans": "Fan(s)",
            "card_diameter": "Diameter (cm)",
            "card_mounting": "Mounting",
            "card_ce": "Cooling Effect (°C)",
            "constraints_title": "BRASSE criteria",
            "explanation_title": "Sizing Explanation",
            "view_plan": "Plan View",
            "view_section": "Section View",
            "metrics_title": "Detailed Metrics",
            "diameter_rec_title": "Recommended Diameter",
            "market_note": "To optimize acoustics and the durability of your fan, prefer a model with a ball joint/pivot mounting.",

            // Footer
            "footer_intro": "This independent application is based on ADEME publications from the BRASSE program.",
            "footer_sources_brasse1": "BRASSE, Ceiling fans, a frugal and efficient solution",
            "footer_sources_brasse1_credits": "Credits: Envirobat BDM, Surya Consultants, ISEA Projects, ADEME.",
            "footer_sources_brasse2": "BRASSE II: Database of performances for 50 bladed ceiling fans",
            "footer_sources_brasse2_credits": "Credits: Surya Consultants, LASA.",
            "footer_rules_interpretation": "Sizing rules, performance indicators and market data displayed here are an interpretation of these public works.",
            "footer_code_source": "Source Code",
            "footer_version": "Version 0.10.3",
            "footer_disclaimer": "This tool is provided for information purposes only. Consult a professional for any installation.",

            // Dynamic strings, Errors, Tooltips
            "form_factor_tooltip": "Ratio between the largest and smallest dimensions of a zone. The closer it is to 1, the closer the zone is to a square and the more likely the air distribution is to be regular.",
            "mounting_tooltip_standard": "Reference mounting with a drop of about 0.35 times the diameter. This is the most favorable case for performance.",
            "mounting_tooltip_low_profile": "Mounting closer to the ceiling, used when height is lacking for a standard setup. Mixing remains good, but performance is slightly less favorable.",
            

            // Constraints labels & values
            "constraint_fcc": "Coverage factor (FCC)",
            "constraint_ff": "Form factor (FF)",
            "constraint_wall": "Distance to walls",
            "constraint_inter": "Distance between fans",
            "constraint_mounting": "Ceiling to blades",
            "constraint_blade_height": "Blade height: safety",
            "constraint_na_single": "N/A (single fan)",
            "constraint_diameter": "Diameter",
            "constraint_symmetry": "Symmetry",
            "constraint_blades_comfort": "Blade height: oppressive feeling",
            "constraint_blades_flow": "Blade height: air flow",
            "constraint_blades_high": "Blade height: air speed",
            "criteria_th_status": "Met",
            "criteria_th_name": "Criterion",
            "criteria_th_formula": "Formula",
            "criteria_th_target": "Limit or target",
            "criteria_th_value": "Proposed layout",
            "criteria_rule": "Rule {0}",
            "criteria_symbols": "D: fan diameter. a and b: long and short sides of each fan's zone; S: its area. P: from the fan center to the nearest wall. E: between the centers of two neighboring fans. HSP: ceiling height. H: from the floor to the blades. M: from the ceiling to the blades.",
            "criteria_source": "Layout rules of the BRASSE project, version 1.0 (October 2023). The ⚠️ sign marks a departure from a recommendation, with no limit exceeded.",
            "formula_diameter": "D ≤ the smallest of 0.4 √S, P, E ÷ 2.5 and (HSP − minimum H) ÷ 0.25",
            "formula_symmetry": "Center at a ÷ 2 and b ÷ 2",
            "formula_ff": "FF = a ÷ b",
            "formula_fcc": "FCC = D ÷ √S",
            "formula_wall": "P ≥ D",
            "formula_inter": "E ≥ 2.5 D",
            "formula_mounting": "M = HSP − H; M ≥ 0.25 D",
            "formula_blade_height": "H ≥ minimum H",
            "formula_blades_comfort": "H ≥ 1.4 D",
            "formula_blades_flow": "H ≥ 0.8 D",
            "formula_blades_high": "H ≤ 2 D",
            "aim_diameter": "target: as large as possible",
            "aim_symmetry": "center of the zone",
            "aim_ff_cells": "that of the room; target: 1",
            "aim_ff_room": "above, divide the room; target: 1",
            "aim_fcc": "target: {0}",
            "aim_mounting": "target: {0} (0.35 D)",
            "aim_brise": "BRISE guide, p. 62; BRASSE: {0}",
            "aim_recommended": "recommendation",
            "detail_ff_worse": "zones more elongated than the room",
            "detail_ff_long": "elongated zone",
            "detail_low_profile": "low-profile: about 15% less air speed",

            // Constraint Failures Badges
            "badge_fcc": "Diameter out of range for the area",
            "badge_wall": "Insufficient distance to wall",
            "badge_inter": "Insufficient spacing between fans",
            "badge_mounting": "Mounting distance too small",
            "badge_blade_height": "Insufficient blade height",

            // Canvas Labels
            "canvas_ceiling": "Ceiling",
            "canvas_floor": "Floor",
            "canvas_security": "Safety",
            "canvas_hsp": "H",
            "canvas_mounting": "{0} mounting",

            // Limits descriptions
            "limit_surface_size": "the size of the area to ventilate",
            "limit_wall_distance": "the distance to the walls",
            "limit_inter_fan_distance": "the distance between fans",
            "limit_available_height": "the available height",
            "limit_and": " and ",

            // Detailed metrics table rows
            "metric_room_area": "Room area",
            "metric_cell_count": "No. of cells",
            "metric_cell_dim": "Cell dim.",
            "metric_cell_area": "Cell area",
            "metric_d_ideal": "Ideal D",
            "metric_d_min": "Min D (FCC = 0.2)",
            "metric_d_max_fcc": "Max D (FCC = 0.4)",
            "metric_d_max_global": "Overall max D",
            "metric_h_mounting": "Ceiling to blades",
            "metric_h_blades": "Floor to blades",
            "metric_v_air": "Air speed for this usage",

            // Explanations text parts
            "explanation_single_cell": "The room is treated as a single {0} by {1} zone. Its {2} is {3}.",
            "explanation_multi_cell": "The {0} by {1} room is divided into {2} × {3} = {4} identical zones of {5} by {6}. The {7} of each zone is {8}, compared with {9} for the whole room.",
            "explanation_single_placement": "The fan is in the center of the room, {0} and {1} from the walls. The nearest wall is {2} away.",
            "explanation_multi_placement": "Each fan is in the center of its zone. The nearest wall is {0} away and neighboring fans are {1} apart, center to center.",
            "explanation_diameter": "The recommended diameter is {0}. Any diameter between {1} and {2} works; the largest is best for comfort. Here it is limited by {3}.",
            "explanation_mounting": "{0} mounting: the blades turn {1} above the floor and {2} below the ceiling, above the minimum height of {3}.",
            "explanation_mounting_standard": "This is the recommended distance to the ceiling.",
            "explanation_mounting_low_profile": "The blades are as low as allowed: choose a fan whose blades are no more than {0} below the ceiling. The BRASSE report puts the loss of air speed at about 15% when they get this close to the ceiling.",
            "explanation_performance": "For this usage, set the air speed to {0}, which gives a cooling effect of {1}. At full speed, the fans of this size tested by BRASSE II reach {2} (median). These figures apply to the area swept by the fan; the effect is weaker in the corners.",

            // Calculator: fields, messages and explanations
            "label_security": "Minimum blade height",
            "security_option_213": "{0}: BRASSE report minimum",
            "security_option_230": "{0}: BRISE guide, public buildings",
            "security_hint": "2.30 m is preset for offices and schools.",
            "security_hint_imp": "7.5 ft is preset for offices and schools.",
            "fan_count_auto": "Automatic ({0} recommended)",
            "fan_count_auto_none": "Automatic",
            "fan_count_option": "{0} × {1}",
            "fan_count_option_departs": "{0} × {1} (departs from rule 3)",
            "options_departs": "departs from rule 3",
            "layout_one": "{0} fan of {1}",
            "layout_several": "{0} fans of {1}",
            "alternative_offer": "Another option, if a small departure from BRASSE rule 3 is acceptable: {0}. The form factor of the zones would be {1}, instead of {2} at most, and the coverage factor {3}, instead of {4}.",
            "alternative_shown": "This option departs from BRASSE rule 3: the form factor of the zones is {0}, instead of {1} at most. With every rule met, the calculation recommends {2}.",
            "alternative_only": "With these choices, no layout meets BRASSE rule 3. This is the best of the others: the form factor of the zones is {0}, instead of {1} at most.",
            "alternative_choose": "View this option",
            "alternative_back": "Back to the recommended layout",
            "fan_count_hint_chosen": "Recommended number for this room: {0}.",
            "fan_count_hint_chosen_diameter": "Recommended number with this diameter: {0}.",
            "fan_count_hint_none": "No number of fans works with this diameter.",
            "fan_diameter_placeholder": "Auto",
            "diameter_chosen_title": "Chosen diameter",
            "diameter_reset": "Back to the automatic diameter",
            "diameter_slider_label": "Adjust the diameter",
            "diameter_range_none": "No common diameter works with this layout.",
            "notice_failures": "This diameter breaks some rules in this room. The points at issue are shown below.",
            "notice_large": "Very large fan (over 2.13 m): BRASSE II tested none, so the effect is not estimated.",
            "notice_large_imp": "Very large fan (over 7 ft): BRASSE II tested none, so the effect is not estimated.",
            "notice_untested": "BRASSE II tested no fan of this diameter, so the effect is not estimated.",
            "notice_target": "Tested fans of this size reach about {0} at full speed, less than the target for this usage ({1}). You will need a fast model.",
            "status_pass": "Met",
            "status_warn": "Worth checking",
            "status_fail": "Not met",
            "error_field_range": "{0}: enter a value between {1} and {2}.",
            "error_ceiling": "The ceiling is too low: at least {0} is needed to keep the blades at the chosen height.",
            "error_narrow": "The room is too narrow: at least {0} wide is needed.",
            "error_small": "The room is too small for a 70 cm fan: allow at least {0} on each side.",
            "error_small_imp": "The room is too small for a 28 in fan: allow at least {0} on each side.",
            "error_large": "Covering this room at this ceiling height would take more than {0} fans. Run the calculation one area at a time.",
            "error_no_layout": "No layout works with these choices.",
            "canvas_plan_label": "Top view of a {0} by {1} room with {2} fan(s): {3}.",
            "canvas_section_label": "Side view: ceiling at {0}, blades {1} above the floor and {2} below the ceiling.",
            "canvas_row": "{0} of {1} fan(s) visible",
            "metric_d_chosen": "Chosen D",
            "metric_v_reach": "Air speed at full speed",
            "limit_largest_tested": "the size of the largest fan tested by BRASSE II",
            "limit_largest_made": "the size of the largest fans on the market",
            "explanation_other_count": "You chose {0} fan(s); the calculation recommends {1}.",
            "explanation_elongated": "The zone is elongated: air will be spread less evenly towards the ends.",
            "explanation_diameter_chosen": "You chose a diameter of {0}. Any diameter between {1} and {2} works with this layout; the largest is best for comfort.",
            "explanation_long_rod": "The ceiling is high: a longer rod brings the blades down to {0} above the floor (twice the diameter). Any higher, the air would arrive weakened.",
            "explanation_too_high": "The minimum height prevents going below {0} (twice the diameter): the air will arrive slightly weakened.",

            // Tested fans, rod length and noise
            "models_fit_one_near": "1 fan tested by BRASSE II, close to the chosen diameter (within 10%), suits this layout.",
            "models_fit_many_near": "{0} fans tested by BRASSE II, close to the chosen diameter (within 10%), suit this layout.",
            "models_none_large": "BRASSE II did not test very large fans: the tests cover diameters from {0} to {1}.",
            "models_fit_one": "1 fan tested by BRASSE II suits this layout.",
            "models_fit_many": "{0} fans tested by BRASSE II suit this layout.",
            "models_single_reaches": "It reaches the target speed ({0}); the values are for the lowest setting that does.",
            "models_single_slow": "It does not reach the target speed ({0}), even at its highest setting.",
            "models_reach_none": "None reaches the target speed ({0}): the fastest come first, at their highest setting.",
            "models_reach_one": "Only one reaches the target speed ({0}): it comes first, at the lowest setting that does.",
            "models_reach_many": "{1} reach the target speed ({0}): the quietest at that speed come first, at the lowest setting that does.",
            "models_none_diameter": "No fan tested by BRASSE II measures between {0} and {1}. The tests cover diameters from {2} to {3}.",
            "models_none_height": "No fan tested by BRASSE II is suitable: the ceiling is too low for their rods. Look for a fan whose blades are no more than {0} below the ceiling.",
            "models_drop": "tested at {0}",
            "models_title": "Tested fans that suit this layout",
            "models_th_model": "Model",
            "models_th_diameter": "Diameter",
            "models_th_setting": "Setting",
            "models_th_speed": "Air speed",
            "models_th_effect": "Effect",
            "models_th_noise": "Noise (LwA)",
            "models_th_power": "Max power",
            "models_th_rod": "Rod",
            "models_setting": "{0} of {1}",
            "models_slow": "too slow for this usage",
            "models_rod_supplied": "supplied",
            "models_rod_extra": "+ {0} approx.",
            "models_more": "Show all {0} models",
            "models_less": "Show fewer models",
            "models_note": "Noise is the sound power level of the fan (LwA), measured in a laboratory: the level heard in the room is usually lower. BRASSE II measured air speed at the first and last settings; in between, it is estimated from the rotation speed. The value shown under the rod is the distance between the ceiling and the blades during the test: a shorter rod gives less air. Check that the model is still available.",
            "metric_rod": "Rod extension",
            "rod_ask": "ask the manufacturer",
            "rod_optional": "{0} advised",
            "explanation_rod_optional": "With the rod supplied, the blades are usually {1} below the ceiling: a rod about {0} longer brings them to the recommended distance, but it is not required.",
            "models_none_security": "A minimum height of {0} gives a wider choice.",
            "rod_extra": "about {0}",
            "rod_supplied": "none",
            "explanation_rod": "Plan for a rod about {0} longer: with the rod supplied, the blades of tested fans are usually {1} below the ceiling. Ask the manufacturer for it; a rod must never be cut or altered.",
            "comparatif_ph_id": "e.g. 0201ACR132",
            "comparatif_ph_model": "e.g. Haiku, Louisville…",
            "comparatif_ph_db": "e.g. 45",
            "comparatif_ph_rpm": "e.g. 200",
            "comparatif_ph_power": "e.g. 30",
            "comparatif_ph_quiet": "e.g. 0.6",
            "comparatif_label_quiet_limit": "Chosen noise limit",
            "comparatif_label_quiet_speed": "Air speed (m/s) within this limit ≥",
            "comparatif_th_quiet": "Air speed under {0} dB(A) (m/s)",

            // Comparison, link, printed sheet
            "copy_link": "Copy the link",
            "copy_done": "Link copied.",
            "copy_failed": "Copying failed: select the link and copy it.",
            "copy_fallback_label": "Link to copy",
            "print_sheet": "Print the sheet",
            "print_title": "Ceiling fan layout sheet",
            "print_room": "Room of {0} by {1}, ceiling height {2}. Usage: {3}.",
            "print_link": "Open this calculation: {0}",
            "options_title": "Compare by number of fans",
            "options_th_count": "Fans",
            "options_th_diameter": "Diameter",
            "options_th_zone": "Zone of each fan",
            "options_th_coverage": "Coverage",
            "options_th_speed": "Maximum air speed",
            "options_th_noise": "Total noise (LwA)",
            "options_th_action": "Choice",
            "options_recommended": "recommended",
            "options_choose": "View",
            "options_shown": "Shown",
            "options_choose_label": "View the layout with {0} fan(s)",
            "options_shown_label": "Layout with {0} fan(s), shown",
            "options_note": "Coverage: diameter compared with the side of the zone, between 20 and 40%; the higher it is, the wider the ventilated area. Maximum speed: median of the tested fans of this size. Total noise: all the fans together, with the tested fan that is quietest at {0}.",
            "install_title": "For the installer",
            "install_positions": "Position of the fans",
            "install_heights": "Blades {0} above the floor and {1} below the ceiling. Rod extension: {2}.",
            "install_th_fan": "Fan",
            "install_th_left": "Center from the left wall of the plan",
            "install_th_top": "Center from the top wall of the plan",
            "install_fixing": "<strong>Support:</strong> fix into concrete or a structural element, never directly onto a false ceiling. It must hold 10 times the weight of the fan and its vibrations. <small>BRISE guide, p. 69, 90 and 91</small>",
            "install_anchors": "<strong>Anchors:</strong> at least two points in the building structure. Under a false ceiling or in seismic zone 4 or 5, add a safety cable, also fixed to the structure. <small>BRISE guide, p. 69, 90 and 91</small>",
            "install_ball_joint": "<strong>Suspension:</strong> a ball joint is mandatory. Hooks are not allowed. <small>BRISE guide, p. 67 and 90</small>",
            "install_lights": "<strong>Lights:</strong> preferably place the blades higher than the lights. Otherwise, keep them away by more than 4 times the difference in height, to avoid a stroboscopic effect. <small>BRISE guide, p. 62</small>",
            "install_rod": "<strong>Rod:</strong> ask the manufacturer for the right length. Nobody else may alter a rod. <small>BRASSE, layout rules, rule 7</small>",
            "install_manual": "<strong>Manual:</strong> follow the manufacturer's instructions, which take precedence over this sheet. <small>BRISE guide, p. 90; BRASSE, rule 7</small>",
            "install_source": "Positions and heights: layout rules of the BRASSE project, version 1.0 (October 2023). Pages of the BRISE guide: February 2025 edition.",

            // ==================== GIVONI PAGE ====================
            "givoni_title": "Understanding the Ceiling Fan: The Givoni Diagram",
            "givoni_desc": "Discover the interactive Givoni bioclimatic diagram. Understand how a ceiling fan improves thermal comfort in an energy-frugal and sustainable way in both summer and winter.",
            "givoni_hero_title": "Why does moving warm air bring comfort?",
            "givoni_hero_desc": "Unlike air conditioning which cools the overall temperature of a room at high energy costs, a ceiling fan acts directly on the human body. The <strong>Givoni Diagram</strong> scientifically demonstrates this principle: by increasing the air speed, we extend the natural thermal comfort zone by several degrees, for a tiny electrical consumption.",
            
            "givoni_sim_title": "Givoni Bioclimatic Simulator",
            "givoni_sim_helper": "Click/drag on the chart or use the sliders",
            "givoni_x_axis": "Dry Bulb Air Temperature (°C)",
            "givoni_y_axis_specific": "Specific Humidity (g water / kg dry air)",
            
            "slider_temp_title": "🌡️ Ambient Temperature",
            "slider_hum_title": "💧 Relative Humidity",
            
            "diag_status_loading": "Analysis in progress...",
            "diag_title_base": "Basic Thermal Comfort",
            "diag_desc_base": "Determine comfort by changing temperature and humidity.",
            "diag_action_base": "Passive recommendation.",
            
            "fan_sim_state_stopped": "Ceiling fan stopped",
            "fan_sim_effect_none": "No cooling effect needed",
            
            "explain_title": "Sensing the Breeze: How Ceiling Fans Work",
            
            // Tabs titles
            "tab_physio": "Physiology",
            "tab_energy": "Energy & Costs",
            "tab_couplage": "AC Coupling",
            "tab_saisons": "Seasons",
            
            // Tab 1: Physiology contents
            "physio_title1": "Fans do not cool the room, they cool your skin",
            "physio_desc1": "This is one of the most common misunderstandings: a ceiling fan does not lower the physical temperature (measured by a standard thermometer). Instead, it alters the <strong>perceived temperature</strong> by acting on the human body's heat regulation mechanisms.",
            
            "physio_title2": "Two major physical effects",
            "physio_desc2": "<strong>1. Evaporation acceleration (Primary effect):</strong> Our skin continuously evaporates a tiny film of water (sweat). The airflow speeds up this evaporation. This liquid-to-gas phase change is endothermic: it directly absorbs heat from our skin, producing an immediate drop in skin temperature.<br><br><strong>2. Forced convection:</strong> Our body naturally heats the air immediately surrounding it, creating a warm, insulating envelope of air (the boundary layer). The fan sweeps away this warm layer and replaces it with ambient room air (if it is cooler than body temperature, i.e., < 37°C), facilitating our body's heat dissipation.",
            
            "physio_title3": "Rule of thumb: 1 m/s cools by about 3.5°C",
            "physio_desc3": "Studies from Givoni's bioclimatic research and comfort standards (ASHRAE 55) agree on a major fact: an average air speed of <strong>1 m/s</strong> around occupants corresponds to a perceived cooling of <strong>2°C to 4°C</strong> less. Thus, at 30°C in a ventilated space, your body feels exactly as if it were 26°C or 27°C in a draft-free room.",

            // Tab 2: Energy & Costs contents
            "energy_title1": "The incredible energy efficiency of motion",
            "energy_desc1": "Thermodynamically, changing the overall temperature of thousands of cubic meters of air requires a massive amount of energy (involving a compressor and cooling cycle). Moving that same air to cool only the people takes far less energy.",
            "energy_stat_ratio_num": "15x to 40x",
            "energy_stat_ratio_label": "Less energy than AC",
            "energy_stat_power_num": "15 to 35 W",
            "energy_stat_power_label": "Typical fan power",
            
            "energy_title2": "Direct consumption comparison (ADEME data)",
            "energy_table_th_criterion": "Criterion",
            "energy_table_th_ac": "Air Conditioner (12m² Bedroom)",
            "energy_table_th_fan": "Ceiling Fan",
            "energy_table_td_power_name": "Electrical power",
            "energy_table_td_power_ac": "1,000 W to 2,000 W",
            "energy_table_td_power_fan": "<strong>15 W to 35 W</strong> (DC Motor)",
            "energy_table_td_consumption_name": "Typical consumption",
            "energy_table_td_consumption_ac": "500 kWh / year",
            "energy_table_td_consumption_fan": "<strong>15 to 36 kWh / year</strong> (7% of AC!)",
            "energy_table_td_cost_name": "Running cost",
            "energy_table_td_cost_ac": "~120 € to 150 € / year",
            "energy_table_td_cost_fan": "<strong>~3 € to 8 € / year</strong>",
            "energy_table_td_carbon_name": "Carbon impact",
            "energy_table_td_carbon_ac": "High (refrigerant fluids + electricity)",
            "energy_table_td_carbon_fan": "<strong>Negligible</strong> (no fluids)",

            // Tab 3: AC Coupling contents
            "couplage_title1": "AC + Fan: The winning thermodynamic alliance",
            "couplage_desc1": "In humid tropical zones or during extreme heatwaves, ventilation alone may not suffice to reach the comfort zone. The ideal solution is not running the AC at full blast, but adopting a <strong>coupled operation</strong>.",
            "couplage_title2": "Raise the setpoint to cut your bills",
            "couplage_desc2": "By running a ceiling fan simultaneously, the 2°C to 3°C cooling sensation allows you to set your air conditioning thermostat to <strong>27°C instead of 25°C</strong> (or 28°C instead of 26°C).<br><br>In building physics, <strong>each additional degree on the AC setpoint reduces energy consumption by 7% to 10%</strong>.",
            "couplage_title3": "Dynamic Thermal Simulation Results (ADEME - BRASSE)",
            "couplage_subtitle3": "Studies in Pointe-à-Pitre (Guadeloupe)",
            "couplage_desc3": "Dynamic thermal simulations (DTS) conducted within the public BRASSE program proved the effectiveness of this coupling:",
            "couplage_li1": "<strong>Case No. 1 (Bedroom):</strong> Coupling (AC set at 27°C + ceiling fan) reduces the annual AC bill by <strong>27%</strong> compared to AC alone set at 25°C. Fan consumption accounts for only 7% of the total.",
            "couplage_li2": "<strong>Case No. 2 (Office Building):</strong> Raising the setpoint to 27°C with the fan generates <strong>20% energy savings</strong> over the year. The ceiling fan represents only 4% of office consumption.",

            // Tab 4: Seasons contents
            "saisons_title1": "Summer mode: Direct comfort by vertical flow",
            "saisons_desc1": "In summer (or permanent tropical climates), the fan usually turns <strong>counter-clockwise</strong>, seen from below, to blow air downwards. This airflow sweeps across the skin of the occupants and speeds up sweat evaporation. If in doubt, follow the manual: standing under the fan, you should feel the air coming down.",
            "saisons_title2": "Winter mode: Thermal destratification",
            "saisons_desc2": "It is an inescapable physical law: warm air (which is lighter) rises by natural convection and accumulates under the ceiling. In a high-ceilinged room, the temperature gap can reach 5°C to 10°C between the floor and the ceiling (a massive waste of energy!).<br><br>In winter, the ceiling fan is used for <strong>destratification</strong>:",
            "saisons_li1": "It runs in <strong>reverse mode (clockwise, seen from below)</strong> at low speed to push air towards the ceiling.",
            "saisons_li2": "The air spreads across the ceiling and gently descends along the walls without generating direct cold drafts on people.",
            "saisons_li3": "This homogenizes heat throughout the room, increasing comfort at floor level and reducing heating needs by about <strong>5% to 10%</strong>.",

            // Givoni zones dictionary
            "givoni_chart_label": "Givoni chart: temperature on the horizontal axis, humidity on the vertical axis. The two sliders below set the same values.",
            "zone_dry_name": "Pleasant temperature, dry air",
            "zone_dry_statusText": "Air too dry",
            "zone_dry_desc": "The temperature is comfortable and no cooling is needed. The air is drier than the comfort zone, however, which can irritate the eyes and throat.",
            "zone_dry_action": "💧 Nothing to cool. A little moisture (plants, drying laundry, a humidifier) is enough.",
            "zone_dry_fanLabel": "Ceiling fan stopped",
            "zone_dry_fanDesc": "No ventilation needed for thermal comfort.",
            "zone_humid_name": "Pleasant temperature, humid air",
            "zone_humid_statusText": "Air too humid",
            "zone_humid_desc": "The temperature is comfortable, but the air is more humid than the comfort zone. It can feel heavy, and humidity encourages condensation and mold.",
            "zone_humid_action": "🪟 Air the room or dehumidify. Air conditioning is not needed.",
            "zone_humid_fanLabel": "Slow ceiling fan (Speed 1-2)",
            "zone_humid_fanDesc": "A light air movement is enough to make the air feel less heavy.",
            "comparatif_details_show": "Show details",
            "comparatif_details_hide": "Hide",
            "comparatif_detail_speed": "Speed",
            "comparatif_detail_rpm": "Rotations per minute",
            "comparatif_detail_db": "Sound power level dB(A)",
            "comparatif_diam_max_label": "Maximum diameter (cm)",
            "comparatif_dist_max_label": "Maximum distance to the ceiling (m)",
            "zone_comfort_name": "Natural Comfort Zone",
            "zone_comfort_statusText": "Optimal comfort",
            "zone_comfort_desc": "Ideal temperature and humidity. Metabolism regulates body heat without active assistance. Enjoy this passive comfort.",
            "zone_comfort_action": "✅ Perfect conditions. No active thermal treatment required.",
            "zone_comfort_fanLabel": "Ceiling fan stopped",
            "zone_comfort_fanDesc": "No ventilation required for thermal comfort.",

            "zone_ventilation_name": "Ceiling Fan Comfort Zone",
            "zone_ventilation_statusText": "Effective ventilation",
            "zone_ventilation_desc": "The sensation of heat is heavy or muggy. Moving air at 1 m/s creates an immediate cooling sensation of 2°C to 4°C, evaporating sweat and bringing the feeling back to the comfort zone.",
            "zone_ventilation_action": "🌀 Ceiling fan activated. Avoids 100% active air conditioning.",
            "zone_ventilation_fanLabel": "Ceiling fan activated (Speed 2-4)",
            "zone_ventilation_fanDesc": "Generates a cooling airflow of 0.6 to 1.0 m/s on the skin.",

            "zone_inertia_name": "Inertia & Night Ventilation",
            "zone_inertia_statusText": "Inertia recommended",
            "zone_inertia_desc": "Hot but very dry climate. Day heat can be absorbed by the building structure's inertia. Intensive ventilation at night cools the walls, which then release coolness during the day.",
            "zone_inertia_action": "🏢 Close windows during the day, ventilate heavily at night.",
            "zone_inertia_fanLabel": "Slow ceiling fan (Speed 1-2)",
            "zone_inertia_fanDesc": "Helps circulate dry air and homogenize temperature.",

            "zone_evaporative_name": "Evaporative Cooling",
            "zone_evaporative_statusText": "Adiabatic cooling",
            "zone_evaporative_desc": "Extremely hot and very dry climate. Adding moisture to the air (by misting or an evaporative cooler) absorbs heat as the water evaporates, dropping air temperature by several degrees.",
            "zone_evaporative_action": "💦 Optimal solution: Misting or adiabatic cooling.",
            "zone_evaporative_fanLabel": "Ceiling fan support",
            "zone_evaporative_fanDesc": "Helps distribute the air cooled by evaporation.",

            "zone_heating_name": "Heating required (or Destratification)",
            "zone_heating_statusText": "Cold climate",
            "zone_heating_desc": "Temperatures too low for lightly dressed bodies. If you heat the room, warm air will rise and pool at the ceiling. Run the ceiling fan at very low speed or in reverse rotation to bring this heat back down (destratification).",
            "zone_heating_action": "🔥 Turn on heating + Ceiling fan in destratification mode (reverse).",
            "zone_heating_fanLabel": "Winter Destratification Mode active",
            "zone_heating_fanDesc": "Brings down warm air pooled at the ceiling without creating cold drafts.",

            "zone_climatisation_name": "Air Conditioning required (Optimal AC + Fan coupling)",
            "zone_climatisation_statusText": "Cooling required",
            "zone_climatisation_desc": "Climate exceeds physiological limits of simple ventilation (extreme muggy heat or saturated humidity preventing sweat evaporation). Active air conditioning is required to dehumidify and cool the space.",
            "zone_climatisation_action": "❄️ Active air conditioning. Set the thermostat to 27°C and turn on the ceiling fan!",
            "zone_climatisation_fanLabel": "AC + Fan Coupling (Savings -25%)",
            "zone_climatisation_fanDesc": "Allows raising the AC thermostat by 2°C for identical comfort.",

            "chart_tooltip_format": "{0}°C, {1}% RH ({2} g/kg)",
            
            "diameter_range_label": "Diameters that work with this layout: {0} to {1}",
            "explanation_fan_position": "fan {0} at {1} from the left wall and {2} from the top wall",
            "facteur_de_forme_term": "form factor",
            "Standard": "Standard",
            "Low-profile": "Low-profile",
            "Non conforme": "Non-compliant",

            "unit_toggle_title": "Change unit system",
            "unit_toggle_label": "Toggle between metric and imperial unit system",
            "unit_metric": "Metric",
            "unit_imperial": "Imperial",

            "givoni_x_axis_imp": "Dry Bulb Temperature (°F)",
            "givoni_y_axis_specific_imp": "Specific Humidity (grains water / lb dry air)",
            "chart_tooltip_format_imp": "{0}°F, {1}% RH ({2} grains/lb)",

            "card_diameter_imp": "Diameter (in)",
            "card_ce_imp": "Cooling effect (°F)",



            "zone_ventilation_desc_imp": "The sensation of heat is heavy or muggy. Moving air at 197 fpm creates an immediate cooling sensation of 3.6°F to 7.2°F, evaporating sweat and bringing the feeling back to the comfort zone.",
            "zone_ventilation_fanDesc_imp": "Generates a cooling airflow of 118 to 197 fpm on the skin.",
            "zone_climatisation_action_imp": "❄️ Active air conditioning. Set the thermostat to 81°F and turn on the ceiling fan!",
            "zone_climatisation_fanDesc_imp": "Allows raising the AC thermostat by 3.6°F for identical comfort.",
            "physio_desc2_imp": "<strong>1. Evaporation acceleration (Primary effect):</strong> Our skin continuously evaporates a tiny film of water (sweat). The airflow speeds up this evaporation. This liquid-to-gas phase change is endothermic: it directly absorbs heat from our skin, producing an immediate drop in skin temperature.<br><br><strong>2. Forced convection:</strong> Our body naturally heats the air immediately surrounding it, creating a warm, insulating envelope of air (the boundary layer). The fan sweeps away this warm layer and replaces it with ambient room air (if it is cooler than body temperature, i.e., < 98.6°F), facilitating our body's heat dissipation.",
            "physio_title3_imp": "Rule of thumb: 197 fpm cools by about 6.3°F",
            "physio_desc3_imp": "Studies from Givoni's bioclimatic research and comfort standards (ASHRAE 55) agree on a major fact: an average air speed of <strong>197 fpm</strong> around occupants corresponds to a perceived cooling of <strong>3.6°F to 7.2°F</strong> less. Thus, at 86°F in a ventilated space, your body feels exactly as if it were 79°F or 81°F in a draft-free room.",
            "energy_table_th_ac_imp": "Air Conditioner (130 sq ft Bedroom)",
            "couplage_desc2_imp": "By running a ceiling fan simultaneously, the 3.6°F to 5.4°F cooling sensation allows you to set your air conditioning thermostat to <strong>81°F instead of 77°F</strong> (or 82°F instead of 79°F).<br><br>In building physics, <strong>raising the AC setpoint by 1°C, or 1.8°F, reduces energy consumption by 7% to 10%</strong>.",
            "couplage_li1_imp": "<strong>Case No. 1 (Bedroom):</strong> Coupling (AC set at 81°F + ceiling fan) reduces the annual AC bill by <strong>27%</strong> compared to AC alone set at 77°F. Fan consumption accounts for only 7% of the total.",
            "couplage_li2_imp": "<strong>Case No. 2 (Office Building):</strong> Raising the setpoint to 81°F with the fan generates <strong>20% energy savings</strong> over the year. The ceiling fan represents only 4% of office consumption.",
            "saisons_desc2_imp": "It is an inescapable physical law: warm air (which is lighter) rises by natural convection and accumulates under the ceiling. In a high-ceilinged room, the temperature gap can reach 9°F to 18°F between the floor and the ceiling (a massive waste of energy!).<br><br>In winter, the ceiling fan is used for <strong>destratification</strong>:"
        }
    },
    init() {
        const savedLang = localStorage.getItem('brasse-lang');
        if (savedLang === 'en' || savedLang === 'fr') {
            this.lang = savedLang;
        } else {
            const userLang = navigator.language || navigator.userLanguage;
            this.lang = userLang && userLang.startsWith('en') ? 'en' : 'fr';
        }
        const savedUnit = localStorage.getItem('brasse-unit');
        if (savedUnit === 'metric' || savedUnit === 'imperial') {
            this.unit = savedUnit;
        } else {
            this.unit = 'metric';
        }
        this.applyLanguage();
        this.applyUnits();
        this.setupSwitchers();
    },
    setLang(lang) {
        if (lang !== 'en' && lang !== 'fr') return;
        this.lang = lang;
        localStorage.setItem('brasse-lang', lang);
        this.applyLanguage();
        window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
    },
    setUnit(unit) {
        if (unit !== 'metric' && unit !== 'imperial') return;
        this.unit = unit;
        localStorage.setItem('brasse-unit', unit);
        this.applyLanguage(); // Re-apply to update text containing unit-aware key overrides
        this.applyUnits();
        window.dispatchEvent(new CustomEvent('unitchange', { detail: { unit } }));
    },
    applyLanguage() {
        document.documentElement.setAttribute('lang', this.lang);
        
        // Update active class on language buttons
        document.querySelectorAll('.lang-switcher').forEach(switcher => {
            switcher.querySelectorAll('.lang-btn').forEach(btn => {
                const active = btn.getAttribute('data-lang') === this.lang;
                btn.classList.toggle('active', active);
                btn.setAttribute('aria-pressed', String(active));
            });
        });

        // Translate all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.t(key);
            if (translation !== undefined) {
                el.innerHTML = translation;
            }
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const translation = this.t(key);
            if (translation !== undefined) {
                el.placeholder = translation;
            }
        });

        // Translate titles
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const translation = this.t(key);
            if (translation !== undefined) {
                el.setAttribute('title', translation);
            }
        });

        // Translate aria-labels
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const key = el.getAttribute('data-i18n-aria');
            const translation = this.t(key);
            if (translation !== undefined) {
                el.setAttribute('aria-label', translation);
            }
        });

        // Update document title and meta description if elements exist
        const isGivoni = window.location.pathname.includes('givoni.html');
        const isComparatif = window.location.pathname.includes('comparatif.html');
        const titleKey = isGivoni ? "givoni_title" : (isComparatif ? "comparatif_title" : "meta_title");
        const descKey = isGivoni ? "givoni_desc" : (isComparatif ? "comparatif_desc" : "meta_desc");

        const metaTitle = this.t(titleKey);
        if (metaTitle && metaTitle !== titleKey) {
            document.title = metaTitle;
        }
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && this.t(descKey) !== descKey) {
            metaDesc.setAttribute('content', this.t(descKey));
        }
    },
    applyUnits() {
        document.querySelectorAll('.unit-switcher').forEach(switcher => {
            switcher.querySelectorAll('.unit-btn').forEach(btn => {
                const active = btn.getAttribute('data-unit-sys') === this.unit;
                btn.classList.toggle('active', active);
                btn.setAttribute('aria-pressed', String(active));
            });
        });

        document.querySelectorAll('[data-unit]').forEach(el => {
            const type = el.getAttribute('data-unit');
            if (this.unit === 'metric') {
                if (type === 'length' || type === 'hsp') el.textContent = 'm';
                else if (type === 'diameter') el.textContent = 'cm';
                else if (type === 'area') el.textContent = 'm²';
                else if (type === 'speed') el.textContent = 'm/s';
                else if (type === 'temp') el.textContent = '°C';
                else if (type === 'spec_hum') el.textContent = 'g/kg';
            } else {
                if (type === 'length' || type === 'hsp') el.textContent = 'ft';
                else if (type === 'diameter') el.textContent = 'in';
                else if (type === 'area') el.textContent = 'sq ft';
                else if (type === 'speed') el.textContent = 'fpm';
                else if (type === 'temp') el.textContent = '°F';
                else if (type === 'spec_hum') el.textContent = 'gr/lb';
            }
        });
    },
    setupSwitchers() {
        document.querySelectorAll('.lang-switcher').forEach(switcher => {
            // Avoid duplicate listeners
            if (switcher.dataset.listenerAttached) return;
            switcher.dataset.listenerAttached = 'true';

            switcher.querySelectorAll('.lang-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const selectedLang = btn.getAttribute('data-lang');
                    this.setLang(selectedLang);
                });
            });
        });

        document.querySelectorAll('.unit-switcher').forEach(switcher => {
            // Avoid duplicate listeners
            if (switcher.dataset.listenerAttached) return;
            switcher.dataset.listenerAttached = 'true';

            switcher.querySelectorAll('.unit-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const selectedUnit = btn.getAttribute('data-unit-sys');
                    this.setUnit(selectedUnit);
                });
            });
        });
    },
    t(key) {
        const unitKey = this.unit === 'imperial' ? `${key}_imp` : key;
        const translationsForLang = this.translations[this.lang];
        if (translationsForLang) {
            if (translationsForLang[unitKey] !== undefined) {
                return translationsForLang[unitKey];
            }
            if (translationsForLang[key] !== undefined) {
                return translationsForLang[key];
            }
        }
        return key;
    },
    format(str, ...args) {
        return str.replace(/{(\d+)}/g, (match, number) => {
            return typeof args[number] !== 'undefined' ? args[number] : match;
        });
    }
};
