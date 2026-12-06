
(function () {
  /* table des traductions (FR / EN / AR) : définie en tête pour être disponible dès l'initialisation */
  var I18N = {"fr": {"lede": "Regardez une vidéo à deux, en même temps, même à distance. Choisissez une vidéo publique (YouTube, Dailymotion, Twitch, Kick, Facebook) ou un fichier que vous possédez : la lecture, la pause et la position sont synchronisées, avec un chat à côté. Les fichiers passent directement entre vous, sans être stockés sur nos serveurs.", "name": "Ton pseudo", "theme": "🎨 Thème", "login": "Se connecter", "signup": "Créer un compte", "logout": "Se déconnecter", "f1": "Regarder ensemble des vidéos Dailymotion, YouTube, Twitch, Kick et Facebook", "f2": "Partage de fichier vidéo en direct", "f3": "Lecture, pause et avance synchronisées", "f4": "Chat, émojis et photos pendant le film", "f5": "Thème et fond d'écran partagés", "f6": "Sans serveur : le fichier passe directement entre vous", "create_h": "Créer une salle", "id_label": "Ton ID de salle", "devnote": "Fixe sur cet appareil. Ton ami a besoin de cet ID et du code ci-dessous.", "fixed_chk": "Garder toujours le même code", "fixed_lbl": "Ton code (6 lettres ou chiffres, modifiable)", "random": "Aléatoire", "create_btn": "Créer la salle", "join_h": "Rejoindre une salle", "join_id_lbl": "ID de la salle (9 chiffres)", "join_code_lbl": "Code d'accès (6 caractères)", "join_btn": "Rejoindre", "f_about": "À propos", "f_privacy": "Confidentialité", "f_terms": "Conditions", "f_contact": "Contact", "consent": "Ce site utilise des cookies et le stockage de ton navigateur pour fonctionner (préférences, session de salle). Si des publicités sont affichées, Google peut aussi utiliser des cookies pour les personnaliser.", "learn": "En savoir plus", "consent_ok": "J'ai compris", "err_name": "Choisis ton pseudo avant d'entrer dans la salle.", "au_home": "Accueil", "au_login_title": "Connecte-toi à ton compte", "au_signup_title": "Crée ton compte", "au_email": "E-mail", "au_pass": "Mot de passe", "au_show": "Afficher", "au_forgot": "Mot de passe oublié ?", "au_login_btn": "Connexion", "au_google": "Continuer avec Google", "au_to_signup": "Pas de compte ? Crée-en un", "au_have": "Tu as déjà un compte ?", "au_login_link": "Connecte-toi !", "au_first": "Prénom", "au_last": "Nom", "au_pass_hint": "6 caractères minimum", "au_create": "Créer mon compte", "note": "Dans la salle, celui qui possède la vidéo la choisit. Pour un MP4, l'autre peut lancer la lecture après quelques secondes. Pour les autres formats, il faut attendre la fin du transfert. Gardez l'onglet ouvert.", "inv_pre": "Tu es invité dans la salle", "inv_own": "Créer ma propre salle", "legal_close": "Fermer", "r_copy": "Copier le lien", "r_wait": "En attente d'un ami…", "r_leave": "Quitter", "r_drop": "Il sera envoyé à ton ami, qui pourra le regarder pendant la réception. Si c'est lui qui l'a, attends qu'il le choisisse.", "r_pick": "Choisir un fichier vidéo", "r_ytdrop": "▶ Lire depuis une plateforme", "r_qtitle": "File d'attente", "r_qadd": "Ajouter des vidéos", "r_qclear": "Vider", "r_close": "Fermer", "r_tap": "Appuie pour lancer la lecture", "r_size": "Taille", "r_chat_hide": "Masquer le chat", "r_nov": "Aucune vidéo pour l'instant", "r_sync": "Synchroniser", "r_sync_tt": "Envoie ta position à tout le monde", "r_change": "Envoyer une vidéo", "r_yt": "▶ Lecture depuis plateformes", "r_theme": "🎨 Thème", "r_sub": "Sous-titres", "r_full": "Plein écran", "r_fit_contain": "Ajuster (tout voir)", "r_fit_cover": "Remplir (rogne les bords)", "r_fit_fill": "Étirer", "r_zoom": "Zoom", "r_chat": "Chat", "r_small": "Petit", "r_medium": "Moyen", "r_large": "Grand", "r_xlarge": "Très grand", "r_msg_ph": "Écrire un message…", "r_send": "Envoyer", "r_yt_title": "Lecture depuis plateformes", "r_choose_pf": "Choisis la plateforme", "r_back_pf": "← Autres plateformes", "r_go": "Lire pour tous", "r_stop": "Arrêter la lecture", "r_ytmsg": "YouTube : lecture, pause et avance sont synchronisées entre vous.", "r_url": "Lien de la vidéo", "scr_start": "🖥 Partager l'écran", "scr_stop": "⏹ Arrêter le partage", "scr_on": "Tu partages ton écran avec ton ami.", "scr_off": "Partage d'écran arrêté.", "scr_refused": "Partage d'écran annulé.", "scr_nosupport": "Le partage d'écran marche seulement sur ordinateur.", "src_file": "Fichier vidéo", "drop_title": "Choisis ta source", "r_url_spot": "Lien Spotify (titre, album ou playlist)", "pin_copy_id": "Copier l'ID", "pin_copy_code": "Copier le code", "sp_login": "Se connecter à Spotify", "sp_logged": "Connecté à Spotify : ", "sp_noid": "Connexion Spotify pas encore configurée.", "sp_fail": "La connexion Spotify a échoué. Réessaie.", "scr_label": "Partager l'écran", "scr_stop2": "Arrêter le partage", "sp_addr": "Adresse envoyée à Spotify : ", "sp_connecting": "Connexion en cours…", "sp_opened": "Spotify ouvert.", "sp_bad_link": "Ce lien n'est pas un lien Spotify (titre, album, playlist ou épisode).", "sp_logged_in": "Connecté à Spotify : ", "pf_yt_audio": "YouTube audio seul", "yt_audio_t": "Mode audio seul", "yt_audio_s": "La vidéo est masquée. Le son continue.", "yt_audio_play": "▶ Lire", "yt_audio_pause": "⏸ Pause", "yt_audio_change": "Choisir une autre vidéo ou playlist", "yt_audio_opt": "Audio seul (masquer la vidéo)", "multi_label": "Multi-vidéo", "multi_title": "Multi-vidéo (YouTube ou Twitch)", "multi_top": "Vidéo du haut (lien)", "multi_bottom": "Vidéo du bas (lien)", "multi_go": "Lancer", "multi_cancel": "Annuler", "multi_bad": "Les deux liens doivent être YouTube ou les deux Twitch, et valides.", "multi_opened": "Multi-vidéo ouverte. Les deux vidéos sont synchronisées.", "multi_fit_all": "Tout voir", "multi_fit_fill": "Remplir l'écran", "multi_manual": "La vidéo du bas ne démarre pas toute seule : appuie sur son bouton lecture.", "mv_stuck": "Une des deux vidéos ne répond pas. Clique une fois dedans pour l'activer.", "how_h": "Comment ça marche", "how_1": "Crée une salle, ou rejoins celle de ton ami avec son ID et son code.", "how_2": "Choisis une vidéo : un lien YouTube, Dailymotion, Twitch, Kick ou Facebook, ou un fichier de ton appareil.", "how_3": "Regardez ensemble : lecture, pause et position restent synchronisées, et vous pouvez discuter dans le chat.", "how_4": "Un compte n'est pas obligatoire.", "q_link_ph": "Lien YouTube, Dailymotion, Twitch, Kick ou Facebook", "q_link_add": "Ajouter le lien", "hist_h": "Salles récentes", "src_games": "Jeux", "lconf_q": "Quitter la salle ?", "lconf_yes": "Oui", "lconf_no": "Non", "leave_wait": "Sortie de la salle…", "conn_wait": "Connexion…", "src_shorts": "Shorts", "shorts_loading": "Chargement des Shorts…", "shorts_empty": "Aucun Short trouvé dans tes abonnements.", "shorts_err": "Impossible de charger les Shorts. Connecte-toi avec Google et réessaie.", "shorts_host": "Seul l'hôte choisit les Shorts.", "prof_email": "E-mail", "prof_method": "Connexion par", "prof_mail": "E-mail", "prof_photo": "Photo", "prof_photo_google": "Google", "prof_photo_own": "Personnalisée", "prof_created": "Compte créé le", "prof_reset_sent": "E-mail de réinitialisation envoyé.", "prof_reset_err": "Impossible d'envoyer l'e-mail. Vérifie l'adresse et réessaie.", "prof_theme_h": "Thème", "prof_theme_open": "Choisir un thème", "prof_theme_save": "Enregistrer mon thème", "prof_theme_ok": "Thème enregistré sur ton compte.", "prof_theme_err": "Impossible d'enregistrer le thème.", "prof_signin_first": "Connecte-toi pour enregistrer ton thème.", "r_cinema": "Mode cinéma", "r_cinema_off": "Quitter le mode cinéma", "conn_1": "Connexion au serveur…", "conn_2": "Connexion sécurisée…", "conn_3": "Connexion à la salle…", "create_wait": "Création de la salle…", "conn_done": "Connexion établie…", "pl_title": "Playlist", "q_empty": "Aucune vidéo en attente. Ajoute-en : elles seront lues automatiquement l'une après l'autre.", "q_play": "Lire maintenant", "q_up": "Monter", "q_down": "Descendre", "q_remove": "Retirer", "q_link_tag": "lien", "q_bad_link": "Ce lien n'est pas reconnu. Colle un lien YouTube, Dailymotion, Twitch, Kick ou Facebook.", "yt_bad": "Lien YouTube invalide.", "yt_unplayable": "Cette vidéo ne peut pas être lue par le lecteur.", "yt_gone": "Vidéo introuvable ou privée.", "yt_noembed": "Le propriétaire de cette vidéo interdit sa lecture sur d'autres sites.", "yt_generic": "Erreur YouTube", "tw_recent": "Récemment regardés", "pl_stop": "Stop", "pl_clear": "Vider", "pb_sync": "Sync", "pb_synced": "Synchro", "pb_restart": "Revenir au début", "pb_play": "Lecture / pause", "rm_title": "Dans la salle", "rm_live": "En direct", "rm_people": "Personnes", "rm_chat": "Chat", "rm_you": "toi", "rm_creator": "Créateur de la salle", "rm_guest": "Invité", "rm_host": "Hôte", "pb_cinema": "Mode cinéma", "pb_fs": "Plein écran", "x_send": "Envoi de la vidéo à ", "x_recv": "Réception de la vidéo", "x_wait": "Connexion à la vidéo de ton ami…", "x_mbs": "Mo/s", "x_kbs": "Ko/s", "m_sendfail": "Impossible d'ouvrir la connexion d'envoi. Change de réseau (Wi-Fi ou données) ou demande à ton ami de recharger la page.", "m_sendfail2": "L'envoi de la vidéo à {n} a échoué.", "m_sendread": "Ton téléphone ne peut plus lire ce fichier (souvent : vidéo stockée dans Google Photos ou Drive). Copie-la dans le stockage du téléphone, puis re-sélectionne-la.", "m_receiving": "réception en cours", "m_toast_video": "Vidéo", "m_toast_ready": "prête : tu peux lancer la lecture pendant la réception.", "m_toast_recv": "Réception", "m_notyet": "cette partie n’est pas encore reçue ({p} %).", "m_pvfail": "Cette vidéo ne peut pas être lue avant la fin du transfert (son index est à la fin du fichier). Elle sera lisible dès qu'elle sera reçue.", "m_rxclose": "Le transfert s'est interrompu : reprise automatique en cours. Si rien ne repart, demande à l'hôte de re-sélectionner la vidéo.", "m_nodisk": "Ton navigateur ne peut pas garder la vidéo sur le disque : elle sera gardée en mémoire le temps de la lecture.", "m_diskfail": "Impossible d'écrire sur le disque de ton appareil : la vidéo sera gardée en mémoire le temps de la lecture.", "m_found": "Vidéo retrouvée sur ton appareil. La lecture est synchronisée avec ton ami.", "m_askwait": "L'hôte n'a pas encore commencé l'envoi. Vérifie qu'il est connecté et que la vidéo est bien sélectionnée.", "m_recvok": "Vidéo reçue en entier. La lecture est synchronisée avec ton ami.", "m_recvbad": "La vidéo reçue est incomplète. Demande à ton ami de la renvoyer.", "m_music": "Musique bloquée par le téléphone : touche 🔊 une fois.", "m_icefail": "La connexion directe n'a pas pu s'établir. Si ça persiste, essayez depuis un autre réseau (Wi-Fi ou 4G).", "m_badcode": "Code d'accès incorrect pour cette salle. Vérifie l'ID et le code.", "m_othertab": "Tu es connecté depuis un autre onglet : celui-ci est déconnecté.", "m_hist_first": "Messages du salon :", "m_hist_away": "Messages reçus pendant ton absence :", "m_friend": "Ton ami", "m_ytopened": "{n} a ouvert une vidéo YouTube. Appuyez sur lecture : vous serez synchronisés.", "m_ytstopped": "{n} a arrêté la vidéo YouTube.", "m_hostgone": "L'hôte ne répond plus : le salon est fermé.", "m_noroom": "Aucune salle avec cet ID. Vérifie l'ID ou demande à ton ami de recréer la salle.", "m_connid": "Connexion de ton ID {id}…", "m_err_net": "Impossible de joindre le serveur de connexion. Vérifie ta connexion Internet.", "m_err_srv": "Le serveur de connexion ne répond pas. Réessaie dans un instant.", "m_err_brw": "Ce navigateur ne permet pas la connexion. Essaie Chrome, Firefox ou Safari récent.", "m_err_conn": "Erreur de connexion : {e}", "m_fileunread": "Le téléphone ne peut plus lire le fichier (déplacé, supprimé, ou stocké sur Drive/Photos). Re-sélectionne la vidéo depuis la mémoire du téléphone.", "m_readerr": "Erreur de lecture : la vidéo reprend à la même position.", "m_codec": "Ce fichier ne peut pas être lu par ce navigateur : format ou codec non pris en charge (souvent H.265/HEVC, ou MKV avec un codec rare). Convertis-le en MP4 (H.264 + AAC), ou essaie avec un autre navigateur.", "m_read": "lecture", "m_cantread": "Le navigateur n'arrive plus à lire ton fichier (erreur « {e} »). Re-sélectionne la vidéo depuis la mémoire du téléphone (dossier Téléchargements ou Films, pas depuis Drive, Photos ou une carte réseau) avec « Choisir un fichier ».", "m_readcode": "Erreur de lecture (code {c}). Si elle continue, demande à ton ami de renvoyer la vidéo.", "m_cantread2": "Le navigateur n'arrive pas à lire « {f} » ({n}). Causes fréquentes : la vidéo n'est pas vraiment stockée sur le téléphone (Google Photos, Drive), elle est encore en cours de copie, ou elle a été déplacée. Télécharge-la sur le téléphone, puis appuie à nouveau sur « Choisir un fichier » : le sélecteur de fichiers complet s'ouvre (Téléchargements, Films…).", "m_maybebad": "« {f} » ne peut peut-être pas être lu par ton navigateur. Il sera envoyé quand même (mode fichier complet), mais la lecture pourrait échouer chez toi ou chez ton ami.", "m_sending": "Envoi de la vidéo à ton ami. Si le lecteur de ton ami attend des données, utilise « Synchroniser » pour vous recaler.", "q_title": "Qualité de lecture", "q_cur": "Qualité : {t}", "q_cur_aria": "Qualité de lecture : {t}", "q_full": "Fichier complet : la qualité est celle du fichier reçu.", "q_file": "Fichier", "q_orig": "Original", "q_srcl": "Source", "m_ytdead": "Le lecteur YouTube ne répond pas.", "m_yt153": "Erreur YouTube 153.", "m_yth_file": "Le site est ouvert comme un simple fichier : YouTube refuse ce mode (erreur 153). Mets le fichier sur un hébergement https gratuit (Netlify Drop, GitHub Pages ou Cloudflare Pages) et ouvre-le depuis ce lien.", "m_yth_app": "L'application n'envoie pas l'adresse de la page à YouTube (erreur 153). Ouvre le site depuis un navigateur via un lien https, ou fais ajouter un referrer dans l'application.", "m_yth_ref": "YouTube refuse la lecture depuis cette adresse. Vérifie que la page est servie en https et sans l'en-tête Referrer-Policy no-referrer ou same-origin.", "m_ytload": "Impossible de charger YouTube. Vérifie ta connexion internet.", "m_ytloading": "Le lecteur YouTube se charge…", "m_playfail": "Impossible de lancer la lecture.", "m_notpf": "Ce lien n'est pas un lien {p}.", "m_ytopen_me": "Vidéo YouTube ouverte. Appuie sur lecture : tout le monde sera synchronisé.", "m_ytstop_me": "Vidéo YouTube arrêtée.", "m_subs": "Sous-titres chargés et partagés.", "m_joined": "Tu as rejoint la salle. Voici l'ID et le code :", "lbl_id": "ID", "lbl_code": "Code", "m_created2": "Salle créée. Envoie l'ID {id} et le code {code} à ton ami.", "m_created": "Salle créée. Envoie l'ID et le code à ton ami.", "m_joinfail": "Connexion impossible, même par le relais. Essaie en 4G, ou quitte puis rejoins la salle.", "m_code6": "Entre le code d'accès à 6 caractères.", "m_possent": "Ta position a été envoyée à tout le monde.", "m_typing1": "{n} est en train d'écrire…", "m_typing2": "{a} et {b} sont en train d'écrire…", "m_typing_many": "Plusieurs personnes écrivent…", "m_nophoto": "Tu n'es pas connecté au salon : photo non envoyée.", "m_photosend": "Envoi de la photo…", "m_photofail": "Photo non envoyée : format non pris en charge ou image trop lourde.", "mv_mute": "Couper le son", "mv_top": "Haut", "mv_bottom": "Bas", "mv_swipe_top": "Balayer la vidéo du haut", "mv_swipe_bottom": "Balayer la vidéo du bas", "mv_show": "Afficher les réglages", "mv_hide": "Masquer les réglages", "m_twfail": "Impossible de charger Twitch.", "m_notimg": "Ce fichier n'est pas une image valide.", "m_savefail": "Impossible d'enregistrer. Vérifie les règles Firestore.", "au_e_cred": "E-mail ou mot de passe incorrect.", "au_e_email": "Cet e-mail n'est pas valide.", "au_e_exists": "Cet e-mail a déjà un compte : utilise « Se connecter ».", "au_e_weak": "Mot de passe trop court (6 caractères minimum).", "au_e_nopass": "Entre ton mot de passe.", "au_e_many": "Trop d'essais. Réessaie dans quelques minutes.", "au_e_net": "Pas de connexion internet.", "au_e_domain": "Ce site n'est pas autorisé dans Firebase (Authentication → Paramètres → Domaines autorisés).", "au_e_op": "Cette méthode de connexion n'est pas activée dans Firebase.", "au_e_generic": "Erreur de connexion{c}.", "au_e_svc": "Le service de comptes n'a pas pu se charger. Vérifie ta connexion internet et que le site est ouvert depuis un lien https.", "au_e_svc2": "Le service de comptes n'a pas pu se charger.", "m_recvpct": "Réception {p} %", "m_nomusic": "Musique introuvable : le fichier assets/game-music.mp3 doit être sur le site.", "m_photoalt": "Photo envoyée", "st_online": "{n} en ligne", "st_connected": "Connecté", "st_lost": "Connexion perdue · reconnexion…", "m_hostclosed": "L'hôte a fermé le salon.", "m_err_lib": "Impossible de charger la connexion directe. Vérifie ta connexion internet.", "m_pfopen": "Vidéo {p} ouverte.", "inv_enter": "Entrer dans la salle", "inv_title": "Choisis ton nom, puis entre", "inv_name": "Ton nom dans la salle", "m_code6b": "Ton code doit faire 6 caractères (lettres et chiffres).", "m_id9": "Entre l'ID de la salle (9 chiffres).", "r_exitfull": "Quitter le plein écran", "m_copied_code": "Code copié", "m_copied_link": "Lien copié", "m_idcode": "ID {id} · code {code}", "m_profsaved": "Profil enregistré.", "m_enter_name": "Entre ton prénom.", "m_enter_email": "Entre d'abord ton e-mail.", "m_reset_sent": "E-mail de réinitialisation envoyé (vérifie aussi les indésirables).", "aria_lang": "Langue", "aria_loading": "Chargement", "aria_back": "Retour", "aria_features": "Fonctionnalités", "aria_pos": "Position", "aria_sound": "Son", "aria_volume": "Volume", "aria_menu": "Menu", "aria_emotes": "Émojis", "aria_photo": "Envoyer une photo", "aria_fit": "Affichage de l'image", "aria_dl": "Télécharger", "acct_profile": "Mon profil", "mode_title": "Comment envoyer cette vidéo ?", "mode_stream": "Diffusion en direct : rapide, qualité et son réglables", "mode_file": "Fichier complet : ton ami reçoit toute la vidéo, lecture synchronisée", "mode_note": "Ton choix est mémorisé pour la prochaine fois.", "cancel": "Annuler", "confirm": "Valider", "p_cinema": "🎬 Cinéma", "p_stop": "■ Stop", "p_clear": "✕ Vider", "btn_games": "Jeux", "prof_back": "‹ Retour", "prof_pseudo": "Pseudo", "prof_chphoto": "Changer la photo", "prof_chpass": "Changer le mot de passe", "save": "Enregistrer", "t_done": "Terminé", "t_models": "Modèles", "t_colors": "Mes couleurs (dégradé)", "t_color": "Couleur", "t_accent": "Accent", "t_angle": "Angle du dégradé", "t_wall": "Fond d'écran", "t_pick": "Choisir une image", "t_nowp": "Retirer l'image", "t_dim": "Assombrir le fond", "t_opacity": "Opacité des panneaux", "t_msg": "Le thème de la salle est celui de l'hôte : ses couleurs et son fond d'écran sont appliqués chez tous les amis et enregistrés sur leur appareil. Les amis ne peuvent pas le modifier pendant la session.", "t_resetall": "Tout réinitialiser", "bar_show": "Afficher les commandes", "rc_room": "Salle", "rc_code": "code"}, "en": {"lede": "Watch a video together, at the same time, even from a distance. Choose a public video (YouTube, Dailymotion, Twitch, Kick, Facebook) or a file you own: play, pause and position are synced, with a chat on the side. Files go directly between you, without being stored on our servers.", "name": "Your nickname", "theme": "🎨 Theme", "login": "Log in", "signup": "Create account", "logout": "Log out", "f1": "Watch Dailymotion, YouTube, Twitch, Kick and Facebook videos together", "f2": "Live video file sharing", "f3": "Synced play, pause and seek", "f4": "Chat, emojis and photos during the movie", "f5": "Shared theme and wallpaper", "f6": "No server: the file goes directly between you", "create_h": "Create a room", "id_label": "Your room ID", "devnote": "Fixed to this device. Your friend needs this ID and the code below.", "fixed_chk": "Always keep the same code", "fixed_lbl": "Your code (6 letters or digits, editable)", "random": "Random", "create_btn": "Create room", "join_h": "Join a room", "join_id_lbl": "Room ID (9 digits)", "join_code_lbl": "Access code (6 characters)", "join_btn": "Join", "f_about": "About", "f_privacy": "Privacy", "f_terms": "Terms", "f_contact": "Contact", "consent": "This site uses cookies and your browser storage to work (preferences, room session). If ads are shown, Google may also use cookies to personalize them.", "learn": "Learn more", "consent_ok": "Got it", "err_name": "Choose your nickname before entering the room.", "au_home": "Home", "au_login_title": "Log in to your account", "au_signup_title": "Create your account", "au_email": "Email", "au_pass": "Password", "au_show": "Show", "au_forgot": "Forgot password?", "au_login_btn": "Log in", "au_google": "Continue with Google", "au_to_signup": "No account? Create one", "au_have": "Already have an account?", "au_login_link": "Log in!", "au_first": "First name", "au_last": "Last name", "au_pass_hint": "At least 6 characters", "au_create": "Create my account", "note": "In the room, whoever has the video chooses it. For an MP4, the other can start playback after a few seconds. For other formats, you have to wait until the transfer finishes. Keep the tab open.", "inv_pre": "You are invited to room", "inv_own": "Create my own room", "legal_close": "Close", "r_copy": "Copy link", "r_wait": "Waiting for a friend…", "r_leave": "Leave", "r_drop": "It will be sent to your friend, who can watch it while it arrives. If they have it, wait for them to choose it.", "r_pick": "Choose a video file", "r_ytdrop": "▶ Play from a platform", "r_qtitle": "Queue", "r_qadd": "Add videos", "r_qclear": "Clear", "r_close": "Close", "r_tap": "Tap to start playback", "r_size": "Size", "r_chat_hide": "Hide chat", "r_nov": "No video yet", "r_sync": "Sync", "r_sync_tt": "Send your position to everyone", "r_change": "Send a video", "r_yt": "▶ Play from platforms", "r_theme": "🎨 Theme", "r_sub": "Subtitles", "r_full": "Full screen", "r_fit_contain": "Fit (show all)", "r_fit_cover": "Fill (crop edges)", "r_fit_fill": "Stretch", "r_zoom": "Zoom", "r_chat": "Chat", "r_small": "Small", "r_medium": "Medium", "r_large": "Large", "r_xlarge": "Extra large", "r_msg_ph": "Write a message…", "r_send": "Send", "r_yt_title": "Play from platforms", "r_choose_pf": "Choose the platform", "r_back_pf": "← Other platforms", "r_go": "Play for everyone", "r_stop": "Stop playback", "r_ytmsg": "YouTube: play, pause and seek are synced between you.", "r_url": "Video link", "scr_start": "🖥 Share screen", "scr_stop": "⏹ Stop sharing", "scr_on": "You are sharing your screen with your friend.", "scr_off": "Screen sharing stopped.", "scr_refused": "Screen sharing canceled.", "scr_nosupport": "Screen sharing only works on a computer.", "src_file": "Video file", "drop_title": "Choose your source", "r_url_spot": "Spotify link (track, album or playlist)", "pin_copy_id": "Copy ID", "pin_copy_code": "Copy code", "sp_login": "Log in to Spotify", "sp_logged": "Logged in to Spotify: ", "sp_noid": "Spotify login is not configured yet.", "sp_fail": "Spotify login failed. Try again.", "scr_label": "Share screen", "scr_stop2": "Stop sharing", "sp_addr": "Address sent to Spotify: ", "sp_connecting": "Connecting…", "sp_opened": "Spotify opened.", "sp_bad_link": "This is not a Spotify link (track, album, playlist or episode).", "sp_logged_in": "Logged in to Spotify: ", "pf_yt_audio": "YouTube audio only", "yt_audio_t": "Audio-only mode", "yt_audio_s": "The video is hidden. The sound keeps playing.", "yt_audio_play": "▶ Play", "yt_audio_pause": "⏸ Pause", "yt_audio_change": "Choose another video or playlist", "yt_audio_opt": "Audio only (hide the video)", "multi_label": "Multi-video", "multi_title": "Multi-video (YouTube or Twitch)", "multi_top": "Top video (link)", "multi_bottom": "Bottom video (link)", "multi_go": "Start", "multi_cancel": "Cancel", "multi_bad": "Both links must be YouTube, or both Twitch, and valid.", "multi_opened": "Multi-video opened. Both videos are synced.", "multi_fit_all": "Show all", "multi_fit_fill": "Fill screen", "multi_manual": "The bottom video did not start by itself: press its play button.", "mv_stuck": "One of the two videos is not responding. Click inside it once to activate it.", "how_h": "How it works", "how_1": "Create a room, or join your friend's room with their ID and code.", "how_2": "Pick a video: a YouTube, Dailymotion, Twitch, Kick or Facebook link, or a file from your device.", "how_3": "Watch together: play, pause and position stay in sync, and you can chat as you watch.", "how_4": "An account is optional.", "q_link_ph": "YouTube, Dailymotion, Twitch, Kick or Facebook link", "q_link_add": "Add link", "hist_h": "Recent rooms", "src_games": "Games", "lconf_q": "Leave the room?", "lconf_yes": "Yes", "lconf_no": "No", "leave_wait": "Leaving…", "conn_wait": "Connecting…", "src_shorts": "Shorts", "shorts_loading": "Loading Shorts…", "shorts_empty": "No Shorts found in your subscriptions.", "shorts_err": "Could not load Shorts. Sign in with Google and try again.", "shorts_host": "Only the host picks Shorts.", "prof_email": "Email", "prof_method": "Signed in with", "prof_mail": "Email", "prof_photo": "Photo", "prof_photo_google": "Google", "prof_photo_own": "Custom", "prof_created": "Account created on", "prof_reset_sent": "Password reset email sent.", "prof_reset_err": "Could not send the email. Check the address and try again.", "prof_theme_h": "Theme", "prof_theme_open": "Choose a theme", "prof_theme_save": "Save my theme", "prof_theme_ok": "Theme saved to your account.", "prof_theme_err": "Could not save the theme.", "prof_signin_first": "Sign in to save your theme.", "r_cinema": "Cinema mode", "r_cinema_off": "Exit cinema mode", "conn_1": "Connecting to server…", "conn_2": "Secure connection…", "conn_3": "Connecting to the room…", "create_wait": "Creating the room…", "conn_done": "Connection established…", "pl_title": "Playlist", "q_empty": "No video waiting. Add some: they will play automatically one after another.", "q_play": "Play now", "q_up": "Move up", "q_down": "Move down", "q_remove": "Remove", "q_link_tag": "link", "q_bad_link": "This link isn't recognized. Paste a YouTube, Dailymotion, Twitch, Kick or Facebook link.", "yt_bad": "Invalid YouTube link.", "yt_unplayable": "This video can't be played by the player.", "yt_gone": "Video not found or private.", "yt_noembed": "The owner doesn't allow this video to play on other sites.", "yt_generic": "YouTube error", "tw_recent": "Recently watched", "pl_stop": "Stop", "pl_clear": "Clear", "pb_sync": "Sync", "pb_synced": "Synced", "pb_restart": "Back to start", "pb_play": "Play / pause", "rm_title": "In the room", "rm_live": "Live", "rm_people": "People", "rm_chat": "Chat", "rm_you": "you", "rm_creator": "Room creator", "rm_guest": "Guest", "rm_host": "Host", "pb_cinema": "Cinema mode", "pb_fs": "Full screen", "x_send": "Sending video to ", "x_recv": "Receiving video", "x_wait": "Connecting to your friend's video…", "x_mbs": "MB/s", "x_kbs": "KB/s", "m_sendfail": "Couldn't open the sending connection. Switch network (Wi-Fi or mobile data) or ask your friend to reload the page.", "m_sendfail2": "Sending the video to {n} failed.", "m_sendread": "Your phone can no longer read this file (often: a video stored in Google Photos or Drive). Copy it to the phone's storage, then select it again.", "m_receiving": "receiving", "m_toast_video": "Video", "m_toast_ready": "ready: you can start playback while it is being received.", "m_toast_recv": "Receiving", "m_notyet": "this part has not been received yet ({p}%).", "m_pvfail": "This video can't be played before the transfer ends (its index is at the end of the file). It will be playable as soon as it has been received.", "m_rxclose": "The transfer was interrupted: resuming automatically. If nothing restarts, ask the host to select the video again.", "m_nodisk": "Your browser can't keep the video on disk: it will be kept in memory while it plays.", "m_diskfail": "Couldn't write to your device's disk: the video will be kept in memory while it plays.", "m_found": "Video found on your device. Playback is synced with your friend.", "m_askwait": "The host hasn't started sending yet. Check that they are connected and that the video is selected.", "m_recvok": "Video fully received. Playback is synced with your friend.", "m_recvbad": "The received video is incomplete. Ask your friend to send it again.", "m_music": "Music blocked by the phone: tap 🔊 once.", "m_icefail": "The direct connection couldn't be established. If it persists, try from another network (Wi-Fi or 4G).", "m_badcode": "Wrong access code for this room. Check the ID and the code.", "m_othertab": "You are connected from another tab: this one is disconnected.", "m_hist_first": "Room messages:", "m_hist_away": "Messages received while you were away:", "m_friend": "Your friend", "m_ytopened": "{n} opened a YouTube video. Press play: you will be in sync.", "m_ytstopped": "{n} stopped the YouTube video.", "m_hostgone": "The host is no longer responding: the room is closed.", "m_noroom": "No room with this ID. Check the ID or ask your friend to create the room again.", "m_connid": "Connecting your ID {id}…", "m_err_net": "Couldn't reach the connection server. Check your Internet connection.", "m_err_srv": "The connection server isn't responding. Try again in a moment.", "m_err_brw": "This browser doesn't allow the connection. Try a recent Chrome, Firefox or Safari.", "m_err_conn": "Connection error: {e}", "m_fileunread": "The phone can no longer read the file (moved, deleted, or stored on Drive/Photos). Select the video again from the phone's storage.", "m_readerr": "Playback error: the video resumes from the same position.", "m_codec": "This browser can't play this file: unsupported format or codec (often H.265/HEVC, or MKV with a rare codec). Convert it to MP4 (H.264 + AAC), or try another browser.", "m_read": "playback", "m_cantread": "The browser can no longer read your file (error “{e}”). Select the video again from the phone's storage (Downloads or Movies folder, not from Drive, Photos or a network drive) with “Choose a video file”.", "m_readcode": "Playback error (code {c}). If it continues, ask your friend to send the video again.", "m_cantread2": "The browser can't read “{f}” ({n}). Common causes: the video isn't really stored on the phone (Google Photos, Drive), it is still being copied, or it was moved. Download it to the phone, then tap “Choose a video file” again: the full file picker opens (Downloads, Movies…).", "m_maybebad": "“{f}” may not be playable in your browser. It will still be sent (full file mode), but playback may fail for you or your friend.", "m_sending": "Sending the video to your friend. If your friend's player is waiting for data, use “Sync” to get back in step.", "q_title": "Playback quality", "q_cur": "Quality: {t}", "q_cur_aria": "Playback quality: {t}", "q_full": "Full file: the quality is that of the received file.", "q_file": "File", "q_orig": "Original", "q_srcl": "Source", "m_ytdead": "The YouTube player isn't responding.", "m_yt153": "YouTube error 153.", "m_yth_file": "The site is opened as a plain file: YouTube refuses this mode (error 153). Put the file on a free https host (Netlify Drop, GitHub Pages or Cloudflare Pages) and open it from that link.", "m_yth_app": "The app doesn't send the page address to YouTube (error 153). Open the site from a browser through an https link, or have a referrer added in the app.", "m_yth_ref": "YouTube refuses playback from this address. Check that the page is served over https and without the Referrer-Policy header set to no-referrer or same-origin.", "m_ytload": "Couldn't load YouTube. Check your Internet connection.", "m_ytloading": "The YouTube player is loading…", "m_playfail": "Couldn't start playback.", "m_notpf": "This is not a {p} link.", "m_ytopen_me": "YouTube video opened. Press play: everyone will be in sync.", "m_ytstop_me": "YouTube video stopped.", "m_subs": "Subtitles loaded and shared.", "m_joined": "You joined the room. Here are the ID and the code:", "lbl_id": "ID", "lbl_code": "Code", "m_created2": "Room created. Send the ID {id} and the code {code} to your friend.", "m_created": "Room created. Send the ID and the code to your friend.", "m_joinfail": "Couldn't connect, even through the relay. Try 4G, or leave and rejoin the room.", "m_code6": "Enter the 6-character access code.", "m_possent": "Your position was sent to everyone.", "m_typing1": "{n} is typing…", "m_typing2": "{a} and {b} are typing…", "m_typing_many": "Several people are typing…", "m_nophoto": "You are not connected to the room: photo not sent.", "m_photosend": "Sending the photo…", "m_photofail": "Photo not sent: unsupported format or image too large.", "mv_mute": "Mute", "mv_top": "Top", "mv_bottom": "Bottom", "mv_swipe_top": "Swipe the top video", "mv_swipe_bottom": "Swipe the bottom video", "mv_show": "Show settings", "mv_hide": "Hide settings", "m_twfail": "Couldn't load Twitch.", "m_notimg": "This file is not a valid image.", "m_savefail": "Couldn't save. Check the Firestore rules.", "au_e_cred": "Incorrect email or password.", "au_e_email": "This email is not valid.", "au_e_exists": "This email already has an account: use “Log in”.", "au_e_weak": "Password too short (6 characters minimum).", "au_e_nopass": "Enter your password.", "au_e_many": "Too many attempts. Try again in a few minutes.", "au_e_net": "No Internet connection.", "au_e_domain": "This site is not authorized in Firebase (Authentication → Settings → Authorized domains).", "au_e_op": "This sign-in method is not enabled in Firebase.", "au_e_generic": "Sign-in error{c}.", "au_e_svc": "The account service couldn't load. Check your Internet connection and that the site is opened from an https link.", "au_e_svc2": "The account service couldn't load.", "m_recvpct": "Receiving {p}%", "m_nomusic": "Music not found: the file assets/game-music.mp3 must be on the site.", "m_photoalt": "Photo sent", "st_online": "{n} online", "st_connected": "Connected", "st_lost": "Connection lost · reconnecting…", "m_hostclosed": "The host closed the room.", "m_err_lib": "Couldn't load the direct connection library. Check your Internet connection.", "m_pfopen": "{p} video opened.", "inv_enter": "Enter the room", "inv_title": "Choose your name, then come in", "inv_name": "Your name in the room", "m_code6b": "Your code must be 6 characters (letters and digits).", "m_id9": "Enter the room ID (9 digits).", "r_exitfull": "Exit full screen", "m_copied_code": "Code copied", "m_copied_link": "Link copied", "m_idcode": "ID {id} · code {code}", "m_profsaved": "Profile saved.", "m_enter_name": "Enter your first name.", "m_enter_email": "Enter your email first.", "m_reset_sent": "Password reset email sent (check your spam folder too).", "aria_lang": "Language", "aria_loading": "Loading", "aria_back": "Back", "aria_features": "Features", "aria_pos": "Position", "aria_sound": "Sound", "aria_volume": "Volume", "aria_menu": "Menu", "aria_emotes": "Emojis", "aria_photo": "Send a photo", "aria_fit": "Image display", "aria_dl": "Download", "acct_profile": "My profile", "mode_title": "How do you want to send this video?", "mode_stream": "Live streaming: fast, with adjustable quality and sound", "mode_file": "Full file: your friend receives the whole video, playback stays in sync", "mode_note": "Your choice is remembered for next time.", "cancel": "Cancel", "confirm": "Confirm", "p_cinema": "🎬 Cinema", "p_stop": "■ Stop", "p_clear": "✕ Clear", "btn_games": "Games", "prof_back": "‹ Back", "prof_pseudo": "Nickname", "prof_chphoto": "Change photo", "prof_chpass": "Change password", "save": "Save", "t_done": "Done", "t_models": "Presets", "t_colors": "My colors (gradient)", "t_color": "Color", "t_accent": "Accent", "t_angle": "Gradient angle", "t_wall": "Wallpaper", "t_pick": "Choose an image", "t_nowp": "Remove image", "t_dim": "Darken the background", "t_opacity": "Panel opacity", "t_msg": "The room theme is the host's: their colors and wallpaper are applied for every friend and saved on their device. Friends can't change it during the session.", "t_resetall": "Reset everything", "bar_show": "Show controls", "rc_room": "Room", "rc_code": "code"}, "ar": {"lede": "شاهدوا فيديو معاً في نفس الوقت، حتى من مسافات بعيدة. اختاروا فيديو عاماً (YouTube وDailymotion وTwitch وKick وFacebook) أو ملفاً تملكونه: التشغيل والإيقاف والموضع متزامنة، مع دردشة جانبية. تنتقل الملفات مباشرة بينكم دون تخزينها على خوادمنا.", "name": "اسمك المستعار", "theme": "🎨 المظهر", "login": "تسجيل الدخول", "signup": "إنشاء حساب", "logout": "تسجيل الخروج", "f1": "شاهدوا فيديوهات Dailymotion وYouTube وTwitch وKick وFacebook معاً", "f2": "مشاركة ملف الفيديو مباشرة", "f3": "تزامن التشغيل والإيقاف والتقديم", "f4": "دردشة وإيموجي وصور أثناء الفيلم", "f5": "مظهر وخلفية مشتركان", "f6": "بدون خادم: الملف ينتقل مباشرة بينكم", "create_h": "إنشاء غرفة", "id_label": "معرّف غرفتك", "devnote": "ثابت على هذا الجهاز. يحتاج صديقك إلى هذا المعرّف والرمز أدناه.", "fixed_chk": "الاحتفاظ دائماً بالرمز نفسه", "fixed_lbl": "رمزك (6 أحرف أو أرقام، قابل للتعديل)", "random": "عشوائي", "create_btn": "إنشاء الغرفة", "join_h": "الانضمام إلى غرفة", "join_id_lbl": "معرّف الغرفة (9 أرقام)", "join_code_lbl": "رمز الدخول (6 أحرف)", "join_btn": "انضمام", "f_about": "حول الموقع", "f_privacy": "الخصوصية", "f_terms": "الشروط", "f_contact": "اتصل بنا", "consent": "يستخدم هذا الموقع ملفات تعريف الارتباط وتخزين المتصفح ليعمل (التفضيلات، جلسة الغرفة). وإذا ظهرت إعلانات، فقد تستخدم Google ملفات تعريف الارتباط لتخصيصها.", "learn": "اعرف المزيد", "consent_ok": "فهمت", "err_name": "اختر اسمك المستعار قبل الدخول إلى الغرفة.", "au_home": "الرئيسية", "au_login_title": "سجّل الدخول إلى حسابك", "au_signup_title": "أنشئ حسابك", "au_email": "البريد الإلكتروني", "au_pass": "كلمة المرور", "au_show": "إظهار", "au_forgot": "نسيت كلمة المرور؟", "au_login_btn": "تسجيل الدخول", "au_google": "المتابعة باستخدام Google", "au_to_signup": "ليس لديك حساب؟ أنشئ حساباً", "au_have": "لديك حساب بالفعل؟", "au_login_link": "سجّل الدخول!", "au_first": "الاسم الأول", "au_last": "اسم العائلة", "au_pass_hint": "6 أحرف على الأقل", "au_create": "إنشاء حسابي", "note": "داخل الغرفة، من يملك الفيديو هو من يختاره. بالنسبة لملفات MP4 يمكن للطرف الآخر بدء التشغيل بعد ثوانٍ قليلة. أما الصيغ الأخرى فيجب انتظار انتهاء النقل. أبقِ الصفحة مفتوحة.", "inv_pre": "أنت مدعو إلى الغرفة", "inv_own": "أنشئ غرفتي الخاصة", "legal_close": "إغلاق", "r_copy": "نسخ الرابط", "r_wait": "بانتظار صديق…", "r_leave": "مغادرة", "r_drop": "سيُرسل إلى صديقك، الذي يمكنه مشاهدته أثناء الاستقبال. إذا كان هو من يملكه، فانتظر أن يختاره.", "r_pick": "اختر ملف فيديو", "r_ytdrop": "▶ التشغيل من منصة", "r_qtitle": "قائمة الانتظار", "r_qadd": "إضافة فيديوهات", "r_qclear": "تفريغ", "r_close": "إغلاق", "r_tap": "اضغط لبدء التشغيل", "r_size": "الحجم", "r_chat_hide": "إخفاء الدردشة", "r_nov": "لا يوجد فيديو بعد", "r_sync": "مزامنة", "r_sync_tt": "أرسل موضعك للجميع", "r_change": "إرسال فيديو", "r_yt": "▶ التشغيل من المنصات", "r_theme": "🎨 المظهر", "r_sub": "الترجمة", "r_full": "ملء الشاشة", "r_fit_contain": "ملاءمة (عرض الكل)", "r_fit_cover": "ملء (قص الحواف)", "r_fit_fill": "تمديد", "r_zoom": "تكبير", "r_chat": "الدردشة", "r_small": "صغير", "r_medium": "متوسط", "r_large": "كبير", "r_xlarge": "كبير جداً", "r_msg_ph": "اكتب رسالة…", "r_send": "إرسال", "r_yt_title": "التشغيل من المنصات", "r_choose_pf": "اختر المنصة", "r_back_pf": "منصات أخرى →", "r_go": "تشغيل للجميع", "r_stop": "إيقاف التشغيل", "r_ytmsg": "YouTube: التشغيل والإيقاف والتقديم متزامنة بينكم.", "r_url": "رابط الفيديو", "scr_start": "🖥 مشاركة الشاشة", "scr_stop": "⏹ إيقاف المشاركة", "scr_on": "أنت تشارك شاشتك مع صديقك.", "scr_off": "تم إيقاف مشاركة الشاشة.", "scr_refused": "تم إلغاء مشاركة الشاشة.", "scr_nosupport": "مشاركة الشاشة متاحة فقط على الحاسوب.", "src_file": "ملف فيديو", "drop_title": "اختر مصدر الفيديو", "r_url_spot": "رابط Spotify (مقطع أو ألبوم أو قائمة)", "pin_copy_id": "نسخ المعرّف", "pin_copy_code": "نسخ الرمز", "sp_login": "تسجيل الدخول إلى Spotify", "sp_logged": "متصل بـ Spotify: ", "sp_noid": "تسجيل الدخول إلى Spotify غير مُعد بعد.", "sp_fail": "فشل تسجيل الدخول إلى Spotify. حاول مرة أخرى.", "scr_label": "مشاركة الشاشة", "scr_stop2": "إيقاف المشاركة", "sp_addr": "العنوان المُرسل إلى Spotify: ", "sp_connecting": "جارٍ الاتصال…", "sp_opened": "تم فتح Spotify.", "sp_bad_link": "هذا ليس رابط Spotify (مقطع أو ألبوم أو قائمة أو حلقة).", "sp_logged_in": "متصل بـ Spotify: ", "pf_yt_audio": "YouTube صوت فقط", "yt_audio_t": "وضع الصوت فقط", "yt_audio_s": "الفيديو مخفي والصوت مستمر.", "yt_audio_play": "▶ تشغيل", "yt_audio_pause": "⏸ إيقاف مؤقت", "yt_audio_change": "اختيار فيديو أو قائمة أخرى", "yt_audio_opt": "صوت فقط (إخفاء الفيديو)", "multi_label": "فيديو متعدد", "multi_title": "فيديو متعدد (YouTube أو Twitch)", "multi_top": "الفيديو العلوي (رابط)", "multi_bottom": "الفيديو السفلي (رابط)", "multi_go": "ابدأ", "multi_cancel": "إلغاء", "multi_bad": "يجب أن يكون الرابطان من YouTube معاً أو من Twitch معاً، وصالحين.", "multi_opened": "تم فتح الفيديو المتعدد. الفيديوهان متزامنان.", "multi_fit_all": "عرض الكل", "multi_fit_fill": "ملء الشاشة", "multi_manual": "لم يبدأ الفيديو السفلي تلقائياً: اضغط على زر التشغيل الخاص به.", "mv_stuck": "أحد الفيديوهين لا يستجيب. اضغط داخله مرة واحدة لتفعيله.", "how_h": "كيف يعمل", "how_1": "أنشئ غرفة، أو انضم إلى غرفة صديقك بمعرّفها ورمزها.", "how_2": "اختر فيديو: رابطاً من YouTube أو Dailymotion أو Twitch أو Kick أو Facebook، أو ملفاً من جهازك.", "how_3": "شاهدا معاً: التشغيل والإيقاف والموضع تبقى متزامنة، ويمكنكما الدردشة أثناء المشاهدة.", "how_4": "الحساب اختياري.", "q_link_ph": "رابط YouTube أو Dailymotion أو Twitch أو Kick أو Facebook", "q_link_add": "أضف الرابط", "hist_h": "الغرف الأخيرة", "src_games": "الألعاب", "lconf_q": "هل تريد مغادرة الغرفة؟", "lconf_yes": "نعم", "lconf_no": "لا", "leave_wait": "جارٍ المغادرة…", "conn_wait": "جارٍ الاتصال…", "src_shorts": "شورتس", "shorts_loading": "جارٍ تحميل الشورتس…", "shorts_empty": "لم يُعثر على شورتس في اشتراكاتك.", "shorts_err": "تعذّر تحميل الشورتس. سجّل الدخول بحساب Google وحاول مجددًا.", "shorts_host": "المضيف وحده يختار الشورتس.", "prof_email": "البريد الإلكتروني", "prof_method": "تسجيل الدخول عبر", "prof_mail": "البريد الإلكتروني", "prof_photo": "الصورة", "prof_photo_google": "Google", "prof_photo_own": "مخصّصة", "prof_created": "أُنشئ الحساب في", "prof_reset_sent": "تم إرسال بريد إعادة تعيين كلمة المرور.", "prof_reset_err": "تعذّر إرسال البريد. تحقق من العنوان وحاول مجددًا.", "prof_theme_h": "المظهر", "prof_theme_open": "اختر مظهراً", "prof_theme_save": "احفظ مظهري", "prof_theme_ok": "تم حفظ المظهر في حسابك.", "prof_theme_err": "تعذّر حفظ المظهر.", "prof_signin_first": "سجّل الدخول لحفظ مظهرك.", "r_cinema": "وضع السينما", "r_cinema_off": "الخروج من وضع السينما", "conn_1": "جارٍ الاتصال بالخادم…", "conn_2": "اتصال آمن…", "conn_3": "جارٍ الاتصال بالغرفة…", "create_wait": "جارٍ إنشاء الغرفة…", "conn_done": "تم الاتصال…", "pl_title": "قائمة التشغيل", "q_empty": "لا توجد فيديوهات في الانتظار. أضف بعضها: ستُشغَّل تلقائياً واحداً بعد الآخر.", "q_play": "تشغيل الآن", "q_up": "تحريك للأعلى", "q_down": "تحريك للأسفل", "q_remove": "إزالة", "q_link_tag": "رابط", "q_bad_link": "هذا الرابط غير معروف. ألصق رابط YouTube أو Dailymotion أو Twitch أو Kick أو Facebook.", "yt_bad": "رابط YouTube غير صالح.", "yt_unplayable": "لا يمكن تشغيل هذا الفيديو في المشغّل.", "yt_gone": "الفيديو غير موجود أو خاص.", "yt_noembed": "صاحب الفيديو يمنع تشغيله على مواقع أخرى.", "yt_generic": "خطأ في YouTube", "tw_recent": "شوهد مؤخراً", "pl_stop": "إيقاف", "pl_clear": "مسح", "pb_sync": "مزامنة", "pb_synced": "تمت المزامنة", "pb_restart": "العودة إلى البداية", "pb_play": "تشغيل / إيقاف", "rm_title": "في الغرفة", "rm_live": "مباشر", "rm_people": "الأشخاص", "rm_chat": "الدردشة", "rm_you": "أنت", "rm_creator": "منشئ الغرفة", "rm_guest": "ضيف", "rm_host": "المضيف", "pb_cinema": "وضع السينما", "pb_fs": "ملء الشاشة", "x_send": "جارٍ إرسال الفيديو إلى ", "x_recv": "جارٍ استلام الفيديو", "x_wait": "جارٍ الاتصال بفيديو صديقك…", "x_mbs": "ميغابايت/ث", "x_kbs": "كيلوبايت/ث", "m_sendfail": "تعذّر فتح اتصال الإرسال. بدّل الشبكة (واي فاي أو بيانات الهاتف) أو اطلب من صديقك إعادة تحميل الصفحة.", "m_sendfail2": "فشل إرسال الفيديو إلى {n}.", "m_sendread": "لم يعد هاتفك قادراً على قراءة هذا الملف (غالباً بسبب فيديو مخزّن في Google Photos أو Drive). انسخه إلى ذاكرة الهاتف ثم اخترْه من جديد.", "m_receiving": "جارٍ الاستلام", "m_toast_video": "فيديو", "m_toast_ready": "جاهز: يمكنك بدء التشغيل أثناء الاستلام.", "m_toast_recv": "الاستلام", "m_notyet": "لم يُستلم هذا الجزء بعد ({p}%).", "m_pvfail": "لا يمكن تشغيل هذا الفيديو قبل انتهاء النقل (فهرسه في نهاية الملف). سيصبح قابلاً للتشغيل بمجرد استلامه.", "m_rxclose": "انقطع النقل: جارٍ الاستئناف تلقائياً. إن لم يتحرك شيء، اطلب من المضيف إعادة اختيار الفيديو.", "m_nodisk": "لا يستطيع متصفحك حفظ الفيديو على القرص: سيبقى في الذاكرة طوال مدة التشغيل.", "m_diskfail": "تعذّرت الكتابة على قرص جهازك: سيبقى الفيديو في الذاكرة طوال مدة التشغيل.", "m_found": "عُثر على الفيديو على جهازك. التشغيل متزامن مع صديقك.", "m_askwait": "لم يبدأ المضيف الإرسال بعد. تأكد من اتصاله ومن اختيار الفيديو.", "m_recvok": "تم استلام الفيديو كاملاً. التشغيل متزامن مع صديقك.", "m_recvbad": "الفيديو المستلم غير مكتمل. اطلب من صديقك إعادة إرساله.", "m_music": "الهاتف حجب الموسيقى: المس 🔊 مرة واحدة.", "m_icefail": "تعذّر إنشاء الاتصال المباشر. إن استمرت المشكلة، جرّبا من شبكة أخرى (واي فاي أو 4G).", "m_badcode": "رمز الدخول غير صحيح لهذه الغرفة. تحقق من المعرّف والرمز.", "m_othertab": "أنت متصل من تبويب آخر: تم فصل هذا التبويب.", "m_hist_first": "رسائل الغرفة:", "m_hist_away": "رسائل وصلت أثناء غيابك:", "m_friend": "صديقك", "m_ytopened": "فتح {n} فيديو YouTube. اضغطا على التشغيل لتتزامنا.", "m_ytstopped": "أوقف {n} فيديو YouTube.", "m_hostgone": "لم يعد المضيف يستجيب: تم إغلاق الغرفة.", "m_noroom": "لا توجد غرفة بهذا المعرّف. تحقق من المعرّف أو اطلب من صديقك إنشاء الغرفة من جديد.", "m_connid": "جارٍ ربط معرّفك {id}…", "m_err_net": "تعذّر الوصول إلى خادم الاتصال. تحقق من اتصالك بالإنترنت.", "m_err_srv": "خادم الاتصال لا يستجيب. حاول مرة أخرى بعد قليل.", "m_err_brw": "هذا المتصفح لا يسمح بالاتصال. جرّب إصداراً حديثاً من Chrome أو Firefox أو Safari.", "m_err_conn": "خطأ في الاتصال: {e}", "m_fileunread": "لم يعد الهاتف قادراً على قراءة الملف (نُقل أو حُذف أو مخزّن في Drive/Photos). اختر الفيديو من جديد من ذاكرة الهاتف.", "m_readerr": "خطأ في التشغيل: سيستأنف الفيديو من الموضع نفسه.", "m_codec": "لا يستطيع هذا المتصفح تشغيل الملف: الصيغة أو الترميز غير مدعوم (غالباً H.265/HEVC، أو MKV بترميز نادر). حوّله إلى MP4 (H.264 + AAC) أو جرّب متصفحاً آخر.", "m_read": "التشغيل", "m_cantread": "لم يعد المتصفح قادراً على قراءة ملفك (الخطأ «{e}»). اختر الفيديو من جديد من ذاكرة الهاتف (مجلد التنزيلات أو الأفلام، وليس من Drive أو Photos أو قرص شبكة) عبر «اختر ملف فيديو».", "m_readcode": "خطأ في التشغيل (الرمز {c}). إن استمر، اطلب من صديقك إعادة إرسال الفيديو.", "m_cantread2": "يتعذّر على المتصفح قراءة «{f}» ({n}). من الأسباب الشائعة: الفيديو غير مخزّن فعلياً على الهاتف (Google Photos أو Drive)، أو ما زال قيد النسخ، أو نُقل من مكانه. نزّله على الهاتف ثم اضغط «اختر ملف فيديو» مرة أخرى لتفتح نافذة الملفات الكاملة (التنزيلات، الأفلام…).", "m_maybebad": "قد لا يستطيع متصفحك تشغيل «{f}». سيُرسل مع ذلك (وضع الملف الكامل)، لكن قد يفشل التشغيل عندك أو عند صديقك.", "m_sending": "جارٍ إرسال الفيديو إلى صديقك. إن كان مشغّل صديقك ينتظر البيانات، استخدم «مزامنة» لإعادة التوافق.", "q_title": "جودة التشغيل", "q_cur": "الجودة: {t}", "q_cur_aria": "جودة التشغيل: {t}", "q_full": "ملف كامل: الجودة هي جودة الملف المستلم.", "q_file": "ملف", "q_orig": "الأصلية", "q_srcl": "المصدر", "m_ytdead": "مشغّل YouTube لا يستجيب.", "m_yt153": "خطأ YouTube 153.", "m_yth_file": "الموقع مفتوح كملف عادي: يرفض YouTube هذا الوضع (الخطأ 153). ضع الملف على استضافة https مجانية (Netlify Drop أو GitHub Pages أو Cloudflare Pages) وافتحه من ذلك الرابط.", "m_yth_app": "لا يرسل التطبيق عنوان الصفحة إلى YouTube (الخطأ 153). افتح الموقع من متصفح عبر رابط https، أو اطلب إضافة referrer في التطبيق.", "m_yth_ref": "يرفض YouTube التشغيل من هذا العنوان. تأكد من أن الصفحة تُقدَّم عبر https ودون ترويسة Referrer-Policy بقيمة no-referrer أو same-origin.", "m_ytload": "تعذّر تحميل YouTube. تحقق من اتصالك بالإنترنت.", "m_ytloading": "جارٍ تحميل مشغّل YouTube…", "m_playfail": "تعذّر بدء التشغيل.", "m_notpf": "هذا ليس رابط {p}.", "m_ytopen_me": "تم فتح فيديو YouTube. اضغط على التشغيل ليتزامن الجميع.", "m_ytstop_me": "تم إيقاف فيديو YouTube.", "m_subs": "تم تحميل الترجمة ومشاركتها.", "m_joined": "انضممت إلى الغرفة. هذا هو المعرّف والرمز:", "lbl_id": "المعرّف", "lbl_code": "الرمز", "m_created2": "تم إنشاء الغرفة. أرسل المعرّف {id} والرمز {code} إلى صديقك.", "m_created": "تم إنشاء الغرفة. أرسل المعرّف والرمز إلى صديقك.", "m_joinfail": "تعذّر الاتصال حتى عبر المرحّل. جرّب شبكة 4G، أو غادر الغرفة ثم انضم إليها من جديد.", "m_code6": "أدخل رمز الدخول المكوّن من 6 أحرف.", "m_possent": "تم إرسال موضعك إلى الجميع.", "m_typing1": "{n} يكتب…", "m_typing2": "{a} و{b} يكتبان…", "m_typing_many": "عدة أشخاص يكتبون…", "m_nophoto": "لست متصلاً بالغرفة: لم تُرسل الصورة.", "m_photosend": "جارٍ إرسال الصورة…", "m_photofail": "لم تُرسل الصورة: الصيغة غير مدعومة أو الصورة كبيرة جداً.", "mv_mute": "كتم الصوت", "mv_top": "أعلى", "mv_bottom": "أسفل", "mv_swipe_top": "مرّر على الفيديو العلوي", "mv_swipe_bottom": "مرّر على الفيديو السفلي", "mv_show": "إظهار الإعدادات", "mv_hide": "إخفاء الإعدادات", "m_twfail": "تعذّر تحميل Twitch.", "m_notimg": "هذا الملف ليس صورة صالحة.", "m_savefail": "تعذّر الحفظ. تحقق من قواعد Firestore.", "au_e_cred": "البريد الإلكتروني أو كلمة المرور غير صحيحة.", "au_e_email": "هذا البريد الإلكتروني غير صالح.", "au_e_exists": "لهذا البريد حساب بالفعل: استخدم «تسجيل الدخول».", "au_e_weak": "كلمة المرور قصيرة جداً (6 أحرف على الأقل).", "au_e_nopass": "أدخل كلمة المرور.", "au_e_many": "محاولات كثيرة جداً. حاول مجدداً بعد بضع دقائق.", "au_e_net": "لا يوجد اتصال بالإنترنت.", "au_e_domain": "هذا الموقع غير مصرّح به في Firebase (Authentication ← Settings ← Authorized domains).", "au_e_op": "طريقة تسجيل الدخول هذه غير مفعّلة في Firebase.", "au_e_generic": "خطأ في تسجيل الدخول{c}.", "au_e_svc": "تعذّر تحميل خدمة الحسابات. تحقق من اتصالك بالإنترنت ومن أن الموقع مفتوح عبر رابط https.", "au_e_svc2": "تعذّر تحميل خدمة الحسابات.", "m_recvpct": "الاستلام {p}%", "m_nomusic": "الموسيقى غير موجودة: يجب أن يكون الملف assets/game-music.mp3 على الموقع.", "m_photoalt": "صورة مرسلة", "st_online": "المتصلون: {n}", "st_connected": "متصل", "st_lost": "انقطع الاتصال · جارٍ إعادة الاتصال…", "m_hostclosed": "أغلق المضيف الغرفة.", "m_err_lib": "تعذّر تحميل مكتبة الاتصال المباشر. تحقق من اتصالك بالإنترنت.", "m_pfopen": "تم فتح فيديو {p}.", "inv_enter": "الدخول إلى الغرفة", "inv_title": "اختر اسمك ثم ادخل", "inv_name": "اسمك في الغرفة", "m_code6b": "يجب أن يتكوّن رمزك من 6 أحرف (حروف وأرقام).", "m_id9": "أدخل معرّف الغرفة (9 أرقام).", "r_exitfull": "الخروج من ملء الشاشة", "m_copied_code": "تم نسخ الرمز", "m_copied_link": "تم نسخ الرابط", "m_idcode": "المعرّف {id} · الرمز {code}", "m_profsaved": "تم حفظ الملف الشخصي.", "m_enter_name": "أدخل اسمك الأول.", "m_enter_email": "أدخل بريدك الإلكتروني أولاً.", "m_reset_sent": "تم إرسال بريد إعادة التعيين (تحقق أيضاً من البريد غير المرغوب فيه).", "aria_lang": "اللغة", "aria_loading": "جارٍ التحميل", "aria_back": "رجوع", "aria_features": "الميزات", "aria_pos": "الموضع", "aria_sound": "الصوت", "aria_volume": "مستوى الصوت", "aria_menu": "القائمة", "aria_emotes": "إيموجي", "aria_photo": "إرسال صورة", "aria_fit": "عرض الصورة", "aria_dl": "تنزيل", "acct_profile": "ملفي الشخصي", "mode_title": "كيف تريد إرسال هذا الفيديو؟", "mode_stream": "بث مباشر: سريع، مع جودة وصوت قابلين للضبط", "mode_file": "ملف كامل: يستلم صديقك الفيديو كاملاً والتشغيل متزامن", "mode_note": "يُحفظ اختيارك للمرة القادمة.", "cancel": "إلغاء", "confirm": "تأكيد", "p_cinema": "🎬 السينما", "p_stop": "■ إيقاف", "p_clear": "✕ مسح", "btn_games": "ألعاب", "prof_back": "رجوع ›", "prof_pseudo": "الاسم المستعار", "prof_chphoto": "تغيير الصورة", "prof_chpass": "تغيير كلمة المرور", "save": "حفظ", "t_done": "تم", "t_models": "نماذج جاهزة", "t_colors": "ألواني (تدرّج)", "t_color": "اللون", "t_accent": "لون التمييز", "t_angle": "زاوية التدرّج", "t_wall": "الخلفية", "t_pick": "اختر صورة", "t_nowp": "إزالة الصورة", "t_dim": "تعتيم الخلفية", "t_opacity": "عتامة اللوحات", "t_msg": "مظهر الغرفة هو مظهر المضيف: تُطبَّق ألوانه وخلفيته عند جميع الأصدقاء وتُحفظ على أجهزتهم. لا يستطيع الأصدقاء تغييره أثناء الجلسة.", "t_resetall": "إعادة ضبط الكل", "bar_show": "إظهار عناصر التحكم", "rc_room": "الغرفة", "rc_code": "الرمز"}};
  var curLang = 'fr';
  var $ = function (id) { return document.getElementById(id); };
  var video = $('video'), layout = $('layout');
  // Lecteur : barre de commandes sur mesure (voir #vp dans app.html), pilotée directement par la balise <video>
  var vp = $('vp'), vpSeek = $('vp-seek'), vpHideT = null, vpDrag = null, vpMenuOpen = false, vpSyncT = null;
  function vpFmt(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), sec = Math.floor(t % 60);
    return (h ? h + ':' + (m < 10 ? '0' : '') + m : (m < 10 ? '0' : '') + m) + ':' + (sec < 10 ? '0' : '') + sec;
  }
  // temps écoulé / durée totale (ex. 00:00 / 09:56), remplissage et zone déjà chargée
  function vpPaint(t, d) {
    $('vp-cur').textContent = vpFmt(t); $('vp-dur').textContent = vpFmt(d);
    var pct = d ? Math.max(0, Math.min(100, t / d * 100)) : 0;
    vp.style.setProperty('--vp-fill', pct + '%');
    vpSeek.setAttribute('aria-valuenow', String(Math.round(pct)));
    vpSeek.setAttribute('aria-valuetext', vpFmt(t) + ' / ' + vpFmt(d));
    var buf = 0;
    try { var br = video.buffered; for (var i = 0; i < br.length; i++) if (br.start(i) <= t + 0.5 && br.end(i) > buf) buf = br.end(i); } catch (e) {}
    vp.style.setProperty('--vp-buf', (d ? Math.min(100, buf / d * 100) : 0) + '%');
  }
  function vpUpdate() {
    if (vpDrag !== null) return;
    var d = video.duration;
    vpPaint(video.currentTime || 0, isFinite(d) && d > 0 ? d : 0);
  }
  ['timeupdate', 'durationchange', 'loadedmetadata', 'progress', 'seeked', 'emptied'].forEach(function (ev) { video.addEventListener(ev, vpUpdate); });
  // nom du fichier en haut du lecteur : seulement les premières lettres
  function vpNameSync() {
    var top = $('vp-top'), fn = $('fname');
    var raw = ((fn && fn.textContent) || '').split(' · ')[0].replace(/\.[A-Za-z0-9]{2,4}$/, '').trim();
    if (!vp.classList.contains('loaded') || !raw) { top.hidden = true; return; }
    var max = window.matchMedia && window.matchMedia('(max-width: 860px)').matches ? 14 : 22;
    $('vp-name').textContent = raw.length > max ? raw.slice(0, max).trim() + '…' : raw;
    top.hidden = false;
  }
  if ($('fname') && window.MutationObserver) new MutationObserver(vpNameSync).observe($('fname'), { childList: true, characterData: true, subtree: true });
  video.addEventListener('loadedmetadata', function () { vp.classList.add('loaded'); vpNameSync(); vpStack(); });
  video.addEventListener('emptied', function () { vp.classList.remove('loaded'); vp.classList.add('is-paused', 'show'); vpNameSync(); vpStack(); });
  // afficher / masquer la barre (même durée que l'ancienne : elle se cache 2 s après le dernier mouvement, jamais en pause)
  function vpStack() { if (typeof plSync === 'function') plSync(); if (typeof fsSyncBar === 'function') fsSyncBar(); }
  function vpShow() {
    vp.classList.add('show'); clearTimeout(vpHideT);
    if (!video.paused && vpDrag === null && !vpMenuOpen) vpHideT = setTimeout(vpHide, 2000);
    vpStack();
  }
  function vpHide() {
    if (video.paused || vpDrag !== null || vpMenuOpen) return;
    clearTimeout(vpHideT); vp.classList.remove('show'); vpStack();
  }
  vp.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') vpShow(); });
  vp.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' && e.target !== video) vpShow(); });
  // passer sur l'icône Taille (posée au-dessus du lecteur) ne doit pas masquer la barre
  vp.addEventListener('mouseleave', function (e) { var t = e.relatedTarget; if (t && t.closest && t.closest('#fsbar')) return; vpHide(); });
  video.addEventListener('play', function () { vp.classList.remove('is-paused'); vpShow(); });
  video.addEventListener('pause', function () { vp.classList.add('is-paused', 'show'); clearTimeout(vpHideT); vpStack(); });
  function vpToggle() {
    if (pv.starved) return;                 // en attente de données : le spinner reste, la lecture reprend toute seule
    if (video.paused) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); } else video.pause();
  }
  // clic sur l'image : lecture / pause à la souris ; au toucher, un appui affiche ou masque la barre
  video.addEventListener('click', function () {
    var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fine) { vpToggle(); return; }
    if (vp.classList.contains('show') && !video.paused) { clearTimeout(vpHideT); vp.classList.remove('show'); vpStack(); } else vpShow();
  });
  $('vp-play').addEventListener('click', function () { vpToggle(); vpShow(); });
  $('vp-big').addEventListener('click', function () { vpToggle(); vpShow(); });
  // son (ordinateur seulement : masqué sur mobile)
  function vpVol() {
    var v = video.muted ? 0 : video.volume;
    vp.classList.toggle('is-muted', video.muted || video.volume === 0);
    $('vp-vol').value = String(v); $('vp-vol').style.setProperty('--vv', (v * 100) + '%');
  }
  video.addEventListener('volumechange', vpVol);
  $('vp-mute').addEventListener('click', function () { video.muted = !video.muted; if (!video.muted && video.volume === 0) video.volume = 0.5; vpShow(); });
  $('vp-vol').addEventListener('input', function (e) { var v = +e.target.value; video.volume = v; video.muted = v === 0; vpShow(); });
  vpVol();
  // barre de progression : on glisse, la position n'est envoyée qu'au relâchement (pas de rafale de synchro)
  function vpFrac(e) { var r = vpSeek.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / (r.width || 1))); }
  vpSeek.addEventListener('pointerdown', function (e) {
    var d = video.duration; if (!isFinite(d) || !d) return;
    vpDrag = vpFrac(e); try { vpSeek.setPointerCapture(e.pointerId); } catch (x) {}
    vpPaint(vpDrag * d, d); clearTimeout(vpHideT); e.preventDefault();
  });
  vpSeek.addEventListener('pointermove', function (e) { if (vpDrag === null) return; vpDrag = vpFrac(e); vpPaint(vpDrag * video.duration, video.duration); });
  function vpEndSeek(commit) {
    if (vpDrag === null) return;
    var f = vpDrag; vpDrag = null;
    if (commit) { try { video.currentTime = f * video.duration; } catch (e) {} }
    vpShow(); vpUpdate();
  }
  vpSeek.addEventListener('pointerup', function () { vpEndSeek(true); });
  vpSeek.addEventListener('pointercancel', function () { vpEndSeek(false); });
  vpSeek.addEventListener('keydown', function (e) {
    var d = video.duration; if (!isFinite(d) || !d) return;
    var t = video.currentTime, n = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n = t + 5; else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n = t - 5;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = d;
    if (n === null) return;
    e.preventDefault(); video.currentTime = Math.max(0, Math.min(d, n)); vpShow();
  });
  // plein écran du lecteur (vidéo seule, sans chat). Sur téléphone, l'écran pivote tout seul selon la vidéo :
  // vidéo en paysage → paysage, vidéo verticale → portrait. 1) on demande le verrouillage au système (Android / Chrome) ;
  // 2) si l'écran reste en portrait pour une vidéo en paysage (iPhone), le lecteur pivote avec le CSS (classe « srot »).
  var stageEl = $('stage'), sfsPseudo = false, sfsRot = false, sfsLocked = false, sfsTm = null;
  function sfsReal() { var el = document.fullscreenElement || document.webkitFullscreenElement; return !!el && el === stageEl; }
  function sfsOn() { return sfsReal() || sfsPseudo; }
  function sfsApply() {
    var on = sfsOn();
    if (!on && stageEl.classList.contains('sfs')) { stageEl.classList.add('sfs-out'); setTimeout(function () { stageEl.classList.remove('sfs-out'); }, 500); }
    stageEl.classList.toggle('sfs', on);
    stageEl.classList.toggle('spfs', sfsPseudo);
    stageEl.classList.toggle('srot', !!(on && sfsPseudo && sfsRot && devicePortrait()));
    vp.classList.toggle('is-fs', on);
    $('vp-fs').setAttribute('aria-pressed', on ? 'true' : 'false');
    vpShow();
  }
  function sfsOrient(on) {
    clearTimeout(sfsTm); sfsRot = false;
    if (!on) {
      if (sfsLocked) { try { screen.orientation.unlock(); } catch (e) {} sfsLocked = false; }
      sfsApply(); return;
    }
    var wantLand = videoLandscape();
    function settle() {
      if (!sfsOn()) return;
      if (wantLand && devicePortrait()) {
        sfsRot = true;
        if (!sfsPseudo && sfsReal()) { sfsPseudo = true; try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {} }
      }
      sfsApply();
    }
    function finish(ok, delay) { sfsLocked = !!ok; sfsTm = setTimeout(settle, delay); }
    var pr = null;
    try {
      if (window.matchMedia('(pointer: coarse)').matches && screen.orientation && screen.orientation.lock) pr = screen.orientation.lock(wantLand ? 'landscape' : 'portrait');
    } catch (e) { pr = null; }
    if (pr && pr.then) pr.then(function () { finish(true, 700); }, function () { finish(false, 0); });   // 700 ms : le temps que l'écran pivote vraiment
    else finish(false, 0);
  }
  function sfsEnter() {
    var req = stageEl.requestFullscreen || stageEl.webkitRequestFullscreen;
    function simulate() { sfsPseudo = true; sfsApply(); sfsOrient(true); }
    if (!req) { simulate(); return; }
    var pr;
    try { pr = req.call(stageEl); } catch (e) { simulate(); return; }
    if (pr && pr.catch) pr.catch(simulate);
  }
  function sfsExit() {
    if (sfsPseudo) { sfsPseudo = false; sfsOrient(false); return; }
    try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {}
  }
  function onSfsChange() {
    if (sfsReal()) { sfsPseudo = false; sfsApply(); sfsOrient(true); }
    else if (!sfsPseudo && stageEl.classList.contains('sfs')) sfsOrient(false);   // sortie du plein écran réel
    else sfsApply();
  }
  document.addEventListener('fullscreenchange', onSfsChange);
  document.addEventListener('webkitfullscreenchange', onSfsChange);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sfsPseudo) sfsExit(); });
  window.addEventListener('resize', function () { if (sfsOn()) sfsApply(); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { if (sfsOn()) sfsApply(); }, 200); });
  // dimensions de la vidéo connues après coup (ou nouvelle vidéo) : on réévalue le sens de l'écran
  video.addEventListener('loadedmetadata', function () { if (sfsOn()) sfsOrient(true); });
  $('vp-fs').addEventListener('click', function () { if (sfsOn()) sfsExit(); else sfsEnter(); });
  // mode cinéma : toute la salle (vidéo + chat) en plein écran, avec son menu du haut
  $('vp-cin').addEventListener('click', function () { toggleCinema(); vpShow(); });
  // bouton Sync : même action que « Synchroniser », avec un point vert quand quelqu'un est connecté
  $('vp-sync').addEventListener('click', function () {
    var b = $('btn-sync'); if (b) b.click();
    var T = I18N[curLang] || I18N.fr, tx = $('vp-sync-t');
    tx.textContent = T.pb_synced || 'Synced';
    clearTimeout(vpSyncT); vpSyncT = setTimeout(function () { tx.textContent = (I18N[curLang] || I18N.fr).pb_sync || 'Sync'; }, 2500);
    vpShow();
  });
  function vpConn() { var d = $('dot'); $('vp-sync').classList.toggle('ok', !!d && d.classList.contains('ok')); }
  if ($('dot') && window.MutationObserver) new MutationObserver(vpConn).observe($('dot'), { attributes: true, attributeFilter: ['class'] });
  vpConn();
  var PREFIX = 'samaraf-series-';
  var CH = 16384;                       // taille d'un morceau envoyé : 16 Ko (taille acceptée par tous les navigateurs)
  var peer = null, conns = [], isHost = false, myName = '', roomCode = '', roomId = '', myDev = '', inviteMode = false;
  var localFile = null, hasVideo = false;
  var qFor = {};
  var switchingUntil = 0, subsText = '', applyingUntil = 0, pendingState = null, toastTimer = null, wakeLock = null;
  var lastUserInput = 0, pointerDown = false, pseudoFs = false;
  var lastErrAt = 0;
  // identité de jeu stable pour cet appareil (ne change pas quand la page est rechargée)
  var gameId = (function () {
    try {
      var k = localStorage.getItem('a2g-gid');
      if (!k) { k = Math.random().toString(36).slice(2, 10) + Date.now().toString(36); localStorage.setItem('a2g-gid', k); }
      return k;
    } catch (e) { return Math.random().toString(36).slice(2, 10); }
  })();
  var myCid = (function () {                 // identifiant propre à cet onglet : une reconnexion remplace l'ancienne connexion
    try { var k = sessionStorage.getItem('samaraf-cid'); if (!k) { k = Math.random().toString(36).slice(2, 10); sessionStorage.setItem('samaraf-cid', k); } return k; }
    catch (e) { return Math.random().toString(36).slice(2, 10); }
  })();
  var joinedOnce = false, noReconnect = false, lastTry = 0, typers = {}, lastTypingSent = 0;
  var reTries = 0, netRestartT = null;   // reconnexion progressive et relance de négociation
  var hadGuest = false, emptySince = 0, EMPTY_LIMIT = 60000, closing = false;   // plus personne en ligne depuis plus d'une minute : le salon se ferme
  var history = [], seenMids = {}, msgSeq = 0, lostShown = false, lastResume = 0, lastUnavail = 0;
  var remote = { playing: false, time: 0, at: 0, known: false };   // dernier état connu de la source
  // diffusion live : l'hôte capture sa vidéo et l'envoie à chaque ami ; l'ami la reçoit en flux live
  var rtcBroadcaster = null, rtcViewer = null, liveMode = false;
  var roomMode = 'stream', xferId = 0, rx = null;   // mode de la salle (stream | file), id d'envoi, réception en cours
  function qLive(pid) {
    var v = QUALS[qFor[pid] || DEF_Q] || QUALS[DEF_Q], a = AUDIO[aFor[pid] || DEF_A] || AUDIO[DEF_A];
    return { h: v.h, bps: v.bps, abps: a.bps };
  }
  function sendRtc(pid, m) {
    var c = openConns().find(function (x) { return x.peer === pid; });
    if (c) { try { c.send({ t: 'rtc', m: m }); } catch (e) {} }
  }
  function hostCapture() {
    if (screenStream || !localFile || roomMode !== 'stream' || !video.captureStream) return;
    var s = video.captureStream();
    if (!s) return;
    if (rtcBroadcaster) rtcBroadcaster.stop();
    rtcBroadcaster = new RTCCore.Broadcaster(s, sendRtc, qLive);
    holdScreen(true);
    openConns().forEach(function (c) { rtcBroadcaster.addViewer(c.peer).catch(function (err) { console.error('[diffusion]', err); }); });
  }
  // ---------- partage d'écran (hôte, ordinateur uniquement) ----------
  var screenStream = null;
  function canScreen() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) && !!(window.matchMedia && matchMedia('(pointer: fine)').matches);
  }
  function updateScreenBtn() {
    var ok = !!(isHost && canScreen());
    var k = screenStream ? 'scr_stop2' : 'scr_label';
    var t = $('src-screen'), m = $('pf-screen');
    if (t) { t.hidden = !ok; var lb = t.querySelector('.slbl'); lb.setAttribute('data-i18n', k); lb.textContent = tr(k); }
    if (m) { m.hidden = !ok; m.setAttribute('data-i18n', k); m.textContent = tr(k); }
  }
  function endScreenTracks() {                     // arrête la capture d'écran sans rien relancer (fermeture de la salle)
    if (!screenStream) return;
    screenStream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} });
    screenStream = null;
  }
  async function startScreen() {
    if (!isHost || !canScreen() || screenStream) return;
    var st;
    try { st = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 30 }, audio: true }); }
    catch (e) { addMsg('', tr('scr_refused'), 'sys'); return; }
    if (!st || !st.getVideoTracks().length) { addMsg('', tr('scr_refused'), 'sys'); return; }
    screenStream = st;
    st.getVideoTracks()[0].addEventListener('ended', stopScreen);   // arrêt via la barre du navigateur
    if (rtcBroadcaster) rtcBroadcaster.stop();
    rtcBroadcaster = new RTCCore.Broadcaster(st, sendRtc, qLive);
    holdScreen(true);
    openConns().forEach(function (c) { rtcBroadcaster.addViewer(c.peer).catch(function (err) { console.error('[diffusion]', err); }); });
    try { video.srcObject = st; video.muted = true; video.play().catch(function () {}); } catch (e) {}   // aperçu chez l'hôte
    hasVideo = true; $('drop').hidden = true; layout.classList.add('livemode');
    updateScreenBtn();
    addMsg('', tr('scr_on'), 'sys');
  }
  function stopScreen() {
    if (!screenStream) return;
    endScreenTracks();
    if (rtcBroadcaster) { rtcBroadcaster.stop(); rtcBroadcaster = null; }
    try { video.srcObject = null; } catch (e) {}
    holdScreen(sendsActive > 0);
    if (localFile && roomMode === 'stream') { hostCapture(); }                         // retour à la vidéo chargée
    else { hasVideo = false; layout.classList.remove('livemode'); }
    updateScreenBtn();
    addMsg('', tr('scr_off'), 'sys');
  }
  $('src-screen').addEventListener('click', function () { if (screenStream) stopScreen(); else startScreen(); });
  $('pf-screen').addEventListener('click', function () { closeYtPanel(); if (screenStream) stopScreen(); else startScreen(); });
  function rtcServe(pid) {
    if (!(localFile || screenStream) || !rtcBroadcaster || roomMode !== 'stream') return;
    if (rtcBroadcaster.conns[pid]) rtcBroadcaster.setQuality(pid);
    else rtcBroadcaster.addViewer(pid).catch(function (err) { console.error('[diffusion]', err); });
  }
  function rtcViewerEnsure() {
    if (!rtcViewer) rtcViewer = new RTCCore.Viewer(video, sendRtc);
    rtcViewer.onStream = onLiveStream;
    return rtcViewer;
  }
  function onLiveStream() {
    if (localFile) return;
    liveMode = true; hasVideo = true; layout.classList.add('livemode');
    $('drop').hidden = true;
    curQ = myQ;
    renderQ();
    if (pendingState) { var p = pendingState; pendingState = null; applyState(p); }
    else if (remote.known && remote.playing && video.paused) tryPlay();
  }
  video.addEventListener('loadeddata', function () { if (localFile) hostCapture(); });
  video.addEventListener('loadedmetadata', function () { if (localFile) origH = video.videoHeight || origH; });

  /* ---------- utilitaires ---------- */
  function genCode() {
    var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
    for (var i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
    return s;
  }
  function peerId(id) { return PREFIX + String(id); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  // Mode fichier complet : l'hôte envoie le fichier entier sur une connexion dédiée, par morceaux de 64 Ko
  var sendsActive = 0, sendConn = {};
  var sendHidden = false;
  function anyReady() { return openConns().some(function (c) { return c.ready; }); }
  // ami prêt à lire (il l'annonce toutes les 1,5 s) : l'écran d'envoi de l'hôte disparaît
  setInterval(function () {
    if (!isHost || roomMode !== 'file' || !localFile || sendHidden || $('drop').hidden || !anyReady()) return;
    sendHidden = true; $('drop').hidden = true;
  }, 1000);
  // ami : indique à l'hôte s'il peut lire la vidéo
  setInterval(function () {
    if (isHost || roomMode !== 'file') return;
    var oc = openConns(); if (!oc.length) return;
    try { oc[0].send({ t: 'ready', ok: hasVideo && video.readyState >= 2 }); } catch (e) {}
  }, 1500);
  var SCTP_BUF = 8 * 1048576;                  // limite du tampon d'envoi du canal de données (bufferedAmount) : 8 Mo
  var WINDOW = Math.floor(8 * 1048576 / CH);   // morceaux envoyés sans accusé de réception (8 Mo = 512 × 16 Ko)
  var ACK_EVERY = Math.floor(1048576 / CH);    // le receveur confirme tous les 1 Mo reçus (64 morceaux)
  function mbTxt(b) { return (b / 1048576).toFixed(1) + ' Mo'; }
  // message système affiché au plus une fois par période (évite d'inonder le chat)
  var sysAt = {};
  function sysOnce(key, text, gap) {
    var n = Date.now();
    if (sysAt[key] && n - sysAt[key] < (gap || 60000)) return;
    sysAt[key] = n; addMsg('', text, 'sys');
  }
  // progression du transfert : discrète, dans la barre sous la vidéo (rien dans le chat, rien par-dessus la vidéo)
  function setXfer(text) {
    var x = $('xfer');
    if (!text) { x.hidden = true; x.textContent = ''; return; }
    x.hidden = false; x.textContent = text;
  }
  function fmtT(s) {
    s = Math.max(0, Math.floor(s));
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return (h ? h + ':' + (m < 10 ? '0' : '') + m : m) + ':' + (x < 10 ? '0' : '') + x;
  }
  /* Réorganisation MP4 « faststart » : l'index (moov) est placé avant les données, pour que l'ami puisse
     lire la vidéo pendant la réception. Le contenu est identique et la taille ne change pas. */
  var fastCache = null;
  function prepareSend(f) {
    if (!fastCache || fastCache.src !== f) {
      var fc = { src: f, file: null };
      fc.p = faststart(f).then(function (r) { fc.file = r; return r; }, function () { fc.file = f; return f; });
      fastCache = fc;
    }
    return fastCache;
  }
  async function faststart(f) {
    var boxes = [], pos = 0, dv0;
    var FREE = { ftyp: 1, free: 1, skip: 1, wide: 1, pdin: 1 };
    while (pos + 8 <= f.size) {
      dv0 = new DataView(await f.slice(pos, Math.min(f.size, pos + 16)).arrayBuffer());
      var size = dv0.getUint32(0), hl = 8;
      var type = String.fromCharCode(dv0.getUint8(4), dv0.getUint8(5), dv0.getUint8(6), dv0.getUint8(7));
      if (size === 1) { if (dv0.byteLength < 16) break; size = dv0.getUint32(8) * 4294967296 + dv0.getUint32(12); hl = 16; }
      else if (size === 0) size = f.size - pos;
      if (size < hl || pos + size > f.size) return f;                    // structure inconnue : on envoie tel quel
      boxes.push({ type: type, start: pos, size: size });
      pos += size;
    }
    var moov = null, mdat = null;
    boxes.forEach(function (b) { if (b.type === 'moov' && !moov) moov = b; if (b.type === 'mdat' && !mdat) mdat = b; });
    if (!moov || !mdat || moov.start < mdat.start) return f;            // déjà optimisé ou pas de données avant : rien à faire
    if (moov.size > 33554432) return f;                                  // index anormalement gros : on n'y touche pas
    var mb = new Uint8Array(await f.slice(moov.start, moov.start + moov.size).arrayBuffer());
    var dv = new DataView(mb.buffer), delta = moov.size, CONT = { moov: 1, trak: 1, mdia: 1, minf: 1, stbl: 1, edts: 1 };
    function str4(p) { return String.fromCharCode(dv.getUint8(p), dv.getUint8(p + 1), dv.getUint8(p + 2), dv.getUint8(p + 3)); }
    // une position d'origine située avant l'index se décale de la taille de l'index
    function shift(v) { return v < moov.start ? v + delta : v; }
    function walk(a, b) {
      var p = a;
      while (p + 8 <= b) {
        var sz = dv.getUint32(p), t = str4(p + 4), h = 8;
        if (sz === 1) { sz = dv.getUint32(p + 8) * 4294967296 + dv.getUint32(p + 12); h = 16; }
        else if (sz === 0) sz = b - p;
        if (sz < h || p + sz > b) return;
        if (CONT[t]) walk(p + h, p + sz);
        else if (t === 'stco') {
          var n = dv.getUint32(p + 12);
          for (var i = 0; i < n; i++) { var o = p + 16 + i * 4; dv.setUint32(o, shift(dv.getUint32(o))); }
        } else if (t === 'co64') {
          var n6 = dv.getUint32(p + 12);
          for (var j = 0; j < n6; j++) {
            var q = p + 16 + j * 8, total = dv.getUint32(q) * 4294967296 + dv.getUint32(q + 4);
            total = shift(total);
            dv.setUint32(q, Math.floor(total / 4294967296)); dv.setUint32(q + 4, total % 4294967296);
          }
        }
        p += sz;
      }
    }
    walk(0, mb.length);
    // on place l'index juste après les en-têtes de début (ftyp, free…)
    var ins = 0;
    boxes.forEach(function (b) { if (b.start === ins && FREE[b.type]) ins = b.start + b.size; });
    if (ins >= moov.start) return f;
    return new File([f.slice(0, ins), mb, f.slice(ins, moov.start), f.slice(moov.start + moov.size)], f.name, { type: f.type });
  }
  /* Wake Lock : garde l'écran allumé pendant un envoi ou une diffusion, pour que le transfert ne soit pas gelé */
  async function holdScreen(on) {
    try {
      if (on && 'wakeLock' in navigator && !wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', function () { wakeLock = null; });
      } else if (!on && wakeLock) {
        var w = wakeLock; wakeLock = null; await w.release();
      }
    } catch (e) { wakeLock = null; }
  }
  // le navigateur relâche le verrou quand on change d'onglet : on le reprend au retour
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && (sendsActive > 0 || rtcBroadcaster || !$('room').hidden)) holdScreen(true);
  });
  // attend que le tampon d'envoi du canal repasse sous la limite : événement « bufferedamountlow » (pas de scrutation)
  function waitDrain(c, high) {
    var dc = c.dataChannel;
    if (!dc || dc.readyState !== 'open' || dc.bufferedAmount <= high) return Promise.resolve();
    return new Promise(function (res) {
      var t;
      function done() { dc.removeEventListener('bufferedamountlow', done); dc.removeEventListener('close', done); clearTimeout(t); res(); }
      dc.bufferedAmountLowThreshold = Math.floor(high / 4);
      dc.addEventListener('bufferedamountlow', done); dc.addEventListener('close', done);
      t = setTimeout(done, 1000);                                                 // filet de sécurité
    });
  }
  function sendWholeFile(pid, tries, from) {
    tries = tries || 0; from = Math.floor((from || 0) / CH) * CH;
    if (!localFile || !peer || roomMode !== 'file') return;
    if (!openConns().some(function (o) { return o.peer === pid && !o.dead; })) return;   // ami parti : on n'envoie plus rien
    sendHidden = false;
    holdScreen(true);
    var fc = prepareSend(localFile);
    if (!fc.file) { fc.p.then(function () { sendWholeFile(pid, tries, from); }); return; }
    var f = fc.file, id = xferId;
    var who = (conns.find(function (x) { return x.peer === pid; }) || {}).peerName || 'ton ami';
    if (sendConn[pid]) { sendConn[pid].dead = true; try { sendConn[pid].close(); } catch (e) {} }
    var c = peer.connect(pid, { label: 'file', serialization: 'raw', reliable: true });
    sendConn[pid] = c; c.actAt = Date.now(); c.xid = id;
    // si la connexion d'envoi ne s'ouvre pas en 25 s, on recommence (jusqu'à 5 essais, avec une pause plus longue à chaque fois)
    var openTimer = setTimeout(function () {
      if (c.open || c.dead || id !== xferId) return;
      c.dead = true; try { c.close(); } catch (e) {}
      if (tries < 4) {
        setTimeout(function () { sendWholeFile(pid, tries + 1, from); }, 2000 * (tries + 1));
      } else {
        sysOnce('sendfail', tx('m_sendfail'), 60000);
      }
    }, 25000);
    var acked = from / CH, lastAckAt = Date.now(), wakeAck = null, showAck = null;   // showAck : affiche ce que l'ami a vraiment reçu
    c.on('data', function (d) {
      if (typeof d !== 'string') return;
      try { var m = JSON.parse(d); if (m.k === 'ack' && m.id === id && m.n > acked) { acked = m.n; lastAckAt = Date.now(); c.actAt = lastAckAt; if (wakeAck) wakeAck(); if (showAck) showAck(); } } catch (e) {}
    });
    c.on('open', async function () {
      clearTimeout(openTimer);
      sendsActive++;
      var lastPct = -1;
      function show(bytes) {
        var pct = Math.min(100, 100 * bytes / f.size);
        var key = pct.toFixed(1);
        if (key === lastPct) return;
        lastPct = key;
        if (!sendHidden && !anyReady()) setTransfer(tx('x_send') + who, f.name, bytes, f.size);
      }
      // la progression suit les accusés de réception de l'ami (octets reçus), pas les octets simplement confiés au réseau
      showAck = function () { show(Math.min(f.size, acked * CH)); };
      try {
        c.send(JSON.stringify({ k: 'meta', id: id, key: fileKeyOf(f), name: f.name, size: f.size, type: f.type || 'video/mp4', from: from, ch: CH }));   // ch : taille des morceaux, pour que le receveur compte pareil
        var SL = CH, BIG = 1048576, sent = acked;
        show(from);
        // lecture par blocs de 1 Mo (une seule lecture disque pour 16 morceaux), envoi par morceaux de 64 Ko
        for (var off = from; off < f.size; off += BIG) {
          if (id !== xferId || c.dead || !c.open) return;                        // autre fichier, nouvel envoi, ou ami parti
          var big = await readSlice(f, off, Math.min(f.size, off + BIG));        // relit en cas d'échec ponctuel
          for (var p = 0; p < big.byteLength; p += SL) {
            if (id !== xferId || c.dead || !c.open) return;
            // pas plus loin que l'accusé de réception (file qui gonfle en mémoire) ; puis attente de l'événement « tampon vidé »
            while (c.open && !c.dead && sent - acked > WINDOW) {
              if (Date.now() - lastAckAt > 30000) throw new Error('stall');
              await new Promise(function (r) { var t = setTimeout(r, 250); wakeAck = function () { clearTimeout(t); r(); }; });
            }
            wakeAck = null;
            await waitDrain(c, SCTP_BUF);
            if (c.dead || !c.open) return;
            c.send(big.slice(p, Math.min(big.byteLength, p + SL)));
            sent++; c.actAt = Date.now();
          }
          showAck();
        }
        if (id === xferId && c.open && !c.dead) c.send(JSON.stringify({ k: 'end', id: id }));
        while (c.open && !c.dead && c.dataChannel && c.dataChannel.bufferedAmount > 0) await sleep(100);
        var lastChunk = Math.ceil(f.size / CH);
        while (c.open && !c.dead && id === xferId && acked < lastChunk && Date.now() - lastAckAt < 5000) await sleep(100);   // dernier accusé de l'ami (5 s max)
        showAck();
        await sleep(1500);
      } catch (e) {
        console.error('[fichier]', e);
        if (e && e.message === 'stall' && id === xferId && tries < 4) {
          try { c.close(); } catch (x) {}
          setTimeout(function () { sendWholeFile(pid, tries + 1, from); }, 2000 * (tries + 1));
          return;
        }
        if (id === xferId) {
          sysOnce('sendfail2', tf('m_sendfail2', { n: who }), 30000);
          if (e && (e.name === 'NotReadableError' || e.name === 'NotFoundError' || /read/i.test(String(e.message || '')))) {
            sysOnce('sendread', tx('m_sendread'), 60000);
          }
        }
      }
      finally {
        sendsActive--; c.dead = true;
        if (sendsActive <= 0) { sendsActive = 0; setXfer(''); holdScreen(!!rtcBroadcaster); if (localFile && roomMode === 'file') $('drop').hidden = true; }
      }
      try { c.close(); } catch (x) {}
    });
    c.on('error', function (e) { console.error('[fichier]', e); });
  }

  /* =====================================================
     LECTURE PENDANT LA RÉCEPTION (mode fichier complet, côté ami)
     Principe (sans coupure ni bug) :
     - les morceaux reçus sont gardés dans des Blob (le navigateur les stocke sur disque si besoin) ;
     - dès que le début du fichier est lisible (index MP4 présent, testé dans un lecteur caché), la vidéo démarre sur un
       « instantané » des données reçues ;
     - l'instantané n'est remplacé par un plus récent que lorsque c'est nécessaire (lecture proche de la fin des données,
       blocage, saut vers une zone déjà reçue) et en gardant la même seconde ; jamais à chaque morceau ;
     - un saut vers une zone pas encore reçue est ramené au bord des données reçues (jamais de lecture qui repart du début) ;
     - à la fin du transfert, l'instantané est remplacé une dernière fois par le fichier complet.
     ===================================================== */
  var pvOpt = true;   // lecture pendant la réception : toujours active
  var PV_SEG = 8388608;
  function pvFresh() {
    return { on: false, active: false, done: false, failed: false, key: '', name: '', segs: [], batch: [], batchBytes: 0, got: 0, size: 0,
             mime: 'video/mp4', fullDur: 0, snapBytes: 0, nextProbe: 0, swapping: false, probing: false, lastSwap: 0, guard: false,
             lastPlaying: false, waitingSince: 0, starved: false };
  }
  var pv = pvFresh();
  function pvReset() { pv = pvFresh(); setXfer(''); rgStop(); }
  function pvStart(m) {
    if (!pvOpt || roomMode !== 'file' || localFile) { pv.on = false; return; }
    if (pv.on && pv.active && !pv.done && pv.key === m.key) {          // l'hôte relance l'envoi : la lecture en cours continue
      pv.segs = []; pv.batch = []; pv.batchBytes = 0; pv.got = m.from || 0; pv.prefix = null; pv.waitPrefix = !!m.from; return;
    }
    pvReset();
    pv.on = true; pv.key = m.key; pv.name = m.name; pv.size = m.size;
    pv.mime = mimeFor(m.name, m.type);
    pv.nextProbe = Math.min(m.size, 4194304);
    pv.got = m.from || 0; pv.waitPrefix = !!m.from;
  }
  function pvFeed(d) {
    if (!pv.on || pv.failed || pv.done) return;
    pv.batch.push(d); pv.batchBytes += d.byteLength; pv.got += d.byteLength;
    if (pv.batchBytes >= PV_SEG) { pv.segs.push(new Blob(pv.batch)); pv.batch = []; pv.batchBytes = 0; }
  }
  function pvBlob() { return new Blob((pv.prefix ? [pv.prefix] : []).concat(pv.segs, pv.batch), { type: pv.mime }); }
  // durée lisible estimée avec n octets reçus (proportionnelle, avec une marge de sécurité)
  function pvAvailAt(bytes) { return (pv.fullDur && pv.size) ? Math.min(pv.fullDur, bytes / pv.size * pv.fullDur * 0.95) : 0; }
  function pvSnapAvail() { return pvAvailAt(pv.snapBytes); }
  function pvAllowed() { return pvAvailAt(pv.got); }
  function pvStep() { return Math.max(4194304, Math.floor(pv.size * 0.03)); }

  // test dans un lecteur caché : la vidéo démarre seulement si le navigateur sait déjà lire le début
  function pvProbe() {
    var me = pv; me.probing = true;
    var snap = me.got, url = URL.createObjectURL(pvBlob());
    var p = document.createElement('video'), fin = false, tm;
    p.preload = 'metadata'; p.muted = true;
    function end(ok) {
      if (fin) return; fin = true; clearTimeout(tm);
      var dur = p.duration;
      p.removeAttribute('src'); try { p.load(); } catch (e) {}
      me.probing = false;
      if (pv !== me || me.done || !me.on) { try { URL.revokeObjectURL(url); } catch (e) {} return; }
      if (ok && isFinite(dur) && dur > 1) {
        me.fullDur = dur; me.snapBytes = snap; me.active = true; me.lastSwap = Date.now(); me.lastPlaying = false;
        startVideo(url, me.name + ' · ' + tx('m_receiving'));
        showToast(tx('m_toast_video'), tx('m_toast_ready'));
      } else {
        try { URL.revokeObjectURL(url); } catch (e) {}
        if (me.nextProbe >= me.size * 0.5 || snap >= me.size) {
          me.failed = true; me.segs = []; me.batch = []; me.batchBytes = 0;
          sysOnce('pvfail', tx('m_pvfail'), 600000);
        } else me.nextProbe = Math.min(me.size, Math.max(snap * 2, snap + 4194304));
      }
    }
    p.addEventListener('loadedmetadata', function () { end(true); });
    p.addEventListener('error', function () { end(false); });
    tm = setTimeout(function () { end(false); }, 8000);
    p.src = url;
  }

  // remplace la source du lecteur en gardant la position et l'état lecture/pause
  function pvLoadSrc(url, t, wasPlaying, capFn, finish) {
    var old = video.currentSrc || video.src, called = false, ft;
    function onErr() { fin(); }
    function fin() {
      if (called) return; called = true; clearTimeout(ft);
      video.removeEventListener('error', onErr);
      if (finish) finish();
    }
    ft = setTimeout(fin, 12000);
    applyingUntil = Date.now() + 8000; switchingUntil = Date.now() + 8000;
    video.addEventListener('error', onErr);
    video.addEventListener('loadedmetadata', function once() {
      video.removeEventListener('loadedmetadata', once);
      if (video.src !== url) { fin(); return; }
      var cap = capFn ? capFn() : undefined, d = video.duration, tt = Math.max(0, t);
      if (typeof cap === 'number') tt = Math.min(tt, Math.max(0, cap - 0.5));
      if (isFinite(d)) tt = Math.min(tt, Math.max(0, d - 0.3));
      video.addEventListener('seeked', function sk() {
        video.removeEventListener('seeked', sk);
        applyingUntil = Date.now() + 1200; fin();
      });
      setTimeout(fin, 3000);
      try { video.currentTime = tt; } catch (e) { fin(); }
      if (wasPlaying) { applyingUntil = Date.now() + 1500; tryPlay(); }
    });
    video.src = url;
    setTimeout(function () { try { if (old && old !== url) URL.revokeObjectURL(old); } catch (e) {} }, 3000);
  }
  // nouvel instantané (plus de données), même position
  function pvSwap(t, userInit) {
    if (!pv.active || pv.done || pv.swapping) return;
    pv.swapping = true; pv.starved = false;
    var me = pv, cur = (typeof t === 'number') ? t : video.currentTime, snap = pv.got, wasPlaying = pv.lastPlaying;
    var url = URL.createObjectURL(pvBlob());
    pvLoadSrc(url, cur, wasPlaying, function () {
      me.snapBytes = snap; me.lastSwap = Date.now(); me.waitingSince = 0;
      return pvAvailAt(snap);
    }, function () {
      me.swapping = false;
      if (!pv.starved) vpSpin(false);
      if (userInit) { try { broadcast(stateMsg()); } catch (e) {} }
    });
  }
  // transfert terminé : fichier complet à la place de l'instantané
  function pvFinal(url, label, n) {
    if (pv.swapping && (n || 0) < 50) { setTimeout(function () { pvFinal(url, label, (n || 0) + 1); }, 200); return; }
    var me = pv, t = video.currentTime, wasPlaying = pv.lastPlaying || !video.paused;
    me.done = true; me.swapping = true; me.starved = false;
    pvLoadSrc(url, t, wasPlaying, null, function () {
      me.swapping = false; me.active = false; me.on = false; me.segs = []; me.batch = [];
      vpSpin(false);
    });
    $('fname').textContent = label;
  }
  function rxPlay(url, label) {
    if (pv.active && hasVideo && !pv.done) pvFinal(url, label);
    else { pv.done = true; pv.on = false; startVideo(url, label); }
  }
  // saut de position : jamais au-delà de ce qui est reçu
  function seekTo(t) {
    if (pv.active && !pv.done) {
      var sa = pvSnapAvail();
      if (t > sa) {
        if (pv.swapping) return;
        if (pv.got > pv.snapBytes && t <= pvAllowed()) { pvSwap(t, false); return; }
        var c = Math.max(0, Math.min(t, sa) - 0.5);
        if (Math.abs(video.currentTime - c) < 2) return;
        t = c;
      }
    }
    video.currentTime = t;
  }
  video.addEventListener('seeking', function () {
    if (!pv.active || pv.done || pv.swapping || pv.guard) return;
    var t = video.currentTime;
    if (t <= pvSnapAvail()) return;
    if (pv.got > pv.snapBytes && t <= pvAllowed()) { pvSwap(t, true); return; }
    pv.guard = true; applyingUntil = Date.now() + 1500;
    try { video.currentTime = Math.max(0, pvSnapAvail() - 1); } catch (e) {}
    showToast(tx('m_toast_recv'), tf('m_notyet', { p: Math.floor(100 * pv.got / pv.size) }));
    setTimeout(function () { pv.guard = false; }, 400);
  });
  video.addEventListener('waiting', function () { if (pv.active && !pv.done && !pv.waitingSince) pv.waitingSince = Date.now(); });
  // spinner du lecteur : affiché quand la vidéo attend des données (fin de ce qui est déjà reçu, chargement)
  function vpSpin(on) { vp.classList.toggle('is-loading', !!on); }
  video.addEventListener('waiting', function () { if (!video.paused && !video.ended) vpSpin(true); });
  ['playing', 'canplay', 'pause', 'seeked', 'ended'].forEach(function (ev) {
    video.addEventListener(ev, function () { if (!pv.starved && !pv.swapping) vpSpin(false); });
  });
  // la lecture a rattrapé la fin des données reçues : le navigateur croit que le fichier est fini (« ended » et saut à la fin).
  // On revient juste avant la fin des données, en pause, avec le spinner, jusqu'à l'arrivée de la suite (pvSwap).
  function pvStarve() {
    if (!pv.active || pv.done || pv.swapping || pv.starved) return;
    pv.starved = true; pv.lastPlaying = true;
    pv.guard = true; applyingUntil = Date.now() + 3000;
    try { video.currentTime = Math.max(0, pvSnapAvail() - 1); } catch (e) {}
    try { video.pause(); } catch (e) {}
    vpSpin(true);
    setTimeout(function () { pv.guard = false; }, 400);
  }
  video.addEventListener('ended', function () {
    if (pv.active && !pv.done && pv.size && pv.got < pv.size) pvStarve();
  });
  video.addEventListener('playing', function () { pv.waitingSince = 0; pv.lastPlaying = true; });
  video.addEventListener('pause', function () { if (!video.ended && !pv.swapping && !pv.starved) pv.lastPlaying = false; });
  setInterval(function () {
    if (!pv.on || pv.done || pv.failed || localFile || pv.swapping || pv.probing || pv.waitPrefix) return;
    var now = Date.now();
    if (!pv.active) { if (pv.got >= pv.nextProbe) pvProbe(); return; }
    var fresh = pv.got - pv.snapBytes;
    if (fresh <= 0 || now - pv.lastSwap < 2500) return;
    var stalled = video.ended || pv.starved || !!video.error || (pv.waitingSince && now - pv.waitingSince > 1500);
    if (fresh < (stalled ? 524288 : pvStep())) return;
    if (stalled || video.currentTime >= pvSnapAvail() - 20) pvSwap();
  }, 1000);

  /* =====================================================
     LECTURE À LA DEMANDE PAR PLAGES D'OCTETS (mode fichier complet, côté ami)
     Un petit service worker (sw-a2g.js) fait passer la vidéo par une adresse virtuelle « a2g-stream/… ».
     Quand le lecteur demande une plage d'octets :
       - déjà sur le disque de l'ami (point de contrôle) ou fichier complet → lu en local ;
       - sinon → demandée à l'hôte sur une connexion dédiée « range » (blocs de 1 Mo, préchargement du bloc suivant).
     Résultat : on peut sauter n'importe où pendant la réception, sans « instantanés » ni retour en arrière,
     même si l'index MP4 est à la fin du fichier. Le téléchargement continu en parallèle (et reste reprenable).
     Sans service worker (navigateur non compatible) : l'ancien système d'instantanés reste utilisé.
     ===================================================== */
  var RG_BLK = 1048576, RG_MAX = 2097152, RG_FRAME = 61440;
  var swOK = false, rg = null;
  (function swInit() {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    navigator.serviceWorker.addEventListener('controllerchange', function () { swOK = true; });
    navigator.serviceWorker.addEventListener('message', function (e) {
      var m = e.data, port = e.ports && e.ports[0];
      if (!m || m.a2g !== 'read' || !port) return;
      var me = rg;
      if (!me || me.sid !== m.sid) { port.postMessage({ ok: false }); return; }
      rgRead(me, +m.a || 0, +m.b || 0).then(function (buf) {
        port.postMessage({ ok: true, size: me.size, mime: me.mime, start: Math.max(0, +m.a || 0), data: buf }, [buf]);
      }, function () { port.postMessage({ ok: false }); });
    });
    navigator.serviceWorker.register('sw-a2g.js').then(function () { return navigator.serviceWorker.ready; })
      .then(function () { if (navigator.serviceWorker.controller) swOK = true; })
      .catch(function () {});
  })();
  function rgBegin(st, m) {
    if (rg && rg.key === m.key) { rg.st = st; return; }             // reprise du même fichier : la lecture continue
    pvReset();                                                      // (arrête aussi une ancienne lecture à la demande)
    var sid = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    rg = { sid: sid, key: m.key, size: m.size, mime: mimeFor(m.name, m.type), st: st, conn: null, connP: null,
           cache: new Map(), rid: 0, full: null, dfile: null, dfileCk: -1 };
    startVideo('a2g-stream/' + sid + '.mp4', m.name + ' · ' + tx('m_receiving'));
    showToast(tx('m_toast_video'), tx('m_toast_ready'));
  }
  function rgStop() {
    var me = rg; rg = null;
    if (!me) return;
    if (me.conn) { try { me.conn.close(); } catch (e) {} }
  }
  // transfert terminé : le fichier complet est local, on ne change pas la source de la vidéo
  function rgFull(file, label) {
    if (!rg) return;
    rg.full = file; rg.cache.clear();
    if (rg.conn) { try { rg.conn.close(); } catch (e) {} rg.conn = null; }
    $('fname').textContent = label;
    pv.done = true; pv.on = false;
  }
  async function rgRead(me, a, b) {
    b = Math.min(me.size, b > a ? b : me.size, a + RG_MAX);
    if (a >= b) return new ArrayBuffer(0);
    if (me.full) return me.full.slice(a, b).arrayBuffer();
    var st = me.st;

    if (st && st.fh && st.ck >= b) {                                // zone déjà validée sur le disque
      try {
        if (!me.dfile || me.dfileCk !== st.ck) { me.dfile = await st.fh.getFile(); me.dfileCk = st.ck; }
        return await me.dfile.slice(a, b).arrayBuffer();
      } catch (e) { me.dfile = null; me.dfileCk = -1; }              // fichier modifié entre-temps : on passe par l'hôte
    }
    var out = new Uint8Array(b - a), pos = a;
    while (pos < b) {
      var bi = Math.floor(pos / RG_BLK), blk = await rgBlock(me, bi);
      var o = pos - bi * RG_BLK, n = Math.min(blk.byteLength - o, b - pos);
      if (n <= 0) throw new Error('bloc incomplet');
      out.set(blk.subarray(o, o + n), pos - a); pos += n;
    }
    if (b < me.size) rgBlock(me, Math.floor((b - 1) / RG_BLK) + 1).catch(function () {});   // préchargement du bloc suivant
    return out.buffer;
  }
  function rgBlock(me, i) {
    var p = me.cache.get(i);
    if (p) return p;
    var a = i * RG_BLK, b = Math.min(me.size, a + RG_BLK);
    if (a >= me.size) return Promise.resolve(new Uint8Array(0));
    p = rgFetch(me, a, b).then(function (u) { return u; }, function (e) { me.cache.delete(i); throw e; });
    me.cache.set(i, p);
    if (me.cache.size > 24) me.cache.delete(me.cache.keys().next().value);
    return p;
  }
  function rgConn(me) {
    if (me.conn && me.conn.open) return Promise.resolve(me.conn);
    if (me.connP) return me.connP;
    me.connP = new Promise(function (res, rej) {
      if (!peer) { rej(new Error('pas de connexion')); return; }
      var c = peer.connect(peerId(roomId), { label: 'range', serialization: 'raw', reliable: true }), t;
      c.pend = {};
      t = setTimeout(function () { try { c.close(); } catch (e) {} rej(new Error('connexion range trop longue')); }, 15000);
      c.on('open', function () { clearTimeout(t); me.conn = c; res(c); });
      c.on('data', function (d) { rgData(c, d); });
      c.on('close', function () { clearTimeout(t); rgFail(me, c); rej(new Error('fermée')); });
      c.on('error', function () { clearTimeout(t); rgFail(me, c); rej(new Error('erreur')); });
    }).then(function (c) { me.connP = null; return c; }, function (e) { me.connP = null; throw e; });
    return me.connP;
  }
  function rgFetch(me, a, b, tries) {
    tries = tries || 0;
    return rgConn(me).then(function (c) {
      return new Promise(function (res, rej) {
        var id = ++me.rid, e = { parts: [], n: 0, res: res, rej: rej, timer: null };
        e.arm = function () { clearTimeout(e.timer); e.timer = setTimeout(function () { delete c.pend[id]; rej(new Error('délai dépassé')); }, 20000); };
        e.arm(); c.pend[id] = e;
        try { c.send(JSON.stringify({ r: id, k: me.key, a: a, b: b })); } catch (x) { clearTimeout(e.timer); delete c.pend[id]; rej(x); }
      });
    }).catch(function (err) {
      if (tries < 2 && rg === me) return sleep(500 * (tries + 1)).then(function () { return rgFetch(me, a, b, tries + 1); });   // coupure : nouvelle connexion
      throw err;
    });
  }
  function rgData(c, d) {
    if (typeof d === 'string' || !d || d.byteLength < 8) return;
    var v = new DataView(d), id = v.getUint32(0), fl = v.getUint32(4), e = c.pend && c.pend[id];
    if (!e) return;
    if (fl & 2) { delete c.pend[id]; clearTimeout(e.timer); e.rej(new Error('refusé par l’hôte')); return; }
    if (d.byteLength > 8) { var u = new Uint8Array(d, 8); e.parts.push(u); e.n += u.byteLength; }
    e.arm();
    if (fl & 1) {
      delete c.pend[id]; clearTimeout(e.timer);
      var out = new Uint8Array(e.n), p = 0;
      e.parts.forEach(function (u) { out.set(u, p); p += u.byteLength; });
      e.res(out);
    }
  }
  function rgFail(me, c) {
    var pend = c.pend || {}; c.pend = {};
    Object.keys(pend).forEach(function (k) { clearTimeout(pend[k].timer); pend[k].rej(new Error('connexion fermée')); });
    if (me.conn === c) me.conn = null;
  }
  // hôte : sert les plages demandées par l'ami (comme un mini serveur HTTP « Range » en P2P)
  function rgServe(c) {
    var chain = Promise.resolve();
    c.on('data', function (d) {
      if (typeof d !== 'string') return;
      var m; try { m = JSON.parse(d); } catch (e) { return; }
      if (!m || typeof m.r !== 'number') return;
      chain = chain.then(function () { return rgReply(c, m); }).catch(function () {});     // une demande à la fois par ami
    });
    c.on('error', function () {});
  }
  async function rgReply(c, m) {
    function frame(flags, u8) {
      var f = new Uint8Array(8 + (u8 ? u8.byteLength : 0)), v = new DataView(f.buffer);
      v.setUint32(0, m.r); v.setUint32(4, flags);
      if (u8) f.set(u8, 8);
      return f;
    }
    try {
      if (!localFile || roomMode !== 'file' || m.k !== fileKeyOf(localFile)) throw new Error('autre fichier');
      var fc = prepareSend(localFile), f = fc.file || await fc.p;                      // même fichier (faststart) que l'envoi complet
      var a = Math.max(0, Math.min(+m.a || 0, f.size)), b = Math.max(a, Math.min(+m.b || 0, f.size, a + 4194304));
      if (b === a) { c.send(frame(1)); return; }
      var buf = new Uint8Array(await readSlice(f, a, b));
      for (var o = 0; o < buf.byteLength; o += RG_FRAME) {
        if (!c.open) return;
        await waitDrain(c, 1048576);
        var e = Math.min(buf.byteLength, o + RG_FRAME);
        c.send(frame(e >= buf.byteLength ? 1 : 0, buf.subarray(o, e)));
      }
    } catch (err) { try { if (c.open) c.send(frame(2)); } catch (x) {} }
  }

  // progression dans la barre sous la vidéo
  function rxShow(st) {
    var now = Date.now();
    if (now - (st.shownAt || 0) < 250 && st.got < st.meta.size) return;
    st.shownAt = now;
    var pct = Math.min(100, 100 * st.got / st.meta.size);
    if (video.readyState >= 2) st.cardDone = true;   // la vidéo a joué une fois : la carte ne revient plus pour ce fichier
    if (st.cardDone || (hasVideo && video.readyState >= 2)) {   // ensuite : seulement la progression dans la barre (le spinner du lecteur gère les chargements)
      $('drop').hidden = true;
      setXfer(tf('m_recvpct', { p: Math.floor(pct) }));   // seulement l'état et le pourcentage
      return;
    }
    setXfer('');
    setTransfer(tx('x_recv'), st.meta.name, st.got, st.meta.size);
  }
  // Réception côté ami : chaque morceau est écrit sur le disque de l'appareil (stockage privé du site),
  // au fur et à mesure. La mémoire reste faible, quelle que soit la taille du fichier.
  var DISK_OK = !!(navigator.storage && navigator.storage.getDirectory);
  var META_KEY = 'a2g-current';   // un seul fichier gardé : sa clé, son nom, sa taille
  function fileKeyOf(f) { return f.name + '|' + f.size; }
  function readMeta() { try { return JSON.parse(localStorage.getItem(META_KEY) || 'null'); } catch (e) { return null; } }
  function writeMeta(m) { try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (e) {} }
  function receiveWhole(c) {
    if (rx && rx.conn) {
      try { rx.conn.close(); } catch (e) {}
      if (rx.w) rx.w.abort().catch(function () {});
    }
    var st = { conn: c, meta: null, id: null, got: 0, n: 0, written: 0, total: 0, lastAt: Date.now(), done: false,
               chain: Promise.resolve(), w: null, fh: null, fname: null, parts: null, err: null, wbytes: 0, ck: 0, from: 0 };
    rx = st;
    c.on('data', function (d) {
      if (typeof d === 'string') {
        var m; try { m = JSON.parse(d); } catch (e) { return; }
        if (m.k === 'meta') {
          st.meta = m; st.id = m.id; st.ch = (m.ch > 0 && m.ch <= 262144) ? m.ch : 65536; st.ackEvery = Math.max(1, Math.floor(1048576 / st.ch));   // anciens envoyeurs : morceaux de 64 Ko
          st.total = Math.ceil(m.size / st.ch); st.lastAt = Date.now();
          if (swOK && roomMode === 'file' && !localFile) rgBegin(st, m); else pvStart(m);
          st.from = m.from || 0; st.got = st.from; st.wbytes = st.from; st.ck = st.from; st.written = st.from / st.ch;
          if (video.readyState >= 2 || st.from > 0) $('drop').hidden = true; else setTransfer(tx('x_recv'), m.name, st.from || 0, m.size);   // carte visible au début ; masquée seulement si la vidéo joue déjà
          st.chain = st.chain.then(function () { return openDiskFor(st); });
        } else if (m.k === 'end' && m.id === st.id && st.meta) {
          st.done = true;
          st.chain = st.chain.then(function () { return finishWhole(st); });
        }
        return;
      }
      if (!st.meta || st.err) return;
      st.lastAt = Date.now();
      st.got += d.byteLength; st.n++;
      pvFeed(d);
      st.chain = st.chain.then(function () {
        if (st.err) return;
        if (st.w) return st.w.write(d).then(function () { st.wbytes += d.byteLength; });
        st.parts.push(d);                                                    // secours : pas de disque disponible
      }).then(function () {
        st.written++;
        if (!st.err && c.open && (st.written % (st.ackEvery || 16) === 0 || st.written === st.total)) {
          c.send(JSON.stringify({ k: 'ack', id: st.id, n: st.written }));
        }
      }).then(function () {
        if (st.w && !st.err && !st.done && st.wbytes - st.ck >= 16777216) return checkpoint(st);
      }).catch(function (e) {
        st.err = e; console.error('[réception]', e);
        if (st.w) st.w.abort().catch(function () {});
      });
      rxShow(st);
    });
    c.on('close', function () {
      if (rx === st && st.meta && !st.done) {
        sysOnce('rxclose', tx('m_rxclose'), 120000);
        setTimeout(function () { rxResume(st, 0); }, 1500);
      }
    });
  }
  // reprise après une coupure : on redemande la suite à l'hôte (à partir du dernier point validé sur le disque), toutes les 4 s
  function rxResume(st, n) {
    if (rx !== st || !st.meta || st.done || st.err) return;       // une nouvelle réception a déjà pris le relais
    var host = openConns()[0];
    if (host) { try { host.send({ t: 'needfile', key: st.meta.key, from: st.ck || 0 }); } catch (e) {} }
    if (n < 12) setTimeout(function () { rxResume(st, n + 1); }, 4000);
  }
  // surveillance : si plus rien n'arrive pendant 20 s, on demande à l'hôte de renvoyer le fichier
  setInterval(function () {
    var st = rx;
    if (!st || !st.meta || st.done) return;
    if (Date.now() - st.lastAt < 20000) return;
    st.lastAt = Date.now();
    var host = openConns()[0];
    if (host) host.send({ t: 'needfile', key: st.meta.key, from: st.ck || 0 });

  }, 5000);
  // ouvre le fichier sur le disque pour y écrire les morceaux
  var PART_KEY = 'a2g-part';
  // morceau déjà validé sur le disque pour cette vidéo (reprise après rechargement ou coupure)
  function partFor(key) {
    try { var q = JSON.parse(localStorage.getItem(PART_KEY) || 'null'); return (q && q.key === key && q.bytes > 0) ? { file: q.file, bytes: q.bytes } : null; } catch (e) { return null; }
  }
  // tous les 16 Mo : le fichier partiel est validé sur le disque, sa taille est notée pour pouvoir reprendre
  async function checkpoint(st) {
    await st.w.close();
    st.ck = st.wbytes;
    try { localStorage.setItem(PART_KEY, JSON.stringify({ key: st.meta.key, file: st.fname, bytes: st.ck, at: Date.now() })); } catch (e) {}
    st.w = await st.fh.createWritable({ keepExistingData: true });
    await st.w.seek(st.ck);
  }
  async function openDiskFor(st) {
    if (!DISK_OK) { st.parts = []; addMsg('', tx('m_nodisk'), 'sys'); return; }
    try {
      var dir = await navigator.storage.getDirectory();
      var ck = st.from > 0 ? partFor(st.meta.key) : null;
      if (ck) {                                                   // reprise : on complète le fichier déjà sur le disque
        st.fname = ck.file;
        st.fh = await dir.getFileHandle(st.fname);
        st.w = await st.fh.createWritable({ keepExistingData: true });
        await st.w.seek(st.from);
        var pf = await st.fh.getFile();
        if (pv.key === st.meta.key) { pv.prefix = pf.slice(0, st.from); pv.waitPrefix = false; }
      } else {
        if (st.from > 0) throw new Error('reprise impossible');
        st.fname = 'v-' + Date.now().toString(36);
        st.fh = await dir.getFileHandle(st.fname, { create: true });
        st.w = await st.fh.createWritable();
      }
    } catch (e) {
      console.error('[disque]', e);
      if (st.from > 0) { st.err = e; try { st.conn.send({ t: 'needfile', key: st.meta.key, from: 0 }); } catch (x) {} return; }
      st.w = null; st.parts = [];
      addMsg('', tx('m_diskfail'), 'sys');
    }
  }
  // nettoyage du disque : on ne garde que la vidéo demandée (key) et les reprises de moins de 7 jours.
  // Sans key (au démarrage) : on garde la dernière vidéo et les reprises récentes, et on supprime le reste.
  var PART_TTL = 7 * 86400000;
  function rawPart() { try { return JSON.parse(localStorage.getItem(PART_KEY) || 'null'); } catch (e) { return null; } }
  async function cleanDisk(key) {
    var m = readMeta(), pt = rawPart(), keep = {};
    if (m && m.file) {
      if (key === undefined || m.key === key) keep[m.file] = 1;
      else { try { localStorage.removeItem(META_KEY); } catch (e) {} }
    }
    if (pt && pt.file) {
      if ((key === undefined || pt.key === key) && Date.now() - (pt.at || 0) < PART_TTL) keep[pt.file] = 1;
      else { try { localStorage.removeItem(PART_KEY); } catch (e) {} }
    }
    if (rx && rx.meta && rx.fname && (key === undefined || rx.meta.key === key)) keep[rx.fname] = 1;   // transfert en cours : jamais supprimé
    if (!DISK_OK) return;
    try {
      var dir = await navigator.storage.getDirectory();
      for await (var name of dir.keys()) {
        if (!keep[name]) { try { await dir.removeEntry(name); } catch (e) {} }
      }
    } catch (e) { console.error('[disque]', e); }
  }
  // supprime tous les autres fichiers stockés : il n'en reste qu'un
  async function pruneDisk(keep) {
    try {
      var dir = await navigator.storage.getDirectory();
      for await (var name of dir.keys()) { if (name !== keep) await dir.removeEntry(name); }
    } catch (e) { console.error('[disque]', e); }
  }
  // Côté ami : si le fichier est déjà sur le disque, on le lit directement ; sinon on le demande
  function answerSource(d, c) {
    var meta = readMeta();
    if (!d.key || !meta || meta.key !== d.key || !DISK_OK) { askFile(c, d.key); return; }
    navigator.storage.getDirectory()
      .then(function (dir) { return dir.getFileHandle(meta.file); })
      .then(function (fh) { return fh.getFile(); })
      .then(function (file) {
        if (file.size !== meta.size) throw new Error('taille différente');
        startVideo(URL.createObjectURL(file), meta.name + ' · ' + fmtSize(file.size));
        addMsg('', tx('m_found'), 'sys');
      })
      .catch(function () { askFile(c, d.key); });
  }
  // demande l'envoi à l'hôte ; si rien ne commence dans les 20 s, on le signale
  var askTimer = null;
  // abandonne la réception en cours (ancienne vidéo remplacée) : on ferme la connexion et le fichier partiel
  function teardownRx() {
    var st = rx; rx = null; setXfer('');
    clearTimeout(askTimer);
    if (st) { try { st.conn.close(); } catch (e) {} if (st.w) st.w.abort().catch(function () {}); }
  }
  // redemande le fichier à l'hôte toutes les 3 s tant que l'envoi n'a pas commencé (une demande perdue bloquait tout)
  function askFile(c, key) {
    var tries = 0;
    clearTimeout(askTimer);
    (function ask() {
      if (rx && rx.meta) return;
      if (!c || !c.open) return;
      if (tries >= 10) { sysOnce('askwait', tx('m_askwait'), 60000); return; }
      tries++;
      try { c.send({ t: 'needfile', key: key, from: (partFor(key) || { bytes: 0 }).bytes }); } catch (e) {}
      askTimer = setTimeout(ask, 3000);
    })();
  }
  async function finishWhole(st) {
    try {
      if (st.err) throw st.err;
      if (st.got !== st.meta.size) throw new Error('taille incorrecte');
      if (st.w) {
        await st.w.close();                                                   // le fichier est validé sur le disque
        writeMeta({ key: st.meta.key, name: st.meta.name, size: st.meta.size, type: st.meta.type, file: st.fname });
        try { localStorage.removeItem(PART_KEY); } catch (e) {}
        await pruneDisk(st.fname);
        var file = await st.fh.getFile();
        if (rg && rg.key === st.meta.key) rgFull(file, st.meta.name + ' · ' + fmtSize(file.size));   // la lecture continue sans changer de source
        else rxPlay(URL.createObjectURL(file), st.meta.name + ' · ' + fmtSize(file.size));
      } else {
        var blob = new Blob(st.parts, { type: st.meta.type }); st.parts = [];
        if (rg && rg.key === st.meta.key) rgFull(blob, st.meta.name + ' · ' + fmtSize(blob.size));
        else rxPlay(URL.createObjectURL(blob), st.meta.name + ' · ' + fmtSize(blob.size));
      }
      setXfer('');
      addMsg('', tx('m_recvok'), 'sys');
    } catch (e) {
      console.error('[réception]', e);
      addMsg('', tx('m_recvbad'), 'sys');
    }
  }
  // Après la fin d'une vidéo, la capture peut se terminer : on en refait une avant de relancer
  function hostEnsureLive() {
    if (screenStream || !localFile || roomMode !== 'stream') return;
    var s = rtcBroadcaster && rtcBroadcaster.stream;
    var dead = !s || s.getTracks().some(function (t) { return t.readyState === 'ended'; });
    if (dead) hostCapture();
  }
  video.addEventListener('play', function () { if (localFile) hostEnsureLive(); });
  // Fin de vidéo : la capture se termine avec la lecture. On revient au début, en pause, et on refait une capture
  // vivante : l'ami garde le même écran, et la relance reprend sur le même flux.
  video.addEventListener('ended', function () {
    if (!localFile || roomMode !== 'stream') return;
    try { video.pause(); video.currentTime = 0; } catch (e) {}
    hostCapture();
  });
  // Chrome refuse certains fichiers (MKV, MOV…) quand leur type est mal annoncé : on donne un type qu'il accepte, le contenu reste le même
  function mimeFor(name, type) {
    if (/\.(mp4|m4v|mov)$/i.test(name)) return 'video/mp4';
    if (/\.(mkv|webm)$/i.test(name)) return 'video/webm';
    return type || 'video/mp4';
  }
  function typedBlob(f) { return f.slice(0, f.size, mimeFor(f.name, f.type)); }
  function fmtSize(n) { return n > 1e9 ? (n / 1e9).toFixed(2) + ' Go' : Math.round(n / 1e6) + ' Mo'; }
  var lastWho = null, lastWhoTs = 0;

  /* ---------- file d'attente (hôte uniquement) ---------- */
  var queue = [];
  function isVideoFile(f) { return f && (f.type.indexOf('video') === 0 || /\.(mkv|mp4|m4v|mov|webm)$/i.test(f.name)); }
  // file d'attente avec des liens : YouTube (lecteur intégré) ou une autre plateforme (lecteur de la plateforme)
  function linkEntry(raw) {
    var p = parseYt(raw);
    if (p) return { isLink: true, kind: 'yt', yt: p, name: 'YouTube', url: raw };
    var e = parseEmbed(raw);
    if (e) return { isLink: true, kind: 'embed', embed: e, name: e.label, url: raw };
    return null;
  }
  function startLink(f) {
    if (f.kind === 'yt') {
      startYT(f.yt.id, f.yt.start, true, { playing: true, time: f.yt.start || 0 }, false);
      broadcast({ t: 'yt', id: f.yt.id, start: f.yt.start, name: myName, audio: false });
    } else {
      startEmbed(f.embed.src, f.embed.label, true);
      broadcast({ t: 'embed', src: f.embed.src, label: f.embed.label, name: myName });
    }
  }
  function addLinkToQueue() {
    if (!isHost) return;
    var raw = $('q-link').value.trim(), err = $('q-link-err');
    var f = linkEntry(raw);
    if (!f) { err.textContent = (I18N[curLang] || I18N.fr).q_bad_link; return; }
    err.textContent = ''; $('q-link').value = '';
    queue.push(f); renderQueue();
    if (!hasVideo && !yt.active && !embedSrc) playNext();
  }
  var QI = (function () {
    function ic(d, fill) { return '<svg viewBox="0 0 24 24" fill="' + (fill ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
    return {
      play: ic('<path d="M8 5v14l11-7z"/>', true),
      up: ic('<path d="M6 15l6-6 6 6"/>'),
      down: ic('<path d="M6 9l6 6 6-6"/>'),
      remove: ic('<path d="M6 6l12 12M18 6L6 18"/>')
    };
  })();
  function renderQueue() {
    var T = I18N[curLang] || I18N.fr; var n = queue.length, label = n ? T.r_qtitle + ' (' + n + ')' : T.r_qtitle;
    $('btn-queue').textContent = label;
    $('qtitle').textContent = label;
    var ul = $('qlist'); ul.textContent = '';
    if (!n) {
      var p = document.createElement('li'); p.className = 'qempty';
      p.textContent = T.q_empty;
      ul.appendChild(p); return;
    }
    queue.forEach(function (f, i) {
      var li = document.createElement('li'); li.className = 'qitem';
      var num = document.createElement('span'); num.className = 'qn'; num.textContent = (i + 1) + '.';
      var nm = document.createElement('span'); nm.className = 'qname'; var shown = f.isLink ? f.name + ' · ' + f.url.replace(/^https?:\/\/(www\.)?/, '').slice(0, 45) : f.name; nm.textContent = shown; nm.title = shown;
      var sz = document.createElement('span'); sz.className = 'qsize'; sz.textContent = f.isLink ? T.q_link_tag : fmtSize(f.size);
      li.appendChild(num); li.appendChild(nm); li.appendChild(sz);
      function mk(icon, label, fn, off) {
        var b = document.createElement('button'); b.type = 'button'; b.innerHTML = icon;   // icônes SVG fixes, aucune donnée utilisateur
        b.setAttribute('aria-label', label); b.title = label;
        if (off) b.disabled = true; else b.addEventListener('click', fn);
        li.appendChild(b);
      }
      mk(QI.play, T.q_play, function () { queue.splice(i, 1); renderQueue(); startFromQueue(f); });
      mk(QI.up, T.q_up, function () { var t = queue[i - 1]; queue[i - 1] = queue[i]; queue[i] = t; renderQueue(); }, i === 0);
      mk(QI.down, T.q_down, function () { var t = queue[i + 1]; queue[i + 1] = queue[i]; queue[i] = t; renderQueue(); }, i === n - 1);
      mk(QI.remove, T.q_remove, function () { queue.splice(i, 1); renderQueue(); });
      ul.appendChild(li);
    });
  }
  function startFromQueue(f) {
    if (f.isLink) startLink(f); else loadFile(f).then(function (ok) { if (ok) tryPlay(); });
    $('qpanel').hidden = true;
    var rest = queue.length;
    var txt = 'Lecture : ' + f.name + (rest ? ' · ' + rest + ' en attente' : '');
    addMsg('', txt, 'sys');
    broadcast({ t: 'sys', text: txt });
  }
  function playNext() {
    if (!isHost || !queue.length) return false;
    var f = queue.shift(); renderQueue();
    startFromQueue(f);
    return true;
  }
  function addToQueue(files) {
    if (!isHost) return;
    var added = 0;
    Array.prototype.forEach.call(files || [], function (f) { if (isVideoFile(f)) { queue.push(f); added++; } });
    renderQueue();
    if (added && !hasVideo) playNext();          // rien en cours : on démarre tout de suite
  }
  $('q-link-add').addEventListener('click', addLinkToQueue);
  $('q-link').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addLinkToQueue(); } });
  // ---------- jeux à plusieurs : l'hôte garde la partie et valide chaque coup ----------
  var GAME = null, GAME_SECRET = null, GAME_SEQ = 0;
  var GAME_NAMES = { ttt: 'Morpion', rps: 'Pierre-feuille-ciseaux', wordle: 'Mot mystère', quiz: 'Quiz', series: 'Quiz Lost / The 100', color: 'Coloriage', memory: 'Memory' };
  var GAME_TWO = { ttt: 1, rps: 1, memory: 1 };
  var JOIN_NEXT = {};   // état après l'arrivée du 2e joueur
  var RPS_CH = ['Pierre', 'Feuille', 'Ciseaux'];
  var RPS_ICON = { Pierre: '✊', Feuille: '✋', Ciseaux: '✌️' };
  var TTT_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

  function gPlayerIndex(g, cid) { if (!g || !g.players) return -1; for (var i = 0; i < g.players.length; i++) if (g.players[i].cid === cid) return i; return -1; }
  function gName(g, i) { return g.players[i] ? g.players[i].name : '?'; }
  // ---------- questions anglaises depuis Open Trivia Database (via le Worker) ----------
  var TRIVIA_URL = 'https://trivia-db.toumiachraf9.workers.dev/';
  var apiQ = [], apiLast = 0;
  function trivDecode(t) { try { return decodeURIComponent(String(t)); } catch (e) { return String(t); } }
  function loadApiQuiz() {
    var now = Date.now(); if (now - apiLast < 6000) return; apiLast = now;   // l'API limite le nombre d'appels
    fetch(TRIVIA_URL + '?amount=20').then(function (r) { return r.json(); }).then(function (j) {
      if (!j || j.response_code !== 0 || !Array.isArray(j.results)) return;
      j.results.forEach(function (x) {
        var choices = [trivDecode(x.correct_answer)].concat((x.incorrect_answers || []).map(trivDecode));
        if (choices.length !== 4) return;
        var order = gShuffle([0, 1, 2, 3]);
        apiQ.push({ q: trivDecode(x.question), c: order.map(function (k) { return choices[k]; }), a: order.indexOf(0) });
      });
    }).catch(function () {});
  }
  function gNew(type, cid, name, lang) {
    var bank = 'general';
    if (type === 'series') { type = 'quiz'; bank = 'series'; }
    var g = { id: ++GAME_SEQ, type: type, status: GAME_TWO[type] ? 'lobby' : 'play', players: [{ cid: cid, name: name }], turn: 0, msg: '', lang: (['fr', 'en', 'ar'].indexOf(lang) >= 0 ? lang : 'fr') };
    GAME_SECRET = {};
    if (type === 'ttt') g.board = ['', '', '', '', '', '', '', '', ''];
    if (type === 'rps') { g.score = [0, 0, 0]; g.picked = {}; g.result = null; }
    if (type === 'wordle') { g.rows = []; GAME_SECRET.word = pickWord(g.lang); }
    if (type === 'quiz') {
      var useApi = (bank === 'general' && g.lang === 'en' && apiQ.length >= 10);
      var set = useApi ? apiQ.splice(0, 10) : pickQuiz(g.lang, 10, bank, []);
      g.src = useApi ? 'api' : 'local'; loadApiQuiz();            // 10 questions tirées au hasard, réponses mélangées
      g.bank = bank; g.usedQ = set.map(function (x) { return x.q; });
      GAME_SECRET.quiz = set.map(function (x) { return x.a; });
      g.qs = set.map(function (x) { return { q: x.q, c: x.c }; });
      g.qi = 0; g.answers = {}; g.pn = {}; g.scores = {}; g.revealed = false;
    }
    if (type === 'color') {                                // image au hasard, zones à colorier
      var sub = pickColorSubject();
      g.subject = sub.id; g.regions = sub.parts.map(function () { return null; }); g.turn = 0;
    }
    if (type === 'memory') {
      var deck = MEM_SYMBOLS.concat(MEM_SYMBOLS);
      for (var di = deck.length - 1; di > 0; di--) { var dj = Math.floor(Math.random() * (di + 1)); var dt = deck[di]; deck[di] = deck[dj]; deck[dj] = dt; }
      GAME_SECRET.deck = deck; g.faces = deck.map(function () { return null; }); g.done = deck.map(function () { return false; });
      g.pend = []; g.turn = 0; g.pts = [0, 0];
    }
    return g;
  }
  function gWinLine(b) {
    for (var i = 0; i < TTT_LINES.length; i++) { var l = TTT_LINES[i]; if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return l; }
    return null;
  }
  function wordleScore(guess, word) {
    var r = ['no', 'no', 'no', 'no', 'no'], cnt = {}, i;
    for (i = 0; i < 5; i++) { if (guess[i] === word[i]) r[i] = 'ok'; else cnt[word[i]] = (cnt[word[i]] || 0) + 1; }
    for (i = 0; i < 5; i++) if (r[i] !== 'ok' && cnt[guess[i]] > 0) { r[i] = 'mid'; cnt[guess[i]]--; }
    return r;
  }
  function gReveal(g) {
    var ans = GAME_SECRET.quiz[g.qi]; g.revealed = true; g.correct = ans; delete g.warn;
    gAutoNext(g.id, g.qi);
    Object.keys(g.answers).forEach(function (k) { if (g.answers[k] === ans) g.scores[k] = (g.scores[k] || 0) + 1; });
  }
  // seul l'hôte exécute ceci : il valide le coup puis diffuse l'état
  function gApply(act, cid, name) {
    if (!act || typeof act !== 'object') return;
    var a = act.a;
    if (a === 'open') {
      if (GAME || !GAME_NAMES[act.type]) return;
      GAME = gNew(act.type, cid, name, act.lang); GAME.invite = { cid: cid, name: name }; return;
    }
    if (a === 'closeall') {                                    // Fermer : tout le monde revient à la salle
      GAME = null; GAME_SECRET = null; hideGbox(); gmStop(); broadcast({ t: 'gclose' }); return;
    }
    if (!GAME) return;
    var g = GAME, me = gPlayerIndex(g, cid);
    if (a === 'close') { GAME = null; GAME_SECRET = null; return; }
    if (a === 'join') {
      if (act.gid && act.gid !== g.id) return;
      if (((GAME_TWO[g.type] && g.status === 'lobby') || (g.type === 'color' && g.status === 'play')) && me < 0) { g.players.push({ cid: cid, name: name }); g.status = JOIN_NEXT[g.type] || 'play'; g.msg = ''; }
      return;
    }
    if (g.type === 'memory' && a === 'flip' && g.status === 'play' && me === g.turn) {   // Memory : deux cartes par tour
      var mi = act.i | 0;
      if (mi < 0 || mi >= g.faces.length || g.done[mi] || g.faces[mi] !== null) return;
      if (g.pend.length === 2) { g.pend.forEach(function (j) { if (!g.done[j]) g.faces[j] = null; }); g.pend = []; }
      g.faces[mi] = GAME_SECRET.deck[mi]; g.pend.push(mi);
      if (g.pend.length === 2) {
        var mA = g.pend[0], mB = g.pend[1];
        if (GAME_SECRET.deck[mA] === GAME_SECRET.deck[mB]) {
          g.done[mA] = true; g.done[mB] = true; g.pts[me] = (g.pts[me] || 0) + 1; g.pend = [];
          if (g.done.every(function (x) { return x; })) g.status = 'over';
        } else g.turn = 1 - g.turn;                             // pas de paire : le tour passe
      }
      return;
    }
    if (g.type === 'ttt' && a === 'move' && g.status === 'play' && me === g.turn) {
      var i = act.i | 0;
      if (i < 0 || i > 8 || g.board[i]) return;
      g.board[i] = me === 0 ? 'X' : 'O';
      g.last = i;
      var ln = gWinLine(g.board);
      if (ln || g.board.every(function (x) { return x; })) { g.status = 'over'; g.winner = ln ? me : -1; g.line = ln; }
      else g.turn = 1 - g.turn;
      return;
    }
    if (g.type === 'color' && a === 'nextimg' && g.status === 'over' && me >= 0) {   // nouvelle image, mêmes joueurs
      var others = COLOR_SUBJECTS.filter(function (x) { return x.id !== g.subject; });
      var nsub = others[gRand(others.length)] || pickColorSubject();
      g.subject = nsub.id; g.regions = nsub.parts.map(function () { return null; }); g.status = 'play'; g.last = null;
      return;
    }
    if (g.type === 'color' && a === 'paint' && g.status === 'play' && me >= 0 && me === g.turn % g.players.length) {
      var pr = act.r | 0;
      if (pr < 0 || pr >= g.regions.length || g.regions[pr] !== null || COLOR_PALETTE.indexOf(act.c) < 0) return;
      g.regions[pr] = act.c; g.turn++;                     // au tour suivant : le joueur suivant
      if (g.regions.every(function (x) { return x !== null; })) g.status = 'over';
      return;
    }
    if (g.type === 'rps' && me >= 0 && g.players.length === 2) {
      if (a === 'next' && g.result) { g.result = null; g.msg = ''; return; }
      if (a === 'pick' && !g.result && RPS_CH.indexOf(act.c) >= 0 && !g.picked[cid]) {
        GAME_SECRET[cid] = act.c; g.picked[cid] = true;
        var ids = [g.players[0].cid, g.players[1].cid];
        if (g.picked[ids[0]] && g.picked[ids[1]]) {
          var x = RPS_CH.indexOf(GAME_SECRET[ids[0]]), y = RPS_CH.indexOf(GAME_SECRET[ids[1]]);
          var win = x === y ? -1 : ((x + 1) % 3 === y ? 1 : 0);
          g.result = { c: [RPS_CH[x], RPS_CH[y]], w: win };
          if (win < 0) g.score[2]++; else g.score[win]++;
          g.picked = {}; GAME_SECRET = {};
        }
      }
      return;
    }
    if (g.type === 'wordle' && a === 'guess' && g.status === 'play') {
      var key = gKey(act.w, g.lang), disp = gShow(act.w, g.lang);
      if (gLen(key) !== 5) { g.msg = GT(curLang, 'wordle_len'); return; }
      g.msg = '';
      g.rows.push({ d: Array.from(disp).slice(0, 5), r: wordleScore(Array.from(key), Array.from(GAME_SECRET.word.key)), by: name });
      if (key === GAME_SECRET.word.key) { g.status = 'over'; g.won = true; g.word = GAME_SECRET.word.show; }
      else if (g.rows.length >= 6) { g.status = 'over'; g.won = false; g.word = GAME_SECRET.word.show; }
      return;
    }
    if (g.type === 'quiz') {
      if (a === 'answer' && !g.revealed && g.status === 'play' && g.answers[cid] === undefined) {
        var k = act.k | 0;
        if (k < -1 || k > 3) return;                       // -1 = je ne sais pas (aucun point)
        if (act.qi !== undefined && (act.qi | 0) !== g.qi) return;   // réponse d'une question précédente : ignorée
        g.answers[cid] = k; g.pn[cid] = name;
        if (gAllAnswered(g)) gReveal(g);
        return;
      }
      if (a === 'more' && g.status === 'batchdone') {
        var more = pickQuiz(g.lang, 10, g.bank, g.usedQ);  // 10 nouvelles questions, jamais déjà posées
        if (!more.length) { g.status = 'over'; return; }
        GAME_SECRET.quiz = GAME_SECRET.quiz.concat(more.map(function (x) { return x.a; }));
        g.qs = g.qs.concat(more.map(function (x) { return { q: x.q, c: x.c }; }));
        g.usedQ = g.usedQ.concat(more.map(function (x) { return x.q; }));
        g.status = 'play'; g.answers = {}; g.revealed = false; delete g.correct; delete g.warn;
        return;
      }
      if (a === 'end' && g.status === 'batchdone') { g.status = 'over'; return; }
      if (a === 'nextq' && g.revealed) {
        g.qi++; g.answers = {}; g.revealed = false; delete g.correct; delete g.warn;
        if (g.qi >= g.qs.length) g.status = 'batchdone';
      }
    }
  }
  // ---- qui doit répondre : seulement les personnes présentes (quelqu'un qui est parti n'est plus attendu) ----
  var GAME_WARN_AFTER = 60000, GAME_WARN_MS = 30000;   // après 1 min sans réponse d'un joueur, un compte à rebours s'affiche (30 s), puis la question est révélée
  function gAllAnswered(g) {
    var cons = openConns(), ids = [gameId], seen = {}, known = true;
    seen[gameId] = 1;
    cons.forEach(function (c) { if (!c.gid) known = false; else if (!seen[c.gid]) { seen[c.gid] = 1; ids.push(c.gid); } });
    if (!known) return Object.keys(g.answers).length >= Math.max(1, roomCount);   // anciens appareils sans identifiant : décompte simple
    return ids.every(function (id) { return g.answers[id] !== undefined; });
  }
  // un joueur vient de partir : s'il était le dernier à ne pas avoir répondu, on révèle tout de suite
  function gCheckAll() {
    if (!GAME || GAME.type !== 'quiz' || GAME.status !== 'play' || GAME.revealed) return;
    if (gAllAnswered(GAME)) { gReveal(GAME); gBroadcast(); }
  }
  var gT1 = null, gT2 = null, gTimerKey = '';
  function gSyncTimer() {
    var key = (GAME && GAME.type === 'quiz' && GAME.status === 'play' && !GAME.revealed) ? GAME.id + ':' + GAME.qi : '';
    if (key === gTimerKey) return;
    gTimerKey = key; clearTimeout(gT1); clearTimeout(gT2); gT1 = gT2 = null;
    if (!key) return;
    var id = GAME.id, qi = GAME.qi;
    function same() { return GAME && GAME.id === id && GAME.qi === qi && GAME.status === 'play' && !GAME.revealed; }
    gT1 = setTimeout(function () {
      if (!same()) return;
      GAME.warn = GAME_WARN_MS; gBroadcast();                  // le compte à rebours apparaît chez tout le monde
      gT2 = setTimeout(function () { if (same()) { gReveal(GAME); gBroadcast(); } }, GAME_WARN_MS);
    }, GAME_WARN_AFTER);
  }
  // ce que les amis reçoivent : tant que la question n'est pas révélée, on n'envoie que QUI a répondu, jamais QUOI
  function gView() {
    if (!GAME || GAME.type !== 'quiz' || GAME.revealed || !GAME.answers) return GAME;
    var v = Object.assign({}, GAME), hid = {};
    Object.keys(GAME.answers).forEach(function (k) { hid[k] = true; });
    v.answers = hid; return v;
  }
  function gBroadcast() { gSyncTimer(); broadcast({ t: 'gstate', g: gView() }); renderGame(); }
  // une action vient de cette personne : l'hôte l'applique directement, les autres l'envoient à l'hôte
  function gAction(act) {
    if (isHost) { gApply(act, gameId, myName); gBroadcast(); }
    else if (!openConns().length) showToast('Jeux', GT(curLang, 'no_conn'));
    else broadcast({ t: 'gact', act: act, cid: gameId, name: myName });
  }
  function gBtn(text, fn, dis) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn small'; b.textContent = text;
    if (dis) b.disabled = true; else b.addEventListener('click', fn);
    return b;
  }
  function gScoreText(g) {
    return Object.keys(g.pn || {}).map(function (k) { return g.pn[k] + ' : ' + (g.scores[k] || 0); }).join(' · ');
  }
  // ---------- jeux : affichés par-dessus la salle ; l'hôte garde la partie et valide chaque coup ----------
  var seenInvite = null, lastGameJson = '';
  function renderGame() {
    var box = $('gbox');
    if (box && !box.hidden && window.GameUI) GameUI.show(GAME, gameId, isHost, gAction, curLang);
    updateInvite();
  }
  function updateInvite() {
    var card = $('ginvite'); if (!card) return;
    var g = GAME, show = false;
    if (g && g.invite && g.invite.cid !== gameId && seenInvite !== g.id && gPlayerIndex(g, gameId) < 0 &&
        (GAME_TWO[g.type] ? g.status === 'lobby' : g.status === 'play')) show = true;
    card.hidden = !show;
    $('ginvite-yes').textContent = GT(curLang, 'accept'); $('ginvite-no').textContent = GT(curLang, 'refuse');
    if (show) $('ginvite-text').textContent = GT(curLang, 'invite', { n: g.invite.name, g: GT(curLang, 'name_' + g.type) });
  }
  // musique de fond des jeux (fichier mp3 du site) : un passage au hasard, une minute entière, à chaque ouverture
  var gmAudio = null, gmWant = false;
  function gmLabel() { var b = $('g-music'); if (b) b.textContent = gmWant ? '🔊' : '🔇'; }
  function gmEl() {
    if (!gmAudio) {
      gmAudio = new Audio('assets/game-music.mp3'); gmAudio.loop = true; gmAudio.preload = 'auto'; gmAudio.volume = 0.35;
      gmAudio.addEventListener('error', function () { if (gmWant) flash(tx('m_nomusic')); });
    }
    return gmAudio;
  }
  function gmStartAt(a) {
    var dur = a.duration;
    if (dur && isFinite(dur) && dur > 61) a.currentTime = Math.floor(Math.random() * (Math.floor((dur - 60) / 60) + 1)) * 60;
  }
  function gmPlay() {
    gmWant = true; gmLabel();
    var a = gmEl();
    function go() { gmStartAt(a); a.play().catch(function () { if (gmWant) flash(tx('m_music')); }); }
    if (a.readyState >= 1) go();
    else a.addEventListener('loadedmetadata', function once() { a.removeEventListener('loadedmetadata', once); if (gmWant) go(); });
  }
  function gmStop() { gmWant = false; gmLabel(); if (gmAudio) gmAudio.pause(); }
  $('g-music').addEventListener('click', function () { if (gmWant) gmStop(); else gmPlay(); });

  // fermeture animée : la fenêtre s'estompe puis se cache
  var gboxT = null;
  function hideGbox() {
    var b = $('gbox'); if (b.hidden || b.classList.contains('closing')) return;
    b.classList.add('closing'); clearTimeout(gboxT);
    gboxT = setTimeout(function () { b.hidden = true; b.classList.remove('closing'); }, 260);
  }
  function openGames() { clearTimeout(gboxT); $('gbox').classList.remove('closing'); $('gbox').hidden = false; renderGame(); gmPlay(); }
  // Fermer : arrête la partie (joueurs et hôte) puis revient à la liste des jeux
  function closeGames() {
    var inGame = gPlayerIndex(GAME, gameId) >= 0;
    if (GAME && (inGame || isHost || GAME.status === 'over')) gAction({ a: 'close' });
    hideGbox(); gmStop();
  }
  // Jeux (bouton) : cache seulement la fenêtre, sans arrêter la partie
  function hideGames() { hideGbox(); gmStop(); }
  function closeAllGames() { gAction({ a: 'closeall' }); hideGbox(); gmStop(); }
  window.closeGamesFromFrame = closeAllGames;
  window.gameAct = function (a) { gAction(a); };
  function acceptInvite() {
    var g = GAME; if (!g) return;
    seenInvite = g.id; openGames();
    if ((GAME_TWO[g.type] && g.status === 'lobby') || g.type === 'color') gAction({ a: 'join', gid: g.id });
    updateInvite();
  }
  function declineInvite() { if (GAME) seenInvite = GAME.id; updateInvite(); }
  $('btn-games').addEventListener('click', function () { if ($('gbox').hidden) openGames(); else hideGames(); });
  $('ginvite-yes').addEventListener('click', acceptInvite);
  $('ginvite-no').addEventListener('click', declineInvite);
  // ---------- Stop / Clear du lecteur (hôte) ----------
  function pStop() {
    if (yt.active) { stopYT(false); return; }
    if (embedSrc) { stopEmbed(false); return; }
    if (hasVideo && !liveMode) { video.pause(); video.currentTime = 0; broadcast(stateMsg()); }
  }
  // Clear : retire tout ce qui est chargé et revient à l'écran de départ
  function pClear(fromRemote) {
    xferId++;
    for (var pk in sendConn) { if (sendConn[pk]) { sendConn[pk].dead = true; try { sendConn[pk].close(); } catch (e) {} } }
    sendConn = {};
    stopYT(true); stopEmbed(true);
    if (screenStream) stopScreen();
    try { video.pause(); video.removeAttribute('src'); video.load(); } catch (e) {}
    localFile = null; hasVideo = false; pendingState = null; liveMode = false;
    layout.classList.remove('livemode');
    $('fname').textContent = tx('r_nov');
    $('drop').hidden = false; setDrop(DROP0.t, DROP0.x, true);
    if (!fromRemote) broadcast({ t: 'clear' });
  }
  // Shorts ensemble : l'hôte choisit, le reste de la salle suit (même lecteur YouTube que la salle)
  var shortList = [], shortIdx = -1;
  function shortsBar() { $('shbar').hidden = !(isHost && shortList.length); $('sh-label').textContent = (shortIdx + 1) + ' / ' + shortList.length; }
  function shortPlay(i) {
    if (!isHost || i < 0 || i >= shortList.length) return;
    shortIdx = i;
    var id = shortList[i].id;
    startYT(id, 0, true, { playing: true, time: 0 }, false);
    broadcast({ t: 'yt', id: id, start: 0, name: myName, audio: false });
    shortsBar();
  }
  $('src-shorts').addEventListener('click', async function () {
    var T = I18N[curLang] || I18N.fr;
    if (!isHost) { showToast('Shorts', T.shorts_host); return; }
    if (!window.a2gShorts) { showToast('Shorts', T.shorts_err); return; }
    showToast('Shorts', T.shorts_loading);
    try {
      shortList = await window.a2gShorts();
      if (!shortList.length) { showToast('Shorts', T.shorts_empty); return; }
      shortPlay(0);
    } catch (e) { showToast('Shorts', T.shorts_err); }
  });
  $('sh-prev').addEventListener('click', function () { shortPlay(shortIdx - 1); });
  $('sh-next').addEventListener('click', function () { shortPlay(shortIdx + 1); });
  $('src-games').addEventListener('click', function () { openGames(); });
  // Stop / Clear : visibles au survol (PC) ou après un tap sur la vidéo (mobile), puis cachés de nouveau
  var pctlTimer = null;
  function pctlShow() {
    var el = $('pctl'), cin = $('pctl-cin');
    if (cin && !cin.hidden) cin.classList.add('on');
    if (!el || el.hidden) { clearTimeout(pctlTimer); pctlTimer = setTimeout(pctlHide, 2500); return; }
    el.classList.add('on'); if (cin) cin.classList.add('on'); clearTimeout(pctlTimer); pctlTimer = setTimeout(pctlHide, 2500);
  }
  function pctlHide() { var el = $('pctl'), cin = $('pctl-cin'); if (el) el.classList.remove('on'); if (cin) cin.classList.remove('on'); }
  // mode cinéma = même fonction que l'ancien bouton « Plein écran » (plein écran, chat visible)
  // MODE CINÉMA : toute la salle (vidéo + chat) en plein écran ; le bouton 🎬 est dans la barre du lecteur
  function toggleCinema() { toggleFs(); }
  if ($('btn-full')) $('btn-full').addEventListener('click', toggleCinema);
  $('p-cinema').addEventListener('click', toggleCinema);
  var pstage = $('pctl').parentElement;
  // bouton playlist : apparaît au passage de la souris (ou au toucher) puis se cache
  var plT = null;
  // lecteur de fichiers : la pile de boutons suit exactement la barre de lecture (même moment d'apparition et de disparition)
  function plExt() { var bx = $('yt'); return !!bx && !bx.hidden; }   // vidéo externe (YouTube…) : pas de barre de lecture
  function plSync() {
    var b = $('plstack'); if (!b || plExt()) return;
    clearTimeout(plT);
    b.classList.remove('on');   // lecteur de fichiers : playlist / clear sont maintenant dans la barre (vp-pl, vp-clr)
  }
  function plShow() {
    var b = $('plstack'); if (!b || b.hidden) return;
    if (!plExt()) return;   // lecteur de fichiers : c'est la barre qui décide
    b.classList.add('on'); clearTimeout(plT); plT = setTimeout(function () { b.classList.remove('on'); }, 2200);
  }
  if (window.MutationObserver && $('yt')) new MutationObserver(function () { var b = $('plstack'); if (plExt()) { if (b) b.classList.remove('on'); } else plSync(); }).observe($('yt'), { attributes: true, attributeFilter: ['hidden'] });
  plSync();
  $('vp-pl').addEventListener('click', function () { toggleQueue(); vpShow(); });
  $('vp-clr').addEventListener('click', function () { pClear(false); vpShow(); });
  $('plbtn').addEventListener('click', function (e) { e.stopPropagation(); toggleQueue(); });
  $('plclear').addEventListener('click', function (e) { e.stopPropagation(); pClear(false); });
  pstage.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') plShow(); });
  pstage.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') plShow(); });
  pstage.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') pctlShow(); });
  pstage.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { clearTimeout(pctlTimer); pctlHide(); } });
  pstage.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch' || e.pointerType === 'pen') pctlShow(); });
  $('p-stop').addEventListener('click', pStop);
  $('p-clear').addEventListener('click', function () { pClear(false); });
  loadApiQuiz();
  setInterval(function () {
    var src = !!(hasVideo || yt.active || embedSrc);
    $('pctl').hidden = true;   // remplacés par les boutons de la barre du lecteur
    if (stopBtn) stopBtn.hidden = !(isHost && src);   // Stop à côté du bouton lecture / pause
    if (clrBtn) clrBtn.hidden = !(isHost && src);
    $('pctl-cin').hidden = true;   // raccourci remplacé par le bouton dans la barre du lecteur
  }, 500);

  // question suivante automatique : 2 secondes après l'affichage des résultats
  function gAutoNext(id, qi) {
    setTimeout(function () {
      if (!isHost || !GAME || GAME.id !== id || GAME.qi !== qi || !GAME.revealed) return;
      gApply({ a: 'nextq' }, gameId, myName); gBroadcast();
    }, 2000);
  }
  // chat dans le jeu : même chat que la salle (même envoi, mêmes messages)
  var gcOpen = false;
  function gcRebuild() {
    var gl = $('gchat-log'); gl.textContent = '';
    Array.prototype.forEach.call($('msgs').children, function (c) { gl.appendChild(c.cloneNode(true)); });
    gl.scrollTop = gl.scrollHeight;
  }
  $('g-chat-toggle').addEventListener('click', function () {
    gcOpen = !gcOpen; $('gchat').hidden = !gcOpen;
    if (gcOpen) { gcUnread = 0; gcBadge(); }
    $('g-chat-toggle').textContent = gcOpen ? GT(curLang, 'chat_close') : GT(curLang, 'chat_btn');
    if (gcOpen) gcRebuild();
  });
  $('gchat-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var t = $('gchat-in').value.trim(); if (!t) return;
    $('msg').value = t;
    $('send').dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    $('gchat-in').value = ''; $('msg').value = '';
  });

  function toggleQueue() { $('qpanel').hidden = !$('qpanel').hidden; }
  // fin de la vidéo : l'hôte enchaîne avec la suivante
  video.addEventListener('ended', function () {
    if (isHost && queue.length) setTimeout(function () { if (video.ended || !hasVideo) playNext(); }, 800);
  });
  var EMOJI_ONLY = /^(?:\p{Extended_Pictographic}|‍|️|\s){1,12}$/u;
  // texte avec liens cliquables (http, https, www.) ; rien n'est interprété comme du HTML
  function renderText(el, text) {
    var re = /(?:https?:\/\/|www\.)[^\s<>"']+/gi, last = 0, m;
    while ((m = re.exec(text))) {
      var trimmed = m[0].replace(/[.,;:!?)\]]+$/, '');
      if (!trimmed) break;
      if (m.index > last) el.appendChild(document.createTextNode(text.slice(last, m.index)));
      var href = /^www\./i.test(trimmed) ? 'https://' + trimmed : trimmed, ok = false;
      try { var u = new URL(href); ok = (u.protocol === 'http:' || u.protocol === 'https:'); } catch (e) {}
      if (ok) {
        var a = document.createElement('a');
        a.className = 'lnk'; a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = trimmed;
        el.appendChild(a);
      } else el.appendChild(document.createTextNode(trimmed));
      last = m.index + trimmed.length;
      re.lastIndex = last;
    }
    if (last < text.length) el.appendChild(document.createTextNode(text.slice(last)));
  }
  // affiche une photo dans le chat (src doit être une image base64 validée)
  function addImgMsg(who, src, cls) {
    if (cls !== 'me') rmBump();
    var box = $('msgs'), el = document.createElement('div');
    el.className = 'msg ' + (cls || '');
    var key = (cls || 'peer') + '|' + who;
    var same = (lastWho === key); lastWho = key;
    if (same) el.classList.add('cont');
    else { var w = document.createElement('span'); w.className = 'who'; w.textContent = who; el.appendChild(w); }
    var im = document.createElement('img');
    im.className = 'photo'; im.alt = tx('m_photoalt'); im.src = src;
    el.appendChild(im);
    box.appendChild(el);
    box.scrollTop = box.scrollHeight;
    // la hauteur de l'image n'est connue qu'une fois chargée : on redescend à ce moment-là
    var down = function () {
      box.scrollTop = box.scrollHeight;
      if (gcOpen) { var g = $('gchat-log'); if (g) g.scrollTop = g.scrollHeight; }
    };
    if (im.complete) down(); else { im.addEventListener('load', down); im.addEventListener('error', down); }
    if (gcOpen) { var gl = $('gchat-log'); gl.appendChild(el.cloneNode(true)); gl.scrollTop = gl.scrollHeight; }
  }

  // ---------- visionneuse de photo : clic pour agrandir, zoom, télécharger, fermer ----------
  (function () {
    var lb = $('lightbox'), stage = $('lb-stage'), pic = $('lb-img');
    var sc = 1, tx = 0, ty = 0, curSrc = '', pts = {}, startDist = 0, startSc = 1, drag = null, lastTap = 0, lastPtype = '';
    function apply() { pic.style.animation = 'none'; pic.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + sc + ')'; stage.classList.toggle('zoomed', sc > 1); }   // animation coupée : son transform final ne doit jamais écraser le zoom
    function clampPan() {
      var r = stage.getBoundingClientRect(), w = pic.offsetWidth * sc, h = pic.offsetHeight * sc;
      var mx = Math.max(0, (w - r.width) / 2), my = Math.max(0, (h - r.height) / 2);
      tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
    }
    function setZoom(n, cx, cy) {
      n = Math.min(6, Math.max(1, n));
      if (cx != null) {                                   // zoom centré sur le point visé
        var r = stage.getBoundingClientRect(), ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2), k = n / sc;
        tx = ox - (ox - tx) * k; ty = oy - (oy - ty) * k;
      }
      sc = n; if (sc === 1) { tx = 0; ty = 0; } clampPan(); apply();
    }
    var closeT = null;
    function open(src) {
      clearTimeout(closeT); lb.classList.remove('closing');
      curSrc = src; pic.src = src; sc = 1; tx = 0; ty = 0; apply(); pic.style.animation = '';   // on rejoue l'animation d'ouverture
      lb.hidden = false; document.body.classList.add('lb-open');
      $('lb-close').focus();
    }
    function close() {
      if (lb.hidden || lb.classList.contains('closing')) return;
      pts = {}; drag = null;
      lb.classList.add('closing');                       // animation de sortie, puis on masque
      closeT = setTimeout(function () {
        lb.hidden = true; lb.classList.remove('closing'); pic.removeAttribute('src'); document.body.classList.remove('lb-open');
      }, 220);
    }
    function download() {
      var m = /^data:image\/(\w+)/.exec(curSrc), ext = m ? (m[1] === 'jpeg' ? 'jpg' : m[1]) : 'jpg';
      var a = document.createElement('a'); a.href = curSrc; a.download = 'photo-' + Date.now() + '.' + ext;
      document.body.appendChild(a); a.click(); a.remove();
    }
    // clic sur une photo du chat (délégation : marche aussi dans le chat du jeu)
    function onPhotoClick(e) {
      var t = e.target;
      if (t && t.tagName === 'IMG' && t.classList.contains('photo') && /^data:image\//.test(t.src)) open(t.src);
    }
    $('msgs').addEventListener('click', onPhotoClick);
    $('gchat-log').addEventListener('click', onPhotoClick);
    $('lb-close').addEventListener('click', close);
    $('lb-dl').addEventListener('click', download);
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === '+' || e.key === '=') setZoom(sc * 1.5);
      else if (e.key === '-') setZoom(sc / 1.5);
    });
    stage.addEventListener('click', function (e) { if (e.target === stage && !drag) close(); });   // clic hors de l'image = fermer
    stage.addEventListener('wheel', function (e) { e.preventDefault(); setZoom(sc * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
    stage.addEventListener('dblclick', function (e) { if (lastPtype === 'touch') return;   // au doigt, le double-tap est déjà géré (sinon il zoome puis dézoome aussitôt)
      if (e.target === pic) setZoom(sc > 1 ? 1 : 2.5, e.clientX, e.clientY); });
    // doigts / souris : glisser pour déplacer, pincer pour zoomer
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest && e.target.closest('.lb-bar')) return;
      lastPtype = e.pointerType;
      try { stage.setPointerCapture(e.pointerId); } catch (x) {}
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; startDist = Math.hypot(a.x - b.x, a.y - b.y); startSc = sc; drag = null; }
      else if (ids.length === 1) {
        drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty, moved: false };
        if (e.pointerType === 'touch' && e.target === pic) {           // double tap = zoom
          var now = Date.now(); if (now - lastTap < 300) { setZoom(sc > 1 ? 1 : 2.5, e.clientX, e.clientY); lastTap = 0; } else lastTap = now;
        }
      }
    });
    stage.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2 && startDist) {
        var a = pts[ids[0]], b = pts[ids[1]];
        setZoom(startSc * Math.hypot(a.x - b.x, a.y - b.y) / startDist, (a.x + b.x) / 2, (a.y + b.y) / 2);
      } else if (drag && sc > 1) {
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
        tx = drag.tx + dx; ty = drag.ty + dy; clampPan(); apply();
      }
    });
    function up(e) {
      delete pts[e.pointerId];
      if (Object.keys(pts).length < 2) startDist = 0;
      if (!Object.keys(pts).length) setTimeout(function () { drag = null; }, 0);
    }
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  })();

  // réduit la photo (1024 px max, JPEG) pour qu'elle passe facilement dans la connexion
  function compressPhoto(file, cb) {
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function () {
      var w = im.naturalWidth, h = im.naturalHeight, sc = Math.min(1, 1024 / Math.max(w, h));
      var cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(w * sc)); cv.height = Math.max(1, Math.round(h * sc));
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.drawImage(im, 0, 0, cv.width, cv.height);
      var out = cv.toDataURL('image/jpeg', 0.8);
      if (out.length > 380000) out = cv.toDataURL('image/jpeg', 0.6);
      URL.revokeObjectURL(url);
      cb(out.length > 450000 ? null : out);
    };
    im.onerror = function () { URL.revokeObjectURL(url); cb(null); };
    im.src = url;
  }
  function addMsg(who, text, cls, ts) {
    if (cls !== 'me' && cls !== 'sys') rmBump();
    var box = $('msgs'), el = document.createElement('div');
    el.className = 'msg ' + (cls || '');
    if (cls === 'sys') {
      lastWho = null;
      el.textContent = text;
    } else {
      var key = (cls || 'peer') + '|' + who;
      var msgTs = (ts && isFinite(+ts)) ? +ts : Date.now();
      // même personne et moins de 2 minutes depuis son dernier message : pas de nom ni d'heure
      var same = (lastWho === key) && (msgTs - lastWhoTs) < 120000;
      lastWho = key; lastWhoTs = msgTs;
      if (same) el.classList.add('cont');
      else {
        var head = document.createElement('div'); head.className = 'mhead';   // nom + heure sur la même ligne
        var w = document.createElement('span'); w.className = 'who'; w.textContent = who;
        head.appendChild(w);
        var tm = document.createElement('span'); tm.className = 'time';
        tm.textContent = new Date(msgTs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        head.appendChild(tm);
        el.appendChild(head);
      }
      var t = document.createElement('span'); t.className = 'txt'; renderText(t, text);
      if (EMOJI_ONLY.test(text)) el.classList.add('big');
      el.appendChild(t);
    }
    box.appendChild(el);
    box.scrollTop = box.scrollHeight;
    if (gcOpen) { var gl = $('gchat-log'); gl.appendChild(el.cloneNode(true)); gl.scrollTop = gl.scrollHeight; }
  }
  // notifications : son + notification système + titre de l'onglet, seulement si la page n'est pas au premier plan
  var baseTitle = document.title, audioCtx = null, unread = 0;
  function getAudio() {
    if (!audioCtx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; audioCtx = new AC(); }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    return audioCtx;
  }
  function playPing() {
    var ac = getAudio(); if (!ac) return;
    var t = ac.currentTime;
    [[880, 0], [1320, 0.13]].forEach(function (n) {
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, t + n[1]);
      g.gain.exponentialRampToValueAtTime(0.25, t + n[1] + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.35);
      o.connect(g); g.connect(ac.destination);
      o.start(t + n[1]); o.stop(t + n[1] + 0.4);
    });
  }
  function pageInBackground() { return document.hidden || !document.hasFocus(); }
  function notifyNew(who, text) {
    if (!pageInBackground()) return;
    unread++; document.title = '(' + unread + ') ' + baseTitle;
    playPing();
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        var n = new Notification(who + ' · anything2gether', { body: text, tag: 'samaraf-chat', icon: $('app-icon').href });
        n.onclick = function () { window.focus(); n.close(); };
      } catch (e) {}
    }
  }
  function clearUnread() { if (!pageInBackground()) { unread = 0; document.title = baseTitle; } }
  document.addEventListener('visibilitychange', clearUnread);
  window.addEventListener('focus', clearUnread);
  // au premier clic sur la page : demande l'autorisation des notifications et prépare le son
  document.addEventListener('pointerdown', function arm() {
    document.removeEventListener('pointerdown', arm);
    try { getAudio(); } catch (e) {}
  });
  var gToastTimer = null;
  function showToast(who, text) {
    var t = $('toast');
    t.textContent = '';
    var b = document.createElement('b'); b.textContent = who + ' : ';
    t.appendChild(b); t.appendChild(document.createTextNode(text));
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 5000);
    // même alerte à l'intérieur de la fenêtre des jeux
    var gt = $('gtoast');
    if (gt) {
      gt.textContent = '';
      var gb = document.createElement('b'); gb.textContent = who + ' : ';
      gt.appendChild(gb); gt.appendChild(document.createTextNode(text));
      gt.hidden = false;
      clearTimeout(gToastTimer);
      gToastTimer = setTimeout(function () { gt.hidden = true; }, 5000);
    }
  }
  // compteur rouge des messages non lus sur le bouton Chat (fenêtre des jeux)
  var gcUnread = 0;
  function gcBadge() { var bd = $('gbadge'); if (!bd) return; bd.textContent = String(gcUnread); bd.hidden = gcUnread === 0; }
  function openConns() { return conns.filter(function (c) { return c.open; }); }
  // le nombre de spectateurs n'est affiché que chez l'hôte (celui qui a créé la salle)
  var roomCount = 0;   // nombre de personnes dans la salle (hôte compris), annoncé par l'hôte toutes les 3 s
  var roomNames = [];
  function memberNames() {
    return [myName].concat(openConns().map(function (c) { return c.pname; }).filter(Boolean)).slice(0, 12);
  }
  // réactions : un tap sur un message ouvre 4 émojis ; les réactions sont relayées à toute la salle
  var REACTS = ['👍', '😂', '❤️', '😮'];
  function tagMsg(mid) {
    if (!mid) return;
    var el = $('msgs').lastElementChild; if (!el || el.classList.contains('sys')) return;
    el.dataset.mid = mid;
    el.addEventListener('click', function (ev) {
      if (ev.target.closest && (ev.target.closest('a') || ev.target.closest('.rbar'))) return;
      toggleReactBar(el, mid);
    });
  }
  function toggleReactBar(el, mid) {
    var old = el.querySelector('.rbar');
    if (old) { old.remove(); return; }
    var bar = document.createElement('div'); bar.className = 'rbar';
    REACTS.forEach(function (e) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = e;
      b.addEventListener('click', function (ev) { ev.stopPropagation(); bar.remove(); sendReact(mid, e); });
      bar.appendChild(b);
    });
    el.appendChild(bar);
  }
  function sendReact(mid, e) { applyReact(mid, e); broadcast({ t: 'react', mid: mid, e: e }); }
  function applyReact(mid, e) {
    if (!mid || REACTS.indexOf(e) < 0) return;
    var el = null;
    Array.prototype.forEach.call($('msgs').children, function (c) { if (c.dataset && c.dataset.mid === String(mid)) el = c; });
    if (!el) return;
    el._rx = el._rx || {}; el._rx[e] = (el._rx[e] || 0) + 1;
    var box = el.querySelector('.reacts');
    if (!box) { box = document.createElement('div'); box.className = 'reacts'; el.appendChild(box); }
    box.textContent = '';
    Object.keys(el._rx).forEach(function (k) {
      var sp = document.createElement('span'); sp.textContent = k + ' ' + el._rx[k]; box.appendChild(sp);
    });
  }
  function updateStatus() {
    var seen = {}, n = 0, dot = $('dot'), txt = $('status-text');
    openConns().forEach(function (c) { var k = c.cid || c.peer; if (!seen[k]) { seen[k] = 1; n++; } });
    if (isHost) roomCount = n + 1;
    if (n > 0) { dot.className = 'dot ok'; if (isHost) roomNames = memberNames();
    txt.textContent = roomCount > 1 ? tf('st_online', { n: roomCount }) : tx('st_connected'); }
    else { dot.className = 'dot wait'; txt.textContent = isHost ? tx('r_wait') : (joinedOnce ? tx('st_lost') : tx('conn_wait')); }
    if (window.__theme) window.__theme.refresh();
    renderStore();
  }
  // présence : l'hôte envoie le nombre de personnes toutes les 3 s (même rythme que la synchro)
  setInterval(function () {
    if (!isHost || !peer || !openConns().length) return;
    updateStatus();
    broadcast({ t: 'count', n: roomCount, names: memberNames() });
      if (isHost && GAME) broadcast({ t: 'gstate', g: gView() });   // la salle renvoie l'état : aucun ami ne reste bloqué
  }, 3000);
  // écran de transfert (même carte pour l'envoi et la réception) : titre, nom du fichier, taille reçue/totale, pourcentage
  function tx(k) { var T = I18N[curLang] || I18N.fr; return T[k] || I18N.fr[k]; }
  // texte traduit avec variables : tf('cle', { n: 'Léa' }) remplace {n}
  function tf(k, v) { var t = tx(k) || ''; if (v) Object.keys(v).forEach(function (x) { t = t.split('{' + x + '}').join(String(v[x])); }); return t; }
  var xC = 2 * Math.PI * 52, xs = { k: '', t: 0, got: 0, v: 0 };
  function setTransfer(title, name, got, size) {
    var d = $('drop'); d.hidden = false; d.classList.add('xfer');
    var srcg = document.querySelector('#drop .srcgrid'); if (srcg) srcg.hidden = true;
    $('btn-pick').hidden = true; if ($('btn-yt-drop')) $('btn-yt-drop').hidden = true;
    var pct = size > 0 ? Math.max(0, Math.min(100, 100 * got / size)) : 0, t = pct.toFixed(1).split('.');
    $('x-title').textContent = title; $('x-name').textContent = name || ''; $('x-name').title = name || '';
    $('x-pct').textContent = t[0]; $('x-dec').textContent = '.' + t[1] + ' %';
    $('x-arc').style.strokeDashoffset = String(xC * (1 - pct / 100));
    $('x-fill').style.width = pct + '%';
    $('x-size').textContent = size > 0 ? mbTxt(got) + ' / ' + mbTxt(size) : '';
    $('xcard').setAttribute('aria-valuenow', String(Math.floor(pct)));
    // vitesse de transfert (moyenne lissée)
    var now = Date.now(), k = title + '|' + (name || '') + '|' + size;
    if (xs.k !== k || got < xs.got || now - xs.t > 5000) { xs = { k: k, t: now, got: got, v: 0 }; }
    else if (now - xs.t >= 500) {
      var inst = (got - xs.got) / (now - xs.t) * 1000;
      xs.v = xs.v ? xs.v * 0.7 + inst * 0.3 : inst; xs.t = now; xs.got = got;
    }
    var sp = $('x-speed');
    sp.hidden = !(xs.v > 0 && got < size);
    if (!sp.hidden) sp.textContent = xs.v >= 1048576 ? (xs.v / 1048576).toFixed(1) + ' ' + tx('x_mbs') : Math.max(1, Math.round(xs.v / 1024)) + ' ' + tx('x_kbs');
  }
  function setDrop(title, text, showPick, progress) {
    $('drop').hidden = false; $('drop').classList.remove('xfer');
    var srcg = document.querySelector('#drop .srcgrid'); if (srcg) srcg.hidden = !showPick;   // pendant un envoi : plus d'icônes
    $('drop-title').textContent = title;
    $('drop-text').textContent = text;
    $('btn-pick').hidden = !showPick;
    if ($('btn-yt-drop')) $('btn-yt-drop').hidden = !showPick;   // ce bouton a été retiré de la zone d'accueil
    $('prog').hidden = (progress === undefined);
    if (progress !== undefined) $('prog').value = progress;
  }

  /* ---------- gestes de l'utilisateur ---------- */
  // Seules les actions faites par une personne sont envoyées aux autres.
  // Les pauses ou sauts déclenchés par le navigateur ne sont jamais renvoyés (évite les boucles de resynchronisation).
  function markUser() { lastUserInput = Date.now(); }
  function userRecent() { return pointerDown || (Date.now() - lastUserInput < 2000); }
  $('stage').addEventListener('pointerdown', function () { pointerDown = true; markUser(); }, true);
  $('stage').addEventListener('click', markUser, true);
  $('stage').addEventListener('touchstart', markUser, { capture: true, passive: true });
  ['pointerup', 'pointercancel'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (pointerDown) { pointerDown = false; markUser(); } }, true);
  });
  document.addEventListener('keydown', function (e) {
    var tg = e.target && e.target.tagName;
    if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
    markUser();
  });

  /* ---------- réseau : messages ---------- */
  function broadcast(msg, except) {
    conns.forEach(function (c) { if (c !== except && c.open) c.send(msg); });
  }
  // retire une connexion (départ, coupure ou remplacement par une reconnexion)
  // met la vidéo en pause sans que ce soit pris pour une action de l'utilisateur ; renvoie true si quelque chose jouait
  function dropConn(c, quiet) {
    if (c.dead) return;
    c.dead = true;
    var i = conns.indexOf(c);
    if (i >= 0) conns.splice(i, 1);
    try { c.close(); } catch (e) {}
    delete typers[c.cid]; renderTyping();
    updateStatus();
    if (isHost) { renderQ(); gCheckAll(); }
    if (rtcBroadcaster) rtcBroadcaster.removeViewer(c.peer);
    if (isHost && sendConn[c.peer]) { sendConn[c.peer].dead = true; try { sendConn[c.peer].close(); } catch (e) {} }
    // connexion jamais ouverte, remplacée par une reconnexion de la même personne, ou onglet remplacé : pas un vrai départ
    if (quiet || c.replaced || !c.wasOpen || noReconnect) return;
    // départ ou coupure d'un ami : aucun message, la lecture continue
    if (isHost) return;
    lostShown = true;
    lastTry = 0; guestLink();
  }
  function setupConn(c) {
    c.on('open', function () {
      // un lien valide existe déjà : cette connexion en double est abandonnée
      if (!isHost && openConns().some(function (o) { return o !== c && !o.dead; })) { c.replaced = true; dropConn(c, true); return; }
      c.wasOpen = true; reTries = 0;
      c.lastSeen = Date.now();
      try {                                               // prévient si la liaison directe échoue (réseau bloqué)
        var pcx = c.peerConnection;
        if (pcx) pcx.addEventListener('iceconnectionstatechange', function () {
          if (pcx.iceConnectionState === 'failed') sysOnce('ice-fail', tx('m_icefail'), 120000);
        });
      } catch (e) {}
      if (conns.indexOf(c) < 0) conns.push(c);
      if (!isHost) {
        joinedOnce = true;
        try { localStorage.setItem('a2g-last-join', roomCode); localStorage.setItem('a2g-last-id', roomId); } catch (e) {}   // l'ami retrouvera l'ID et le code
        lostShown = false;
      }
      updateStatus();
      c.send({ t: 'hello', name: myName, cid: myCid, gid: gameId, q: myQ, a: myA, code: isHost ? '' : roomCode });
      c.send({ t: 'store', mode: DISK_OK ? 'disk' : 'ram' });   // dit à l'hôte si son navigateur garde les fichiers sur le disque ou en RAM
    });
    c.on('data', function (d) { c.lastSeen = Date.now(); handle(d, c); });
    c.on('close', function () { dropConn(c); });
    c.on('error', updateStatus);
  }
  function pushHistory(mid, name, text, cid, ts, img) {
    var e = { mid: mid, name: String(name || '').slice(0, 20), text: String(text).slice(0, 500), cid: cid, ts: ts };
    if (img) e.img = img;                      // photo (base64) : gardée pour l'invité qui revient
    history.push(e);
    if (history.length > 200) history.shift();
    if (img) trimHistoryImgs();
  }
  // on garde les 10 dernières photos (3 Mo max au total) ; les plus anciennes sortent de l'historique
  function trimHistoryImgs() {
    var n = 0, total = 0;
    for (var i = history.length - 1; i >= 0; i--) {
      var h = history[i]; if (!h.img) continue;
      n++; total += h.img.length;
      if (n > 10 || total > 3000000) { if (h.text) delete h.img; else history.splice(i, 1); }
    }
  }
  // historique envoyé par paquets (~900 Ko) pour que les photos passent bien dans la connexion
  function sendHistory(c) {
    var msgs = history.slice(-200), batch = [], size = 0, first = true;
    function flush() { if (!batch.length) return; c.send({ t: 'history', msgs: batch, cont: !first }); first = false; batch = []; size = 0; }
    msgs.forEach(function (m) {
      var n = m.img ? m.img.length : 200 + String(m.text || '').length;
      if (batch.length && size + n > 900000) flush();
      batch.push(m); size += n;
    });
    flush();
  }
  // envoyé à l'autre dès que son 'hello' est reçu (on connaît alors son identifiant et ce qu'il possède déjà)
  function welcome(c, d) {
    if (isHost) c.send({ t: 'mode', m: roomMode });
    if (isHost) c.send({ t: 'gstate', g: gView() });
    if (localFile) {
      if (d.q && QUALS[d.q]) qFor[c.peer] = d.q;                              // qualité choisie par cette personne
      if (d.a && AUDIO[d.a]) aFor[c.peer] = d.a;                              // son choisi par cette personne
      c.send({ t: 'source', name: localFile.name, size: localFile.size, key: fileKeyOf(localFile) });
      if (subsText) c.send({ t: 'subs', text: subsText });
      if (roomMode === 'file') { /* l'ami répond : il a déjà le fichier, ou il le demande */ }
      else sendBest(c.peer);                                                   // diffusion live vers cet ami
    }
    if (yt.active) c.send({ t: 'yt', id: yt.id, time: ytCur(), playing: ytPlaying(), name: myName, audio: !!yt.audio });

    if (multi.active && isHost) { c.send({ t: 'multi', a: multi.a, b: multi.b }); c.send({ t: 'mmute', k: 'A', on: !!multi.mutedA }); c.send({ t: 'mmute', k: 'B', on: !!multi.mutedB }); }
    if (embedSrc) c.send({ t: 'embed', src: embedSrc, label: embedLabel, name: myName });
    if (spot.active && isHost) c.send({ t: 'spot', uri: spot.uri, name: myName });
    var thm = window.__theme && window.__theme.snapshot(); if (thm) c.send(thm);
    if (isHost && history.length) sendHistory(c);
  }
  function handle(d, c) {
    if (!d || !d.t) return;
    if (isHost && /^(chat|img|typing|state|hb|source|subs|yt|ytstate|yths|ytstop|quality|react)$/.test(d.t)) broadcast(d, c);
    switch (d.t) {
      case 'denied':                                 // l'hôte a refusé le code d'accès
        noReconnect = true; backHome(tx('m_badcode')); return;
      case 'store': c.storeMode = d.mode === 'disk' ? 'disk' : 'ram'; renderStore(); break;
      case 'hello':                                  // arrivée silencieuse : rien dans le chat
        if (isHost) c.pname = String(d.name || '').slice(0, 20);
        if (isHost && d.code !== roomCode) {         // mauvais code d'accès : connexion refusée
          c.replaced = true; c.wasOpen = false;
          try { c.send({ t: 'denied' }); } catch (e) {}
          setTimeout(function () { dropConn(c, true); }, 400);
          return;
        }
        c.peerName = d.name; c.cid = d.cid; c.gid = String(d.gid || '').slice(0, 40);
        if (isHost) { hadGuest = true; emptySince = 0; }
        if (isHost) { c.q = QUALS[d.q] ? d.q : DEF_Q; renderQ(); }
        // même personne qui revient (actualisation, reconnexion) : l'ancienne connexion est retirée, elle n'est pas comptée en double
        if (isHost && d.cid) conns.slice().forEach(function (o) {
          if (o !== c && o.cid === d.cid) { o.replaced = true; try { o.send({ t: 'replaced' }); } catch (e) {} dropConn(o, true); }
        });
        updateStatus();
        welcome(c, d);
        break;
      case 'ping': try { c.send({ t: 'pong' }); } catch (e) {} break;
      case 'pong': break;
      case 'bye': dropConn(c); break;
      case 'closed': if (!isHost) closeRoom(tx('m_hostclosed'), false); break;
      case 'replaced':
        c.replaced = true;
        // si une autre connexion valide existe encore dans cet onglet, ce n'était qu'un doublon
        if (openConns().some(function (o) { return o !== c && !o.dead; })) { dropConn(c, true); break; }
        noReconnect = true; addMsg('', tx('m_othertab'), 'sys'); break;
      case 'typing':
        if (d.off) delete typers[d.cid]; else typers[d.cid] = { name: d.name, at: Date.now() };
        renderTyping();
        break;
      case 'sys': addMsg('', d.text, 'sys'); break;
      case 'count': if (!isHost) { roomCount = +d.n || 0; roomNames = Array.isArray(d.names) ? d.names.map(function (x) { return String(x).slice(0, 20); }) : []; updateStatus(); } break;
      case 'ready': if (isHost) c.ready = !!d.ok; break;
      case 'gstate':
        if (!isHost) {
          var gj = JSON.stringify(d.g || null);
          if (gj === lastGameJson) break;              // rien de nouveau : on ne redessine pas (la saisie reste)
          lastGameJson = gj;
          var wasGame = GAME; GAME = d.g || null; if (GAME && !wasGame) showToast('Jeux', GT(curLang, 'started')); renderGame();
        }
        break;
      case 'gclose': hideGbox(); gmStop(); break;
      case 'gact':
        if (isHost) { gApply(d.act, String(d.cid || '').slice(0, 40), String(d.name || '').slice(0, 20)); gBroadcast(); }
        break;
      case 'react': applyReact(d.mid, d.e); break;
      case 'chat':
        delete typers[d.cid]; renderTyping();
        if (typeof d.text !== 'string') break;
        if (d.mid) { if (seenMids[d.mid]) break; seenMids[d.mid] = 1; }
        if (isHost) pushHistory(d.mid, d.name, d.text, d.cid, d.ts);
        if (!gcOpen) { gcUnread++; gcBadge(); }
        addMsg(String(d.name || '').slice(0, 20), d.text.slice(0, 500), '', d.ts); tagMsg(d.mid); showToast(String(d.name || '').slice(0, 20), d.text.slice(0, 500)); notifyNew(String(d.name || 'Ami').slice(0, 20), d.text.slice(0, 120)); break;
      case 'img':
        if (typeof d.data !== 'string' || !/^data:image\/(jpeg|png|webp|gif);base64,/.test(d.data) || d.data.length > 600000) break;
        if (d.mid) { if (seenMids[d.mid]) break; seenMids[d.mid] = 1; }
        var imName = String(d.name || '').slice(0, 20);
        if (isHost) pushHistory(d.mid, d.name, '', d.cid, d.ts || Date.now(), d.data);
        if (!gcOpen) { gcUnread++; gcBadge(); }
        addImgMsg(imName, d.data, ''); showToast(imName, 'a envoyé une photo'); notifyNew(imName || 'Ami', '📷 Photo'); break;
      case 'history':
        if (isHost || !Array.isArray(d.msgs)) break;
        var firstTime = !Object.keys(seenMids).length, shown = 0;
        d.msgs.slice(-200).forEach(function (m) {
          if (!m || typeof m.text !== 'string' || (m.mid && seenMids[m.mid])) return;
          var isImg = typeof m.img === 'string';
          if (isImg && (!/^data:image\/(jpeg|png|webp|gif);base64,/.test(m.img) || m.img.length > 600000)) return;
          if (m.mid) seenMids[m.mid] = 1;
          if (!shown && !d.cont) addMsg('', tx(firstTime ? 'm_hist_first' : 'm_hist_away'), 'sys');
          shown++;
          var hMine = (m.cid && m.cid === myCid) ? 'me' : '';
          if (isImg) addImgMsg(String(m.name || '').slice(0, 20), m.img, hMine);
          else addMsg(String(m.name || '').slice(0, 20), m.text.slice(0, 500), hMine, m.ts);
        });
        break;
      case 'source':
        // transfert déjà en cours pour cette même vidéo (reconnexion, message en double) : on ne remet rien à zéro
        if (!localFile && roomMode === 'file' && rx && rx.meta && !rx.done && rx.meta.key === d.key) break;
        // reconnexion : j'ai déjà cette même vidéo chargée → je ne la remets pas à zéro (la position arrive ensuite)
        if (hasVideo && !localFile && roomMode === 'file' && rx && rx.meta && rx.meta.key === d.key) break;
        if (rx && rx.meta && rx.meta.key !== d.key) teardownRx();
        if (DISK_OK) cleanDisk(d.key);
        // un ami choisit une vidéo : la mienne (si j'en ai une) est remplacée par la sienne
        stopYT(true);
        if (localFile) localFile = null;
        pvReset();
        resetVideo();
        $('fname').textContent = d.name;
        if (roomMode === 'file') setTransfer(tx('x_recv'), d.name, 0, d.size); else setDrop(tx('x_wait'), d.name, false, 0);
        if (roomMode === 'file') answerSource(d, c);
        break;
      case 'subs': applySubs(d.text); break;
      case 'audio':
        if (isHost) {
          aFor[c.peer] = AUDIO[d.a] ? d.a : DEF_A;
          if (rtcBroadcaster) rtcBroadcaster.setQuality(c.peer).catch(function (err) { console.error('[diffusion]', err); });
          renderQ();
        }
        break;
      case 'quality': if (isHost && c && c !== peer) { c.q = QUALS[d.q] ? d.q : DEF_Q; renderQ(); }
        if (localFile && d.pid && peer && d.pid !== peer.id) serveQuality(d.pid, QUALS[d.q] ? d.q : DEF_Q, +d.at || 0); break;
      case 'rtc':
        if (isHost) { if (rtcBroadcaster) rtcBroadcaster.onMessage(c.peer, d.m).catch(function (err) { console.error('[diffusion]', err); }); }
        else rtcViewerEnsure().onMessage(c.peer, d.m).catch(function (err) { console.error('[réception]', err); });
        break;
      case 'mode': roomMode = d.m === 'file' ? 'file' : 'stream'; renderQ(); break;
      case 'needfile':
        if (isHost && localFile && roomMode === 'file') {
          var sc = sendConn[c.peer];
          if (sc && !sc.dead && sc.xid === xferId && Date.now() - (sc.actAt || 0) < 10000) break;     // envoi déjà en cours : pas de doublon
          var nf = (d.key === fileKeyOf(localFile)) ? (+d.from || 0) : 0;
          sendWholeFile(c.peer, 0, Math.min(nf, localFile.size));
        }
        break;
      case 'state': applyState(d); break;
      case 'hb': onHeartbeat(d); break;
      case 'yt':
        if (!/^[\w-]{11}$/.test(String(d.id))) break;
        if (yt.active && yt.id === d.id) { if (typeof d.time === 'number') applyYtState({ playing: !!d.playing, time: d.time }); break; }
        ytAudioIncoming = !!d.audio;
        startYT(d.id, d.start || d.time || 0, false, typeof d.time === 'number' ? { playing: !!d.playing, time: d.time } : null);
        addMsg('', tf('m_ytopened', { n: d.name || tx('m_friend') }), 'sys');
        break;
      case 'ytstate': if (yt.active && d.id === yt.id) applyYtState(d); break;
      case 'embed': if (!isHost) startEmbed(d.src, d.label, false); break;
      case 'embedstop': if (!isHost) stopEmbed(true); break;
      case 'spot': if (!isHost) startSpot(d.uri); break;
      case 'spotstate': if (!isHost) applySpotState(d); break;
      case 'spotctl': if (isHost) hostSpotCtl(d); break;
      case 'multi': startMulti(d.a, d.b, false); break;
      case 'mctl': if (multi.active) mDo(d.act, d.arg); break;
      case 'mmute': if (multi.active) mSetLocalMute(d.k, d.on, false); break;
      case 'spotstop': if (!isHost && spot.active) stopSpot(false); break;
      case 'yths': onYtHeartbeat(d); break;
      case 'theme': case 'wpneed': case 'wpchunk': if (window.__theme) window.__theme.receive(d, c.peerName); break;
      case 'clear': pClear(true); break;
      case 'ytstop': if (yt.active) { stopYT(true); addMsg('', tf('m_ytstopped', { n: d.name || tx('m_friend') }), 'sys'); } break;
    }
  }

  // Présence : chacun envoie un signe de vie toutes les 3 s. Sans nouvelles pendant 20 s, la connexion est considérée coupée.
  // invité : rétablit le lien avec l'hôte (nouveau lien de signalisation, ou nouvelle connexion directe)
  function guestLink() {
    if (isHost || noReconnect || !joinedOnce || !roomCode || openConns().length) return;
    var now = Date.now();
    if (now - lastTry < 6000) return;
    lastTry = now;
    if (!peer || peer.destroyed) {
      startPeer(null, function () { setupConn(peer.connect(peerId(roomId), { reliable: true })); });
    } else if (peer.disconnected) {
      try { peer.reconnect(); } catch (e) {}                       // l'événement 'open' relance la connexion
    } else {
      try { setupConn(peer.connect(peerId(roomId), { reliable: true })); } catch (e) {}
    }
  }
  // volet des commandes (barre de boutons + réglages sous la vidéo) : dès qu'une vidéo est dans le lecteur,
  // il se range tout seul après 15 s sans activité dessus ; la flèche le rouvre (et relance le délai)
  var barOpen = true, barAct = Date.now(), barDown = false, barPrevSrc = false, BAR_IDLE = 15000;
  function barTouch() { barAct = Date.now(); }
  ['pointerdown', 'pointermove', 'touchstart', 'touchmove', 'wheel', 'scroll', 'keydown', 'input', 'change', 'focusin', 'click'].forEach(function (ev) {
    ['.filebar', '#sizebar', '#bar-toggle'].forEach(function (sel) {
      var el = document.querySelector(sel); if (el) el.addEventListener(ev, barTouch, { passive: true, capture: true });
    });
  });
  ['.filebar', '#sizebar', '#bar-toggle'].forEach(function (sel) {
    var el = document.querySelector(sel); if (!el) return;
    el.addEventListener('pointerdown', function () { barDown = true; barTouch(); }, true);   // doigt / souris maintenu (curseur de zoom…)
  });
  ['pointerup', 'pointercancel', 'touchend', 'touchcancel'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (barDown) { barDown = false; barTouch(); } }, true);
  });
  function barSync() {
    var stk = $('plstack'); if (stk) stk.hidden = !isHost;   // boutons du lecteur : hôte seulement
    var srcNow = !!(hasVideo || yt.active || embedSrc);
    if ($('plbtn')) $('plbtn').hidden = !srcNow;          // playlist : même règle que stop et clear (seulement pendant la lecture)
    if ($('plclear')) $('plclear').hidden = !srcNow;
    if ($('vp-pl')) $('vp-pl').hidden = !srcNow;   // boutons de la barre du lecteur : tout le monde
    if ($('vp-clr')) $('vp-clr').hidden = !srcNow;
    var bar = document.querySelector('.filebar'), sb = $('sizebar'), tg = $('bar-toggle');
    if (!bar || !tg) return;
    if (srcNow && !barPrevSrc) { barOpen = true; barTouch(); }          // une vidéo vient d'arriver : volet ouvert, délai de 15 s lancé
    barPrevSrc = srcNow;
    if (srcNow && barOpen && !barDown && Date.now() - barAct >= BAR_IDLE) barOpen = false;
    var off = srcNow && !barOpen;
    var lay = document.querySelector('.layout'); if (lay) lay.classList.toggle('src-on', srcNow);   // sert au volet flottant sur mobile
    tg.hidden = !srcNow;
    bar.classList.toggle('bar-off', off);
    if (sb) sb.classList.toggle('bar-off', off && !sb.classList.contains('fs-panel'));   // en plein écran, le panneau Taille a son propre menu
    tg.classList.toggle('open', srcNow && barOpen);
  }
  $('bar-toggle').addEventListener('click', function () { barOpen = !barOpen; barTouch(); barSync(); });
  setInterval(barSync, 500);
  // l'affichage « Stockage · disque · RAM » en haut a été supprimé ; on garde la fonction (appelée ailleurs) sans rien afficher
  function renderStore() {}
  // réseau revenu ou changé (Wi-Fi ↔ 4G) : on rétablit tout de suite, sans attendre
  // retour au premier plan (appel téléphonique, changement d'application, réseau revenu) : on vérifie tout de suite que le lien est vivant
  function onResume() {
    if (!peer || document.hidden) return;
    var t = Date.now();
    if (t - lastResume < 1500) return;
    lastResume = t; lastTry = 0;
    if (peer.disconnected && !peer.destroyed) { try { peer.reconnect(); } catch (e) {} }
    openConns().forEach(function (c) { try { c.send({ t: 'ping' }); } catch (e) { dropConn(c); } });
    setTimeout(function () {
      conns.slice().forEach(function (c) { if ((c.lastSeen || 0) < t) dropConn(c); });   // aucune réponse : lien mort
      lastTry = 0; guestLink();
    }, 4000);
    guestLink();
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') onResume(); });
  window.addEventListener('pageshow', onResume);
  window.addEventListener('online', onResume);
  // battement de cœur : tourne dans un Web Worker, que le navigateur ralentit moins en arrière-plan
  function tickLink() {
    var now = Date.now();
    openConns().forEach(function (c) { try { c.send({ t: 'ping' }); } catch (e) {} });
    conns.slice().forEach(function (c) { if (now - (c.lastSeen || now) > 90000) dropConn(c); });   // 90 s sans nouvelles : lien mort
    if (peer && peer.disconnected && !peer.destroyed) { try { peer.reconnect(); } catch (e) {} }
    guestLink();
    // invité : hôte injoignable depuis plus de 30 secondes => le salon se ferme
    if (!isHost && joinedOnce && !openConns().length) {
      if (!guestDownSince) guestDownSince = now;
      else if (now - guestDownSince > 30000 && !closing) closeRoom(tx('m_hostgone'), false);
    } else guestDownSince = 0;
  }
  var guestDownSince = 0;
  var tickWorker = null;
  try {
    tickWorker = new Worker(URL.createObjectURL(new Blob(['setInterval(function () { postMessage(1); }, 3000);'], { type: 'application/javascript' })));
    tickWorker.onmessage = tickLink;
  } catch (e) { tickWorker = null; }
  if (!tickWorker) setInterval(tickLink, 3000);
  // fermeture de l'onglet : on prévient les autres tout de suite
  function leave(e) {
    // l'hôte qui ferme l'onglet ferme le salon pour tout le monde ; l'ami ne fait que se retirer
    // l'hôte qui ferme la page : la salle est fermée, elle ne sera pas restaurée à la réouverture
    if (isHost && !(e && e.persisted)) { try { sessionStorage.removeItem('a2g-session'); } catch (x) {} }
    if (!(e && e.persisted)) conns.slice().forEach(function (c) { try { c.send({ t: isHost ? 'closed' : 'bye' }); } catch (x) {} });
    if (!(e && e.persisted)) { try { peer && peer.destroy(); } catch (x) {} }     // page mise en cache (retour arrière) : on garde la connexion
  }
  window.addEventListener('pagehide', leave);
  window.addEventListener('beforeunload', leave);   // filet de sécurité : certains navigateurs mobiles ne déclenchent que l'un des deux

  /* ---------- réseau : connexion ---------- */
  /* Serveurs de connexion (STUN + TURN) : le TURN relaie la vidéo quand la connexion directe échoue (4G, certaines box).
     Remplace les identifiants TURN par les tiens si tu en as (plus fiable que le service public de test). */
  // Relais TURN : « openrelay » est un service public partagé, il peut être lent ou saturé.
  // Pour une connexion plus fiable, ajoute ici tes propres identifiants TURN (compte gratuit chez un fournisseur TURN),
  // puis garde openrelay en secours.
  var PEER_OPTS = {
    config: {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' },
        { urls: 'turn:openrelay.metered.ca:443', username: 'openrelayproject', credential: 'openrelayproject' },
        { urls: 'turn:openrelay.metered.ca:443?transport=tcp', username: 'openrelayproject', credential: 'openrelayproject' }
      ],
      iceCandidatePoolSize: 4
    }
  };
  // mêmes serveurs STUN/TURN pour la diffusion vidéo que pour la connexion PeerJS (indispensable sur 4G / Wi-Fi différents)
  RTCCore.CONFIG.iceServers = PEER_OPTS.config.iceServers;

  // Identifiants TURN temporaires fournis par ton Worker Cloudflare (voir le guide). Tant que l'adresse n'est pas remplie, rien ne change.
  var TURN_URL = 'https://anything2gether.toumiachraf9.workers.dev';
  var ICE_READY = (function () {
    if (!TURN_URL || TURN_URL.indexOf('VOTRE-') !== -1) return Promise.resolve();
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var tm = setTimeout(function () { if (ctrl) ctrl.abort(); }, 4000);
    return fetch(TURN_URL, ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        clearTimeout(tm);
        if (!j || !j.iceServers || !j.iceServers.length) return;
        PEER_OPTS.config.iceServers = j.iceServers.concat(PEER_OPTS.config.iceServers);
        RTCCore.CONFIG.iceServers = PEER_OPTS.config.iceServers;
      })
      .catch(function () { clearTimeout(tm); });   // service indisponible : on garde les serveurs de secours
  })();
  // on ne crée la connexion qu'une fois les serveurs relais prêts
  function startPeer(id, onOpen) { ICE_READY.then(function () { startPeerNow(id, onOpen); }); }
  function startPeerNow(id, onOpen) {
    if (typeof Peer === 'undefined') {
      $('home-error').textContent = tx('m_err_lib');
      return;
    }
    var firstOpen = true;
    PEER_OPTS.config.iceTransportPolicy = relayOnly ? 'relay' : 'all';   // après un échec : on passe par le relais
    peer = id ? new Peer(id, PEER_OPTS) : new Peer(PEER_OPTS);
    peer.on('open', function (pid) {
      if (firstOpen) { firstOpen = false; onOpen(pid); }
      else if (!isHost && !openConns().length) { try { setupConn(peer.connect(peerId(roomId), { reliable: true })); } catch (e) {} }   // lien de signalisation rétabli
    });
    peer.on('connection', function (c) {
      if (c.label === 'file') receiveWhole(c);
      else if (c.label === 'range') { if (isHost) rgServe(c); }
      else if (isHost) setupConn(c);
    });
    peer.on('error', function (e) {
      if (e.type === 'peer-unavailable') {
        if (isHost) return;                                   // un ami est parti : la salle reste ouverte, sans message
        if (joinedOnce) {                                   // déjà entré dans la salle : on réessaie, sans renvoyer à l'accueil
          lastUnavail = Date.now();
        } else backHome(tx('m_noroom'));
      }
      else if (e.type === 'unavailable-id' && isHost) {
        // cet ID est déjà utilisé : ancienne session pas encore libérée, ou autre appareil. On réessaie, puis on en tire un autre.
        try { peer.destroy(); } catch (x) {}
        if (++devTries > 10) { setNewDev(); roomId = myDev; devTries = 1; }
        $('home-error').textContent = tf('m_connid', { id: fmtId(roomId) });
        setTimeout(function () { if (isHost && !$('home').hidden) openHost(); }, 2500);
      }
      else {
        var MSG = {
          'network': tx('m_err_net'),
          'server-error': tx('m_err_srv'),
          'socket-error': tx('m_err_srv'),
          'socket-closed': tx('m_err_srv'),
          'browser-incompatible': tx('m_err_brw')
        };
        $('home-error').textContent = MSG[e.type] || tf('m_err_conn', { e: e.type });
        updateStatus();
      }
    });
    peer.on('disconnected', function () { try { peer.reconnect(); } catch (e) {} });
  }

  video.addEventListener('loadeddata', function () { if (hasVideo) { $('drop').hidden = true; } });
  video.addEventListener('loadedmetadata', function () { renderQ(); });
  video.addEventListener('resize', function () { renderQ(); });


  var localRetry = { n: 0, at: 0 };
  function recoverLocal() {
    var now = Date.now(), f = localFile;
    if (now - localRetry.at > 60000) localRetry.n = 0;
    if (localRetry.n >= 3) return false;               // trop d'échecs de suite : on affiche le message d'erreur
    localRetry.n++; localRetry.at = now;
    var t = video.currentTime || 0, wasPlaying = !video.paused;
    applyingUntil = Date.now() + 5000;                  // la pause causée par l'erreur n'est pas envoyée à l'ami
    // 1) le fichier est-il encore lisible ? 2) si oui on crée une nouvelle adresse de lecture et on reprend à la même seconde
    f.slice(0, 65536).arrayBuffer().then(function () {
      if (f !== localFile || !hasVideo) return;
      var old = video.currentSrc || video.src;
      video.src = URL.createObjectURL(typedBlob(f));
      try { if (old) URL.revokeObjectURL(old); } catch (x) {}
      video.addEventListener('loadedmetadata', function once() {
        video.removeEventListener('loadedmetadata', once);
        try { video.currentTime = t; } catch (x) {}
        applyingUntil = Date.now() + 2000;
        if (wasPlaying) tryPlay();
      });
    }, function () {
      if (f !== localFile) return;
      addMsg('', tx('m_fileunread'), 'sys');
    });
    return true;
  }
  // mode fichier complet : en cas d'erreur, la vidéo recharge depuis le début (3 essais par minute)
  var fullRetry = { n: 0, at: 0 };
  function restartFromStart() {
    var now = Date.now();
    if (now - fullRetry.at > 60000) fullRetry.n = 0;
    if (fullRetry.n >= 3) return false;
    var src = video.currentSrc || video.src;
    if (!src) return false;
    fullRetry.n++; fullRetry.at = now;
    applyingUntil = Date.now() + 5000;                 // la pause due à l'erreur n'est pas envoyée aux autres
    var resumeAt = video.currentTime || 0;             // position au moment de l'erreur : on y revient
    try { video.removeAttribute('src'); video.load(); } catch (x) {}
    video.src = src;
    video.addEventListener('loadedmetadata', function once() {
      video.removeEventListener('loadedmetadata', once);
      try { video.currentTime = resumeAt; } catch (x) {}
      tryPlay();
    });
    addMsg('', tx('m_readerr'), 'sys');
    return true;
  }
  video.addEventListener('error', function () {
    var e = video.error;
    if (!e || !hasVideo) return;
    if (pv.active && !pv.done) { if (!pv.waitingSince) pv.waitingSince = Date.now(); return; }   // données encore incomplètes : géré par la lecture progressive
    if (roomMode === 'file' && !yt.active && !embedSrc && restartFromStart()) return;
    // lecture de MON fichier (hôte) interrompue par une erreur de lecture disque : on rouvre le fichier et on reprend là où on était
    if (localFile && e.code === 2 && recoverLocal()) return;
    if (Date.now() - lastErrAt < 4000) return;
    lastErrAt = Date.now();
    if (e.code === 4) {
      addMsg('', tx('m_codec'), 'sys');
    } else if (localFile && e.code === 2) {
      addMsg('', tf('m_cantread', { e: e.message || tx('m_read') }), 'sys');
    } else {
      addMsg('', tf('m_readcode', { c: e.code + (e.message ? ' : ' + e.message : '') }), 'sys');
    }
  });

  /* ---------- lecture locale et synchronisation ---------- */
  function resetVideo() {
    // remise à zéro complète : chaque source part d'un écran propre (aucun reste d'une source précédente)
    if (typeof multi !== 'undefined' && multi.active) stopMulti(true);
    if (typeof spot !== 'undefined' && spot.active) stopSpot(true);
    if (typeof yt !== 'undefined' && yt.active) stopYT(true);
    if (embedSrc) stopEmbed(true);
    if (typeof applyAudioMode === 'function') applyAudioMode(false);
    if (typeof screenStream !== 'undefined' && screenStream) {
      endScreenTracks();
      if (rtcBroadcaster) { try { rtcBroadcaster.stop(); } catch (e) {} rtcBroadcaster = null; }
      holdScreen(false);
      if (typeof updateScreenBtn === 'function') updateScreenBtn();
    }
    if (typeof clearYtBox === 'function') clearYtBox();
    if (typeof syncPlyr === 'function') syncPlyr();
    applyingUntil = Date.now() + 3000;                                   // la pause qui suit est faite par l'appli, pas par la personne : on ne l'envoie pas aux autres
    hasVideo = false; pendingState = null; liveMode = false; layout.classList.remove('livemode');
    video.srcObject = null;
    try { video.pause(); } catch (e) {}
    video.playbackRate = 1;
    if (video.src) { try { URL.revokeObjectURL(video.src); } catch (e) {} video.removeAttribute('src'); video.load(); }
  }
  // Côté ami : on retient la position de lecture par fichier (sur cet appareil), pour reprendre au même endroit
  // après la fin du téléchargement, après un rechargement ou une reconnexion, au lieu de repartir de 0.
  var POS_KEY = 'a2g-pos', lastPosSave = 0;
  function savePos() {
    if (localFile || !hasVideo || liveMode || yt.active || (pv.active && !pv.done) || (rg && !rg.full)) return;
    var m = readMeta(); if (!m || !m.key) return;
    if (!isFinite(video.duration) || video.duration - video.currentTime < 5) return;   // presque fini : on ne reprend pas à la fin
    var now = Date.now(); if (now - lastPosSave < 2000) return; lastPosSave = now;
    try { localStorage.setItem(POS_KEY, JSON.stringify({ key: m.key, t: video.currentTime })); } catch (e) {}
  }
  function savedPosFor(key) {
    try { var q = JSON.parse(localStorage.getItem(POS_KEY) || 'null'); return (q && q.key === key && q.t > 1) ? q.t : 0; } catch (e) { return 0; }
  }
  video.addEventListener('timeupdate', savePos);
  function armPending() {
    video.addEventListener('loadedmetadata', function once() {
      video.removeEventListener('loadedmetadata', once);
      if (pendingState) { var p = pendingState; pendingState = null; applyState(p); }
      else if (!localFile && !rg && (!pv.active || pv.done)) {                 // pas de position de l'hôte : on reprend là où on était
        var mm = readMeta(), sp = mm ? savedPosFor(mm.key) : 0;
        if (sp) { try { video.currentTime = sp; } catch (e) {} }
      }
    });
  }
  function startVideo(url, label) {
    resetVideo();
    video.src = url;
    hasVideo = true;
    $('drop').hidden = true;
    $('fname').textContent = label;
    armPending();
  }
  // avant de lancer quoi que ce soit, on vérifie que le navigateur sait vraiment LIRE ce fichier (début, milieu, fin).
  // Sur téléphone, un fichier « choisi » peut être illisible (stocké sur Drive/Photos, déplacé, accès retiré) : on le dit tout de suite
  // au lieu de laisser l'ami devant un écran bloqué.
  // lecture d'un morceau du fichier : sur téléphone, une lecture peut échouer ponctuellement (fichier prêté par le système) → on réessaie, puis on tente FileReader
  async function readSlice(f, a, b) {
    var last;
    for (var k = 0; k < 3; k++) {
      try { return await f.slice(a, b).arrayBuffer(); } catch (e) { last = e; }
      try {
        return await new Promise(function (res, rej) {
          var r = new FileReader();
          r.onload = function () { res(r.result); };
          r.onerror = function () { rej(r.error || new Error('read')); };
          r.readAsArrayBuffer(f.slice(a, b));
        });
      } catch (e) { last = e; }
      await sleep(300 * (k + 1));
    }
    throw last;
  }
  async function probeFile(f) {
    var sz = f.size;
    if (!sz) throw new Error('fichier vide');
    var pts = [0];
    if (sz > 262144) { pts.push(Math.floor(sz / 2)); pts.push(sz - 65536); }
    for (var i = 0; i < pts.length; i++) await readSlice(f, pts[i], Math.min(sz, pts[i] + 65536));
  }
  function fileUnreadable(f, e) {
    var n = String((e && (e.name || e.message)) || 'lecture').slice(0, 40);
    addMsg('', tf('m_cantread2', { f: f.name, n: n }), 'sys');
    try { $('file').accept = ''; $('file').value = ''; } catch (x) {}   // prochain choix : sélecteur de fichiers complet, pas la galerie
  }
  function loadFile(f) {
    if (!f) return Promise.resolve(false);
    // tout fichier est accepté : on avertit seulement si ce navigateur ne sait pas le lire
    var probeV = document.createElement('video');
    var canMine = probeV.canPlayType(mimeFor(f.name, f.type) || 'video/mp4');
    if (!canMine) {
      addMsg('', tf('m_maybebad', { f: f.name }), 'sys');
    }
    return probeFile(f).then(function () { loadFileNow(f); return true; }, function (e) { fileUnreadable(f, e); return false; });
  }
  function loadFileNow(f) {
    if (!f) return;
    xferId++;
    for (var pk in sendConn) { if (sendConn[pk]) { sendConn[pk].dead = true; try { sendConn[pk].close(); } catch (e) {} } }
    sendConn = {};
    stopYT(true);
    stopEmbed(true);
    localFile = f;
    var nm = savedMode();                          // mode choisi pour cet envoi (mémorisé)
    if (nm !== roomMode) { roomMode = nm; broadcast({ t: 'mode', m: nm }); }
    prepareSend(f);
    renderQ();   // nouveau film : les anciennes versions converties ne servent plus
    startVideo(URL.createObjectURL(typedBlob(f)), f.name + ' · ' + fmtSize(f.size));
    broadcast({ t: 'source', name: f.name, size: f.size, key: fileKeyOf(f) });
    endScreenTracks();
    if (rtcBroadcaster) { rtcBroadcaster.stop(); rtcBroadcaster = null; holdScreen(sendsActive > 0); }
    if (!openConns().length) addMsg('', "En attente d'un ami : la vidéo lui sera envoyée dès qu'il rejoint.", 'sys');
    else if (roomMode !== 'file') addMsg('', tx('m_sending'), 'sys');
  }
  function tryPlay() {
    if (pv.active && !pv.done && (video.ended || pv.starved)) return;     // fin des données reçues : on attend la suite (spinner), play() repartirait du début
    var p = video.play();
    if (p && p.catch) p.catch(function () { $('tap').hidden = false; });
  }
  function stateMsg() { return { t: 'state', playing: !video.paused, time: video.currentTime }; }

  // action d'une personne (lecture, pause, saut) : envoyée aux autres
  function emit(force) {
    if (!hasVideo || liveMode) return;
    if (!force && Date.now() < switchingUntil) return;                    // changement de qualité en cours : aucune pause/saut n'est envoyé aux autres
    if (!force && (!userRecent() || Date.now() < applyingUntil)) return;
    broadcast(stateMsg());
  }
  ['play', 'pause', 'seeked'].forEach(function (ev) { video.addEventListener(ev, function () { emit(false); }); });
  video.addEventListener('playing', function () { $('tap').hidden = true; switchingUntil = 0; });

  // état reçu après une action de l'autre personne : on s'aligne tout de suite
  function applyState(s) {
    remote = { playing: s.playing, time: s.time, at: performance.now(), known: true };
    if (!hasVideo || (!liveMode && video.readyState < 1)) { pendingState = s; return; }
    applyingUntil = Date.now() + 1200;
    if (pv.active && !pv.done) pv.lastPlaying = !!s.playing;
    if (pv.starved) vpSpin(!!s.playing);
    if (!liveMode && Math.abs(video.currentTime - s.time) > 0.7) seekTo(s.time);
    if (pv.swapping) return;
    video.playbackRate = 1;
    if (s.playing && video.paused) tryPlay();
    else if (!s.playing && !video.paused) video.pause();
  }

  // la source (celui qui a le fichier) envoie sa position toutes les 2,5 s : les autres se recalent doucement
  function sendHeartbeat() { broadcast({ t: 'hb', playing: !video.paused, time: video.currentTime, oh: origH || 0 }); }
  setInterval(function () {
    if (!localFile || !hasVideo || !openConns().length) return;
    hostEnsureLive();
    sendHeartbeat();
  }, 2500);

  function onHeartbeat(s) {
    remote = { playing: s.playing, time: s.time, at: performance.now(), known: true };
    if (s.oh) origH = s.oh;
    if (localFile) return;
    if (pv.starved) { pv.lastPlaying = !!s.playing; vpSpin(!!s.playing); }
    if (!hasVideo || (!liveMode && video.readyState < 1)) { pendingState = s; return; }
    if (userRecent() || pv.swapping) return;
    if (liveMode) {                       // flux live : seule la lecture/pause suit l'hôte
      if (s.playing) { if (video.paused) tryPlay(); }
      else if (!video.paused) { applyingUntil = Date.now() + 1500; video.pause(); }
      return;
    }
    var diff = video.currentTime - s.time;
    if (s.playing) {
      if (video.paused) tryPlay();
      if (Math.abs(diff) > 3) { applyingUntil = Date.now() + 1500; seekTo(s.time); video.playbackRate = 1; }
      else if (Math.abs(diff) > 0.35 && video.readyState >= 3) { video.playbackRate = diff > 0 ? 0.94 : 1.06; }
      else if (video.playbackRate !== 1) { video.playbackRate = 1; }
    } else {
      video.playbackRate = 1;
      if (!video.paused) { applyingUntil = Date.now() + 1500; video.pause(); }
      if (Math.abs(diff) > 1.5) { applyingUntil = Date.now() + 1500; seekTo(s.time); }
    }
  }

  // surveillance côté ami : si la lecture reste en pause ou figée alors que l'hôte joue, on se recale et on relance tout seul
  var wdLast = -1, wdSince = 0;
  setInterval(function () {
    if (localFile || yt.active || !hasVideo || !remote.known || !remote.playing) { wdSince = 0; return; }
    if (pv.swapping) return;
    var now = performance.now();
    if (now - remote.at > 6000) { wdSince = 0; return; }
    if (liveMode) { if (video.paused && !userRecent() && Date.now() >= switchingUntil) tryPlay(); return; }
    if (userRecent() || Date.now() < switchingUntil) return;
    var target = remote.time + (now - remote.at) / 1000;
    if (video.paused) {
      if (video.readyState >= 1 && !video.ended) {
        applyingUntil = Date.now() + 1500;
        if (Math.abs(video.currentTime - target) > 1) seekTo(target);
        tryPlay();
      }
      return;
    }
    if (Math.abs(video.currentTime - wdLast) < 0.05) {          // position figée : données manquantes
      if (!wdSince) wdSince = now;
      else if (now - wdSince > 2500) {
        wdSince = now;
        if (video.readyState >= 2) tryPlay();
      }
    } else { wdLast = video.currentTime; wdSince = 0; }
  }, 1000);

  // pause que personne n'a demandée alors que la source joue : on reprend
  video.addEventListener('pause', function () {
    if (localFile || userRecent() || pv.swapping) return;
    if (remote.known && remote.playing && performance.now() - remote.at < 6000) {
      setTimeout(function () {
        if (video.paused && !userRecent() && remote.playing && performance.now() - remote.at < 8000) tryPlay();
      }, 300);
    }
  });

  // garde l'écran allumé pendant la lecture (téléphone)
  function keepAwake() {
    try {
      if (navigator.wakeLock && !wakeLock) {
        navigator.wakeLock.request('screen').then(function (l) {
          wakeLock = l; l.addEventListener('release', function () { wakeLock = null; });
        }, function () {});
      }
    } catch (e) {}
  }
  video.addEventListener('play', keepAwake);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && !video.paused) keepAwake(); });

  /* =====================================================
     QUALITÉ DE LECTURE
     - Original : le fichier est transmis tel quel (aucun réencodage ; seul le découpage en fragments pour lire pendant la réception).
     - 1080p / 720p / 480p / 360p : la personne qui a le fichier le convertit (WebCodecs, H.264, son conservé tel quel),
       puis l'envoie à celui qui l'a demandé. Chacun choisit sa qualité ; la lecture reste synchronisée.
     - Le bouton est intégré à la barre du lecteur (Plyr).
     ===================================================== */
  var DEF_Q = '360';                        // qualité par défaut à chaque session
  var QUALS = {
    'orig': { label: 'Original', h: 0, bps: 12000000 },
    '2160': { label: '2160p (4K)', h: 2160, bps: 12000000 },
    '1440': { label: '1440p', h: 1440, bps: 8000000 },
    '1080': { label: '1080p', h: 1080, bps: 5000000 },
    '720': { label: '720p', h: 720, bps: 2500000 },
    '480': { label: '480p', h: 480, bps: 1200000 },
    '360': { label: '360p', h: 360, bps: 700000 },
    '240': { label: '240p', h: 240, bps: 400000 },
    '144': { label: '144p', h: 144, bps: 200000 }
  };
  var QORDER = ['orig', '2160', '1440', '1080', '720', '480', '360', '240', '144'];
  // Son : Opus stéréo 128 kbps, fixe (le réglage n'est plus proposé)
  var AUDIO = { '128': { label: 'Standard (128 kbps)', kb: 128, bps: 128000 } };
  var DEF_A = '128', myA = DEF_A;
  var aFor = {};
  var myQ = DEF_Q, curQ = DEF_Q, origH = 0, qNote = {}, qUI = null, qChosenAt = 0;
  try { localStorage.removeItem('samaraf-quality'); } catch (e) {}   // toujours Original au départ
  function qLabel(k) { if (k === 'orig') return tx('q_orig'); return (QUALS[k] || QUALS[DEF_Q]).label; }
  function saveQ() { /* la qualité n'est plus mémorisée : on repart toujours d'Original */ }

  /* ---------- interface ---------- */
  function mountQualityUI() {
    var row = $('vp-row');
    if (!row || qUI) return;
    var wrap = document.createElement('div');
    wrap.className = 'q-menu';
    wrap.innerHTML =
      '<button class="vp-btn q-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="' + tx('q_title') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg><span class="q-cur">Orig.</span></button>' +
      '<div class="q-pop" hidden><div role="menu" class="q-list"></div></div>';
    row.insertBefore(wrap, $('vp-sync').nextSibling);   // à droite, après « Sync »
    qUI = { wrap: wrap, btn: wrap.querySelector('.q-btn'), cur: wrap.querySelector('.q-cur'), pop: wrap.querySelector('.q-pop'), list: wrap.querySelector('.q-list') };
    function setOpen(o, quiet) { vpMenuOpen = !!o; if (!quiet) vpShow(); qUI.pop.hidden = !o; qUI.btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
    qUI.close = function () { setOpen(false); };
    qUI.btn.addEventListener('click', function (e) { e.stopPropagation(); renderQ(); setOpen(qUI.pop.hidden); });
    qUI.list.addEventListener('click', function (e) {
      var ba = e.target.closest && e.target.closest('[data-a]');
      if (ba && !ba.disabled) { e.stopPropagation(); setOpen(false); chooseAudio(ba.getAttribute('data-a')); return; }
      var b = e.target.closest && e.target.closest('[data-q]');
      if (!b || b.disabled) return;
      e.stopPropagation(); setOpen(false); chooseQuality(b.getAttribute('data-q'));
    });
    document.addEventListener('click', function (e) { if (!qUI.pop.hidden && !wrap.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !qUI.pop.hidden) setOpen(false); });
    // la fenêtre se ferme quand la barre se cache
    if (window.MutationObserver) new MutationObserver(function () { if (!vp.classList.contains('show') && vpMenuOpen) setOpen(false, true); }).observe(vp, { attributes: true, attributeFilter: ['class'] });
    renderQ();
  }
  function qCur(t) { qUI.cur.textContent = t; qUI.btn.title = tf('q_cur', { t: t }); qUI.btn.setAttribute('aria-label', tf('q_cur_aria', { t: t })); }
  function renderQ() {
    if (qUI) qUI.wrap.hidden = (roomMode === 'file');   // mode fichier complet : pas de menu de qualité
    if (!qUI) return;
    var owner = !!localFile;
    if (roomMode === 'file' && !owner) {
      qUI.list.innerHTML = '<div class="q-title">' + tx('q_full') + '</div>';
      qCur(tx('q_file'));
      return;
    }
    var html = '<div class="q-title">' + tx('q_title') + '</div>';
    // ce qui est affiché = ce qui est vraiment lu ; le choix qu'on vient de faire s'affiche en attendant son arrivée
    var shown = owner ? null : ((hasVideo && myQ !== curQ && Date.now() - qChosenAt < 120000) ? myQ : (hasVideo ? curQ : myQ));
    QORDER.forEach(function (k) {
      var tooBig = origH && QUALS[k].h > origH + 8;
      if (tooBig && k !== DEF_Q) return;                          // inutile de proposer plus grand que la vidéo
      var lab = QUALS[k].label;
      if (k === 'orig') lab = origH ? tx('q_orig') + ' (' + origH + 'p)' : tx('q_orig');
      else if (tooBig) lab = tx('q_srcl') + ' (' + origH + 'p)';
      var on = (k === shown), val = '';
      html += '<button type="button" role="menuitemradio" class="q-opt" data-q="' + k + '" aria-checked="' + (on ? 'true' : 'false') + '"' +
        (owner ? ' disabled' : '') + '><span>' + lab + '<span class="q-val">' + val + '</span></span></button>';
    });
    qUI.list.innerHTML = html;
    // hôte uniquement : qualité choisie par chaque personne de la salle
    if (isHost) {
      var ps = openConns().filter(function (c) { return !c.dead; });
      if (ps.length) {
        var t = document.createElement('div'); t.className = 'q-title q-sep'; t.textContent = 'Dans la salle'; qUI.list.appendChild(t);
        ps.forEach(function (c) {
          var r = document.createElement('div'); r.className = 'q-peer';
          var n = document.createElement('span'); n.className = 'q-pn'; n.textContent = c.peerName || 'Un ami';
          var v = document.createElement('span'); v.className = 'q-pq'; v.textContent = qLabel(c.q || DEF_Q) + ' · son ' + (AUDIO[aFor[c.peer] || DEF_A] || AUDIO[DEF_A]).kb + ' kbps';
          r.appendChild(n); r.appendChild(v); qUI.list.appendChild(r);
        });
      }
    }
    qCur(owner ? 'Ton fichier' : QUALS[shown].label);
  }
  var cinBtn = null, stopBtn = null, clrBtn = null;   // (mode cinéma, stop et clear ne sont plus dans la barre du lecteur)
  mountQualityUI();

  function chooseAudio(k) {
    if (!AUDIO[k] || k === myA || localFile || roomMode === 'file') return;
    myA = k; renderQ();
    conns.forEach(function (c) { if (c.open) c.send({ t: 'audio', a: k }); });
  }
  function chooseQuality(k) {
    if (!QUALS[k] || k === myQ) return;
    if (localFile || roomMode === 'file') return;
    myQ = k; qNote = {}; qChosenAt = Date.now(); saveQ(); renderQ();
    if (!localFile) broadcast({ t: 'quality', q: k, pid: peer && peer.id, at: hasVideo ? Math.max(0, video.currentTime - 2) : 0 });
  }

  /* ---------- envoi : qui reçoit quoi ---------- */
  function sendBest(pid) {
    rtcServe(pid);                                                   // diffusion live de la vidéo à cet ami
  }
  function serveQuality(pid, key, hint) {
    if (!localFile || !peer) return;
    if (!QUALS[key]) key = DEF_Q;
    qFor[pid] = key;
    rtcServe(pid);
  }

  /* =====================================================
     YOUTUBE
     Chacun lit la vidéo directement depuis YouTube : rien ne passe entre vous (fluide, qualité adaptative).
     Seuls lecture, pause et position sont synchronisées.
     - une action faite par une personne est envoyée aux autres (les actions du lecteur sont ignorées pendant 1,8 s après une synchro reçue)
     - celui qui a ouvert le lien envoie sa position toutes les 3 s ; les autres ne se recalent que si l'écart dépasse 1,5 s
       (jamais pendant le chargement, au plus une correction toutes les 4 s) pour éviter les saccades
     ===================================================== */
  var yt = { active: false, id: '', source: false, ready: false, pready: false, player: null, pend: null, gen: 0 };
  var ytApplyUntil = 0, ytLastLocal = 0, ytLastCorr = 0, ytWant = false, ytPoll = null, ytApiP = null, ytTapTimer = null;
  var DROP0 = { t: $('drop-title').textContent, x: $('drop-text').textContent };

  function parseYt(s) {
    s = (s || '').trim();
    if (!s) return null;
    if (/^[\w-]{11}$/.test(s)) return { id: s, start: 0 };
    var u;
    try { u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s); } catch (e) { return null; }
    var h = u.hostname.replace(/^(www|m|music)\./, ''), id = null;
    if (h === 'youtu.be') id = u.pathname.split('/')[1];
    else if (h === 'youtube.com' || h === 'youtube-nocookie.com') {
      var m = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([\w-]{11})/);
      id = m ? m[1] : u.searchParams.get('v');
    }
    if (!id || !/^[\w-]{11}$/.test(id)) return null;
    var t = u.searchParams.get('t') || u.searchParams.get('start') || '', sec = 0;
    if (/^\d+s?$/.test(t)) sec = parseInt(t, 10);
    else if (t) { var mm = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/); if (mm) sec = (+mm[1] || 0) * 3600 + (+mm[2] || 0) * 60 + (+mm[3] || 0); }
    return { id: id, start: sec };
  }
  function loadYtApi() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (ytApiP) return ytApiP;
    ytApiP = new Promise(function (res, rej) {
      var prev = window.onYouTubeIframeAPIReady, done = false;
      window.onYouTubeIframeAPIReady = function () { done = true; try { if (prev) prev(); } catch (e) {} res(); };
      var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
      s.onerror = function () { ytApiP = null; rej(new Error('yt')); };
      document.head.appendChild(s);
      setTimeout(function () { if (!done) { ytApiP = null; rej(new Error('timeout')); } }, 12000);
    });
    return ytApiP;
  }
  // l'API est chargée en tâche de fond dès l'entrée dans la salle : le premier lien démarre plus vite
  function warmYt() {
    var go = function () { loadYtApi().catch(function () {}); };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 4000 }); else setTimeout(go, 1500);
  }
  function ytState() { try { return yt.player && yt.pready ? yt.player.getPlayerState() : -1; } catch (e) { return -1; } }
  function ytCur() { try { return yt.ready ? yt.player.getCurrentTime() : (yt.pend ? yt.pend.time : 0); } catch (e) { return 0; } }
  function ytPlaying() { var s = ytState(); return s === 1 || (s === 3 && ytWant); }
  function armTap() {
    clearTimeout(ytTapTimer);
    ytTapTimer = setTimeout(function () {
      if (yt.active && yt.ready && ytWant) { var s = ytState(); if (s !== 1 && s !== 3) $('tap').hidden = false; }
    }, 2000);
  }

  var ytHost = 'https://www.youtube.com', ytAlt = false, ytLoadTimer = null;
  // L'iframe est construite ici (et non par l'API) pour imposer l'envoi de l'adresse de la page à YouTube :
  // sans cette adresse (« referrer »), YouTube répond par l'erreur 153.
  function buildYtPlayer(id, start, gen) {
    try { if (yt.player) yt.player.destroy(); } catch (e) {}
    yt.player = null; yt.pready = false; yt.ready = false;
    var q = 'enablejsapi=1&autoplay=0&controls=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&fs=0&start=' + Math.floor(start || 0);
    if (/^https?:$/.test(location.protocol)) q += '&origin=' + encodeURIComponent(location.origin) + '&widget_referrer=' + encodeURIComponent(location.href.split('#')[0]);
    var f = document.createElement('iframe');
    f.src = ytHost + '/embed/' + id + '?' + q;
    f.title = 'YouTube';
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
    f.setAttribute('frameborder', '0');
    clearYtBox(); $('yt').appendChild(f);                  // on garde le panneau audio seul s'il est affiché
    yt.player = new YT.Player(f, {
      events: {
        onReady: function () { yt.pready = true; if (yt.active && gen === yt.gen) onYtLoaded(gen); },
        onStateChange: onYtState,
        onError: onYtError
      }
    });
    clearTimeout(ytLoadTimer);
    ytLoadTimer = setTimeout(function () {
      if (yt.active && gen === yt.gen && !yt.ready) { addMsg('', tx('m_ytdead') + ' ' + ytHelp(), 'sys'); }
    }, 12000);
  }
  function ytHelp() {
    if (location.protocol === 'file:') return tx('m_yth_file');
    if (location.hostname === 'appassets.androidplatform.net') return tx('m_yth_app');
    return tx('m_yth_ref');
  }

  var ytAudioIncoming = false;
  function startYT(id, start, asSource, pend, audio) {
    if (!/^[\w-]{11}$/.test(String(id))) return;
    var aud = !!(audio || ytAudioIncoming); ytAudioIncoming = false;
    // on quitte le mode fichier : envoi arrêté, réception ignorée, mémoire du lecteur libérée
    if (localFile) localFile = null;
    if (rtcBroadcaster) rtcBroadcaster.stop();
    resetVideo();
    $('tap').hidden = true; $('drop').hidden = true; $('yt').hidden = false;
    stopEmbed(true);
    yt.active = true; yt.id = id; yt.source = !!asSource; yt.ready = false;
    applyAudioMode(aud);
    yt.pend = pend || { playing: false, time: start || 0 };
    ytWant = !!yt.pend.playing; ytPoll = null; ytLastLocal = 0;
    var gen = ++yt.gen;
    ytAlt = false;
    $('fname').textContent = 'YouTube';
    loadYtApi().then(function () {
      if (!yt.active || gen !== yt.gen) return;
      ytApplyUntil = Date.now() + 2500;
      if (yt.player && yt.pready) {                       // lecteur déjà prêt : on le réutilise (plus rapide)
        yt.player.cueVideoById({ videoId: id, startSeconds: start || 0 });
        onYtLoaded(gen);
      } else {
        ytAlt = false;
        buildYtPlayer(id, start || 0, gen);
      }
    }, function () {
      if (gen !== yt.gen) return;
      addMsg('', tx('m_ytload'), 'sys');
      stopYT(true);
    });
  }
  // ---------- YouTube audio seul : la vidéo reste chargée mais masquée, le son continue ----------
  // vide la zone du lecteur sauf le panneau « audio seul »
  function clearYtBox() {
    var box = $('yt'); if (!box) return;
    Array.prototype.slice.call(box.childNodes).forEach(function (n) {
      if (!(n.nodeType === 1 && n.id === 'yt-audio-cover')) box.removeChild(n);
    });
  }
  // le lecteur de fichiers se cache dès qu'une vidéo externe est affichée
  function syncPlyr() {
    var box = $('yt'); var ext = !!box && !box.hidden;
    Array.prototype.forEach.call(document.querySelectorAll('#vp'), function (pl) {
      if (ext) {
        if (pl.dataset.a2gPrev === undefined) pl.dataset.a2gPrev = pl.style.display || '';
        pl.style.setProperty('display', 'none', 'important');
      } else if (pl.dataset.a2gPrev !== undefined) {
        pl.style.removeProperty('display');
        if (pl.dataset.a2gPrev) pl.style.display = pl.dataset.a2gPrev;
        delete pl.dataset.a2gPrev;
      }
    });
  }
  function setAudioTitle(t) {
    var el = document.getElementById('yac-title'); if (el) el.textContent = t || '';
  }
  function applyAudioMode(on) {
    yt.audio = !!on;
    var box = $('yt'); if (!box) return;
    box.classList.toggle('yt-audio', !!on);
    // le lecteur YouTube reste chargé et joue, mais il est sorti de l'écran (ses commandes ne s'affichent pas)
    Array.prototype.forEach.call(box.querySelectorAll('iframe'), function (f) {
      if (on) {
        f.style.setProperty('position', 'absolute', 'important');
        f.style.setProperty('left', '-9999px', 'important');
        f.style.setProperty('top', '0', 'important');
        f.style.setProperty('width', '320px', 'important');
        f.style.setProperty('height', '180px', 'important');
        f.style.setProperty('pointer-events', 'none', 'important');
      } else {
        ['position', 'left', 'top', 'width', 'height', 'pointer-events'].forEach(function (k) { f.style.removeProperty(k); });
      }
    });
    syncPlyr();
    var cov = document.getElementById('yt-audio-cover');
    if (on && !cov) {
      cov = document.createElement('div'); cov.id = 'yt-audio-cover';
      var top = document.createElement('div'); top.className = 'yac-top';
      var ico = document.createElement('span'); ico.className = 'yac-ico'; ico.textContent = '🎧';
      var t = document.createElement('span'); t.className = 'yac-t'; t.setAttribute('data-i18n', 'yt_audio_t'); t.textContent = tr('yt_audio_t');
      top.appendChild(ico); top.appendChild(t);
      var mid = document.createElement('div'); mid.className = 'yac-mid';
      var pb = document.createElement('button'); pb.type = 'button'; pb.className = 'yac-btn'; pb.id = 'yt-audio-play';
      pb.setAttribute('aria-label', 'Lecture / pause');
      var PLAY = '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
      var PAUSE = '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
      pb.innerHTML = PLAY;
      pb.addEventListener('click', function () {                 // clic de la personne : la lecture est autorisée
        if (!yt.player) { addMsg('', tx('m_ytloading'), 'sys'); return; }
        var st = -1; try { st = yt.player.getPlayerState(); } catch (e) {}
        if (st === 1 || st === 3) { try { yt.player.pauseVideo(); } catch (e) {} pb.innerHTML = PLAY; }
        else { try { yt.player.playVideo(); } catch (e) { addMsg('', tx('m_playfail'), 'sys'); } pb.innerHTML = PAUSE; }
      });
      var ttl = document.createElement('div'); ttl.className = 'yac-title'; ttl.id = 'yac-title';
      try { ttl.textContent = yt.player.getVideoData().title || ''; } catch (e) {}
      var chg = document.createElement('button'); chg.type = 'button'; chg.className = 'btn small yac-change';
      chg.setAttribute('data-i18n', 'yt_audio_change'); chg.textContent = tr('yt_audio_change');
      chg.addEventListener('click', function () { openYtPanel(); });   // choisir une autre vidéo ou playlist
      mid.appendChild(pb); mid.appendChild(ttl); mid.appendChild(chg);
      cov.appendChild(top); cov.appendChild(mid);
      (box.parentNode || box).appendChild(cov);
      $('tap').hidden = true;                     // le bouton du panneau remplace l'appui au centre
    } else if (!on && cov) cov.remove();
  }
  function onYtLoaded(gen) {
    if (!yt.active || gen !== yt.gen) return;
    applyAudioMode(yt.audio);
    yt.ready = true;
    setTimeout(function () {
      try { var t = yt.player.getVideoData().title; if (t && yt.active) { $('fname').textContent = 'YouTube · ' + t; setAudioTitle(t); } } catch (e) {}
    }, 800);
    if (yt.pend) { var p = yt.pend; yt.pend = null; applyYtState(p); }
  }
  function stopYT(quiet) {
    if (!yt.active) return;
    applyAudioMode(false);
    yt.active = false; yt.ready = false; yt.pready = false; yt.gen++;
    try { if (yt.player) yt.player.destroy(); } catch (e) {}
    yt.player = null; ytPoll = null; clearTimeout(ytTapTimer);
    $('yt').textContent = ''; $('yt').hidden = true; $('tap').hidden = true;
    if (!hasVideo) { setDrop(DROP0.t, DROP0.x, true); $('fname').textContent = tx('r_nov'); }
  }

  // état envoyé par un ami : on s'aligne
  function applyYtState(d) {
    if (!yt.active) return;
    if (!yt.ready) { yt.pend = d; return; }
    var p = yt.player, st = ytState(), cur = ytCur(), seeked = false;
    ytApplyUntil = Date.now() + 1800;
    ytWant = !!d.playing;
    try {
      if (Math.abs(cur - d.time) > 0.7) { p.seekTo(d.time, true); seeked = true; }
      if (d.playing) { if (st !== 1 && st !== 3) { p.playVideo(); armTap(); } }
      else if (seeked || st === 1 || st === 3) p.pauseVideo();
    } catch (e) {}
    ytPoll = null;
  }
  // action faite par une personne : envoyée à tout le monde
  function ytEmit() {
    if (!yt.active || !yt.ready) return;
    ytLastLocal = Date.now(); ytPoll = null;
    broadcast({ t: 'ytstate', id: yt.id, playing: ytPlaying(), time: ytCur() });
  }
  function onYtState(e) {
    if (!yt.active) return;
    var s = e.data;
    if (s === 1) { ytWant = true; $('tap').hidden = true; keepAwake(); }
    else if (s === 2) ytWant = false;
    else if (s === 0 && isHost && queue.length) {
      setTimeout(function () { if (yt.active && ytState() === 0 && queue.length) playNext(); }, 800);
    }
    if (s !== 1 && s !== 2) return;
    if (Date.now() < ytApplyUntil) return;
    ytEmit();
  }
  function onYtError(e) {
    if (e.data === 153) {
      if (!ytAlt && yt.active) {                       // premier échec : on réessaie une fois avec l'autre adresse de lecteur
        ytAlt = true;
        ytHost = ytHost.indexOf('nocookie') >= 0 ? 'https://www.youtube.com' : 'https://www.youtube-nocookie.com';
        var g = ++yt.gen, at = ytCur(), id = yt.id;
        if (!yt.pend) yt.pend = { playing: false, time: at };
        setTimeout(function () { if (yt.active && g === yt.gen) buildYtPlayer(id, at, g); }, 150);
        return;
      }
      addMsg('', tx('m_yt153') + ' ' + ytHelp(), 'sys');
      return;
    }
    var TT = I18N[curLang] || I18N.fr;
    var msgs = { 2: TT.yt_bad, 5: TT.yt_unplayable, 100: TT.yt_gone, 101: TT.yt_noembed, 150: TT.yt_noembed };
    addMsg('', msgs[e.data] || (TT.yt_generic + ' (' + e.data + ').'), 'sys');
  }
  // recalage doux : uniquement si l'écart est net, jamais pendant le chargement, et au plus une fois toutes les 4 s
  function onYtHeartbeat(d) {
    if (!yt.active || !yt.ready || yt.source || d.id !== yt.id) return;
    var now = Date.now();
    if (now < ytApplyUntil || now - ytLastLocal < 3500) return;
    var st = ytState(), diff = ytCur() - d.time, p = yt.player;
    try {
      if (d.playing) {
        ytWant = true;
        if (st === 3) return;
        if (st !== 1) { ytApplyUntil = now + 1500; p.playVideo(); armTap(); return; }
        if (Math.abs(diff) > 1.5 && now - ytLastCorr > 4000) { ytLastCorr = now; ytApplyUntil = now + 1500; p.seekTo(d.time + 0.3, true); ytPoll = null; }
      } else {
        ytWant = false;
        if (st === 1 || st === 3) { ytApplyUntil = now + 1500; p.pauseVideo(); }
        if (Math.abs(diff) > 1.0 && now - ytLastCorr > 4000) { ytLastCorr = now; ytApplyUntil = now + 1500; p.seekTo(d.time, true); p.pauseVideo(); ytPoll = null; }
      }
    } catch (e) {}
  }
  setInterval(function () {
    if (!yt.active || !yt.ready || !yt.source || !openConns().length || document.hidden) return;
    broadcast({ t: 'yths', id: yt.id, playing: ytPlaying(), time: ytCur() });
  }, 3000);
  // saut de position fait avec la barre du lecteur YouTube (aucun événement dédié) : détecté par comparaison toutes les 0,5 s
  setInterval(function () {
    if (!yt.active || !yt.ready) return;
    if (document.hidden) { ytPoll = null; return; }
    var now = Date.now(), t = ytCur(), st = ytState();
    var prev = ytPoll;
    ytPoll = { t: t, at: now, p: st === 1 };
    if (!prev || now < ytApplyUntil) return;
    var exp = prev.t + (prev.p ? (now - prev.at) / 1000 : 0);
    if (Math.abs(t - exp) > 1.2 && (st === 1 || st === 2 || st === 3)) ytEmit();
  }, 500);

  // fenêtre du lien
  /* ---------- autres plateformes : lecture dans un lecteur intégré (sans synchronisation) ---------- */
  var embedSrc = null, embedLabel = '';
  var EMBED_OK = /^https:\/\/(www\.dailymotion\.com\/embed\/|player\.twitch\.tv\/|clips\.twitch\.tv\/embed|www\.facebook\.com\/plugins\/video\.php|player\.kick\.com\/)/;
  function parseEmbed(s) {
    s = (s || '').trim();
    if (!s) return null;
    var u;
    try { u = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s); } catch (e) { return null; }
    var h = u.hostname.replace(/^(www|m|go|mobile)\./, ''), path = u.pathname, m;
    var parent = encodeURIComponent(location.hostname || 'localhost');
    if (h === 'dailymotion.com' || h === 'dai.ly') {
      m = h === 'dai.ly' ? path.match(/^\/([a-z0-9]+)/i) : path.match(/\/video\/([a-z0-9]+)/i);
      if (!m) return null;
      return { label: 'Dailymotion', src: 'https://www.dailymotion.com/embed/video/' + m[1] + '?autoplay=1' };
    }
    if (h === 'clips.twitch.tv') {
      m = path.match(/^\/([\w-]+)/);
      if (!m) return null;
      return { label: 'Twitch', src: 'https://clips.twitch.tv/embed?clip=' + m[1] + '&parent=' + parent + '&autoplay=true' };
    }
    if (h === 'twitch.tv') {
      m = path.match(/^\/videos\/(\d+)/);
      if (m) return { label: 'Twitch', src: 'https://player.twitch.tv/?video=v' + m[1] + '&parent=' + parent + '&autoplay=true' };
      m = path.match(/^\/[\w]+\/clip\/([\w-]+)/);
      if (m) return { label: 'Twitch', src: 'https://clips.twitch.tv/embed?clip=' + m[1] + '&parent=' + parent + '&autoplay=true' };
      m = path.match(/^\/(\w+)\/?$/);
      if (m) return { label: 'Twitch', src: 'https://player.twitch.tv/?channel=' + m[1] + '&parent=' + parent + '&autoplay=true' };
      return null;
    }
    if (h === 'kick.com') {
      m = path.match(/^\/video\/([\w-]+)/);
      if (m) return { label: 'Kick', src: 'https://player.kick.com/video/' + m[1] + '?autoplay=true' };
      m = path.match(/^\/([\w-]+)\/?$/);
      if (m) return { label: 'Kick', src: 'https://player.kick.com/' + m[1] + '?autoplay=true' };
      return null;
    }
    if (h === 'facebook.com' || h === 'fb.watch') {
      if (h === 'facebook.com' && !/^\/(.*\/)?(videos|reel|reels|watch)(\/|$)/.test(path)) return null;   // liens « partage » (/share/…) refusés
      return { label: 'Facebook', src: 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent(u.href) + '&show_text=false&autoplay=true' };
    }
    return null;
  }
  var embedBase = '', embedRatio = 16 / 9, embedFit = false;
  function fbBox() {                                    // plus grand cadre au bon format, centré dans la zone
    var r = $('yt').getBoundingClientRect();
    var W = Math.floor(r.width), H = Math.floor(r.height);
    var w = W, h = Math.floor(w / embedRatio);
    if (h > H) { h = H; w = Math.floor(h * embedRatio); }
    return { w: w, h: h, x: Math.floor((W - w) / 2), y: Math.floor((H - h) / 2) };
  }
  function fitEmbed() {
    if (!embedFit || !embedSrc) return;
    var f = $('yt').querySelector('iframe');
    if (!f) return;
    var b = fbBox();
    f.style.inset = 'auto'; f.style.left = b.x + 'px'; f.style.top = b.y + 'px';
    f.style.width = b.w + 'px'; f.style.height = b.h + 'px';
    var want = embedBase + '&width=' + b.w + '&height=' + b.h;
    if (f.getAttribute('data-src') !== want) { f.setAttribute('data-src', want); f.src = want; }
  }
  window.addEventListener('resize', function () { clearTimeout(embedFitTimer); embedFitTimer = setTimeout(fitEmbed, 300); });
  var embedFitTimer = null;
  function startEmbed(src, label, asSource) {
    if (!EMBED_OK.test(src)) return;                   // seules les adresses des lecteurs connus sont affichées
    if (yt.active) stopYT(true);
    if (localFile) localFile = null;
    if (rtcBroadcaster) rtcBroadcaster.stop();
    resetVideo();
    $('tap').hidden = true; $('drop').hidden = true; $('yt').hidden = false;
    embedSrc = src; embedLabel = label;
    embedBase = src; embedFit = (label === 'Facebook');
    embedRatio = /reel|share\/r/.test(decodeURIComponent(src)) ? 9 / 16 : 16 / 9;
    var f = document.createElement('iframe');
    f.src = src; f.title = label;
    f.setAttribute('allow', 'autoplay; fullscreen; encrypted-media; picture-in-picture');
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('frameborder', '0');
    $('yt').textContent = ''; $('yt').appendChild(f);
    $('fname').textContent = label;
    if (embedFit) setTimeout(fitEmbed, 0);
  }
  function stopEmbed(quiet) {
    if (!embedSrc) return;
    embedSrc = null; embedLabel = '';
    $('yt').textContent = ''; $('yt').hidden = true; $('tap').hidden = true;
    if (!quiet && !hasVideo) { setDrop(DROP0.t, DROP0.x, true); $('fname').textContent = tx('r_nov'); }
  }

  var selPf = '';
  // ---------- Spotify : lecteur officiel, lecture synchronisée par l'API IFrame ----------
  var spot = { active: false, uri: '', ctrl: null, api: null, loading: false, pending: null, lastSent: 0, paused: true, pos: 0, sentPaused: true, applyUntil: 0 };
  var SPOT_RE = /^https?:\/\/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode|show)\/([A-Za-z0-9]+)/;
  function spotUri(raw) {
    var m = (raw || '').trim().match(SPOT_RE);
    return m ? 'spotify:' + m[1] + ':' + m[2] : null;
  }
  function loadSpotApi(cb) {
    if (spot.api) return cb(spot.api);
    spot.pending = cb;
    if (spot.loading) return;
    spot.loading = true;
    window.onSpotifyIframeApiReady = function (IFrameAPI) {
      spot.api = IFrameAPI;
      var p = spot.pending; spot.pending = null;
      if (p) p(IFrameAPI);
    };
    var sc = document.createElement('script');
    sc.src = 'https://open.spotify.com/embed/iframe-api/v1';
    sc.async = true;
    document.head.appendChild(sc);
  }
  function startSpot(uri) {
    if (!uri) return;
    if (yt.active) stopYT(true);
    if (embedSrc) stopEmbed(true);
    if (localFile) localFile = null;
    if (rtcBroadcaster) rtcBroadcaster.stop();
    resetVideo();
    $('tap').hidden = true; $('drop').hidden = true; $('yt').hidden = false;
    spot.uri = uri; spot.active = true; spot.paused = true; spot.pos = 0; spot.sentPaused = true; spot.applyUntil = 0;
    $('yt').textContent = '';
    var box = document.createElement('div');
    box.className = 'spot-box';
    $('yt').appendChild(box);
    $('fname').textContent = 'Spotify';
    loadSpotApi(function (API) {
      if (!spot.active || spot.uri !== uri) return;
      API.createController(box, { uri: uri, width: '100%', height: '352' }, function (c) {
        if (!spot.active || spot.uri !== uri) { try { c.destroy(); } catch (e) {} return; }
        spot.ctrl = c;
        c.addListener('playback_update', function (e) { onSpotUpdate(e.data || {}); });
      });
    });
  }
  function onSpotUpdate(d) {
    spot.paused = !!d.isPaused; spot.pos = d.position || 0;
    if (!spot.active || Date.now() < spot.applyUntil) return;   // changement dû à une synchronisation : pas de renvoi
    var now = Date.now();
    var changed = spot.paused !== spot.sentPaused;
    if (!changed && (isHost ? now - spot.lastSent < 1500 : true)) return;   // position : envoyée par l'hôte seulement, à intervalle
    if (!changed && !isHost) return;
    spot.sentPaused = spot.paused; spot.lastSent = now;
    if (isHost) broadcast({ t: 'spotstate', uri: spot.uri, paused: spot.paused, pos: spot.pos });
    else broadcast({ t: 'spotctl', uri: spot.uri, paused: spot.paused, pos: spot.pos });   // un ami n'a qu'une connexion : l'hôte
  }
  function hostSpotCtl(d) {                             // l'hôte reçoit pause/lecture d'un ami : il l'applique et le rediffuse à tous
    if (!isHost || !spot.active || !spot.ctrl || d.uri !== spot.uri) return;
    applySpotState({ uri: spot.uri, paused: !!d.paused, pos: d.pos || 0 });
    spot.sentPaused = !!d.paused; spot.lastSent = Date.now();
    broadcast({ t: 'spotstate', uri: spot.uri, paused: !!d.paused, pos: spot.pos });
  }
  function applySpotState(d) {
    if (!spot.ctrl || d.uri !== spot.uri) return;
    var c = spot.ctrl;
    spot.applyUntil = Date.now() + 1500;
    try {
      if (Math.abs((d.pos || 0) - spot.pos) > 2000) c.seek((d.pos || 0) / 1000);
      if (d.paused && !spot.paused) c.pause();
      if (!d.paused && spot.paused) c.play();
    } catch (e) { console.error('[spotify]', e); }
  }
  function stopSpot(quiet) {
    if (!spot.active) return;
    spot.active = false; spot.ctrl = null;
    $('yt').textContent = ''; $('yt').hidden = true;
    if (!quiet && !hasVideo) { setDrop(DROP0.t, DROP0.x, true); $('fname').textContent = tx('r_nov'); }
  }
  var PF_NAME = { youtube: 'YouTube', youtube_audio: 'YouTube (audio seul)', dailymotion: 'Dailymotion', facebook: 'Facebook', twitch: 'Twitch', kick: 'Kick', spotify: 'Spotify' };
  var PF_HINT = {
    youtube: 'https://www.youtube.com/watch?v=...',
    dailymotion: 'https://www.dailymotion.com/video/...',
    facebook: 'https://www.facebook.com/.../videos/...',
    twitch: 'https://www.twitch.tv/nom_de_la_chaine ou /videos/...',
    kick: 'https://kick.com/nom_de_la_chaine',
    spotify: 'https://open.spotify.com/track/...',
    youtube_audio: 'https://www.youtube.com/watch?v=...'
  };
  function showPfPick() { selPf = ''; $('pf-pick').hidden = false; $('pf-link').hidden = true; $('yt-err').textContent = ''; }
  function openYtPanel() {
    showPfPick();
    $('yt-stop').hidden = !(yt.active || embedSrc);
    $('ytmodal').hidden = false;
  }
  Array.prototype.forEach.call(document.querySelectorAll('#pf-pick [data-pf]'), function (b) {
    b.addEventListener('click', function () {
      selPf = b.getAttribute('data-pf');
      $('pf-name').textContent = PF_NAME[selPf];
      var ul = document.querySelector('label[for="yt-url"]');
      if (ul) { var uk = selPf === 'spotify' ? 'r_url_spot' : 'r_url'; ul.setAttribute('data-i18n', uk); ul.textContent = tr(uk); }
      if ($('spot-acct')) { $('spot-acct').hidden = selPf !== 'spotify'; if (selPf === 'spotify') spotShowState(); }
      if ($('yt-audio-opt')) { $('yt-audio-opt').hidden = selPf !== 'youtube'; }
      $('yt-url').placeholder = PF_HINT[selPf];
      $('yt-url').value = '';
      $('yt-err').textContent = '';
      $('pf-pick').hidden = true; $('pf-link').hidden = false;
      $('yt-url').focus();
    });
  });
  $('pf-back').addEventListener('click', showPfPick);
  // ---------- Twitch : streameurs récents (nom et photo viennent du Worker, sans clé secrète sur le site) ----------
  var TW_WORKER = 'https://twitch-profile.toumiachraf9.workers.dev';   // adresse du Worker « twitch-profile » : à remplacer après déploiement
  function twLoginOf(u) { var m = /^https?:\/\/(?:www\.|m\.)?twitch\.tv\/([A-Za-z0-9_]{3,25})(?:[\/?#]|$)/i.exec(u || ''); return m ? m[1].toLowerCase() : ''; }
  function twStored() { try { return JSON.parse(localStorage.getItem('a2g-tw') || '[]'); } catch (e) { return []; } }
  function twSave(list) { try { localStorage.setItem('a2g-tw', JSON.stringify(list.slice(0, 4))); } catch (e) {} }
  function twRender() {
    var box = $('tw-recent'), lbl = $('tw-recent-lbl'); if (!box) return;
    var list = twStored(); box.textContent = '';
    box.hidden = !list.length; if (lbl) lbl.hidden = !list.length;
    list.forEach(function (x) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'twchip';
      var im = document.createElement('img'); im.alt = ''; im.src = x.avatar || 'assets/icon-05-2d954c88.png';
      var nm = document.createElement('span'); nm.textContent = x.name || x.login;
      b.appendChild(im); b.appendChild(nm);
      b.addEventListener('click', function () { $('yt-url').value = 'https://www.twitch.tv/' + x.login; $('yt-go').click(); });
      box.appendChild(b);
    });
  }
  function twRemember(login) {
    var list = twStored().filter(function (x) { return x.login !== login; });
    list.unshift({ login: login, name: login, avatar: '' });
    twSave(list); twRender();
    if (!TW_WORKER || TW_WORKER.indexOf('VOTRE') === 0) return;
    fetch(TW_WORKER + '/?login=' + encodeURIComponent(login)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.name) return;
      twSave(twStored().map(function (x) { return x.login === login ? { login: login, name: d.name, avatar: d.avatar || '' } : x; }));
      twRender();
    }).catch(function () {});
  }
  $('yt-go').addEventListener('click', function () { if (selPf === 'twitch') { var l = twLoginOf($('yt-url').value); if (l) twRemember(l); } });
  twRender();
  function closeYtPanel() { $('ytmodal').hidden = true; }
  function submitYt() {
    var raw = $('yt-url').value, want = selPf;
    var audioOnly = want === 'youtube' && !!($('yt-audio-chk') && $('yt-audio-chk').checked);
    var p = (!want || want === 'youtube') ? parseYt(raw) : null;
    if (!p) {
      if (want === 'spotify') {
        var su = spotUri(raw);
        if (!su) { $('yt-err').textContent = tr('sp_bad_link'); return; }
        closeYtPanel(); $('yt-url').value = '';
        startSpot(su);
        broadcast({ t: 'spot', uri: su, name: myName });
        addMsg('', tr('sp_opened'), 'sys');
        return;
      }
      var e = want === 'youtube' ? null : parseEmbed(raw);
      if (!e || (want && e.label !== PF_NAME[want])) {
        if (want === 'facebook' && /facebook\.com\/share\//.test(raw)) { $('yt-err').textContent = "Les liens « Partager » de Facebook ne marchent pas. Sur téléphone, ouvre ce lien dans Chrome ou Safari (pas dans l'appli Facebook) : il redirige vers la vraie adresse, que tu copies depuis la barre d'adresse (celle qui contient /reel/ ou /watch)."; return; }
        $('yt-err').textContent = want ? tf('m_notpf', { p: PF_NAME[want] }) : tx('q_bad_link');
        return;
      }
      closeYtPanel(); $('yt-url').value = '';
      startEmbed(e.src, e.label, true);
      broadcast({ t: 'embed', src: e.src, label: e.label, name: myName });
      addMsg('', tf('m_pfopen', { p: e.label }), 'sys');
      return;
    }
    closeYtPanel(); $('yt-url').value = '';
    startYT(p.id, p.start, true, { playing: true, time: p.start || 0 }, audioOnly);   // « Lire » lance la lecture tout de suite
    broadcast({ t: 'yt', id: p.id, start: p.start, name: myName, audio: audioOnly });
    addMsg('', tx('m_ytopen_me'), 'sys');
  }
  $('btn-yt').addEventListener('click', openYtPanel);
  Array.prototype.forEach.call(document.querySelectorAll('[data-quick]'), function (b) {
    b.addEventListener('click', function () {
      openYtPanel();
      var t = document.querySelector('#pf-pick [data-pf="' + b.getAttribute('data-quick') + '"]');
      if (t) t.click();
    });
  });
  $('yt-cancel').addEventListener('click', closeYtPanel);
  $('yt-go').addEventListener('click', submitYt);
  $('yt-url').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); submitYt(); } });
  $('yt-stop').addEventListener('click', function () {
    closeYtPanel(); stopYT(true);
    if (embedSrc) { stopEmbed(true); broadcast({ t: 'embedstop' }); }
    else broadcast({ t: 'ytstop', name: myName });
    addMsg('', tx('m_ytstop_me'), 'sys');
  });
  $('ytmodal').addEventListener('click', function (e) { if (e.target === this) closeYtPanel(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('ytmodal').hidden) closeYtPanel(); });

  /* ---------- sous-titres ---------- */
  function applySubs(raw) {
    subsText = raw;
    var vtt = 'WEBVTT\n\n' + raw.replace(/\r/g, '').replace(/^﻿/, '').replace(/^WEBVTT[^\n]*\n/, '').replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
    var url = URL.createObjectURL(new Blob([vtt], { type: 'text/vtt' }));
    Array.prototype.forEach.call(video.querySelectorAll('track'), function (t) { t.remove(); });
    var tr = document.createElement('track');
    tr.kind = 'subtitles'; tr.label = 'Sous-titres'; tr.default = true; tr.src = url;
    video.appendChild(tr);
    setTimeout(function () { if (video.textTracks[0]) video.textTracks[0].mode = 'showing'; }, 150);
  }
  function loadSubs(f) {
    if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      applySubs(String(r.result));
      broadcast({ t: 'subs', text: subsText });
      addMsg('', tx('m_subs'), 'sys');
    };
    r.readAsText(f);
  }

  /* ---------- accueil : prénom, création, invitation ---------- */
  function readName() {
    var n = $('name').value.trim();
    if (!n) {
      $('home-error').textContent = tr('err_name');
      $('name').focus();
      return null;
    }
    try { localStorage.setItem('cad-name', n); } catch (e) {}
    $('home-error').textContent = '';
    return n;
  }
  function lastJoinCode() {
    try { var c = (localStorage.getItem('a2g-last-join') || '').toUpperCase(); return /^[A-Z0-9]{6}$/.test(c) ? c : ''; } catch (e) { return ''; }
  }
  function backBtns() { return document.querySelectorAll('.choose-back'); }
  function showCards(which) {                 // affiche seulement la carte choisie (créer ou rejoindre)
    $('chooser').hidden = true;
    $('cards').hidden = false;
    backBtns().forEach(function (b) { b.hidden = false; });
    $('card-create').hidden = which !== 'create';
    $('card-join').hidden = which !== 'join';
    $('home-error').textContent = '';
  }
  function showChooser() {                   // retour au choix initial : codes cachés
    $('chooser').hidden = false;
    $('choose-load').hidden = true;
    $('cards').hidden = true;
    backBtns().forEach(function (b) { b.hidden = true; });
    $('home-error').textContent = '';
  }
  function enterInviteMode(id, code) {
    inviteMode = true;
    $('room-id').value = fmtId(id);
    $('code').value = code;
    showCards('join');
    backBtns().forEach(function (b) { b.hidden = true; });
    $('field-id').hidden = true;
    $('field-code').hidden = true;
    $('invite').hidden = false;
    if ($('lede')) $('lede').hidden = true;
    $('invite-code').textContent = fmtId(id) + ' · ' + code;
    $('btn-join').textContent = tx('inv_enter');
    $('join-title').textContent = tx('inv_title');
    $('name-label').textContent = tx('inv_name');
  }
  function exitInviteMode() {
    inviteMode = false;
    showCards('create');
    $('field-code').hidden = false;
    $('field-id').hidden = false;
    $('invite').hidden = true;
    if ($('lede')) $('lede').hidden = false;
    $('btn-join').textContent = tx('join_btn');
    $('join-title').textContent = tx('join_h');
    $('name-label').textContent = tx('name');
    $('room-id').value = fmtId(lastJoinId());
    $('code').value = lastJoinCode();
    try { window.history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  }

  /* ---------- salle ---------- */
  function backHome(msg) {
    enterTok++;                                          // annule une entrée encore en attente (code refusé)
    setBusy(false);
    try { sessionStorage.removeItem('a2g-session'); } catch (e) {}
    holdScreen(false);
    try { peer && peer.destroy(); } catch (e) {}
    conns = []; peer = null;
    document.body.classList.remove('in-room');
    $('room').hidden = true; $('home').hidden = false;
    GAME = null;
    $('home-error').textContent = msg || '';
    renderHistory();
  }
  var roomPushed = false;
  function enterRoom() {
    saveSession();
    try { saveHistory(roomId); } catch (e) {}
    holdScreen(true);
    // flèche « retour » du navigateur : dans la salle, elle fait la même chose que « Quitter » (retour à l'accueil)
    try { if (!roomPushed) { window.history.pushState({ a2gRoom: 1 }, ''); roomPushed = true; } } catch (e) {}
    $('btn-queue').hidden = true;    // la file se trouve maintenant dans le lecteur
    if (!isHost) { queue = []; $('qpanel').hidden = true; } else renderQueue();
    $('home').hidden = true; $('room').hidden = false;
    document.body.classList.add('in-room');
    $('room-code').textContent = roomCode;
    $('room-id-show').textContent = fmtId(roomId);
    if (!isHost) guestWelcome();
    warmYt();
    updateStatus();
  }
  /* invité : ID et code aussi dans le chat, avec les mêmes boutons de copie que pour l'hôte */
  function guestWelcome() {
    addMsg('', tx('m_joined'), 'sys');
    var m = $('msgs').lastChild; if (!m) return;
    var info = document.createElement('div'); info.className = 'rm-info';
    [[tx('lbl_id'), fmtId(roomId), tx('pin_copy_id')], [tx('lbl_code'), roomCode, tx('pin_copy_code')]].forEach(function (x) {
      var r = document.createElement('div'); r.className = 'rm-info-row';
      var l = document.createElement('span'); l.textContent = x[0];
      var v = document.createElement('b'); v.textContent = x[1];
      var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'pincp'; cb.title = x[2]; cb.setAttribute('aria-label', x[2]);
      cb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
      cb.addEventListener('click', function () { copyText(x[1], cb); });
      r.appendChild(l); r.appendChild(v); r.appendChild(cb); info.appendChild(r);
    });
    m.appendChild(info);
  }
  /* code de salle inchangé : option « Garder toujours le même code », mémorisée sur cet appareil */
  var roomFixed = false, fixedTries = 0;
  function savedCode() {
    try { var c = localStorage.getItem('a2g-code') || ''; return /^[A-Z0-9]{6}$/.test(c) ? c : ''; } catch (e) { return ''; }
  }
  function saveCode(c) { try { localStorage.setItem('a2g-code', c); } catch (e) {} }
  function syncFixedUi() {
    var on = $('fixed-code').checked;
    try { localStorage.setItem('a2g-fixed', on ? '1' : '0'); } catch (e) {}
    // la case « Ton code » est toujours visible, avec l'ID de la salle : code gardé si l'option est cochée, sinon code aléatoire
    var cur = cleanCode($('fixed-val').value);
    if (on) { var c = savedCode(); if (!c) { c = cur.length === 6 ? cur : genCode(); saveCode(c); } $('fixed-val').value = c; }
    else if (cur.length !== 6) $('fixed-val').value = genCode();
    $('fixed-info').hidden = false;
  }
  function cleanCode(v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); }
  /* ---------- ID de salle (style TeamViewer) : 9 chiffres, attribué à cet appareil et gardé ---------- */
  var devTries = 0;
  function newDevId() { return String(100000000 + Math.floor(Math.random() * 900000000)); }
  function setNewDev() {
    myDev = newDevId();
    try { localStorage.setItem('a2g-devid', myDev); } catch (e) {}
    $('dev-id').textContent = fmtId(myDev);
  }
  function loadDev() {
    var d = '';
    try { d = localStorage.getItem('a2g-devid') || ''; } catch (e) {}
    if (/^[1-9][0-9]{8}$/.test(d)) { myDev = d; $('dev-id').textContent = fmtId(myDev); }
    else setNewDev();
  }
  // salles récentes : seulement l'ID est gardé ; le code d'accès est toujours demandé
  function readHistory() { try { return JSON.parse(localStorage.getItem('a2g-history') || '[]'); } catch (e) { return []; } }
  function saveHistory(id) {
    if (!id) return;
    var h = readHistory().filter(function (x) { return String(x) !== String(id); });
    h.unshift(String(id));
    try { localStorage.setItem('a2g-history', JSON.stringify(h.slice(0, 2))); } catch (e) {}
  }
  function renderHistory() {
    var box = $('hist'), list = $('hist-list'); if (!box || !list) return;
    var h = readHistory().slice(0, 2); list.textContent = ''; box.hidden = !h.length;   // seulement les 2 dernières salles
    h.forEach(function (id) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn small'; b.textContent = fmtId(id);
      b.addEventListener('click', function () { $('room-id').value = fmtId(id); $('home-error').textContent = ''; $('code').focus(); });
      list.appendChild(b);
    });
  }
  renderHistory();
  function fmtId(id) { return String(id || '').replace(/(\d{3})(?=\d)/g, '$1 '); }
  function cleanId(v) { return String(v || '').replace(/\D/g, '').slice(0, 9); }
  function lastJoinId() {
    try { var c = localStorage.getItem('a2g-last-id') || ''; return /^[1-9][0-9]{8}$/.test(c) ? c : ''; } catch (e) { return ''; }
  }
  /* ---------- session : le salon reste ouvert après actualisation ---------- */
  function saveSession() {
    try { sessionStorage.setItem('a2g-session', JSON.stringify({ host: isHost, id: roomId, code: roomCode, name: myName })); } catch (e) {}
  }
  function readSession() {
    try { localStorage.removeItem('a2g-session'); } catch (e) {}   // ancienne version : ne doit plus rouvrir une salle
    try {
      var x = JSON.parse(sessionStorage.getItem('a2g-session') || 'null');
      return (x && /^[1-9][0-9]{8}$/.test(x.id) && /^[A-Z0-9]{6}$/.test(x.code)) ? x : null;
    } catch (e) { return null; }
  }
  function restoreSession(x) {
    myName = x.name || 'Moi';
    $('name').value = myName;
    if (x.host) {                                  // hôte : on reprend le même ID et le même code
      isHost = true; roomMode = savedMode(); roomId = x.id; roomCode = x.code; devTries = 0;
      openHost();
    } else {                                       // ami : on se reconnecte à la salle ; l'hôte peut être absent un moment
      joinRoom(x.id, x.code);
      joinedOnce = true;
    }
  }
  /* ---------- mode d'envoi : demandé à chaque envoi de vidéo, mémorisé ---------- */
  function savedMode() { try { return localStorage.getItem('a2g-mode') === 'file' ? 'file' : 'stream'; } catch (e) { return 'stream'; } }
  function openModePicker() {
    var cur = savedMode();
    Array.prototype.forEach.call(document.querySelectorAll('input[name="mode-send"]'), function (r) { r.checked = (r.value === cur); });
    $('mode-modal').hidden = false;
    setTimeout(function () { $('mode-ok').focus(); }, 30);
  }
  function closeModePicker() { $('mode-modal').hidden = true; }

  function openHost() {
    setTimeout(updateScreenBtn, 0);
    startPeer(peerId(roomId), function () {
      enterRoom();
      addMsg('', tf('m_created2', { id: fmtId(roomId), code: roomCode }), 'sys');
      // message d'accueil : ID et code en carte, avec un bouton de copie à côté de chacun
      (function () {
        var m = $('msgs').lastChild; if (!m) return;
        m.textContent = tx('m_created');
        var info = document.createElement('div'); info.className = 'rm-info';
        [[tx('lbl_id'), fmtId(roomId), tx('pin_copy_id')], [tx('lbl_code'), roomCode, tx('pin_copy_code')]].forEach(function (x) {
          var r = document.createElement('div'); r.className = 'rm-info-row';
          var l = document.createElement('span'); l.textContent = x[0];
          var v = document.createElement('b'); v.textContent = x[1];
          var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'pincp'; cb.title = x[2]; cb.setAttribute('aria-label', x[2]);
          cb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
          cb.addEventListener('click', function () { copyText(x[1], cb); });
          r.appendChild(l); r.appendChild(v); r.appendChild(cb); info.appendChild(r);
        });
        m.appendChild(info);
      })();
    });
  }
  function createRoom() {
    var fixed = $('fixed-code').checked;
    var typed = cleanCode($('fixed-val').value);
    $('fixed-val').value = typed;                  // le code affiché dans la case est celui de la salle : 6 caractères
    if (typed.length !== 6) { $('home-error').textContent = tx('m_code6b'); $('fixed-val').focus(); return; }
    isHost = true; roomMode = savedMode(); roomFixed = fixed; devTries = 0;
    roomCode = typed;
    if (fixed) saveCode(roomCode);
    roomId = myDev;
    openHost();
  }
  // même Wi-Fi : la liaison directe peut être bloquée par le routeur. Si la connexion ne s'ouvre pas,
  // on refait une fois la tentative en passant par le relais (accessible depuis le réseau local aussi).
  var relayOnly = false, joinTry = 0;
  function joinRoom(id, code) {
    isHost = false; roomId = id; roomCode = code; roomMode = 'stream';
    joinedOnce = false; noReconnect = false; lastTry = Date.now();
    teardownRx(); pvReset();
    var myTry = ++joinTry;
    startPeer(null, function () {
      enterRoom();
      var jc = peer.connect(peerId(roomId), { reliable: true });
      setupConn(jc);
      setTimeout(function () {
        if (myTry !== joinTry || jc.open || isHost) return;
        if (!relayOnly) {
          relayOnly = true;
          try { peer.destroy(); } catch (e) {}
          peer = null;
          joinRoom(id, code);
        } else {
          sysOnce('join-fail', tx('m_joinfail'), 60000);
        }
      }, 10000);
    });
  }

  /* ---------- plein écran (vidéo + chat) ---------- */
  function isFs() { return document.fullscreenElement === layout || document.webkitFullscreenElement === layout || pseudoFs; }
  // téléphone : en plein écran, l'écran passe en paysage tout seul (Android/Chrome). Sur iPhone, le CSS fait pivoter la salle.
  // Un seul mécanisme à la fois, pour éviter que la vidéo pivote puis revienne :
  // 1) on demande le verrouillage en paysage au système ; 2) seulement si l'écran reste en portrait après cela, on fait pivoter la salle avec le CSS (classe « rot »).
  var fsWas = false, orient = { want: false, settled: false, locked: false, tm: null };
  function devicePortrait() {
    try { var ty = screen.orientation && screen.orientation.type; if (ty) return ty.indexOf('portrait') === 0; } catch (e) {}
    return window.innerHeight > window.innerWidth;
  }
  function applyRot() {
    layout.classList.toggle('rot', !!(orient.want && orient.settled && pseudoFs && devicePortrait()));
  }
  // la salle ne pivote en paysage que si la vidéo est en paysage (largeur ≥ hauteur) ; une vidéo verticale reste en portrait
  function videoLandscape() {
    if (yt.active) return true;
    if (hasVideo && video.videoWidth && video.videoHeight) return video.videoWidth >= video.videoHeight;
    return true;
  }
  // si les dimensions de la vidéo ne sont connues qu'après coup (ou si la vidéo change), on réévalue en plein écran
  video.addEventListener('loadedmetadata', function () {
    /* pas de rotation en plein écran avec chat */
  });
  function setLandscape(on) {
    on = on && videoLandscape();
    clearTimeout(orient.tm);
    orient.want = on; orient.settled = false;
    if (!on) {
      if (orient.locked) { try { screen.orientation.unlock(); } catch (e) {} orient.locked = false; }
      applyRot(); return;
    }
    function settle() {
      orient.settled = true;
      // plein écran réel mais l'écran est resté en portrait : on passe en plein écran simulé et on pivote avec le CSS
      if (orient.want && devicePortrait() && !pseudoFs && isFs()) {
        pseudoFs = true;
        try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {}
        syncFs();
      }
      applyRot();
    }
    function finish(ok, delay) { orient.locked = !!ok; orient.tm = setTimeout(settle, delay); }
    var p = null;
    try {
      if (window.matchMedia('(pointer: coarse)').matches && screen.orientation && screen.orientation.lock) p = screen.orientation.lock('landscape');
    } catch (e) { p = null; }
    if (p && p.then) p.then(function () { finish(true, 700); }, function () { finish(false, 0); });   // 700 ms : le temps que l'écran pivote vraiment
    else finish(false, 0);
  }
  window.addEventListener('resize', applyRot);
  window.addEventListener('orientationchange', function () { setTimeout(applyRot, 200); });
  /* menu du haut (plein écran + chat) : s'affiche à l'entrée, se range derrière la flèche après quelques secondes, et s'ouvre à la demande */
  var fsHideTm = null;
  function armFsHide(ms) {
    return;   // plus de rangement par minuterie : c'est la barre de lecture qui décide
    clearTimeout(fsHideTm);
    fsHideTm = setTimeout(function () {
      if (!isFs()) return;
      if ($('sizebar').classList.contains('open')) { armFsHide(2500); return; }   // le panneau Taille est ouvert : on ne range pas le menu
      fsMenu(false);
    }, ms || 4000);
  }
  function fsMenu(open) {
    clearTimeout(fsHideTm);
    $('fsbar').classList.toggle('hide', !open);
    $('fs-tab').setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  // icônes du haut (cinéma) : elles apparaissent et disparaissent exactement comme la barre de lecture
  function fsSyncBar() {
    if (!isFs()) return;
    var open = vp.classList.contains('show') || $('sizebar').classList.contains('open');
    $('fsbar').classList.toggle('hide', !open);
  }
  function syncFs() {
    var on = isFs();
    // plein écran avec chat (bouton du dessous) : l'écran ne pivote jamais, la vidéo garde son orientation
    if (on !== fsWas) { fsWas = on; setLandscape(false); if (on) { fsMenu(true); vpShow(); } else { clearTimeout(fsHideTm); $('fsbar').classList.remove('hide'); layout.classList.add('fs-out'); setTimeout(function () { layout.classList.remove('fs-out'); }, 600); } }
    layout.classList.toggle('fs', on);
    layout.classList.toggle('pfs', pseudoFs);
    vp.classList.toggle('is-cin', on); $('vp-cin').setAttribute('aria-pressed', on ? 'true' : 'false');
    applyRot();
    if ($('btn-full')) $('btn-full').textContent = on ? tx('r_exitfull') : tx('r_full');
    // le panneau taille/zoom est déplacé dans la scène en plein écran, puis remis à sa place
    var sb = $('sizebar'), fm = $('fsmenu');
    if (on && sb.parentNode !== fm) { fm.appendChild(sb); sb.classList.add('fs-panel'); }
    else if (!on && sb.parentNode === fm) { sb.classList.remove('fs-panel', 'open'); layout.querySelector('.stage-col').appendChild(sb); }
  }
  function toggleFs() {
    if (isFs()) {
      if (pseudoFs) { pseudoFs = false; syncFs(); }
      else (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      return;
    }
    var req = layout.requestFullscreen || layout.webkitRequestFullscreen;
    if (req) {
      var p;
      try { p = req.call(layout); } catch (e) { pseudoFs = true; syncFs(); return; }
      if (p && p.catch) p.catch(function () { pseudoFs = true; syncFs(); });
    } else {
      pseudoFs = true; syncFs();        // iPhone : plein écran simulé, le chat reste visible
    }
  }
  document.addEventListener('fullscreenchange', syncFs);
  document.addEventListener('webkitfullscreenchange', syncFs);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pseudoFs) { pseudoFs = false; syncFs(); } });
  function toggleChat() {
    var hide = layout.classList.toggle('nochat');
    $('btn-chat').textContent = hide ? 'Afficher le chat' : 'Masquer le chat';
  }

  /* ---------- taille de la zone de chat ---------- */
  // taille par défaut : « Très grand » (3) sur téléphone, « Moyen » (1) sur ordinateur. Clé v2 : seul un choix fait volontairement est mémorisé
  var CHAT_SIZES = ['Petit', 'Moyen', 'Grand', 'Très grand'];
  var phoneMq = window.matchMedia ? window.matchMedia('(max-width: 860px), (pointer: coarse) and (max-height: 520px)') : { matches: false };
  function defaultChatLvl() { return phoneMq.matches ? 3 : 1; }
  var chatLvl = defaultChatLvl(), chatSaved = false;
  try { var sv = parseInt(localStorage.getItem('samaraf-chatsize-v2'), 10); if (sv >= 0 && sv < CHAT_SIZES.length) { chatLvl = sv; chatSaved = true; } } catch (e) {}
  function setChatLvl(n, save) {
    chatLvl = n;
    layout.setAttribute('data-chat', String(n));
    $('chatsize').value = String(n);
    if (save) { chatSaved = true; try { localStorage.setItem('samaraf-chatsize-v2', String(n)); } catch (e) {} }
    if (window.fitSrcGrid) window.fitSrcGrid();
  }
  setChatLvl(chatLvl, false);
  // sans choix de ta part, la taille suit l'appareil (ex. rotation d'un téléphone, fenêtre redimensionnée)
  if (phoneMq.addEventListener) phoneMq.addEventListener('change', function () { if (!chatSaved) setChatLvl(defaultChatLvl(), false); });
  $('chatsize').addEventListener('change', function (e) {
    if (layout.classList.contains('nochat')) toggleChat();                 // chat masqué : choisir une taille le réaffiche
    setChatLvl(parseInt(e.target.value, 10), true);
  });

  /* ---------- écran « Choisis ta source » : les icônes s'adaptent à la zone vidéo (mobile) ---------- */
  (function () {
    var drop = $('drop'), inner = drop.querySelector('.drop-inner'), grid = drop.querySelector('.srcgrid'), raf = 0;
    var mq = window.matchMedia ? window.matchMedia('(max-width: 860px)') : { matches: false };
    function reset() { drop.classList.remove('fit', 'nolbl', 'notitle'); drop.style.removeProperty('--ico'); drop.style.removeProperty('--cols'); drop.style.removeProperty('--gy'); }
    function visibleH(el) { return (el && !el.hidden && el.offsetParent !== null) ? el.offsetHeight : 0; }
    function compute() {
      raf = 0;
      if (drop.hidden || !grid || !mq.matches) { reset(); return; }
      var tiles = Array.prototype.filter.call(grid.children, function (t) { return !t.hidden; }).length;
      if (!tiles) return;
      var W = drop.clientWidth - 24, H = drop.clientHeight - 16;
      if (W <= 0 || H <= 0) return;
      var title = $('drop-title'), titleH = visibleH(title) || 24, gap = 8;
      var others = 0;                                       // texte, barre de progression… hors titre et grille
      Array.prototype.forEach.call(inner.children, function (c) { if (c !== grid && c !== title) { var h = visibleH(c); if (h) others += h + gap; } });
      var GX = 6, GY = 8, best = null;
      function search(withTitle, withLabel) {
        var avail = H - others - (withTitle ? titleH + gap : 0), lblH = withLabel ? 18 : 0, list = [], top = 0;
        for (var c = 2; c <= Math.min(tiles, 8); c++) {
          var r = Math.ceil(tiles / c), tw = (W - (c - 1) * GX) / c;
          var sz = Math.min(tw - 4, 56, (avail - (r - 1) * GY) / r - lblH);
          list.push({ s: sz, c: c, fill: (tiles - (r - 1) * c) / c });
          if (sz > top) top = sz;
        }
        // parmi les tailles quasi égales à la meilleure : la dernière ligne la plus remplie, puis le plus de colonnes
        var res = null;
        list.forEach(function (x) {
          if (x.s < top - 2) return;
          if (!res || x.fill > res.fill + 0.01 || (Math.abs(x.fill - res.fill) <= 0.01 && x.c > res.c)) res = x;
        });
        return res;
      }
      var opts = [[true, true], [false, true], [false, false]];   // d'abord tout garder, puis sans titre, puis sans noms
      for (var i = 0; i < opts.length; i++) {
        var r = search(opts[i][0], opts[i][1]);
        if (r && (r.s >= (i === 2 ? 20 : 34) || i === 2)) { best = { s: r.s, c: r.c, t: opts[i][0], l: opts[i][1] }; break; }
      }
      if (!best) return;
      drop.classList.add('fit');
      drop.classList.toggle('notitle', !best.t);
      drop.classList.toggle('nolbl', !best.l);
      drop.style.setProperty('--ico', Math.max(18, Math.floor(best.s)) + 'px');
      drop.style.setProperty('--cols', String(best.c));
      drop.style.setProperty('--gy', GY + 'px');
    }
    window.fitSrcGrid = function () { if (!raf) raf = requestAnimationFrame(compute); };
    if (window.ResizeObserver) new ResizeObserver(window.fitSrcGrid).observe(drop);
    if (window.MutationObserver) {
      new MutationObserver(window.fitSrcGrid).observe(inner, { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true });
    }
    window.addEventListener('resize', window.fitSrcGrid);
    window.addEventListener('orientationchange', window.fitSrcGrid);
    if (mq.addEventListener) mq.addEventListener('change', window.fitSrcGrid);
    window.fitSrcGrid();
  })();

  /* ---------- interface ---------- */
  /* ---------- page d'accueil : retour visuel, clavier ---------- */
  var busyTm = null, busyAt = 0, busyTimers = [], busyTotal = 0, busyNow = false;
  // étapes du message pendant le chargement : (clé de texte, délai avant la suivante en ms)
  var BUSY_STEPS = {
    create: [['conn_1', 400], ['conn_2', 350], ['create_wait', 800], ['conn_done', 450]],   // total ≈ 2 s, création la plus longue
    join:   [['conn_1', 500], ['conn_2', 400], ['conn_3', 600], ['conn_done', 500]]        // total ≈ 2 s
  };
  function setBusy(on, mode) {
    busyAt = on ? Date.now() : busyAt; busyNow = !!on;
    var T = I18N[curLang] || I18N.fr;
    busyTimers.forEach(function (t) { clearTimeout(t); }); busyTimers = [];
    clearTimeout(busyTm);
    var active = on ? (mode === 'join' ? 'btn-join' : 'btn-create') : null;
    ['btn-create', 'btn-join'].forEach(function (id) {
      var b = $(id); if (!b) return;
      if (!on) {                                            // retour à la normale
        b.classList.remove('dimmed', 'busy'); b.disabled = false;
        if (b.dataset.orig) { b.textContent = b.dataset.orig; delete b.dataset.orig; }
        return;
      }
      if (id === active) {                                  // le bouton cliqué : texte qui change pendant le chargement
        if (!b.dataset.orig) b.dataset.orig = b.textContent;
        b.disabled = true; b.classList.add('busy');
        var steps = BUSY_STEPS[mode === 'join' ? 'join' : 'create'], acc = 0;
        b.textContent = T[steps[0][0]] || b.textContent;
        for (var i = 1; i < steps.length; i++) {
          acc += steps[i - 1][1];
          (function (st, at) {
            busyTimers.push(setTimeout(function () { b.textContent = T[st[0]] || b.textContent; }, at));
          })(steps[i], acc);
        }
      } else {                                              // l'autre bouton : assombri, non cliquable
        b.classList.add('dimmed'); b.disabled = true;
      }
    });
    if (on) {
      // la salle ne s'ouvre qu'une fois la séquence de messages entièrement affichée
      busyTotal = BUSY_STEPS[mode === 'join' ? 'join' : 'create'].reduce(function (a, st) { return a + st[1]; }, 0);
      busyTm = setTimeout(function () { setBusy(false); }, 25000);
    }
  }
  if (window.matchMedia && matchMedia('(pointer: fine)').matches) setTimeout(function () { $('name').focus(); }, 300);
  $('name').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ($('room-id').value.trim() ? $('code') : $('room-id')).focus(); } });
  $('room-id').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('code').focus(); } });
  $('code').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('btn-join').click(); } });

  $('btn-create').addEventListener('click', function () {
    if (busyNow) return;
    var n = readName(); if (!n) return;
    myName = n; setBusy(true, 'create'); createRoom();
  });
  $('btn-join').addEventListener('click', function () {
    if (busyNow) return;
    var n = readName(); if (!n) return;
    var id = cleanId($('room-id').value);
    if (id.length !== 9) { $('home-error').textContent = tx('m_id9'); $('room-id').focus(); return; }
    var code = cleanCode($('code').value);
    if (code.length !== 6) { $('home-error').textContent = tx('m_code6'); $('code').focus(); return; }
    $('room-id').value = fmtId(id); $('code').value = code;
    myName = n; setBusy(true, 'join'); joinRoom(id, code);
  });
  $('invite-own').addEventListener('click', exitInviteMode);
  var chooseBusy = false;
  function fadeOut(el, ms, next) {           // sortie animée, puis on cache l'élément et on enchaîne
    el.classList.add('ch-out');
    setTimeout(function () { el.classList.remove('ch-out'); el.hidden = true; next(); }, ms);
  }
  function chooseWithLoad(which) {           // le bouton cliqué charge sur place, l'autre s'assombrit ; ensuite la carte s'affiche
    if (chooseBusy) return;
    chooseBusy = true;
    var on = $(which === 'create' ? 'choose-create' : 'choose-join');
    var other = $(which === 'create' ? 'choose-join' : 'choose-create');
    on.dataset.orig = on.textContent;
    on.textContent = 'Chargement…';
    on.classList.add('busy'); on.disabled = true;
    other.classList.add('dimmed'); other.disabled = true;
    setTimeout(function () {
      on.classList.remove('busy'); on.disabled = false;
      on.textContent = on.dataset.orig; delete on.dataset.orig;
      other.classList.remove('dimmed'); other.disabled = false;
      fadeOut($('chooser'), 200, function () {
        chooseBusy = false;
        showCards(which);
      });
    }, 500);
  }
  function backWithLoad(back) {              // la flèche cliquée charge sur place, puis la carte s'efface et le choix revient
    if (chooseBusy) return;
    chooseBusy = true;
    if (back) { back.classList.add('busy'); back.disabled = true; }
    setTimeout(function () {
      if (back) { back.classList.remove('busy'); back.disabled = false; }
      fadeOut($('cards'), 200, function () {
        chooseBusy = false;
        showChooser();
      });
    }, 500);
  }
  $('choose-create').addEventListener('click', function () { chooseWithLoad('create'); });
  $('choose-join').addEventListener('click', function () { chooseWithLoad('join'); });
  backBtns().forEach(function (b) { b.addEventListener('click', function () { backWithLoad(b); }); });
  try { $('fixed-code').checked = localStorage.getItem('a2g-fixed') === '1'; } catch (e) {}
  syncFixedUi();
  $('fixed-code').addEventListener('change', syncFixedUi);
  $('fixed-val').addEventListener('input', function (e) {
    var c = cleanCode(e.target.value); if (c !== e.target.value) e.target.value = c;
    if (c.length === 6 && $('fixed-code').checked) saveCode(c);
  });
  $('fixed-val').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btn-create').click(); });
  $('fixed-new').addEventListener('click', function () { var c = genCode(); if ($('fixed-code').checked) saveCode(c); $('fixed-val').value = c; });
  $('code').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btn-join').click(); });
  $('room-id').addEventListener('input', function (e) { e.target.value = fmtId(cleanId(e.target.value)); });
  $('room-id').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('code').focus(); });
  $('name').addEventListener('keydown', function (e) { if (e.key === 'Enter' && inviteMode) $('btn-join').click(); });
  $('btn-pick').addEventListener('click', openModePicker);
  $('btn-change').addEventListener('click', openModePicker);
  $('mode-ok').addEventListener('click', function () {
    var ch = document.querySelector('input[name="mode-send"]:checked');
    try { localStorage.setItem('a2g-mode', ch && ch.value === 'file' ? 'file' : 'stream'); } catch (e) {}
    closeModePicker();
    $('file').click();
  });
  $('mode-cancel').addEventListener('click', closeModePicker);
  $('mode-modal').addEventListener('click', function (e) { if (e.target === this) closeModePicker(); });
  $('btn-queue').addEventListener('click', toggleQueue);
  $('q-add').addEventListener('click', function () { $('qfile').click(); });
  $('q-close').addEventListener('click', function () { $('qpanel').hidden = true; });
  $('q-clear').addEventListener('click', function () { queue = []; renderQueue(); });
  $('qfile').addEventListener('change', function (e) { addToQueue(e.target.files); e.target.value = ''; });
  if ($('btn-sub')) $('btn-sub').addEventListener('click', function () { $('subfile').click(); });   // bouton Sous-titres retiré de la barre
  $('btn-sync').addEventListener('click', function () {
    if (yt.active) { ytEmit(); addMsg('', tx('m_possent'), 'sys'); return; }
    if (!hasVideo) return;
    applyingUntil = 0;
    emit(true);
    addMsg('', tx('m_possent'), 'sys');
  });
  $('file').addEventListener('change', function (e) { loadFile(e.target.files[0]); e.target.value = ''; });
  $('subfile').addEventListener('change', function (e) { loadSubs(e.target.files[0]); e.target.value = ''; });
  $('btn-tap').addEventListener('click', function () {
    markUser(); $('tap').hidden = true;
    if (yt.active) { if (yt.ready) { ytApplyUntil = Date.now() + 1500; try { yt.player.playVideo(); } catch (e) {} } return; }
    video.play().catch(function () {});
  });
  $('fit').addEventListener('change', function (e) { video.style.objectFit = e.target.value; });
  $('zoom').addEventListener('input', function (e) {
    video.style.transform = 'scale(' + (e.target.value / 100) + ')';
    $('yt').style.transform = video.style.transform;
    $('zoom-val').textContent = e.target.value + ' %';
  });
  $('zoom-val').addEventListener('dblclick', function () { $('zoom').value = 100; $('zoom').dispatchEvent(new Event('input')); });
  $('btn-chat').addEventListener('click', toggleChat);
  $('fs-size').addEventListener('click', function () { $('sizebar').classList.toggle('open'); vpShow(); fsSyncBar(); });
  $('fs-tab').addEventListener('click', function () { fsMenu($('fsbar').classList.contains('hide')); });
  // tant que l'utilisateur touche au menu, on repousse le rangement automatique
  ['pointerdown', 'pointermove', 'input', 'focusin'].forEach(function (ev) {
    $('fsmenu').addEventListener(ev, function () { vpShow(); });
  });

  $('btn-opts').addEventListener('click', function () { $('sizebar').classList.toggle('show'); });
  $('btn-copy').addEventListener('click', function () {
    // dans l'application Android, l'adresse interne n'est pas partageable : on copie seulement le code
    var inApp = location.hostname === 'appassets.androidplatform.net';
    var link = inApp ? fmtId(roomId) + ' ' + roomCode : location.href.split('#')[0] + '#' + roomId + '-' + roomCode, btn = $('btn-copy');
    function ok(t) { btn.textContent = t; setTimeout(function () { btn.textContent = tx('r_copy'); }, 1800); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(function () { ok(tx(inApp ? 'm_copied_code' : 'm_copied_link')); }, function () { ok(tf('m_idcode', { id: fmtId(roomId), code: roomCode })); });
    else ok(tf('m_idcode', { id: fmtId(roomId), code: roomCode }));
  });

  // ferme la salle et revient à l'accueil. notify : prévient les autres (l'hôte ferme le salon pour tout le monde)
  function closeRoom(msg, notify) {
    endScreenTracks();
    setTimeout(updateScreenBtn, 0);
    if (closing) return;
    closing = true;
    if (notify) conns.slice().forEach(function (c) { try { c.send({ t: isHost ? 'closed' : 'bye' }); } catch (e) {} });
    try { sessionStorage.removeItem('a2g-session'); } catch (e) {}
    try { if (msg) sessionStorage.setItem('a2g-notice', msg); } catch (e) {}
    if (notify) {
      // Quitter : la vidéo s'arrête et se vide dès que l'écran de déconnexion apparaît (comme Stop puis Clear)
      try { video.pause(); } catch (e) {}
      try { stopYT(true); stopEmbed(true); } catch (e) {}
      try { video.removeAttribute('src'); video.load(); } catch (e) {}
      document.body.classList.add('leaving'); $('leave-screen').hidden = false;
    }
    setTimeout(function () { location.replace(location.pathname + location.search); }, notify ? 1100 : 0);
  }
  // Quitter : demande d'abord confirmation
  $('btn-leave').addEventListener('click', function () { $('lconf').hidden = false; });
  $('lconf-no').addEventListener('click', function () { $('lconf').hidden = true; });
  $('lconf-yes').addEventListener('click', function () { $('lconf').hidden = true; closeRoom('', true); });
  // le salon reste ouvert même si l'ami part : il ne se ferme que par « Quitter » ou si l'hôte le ferme

  /* ---------- chat et emotes ---------- */
  var EMOTES = [
    { tab: '😀', list: ['😀','😂','🤣','😊','😍','😘','😎','🤩','😅','😉','🥹','😭','😢','😡','🤯','😱','🥶','🤔','🙄','😴','🤤','😏','🥳','😇'] },
    { tab: '👍', list: ['👍','👎','👏','🙌','🙏','💪','👀','🤝','✌️','🤞','👌','🤌','🫶','🤙','🖐️','☝️','🫡','🤦','🤷','🕺','💃','🙈','🙉','🙊'] },
    { tab: '❤️', list: ['❤️','🧡','💛','💚','💙','💜','🖤','💔','🔥','✨','💯','🎉','🎬','🍿','🥤','🍕','⭐','💀','👻','😈','🌹','☕','⚡','🚀'] }
  ];
  function showTab(i) {
    var tabs = $('ptabs').children;
    for (var k = 0; k < tabs.length; k++) tabs[k].classList.toggle('on', k === i);
    var grid = $('pgrid');
    grid.textContent = '';
    EMOTES[i].list.forEach(function (e) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = e; b.setAttribute('aria-label', e);
      b.addEventListener('click', function () { insertEmote(e); });
      grid.appendChild(b);
    });
  }
  function insertEmote(e) {
    var inp = $('msg'), s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, en = inp.selectionEnd == null ? s : inp.selectionEnd;
    inp.value = inp.value.slice(0, s) + e + inp.value.slice(en);
    var pos = s + e.length;
    inp.dispatchEvent(new Event('input'));
    if (!window.matchMedia('(pointer: coarse)').matches) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (x) {} }
  }
  EMOTES.forEach(function (g, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = g.tab;
    b.addEventListener('click', function () { showTab(i); });
    $('ptabs').appendChild(b);
  });
  showTab(0);
  function renderTyping() {
    var now = Date.now(), names = [];
    Object.keys(typers).forEach(function (k) { if (now - typers[k].at > 3000) delete typers[k]; else names.push(typers[k].name); });
    var t = '';
    if (names.length === 1) t = tf('m_typing1', { n: names[0] });
    else if (names.length === 2) t = tf('m_typing2', { a: names[0], b: names[1] });
    else if (names.length > 2) t = tx('m_typing_many');
    $('typing').textContent = t;
  }
  setInterval(renderTyping, 1000);
  var typeT = null;
  // bouton d'envoi réactif : allumé seulement s'il y a du texte, animé à l'envoi
  var sendBtn = $('send').querySelector('.send-ico');
  function syncSendBtn() {
    var has = !!$('msg').value.trim();
    $('send').classList.toggle('has-text', has);
    if (sendBtn) sendBtn.setAttribute('aria-disabled', has ? 'false' : 'true');
  }
  function sendFx(kind) {                                   // 'fly' = message parti, 'shake' = rien à envoyer / pas de lien
    if (!sendBtn) return;
    sendBtn.classList.remove('fly', 'shake'); void sendBtn.offsetWidth; sendBtn.classList.add(kind);
    setTimeout(function () { sendBtn.classList.remove(kind); }, 520);
  }
  if (sendBtn) sendBtn.addEventListener('mousedown', function (e) { e.preventDefault(); });   // le clavier reste ouvert quand on touche « envoyer »
  syncSendBtn();
  $('msg').addEventListener('input', syncSendBtn);
  $('msg').addEventListener('input', function () {
    var v = this.value.trim();
    clearTimeout(typeT);
    if (!v) { if (lastTypingSent) { lastTypingSent = 0; broadcast({ t: 'typing', cid: myCid, off: true }); } return; }
    typeT = setTimeout(function () {                 // « écrit… » seulement après 300 ms de frappe
      var now = Date.now();
      if (now - lastTypingSent > 2000) { lastTypingSent = now; broadcast({ t: 'typing', cid: myCid, name: myName }); }
    }, 300);
  });
  $('btn-emoji').addEventListener('click', function () { $('picker').hidden = !$('picker').hidden; });
  $('btn-photo').addEventListener('click', function () { $('photo').click(); });
  $('photo').addEventListener('change', function (e) {
    var f = e.target.files[0]; e.target.value = '';
    if (!f || !/^image\//.test(f.type)) return;
    if (!isHost && !openConns().length) { addMsg('', tx('m_nophoto'), 'sys'); return; }
    addMsg('', tx('m_photosend'), 'sys');
    var sendingEl = $('msgs').lastElementChild;
    var clearSending = function () {                 // le message « Envoi… » s'efface en fondu
      var el = sendingEl; sendingEl = null;
      if (!el) return;
      el.classList.add('msg-out');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); if (gcOpen) gcRebuild(); }, 220);
    };
    compressPhoto(f, function (data) {
      clearSending();
      if (!data) { addMsg('', tx('m_photofail'), 'sys'); return; }
      var mid = myCid + '-' + (++msgSeq) + '-' + Date.now().toString(36);
      seenMids[mid] = 1;
      var imgTs = Date.now();
      if (isHost) pushHistory(mid, myName, '', myCid, imgTs, data);
      addImgMsg(myName, data, 'me');
      broadcast({ t: 'img', name: myName, data: data, cid: myCid, mid: mid, ts: imgTs });
    });
  });
  $('send').addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = $('msg'), text = inp.value.trim();
    if (!text) { sendFx('shake'); return; }
    // invité sans lien avec l'hôte : le message ne partirait nulle part, on le dit au lieu de faire semblant
    if (!isHost && !openConns().length) {
      void 0;
      lastTry = 0; guestLink(); sendFx('shake');
      return;
    }
    var ts = Date.now();
    var mid = myCid + '-' + (++msgSeq) + '-' + Date.now().toString(36);
    seenMids[mid] = 1;
    if (isHost) pushHistory(mid, myName, text, myCid, ts);
    setTimeout(function () { addMsg(myName, text, 'me', ts); tagMsg(mid); }, 300);   // petit délai, comme un serveur qui traite le message
    broadcast({ t: 'chat', name: myName, text: text, cid: myCid, mid: mid, ts: ts });
    lastTypingSent = 0;
    inp.value = '';
    syncSendBtn(); sendFx('fly');
    $('picker').hidden = true;
  });

  var stage = $('stage');
  ['dragenter', 'dragover'].forEach(function (ev) { stage.addEventListener(ev, function (e) { e.preventDefault(); stage.classList.add('dragover'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { stage.addEventListener(ev, function (e) { e.preventDefault(); stage.classList.remove('dragover'); }); });
  stage.addEventListener('drop', function (e) {
    var f = e.dataTransfer && e.dataTransfer.files[0];
    if (f) loadFile(f);
  });

  if (window.__theme) window.__theme.bind(broadcast, openConns, function (t) { addMsg('', t, 'sys'); }, function () { return isHost; });

  /* ---------- clavier du téléphone ----------
     Deux cas :
     1) le clavier redimensionne la page (navigateur, ou appli en « adjustResize ») : la salle suit la hauteur visible ;
     2) le clavier se pose par-dessus sans rien redimensionner (WebView d'une appli) : on le détecte au focus du champ
        et on réserve en bas une hauteur égale à celle du clavier (mesurée si possible, sinon estimée). */
  (function () {
    var vv = window.visualViewport, root = document.documentElement.style;
    var baseH = window.innerHeight, focused = false, settled = false, vkH = 0, tSettle = null, tBlur = null, sawResize = false;
    function closeKb() {                                                   // le clavier est fermé : le champ perd le focus et la mise en page revient
      focused = false; settled = false; sawResize = false; vkH = 0;
      try { if (isText(document.activeElement)) document.activeElement.blur(); } catch (e) {}
      fit();
    }
    // PC (grand écran + souris) : pas de clavier virtuel, donc aucune hauteur n'est réservée et la salle ne rétrécit pas
    function isDesk() { try { return window.matchMedia('(min-width: 861px) and (pointer: fine)').matches; } catch (e) { return false; } }
    function isText(el) { return el && el.tagName === 'INPUT' && (el.type === 'text' || el.type === 'search' || el.type === 'url'); }
    function fit() {
      var h = vv ? vv.height : window.innerHeight, t = vv ? vv.offsetTop : 0;
      var zoomed = !!(vv && vv.scale > 1.05), cur = Math.min(window.innerHeight, h);
      if (!focused && !zoomed) baseH = Math.max(cur, 1);                  // hauteur sans clavier
      var resized = baseH - cur > 120, pad = 0;
      if (isDesk()) { resized = false; sawResize = false; }
      if (focused && resized) sawResize = true;
      else if (focused && sawResize && !resized) { closeKb(); return; }     // la page a retrouvé sa taille : clavier fermé (touche retour)
      if (!isDesk() && focused && settled && !zoomed && !resized) pad = vkH > 0 ? vkH : Math.round(baseH * 0.42);
      root.setProperty('--vvh', Math.round(h) + 'px');
      root.setProperty('--vvt', Math.round(t) + 'px');
      root.setProperty('--kbpad', pad + 'px');
      // plein écran réel : le clavier recouvre le bas de l'écran sans redimensionner la page → on mesure ce qu'il cache
      root.setProperty('--kbov', ((!isDesk() && !zoomed) ? Math.max(0, Math.round(window.innerHeight - h - t)) : 0) + 'px');
      var kb = !zoomed && (focused || resized);
      if (isDesk()) { root.setProperty('--vvh', '100dvh'); root.setProperty('--vvt', '0px'); kb = false; }
      if (kb && !document.body.classList.contains('kb') && isFs()) fsMenu(false);   // le clavier s'ouvre : le menu se range pour laisser la place
      document.body.classList.toggle('kb', kb);
      if (kb) { var m = $('msgs'); m.scrollTop = m.scrollHeight; }
    }
    document.addEventListener('focusin', function (e) {
      if (!isText(e.target)) return;
      clearTimeout(tBlur); clearTimeout(tSettle);
      focused = true; settled = false; fit();
      tSettle = setTimeout(function () { settled = true; fit(); }, 600);   // on laisse au clavier le temps de redimensionner la page
    });
    document.addEventListener('focusout', function (e) {
      if (!isText(e.target)) return;
      clearTimeout(tBlur);
      tBlur = setTimeout(function () { if (!isText(document.activeElement)) { focused = false; settled = false; fit(); } }, 250);
    });
    if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
    window.addEventListener('resize', fit);
    window.addEventListener('orientationchange', function () { setTimeout(function () { if (!focused) baseH = window.innerHeight; fit(); }, 300); });
    try {                                                                  // hauteur exacte du clavier quand le système la fournit
      if (navigator.virtualKeyboard) navigator.virtualKeyboard.addEventListener('geometrychange', function () {
        var prev = vkH; vkH = Math.round(navigator.virtualKeyboard.boundingRect.height || 0);
        if (prev > 0 && vkH === 0 && focused) closeKb(); else fit();
      });
    } catch (e) {}
    fit();
  })();

  /* ---------- compte (connexion facultative) ----------
     Le service de comptes (Firebase) est chargé à part ; il annonce l'utilisateur par l'événement « a2g-user ».
     Connecté : le prénom vient du compte, et l'ID de salle est calculé à partir du compte (le même sur tous les appareils). */
  /* ---------- langue de l'accueil et nom affiché ---------- */
  var LANG_NAMES = { fr: 'Français', en: 'English', ar: 'العربية' };
  function pickLang() {
    var s = ''; try { s = localStorage.getItem('a2g-lang') || ''; } catch (e) {}
    if (I18N[s]) return s;
    var n = (navigator.language || 'fr').slice(0, 2).toLowerCase();
    return LANG_NAMES[n] ? n : 'fr';
  }
  function renderBrand() {                       // menu principal : toujours le nom du site
    var b = $('brand'); if (!b) return;
    b.innerHTML = 'anything<span>2</span>gether';
  }
  function tr(k) {
    var L = I18N[curLang] || I18N.fr;
    return L[k] != null ? L[k] : (I18N.fr[k] || k);
  }
  function applyLang(code) {
    if (!I18N[code]) code = 'fr';
    var L = I18N[code];
    curLang = code;
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      var k = el.getAttribute('data-i18n'); if (L[k] != null) el.textContent = L[k];
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-title]'), function (el) {
      var k = el.getAttribute('data-i18n-title'); if (L[k] != null) el.title = L[k];
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
      var k = el.getAttribute('data-i18n-aria'); if (L[k] != null) el.setAttribute('aria-label', L[k]);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'), function (el) {
      var k = el.getAttribute('data-i18n-ph'); if (L[k] != null) el.placeholder = L[k];
    });
    if ($('lang-sel')) $('lang-sel').value = code;
    renderBrand();
    try { window.dispatchEvent(new Event('a2g-lang')); } catch (e) {}
  }
  (function () {
    var sel = $('lang-sel'); if (!sel) return;
    Object.keys(LANG_NAMES).forEach(function (c) {
      var o = document.createElement('option'); o.value = c; o.textContent = LANG_NAMES[c]; sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      try { localStorage.setItem('a2g-lang', sel.value); } catch (e) {}
      applyLang(sel.value);
    });
    applyLang(pickLang());
  })();


  /* ---------- pages légales, bandeau cookies ---------- */
  // À modifier une seule fois : nom du responsable du site et adresse de contact (affichées dans les pages)
  var LEGAL_OWNER = 'Achraf Toumi';
  var LEGAL_EMAIL = 'toumiachraf9@gmail.com';
  var LEGAL_SITE = 'anything2gether';
  var LEGAL_T = {"fr": {"legal_close": "Fermer", "about_t": "À propos", "about_h": "<p>{SITE} est un site gratuit pour regarder une vidéo à deux, en même temps, même à distance.</p><h3>Comment ça marche</h3><p>L'un de vous choisit une vidéo (fichier sur son téléphone ou son ordinateur, ou lien YouTube, Dailymotion, Twitch, Kick ou Facebook). Le fichier est envoyé directement à l'autre personne (connexion pair à pair) : il n'est pas stocké sur nos serveurs. La lecture, la pause et la position sont synchronisées, et un chat permet d'échanger pendant le film.</p><h3>Qui gère le site</h3><p>{OWNER}. Pour toute question : voir la page Contact.</p>", "privacy_t": "Politique de confidentialité", "privacy_h": "<p>Cette page explique quelles données sont utilisées quand tu utilises {SITE}.</p><h3>Données que nous traitons</h3><ul><li><b>Prénom ou pseudo</b> : saisi pour la salle. Il est visible par les personnes présentes dans la salle.</li><li><b>Compte (facultatif)</b> : e-mail, mot de passe chiffré et pseudo, gérés par Firebase Authentication (Google). Un compte Google peut aussi être utilisé pour se connecter.</li><li><b>Messages du chat et photos</b> : envoyés directement entre les personnes de la salle. Ils ne sont pas enregistrés sur nos serveurs. L'historique du chat reste dans la salle tant qu'elle est ouverte.</li><li><b>Vidéos</b> : les fichiers ne quittent pas tes appareils et ceux de ton ami. Ils ne sont pas stockés chez nous.</li><li><b>Préférences sur ton appareil</b> : langue, thème, fond d'écran, taille du chat, et session de salle. Elles sont stockées dans le navigateur (localStorage) et peuvent être effacées à tout moment.</li></ul><h3>Services tiers</h3><ul><li><b>Serveurs de connexion</b> (PeerJS, STUN et TURN) : nécessaires pour établir la connexion entre deux appareils. Des adresses IP peuvent être traitées pendant la connexion.</li><li><b>Firebase (Google)</b> : gestion des comptes.</li><li><b>Lecteurs intégrés</b> (YouTube, Dailymotion, Twitch, Kick, Facebook) : ces services ont leurs propres cookies et règles de confidentialité, que tu acceptes en utilisant leur lecteur.</li><li><b>Google AdSense</b> (si des publicités sont affichées) : Google et ses partenaires peuvent utiliser des cookies pour afficher des publicités en fonction de tes visites sur ce site et d'autres sites. Tu peux gérer ces réglages dans les paramètres publicitaires de Google (adssettings.google.com).</li></ul><h3>Cookies</h3><p>Des cookies et le stockage du navigateur servent au fonctionnement du site. Des cookies de publicité peuvent être ajoutés si des publicités sont affichées. Tu peux les refuser ou les supprimer dans les réglages de ton navigateur.</p><h3>Durée de conservation</h3><p>Les préférences restent sur ton appareil jusqu'à ce que tu les effaces. Un compte est conservé tant qu'il existe ; tu peux demander sa suppression.</p><h3>Tes droits</h3><p>Tu peux demander l'accès, la correction ou la suppression de tes données en écrivant à {EMAIL}.</p><h3>Mineurs</h3><p>Le site ne cible pas les enfants de moins de 13 ans. Si tu penses qu'un enfant nous a fourni des données, écris-nous pour qu'on les supprime.</p><h3>Modifications</h3><p>Cette politique peut évoluer. La date de dernière mise à jour est indiquée ci-dessous.</p><p><i>Dernière mise à jour : 23 novembre 2026.</i></p>", "terms_t": "Conditions d'utilisation", "terms_h": "<h3>Utilisation</h3><p>{SITE} est fourni gratuitement, tel quel. Tu l'utilises pour regarder des vidéos avec des personnes que tu connais ou que tu as invitées.</p><h3>Contenus</h3><p>Tu ne dois partager que des vidéos que tu as le droit de diffuser. Il est interdit d'utiliser le site pour distribuer des contenus piratés ou protégés sans autorisation.</p><h3>Comportement</h3><p>Pas de harcèlement, de contenu illégal, haineux ou pornographique, ni de tentative d'accès aux salles d'autres personnes. Nous pouvons restreindre l'accès en cas d'abus.</p><h3>Comptes</h3><p>Tu es responsable de la confidentialité de ton mot de passe. Tu peux supprimer ton compte à tout moment en nous écrivant.</p><h3>Limites</h3><p>La qualité de la connexion dépend de ton réseau et de celui de ton ami. Les lecteurs intégrés (YouTube, Dailymotion, Twitch, Kick, Facebook) relèvent des conditions de leur plateforme.</p><h3>Responsabilité</h3><p>Le site est fourni sans garantie. Nous ne sommes pas responsables des pertes de données ou des interruptions de service.</p><h3>Contact</h3><p>Pour toute question sur ces conditions : {EMAIL}.</p>", "contact_t": "Contact", "contact_h": "<p>Pour une question, un bug, une demande de suppression de données ou un signalement :</p><p><b>E-mail : </b><a href=\"mailto:{EMAIL}\">{EMAIL}</a></p><p>Responsable du site : {OWNER}.</p>"}, "en": {"legal_close": "Close", "about_t": "About", "about_h": "<p>{SITE} is a free site to watch a video together, at the same time, even from a distance.</p><h3>How it works</h3><p>One of you chooses a video (a file on your phone or computer, or a YouTube, Dailymotion, Twitch, Kick or Facebook link). The file is sent directly to the other person (peer-to-peer connection): it is not stored on our servers. Play, pause and position are synced, and a chat lets you talk during the movie.</p><h3>Who runs the site</h3><p>{OWNER}. For any question, see the Contact page.</p>", "privacy_t": "Privacy policy", "privacy_h": "<p>This page explains what data is used when you use {SITE}.</p><h3>Data we process</h3><ul><li><b>First name or nickname</b>: entered for the room. It is visible to people in the room.</li><li><b>Account (optional)</b>: email, encrypted password and nickname, managed by Firebase Authentication (Google). A Google account can also be used to log in.</li><li><b>Chat messages and photos</b>: sent directly between people in the room. They are not stored on our servers. Chat history stays in the room while it is open.</li><li><b>Videos</b>: files never leave your devices or your friend's. They are not stored by us.</li><li><b>Preferences on your device</b>: language, theme, wallpaper, chat size, and room session. They are stored in the browser (localStorage) and can be cleared at any time.</li></ul><h3>Third-party services</h3><ul><li><b>Connection servers</b> (PeerJS, STUN and TURN): needed to connect two devices. IP addresses may be processed during the connection.</li><li><b>Firebase (Google)</b>: account management.</li><li><b>Embedded players</b> (YouTube, Dailymotion, Twitch, Kick, Facebook): these services have their own cookies and privacy rules, which you accept by using their player.</li><li><b>Google AdSense</b> (if ads are shown): Google and its partners may use cookies to show ads based on your visits to this site and others. You can manage these settings in Google's ad settings (adssettings.google.com).</li></ul><h3>Cookies</h3><p>Cookies and browser storage are used to operate the site. Advertising cookies may be added if ads are shown. You can refuse or delete them in your browser settings.</p><h3>Retention</h3><p>Preferences stay on your device until you clear them. An account is kept as long as it exists; you can ask for its deletion.</p><h3>Your rights</h3><p>You can ask for access, correction or deletion of your data by writing to {EMAIL}.</p><h3>Minors</h3><p>The site is not aimed at children under 13. If you think a child has given us data, write to us so we can delete it.</p><h3>Changes</h3><p>This policy may change. The last update date is shown below.</p><p><i>Last updated: November 23, 2026.</i></p>", "terms_t": "Terms of use", "terms_h": "<h3>Use</h3><p>{SITE} is provided free of charge, as is. Use it to watch videos with people you know or have invited.</p><h3>Content</h3><p>Only share videos you have the right to distribute. Using the site to distribute pirated or unauthorized protected content is forbidden.</p><h3>Behavior</h3><p>No harassment, illegal, hateful or pornographic content, and no attempt to access other people's rooms. We may restrict access in case of abuse.</p><h3>Accounts</h3><p>You are responsible for keeping your password confidential. You can delete your account at any time by writing to us.</p><h3>Limits</h3><p>Connection quality depends on your network and your friend's. Embedded players (YouTube, Dailymotion, Twitch, Kick, Facebook) are governed by their platform's terms.</p><h3>Liability</h3><p>The site is provided without warranty. We are not responsible for data loss or service interruptions.</p><h3>Contact</h3><p>For any question about these terms: {EMAIL}.</p>", "contact_t": "Contact", "contact_h": "<p>For a question, a bug, a data deletion request or a report:</p><p><b>Email: </b><a href=\"mailto:{EMAIL}\">{EMAIL}</a></p><p>Site owner: {OWNER}.</p>"}, "ar": {"legal_close": "إغلاق", "about_t": "حول الموقع", "about_h": "<p>{SITE} موقع مجاني لمشاهدة فيديو معاً في نفس الوقت، حتى من مسافات بعيدة.</p><h3>كيف يعمل</h3><p>يختار أحدكم فيديو (ملف على هاتفه أو حاسوبه، أو رابط من YouTube أو Dailymotion أو Twitch أو Kick أو Facebook). يُرسل الملف مباشرة إلى الشخص الآخر (اتصال نظير إلى نظير)، ولا يُخزَّن على خوادمنا. التشغيل والإيقاف والموضع متزامنة، ويتيح الشات التحدث أثناء الفيلم.</p><h3>من يدير الموقع</h3><p>{OWNER}. لأي سؤال، راجع صفحة الاتصال.</p>", "privacy_t": "سياسة الخصوصية", "privacy_h": "<p>توضح هذه الصفحة البيانات المستخدمة عند استعمال {SITE}.</p><h3>البيانات التي نعالجها</h3><ul><li><b>الاسم الأول أو الاسم المستعار</b>: يُدخل للغرفة، ويكون مرئياً للحاضرين فيها.</li><li><b>الحساب (اختياري)</b>: البريد الإلكتروني وكلمة المرور المشفّرة والاسم المستعار، وتُدار عبر Firebase Authentication (Google). ويمكن أيضاً استخدام حساب Google لتسجيل الدخول.</li><li><b>رسائل الشات والصور</b>: تُرسل مباشرة بين الحاضرين في الغرفة، ولا تُسجَّل على خوادمنا. يبقى سجل الشات في الغرفة ما دامت مفتوحة.</li><li><b>الفيديوهات</b>: لا تغادر الملفات أجهزتك أو جهاز صديقك، ولا نخزّنها.</li><li><b>التفضيلات على جهازك</b>: اللغة والمظهر وخلفية الشاشة وحجم الشات وجلسة الغرفة. تُحفظ في المتصفح (localStorage) ويمكن مسحها في أي وقت.</li></ul><h3>الخدمات الخارجية</h3><ul><li><b>خوادم الاتصال</b> (PeerJS وSTUN وTURN): لازمة لربط جهازين، وقد تُعالج عناوين IP أثناء الاتصال.</li><li><b>Firebase (Google)</b>: إدارة الحسابات.</li><li><b>المشغلات المدمجة</b> (YouTube وDailymotion وTwitch وKick وFacebook): لهذه الخدمات ملفات تعريف الارتباط وقواعد خصوصية خاصة بها، تقبلها عند استخدام مشغلها.</li><li><b>Google AdSense</b> (إذا ظهرت إعلانات): قد تستخدم Google وشركاؤها ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك لهذا الموقع ومواقع أخرى. يمكنك إدارة ذلك من إعدادات الإعلانات في Google (adssettings.google.com).</li></ul><h3>ملفات تعريف الارتباط</h3><p>تُستخدم ملفات تعريف الارتباط وتخزين المتصفح لتشغيل الموقع. وقد تُضاف ملفات إعلانية إذا ظهرت إعلانات. يمكنك رفضها أو حذفها من إعدادات متصفحك.</p><h3>مدة الحفظ</h3><p>تبقى التفضيلات على جهازك حتى تمسحها. يُحفظ الحساب ما دام موجوداً، ويمكنك طلب حذفه.</p><h3>حقوقك</h3><p>يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها بمراسلة {EMAIL}.</p><h3>القاصرون</h3><p>الموقع غير موجَّه للأطفال دون 13 سنة. إذا علمت أن طفلاً زوّدنا ببيانات، فراسلنا لحذفها.</p><h3>التعديلات</h3><p>قد تتغير هذه السياسة. تاريخ آخر تحديث مذكور أدناه.</p><p><i>آخر تحديث: 23 نوفمبر 2026.</i></p>", "terms_t": "شروط الاستخدام", "terms_h": "<h3>الاستخدام</h3><p>يُقدَّم {SITE} مجاناً وكما هو. استخدمه لمشاهدة الفيديوهات مع أشخاص تعرفهم أو دعوتهم.</p><h3>المحتوى</h3><p>شارك فقط الفيديوهات التي تملك حق نشرها. يُمنع استخدام الموقع لتوزيع محتوى مقرصن أو محمي دون إذن.</p><h3>السلوك</h3><p>يُمنع التحرش والمحتوى غير القانوني أو الكراهية أو الإباحي، كما يُمنع محاولة دخول غرف الآخرين. قد نقيّد الوصول في حالة إساءة الاستخدام.</p><h3>الحسابات</h3><p>أنت مسؤول عن سرية كلمة مرورك. يمكنك حذف حسابك في أي وقت بمراسلتنا.</p><h3>القيود</h3><p>تعتمد جودة الاتصال على شبكتك وشبكة صديقك. تخضع المشغلات المدمجة (YouTube وDailymotion وTwitch وKick وFacebook) لشروط منصتها.</p><h3>المسؤولية</h3><p>يُقدَّم الموقع دون ضمان. ولسنا مسؤولين عن فقدان البيانات أو انقطاع الخدمة.</p><h3>التواصل</h3><p>لأي سؤال حول هذه الشروط: {EMAIL}.</p>", "contact_t": "اتصل بنا", "contact_h": "<p>لسؤال أو خلل أو طلب حذف بيانات أو بلاغ:</p><p><b>البريد الإلكتروني: </b><a href=\"mailto:{EMAIL}\">{EMAIL}</a></p><p>المسؤول عن الموقع: {OWNER}.</p>"}};
  function openLegal(k) {
    var T = LEGAL_T[curLang] || LEGAL_T.fr;
    if (!T[k + '_t']) return;
    var site = LEGAL_SITE;
    var fill = function (h) { return h.split('{SITE}').join(site).split('{OWNER}').join(LEGAL_OWNER).split('{EMAIL}').join(LEGAL_EMAIL); };
    $('legal-title').textContent = T[k + '_t'];
    $('legal-body').innerHTML = fill(T[k + '_h']);
    $('legal-body').scrollTop = 0;
    $('legal-modal').hidden = false;
  }
  function closeLegal() { $('legal-modal').hidden = true; }
  Array.prototype.forEach.call(document.querySelectorAll('[data-legal]'), function (b) {
    b.addEventListener('click', function () { openLegal(b.getAttribute('data-legal')); });
  });
  $('legal-close').addEventListener('click', closeLegal);
  $('legal-modal').addEventListener('click', function (e) { if (e.target === this) closeLegal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('legal-modal').hidden) closeLegal(); });
  (function () {
    var ok = false; try { ok = localStorage.getItem('a2g-consent') === '1'; } catch (e) {}
    if (!ok) $('consent').hidden = false;
    $('consent-ok').addEventListener('click', function () {
      try { localStorage.setItem('a2g-consent', '1'); } catch (e) {}
      $('consent').hidden = true;
    });
  })();

  // ---------- copie de l'ID et du code de la salle depuis l'épingle ----------
  function copyText(t, btn) {
    var done = function () {
      btn.classList.add('ok');
      setTimeout(function () { btn.classList.remove('ok'); }, 1200);
    };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { if (document.execCommand('copy')) done(); } catch (e) {}
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fallback);
    else fallback();
  }
  // ---------- connexion au compte Spotify (PKCE, sans secret) ----------
  var SPOTIFY_CLIENT_ID = 'bd08f8e0767b43d3bfb9bc4f3b10be20';                       // ← colle ici l'identifiant de ton application Spotify
  var SPOTIFY_SCOPES = 'user-read-private user-read-email';
  function spotRedirect() { return new URL('spotify-callback', location.href).href; }   // sans « .html » : GitHub Pages perd ?code= en redirigeant .html
  function spotRand(n) {
    var a = new Uint8Array(n); crypto.getRandomValues(a);
    return Array.prototype.map.call(a, function (x) { return ('0' + (x % 36).toString(36)).slice(-1); }).join('');
  }
  function b64url(buf) {
    var bin = ''; new Uint8Array(buf).forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function spotShowState() {
    var box = $('spot-acct'); if (!box) return;
    var st = null; try { st = JSON.parse(localStorage.getItem('a2g-spotify') || 'null'); } catch (e) {}
    var b = $('spot-login');
    if (st && st.name) {
      $('spot-who').textContent = tr('sp_logged_in') + st.name;
      b.hidden = true;
    } else {
      $('spot-who').textContent = '';
      b.hidden = false;
      b.textContent = tr('sp_login'); b.setAttribute('data-i18n', 'sp_login');
      b.onclick = spotLogin;
    }
  }
  async function spotLogin() {
    if (!SPOTIFY_CLIENT_ID) { $('spot-who').textContent = tr('sp_noid'); return; }
    var verifier = spotRand(64);
    var challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    try { localStorage.setItem('a2g-spot-verifier', verifier); } catch (e) {}
    var q = new URLSearchParams({ client_id: SPOTIFY_CLIENT_ID, response_type: 'code', redirect_uri: spotRedirect(), scope: SPOTIFY_SCOPES, code_challenge_method: 'S256', code_challenge: challenge });
    var url = 'https://accounts.spotify.com/authorize?' + q.toString();
    $('spot-who').textContent = tr('sp_addr') + spotRedirect();   // pour vérifier qu'elle est identique à celle du tableau de bord
    var w = window.open(url, 'a2g-spotify', 'width=480,height=720');
    if (!w) location.href = url;                  // fenêtre bloquée : connexion dans cette page
    var tries = 0;
    var poll = setInterval(function () {                // on surveille le compte : dès qu'il est enregistré, on affiche « connecté »
      tries++;
      var st = null; try { st = localStorage.getItem('a2g-spotify'); } catch (e) {}
      if (st || tries > 300) { clearInterval(poll); spotShowState(); }
    }, 1000);
  }
  window.addEventListener('storage', function (e) { if (e.key === 'a2g-spotify') spotShowState(); });
  if ($('yt')) { new MutationObserver(syncPlyr).observe($('yt'), { attributes: true, attributeFilter: ['hidden'] }); }
  syncPlyr();
  // ---------- Multi-vidéo (YouTube ou Twitch, les deux du même site) ----------
  var multi = { active: false, kind: '', a: '', b: '', pa: null, pb: null, zoom: 1, ox: 0, oy: 0, timer: null, ready: 0, muted: false, playing: false, fill: false, quietUntil: 0, placePad: null, oyA: 0, oyB: 0, startMuted: false, mutedA: false, mutedB: false, pauseT: null };
  var M_PLAY = '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var M_PAUSE = '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  var M_VOL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>';
  var twApiP = null;
  function mFmt(t) { t = Math.max(0, Math.floor(t || 0)); var m = Math.floor(t / 60), x = t % 60; return m + ':' + (x < 10 ? '0' : '') + x; }
  function mOpen() { $('multi-modal').hidden = false; $('multi-err').textContent = ''; }
  function mClose() { $('multi-modal').hidden = true; }
  // lit un lien Twitch : vidéo enregistrée (/videos/ID) ou chaîne en direct (nom de la chaîne)
  function parseTwitch(raw) {
    var t = (raw || '').trim();
    if (t && !/^https?:\/\//i.test(t)) t = 'https://' + t;      // accepte aussi twitch.tv/... sans https://
    var m = t.match(/^https?:\/\/(?:www\.|m\.)?twitch\.tv\/videos\/(\d+)/i);
    if (m) return { kind: 'video', id: m[1] };
    m = t.match(/^https?:\/\/(?:www\.|m\.)?twitch\.tv\/([A-Za-z0-9_]{3,25})\/?(?:[?#].*)?$/i);
    if (m && !/^(videos|clips|directory|settings)$/i.test(m[1])) return { kind: 'channel', id: m[1] };
    return null;
  }
  function mLaunchFromForm() {
    var ra = $('multi-a').value, rb = $('multi-b').value;
    var ta = parseTwitch(ra), tb = parseTwitch(rb);
    var ya = parseYt(ra), yb = parseYt(rb);
    if (ta && tb) { mClose(); startMulti('twitch|' + ta.kind + '|' + ta.id, 'twitch|' + tb.kind + '|' + tb.id, true); return; }
    if (ya && yb && ya.id && yb.id) { mClose(); startMulti(ya.id, yb.id, true); return; }
    $('multi-err').textContent = tr('multi_bad');
  }
  function loadTwApi() {
    if (window.Twitch && window.Twitch.Player) return Promise.resolve();
    if (twApiP) return twApiP;
    twApiP = new Promise(function (res, rej) {
      var sc = document.createElement('script');
      sc.src = 'https://player.twitch.tv/js/embed/v1.js';
      sc.onload = function () { res(); }; sc.onerror = function () { rej(new Error('twitch')); };
      document.head.appendChild(sc);
    });
    return twApiP;
  }
  function parseMultiId(x) {                       // renvoie { kind:'youtube'|'twitch', ... } ou null
    var q = String(x || '').split('|');
    if (q[0] === 'twitch' && q.length === 3 && /^(video|channel)$/.test(q[1]) && /^[A-Za-z0-9_]+$/.test(q[2])) return { kind: 'twitch', type: q[1], id: q[2] };
    if (/^[\w-]{11}$/.test(String(x))) return { kind: 'youtube', id: x };
    return null;
  }
  function startMulti(a, b, asSource) {
    var pa = parseMultiId(a), pb = parseMultiId(b);
    if (!pa || !pb || pa.kind !== pb.kind) return;
    resetVideo();                                             // on repart d'un écran propre
    $('tap').hidden = true; $('drop').hidden = true; $('yt').hidden = false;
    var box = $('yt');
    var wrap = document.createElement('div'); wrap.id = 'multi-wrap';
    var side = function (k) {
      return '<div class="mside" id="ms' + k + '">' +
        '<button type="button" class="msbtn" id="m-mute' + k + '" aria-label="' + tx('mv_mute') + '">' + M_VOL + '</button>' +
      '</div>';
    };
    wrap.innerHTML = '<div class="mcell" id="mcellA"><div id="mpA"></div>' + side('A') + '</div>' +
      '<div class="mcell" id="mcellB"><div id="mpB"></div>' + side('B') + '</div>' +
      '<div id="m-panel">' +
        '<div class="mrow"><span id="m-time">0:00 / 0:00</span><input type="range" id="m-seek" min="0" max="1000" value="0" aria-label="Position"></div>' +
        '<div class="mrow"><span class="mlab">Volume</span><input type="range" id="m-vol" min="0" max="100" value="100" aria-label="Volume"></div>' +
        '<div class="mrow"><span class="mlab">Zoom</span><input type="range" id="m-zoom" min="0" max="100" step="1" value="50" aria-label="Zoom"><span id="m-zoomv" class="mzv">1.0x</span></div>' +
        '<div class="mrow"><button type="button" class="mbtn" id="m-fit"></button></div>' +
        '<div class="mrow mpadrow">' +
          '<div class="mpadcol"><span class="mlab">' + tx('mv_top') + '</span><div id="m-padA" class="mpadv" aria-label="' + tx('mv_swipe_top') + '"><span class="mdot"></span></div></div>' +
          '<div class="mpadcol"><span class="mlab">' + tx('mv_bottom') + '</span><div id="m-padB" class="mpadv" aria-label="' + tx('mv_swipe_bottom') + '"><span class="mdot"></span></div></div>' +
        '</div>' +
      '</div>' +
      '<div id="multi-bar"><button type="button" class="mbtn" id="m-toggle" aria-label="' + tx('mv_show') + '"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></div>';
    box.appendChild(wrap);
    multi.active = true; multi.kind = pa.kind; multi.a = a; multi.b = b; multi.ready = 0; multi.zoom = 1; multi.ox = 0; multi.oyA = 0; multi.oyB = 0; multi.muted = false; multi.mutedA = false; multi.mutedB = true;
    multi.quietUntil = Date.now() + 4000;
    multi.pendingAct = null;
    multi.startMuted = true;          // au démarrage, les lecteurs signalent des états provisoires : on ne les relaie pas
    if (asSource) broadcast({ t: 'multi', a: a, b: b });
    wireMultiBar();
    if (pa.kind === 'youtube') {
      loadYtApi().then(function () {
        if (!multi.active) return;
        var mk = function (id, elId) {
          return new YT.Player(elId, { videoId: id, width: '100%', height: '100%',
            playerVars: { controls: 1, autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 },
            events: { onReady: function () { multi.ready++; if (multi.ready === 2) { mStartTimer(); mFit(); mDo('mute', true); if (multi.pendingAct) { var pd = multi.pendingAct; multi.pendingAct = null; mDo(pd.act, pd.arg); } else mDo('play'); setTimeout(function () { mEnsurePlaying(1); }, 800); } },
                      onStateChange: function (e) { if (e.data === 1) mState(true); else if (e.data === 2) mState(false); } } });
        };
        multi.pa = mk(pa.id, 'mpA'); multi.pb = mk(pb.id, 'mpB');
      });
    } else {
      loadTwApi().then(function () {
        if (!multi.active) return;
        var mk = function (info, elId) {
          var o = { width: '100%', height: '100%', parent: [location.hostname || 'localhost'], autoplay: false, muted: false, controls: true };
          if (info.type === 'video') o.video = info.id; else o.channel = info.id;
          var pl = new Twitch.Player(elId, o);
          pl.addEventListener(Twitch.Player.READY, function () { multi.ready++; if (multi.ready === 2) { mStartTimer(); mFit(); mDo('mute', true); if (multi.pendingAct) { var pd = multi.pendingAct; multi.pendingAct = null; mDo(pd.act, pd.arg); } else mDo('play'); setTimeout(function () { mEnsurePlaying(1); }, 800); } });
          pl.addEventListener(Twitch.Player.PLAY, function () { mState(true); });
          pl.addEventListener(Twitch.Player.PAUSE, function () { mState(false); });
          return pl;
        };
        multi.pa = mk(pa, 'mpA'); multi.pb = mk(pb, 'mpB');
      }).catch(function () { addMsg('', tx('m_twfail'), 'sys'); });
    }
    addMsg('', tr('multi_opened'), 'sys');
  }
  function wireMultiBar() {
    $('m-toggle').addEventListener('click', function () {
      var open = $('m-panel').classList.toggle('open');
      this.classList.toggle('open', open);
      this.setAttribute('aria-label', open ? tx('mv_hide') : tx('mv_show'));
    });
    $('m-seek').addEventListener('change', function () {
      var d = mDur(); if (d > 0) mCtl('seek', (this.value / 1000) * d);
    });

    $('m-fit').addEventListener('click', function () {
      multi.fill = !multi.fill; updateFitBtn(); mFit();
    });
    updateFitBtn();
    ['A', 'B'].forEach(function (k) {
      $('m-mute' + k).addEventListener('click', function () { mSetLocalMute(k, !multi['muted' + k], true); });
      // sur écran tactile, les contrôles s'affichent quelques secondes au toucher
      $('mcell' + k).addEventListener('pointerdown', function () {
        var m = $('ms' + k); m.classList.add('show');
        clearTimeout(m._hide); m._hide = setTimeout(function () { m.classList.remove('show'); }, 2500);
      });
    });
    $('m-zoom').addEventListener('input', function () { mSetZoom(zoomOf(+this.value)); });
    $('m-vol').addEventListener('input', function () { mCtl('vol', +this.value); });
    wirePads();
    mSetZoom(multi.zoom);
  }
  // muet propre à chaque vidéo et à chaque personne : rien n'est envoyé à l'autre
  function mSetLocalMute(k, on, send) {
    multi['muted' + k] = !!on;
    if (send) broadcast({ t: 'mmute', k: k, on: !!on });
    mVolApply();
    var b = $('m-mute' + k);
    if (b) {
      b.classList.toggle('off', !!on);
      b.innerHTML = on ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>' : M_VOL;
    }
  }
  function mApplyLocalMute() { mSetLocalMute('A', multi.mutedA, false); mSetLocalMute('B', multi.mutedB, false); }
  function updateFitBtn() {
    var b = $('m-fit'); if (!b) return;
    b.textContent = tr(multi.fill ? 'multi_fit_fill' : 'multi_fit_all');
    b.setAttribute('data-i18n', multi.fill ? 'multi_fit_fill' : 'multi_fit_all');
  }
  function mDur() { try { return multi.kind === 'twitch' ? (multi.pa.getDuration() || 0) : (multi.pa.getDuration() || 0); } catch (e) { return 0; } }
  // applique une commande aux deux vidéos (sans la renvoyer)
  function mState(play) {                     // un lecteur a changé d'état
    multi.playing = play;
    if (Date.now() < multi.quietUntil) return;  // provoqué par l'appli elle-même : rien à relayer
    if (!play && document.hidden) return;        // onglet en arrière-plan : le navigateur met la vidéo en pause, pas la personne
    clearTimeout(multi.pauseT);
    if (play) { mCtl('play'); return; }         // lecture : les deux vidéos suivent
    // pause : on attend un peu, une pause technique (mise en mémoire tampon) repart toute seule
    multi.pauseT = setTimeout(function () { if (!multi.playing) mCtl('pause'); }, 1200);
  }
  // recale la vidéo en retard sur l'autre au moment de lancer (vidéos enregistrées seulement)
  function mAlign() {
    if (multi.kind !== 'youtube' || !multi.pa || !multi.pb) return;
    try {
      var ta = multi.pa.getCurrentTime(), tb = multi.pb.getCurrentTime();
      if (Math.abs(ta - tb) < 0.8) return;
      if (ta < tb) multi.pa.seekTo(tb, true); else multi.pb.seekTo(ta, true);
    } catch (e) {}
  }
  // vérifie que chaque lecteur a bien suivi la commande ; sinon on la renvoie à celui qui ne répond pas
  function mVerify(act, tries) {
    if (!multi.active || document.hidden) return;
    var want = act === 'play';
    var bad = [];
    if (multi.pa && mRealPlaying(multi.pa) !== want) bad.push(['A', multi.pa]);
    if (multi.pb && mRealPlaying(multi.pb) !== want) bad.push(['B', multi.pb]);
    if (!bad.length) return;
    if (tries >= 3) { addMsg('', tr('mv_stuck'), 'sys'); return; }
    bad.forEach(function (x) {
      try {
        if (multi.kind === 'twitch') { if (want) x[1].play(); else x[1].pause(); }
        else { if (want) x[1].playVideo(); else x[1].pauseVideo(); }
      } catch (e) {}
    });
    setTimeout(function () { mVerify(act, tries + 1); }, 1200);
  }
  // applique le volume : 1 % quand la vidéo est « muette » (le navigateur la garde active en arrière-plan)
  function mVolApply() {
    var v = multi.vol == null ? 100 : multi.vol;
    ['A', 'B'].forEach(function (k) {
      var p = k === 'A' ? multi.pa : multi.pb;
      var lvl = multi['muted' + k] ? 1 : v;
      try { if (multi.kind === 'twitch') p.setVolume(lvl / 100); else p.setVolume(lvl); } catch (e) {}
    });
  }
  function mDo(act, arg) {
    if (act === 'mute') { multi.muted = !!arg; multi.mutedA = multi.mutedB = !!arg; mVolApply(); return; }
    if (act === 'vol') { multi.vol = +arg; mVolApply(); if ($('m-vol')) $('m-vol').value = arg; return; }
    if (multi.ready < 2 && act !== 'vol' && act !== 'mute') { multi.pendingAct = { act: act, arg: arg }; return; }
    if (act === 'play') mAlign();
    multi.quietUntil = Date.now() + 1200;
    [multi.pa, multi.pb].forEach(function (p) {
      if (!p) return;
      try {
        if (multi.kind === 'twitch') {
          if (act === 'play') p.play();
          else if (act === 'pause') p.pause();
          else if (act === 'seek') p.seek(+arg || 0);
          else if (act === 'vol') p.setVolume((+arg || 0) / 100);
          else if (act === 'mute') p.setMuted(!!arg);
        } else {
          if (act === 'play') p.playVideo();
          else if (act === 'pause') p.pauseVideo();
          else if (act === 'seek') p.seekTo(+arg || 0, true);
          else if (act === 'vol') p.setVolume(+arg);
          else if (act === 'mute') { if (arg) p.mute(); else p.unMute(); }
        }
      } catch (e) {}
    });
    if (act === 'mute') multi.muted = !!arg;
    if (act === 'vol' && $('m-vol')) $('m-vol').value = arg;
    if (act === 'play' || act === 'pause') setTimeout(function () { mVerify(act, 1); }, 1200);
  }
  // commande de la personne : appliquée ici et envoyée à l'autre
  function mCtl(act, arg) { mDo(act, arg); broadcast({ t: 'mctl', act: act, arg: arg }); }
  // recadrage : 16:9 au centre par défaut, zoom et décalage réglables, identiques pour les deux
  // curseur : 50 = 1x (au milieu), vers la gauche = zoom arrière (0,5x), vers la droite = zoom avant (2x)
  function zoomOf(v) { return Math.pow(2, (v - 50) / 50); }
  function sliderOf(z) { return 50 + 50 * Math.log(z) / Math.LN2; }
  // réglages propres à chaque personne (rien n'est envoyé à l'autre)
  function mSetZoom(z) {
    multi.zoom = z;
    if ($('m-zoom')) $('m-zoom').value = sliderOf(z);
    if ($('m-zoomv')) $('m-zoomv').textContent = z.toFixed(1) + 'x';
    mFit();
  }
  // balayage vertical : chaque vidéo a son propre décalage
  function wirePads() {
    ['A', 'B'].forEach(function (k) {
      var pad = $('m-pad' + k); if (!pad) return;
      var dot = pad.querySelector('.mdot'), drag = false;
      var place = function () { dot.style.top = ((multi['oy' + k] + 0.5) * 100) + '%'; };
      multi['placePad' + k] = place; place();
      var set = function (e) {
        var r = pad.getBoundingClientRect();
        var y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        multi['oy' + k] = y - 0.5; place(); mFit();
      };
      pad.addEventListener('pointerdown', function (e) { drag = true; try { pad.setPointerCapture(e.pointerId); } catch (x) {} set(e); });
      pad.addEventListener('pointermove', function (e) { if (drag) set(e); });
      pad.addEventListener('pointerup', function () { drag = false; });
      pad.addEventListener('dblclick', function () { multi['oy' + k] = 0; place(); mFit(); });
    });
  }
  // lecture de secours : si une vidéo reste à l'arrêt au démarrage, on relance (quelques essais)
  function mEnsurePlaying(tries) {
    if (!multi.active) return;
    var both = true;
    var isPlaying = function (p) {
      try {
        if (multi.kind === 'twitch') return !(p.isPaused && p.isPaused());
        var st = p.getPlayerState(); return st === 1 || st === 3;
      } catch (e) { return false; }
    };
    if (!isPlaying(multi.pa) || !isPlaying(multi.pb)) { both = false; if (tries < 3) mDo('play'); }
    // au démarrage les vidéos sont en muet ; dès qu'elles jouent (ou à la dernière tentative), on rétablit le son
    if (multi.startMuted && (both || tries >= 3)) { multi.startMuted = false; mApplyLocalMute(); }
    if (!both && tries < 3) setTimeout(function () { mEnsurePlaying(tries + 1); }, 1500);
    else if (!both) addMsg('', tr('multi_manual'), 'sys');
  }
  function mFit() {
    ['A', 'B'].forEach(function (k) {
      var c = $('mcell' + k); if (!c) return;
      var f = c.querySelector('iframe'); if (!f) return;
      var w = c.clientWidth, h = c.clientHeight; if (!w || !h) return;
      var iw, ih;
      // tout voir : la vidéo entière est affichée (bandes noires si besoin) ; remplir : elle recouvre la case (rognage)
      var wide = w / h > 16 / 9;
      if (multi.fill ? wide : !wide) { iw = w; ih = w * 9 / 16; } else { ih = h; iw = h * 16 / 9; }
      iw *= multi.zoom; ih *= multi.zoom;
      f.style.width = iw + 'px'; f.style.height = ih + 'px';
      var oy = k === 'A' ? multi.oyA : multi.oyB;
      f.style.left = ((w - iw) / 2) + 'px';
      f.style.top = ((h - ih) / 2 + oy * h) + 'px';
    });
  }
  function mStartTimer() {
    if (multi.timer) clearInterval(multi.timer);
    multi.timer = setInterval(function () {
      if (!multi.active || !multi.pa) return;
      var cur = 0, dur = 0;
      try { cur = multi.kind === 'twitch' ? multi.pa.getCurrentTime() : multi.pa.getCurrentTime(); dur = mDur(); } catch (e) {}
      if ($('m-time')) $('m-time').textContent = dur > 0 ? mFmt(cur) + ' / ' + mFmt(dur) : 'Direct';
      if ($('m-seek')) {
        $('m-seek').disabled = !(dur > 0);                     // en direct : pas de position à régler
        if (dur > 0 && document.activeElement !== $('m-seek')) $('m-seek').value = Math.round(cur / dur * 1000);
      }
    }, 500);
  }
  function stopMulti(quiet) {
    if (!multi.active) return;
    if (multi.timer) { clearInterval(multi.timer); multi.timer = null; }
    if (multi.kind !== 'twitch') [multi.pa, multi.pb].forEach(function (p) { try { if (p && p.destroy) p.destroy(); } catch (e) {} });
    multi.pa = null; multi.pb = null; multi.active = false; multi.ready = 0; multi.muted = false; multi.kind = ''; multi.playing = false;
    var w = document.getElementById('multi-wrap'); if (w) w.remove();
  }
  window.addEventListener('resize', function () { if (multi.active) mFit(); });
  $('pf-multi').addEventListener('click', function () { closeYtPanel(); mOpen(); });
  $('src-multi').addEventListener('click', function () { mOpen(); });
  $('multi-go').addEventListener('click', mLaunchFromForm);
  $('multi-cancel').addEventListener('click', mClose);
  $('multi-modal').addEventListener('click', function (e) { if (e.target === this) mClose(); });
  var acctUser = null;
  var ACCT_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2.25c-3.2 0-9.5 1.6-9.5 4.75V21h19v-2c0-3.15-6.3-4.75-9.5-4.75z"/></svg>';
  // photo : recadrée au centre et réduite à 128 px avant l'envoi
  function resizeAvatar(file) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () {
          var S = 128, c = document.createElement('canvas'); c.width = S; c.height = S;
          var side = Math.min(im.width, im.height), sx = (im.width - side) / 2, sy = (im.height - side) / 2;
          c.getContext('2d').drawImage(im, sx, sy, side, side, 0, 0, S, S);
          var url = c.toDataURL('image/webp', 0.85);
          if (url.indexOf('data:image/webp') !== 0) url = c.toDataURL('image/jpeg', 0.85);
          res(url);
        };
        im.onerror = function () { rej(new Error('image')); };
        im.src = fr.result;
      };
      fr.onerror = function () { rej(new Error('file')); };
      fr.readAsDataURL(file);
    });
  }
  var profPending = null;
  // infos du compte : affichées sur la page « Mon profil »
  function fillProfInfo() {
    var T = I18N[curLang] || I18N.fr, box = $('prof-info'); box.textContent = '';
    if (!acctUser) return;
    var rows = [[T.prof_email, acctUser.email || '—'],
                [T.prof_method, acctUser.provider === 'google.com' ? 'Google' : (T.prof_mail || 'E-mail')],
                [T.prof_photo, acctUser.googlePhoto ? (T.prof_photo_google || 'Google') : (acctUser.avatar ? (T.prof_photo_own || 'Personnalisée') : '—')],
                [T.prof_created, acctUser.created ? new Date(acctUser.created).toLocaleDateString(curLang) : '—']];
    rows.forEach(function (r) {
      var d = document.createElement('div'); d.className = 'pi';
      var a = document.createElement('span'); a.textContent = r[0];
      var b = document.createElement('span'); b.textContent = r[1];
      d.appendChild(a); d.appendChild(b); box.appendChild(d);
    });
  }
  function openProfile() {
    if (!acctUser) return;
    var secs = $('authpage').querySelectorAll('.ap-wrap > section');
    for (var i = 0; i < secs.length; i++) secs[i].hidden = secs[i].id !== 'au-profile';
    $('authpage').hidden = false; $('authpage').scrollTop = 0;
    $('acct-menu').hidden = true;
    // « Mon profil » est une vraie page : le retour du navigateur la ferme et revient à l'accueil
    try { if (!authPushed) { window.history.pushState({ a2gAuth: 1 }, ''); authPushed = true; } } catch (e) {}
    profPending = null; $('prof-name').value = acctUser.name || ''; $('prof-msg').textContent = '';
    $('prof-img').src = acctUser.avatar || '';
    fillProfInfo(); $('prof-reset-msg').textContent = '';
  }
  $('acct-profile').addEventListener('click', function () { location.href = 'profile.html'; });   // « Mon profil » est une page à part
  $('au-prof-back').addEventListener('click', function () { closeAuth(); });
  $('prof-theme-open').addEventListener('click', function () { $('tmodal').hidden = false; });
  $('prof-theme-save').addEventListener('click', function () {
    var T = I18N[curLang] || I18N.fr, msg = $('prof-theme-msg');
    var raw = null; try { raw = localStorage.getItem('samaraf-theme'); } catch (e) {}
    if (!window.a2gAuth || !acctUser) { msg.textContent = T.prof_signin_first; return; }
    window.a2gAuth.saveTheme(raw || '{}')
      .then(function () { msg.textContent = T.prof_theme_ok; })
      .catch(function () { msg.textContent = T.prof_theme_err; });
  });
  // le thème enregistré sur le compte est appliqué dès la connexion (sur n'importe quel appareil)
  window.addEventListener('a2g-user', function (e) {
    var t = e.detail && e.detail.theme;
    if (!t || t === '{}') return;
    try { if (localStorage.getItem('samaraf-theme') !== t) { localStorage.setItem('samaraf-theme', t); if (window.__theme) window.__theme.reload(); } } catch (err) {}
  });
  $('prof-reset').addEventListener('click', function () {
    var T = I18N[curLang] || I18N.fr;
    if (!window.a2gAuth || !acctUser || !acctUser.email) return;
    window.a2gAuth.reset(acctUser.email)
      .then(function () { $('prof-reset-msg').textContent = T.prof_reset_sent; })
      .catch(function () { $('prof-reset-msg').textContent = T.prof_reset_err; });
  });
  // attente un peu plus longue à la création ou à l'entrée : donne l'impression d'un vrai serveur
  var enterRoomNow = enterRoom, enterTok = 0;
  enterRoom = function () {
    var wait = busyAt ? Math.max(0, busyTotal - (Date.now() - busyAt)) : 0;
    busyAt = 0;
    var tok = ++enterTok;
    if (wait) setTimeout(function () { if (tok === enterTok) enterRoomNow(); }, wait); else enterRoomNow();
  };
  $('prof-file').addEventListener('change', function () {
    var f = this.files && this.files[0]; if (!f) return;
    resizeAvatar(f).then(function (url) { profPending = url; $('prof-img').src = url; $('prof-msg').textContent = ''; })
      .catch(function () { $('prof-msg').textContent = tx('m_notimg'); });
  });
  $('prof-save').addEventListener('click', function () {
    if (!window.a2gAuth || !acctUser) return;
    var keep = acctUser.avatar && acctUser.avatar.indexOf('data:') === 0 ? acctUser.avatar : '';
    window.a2gAuth.saveProfile($('prof-name').value, profPending || keep)
      .then(function () { profPending = null; $('prof-msg').textContent = tx('m_profsaved'); })
      .catch(function () { $('prof-msg').textContent = tx('m_savefail'); });
  });
  function renderAcct() {
    renderBrand();
    var t = $('acct-text'), b = $('acct-btn'), note = $('dev-note');
    $('acct-guest').hidden = !!acctUser; $('acct-user').hidden = !acctUser;
    if (acctUser) {
      t.textContent = '';
      var nb = document.createElement('b'); nb.textContent = acctUser.name || acctUser.email; t.appendChild(nb);
      if (acctUser.email) { var em = document.createElement('span'); em.className = 'em'; em.textContent = acctUser.email; t.appendChild(document.createElement('br')); t.appendChild(em); }
      if (acctUser.avatar) { b.textContent = ''; var av = document.createElement('img'); av.src = acctUser.avatar; av.alt = ''; b.appendChild(av); }
      else b.textContent = (acctUser.name || acctUser.email || '?').trim().charAt(0);
      b.classList.add('on'); b.title = 'Mon compte'; b.setAttribute('aria-label', 'Mon compte');
      if (note) note.textContent = tr('devnote');
    } else {
      b.innerHTML = ACCT_ICON;
      b.classList.remove('on'); b.title = 'Se connecter'; b.setAttribute('aria-label', 'Se connecter');
      $('acct-menu').hidden = true;
      if (note) note.textContent = tr('devnote');
    }
  }
  function onAcct(u) {
    acctUser = u;
    if (u) {
      var first = String(u.name || '').trim().split(/\s+/)[0].slice(0, 20);
      if (first) { $('name').value = first; try { localStorage.setItem('cad-name', first); } catch (e) {} }
      if (!$('authpage').hidden) closeAuth();
    } else loadDev();
    renderAcct();
  }
  window.addEventListener('a2g-user', function (e) { onAcct(e.detail); });
  function auErr(e) {
    var c = e && e.code, m = {
      'auth/invalid-credential': tx('au_e_cred'),
      'auth/wrong-password': tx('au_e_cred'),
      'auth/user-not-found': tx('au_e_cred'),
      'auth/invalid-email': tx('au_e_email'),
      'auth/email-already-in-use': tx('au_e_exists'),
      'auth/weak-password': tx('au_e_weak'),
      'auth/missing-password': tx('au_e_nopass'),
      'auth/too-many-requests': tx('au_e_many'),
      'auth/network-request-failed': tx('au_e_net'),
      'auth/unauthorized-domain': tx('au_e_domain'),
      'auth/operation-not-allowed': tx('au_e_op'),
      'auth/popup-closed-by-user': '',
      'auth/cancelled-popup-request': ''
    };
    return (c in m) ? m[c] : tf('au_e_generic', { c: c ? ' (' + c + ')' : '' });
  }
  function auRun(fn, errId) {
    var A = window.a2gAuth, er = $(errId);
    if (!A) { er.textContent = tx('au_e_svc'); return; }
    er.textContent = '';
    Promise.resolve().then(function () { return fn(A); }).then(function () { closeAuth(); }, function (e) { er.textContent = auErr(e); });
  }
  function openAuth(view) {
    $('acct-menu').hidden = true;
    $('au-login').hidden = view !== 'login'; $('au-signup').hidden = view !== 'signup';
    ['li-err', 'su-err'].forEach(function (i) { $(i).textContent = ''; });
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();   // le clavier ne s'ouvre pas tout seul
    $('authpage').hidden = false; $('authpage').scrollTop = 0;
    // flèche « retour » du navigateur : revient à la page précédente (l'accueil) au lieu de quitter le site
    try {
      if (!authPushed) { window.history.pushState({ a2gAuth: 1 }, ''); authPushed = true; }
    } catch (e) {}
  }
  var authPushed = false;
  function closeAuth() {
    var was = authPushed; authPushed = false;
    $('authpage').hidden = true;
    if (was) { try { window.history.back(); } catch (e) {} }
  }
  window.addEventListener('popstate', function () {
    authPushed = false;
    if (!$('authpage').hidden) { $('authpage').hidden = true; return; }
    if (roomPushed && !$('room').hidden) {
      roomPushed = false;
      if (pseudoFs) {                 // plein écran simulé : « retour » en sort d'abord, on reste dans la salle
        pseudoFs = false; syncFs();
        try { window.history.pushState({ a2gRoom: 1 }, ''); roomPushed = true; } catch (e) {}
        return;
      }
      closeRoom('', true);
    }
  });
  function pwToggle(inp, btn) {
    var show = $(inp).type === 'password';
    $(inp).type = show ? 'text' : 'password';
    $(btn).textContent = show ? 'Masquer' : 'Afficher';
  }
  $('acct-btn').addEventListener('click', function () {
    $('acct-menu').hidden = !$('acct-menu').hidden;
  });
  $('acct-go-login').addEventListener('click', function () { openAuth('login'); });
  $('acct-go-signup').addEventListener('click', function () { openAuth('signup'); });
  // Se déconnecter : écran « Déconnexion… », puis la page est rechargée (comme sur les grands sites)
  $('acct-out').addEventListener('click', function () {
    $('acct-menu').hidden = true;
    $('leave-screen').hidden = false; document.body.classList.add('leaving');
    var minWait = new Promise(function (r) { setTimeout(r, 900); });
    var out = (window.a2gAuth ? window.a2gAuth.out() : Promise.resolve()).catch(function () {});
    Promise.all([out, minWait]).then(function () { location.replace(location.pathname + location.search); });
  });
  document.addEventListener('click', function (e) { if (!$('acct-menu').hidden && !e.target.closest('.home-acct')) $('acct-menu').hidden = true; });
  // les écouteurs des pages de connexion sont isolés : une erreur ici ne doit jamais empêcher le site de démarrer
  try {
  Array.prototype.forEach.call(document.querySelectorAll('.ap-home'), function (b) { b.addEventListener('click', closeAuth); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('authpage').hidden) closeAuth(); });
  $('li-to-signup').addEventListener('click', function () { openAuth('signup'); });
  $('su-to-login').addEventListener('click', function () { openAuth('login'); });
  $('li-show').addEventListener('click', function () { pwToggle('li-pass', 'li-show'); });
  $('su-show').addEventListener('click', function () { pwToggle('su-pass', 'su-show'); });
  $('li-go').addEventListener('click', function () {
    var em = $('li-email').value.trim();
    if (!em || !$('li-pass').value) { $('li-err').textContent = 'Entre ton e-mail et ton mot de passe.'; return; }
    auRun(function (A) { return A.signIn(em, $('li-pass').value); }, 'li-err');
  });
  $('li-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('li-go').click(); });
  $('li-g').addEventListener('click', function () { auRun(function (A) { return A.google(); }, 'li-err'); });
  $('su-g').addEventListener('click', function () { auRun(function (A) { return A.google(); }, 'su-err'); });
  $('su-go').addEventListener('click', function () {
    var f = $('su-first').value.trim(), l = $('su-last').value.trim(), em = $('su-email').value.trim();
    if (!f) { $('su-err').textContent = tx('m_enter_name'); $('su-first').focus(); return; }
    if (!em) { $('su-err').textContent = 'Entre ton e-mail.'; $('su-email').focus(); return; }
    auRun(function (A) { return A.signUp(em, $('su-pass').value, (f + ' ' + l).trim()); }, 'su-err');
  });
  $('su-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('su-go').click(); });
  $('li-reset').addEventListener('click', function () {
    var em = $('li-email').value.trim();
    if (!em) { $('li-err').textContent = tx('m_enter_email'); $('li-email').focus(); return; }
    var A = window.a2gAuth;
    if (!A) { $('li-err').textContent = tx('au_e_svc2'); return; }
    A.reset(em).then(function () { $('li-err').textContent = tx('m_reset_sent'); }, function (e) { $('li-err').textContent = auErr(e); });
  });
  } catch (e) { console.error('[comptes-ui]', e); }

  /* ---------- menu « Dans la salle » : onglets Personnes / Chat ---------- */
  var rmUnread = 0, rmSig = '';
  function rmTab(name) {
    var chat = name === 'chat';
    $('pane-chat').hidden = !chat; $('rm-list').hidden = chat;
    $('tab-chat').setAttribute('aria-selected', chat ? 'true' : 'false'); $('tab-people').setAttribute('aria-selected', chat ? 'false' : 'true');
    if (chat) { rmUnread = 0; $('rm-unread').hidden = true; var mb = $('msgs'); mb.scrollTop = mb.scrollHeight; } else rmRender(true);
  }
  function rmBump() {
    if (!$('pane-chat') || !$('pane-chat').hidden) return;   // le chat est visible : rien n'est « non lu »
    rmUnread++; var b = $('rm-unread'); b.textContent = rmUnread > 9 ? '9+' : String(rmUnread); b.hidden = false;
  }
  function rmNames() { return isHost ? memberNames() : (roomNames.length ? roomNames.slice() : [myName]); }
  function rmRender(force) {
    var box = $('rm-list'); if (!box) return;
    var T = I18N[curLang] || I18N.fr, names = rmNames().filter(Boolean);
    if (!names.length) names = [myName || '…'];
    $('rm-n').textContent = String(names.length);
    var lv = $('rm-live'), dt = $('dot'); if (lv) lv.classList.toggle('on', !!dt && dt.classList.contains('ok'));
    var sig = [curLang, isHost ? 1 : 0, roomId, roomCode, myName, names.join('\u0001')].join('|');
    if (sig === rmSig && !force) return;
    rmSig = sig; box.textContent = '';
    // ID et code de la salle : visibles par l'hôte ET par les invités, en haut de l'onglet Personnes
    if (roomId) {
      var info = document.createElement('div'); info.className = 'rm-info';
      [[T.lbl_id || 'ID', fmtId(roomId), T.pin_copy_id || "Copier l'ID"], [T.lbl_code || 'Code', roomCode, T.pin_copy_code || 'Copier le code']].forEach(function (x) {
        var r = document.createElement('div'); r.className = 'rm-info-row';
        var l = document.createElement('span'); l.textContent = x[0];
        var c = document.createElement('button'); c.type = 'button'; c.className = 'copychip'; c.textContent = x[1]; c.title = x[2]; c.setAttribute('aria-label', x[2]);
        c.addEventListener('click', function () { copyText(x[1], c); });
        r.appendChild(l); r.appendChild(c); info.appendChild(r);
      });
      box.appendChild(info);
    }
    var meDone = false;
    names.forEach(function (n, i) {
      var me = isHost ? i === 0 : (!meDone && n === myName); if (me && !isHost) meDone = true;
      var row = document.createElement('div'); row.className = 'rm-p';
      row.style.setProperty('--i', String(i));   // les cartes apparaissent l'une après l'autre
      var av = document.createElement('div'); av.className = 'rm-av'; av.textContent = (i + 1 < 10 ? '0' : '') + (i + 1);
      var pn = document.createElement('div'); pn.className = 'rm-pn';
      var nb = document.createElement('b'); nb.textContent = n + (me ? ' (' + (T.rm_you || 'toi') + ')' : '');
      var sm = document.createElement('small'); sm.textContent = i === 0 ? (T.rm_creator || 'Créateur de la salle') : (T.rm_guest || 'Invité');
      pn.appendChild(nb); pn.appendChild(sm); row.appendChild(av); row.appendChild(pn);
      if (i === 0) { var rl = document.createElement('span'); rl.className = 'rm-role'; rl.textContent = T.rm_host || 'Hôte'; row.appendChild(rl); }
      box.appendChild(row);
    });
    if (names.length < 2) { var w = document.createElement('div'); w.className = 'rm-wait'; w.textContent = T.r_wait || "En attente d'un ami…"; box.appendChild(w); }
  }
  $('tab-chat').addEventListener('click', function () { rmTab('chat'); });
  $('tab-people').addEventListener('click', function () { rmTab('people'); });
  setInterval(rmRender, 1500); rmRender(true);

  /* ---------- démarrage ---------- */
  // téléphone : un filtre « vidéo » fait ouvrir la galerie (sélecteur de photos), dont les fichiers sont parfois illisibles.
  // Sans filtre, Android ouvre l'explorateur de fichiers, qui donne un vrai accès au fichier.
  try {
    if (window.matchMedia('(pointer: coarse)').matches) { $('file').removeAttribute('accept'); $('qfile').removeAttribute('accept'); }
  } catch (e) {}
  try { var saved = localStorage.getItem('cad-name'); if (saved) $('name').value = saved; } catch (e) {}
  Array.prototype.forEach.call(document.querySelectorAll('img.app-icon'), function (im) { if (!im.getAttribute('src')) im.src = $('app-icon').href; });   // le logo est déjà intégré dans la page : on ne le recharge pas
  try { loadDev(); } catch (e) { console.error(e); }
  try { renderAcct(); } catch (e) { console.error(e); }
  if (window.__a2gUser) onAcct(window.__a2gUser);
  var h = (location.hash || '').replace('#', '').toUpperCase();
  if (DISK_OK) cleanDisk();
  var hm = /^(\d{9})-([A-Z0-9]{6})$/.exec(h), sess = readSession();
  try { var notice = sessionStorage.getItem('a2g-notice'); if (notice) { sessionStorage.removeItem('a2g-notice'); $('home-error').textContent = notice; } } catch (e) {}
  if (hm) enterInviteMode(hm[1], hm[2]);
  else if (sess) restoreSession(sess);
  else { $('room-id').value = fmtId(lastJoinId()); $('code').value = lastJoinCode(); }
  Array.prototype.forEach.call(document.querySelectorAll('img.app-icon'), function (im) { if (!im.getAttribute('src')) im.src = $('app-icon').href; });   // le logo est déjà intégré dans la page : on ne le recharge pas
})();
