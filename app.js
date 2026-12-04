'use strict';

const DUAS = [
  { id: 'subhanallah', cat: 'dhikr', title: 'SubhanAllah', ar: 'سُبْحَانَ ٱللَّٰهِ', ph: 'Soubhâna Llâh', fr: 'Gloire et pureté à Allah.', src: 'Hadith rapporté par Muslim : tasbih après la prière.', goal: 33 },
  { id: 'alhamdulillah', cat: 'dhikr', title: 'Alhamdulillah', ar: 'ٱلْحَمْدُ لِلَّٰهِ', ph: 'Al-hamdou li-Llâh', fr: 'Louange à Allah.', src: 'Hadith rapporté par Muslim : tahmid après la prière.', goal: 33 },
  { id: 'allahuakbar', cat: 'dhikr', title: 'Allahu Akbar', ar: 'ٱللَّٰهُ أَكْبَرُ', ph: 'Allâhou akbar', fr: 'Allah est le plus grand.', src: 'Hadith rapporté par Muslim : takbir après la prière.', goal: 33 },
  { id: 'astaghfirullah', cat: 'dhikr', title: 'Astaghfirullah', ar: 'أَسْتَغْفِرُ ٱللَّٰهَ', ph: 'Astaghfirou Llâh', fr: 'Je demande pardon à Allah.', src: 'Le Prophète ﷺ la répétait plus de soixante-dix fois par jour (Bukhari).', goal: 100 },
  { id: 'lailaha', cat: 'dhikr', title: 'La ilaha illallah', ar: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ', ph: 'Lâ ilâha illa Llâh', fr: "Il n'y a de divinité digne d'adoration qu'Allah.", src: 'Le meilleur dhikr selon un hadith rapporté par Tirmidhi.', goal: 100 },
  { id: 'hawqala', cat: 'dhikr', title: 'Hawqala', ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ', ph: 'Lâ hawla wa lâ qouwwata illâ bi-Llâh', fr: "Il n'y a de force ni de puissance qu'en Allah.", src: 'Appelée « un trésor du Paradis » (Bukhari et Muslim).', goal: 100 },
  { id: 'bihamdihi', cat: 'dhikr', title: 'SubhanAllah wa bihamdihi', ar: 'سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ', ph: 'Soubhâna Llâhi wa bi-hamdih', fr: 'Gloire à Allah et par Sa louange.', src: 'Hadith rapporté par Bukhari et Muslim.', goal: 100 },
  { id: 'hasbunallah', cat: 'dhikr', title: "Hasbunallahu wa ni'mal Wakil", ar: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', ph: "Hasbounallâhou wa ni'mal-Wakîl", fr: "Allah nous suffit, Il est notre meilleur Garant.", src: "Parole d'Ibrahim ﷺ dans le feu et du Prophète ﷺ face à la menace (Bukhari), citée dans le Coran 3:173.", tips: ["Rythme recommandé : 450 fois par jour (soit 90 fois après chacune des 5 prières quotidiennes) pour la protection divine, la sérénité face aux épreuves et le dénouement des situations difficiles."], goal: 450 },
  { id: 'salat-nur', cat: 'salat', title: 'Salat an-Nûr adh-Dhâtî', ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ، النُّورِ الذَّاتِي وَالسِّرِّ السَّارِي فِي سَائِرِ الأَسْمَاءِ وَالصِّفَاتِ', ph: "Allâhoumma salli wa sallim wa bârik ʿalâ Sayyidinâ Mouhammadin, an-Noûriz-Zâtî was-Sirris-Sârî fî sâ'iril-Asmâ'i was-Sifât", fr: "Ô Allah, prie, salue et bénis notre maître Muhammad, la Lumière essentielle et le Secret qui circule dans l'ensemble des Noms et des Attributs.", src: "Recommandations de wird transmises dans la pratique soufie ; ce ne sont pas des règles fixées par un hadith.", tips: ["Wird quotidien recommandé : 100 fois par jour (idéalement 20 fois après chacune des 5 prières, environ 10 minutes).", "3 fois après le Fajr : minimum rapide pour la protection du jour.", "41 fois par jour : rythme léger pour la paix du cœur et l'ouverture (rizq).", "500 fois par jour : usage ponctuel pour une épreuve ou un besoin urgent (100 fois après chaque prière)."], goal: 100 },
  { id: 'salat-courte', cat: 'salat', title: 'Salat courte sur le Prophète ﷺ', ar: 'ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ', ph: 'Allâhoumma salli ʿalâ Mouhammad', fr: 'Ô Allah, prie sur Muhammad.', src: "Quiconque prie sur moi une fois, Allah priera sur lui dix fois (Muslim).", goal: 100 },
  { id: 'salat-ibrahimiyya', cat: 'salat', title: 'Salat Ibrahimiyya', ar: 'ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ', ph: 'Allâhoumma salli ʿalâ Mouhammadin wa ʿalâ âli Mouhammad, kamâ sallayta ʿalâ Ibrâhîma wa ʿalâ âli Ibrâhîm, innaka Hamîdoun Majîd', fr: "Ô Allah, prie sur Muhammad et sur la famille de Muhammad comme Tu as prié sur Ibrahim et sur la famille d'Ibrahim. Tu es Digne de louange et de gloire.", src: 'Formule complète enseignée par le Prophète ﷺ à ses compagnons (Bukhari et Muslim).', tips: ['Elle se récite aussi dans le tachahhoud de la prière.', 'Objectif par défaut : 100 fois.'], goal: 100 },
  { id: 'salat-ibrahimiyya-complete', cat: 'salat', title: 'Salat Ibrahimiyya complète (avec Bârik)', ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ', ph: "Allâhoumma salli 'alâ Mouhammadin wa 'alâ âli Mouhammadin, kamâ sallayta 'alâ Ibrâhîma wa 'alâ âli Ibrâhîma, innaka Hamîdoun Majîd. Allâhoumma bârik 'alâ Mouhammadin wa 'alâ âli Mouhammadin, kamâ bârakta 'alâ Ibrâhîma wa 'alâ âli Ibrâhîma, innaka Hamîdoun Majîd", fr: "Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Ibrahim et sur la famille d'Ibrahim, Tu es certes Digne de louange et de gloire. Ô Allah, bénis Muhammad et la famille de Muhammad, comme Tu as béni Ibrahim et la famille d'Ibrahim, Tu es certes Digne de louange et de gloire.", src: "Formule complète enseignée par le Prophète ﷺ à ses compagnons (Bukhari et Muslim).", tips: ["Objectif par défaut : 100 fois."], goal: 100 },
  { id: 'salat-fatih', cat: 'salat', title: 'Salat al-Fatih', ar: 'ٱللَّٰهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ ٱلْفَاتِحِ لِمَا أُغْلِقَ، وَٱلْخَاتِمِ لِمَا سَبَقَ، نَاصِرِ ٱلْحَقِّ بِٱلْحَقِّ، وَٱلْهَادِي إِلَىٰ صِرَاطِكَ ٱلْمُسْتَقِيمِ، وَعَلَىٰ آلِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ ٱلْعَظِيمِ', ph: "Allâhoumma salli ʿalâ sayyidinâ Mouhammadin il-Fâtihi limâ oughliq, wal-khâtimi limâ sabaq, nâsiril-haqqi bil-haqq, wal-hâdî ilâ sirâtikal-moustaqîm, wa ʿalâ âlihi haqqa qadrihi wa miqdârihil-ʿazîm", fr: "Ô Allah, prie sur notre maître Muhammad, celui qui ouvre ce qui était fermé et scelle ce qui a précédé, qui soutient la vérité par la vérité et guide vers Ton chemin droit, ainsi que sur sa famille, à la mesure de son rang et de sa grandeur.", src: 'Formule de salat transmise dans la tradition soufie.', goal: 100 },
  { id: 'salat-nariyah', cat: 'salat', title: 'Salat an-Nâriyah (at-Tafrijiyya)', ar: 'اللَّهُمَّ صَلِّ صَلَاةً كَامِلَةً وَسَلِّمْ سَلَامًا تَامًّا عَلَىٰ سَيِّدِنَا مُحَمَّدٍ الَّذِي تَنْحَلُّ بِهِ الْعُقَدُ، وَتَنْفَرِجُ بِهِ الْكُرَبُ، وَتُقْضَىٰ بِهِ الْحَوَائِجُ، وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِمِ، وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيمِ، وَعَلَىٰ آلِهِ وَصَحْبِهِ فِي كُلِّ لَمْحَةٍ وَنَفَسٍ بِعَدَدِ كُلِّ مَعْلُومٍ لَكَ', ph: "Allâhoumma salli salâtan kâmilatan wa sallim salâman tâmman ʿalâ sayyidinâ Mouhammadinil-ladhî tanhallou bihil-ʿouqad, wa tanfariju bihil-kourab, wa touqdâ bihil-hawâ'ij, wa tounâlou bihir-raghâ'ibou wa housnoul-khawâtim, wa youstasqal-ghamâmou bi-wajhihil-karîm, wa ʿalâ âlihi wa sahbihi fî koulli lamhatin wa nafasin bi-ʿadadi koulli maʿloumin laka", fr: "Ô Allah, prie d'une prière parfaite et salue d'un salut complet notre maître Muhammad, par qui se dénouent les nœuds, se dissipent les peines, s'accomplissent les besoins, s'obtiennent les désirs et les belles fins, et par le noble visage de qui l'on demande la pluie aux nuages ; ainsi que sur sa famille et ses compagnons, à chaque instant et à chaque souffle, autant que tout ce que Tu connais.", src: "Formule transmise dans la tradition soufie ; elle est recommandée pour dissiper les soucis et obtenir l'exaucement des besoins.", tips: ["41 fois : rythme courant.", "4444 fois : récitation ponctuelle pour une grande nécessité, selon la tradition (utilisez « Personnalisé… » pour fixer cet objectif)."], goal: 41 },
  { id: 'salat-munjiyah', cat: 'salat', title: 'Salat al-Munjiyah (Tunjîna)', ar: 'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِينَا بِهَا مِنْ جَمِيعِ الْأَهْوَالِ وَالْآفَاتِ، وَتَقْضِي لَنَا بِهَا جَمِيعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ', ph: "Allâhoumma salli ʿalâ sayyidinâ Mouhammadin salâtan tounjînâ bihâ min jamîʿil-ahwâli wal-âfât, wa taqdî lanâ bihâ jamîʿal-hâjât, wa touttahhirounâ bihâ min jamîʿis-sayyi'ât, wa tarfaʿounâ bihâ ʿindaka aʿlad-darajât, wa touballighounâ bihâ aqsal-ghâyâti min jamîʿil-khayrâti fil-hayâti wa baʿdal-mamât", fr: "Ô Allah, prie sur notre maître Muhammad d'une prière par laquelle Tu nous sauves de toutes les frayeurs et calamités, Tu nous accordes tous nos besoins, Tu nous purifies de tous les péchés, Tu nous élèves auprès de Toi aux plus hauts degrés et Tu nous fais atteindre le but ultime de tous les biens, dans cette vie et après la mort.", src: "Formule transmise dans la tradition soufie ; elle est recommandée pour la délivrance et la protection dans les épreuves.", tips: ["Objectif par défaut : 100 fois."], goal: 100 },
  { id: 'salat-tibb', cat: 'salat', title: 'Salat Tibb al-Qulûb', ar: 'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ طِبِّ الْقُلُوبِ وَدَوَائِهَا، وَعَافِيَةِ الْأَبْدَانِ وَشِفَائِهَا، وَنُورِ الْأَبْصَارِ وَضِيَائِهَا، وَعَلَىٰ آلِهِ وَصَحْبِهِ وَسَلِّمْ', ph: "Allâhoumma salli ʿalâ sayyidinâ Mouhammadin tibbil-qouloûbi wa dawâ'ihâ, wa ʿâfiyatil-abdâni wa shifâ'ihâ, wa noûril-abṣâri wa diyâ'ihâ, wa ʿalâ âlihi wa sahbihi wa sallim", fr: "Ô Allah, prie sur notre maître Muhammad, remède des cœurs et leur guérison, santé des corps et leur rétablissement, lumière des regards et leur clarté, ainsi que sur sa famille et ses compagnons, et accorde-leur le salut.", src: "Formule transmise dans la tradition soufie ; elle est recommandée pour la médecine et la lumière des cœurs.", tips: ["Objectif par défaut : 100 fois."], goal: 100 },
  { id: 'salat-ummi', cat: 'salat', title: 'Salat al-Ummî', ar: 'اللَّهُمَّ صَلِّ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَىٰ آلِهِ وَصَحْبِهِ وَسَلِّمْ', ph: "Allâhoumma salli ʿalâ Sayyidinâ Mouhammadin-in-Nabiyyil-Oummiyyi wa ʿalâ âlihi wa sahbihi wa sallim", fr: "Ô Allah, prie sur notre maître Muhammad, le Prophète illettré, ainsi que sur sa famille et ses compagnons, et accorde-leur le salut.", src: "Pratique du vendredi après la prière de l'après-midi. Le hadith qui la rapporte est jugé faible par plusieurs savants ; elle reste une prière sur le Prophète ﷺ, louable en elle-même.", tips: ["80 fois le vendredi.", "100 fois les autres jours."], goal: 80 },
  { id: 'ayat-kursi', cat: 'wird', title: 'Ayat al-Kursi', ar: 'ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ٱلْحَىُّ ٱلْقَيُّومُ ۚ لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُۥ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ ۗ مَن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَىْءٍ مِّنْ عِلْمِهِۦٓ إِلَّا بِمَا شَآءَ ۚ وَسِعَ كُرْسِيُّهُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ ۖ وَلَا يَـُٔودُهُۥ حِفْظُهُمَا ۚ وَهُوَ ٱلْعَلِىُّ ٱلْعَظِيمُ', ph: "Allâhou lâ ilâha illâ houwa, al-Hayyou al-Qayyoûm, lâ ta'khoudhouhou sinatoun wa lâ nawm, lahou mâ fis-samâwâti wa mâ fil-ard...", fr: "Allah ! Il n'y a de divinité que Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient ce qui est dans les cieux et sur la terre... Il est le Très Haut, le Très Grand.", src: 'Sourate Al-Baqara, verset 255. Protection recommandée matin, soir et après la prière.', goal: 1 },
  { id: 'ikhlas', cat: 'wird', title: 'Sourate Al-Ikhlas', ar: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ', ph: "Qoul houwa Llâhou ahad. Allâhou-s-samad. Lam yalid wa lam youlad. Wa lam yakoun lahou koufouwan ahad.", fr: "Dis : « Il est Allah, Unique. Allah, le Seul à être imploré. Il n'a pas engendré et n'a pas été engendré. Et nul n'est égal à Lui. »", src: 'Sourate 112. À réciter trois fois matin et soir (Abu Dawud, Tirmidhi).', goal: 3 },
  { id: 'sayyid-istighfar', cat: 'wird', title: "Sayyid al-Istighfar (la maîtresse des demandes de pardon)", ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', ph: "Allâhoumma Anta Rabbî lâ ilâha illâ Anta, khalaqtanî wa anâ 'abdouka, wa anâ 'alâ 'ahdika wa wa'dika masta-ta'tou, a'oûdhou bika min charri mâ sana'tou, aboû-ou laka bini'matika 'alayya, wa aboû-ou bidhanbî faghfir lî fa-innahou lâ yaghfiroudh-dhounoûba illâ Anta", fr: "Ô Allah, Tu es mon Seigneur, il n'y a de divinité digne d'adoration que Toi. Tu m'as créé et je suis Ton serviteur, et je me conforme autant que je le peux à mon engagement et à ma promesse envers Toi. Je cherche refuge auprès de Toi contre le mal que j'ai commis. Je reconnais Tes bienfaits envers moi et je reconnais mes péchés. Pardonne-moi donc, car nul autre que Toi ne pardonne les péchés.", src: "Rapporté par Bukhari : le Prophète ﷺ l'a appelée « sayyid al-istighfâr », la maîtresse des demandes de pardon.", tips: ["À réciter une fois le matin et une fois le soir.", "Le hadith insiste pour la dire avec foi et conviction."], goal: 3 },
  { id: 'hasbiyallah', cat: 'wird', title: 'Hasbiyallah', ar: 'حَسْبِىَ ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ ٱلْعَرْشِ ٱلْعَظِيمِ', ph: "Hasbiya Llâhou lâ ilâha illâ houwa, ʿalayhi tawakkaltou wa houwa Rabbou-l-ʿarshi-l-ʿazîm", fr: "Allah me suffit. Il n'y a de divinité que Lui. En Lui je place ma confiance, et Il est le Seigneur du Trône immense.", src: 'Coran 9:129. Rapportée pour le matin et le soir (Abu Dawud).', goal: 7 },
  { id: 'dua-parents', cat: 'dua', title: 'Pour les parents', ar: 'رَّبِّ ٱرْحَمْهُمَا كَمَا رَبَّيَانِى صَغِيرًا', ph: 'Rabbi-rhamhoumâ kamâ rabbayânî saghîrâ', fr: "Seigneur, fais-leur miséricorde comme ils m'ont élevé tout petit.", src: 'Coran 17:24.', goal: 3 },
  { id: 'dua-rabbana', cat: 'dua', title: 'Le bien ici-bas et dans l\'au-delà', ar: 'رَبَّنَآ ءَاتِنَا فِى ٱلدُّنْيَا حَسَنَةً وَفِى ٱلْـَٔاخِرَةِ حَسَنَةً وَقِنَا عَذَابَ ٱلنَّارِ', ph: "Rabbanâ âtinâ fid-dounyâ hasanatan wa fil-âkhirati hasanatan wa qinâ ʿadhâban-nâr", fr: "Seigneur, accorde-nous une belle part ici-bas, une belle part dans l'au-delà, et protège-nous du châtiment du Feu.", src: 'Coran 2:201. Invocation très fréquente du Prophète ﷺ (Bukhari).', goal: 7 },
  { id: 'dua-yunus', cat: 'dua', title: 'Invocation de Yunus (apaisement)', ar: 'لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّٰلِمِينَ', ph: "Lâ ilâha illâ anta soubhânaka innî kountou mina-z-zâlimîn", fr: "Pas de divinité en dehors de Toi ! Gloire à Toi ! J'ai été au nombre des injustes.", src: 'Coran 21:87. Le Prophète ﷺ a dit qu\'Allah répond à celui qui l\'invoque ainsi (Tirmidhi).', goal: 33 },
  { id: 'dua-defunt', cat: 'defunts', title: 'Invocation pour un défunt', ar: 'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ، وَاغْسِلْهُ بِالمَاءِ وَالثَّلْجِ وَالبَرَدِ، وَنَقِّهِ مِنَ الخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ', ph: "Allâhoumma-ghfir lahou war-hamhou, wa 'âfihi wa'fou 'anhou, wa akrim nouzoulahou, wa wassi' moudkhalahou, waghsilhou bil-mâ-i wath-thalji wal-baradi, wa naqqihi minal-khatâyâ kamâ naqqaytath-thawbal-abyada minad-danasi, wa abdilhou dâran khayran min dârihi", fr: "Ô Allah, pardonne-lui et fais-lui miséricorde, accorde-lui le salut et absous-le, honore sa demeure et élargis sa tombe. Lave-le avec l'eau, la neige et la grêle, et purifie-le des péchés comme Tu purifies le vêtement blanc de la souillure, et donne-lui une demeure meilleure que la sienne.", src: "Invocation du Prophète ﷺ lors de la prière funéraire (Muslim).", tips: ["Pour une femme, dire « lahâ / war-hamhâ » ; pour plusieurs défunts, dire « lahoum / war-hamhoum »."], goal: 7 },
  { id: 'dua-parents-defunts', cat: 'defunts', title: 'Pour les parents (vivants ou décédés)', ar: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', ph: "Rabbir-hamhoumâ kamâ rabbayânî saghîrâ", fr: "Seigneur, fais-leur miséricorde à tous deux comme ils m'ont élevé tout petit.", src: "Coran 17:24. Valable pour des parents vivants comme pour des parents décédés.", tips: ["Objectif par défaut : 33 fois."], goal: 33 },
  { id: 'dua-croyants-defunts', cat: 'defunts', title: 'Pour l\'ensemble des croyants décédés', ar: 'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا', ph: "Allâhoumma-ghfir lihayyinâ wa mayyitinâ, wa châhidinâ wa ghâ-ibinâ, wa saghîrinâ wa kabîrinâ, wa dhakarinâ wa ounthânâ", fr: "Ô Allah, pardonne à nos vivants et à nos morts, à ceux qui sont présents et à ceux qui sont absents, à nos jeunes et à nos vieux, à nos hommes et à nos femmes.", src: "Invocation du Prophète ﷺ lors de la prière funéraire (Abu Dawud, Tirmidhi).", tips: ["Objectif par défaut : 11 fois."], goal: 11 }
];

const NOMS = [["ٱلرَّحْمَٰنُ","Ar-Rahmân","Le Tout Miséricordieux"],["ٱلرَّحِيمُ","Ar-Rahîm","Le Très Miséricordieux"],["ٱلْمَلِكُ","Al-Malik","Le Souverain"],["ٱلْقُدُّوسُ","Al-Quddûs","Le Très Saint"],["ٱلسَّلَامُ","As-Salâm","La Paix"],["ٱلْمُؤْمِنُ","Al-Mu'min","Celui qui donne la sécurité"],["ٱلْمُهَيْمِنُ","Al-Muhaymin","Le Protecteur"],["ٱلْعَزِيزُ","Al-'Azîz","Le Tout-Puissant"],["ٱلْجَبَّارُ","Al-Jabbâr","Le Contraignant"],["ٱلْمُتَكَبِّرُ","Al-Mutakabbir","Le Majestueux"],["ٱلْخَالِقُ","Al-Khâliq","Le Créateur"],["ٱلْبَارِئُ","Al-Bâri'","Le Producteur"],["ٱلْمُصَوِّرُ","Al-Musawwir","Le Formateur"],["ٱلْغَفَّارُ","Al-Ghaffâr","Le Grand Pardonneur"],["ٱلْقَهَّارُ","Al-Qahhâr","Le Dominateur"],["ٱلْوَهَّابُ","Al-Wahhâb","Le Grand Donateur"],["ٱلرَّزَّاقُ","Ar-Razzâq","Le Pourvoyeur"],["ٱلْفَتَّاحُ","Al-Fattâh","Celui qui ouvre"],["ٱلْعَلِيمُ","Al-'Alîm","L'Omniscient"],["ٱلْقَابِضُ","Al-Qâbid","Celui qui resserre"],["ٱلْبَاسِطُ","Al-Bâsit","Celui qui étend"],["ٱلْخَافِضُ","Al-Khâfid","Celui qui abaisse"],["ٱلرَّافِعُ","Ar-Râfi'","Celui qui élève"],["ٱلْمُعِزُّ","Al-Mu'izz","Celui qui honore"],["ٱلْمُذِلُّ","Al-Mudhill","Celui qui humilie"],["ٱلسَّمِيعُ","As-Samî'","L'Audient"],["ٱلْبَصِيرُ","Al-Basîr","Le Clairvoyant"],["ٱلْحَكَمُ","Al-Hakam","Le Juge"],["ٱلْعَدْلُ","Al-'Adl","Le Juste"],["ٱللَّطِيفُ","Al-Latîf","Le Subtil"],["ٱلْخَبِيرُ","Al-Khabîr","Le Parfaitement Informé"],["ٱلْحَلِيمُ","Al-Halîm","Le Longanime"],["ٱلْعَظِيمُ","Al-'Azîm","Le Très Grand"],["ٱلْغَفُورُ","Al-Ghafûr","Le Pardonneur"],["ٱلشَّكُورُ","Ash-Shakûr","Le Très Reconnaissant"],["ٱلْعَلِيُّ","Al-'Alî","Le Très Haut"],["ٱلْكَبِيرُ","Al-Kabîr","Le Grand"],["ٱلْحَفِيظُ","Al-Hafîz","Le Gardien"],["ٱلْمُقِيتُ","Al-Muqît","Le Nourricier"],["ٱلْحَسِيبُ","Al-Hasîb","Celui qui suffit et demande compte"],["ٱلْجَلِيلُ","Al-Jalîl","Le Sublime"],["ٱلْكَرِيمُ","Al-Karîm","Le Généreux"],["ٱلرَّقِيبُ","Ar-Raqîb","Le Vigilant"],["ٱلْمُجِيبُ","Al-Mujîb","Celui qui exauce"],["ٱلْوَاسِعُ","Al-Wâsi'","Le Vaste"],["ٱلْحَكِيمُ","Al-Hakîm","Le Sage"],["ٱلْوَدُودُ","Al-Wadûd","Le Très Aimant"],["ٱلْمَجِيدُ","Al-Majîd","Le Glorieux"],["ٱلْبَاعِثُ","Al-Bâ'ith","Celui qui ressuscite"],["ٱلشَّهِيدُ","Ash-Shahîd","Le Témoin"],["ٱلْحَقُّ","Al-Haqq","La Vérité"],["ٱلْوَكِيلُ","Al-Wakîl","Le Garant"],["ٱلْقَوِيُّ","Al-Qawî","Le Fort"],["ٱلْمَتِينُ","Al-Matîn","L'Inébranlable"],["ٱلْوَلِيُّ","Al-Walî","Le Protecteur, l'Allié"],["ٱلْحَمِيدُ","Al-Hamîd","Le Digne de louange"],["ٱلْمُحْصِي","Al-Muhsî","Celui qui dénombre"],["ٱلْمُبْدِئُ","Al-Mubdi'","Celui qui commence la création"],["ٱلْمُعِيدُ","Al-Mu'îd","Celui qui ramène à la vie"],["ٱلْمُحْيِي","Al-Muhyî","Celui qui donne la vie"],["ٱلْمُمِيتُ","Al-Mumît","Celui qui donne la mort"],["ٱلْحَيُّ","Al-Hayy","Le Vivant"],["ٱلْقَيُّومُ","Al-Qayyûm","Celui qui subsiste par Lui-même"],["ٱلْوَاجِدُ","Al-Wâjid","Celui qui trouve tout"],["ٱلْمَاجِدُ","Al-Mâjid","Le Noble"],["ٱلْوَاحِدُ","Al-Wâhid","L'Unique"],["ٱلْأَحَدُ","Al-Ahad","L'Un"],["ٱلصَّمَدُ","As-Samad","Le Seul à être imploré"],["ٱلْقَادِرُ","Al-Qâdir","Le Capable"],["ٱلْمُقْتَدِرُ","Al-Muqtadir","Le Tout Puissant"],["ٱلْمُقَدِّمُ","Al-Muqaddim","Celui qui avance"],["ٱلْمُؤَخِّرُ","Al-Mu'akhkhir","Celui qui retarde"],["ٱلْأَوَّلُ","Al-Awwal","Le Premier"],["ٱلْآخِرُ","Al-Âkhir","Le Dernier"],["ٱلظَّاهِرُ","Az-Zâhir","L'Apparent"],["ٱلْبَاطِنُ","Al-Bâtin","Le Caché"],["ٱلْوَالِي","Al-Wâlî","Le Maître"],["ٱلْمُتَعَالِي","Al-Muta'âlî","Le Très Élevé"],["ٱلْبَرُّ","Al-Barr","Le Bienfaisant"],["ٱلتَّوَّابُ","At-Tawwâb","Celui qui accueille le repentir"],["ٱلْمُنْتَقِمُ","Al-Muntaqim","Celui qui punit"],["ٱلْعَفُوُّ","Al-'Afuww","Celui qui efface les fautes"],["ٱلرَّءُوفُ","Ar-Ra'ûf","Le Très Compatissant"],["مَالِكُ ٱلْمُلْكِ","Mâlik-ul-Mulk","Le Maître du Royaume"],["ذُو ٱلْجَلَالِ وَٱلْإِكْرَامِ","Dhul-Jalâli wal-Ikrâm","Le Détenteur de la Majesté et de la Générosité"],["ٱلْمُقْسِطُ","Al-Muqsit","L'Équitable"],["ٱلْجَامِعُ","Al-Jâmi'","Celui qui rassemble"],["ٱلْغَنِيُّ","Al-Ghanî","Le Riche par Lui-même"],["ٱلْمُغْنِي","Al-Mughnî","Celui qui enrichit"],["ٱلْمَانِعُ","Al-Mâni'","Celui qui empêche"],["ٱلضَّارُّ","Ad-Dârr","Celui qui afflige"],["ٱلنَّافِعُ","An-Nâfi'","Celui qui avantage"],["ٱلنُّورُ","An-Nûr","La Lumière"],["ٱلْهَادِي","Al-Hâdî","Le Guide"],["ٱلْبَدِيعُ","Al-Badî'","Le Créateur sans modèle"],["ٱلْبَاقِي","Al-Bâqî","Le Subsistant"],["ٱلْوَارِثُ","Al-Wârith","L'Héritier"],["ٱلرَّشِيدُ","Ar-Rashîd","Celui qui guide vers le droit chemin"],["ٱلصَّبُورُ","As-Sabûr","Le Très Patient"]];
/* Deux formes pour chaque Nom : Récitation (« Al-… ») et Invocation (« Yâ … », sans l'article, usage du wird). */
const NOM_SPECIAL = {
  'مَالِكُ ٱلْمُلْكِ': ['يَا مَالِكَ ٱلْمُلْكِ', 'Yâ Mâlika-l-Mulk', 'Ô Maître du Royaume'],
  'ذُو ٱلْجَلَالِ وَٱلْإِكْرَامِ': ['يَا ذَا ٱلْجَلَالِ وَٱلْإِكْرَامِ', 'Yâ Dhal-Jalâli wal-Ikrâm', 'Ô Détenteur de la Majesté et de la Générosité']
};
function vocativeArabic(ar) {
  if (NOM_SPECIAL[ar]) return NOM_SPECIAL[ar][0];
  let rest = ar.replace(/^\u0671\u0644\u0652?/, '');
  const first = /^(.)([\u064B-\u0652\u0670]*)/.exec(rest);
  if (first) rest = first[1] + first[2].replace('\u0651', '') + rest.slice(first[0].length);
  return 'يَا ' + rest;
}
function vocativePhonetic(ar, ph) {
  if (NOM_SPECIAL[ar]) return NOM_SPECIAL[ar][1];
  return 'Yâ ' + ph.replace(/^(Al|Ar|As|At|Ash|Az|An|Ad|Adh)-/, '');
}
function vocativeFrench(ar, fr) {
  if (NOM_SPECIAL[ar]) return NOM_SPECIAL[ar][2];
  return 'Ô ' + fr.replace(/^(Le |La |Les |L')/, '');
}
NOMS.forEach((n, i) => {
  DUAS.push({
    id: 'nom-' + (i + 1), cat: 'noms', n: i + 1,
    arAl: n[0], phAl: n[1], frAl: n[2],
    arYa: vocativeArabic(n[0]), phYa: vocativePhonetic(n[0], n[1]), frYa: vocativeFrench(n[0], n[2]),
    title: '', ar: '', ph: '', fr: '',
    src: 'Asma ul-Husna, les plus beaux Noms d\'Allah (Coran 7:180).',
    tips: ['Objectif par défaut : 99 fois.', 'Mode Invocation (Yâ …) pour le wird sur le chapelet ; mode Récitation (Al-…) pour lire la liste.'],
    goal: 99
  });
});
function applyNomsMode() {
  const invocation = state.nomsMode !== 'recitation';
  DUAS.filter((d) => d.cat === 'noms').forEach((d) => {
    d.ar = invocation ? d.arYa : d.arAl;
    d.ph = invocation ? d.phYa : d.phAl;
    d.fr = invocation ? d.frYa : d.frAl;
    d.title = d.n + '. ' + d.ph;
  });
}
function updateNomsToggle() {
  $('#nomsToggle').hidden = category !== 'noms';
  const invocation = state.nomsMode !== 'recitation';
  $('#modeInvocation').setAttribute('aria-pressed', invocation);
  $('#modeRecitation').setAttribute('aria-pressed', !invocation);
}

const CATEGORIES = [['all', 'Tout'], ['dhikr', 'Tasbih & Dhikr'], ['salat', 'Salat ala an-Nabi'], ['wird', 'Wird matin & soir'], ['dua', 'Duas essentiels'], ['defunts', 'Défunts & Parents'], ['noms', '99 Noms d\'Allah'], ['mine', 'Mes ajouts']];
const MATERIALS = ["Bois d'ébène", 'Ambre miel', 'Pierre de jade', 'Perle nacrée'];
const STORAGE_KEY = 'nur-tasbih-v1';
const SLOT = 64;
const SWIPE = 35;

const state = { theme: 'light', sound: true, vib: true, mat: 0, goal: 33, cur: 'subhanallah', count: 0, ph: true, fr: true, ar: 1.8, cardOpen: true, region: 'Dakar', prayerCache: null, reminder: { on: false, delay: 15, dua: 'hasbunallah', goal: 0 }, reminded: {}, nomsMode: 'invocation', adhan: { on: false, voice: 'mecque' }, adhanDone: {}, mosque: false, days: {}, total: 0, custom: [] };
let category = 'all';

try { Object.assign(state, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); } catch (e) { /* stockage indisponible */ }

const $ = (selector) => document.querySelector(selector);
const app = $('#app');
const col = $('#col');
const track = $('#track');

function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignoré */ } }
function allDuas() { return DUAS.concat(state.custom); }
function current() { return allDuas().find((d) => d.id === state.cur) || DUAS[0]; }
function todayKey() { return new Date().toISOString().slice(0, 10); }
function toast(message) { const t = $('#toast'); t.textContent = message; t.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove('show'), 1800); }

/* ---------- Audio : « tath » synthétisé ---------- */
let audioCtx = null;
let noiseBuffer = null;
function getAudio() {
  if (!audioCtx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
    noiseBuffer = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.06), audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}
function clack(ctx, when, pitch, big) {
  const length = big ? 0.14 : 0.018;
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(950 * pitch, when);
  osc.frequency.exponentialRampToValueAtTime(260 * pitch, when + length);
  oscGain.gain.setValueAtTime(big ? 0.9 : 0.7, when);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, when + length);
  osc.connect(oscGain).connect(ctx.destination);
  osc.start(when);
  osc.stop(when + length + 0.02);
  const noise = ctx.createBufferSource();
  const band = ctx.createBiquadFilter();
  const noiseGain = ctx.createGain();
  noise.buffer = noiseBuffer;
  band.type = 'bandpass';
  band.frequency.value = 1300 * pitch;
  band.Q.value = 4;
  noiseGain.gain.setValueAtTime(0.6, when);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.03);
  noise.connect(band).connect(noiseGain).connect(ctx.destination);
  noise.start(when);
  noise.stop(when + 0.05);
}
function tath(milestone) {
  if (!state.sound || state.mosque) return;
  const ctx = getAudio();
  if (!ctx) return;
  const pitch = (milestone ? 0.7 : 1) * (1 + (Math.random() * 0.08 - 0.04));
  clack(ctx, ctx.currentTime, pitch, milestone);
  if (milestone) clack(ctx, ctx.currentTime + 0.09, pitch * 0.9, true);
}

/* ---------- Chapelet ---------- */
function isSeparator(n) { return n > 0 && (n % 33 === 0 || (state.goal > 0 && n === state.goal)); }

function pseudoRandom(n, k) {
  const x = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function renderBeads() {
  const rows = Math.ceil(track.clientHeight / SLOT) + 3;
  col.innerHTML = '';
  for (let i = 0; i < rows; i++) {
    const n = state.count + 2 - i;
    const bead = document.createElement('div');
    bead.className = 'bead' + (isSeparator(n) ? ' imam' : '');
    bead.style.top = ((i - 1) * SLOT + (isSeparator(n) ? -5 : 4)) + 'px';
    bead.style.setProperty('--lx', (24 + pseudoRandom(n, 1) * 18).toFixed(1) + '%');
    bead.style.setProperty('--ly', (20 + pseudoRandom(n, 2) * 16).toFixed(1) + '%');
    bead.style.setProperty('--hx', (9 + pseudoRandom(n, 3) * 10).toFixed(1) + 'px');
    bead.style.setProperty('--hy', (6 + pseudoRandom(n, 4) * 7).toFixed(1) + 'px');
    bead.style.filter = 'brightness(' + (0.9 + pseudoRandom(n, 5) * 0.18).toFixed(3) + ')';
    col.appendChild(bead);
  }
}

function renderCard() {
  const d = current();
  $('#duaTitle').textContent = d.title;
  $('#duaAr').textContent = d.ar || '';
  $('#duaPh').textContent = d.ph || '';
  $('#duaFr').textContent = d.fr || '';
  $('#duaPh').classList.toggle('hidden', !state.ph);
  $('#duaFr').classList.toggle('hidden', !state.fr);
  $('#togPh').setAttribute('aria-pressed', state.ph);
  $('#togFr').setAttribute('aria-pressed', state.fr);
  document.documentElement.style.setProperty('--arabic-size', state.ar + 'rem');
  const tips = Array.isArray(d.tips) ? d.tips : [];
  const list = $('#duaTips');
  list.innerHTML = '';
  tips.forEach((tip) => { const li = document.createElement('li'); li.textContent = tip; list.appendChild(li); });
  $('#duaSrc').textContent = d.src || '';
  $('#duaMerit').hidden = !d.src && !tips.length;
  $('#duaBody').hidden = !state.cardOpen;
  $('#duaCard').classList.toggle('collapsed', !state.cardOpen);
  $('#cardToggle').setAttribute('aria-expanded', state.cardOpen);
  $('#playBtn').hidden = !d.ar;
}

function renderCounter() {
  $('#counter').textContent = state.count;
  const goal = state.goal;
  $('#progText').textContent = goal ? Math.min(state.count, goal) + ' / ' + goal : state.count + ' / ∞';
  $('#barFill').style.width = goal ? Math.min(100, (state.count / goal) * 100) + '%' : '0%';
}

const PRESET_GOALS = [33, 99, 100, 1000, 0];
function renderGoalSelect() {
  const select = $('#goalSel');
  const customOption = select.querySelector('option[value="custom"]');
  if (PRESET_GOALS.includes(state.goal)) {
    customOption.textContent = 'Personnalisé…';
    select.value = String(state.goal);
  } else {
    customOption.textContent = state.goal + ' (perso)';
    select.value = 'custom';
  }
}
function openGoalDialog() {
  const input = $('#goalInput');
  input.value = state.goal > 0 ? state.goal : '';
  $('#goalDlg').showModal();
  input.focus();
  input.select();
}

function renderToolbar() {
  renderGoalSelect();
  $('#soundIcon').className = 'ph-thin ' + (state.sound ? 'ph-speaker-high' : 'ph-speaker-slash');
  $('#soundBtn').setAttribute('aria-pressed', state.sound);
  $('#vibBtn').setAttribute('aria-pressed', state.vib);
  $('#matName').textContent = MATERIALS[state.mat];
  app.dataset.mat = state.mat;
}

let busy = false;
function commit() {
  if (busy) return;
  busy = true;
  col.style.transition = 'transform 0.13s cubic-bezier(0.4, 0, 0.9, 0.5)';
  col.style.transform = 'translateY(' + SLOT + 'px)';
  setTimeout(() => {
    state.count++;
    state.total++;
    const key = todayKey();
    state.days[key] = (state.days[key] || 0) + 1;
    const milestone = state.count % 33 === 0 || (state.goal > 0 && state.count === state.goal);
    col.style.transition = 'none';
    renderBeads();
    col.style.transform = 'translateY(0)';
    renderCounter();
    tath(milestone);
    if (navigator.vibrate && (state.vib || state.mosque)) navigator.vibrate(state.mosque ? (milestone ? [25, 30, 25] : 4) : (milestone ? [80, 40, 80] : 8));
    if (state.goal > 0 && state.count === state.goal) toast('Objectif atteint : ' + state.goal + ' grains');
    save();
    busy = false;
  }, 130);
}

let dragging = false;
let startY = 0;
let startTime = 0;
track.addEventListener('pointerdown', (e) => {
  if (busy) return;
  dragging = true;
  startY = e.clientY;
  startTime = Date.now();
  track.setPointerCapture(e.pointerId);
});
track.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dy = Math.max(0, e.clientY - startY);
  if (dy >= SWIPE) { dragging = false; commit(); return; }
  col.style.transition = 'none';
  col.style.transform = 'translateY(' + dy * 0.7 + 'px)';
});
function release(e) {
  if (!dragging) return;
  dragging = false;
  const moved = Math.abs(e.clientY - startY);
  if (e.type === 'pointerup' && moved < 8 && Date.now() - startTime < 350) { commit(); return; }
  col.style.transition = 'transform 0.25s cubic-bezier(0.3, 1.6, 0.5, 1)';
  col.style.transform = 'translateY(0)';
}
track.addEventListener('pointerup', release);
track.addEventListener('pointercancel', release);
window.addEventListener('resize', renderBeads);
if ('ResizeObserver' in window) { new ResizeObserver(() => { if (!busy && !dragging) renderBeads(); }).observe(track); }

/* ---------- Lecture vocale du texte arabe ---------- */
const PLAY_ICON = '<i class="ph-thin ph-play"></i>';
const STOP_ICON = '<i class="ph-thin ph-stop"></i>';
let reading = false;

function setReading(on) {
  reading = on;
  const button = $('#playBtn');
  button.innerHTML = on ? STOP_ICON : PLAY_ICON;
  button.setAttribute('aria-pressed', on);
  button.setAttribute('aria-label', on ? 'Arrêter la lecture' : 'Écouter la lecture du texte arabe');
}
function stopReading() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  setReading(false);
}
function startReading() {
  const d = current();
  if (!d.ar) { toast('Pas de texte arabe à lire'); return; }
  if (!('speechSynthesis' in window)) { toast('Lecture vocale non prise en charge sur cet appareil'); return; }
  const voices = window.speechSynthesis.getVoices();
  const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar')) || null;
  if (voices.length > 0 && !arabicVoice) { toast('Aucune voix arabe installée sur cet appareil'); return; }
  const utterance = new SpeechSynthesisUtterance(d.ar);
  utterance.lang = 'ar-SA';
  if (arabicVoice) utterance.voice = arabicVoice;
  utterance.rate = 0.8;
  utterance.onend = () => setReading(false);
  utterance.onerror = () => setReading(false);
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  setReading(true);
}
$('#playBtn').onclick = () => { if (reading) stopReading(); else startReading(); };

/* ---------- Dialogues ---------- */
function confirmAction(text, onYes) {
  $('#confirmText').textContent = text;
  const dlg = $('#confirmDlg');
  dlg.showModal();
  $('#confirmYes').onclick = () => { dlg.close(); onYes(); };
  $('#confirmNo').onclick = () => dlg.close();
}

/* ---------- Recueil ---------- */
function normalize(s) { return (s || '').normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').toLowerCase(); }

function renderCats() {
  const box = $('#cats');
  box.innerHTML = '';
  CATEGORIES.forEach(([id, label]) => {
    const b = document.createElement('button');
    b.textContent = label;
    b.className = id === category ? 'on' : '';
    b.onclick = () => { category = id; renderCats(); renderList(); };
    box.appendChild(b);
  });
}

function renderList() {
  updateNomsToggle();
  const q = normalize($('#search').value);
  const items = allDuas().filter((d) => (category === 'all' || d.cat === category) && (!q || normalize(d.title + ' ' + d.ph + ' ' + d.fr + ' ' + d.ar).includes(q)));
  const list = $('#list');
  list.innerHTML = '';
  if (!items.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = category === 'mine' ? 'Rien ici pour l\'instant. Touchez « Ajouter » pour écrire votre propre invocation.' : 'Rien trouvé pour cette recherche.';
    list.appendChild(li);
    return;
  }
  items.forEach((d) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    const title = document.createElement('b');
    title.textContent = d.title;
    const small = document.createElement('small');
    small.textContent = (d.src || 'Invocation personnelle') + ' · Objectif ' + (d.goal || '∞');
    b.append(title, small);
    if (Array.isArray(d.tips) && d.tips.length) {
      const tips = document.createElement('small');
      tips.className = 'tips';
      tips.textContent = d.tips.join(' · ');
      b.appendChild(tips);
    }
    if (d.ar) {
      const ar = document.createElement('span');
      ar.className = 'ar-preview';
      ar.lang = 'ar';
      ar.textContent = d.ar;
      b.appendChild(ar);
    }
    b.onclick = () => selectDua(d);
    li.appendChild(b);
    list.appendChild(li);
  });
}

function selectDua(d) {
  stopReading();
  state.cur = d.id;
  state.goal = d.goal || 0;
  state.count = 0;
  save();
  renderCard();
  renderToolbar();
  renderCounter();
  showView('tasbih');
  renderBeads();
}

/* ---------- Suivi ---------- */
function renderStats() {
  const today = state.days[todayKey()] || 0;
  let streak = 0;
  const d = new Date();
  if (!today) d.setDate(d.getDate() - 1);
  while (state.days[d.toISOString().slice(0, 10)] > 0) { streak++; d.setDate(d.getDate() - 1); }
  $('#stToday').textContent = today;
  $('#stStreak').textContent = streak;
  $('#stTotal').textContent = state.total;
}

/* ---------- Navigation & réglages ---------- */
function showView(name) {
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('on', v.id === 'view-' + name));
  document.querySelectorAll('.nav').forEach((n) => n.classList.toggle('on', n.dataset.view === name));
  if (name === 'suivi') renderStats();
  if (name === 'recueil') renderList();
  if (name === 'tasbih') renderBeads();
}
document.querySelectorAll('.nav').forEach((n) => n.addEventListener('click', () => showView(n.dataset.view)));

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $('#themeIcon').className = 'ph-thin ' + (state.theme === 'dark' ? 'ph-sun' : 'ph-moon');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = state.mosque ? '#000000' : (state.theme === 'dark' ? '#08100C' : '#F7F5EE');
}
$('#themeBtn').onclick = () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); };
$('#togPh').onclick = () => { state.ph = !state.ph; renderCard(); save(); };
$('#togFr').onclick = () => { state.fr = !state.fr; renderCard(); save(); };
$('#arMinus').onclick = () => { state.ar = Math.max(1.2, +(state.ar - 0.2).toFixed(1)); renderCard(); save(); };
$('#arPlus').onclick = () => { state.ar = Math.min(3, +(state.ar + 0.2).toFixed(1)); renderCard(); save(); };
$('#goalSel').onchange = (e) => {
  if (e.target.value === 'custom') { renderGoalSelect(); openGoalDialog(); return; }
  state.goal = parseInt(e.target.value, 10);
  renderGoalSelect();
  renderCounter();
  renderBeads();
  save();
};
$('#goalEdit').onclick = openGoalDialog;
$('#goalCancel').onclick = () => $('#goalDlg').close();
$('#goalForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const value = parseInt($('#goalInput').value, 10);
  if (!(value >= 1 && value <= 100000)) { toast('Entrez un nombre entre 1 et 100000'); return; }
  state.goal = value;
  $('#goalDlg').close();
  renderGoalSelect();
  renderCounter();
  renderBeads();
  save();
  toast('Objectif : ' + value);
});
$('#cardToggle').onclick = () => { state.cardOpen = !state.cardOpen; renderCard(); save(); };
$('#soundBtn').onclick = () => { state.sound = !state.sound; renderToolbar(); save(); if (state.sound) tath(false); };
$('#vibBtn').onclick = () => { state.vib = !state.vib; renderToolbar(); save(); if (state.vib && navigator.vibrate) navigator.vibrate(20); };
$('#matBtn').onclick = () => { state.mat = (state.mat + 1) % MATERIALS.length; renderToolbar(); save(); };
$('#resetBtn').onclick = () => confirmAction('Recommencer depuis le début ?', () => { state.count = 0; renderCounter(); renderBeads(); save(); });
$('#search').addEventListener('input', renderList);

$('#addBtn').onclick = () => $('#addDlg').showModal();
$('#addCancel').onclick = () => $('#addDlg').close();
$('#addForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  state.custom.push({ id: 'c' + Date.now(), cat: 'mine', title: f.get('title').trim(), ar: f.get('ar').trim(), ph: f.get('ph').trim(), fr: f.get('fr').trim(), src: '', goal: parseInt(f.get('goal'), 10) || 33 });
  save();
  e.target.reset();
  $('#addDlg').close();
  category = 'mine';
  renderCats();
  renderList();
  toast('Invocation ajoutée');
});

$('#exportBtn').onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'nur-tasbih-mon-avancee.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
$('#importBtn').onclick = () => $('#importFile').click();
$('#importFile').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      Object.assign(state, JSON.parse(reader.result));
      save();
      init();
      toast('Sauvegarde retrouvée');
    } catch (err) { toast('Ce fichier n\'est pas une sauvegarde valide'); }
  };
  reader.readAsText(file);
  e.target.value = '';
};
$('#resetStatsBtn').onclick = () => confirmAction('Effacer tout votre suivi ? Cette action est définitive.', () => { state.days = {}; state.total = 0; save(); renderStats(); });

/* ---------- Horaires de prière du Sénégal ---------- */
const REGIONS = {
  'Dakar': [14.6928, -17.4467], 'Thiès': [14.7910, -16.9359], 'Touba / Diourbel': [14.8500, -15.8833],
  'Saint-Louis': [16.0179, -16.4896], 'Kaolack': [14.1652, -16.0753], 'Ziguinchor': [12.5681, -16.2719],
  'Louga': [15.6144, -16.2240], 'Tambacounda': [13.7707, -13.6673], 'Kolda': [12.8830, -14.9500],
  'Fatick': [14.3390, -16.4111], 'Kaffrine': [14.1059, -15.5508], 'Kédougou': [12.5579, -12.1743],
  'Matam': [15.6559, -13.2554], 'Sédhiou': [12.7080, -15.5569]
};
const PRAYERS = [
  { key: 'Fajr', name: 'Fajr', wolof: 'Subh' },
  { key: 'Dhuhr', name: 'Dhuhr', wolof: 'Tisbar' },
  { key: 'Asr', name: 'Asr', wolof: 'Takusaan' },
  { key: 'Maghrib', name: 'Maghrib', wolof: 'Timis' },
  { key: 'Isha', name: 'Isha', wolof: 'Guéwé' }
];
let timings = null;
let loadedFor = '';

function pad(n) { return String(n).padStart(2, '0'); }
function localDateKey() { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function prayerDate(hhmm, dayOffset) {
  const parts = hhmm.split(':');
  const d = new Date();
  d.setDate(d.getDate() + (dayOffset || 0));
  d.setHours(parseInt(parts[0], 10), parseInt(parts[1], 10), 0, 0);
  return d;
}

const REFERENCE = {
  /* Calendrier Baxdaad TV : Subh, Tisbar, Takusaan, Timis, Guéwé. Le jour affiché sur l'image était « Jeudi 02 », mais le 2 décembre 2026 est un mercredi : date prise = jeudi 3 décembre. À corriger ici si besoin. */
  date: '2026-12-03',
  times: {
    'Touba / Diourbel': ['05:58', '13:23', '16:23', '18:40', '19:51'],
    'Dakar': ['06:04', '13:29', '16:29', '18:46', '19:57'],
    'Fatick': ['06:00', '13:25', '16:25', '18:42', '19:53'],
    'Louga': ['05:56', '13:21', '16:21', '18:38', '19:49'],
    'Kaolack': ['06:00', '13:25', '16:25', '18:42', '19:53'],
    'Kolda': ['05:53', '13:18', '16:18', '18:35', '19:46'],
    'Matam': ['05:53', '13:18', '16:18', '18:35', '19:46'],
    'Saint-Louis': ['05:56', '13:21', '16:21', '18:38', '19:48'],
    'Tambacounda': ['05:50', '13:15', '16:15', '18:32', '19:43'],
    'Thiès': ['06:02', '13:27', '16:27', '18:44', '19:55'],
    'Ziguinchor': ['06:00', '13:25', '16:25', '18:42', '19:53']
  }
};
/* Régions absentes du tableau : on reprend le décalage de la ville voisine. */
const REFERENCE_FALLBACK = { 'Kaffrine': 'Kaolack', 'Kédougou': 'Tambacounda', 'Sédhiou': 'Kolda' };

function toMinutes(hhmm) { const p = hhmm.split(':'); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
function fromMinutes(total) { const t = ((total % 1440) + 1440) % 1440; return pad(Math.floor(t / 60)) + ':' + pad(t % 60); }

async function fetchAladhan(coords, day, month, year) {
  const url = 'https://api.aladhan.com/v1/timings/' + pad(day) + '-' + pad(month) + '-' + year
    + '?latitude=' + coords[0] + '&longitude=' + coords[1] + '&method=3';
  const response = await fetch(url);
  if (!response.ok) throw new Error('http');
  const json = await response.json();
  return json.data;
}

/* Décalage (en minutes) entre le calendrier de référence et le calcul d'Aladhan, calculé une seule fois par région. */
async function getCalibration(region) {
  const saved = state.calibration && state.calibration[region];
  if (saved && saved.date === REFERENCE.date) return saved.offsets;
  const referenceRegion = REFERENCE.times[region] ? region : REFERENCE_FALLBACK[region];
  const parts = REFERENCE.date.split('-').map(Number);
  const data = await fetchAladhan(REGIONS[referenceRegion], parts[2], parts[1], parts[0]);
  const offsets = {};
  PRAYERS.forEach((p, i) => { offsets[p.key] = toMinutes(REFERENCE.times[referenceRegion][i]) - toMinutes(data.timings[p.key].slice(0, 5)); });
  state.calibration = state.calibration || {};
  state.calibration[region] = { date: REFERENCE.date, offsets: offsets };
  return offsets;
}

async function loadTimings(force) {
  const key = localDateKey();
  loadedFor = key;
  const cached = state.prayerCache;
  if (!force && cached && cached.date === key && cached.region === state.region && cached.cal === REFERENCE.date) {
    timings = Object.assign({}, cached, { offline: false });
    renderPrayers();
    return;
  }
  const coords = REGIONS[state.region] || REGIONS.Dakar;
  const now = new Date();
  try {
    const offsets = await getCalibration(state.region);
    const data = await fetchAladhan(coords, now.getDate(), now.getMonth() + 1, now.getFullYear());
    const times = {};
    PRAYERS.forEach((p) => { times[p.key] = fromMinutes(toMinutes(data.timings[p.key].slice(0, 5)) + offsets[p.key]); });
    const hijri = data.date.hijri;
    timings = { date: key, region: state.region, cal: REFERENCE.date, times: times, hijri: hijri.day + ' ' + hijri.month.en + ' ' + hijri.year + ' H', offline: false };
    state.prayerCache = timings;
    save();
  } catch (err) {
    if (cached && cached.region === state.region) {
      timings = Object.assign({}, cached, { offline: true });
    } else {
      timings = null;
      toast('Horaires indisponibles : connectez-vous une fois à internet');
    }
  }
  renderPrayers();
}

function renderPrayers() {
  const greg = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('#prGreg').textContent = greg.charAt(0).toUpperCase() + greg.slice(1);
  $('#prHijri').textContent = timings ? timings.hijri : '';
  const list = $('#prList');
  list.innerHTML = '';
  if (timings) {
    PRAYERS.forEach((p) => {
      const li = document.createElement('li');
      li.dataset.key = p.key;
      const label = document.createElement('span');
      label.className = 'pr-name';
      label.textContent = p.name;
      const small = document.createElement('small');
      small.textContent = p.wolof;
      label.appendChild(small);
      const time = document.createElement('b');
      time.textContent = timings.times[p.key];
      li.append(label, time);
      list.appendChild(li);
    });
  }
  $('#prNote').textContent = !timings ? 'Les horaires apparaîtront dès la première connexion.'
    : timings.offline ? 'Hors ligne : derniers horaires enregistrés (' + timings.date + ').' : 'Horaires de ' + state.region + ' · calés sur le calendrier Baxdaad TV.';
  updateCountdown();
}

function updateCountdown() {
  const label = $('#prCountdown');
  if (!timings) { label.textContent = '--'; return; }
  const now = new Date();
  let nextIndex = -1;
  let nextDate = null;
  PRAYERS.forEach((p, i) => {
    const d = prayerDate(timings.times[p.key]);
    if (nextIndex === -1 && d > now) { nextIndex = i; nextDate = d; }
  });
  if (nextIndex === -1) { nextIndex = 0; nextDate = prayerDate(timings.times.Fajr, 1); }
  const currentIndex = (nextIndex + PRAYERS.length - 1) % PRAYERS.length;
  const seconds = Math.max(0, Math.floor((nextDate - now) / 1000));
  label.textContent = PRAYERS[nextIndex].name + ' dans ' + pad(Math.floor(seconds / 3600)) + 'h ' + pad(Math.floor((seconds % 3600) / 60)) + 'm ' + pad(seconds % 60) + 's';
  document.querySelectorAll('#prList li').forEach((li) => {
    li.classList.toggle('next', li.dataset.key === PRAYERS[nextIndex].key);
    li.classList.toggle('now', li.dataset.key === PRAYERS[currentIndex].key);
  });
}

function tick() {
  if (loadedFor !== localDateKey()) loadTimings(false);
  updateCountdown();
  checkAdhan();
}

/* ---------- Adhan automatique ---------- */
/* Ajoutez vos fichiers MP3 (libres de droits) dans le dossier audio/ : sans fichier, le carillon synthétisé prend le relais. */
const ADHAN_SOURCES = { mecque: 'audio/adhan-mecque.mp3', touba: 'audio/adhan-touba.mp3', muadin: 'audio/adhan-muadin.mp3' };
let adhanAudio = null;
let adhanTimer = null;

document.addEventListener('pointerdown', () => { getAudio(); }, { once: true });

function adhanChime() {
  const ctx = getAudio();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = t0 + i * 0.7;
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.35, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 2.3);
  });
}
function stopAdhan() {
  clearTimeout(adhanTimer);
  if (adhanAudio) { adhanAudio.pause(); adhanAudio = null; }
  $('#adhanStop').hidden = true;
}
const ADHAN_EXTENSIONS = ['mp3', 'm4a', 'ogg', 'wav', 'aac', 'opus'];
const adhanReady = {};
const adhanProblem = {};

function loadAudio(url) {
  return new Promise((resolve, reject) => {
    const audio = new Audio();
    const timer = setTimeout(() => { cleanup(); reject(new Error('délai dépassé')); }, 15000);
    function cleanup() { clearTimeout(timer); audio.removeEventListener('error', fail); audio.removeEventListener('loadeddata', ok); }
    function fail() { cleanup(); reject(new Error('illisible')); }
    function ok() { cleanup(); resolve(audio); }
    audio.addEventListener('error', fail);
    audio.addEventListener('loadeddata', ok);
    audio.preload = 'auto';
    audio.src = url;
    audio.load();
  });
}
/* Cherche le fichier du muezzin (même nom, extensions courantes) et le précharge. */
async function findAdhan(voice) {
  const main = ADHAN_SOURCES[voice];
  const base = main.replace(/\.[a-z0-9]+$/i, '');
  const urls = [main].concat(ADHAN_EXTENSIONS.map((e) => base + '.' + e).filter((u) => u !== main));
  let found = false;
  for (const url of urls) {
    try {
      const head = await fetch(url, { method: 'HEAD' });
      if (!head.ok) continue;
      found = true;
      return { audio: await loadAudio(url), found: true };
    } catch (e) { /* on essaie le suivant */ }
  }
  return { audio: null, found: found };
}
async function prepareAdhan(voice) {
  if (voice === 'carillon' || !ADHAN_SOURCES[voice]) return null;
  if (adhanReady[voice]) return adhanReady[voice];
  const result = await findAdhan(voice);
  if (result.audio) { adhanReady[voice] = result.audio; delete adhanProblem[voice]; } else { adhanProblem[voice] = result.found ? 'format illisible' : 'fichier introuvable'; }
  return adhanReady[voice] || null;
}
async function playAdhan(preview) {
  stopAdhan();
  const voice = state.adhan.voice;
  if (voice === 'carillon' || !ADHAN_SOURCES[voice]) { adhanChime(); return; }
  let audio = adhanReady[voice];
  if (!audio) { toast('Chargement de l\'Adhan…'); audio = await prepareAdhan(voice); }
  if (!audio) { toast('Adhan indisponible (' + adhanProblem[voice] + ' : ' + ADHAN_SOURCES[voice] + '). Carillon joué.'); adhanChime(); return; }
  adhanAudio = audio;
  audio.currentTime = 0;
  audio.onended = stopAdhan;
  try {
    await audio.play();
    $('#adhanStop').hidden = false;
    if (preview) adhanTimer = setTimeout(stopAdhan, 15000);
  } catch (e) {
    stopAdhan();
    if (e && e.name === 'NotAllowedError') toast('Touchez à nouveau pour autoriser le son de l\'Adhan');
    else { toast('Lecture impossible : carillon joué'); adhanChime(); }
  }
}
function announceAdhan(prayer) {
  if (state.mosque) {
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    toast('Adhan de ' + prayer.wolof);
    return;
  }
  toast('Adhan de ' + prayer.wolof);
  playAdhan(false);
}
function checkAdhan() {
  if (!state.adhan.on || !timings) return;
  const today = localDateKey();
  Object.keys(state.adhanDone).forEach((k) => { if (k.indexOf(today) !== 0) delete state.adhanDone[k]; });
  const now = Date.now();
  PRAYERS.forEach((p) => {
    const due = prayerDate(timings.times[p.key]).getTime();
    const id = today + '-' + p.key;
    if (now >= due && now < due + 60000 && !state.adhanDone[id]) {
      state.adhanDone[id] = 1;
      save();
      announceAdhan(p);
    }
  });
}
function renderAdhanUi() {
  if (state.adhan.voice !== 'carillon' && !ADHAN_SOURCES[state.adhan.voice]) { state.adhan.voice = 'mecque'; save(); }
  $('#adhanOn').checked = state.adhan.on;
  $('#adhanVoice').value = state.adhan.voice;
  prepareAdhan(state.adhan.voice);
}
function setNomsMode(mode) {
  state.nomsMode = mode;
  applyNomsMode();
  save();
  updateNomsToggle();
  renderList();
  renderCard();
  fillReminderDuas();
}
$('#modeInvocation').onclick = () => setNomsMode('invocation');
$('#modeRecitation').onclick = () => setNomsMode('recitation');

$('#adhanOn').onchange = (e) => { state.adhan.on = e.target.checked; save(); if (state.adhan.on) { getAudio(); toast('Adhan activé : gardez l\'application ouverte'); } };
$('#adhanVoice').onchange = (e) => { state.adhan.voice = e.target.value; save(); prepareAdhan(state.adhan.voice); };
$('#adhanTest').onclick = () => { if (state.mosque) { toast('Mode Mosquée : le son est coupé'); return; } playAdhan(true); };
$('#adhanStop').onclick = stopAdhan;

/* ---------- Mode Mosquée ---------- */
function applyMosque() {
  app.classList.toggle('mosque', state.mosque);
  $('#mosqueBtn').setAttribute('aria-pressed', state.mosque);
  applyTheme();
}
$('#mosqueBtn').onclick = () => {
  state.mosque = !state.mosque;
  if (state.mosque) stopAdhan();
  applyMosque();
  save();
  toast(state.mosque ? 'Mode Mosquée : noir, silence, vibration discrète' : 'Mode Mosquée désactivé');
};

/* ---------- Boussole Qibla ---------- */
const KAABA = { lat: 21.4225, lng: 39.8262 };
let qiblaPosition = null;
let heading = null;
let smoothHeading = null;
let wasAligned = false;
let sensorListening = false;

function qiblaBearing(lat, lng) {
  const rad = Math.PI / 180;
  const phi1 = lat * rad;
  const phi2 = KAABA.lat * rad;
  const dLambda = (KAABA.lng - lng) * rad;
  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  return ((Math.atan2(y, x) / rad) + 360) % 360;
}
function currentPosition() {
  if (qiblaPosition) return qiblaPosition;
  const region = REGIONS[state.region] || REGIONS.Dakar;
  return { lat: region[0], lng: region[1], label: state.region };
}
function renderQibla() {
  const pos = currentPosition();
  const qibla = qiblaBearing(pos.lat, pos.lng);
  const rotation = heading === null ? 0 : -heading;
  $('#dial').setAttribute('transform', 'rotate(' + rotation.toFixed(1) + ')');
  $('#kaabaMark').setAttribute('transform', 'rotate(' + qibla.toFixed(1) + ')');
  const compass = $('#compass');
  let text = 'Qibla : ' + qibla.toFixed(1) + '° depuis le Nord (sens horaire) · ' + pos.label;
  let aligned = false;
  if (heading !== null) {
    const diff = ((qibla - heading + 540) % 360) - 180;
    aligned = Math.abs(diff) <= 3;
    text += ' · Cap : ' + Math.round(heading) + '° · Écart : ' + (diff > 0 ? '+' : '') + Math.round(diff) + '°';
  } else {
    text += ' · Mode manuel : placez le Nord vers le haut, puis tournez-vous de ' + qibla.toFixed(1) + '° vers la droite.';
  }
  compass.classList.toggle('aligned', aligned);
  if (aligned && !wasAligned && navigator.vibrate) navigator.vibrate(50);
  wasAligned = aligned;
  $('#qiblaInfo').textContent = text;
}
function onOrientation(event) {
  let value = null;
  if (typeof event.webkitCompassHeading === 'number') value = event.webkitCompassHeading;
  else if ((event.absolute === true || event.type === 'deviceorientationabsolute') && event.alpha !== null) value = (360 - event.alpha) % 360;
  if (value === null) return;
  if (screen.orientation && typeof screen.orientation.angle === 'number') value = (value + screen.orientation.angle) % 360;
  if (smoothHeading === null) smoothHeading = value;
  const delta = ((value - smoothHeading + 540) % 360) - 180;
  smoothHeading = (smoothHeading + delta * 0.25 + 360) % 360;
  heading = smoothHeading;
  renderQibla();
}
async function startCompass() {
  if (!('DeviceOrientationEvent' in window)) { toast('Aucun capteur : mode manuel'); return; }
  try {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      const answer = await DeviceOrientationEvent.requestPermission();
      if (answer !== 'granted') { toast('Accès à la boussole refusé'); return; }
    }
    if (!sensorListening) {
      window.addEventListener('deviceorientationabsolute', onOrientation, true);
      window.addEventListener('deviceorientation', onOrientation, true);
      sensorListening = true;
    }
    setTimeout(() => { if (heading === null) toast('Aucun capteur détecté : mode manuel'); }, 2500);
  } catch (e) { toast('Boussole indisponible : mode manuel'); }
}
function stopCompass() {
  window.removeEventListener('deviceorientationabsolute', onOrientation, true);
  window.removeEventListener('deviceorientation', onOrientation, true);
  sensorListening = false;
  heading = null;
  smoothHeading = null;
  wasAligned = false;
}
function openQibla() {
  $('#qiblaDlg').showModal();
  renderQibla();
  startCompass();
}
$('#qiblaBtn').onclick = openQibla;
$('#qiblaOpen').onclick = openQibla;
$('#qiblaClose').onclick = () => $('#qiblaDlg').close();
$('#qiblaDlg').addEventListener('close', stopCompass);
$('#qiblaSensor').onclick = startCompass;
$('#qiblaGps').onclick = () => {
  if (!navigator.geolocation) { toast('Position indisponible'); return; }
  navigator.geolocation.getCurrentPosition(
    (p) => { qiblaPosition = { lat: p.coords.latitude, lng: p.coords.longitude, label: 'votre position' }; renderQibla(); },
    () => toast('Position refusée : la région choisie est utilisée'),
    { enableHighAccuracy: false, timeout: 8000 }
  );
};

/* ---------- Rappel de wird après la prière ---------- */
function showWirdBanner(prayer) {
  $('#wirdText').textContent = "C'est l'heure de ton Wird après " + prayer.wolof + ' 📿';
  $('#wirdBanner').hidden = false;
}
function notifyWird(prayer) {
  if (pushActive) return;
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const body = "C'est l'heure de ton Wird après " + prayer.wolof + ' 📿';
  const options = { body: body, icon: 'icon-192.png', tag: 'nur-wird' };
  const fallback = () => { try { new Notification('Nûr Tasbih', options); } catch (e) { /* ignoré */ } };
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration().then((reg) => { if (reg) reg.showNotification('Nûr Tasbih', options); else fallback(); }).catch(fallback);
  } else { fallback(); }
}
function checkReminder() {
  if (!state.reminder.on || !timings) return;
  const today = localDateKey();
  Object.keys(state.reminded).forEach((k) => { if (k.indexOf(today) !== 0) delete state.reminded[k]; });
  const now = Date.now();
  PRAYERS.forEach((p) => {
    const due = prayerDate(timings.times[p.key]).getTime() + state.reminder.delay * 60000;
    const id = today + '-' + p.key;
    if (now >= due && now < due + 45 * 60000 && !state.reminded[id]) {
      state.reminded[id] = 1;
      save();
      showWirdBanner(p);
      notifyWird(p);
    }
  });
}
$('#wirdStart').onclick = () => {
  const d = allDuas().find((x) => x.id === state.reminder.dua) || current();
  selectDua(d);
  if (state.reminder.goal > 0) state.goal = state.reminder.goal;
  renderToolbar();
  renderCounter();
  renderBeads();
  save();
  $('#wirdBanner').hidden = true;
};
$('#wirdClose').onclick = () => { $('#wirdBanner').hidden = true; };

function renderReminderPanels() {
  document.querySelectorAll('.rem-box').forEach((box) => {
    box.innerHTML = '<label class="switch-row"><span>Rappel de Wird après chaque prière</span><span class="switch"><input type="checkbox" class="rem-on"><i class="slider"></i></span></label>'
      + '<div class="rem-opts"><label>Délai après l\'Adhan<select class="rem-delay"><option value="10">10 min</option><option value="15">15 min</option><option value="20">20 min</option></select></label>'
      + '<label>Invocation à lancer<select class="rem-dua"></select></label>'
      + '<label>Grains par rappel<input type="number" class="rem-goal" min="1" max="100000" placeholder="Objectif de l\'invocation"></label></div><p class="rem-hint"></p>';
    const on = box.querySelector('.rem-on');
    const delay = box.querySelector('.rem-delay');
    const dua = box.querySelector('.rem-dua');
    const goal = box.querySelector('.rem-goal');
    allDuas().forEach((d) => { const o = document.createElement('option'); o.value = d.id; o.textContent = d.title; dua.appendChild(o); });
    on.checked = state.reminder.on;
    delay.value = String(state.reminder.delay);
    dua.value = state.reminder.dua;
    goal.value = state.reminder.goal > 0 ? state.reminder.goal : '';
    const hint = box.querySelector('.rem-hint');
    if (state.reminder.on) {
      hint.textContent = !('Notification' in window) ? 'Notifications indisponibles ici : seul le bandeau dans l\'application sera affiché.'
        : Notification.permission === 'granted' ? (pushActive ? 'Rappels envoyés par le serveur : ils arrivent même quand l\'application est fermée.' : 'Notification et bandeau actifs tant que l\'application est ouverte ou en arrière-plan.')
        : 'Notifications non autorisées : seul le bandeau dans l\'application sera affiché.';
    }
    on.onchange = async () => {
      state.reminder.on = on.checked;
      if (on.checked && 'Notification' in window && Notification.permission === 'default') {
        try { await Notification.requestPermission(); } catch (e) { /* ignoré */ }
      }
      save();
      renderReminderPanels();
      checkReminder();
      syncPush();
    };
    delay.onchange = () => { state.reminder.delay = parseInt(delay.value, 10); save(); renderReminderPanels(); syncPush(); };
    dua.onchange = () => { state.reminder.dua = dua.value; save(); renderReminderPanels(); syncPush(); };
    goal.onchange = () => { const v = parseInt(goal.value, 10); state.reminder.goal = v >= 1 && v <= 100000 ? v : 0; save(); renderReminderPanels(); syncPush(); };
  });
}

function fillRegions() {
  const select = $('#regionSel');
  if (!select.options.length) {
    Object.keys(REGIONS).forEach((name) => { const o = document.createElement('option'); o.value = name; o.textContent = name; select.appendChild(o); });
    select.onchange = () => { state.region = select.value; save(); loadTimings(true); syncPush(); };
  }
  select.value = state.region;
}

/* ---------- Notifications push (serveur) ---------- */
/* Après avoir déployé le dossier push-server, collez son adresse ici, par exemple : 'https://nur-tasbih-push.onrender.com' */
const PUSH_SERVER = '';
let pushActive = false;

function pushSupported() {
  return Boolean(PUSH_SERVER) && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}
function urlBase64ToUint8Array(base64) {
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = atob(padded.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}
async function enablePush() {
  if (!pushSupported() || Notification.permission !== 'granted') return false;
  try {
    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      const keyResponse = await fetch(PUSH_SERVER + '/api/key');
      const keyJson = await keyResponse.json();
      subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(keyJson.key) });
    }
    const response = await fetch(PUSH_SERVER + '/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscription: subscription.toJSON(), region: state.region, delay: state.reminder.delay, duaId: state.reminder.dua, goal: state.reminder.goal })
    });
    pushActive = response.ok;
  } catch (e) { pushActive = false; }
  return pushActive;
}
async function disablePush() {
  if (!pushSupported()) return;
  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    if (subscription) {
      await fetch(PUSH_SERVER + '/api/unsubscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: subscription.endpoint }) });
      await subscription.unsubscribe();
    }
  } catch (e) { /* ignoré */ }
  pushActive = false;
}
async function syncPush() {
  if (!pushSupported()) return;
  if (state.reminder.on) await enablePush(); else await disablePush();
  renderReminderPanels();
}

document.addEventListener('visibilitychange', () => { if (!document.hidden) syncPush(); });

function startWirdById(duaId, goal) {
  const d = allDuas().find((x) => x.id === duaId) || current();
  selectDua(d);
  if (goal > 0) state.goal = goal;
  renderToolbar();
  renderCounter();
  renderBeads();
  save();
  $('#wirdBanner').hidden = true;
}
function handleLaunchParams() {
  const params = new URLSearchParams(location.search);
  const duaId = params.get('wird');
  if (!duaId) return;
  startWirdById(duaId, parseInt(params.get('goal'), 10) || 0);
  history.replaceState(null, '', location.pathname);
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'wird') startWirdById(e.data.duaId, e.data.goal || 0);
  });
}

setInterval(tick, 1000);
setInterval(checkReminder, 30000);

function init() {
  applyNomsMode();
  applyTheme();
  renderCard();
  renderToolbar();
  renderCounter();
  renderCats();
  renderList();
  renderStats();
  renderBeads();
  fillRegions();
  renderReminderPanels();
  loadTimings(false).then(checkReminder);
  syncPush();
  handleLaunchParams();
  applyMosque();
  renderAdhanUi();
}
init();

/* ---------- PWA : service worker et invitation d'installation ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

const installBanner = $('#installBanner');
let deferredInstall = null;
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;

function hideInstall(remember) {
  installBanner.hidden = true;
  if (remember) { try { sessionStorage.setItem('nur-install-dismissed', '1'); } catch (e) { /* ignoré */ } }
}
function dismissedThisSession() { try { return sessionStorage.getItem('nur-install-dismissed') === '1'; } catch (e) { return false; } }

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstall = e;
  if (!isStandalone && !dismissedThisSession()) installBanner.hidden = false;
});

$('#installYes').onclick = async () => {
  if (deferredInstall) {
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    hideInstall(false);
  } else {
    toast('Touchez Partager, puis « Sur l\'écran d\'accueil »');
  }
};
$('#installNo').onclick = () => hideInstall(true);
window.addEventListener('appinstalled', () => { hideInstall(false); toast('Application installée'); });

if (isIos && !isStandalone && !dismissedThisSession()) {
  $('#installHint').textContent = 'Touchez Partager, puis « Sur l\'écran d\'accueil ».';
  $('#installYes').textContent = 'Compris';
  $('#installYes').onclick = () => hideInstall(true);
  installBanner.hidden = false;
}
