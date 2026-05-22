    document.addEventListener('DOMContentLoaded', () => {
        
        //기본 요소 & 변수 세팅

        const $ = id => document.getElementById(id);
        const slider = $('year-slider'), timelineThumb = $('timeline-thumb'), thumbYearText = $('thumb-year-text');
        const infoView = $('info-view'), draggableBoxes = document.querySelectorAll('.draggable-box');
        const tooltip = $('region-tooltip'), activeRegionTitleEl = $('active-region-title');
        
        let currentYear = "2015", topZIndex = 100;

        const regionNames = {
            seoul: "Séoul", incheon: "Incheon", gyeonggi: "Gyeonggi-do", gangwon: "Gangwon-do",
            chungS: "Chungcheong du Sud", sejong: "Ville autonome spéciale de Sejong", daejeon: "Daejeon",
            chungN: "Chungcheong du Nord", gyeongN: "Gyeongsang du Nord", daegu: "Daegu",
            gyeongS: "Gyeonsang du Sud", ulsan: "Ulsan", busan: "Busan", jeollaN: "Jeolla du Nord",
            gwangju: "Gwangju", jeollaS: "Jeolla du Sud", jeju: "Province autonome spéciale de Jeju"
        };

        
        const regionId = new URLSearchParams(window.location.search).get('region') || 'seoul';
        const targetGroup = $(regionId);

        
        //초기 지역 세팅, 뒤로가기 & 좌측 하단 정보 패널 연동
       
        if (targetGroup) {
            targetGroup.classList.add('active-region');
            targetGroup.parentNode.appendChild(targetGroup);
        }
        
        if (activeRegionTitleEl && regionNames[regionId]) {
            activeRegionTitleEl.textContent = regionNames[regionId];
        }
        
        const backBtn = $('back-to-list');
        if (backBtn) {
            backBtn.addEventListener('click', () => window.location.href = '../index_FR.html');
        }

        const panelName = $('panel-region-name');
        const panelDesc = $('panel-region-desc');

        const regionDescriptions = {
            "seoul": `<div class="panel-iso">[ISO 3166-2: KR-11]</div>
            
            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Centre économique de la Corée, Séoul concentre les sièges sociaux, la finance et la tech. Cette hyper-concentration stimule une économie de services extrêmement développée.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Traversée par le fleuve Han et entourée de montagnes, l'espace constructible y est totalement saturé. Cela entraîne une verticalisation extrême de l'habitat urbain.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">Bien qu'elle attire continuellement les jeunes pour l'emploi, elle détient le taux de natalité le plus bas du pays. Cela accélère fortement le vieillissement de ses résidents permanents.</div>`,

            "busan":`<div class="panel-iso">[ISO 3166-2: KR-26]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text"> Premier port du pays, l'économie repose sur la logistique maritime, la construction navale et le tourisme balnéaire. La ville cherche aujourd'hui à se diversifier vers la finance maritime globale.</div>
            
            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Coincée entre l'océan au sud-est et des massifs montagneux à l'intérieur, l'expansion spatiale y est difficile. Son développement urbain s'étire donc tout au long des vallées et du littoral.</div> 

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">La ville subit un vieillissement démographique très rapide en raison du déclin de ses industries traditionnelles. L'exode des jeunes actifs vers la capitale pour trouver des emplois de bureau aggrave cette tendance.</div>`,
            
            
            "daegu":`<div class="panel-iso">[ISO 3166-2: KR-27]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Autrefois le cœur de l'industrie textile coréenne, l'économie lutte pour surmonter son déclin industriel. La ville tente de se restructurer vers la robotique et les technologies médicales de pointe.</div>
            
            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Située dans un grand bassin fermé et entouré de hautes montagnes, elle est réputée pour ses étés extrêmement chauds. Cette topographie isolée a historiquement favorisé une forte cohésion socioculturelle.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">La stagnation économique prolongée a entraîné une fuite continue de sa population jeune vers Séoul. En conséquence, Daegu est l'une des métropoles vieillissant le plus rapidement à l'intérieur des terres.</div>`,

                    
            "incheon":`<div class="panel-iso">[ISO 3166-2: KR-28]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Porte d'entrée mondiale avec son aéroport et son port maritime, l'économie prospère grâce à la logistique internationale. Le secteur manufacturier traditionnel est désormais complété par une puissante industrie biotechnologique.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Ville côtière de l'ouest, elle a considérablement étendu son territoire grâce à d'immenses projets de poldérisation. Ces terres gagnées sur la mer accueillent aujourd'hui de vastes villes nouvelles futuristes.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">Contrairement aux autres villes de province, elle maintient une croissance démographique stable. L'afflux continu de familles dans ses zones franches économiques rajeunit activement sa structure d'âge.</div>`,


            "gwangju":`<div class="panel-iso">[ISO 3166-2: KR-29]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Pôle économique majeur du sud-ouest, son industrie repose fortement sur la fabrication automobile de grands conglomérats. Elle investit aujourd'hui massivement pour devenir la capitale nationale de l'intelligence artificielle.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Située au cœur d'une vaste plaine agricole, elle bénéficie d'un terrain plat propice à une expansion urbaine radiale. Elle sert de plaque tournante logistique et culturelle pour toute la région environnante.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">Bien que sa population soit traditionnellement plus jeune que la moyenne rurale voisine, le manque d'opportunités tertiaires est un problème. Cela provoque une fuite constante des jeunes talents vers la région métropolitaine.</div>`,

            
            "daejeon":`<div class="panel-iso">[ISO 3166-2: KR-30]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Reconnue comme la capitale scientifique du pays, son économie est portée par les complexes de recherche gouvernementaux et les universités. Cet écosystème favorise la croissance de nombreuses startups technologiques de pointe.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Stratégiquement située au centre géographique exact de la Corée du Sud, elle est facilement accessible de partout. Elle fonctionne comme le nœud central du réseau de transport ferroviaire et routier national.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">La forte concentration d'instituts de recherche garantit un afflux régulier de jeunes chercheurs et d'étudiants d'élite. Cela permet à la ville de conserver une structure démographique hautement éduquée et relativement stable.</div>`,

            
            "ulsan":`<div class="panel-iso">[ISO 3166-2: KR-31]</div>
                    
            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">C'est le moteur industriel lourd incontesté de la Corée du Sud, générant une immense richesse manufacturière. L'économie est dominée par des conglomérats géants dans la construction automobile, les chantiers navals et la pétrochimie.</div>


            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Ville côtière du sud-est dotée de baies naturelles profondes, elle possède des conditions idéales pour l'exportation industrielle. Son urbanisme est organisé de manière tentaculaire autour des immenses usines bordant les côtes.</div>


            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">Elle affiche le PIB par habitant le plus élevé du pays, offrant de hauts salaires aux travailleurs qualifiés. Cependant, son industrie très centrée sur la main-d'œuvre masculine provoque un déséquilibre des genres et un départ des jeunes femmes.</div>`,



            "sejong":`<div class="panel-iso">[ISO 3166-2: KR-50]</div>


            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Ville purement administrative, son économie est presque entièrement structurée autour de l'appareil d'État. Les ministères gouvernementaux, les instituts de recherche affiliés et les services de proximité en forment la base absolue</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Ville nouvelle bâtie ex nihilo au centre du pays pour décentraliser le pouvoir de Séoul. Elle a été conçue avec un plan d'urbanisme circulaire intégrant de vastes espaces verts et des technologies de ville intelligente.</div>


            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">C'est l'anomalie démographique la plus frappante du pays, détenant la population la plus jeune et le taux de natalité le plus élevé. Cette vitalité est directement soutenue par la stabilité de l'emploi des fonctionnaires qui y résident.</div>`,

            

                    
            "gyeonggi":`<div class="panel-iso">[ISO 3166-2: KR-41]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Moteur économique écrasant, la province abrite les plus grands complexes de semi-conducteurs au monde et la technopole de Pangyo. Elle possède une base manufacturière diversifiée qui surpasse largement le reste du pays</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Vaste territoire enlaçant complètement Séoul, composé de plaines à l'ouest et de montagnes à l'est. Son paysage est marqué par l'étalement urbain massif et de vastes réseaux d'autoroutes reliant ses nombreuses villes satellites.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">C'est de loin la région la plus peuplée de Corée, absorbant la quasi-totalité de la croissance démographique nationale. Les jeunes ménages fuient les prix immobiliers exorbitants de la capitale pour s'y installer durablement.</div>`,

                    
            "gangwon":`<div class="panel-iso">[ISO 3166-2: KR-42]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">L'industrie manufacturière y est la plus faible du pays, rendant l'économie très dépendante de l'exploitation des ressources naturelles. Le tourisme de plein air (stations de ski, parcs nationaux) constitue la principale source de revenus régionaux.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Dominée par la longue et majestueuse chaîne de montagnes Taebaek, la région possède très peu de terres arables. Son isolement topographique, séparant la côte est de l'intérieur, en fait un sanctuaire naturel préservé.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">Affichant la densité de population la plus faible, elle souffre d'un exode rural constant et d'un vieillissement extrême. Un grand nombre de ses petites communes montagneuses font face à un risque imminent de disparition.</div>`,



                    
            "chungN":`<div class="panel-iso">[ISO 3166-2: KR-43]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Autrefois agricole, la province s'est agressivement transformée en un puissant hub de haute technologie. L'économie se concentre désormais sur les secteurs d'avenir : la bio-industrie, les produits pharmaceutiques et la production de batteries secondaires.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">C'est la seule province sud-coréenne n'ayant absolument aucun accès à la mer, enfermée au milieu des montagnes. Ce relief a longtemps freiné son développement avant que la construction d'infrastructures de transport ne la désenclave.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">Portée par l'expansion fulgurante de ses complexes industriels, elle attire une nouvelle main-d'œuvre qualifiée. Elle est ainsi l'une des rares provinces non-métropolitaines à afficher des signes de croissance et de rajeunissement démographique.</div>`,

                    
            "chungS":`<div class="panel-iso">[ISO 3166-2: KR-44]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">L'économie présente une forte dichotomie entre une industrie lourde côtière (sidérurgie, pétrochimie) et de vastes parcs technologiques (écrans, automobile). Le secteur de l'agriculture à grande échelle y conserve également un poids économique très important.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Formée de très vastes plaines fertiles s'étendant doucement vers la mer Jaune à l'ouest. Cette géographie offre des conditions idéales pour le commerce maritime avec la Chine, la construction de grandes usines et l'agriculture.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">La province montre un clivage démographique net : le nord, industrialisé et proche de la capitale, attire une population jeune et active. En revanche, le sud, profondément rural, fait face à un vieillissement accéléré et à une baisse de population.</div>`,


                    
            "jeollaN":`<div class="panel-iso">[ISO 3166-2: KR-45]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Historiquement reconnue comme le grenier à blé du pays, la province tente aujourd'hui une difficile transition économique. Elle investit massivement pour devenir le centre des énergies renouvelables et de la fibre de carbone.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Caractérisée par la très vaste plaine fertile de Honam à l'ouest et des chaînes montagneuses abruptes à l'est. Le gigantesque projet de poldérisation de Saemangeum redessine actuellement sa ligne côtière de manière spectaculaire.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">La région traverse une crise démographique profonde en raison du manque de bons emplois industriels. Cela entraîne une émigration constante de sa jeunesse, laissant derrière elle une population rurale fortement vieillie.</div>`,


            "jeollaS":`<div class="panel-iso">[ISO 3166-2: KR-46]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">L'économie est bâtie sur des secteurs primaires puissants comme l'agriculture et une immense industrie de la pêche. Parallèlement, elle abrite sur sa côte de gigantesques complexes de pétrochimie et des aciéries majeures.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Province située à la pointe sud-ouest du pays, célèbre pour son littoral extrêmement découpé en rias. Elle compte des milliers d'îles dispersées, ce qui rend le développement d'infrastructures de transport terrestre complexe et coûteux.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">Elle enregistre tristement le taux de vieillissement le plus élevé de toute la Corée du Sud. Le dépeuplement rapide de ses zones insulaires et de ses villages agricoles est devenu une urgence de niveau national.</div>`,

            
            "gyeongN":`<div class="panel-iso">[ISO 3166-2: KR-47]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Jadis le pilier industriel lourd de la Corée, l'économie régionale lutte contre le déclin prolongé de ses usines traditionnelles. Elle cherche activement à se moderniser en se tournant vers l'énergie nucléaire et la fabrication de batteries.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">C'est la plus vaste province du pays, caractérisée par un relief montagneux très accidenté à l'intérieur des terres. Sa très longue côte isolée le long de la mer de l'Est rend l'accès à certaines de ses régions particulièrement difficile.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">L'essoufflement de ses villes industrielles phares et l'isolement géographique de ses zones agricoles provoquent une double hémorragie démographique. C'est aujourd'hui l'une des régions perdant le plus d'habitants au profit de la capitale.</div>`,

                    
            "gyeongS":`<div class="panel-iso">[ISO 3166-2: KR-48]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">Base manufacturière de rang mondial, l'économie s'appuie historiquement sur l'industrie lourde et l'ingénierie. Elle abrite les plus grands chantiers navals du monde ainsi que le cœur de l'industrie aérospatiale et de la défense militaire coréenne.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Située à la pointe sud-est, elle bénéficie de côtes découpées très favorables à l'établissement de grands ports industriels. À l'intérieur, les vastes plaines fluviales du fleuve Nakdong soutiennent une agriculture spécialisée et lucrative.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">La récession mondiale de l'industrie navale dans les années 2010 a causé des destructions d'emplois massives dans la région. Cela a poussé une grande partie de la population active à émigrer, accélérant brutalement le vieillissement de la province.</div>`,

                    
            "jeju":`<div class="panel-iso">[ISO 3166-2: KR-49]</div>

            <div class="panel-subtitle">⚙️ Industrie et Économie</div>
            <div class="panel-text">L'économie de l'île est presque exclusivement et dangereusement dépendante du secteur des services. Elle est tirée par le tourisme de masse, l'hôtellerie de luxe et une agriculture très spécialisée, avec une quasi-absence d'industries manufacturières.</div>

            <div class="panel-subtitle">🗺️ Caractéristiques géographiques</div>
            <div class="panel-text">Plus grande île de Corée située loin au sud de la péninsule, elle a été entièrement formée par une ancienne activité volcanique. Son isolement géographique au milieu de l'océan lui a permis de forger un écosystème naturel et une culture uniques.</div>

            <div class="panel-subtitle">👥 Structure démographique</div>
            <div class="panel-text">Après avoir connu un pic d'immigration spectaculaire de citadins en quête d'une vie plus lente, la croissance démographique stagne aujourd'hui. La hausse fulgurante des prix de l'immobilier et le manque d'emplois qualifiés freinent les nouvelles arrivées.</div>`
        }


        if (panelName && regionNames[regionId]) {
            panelName.textContent = regionNames[regionId];
        }
        if (panelDesc) {
            panelDesc.innerHTML = regionDescriptions[regionId] || "Découvrez les statistiques démographiques.";
        }

    
        //슬라이더 로직//
        if (slider) {
            let autoPlayTimer;

            function updateSliderUI() {
                const min = +slider.min, max = +slider.max, val = +slider.value;
                timelineThumb.style.left = `calc(${((val - min) / (max - min) * 100 * 0.86) + 7}% - 125px)`;
                currentYear = val.toString(); 
                if (thumbYearText) thumbYearText.textContent = currentYear;
                updateBoxData(); 
            }

            //자동 재생 켜기 함수
            function startAutoPlay() {
                if (window.innerWidth <= 768) return;
                clearInterval(autoPlayTimer); 
                
                
                autoPlayTimer = setInterval(() => {
                    let nextVal = +slider.value + 10;
                    if (nextVal > +slider.max) nextVal = +slider.min; 
                    
                    slider.value = nextVal;
                    updateSliderUI();
                }, 2500); 
            }

            //자동 재생 끄기 함수
            function stopAutoPlay() {
                clearInterval(autoPlayTimer);
            }

            slider.addEventListener('input', () => {
                stopAutoPlay();
                updateSliderUI();
            });


            slider.addEventListener('change', () => {
                startAutoPlay();
            });

            
            startAutoPlay();
        }

        // [4] 데이터 업데이트 
        function updateBoxData() {
            const regionYearData = {
                "jeju": {
                    "2015": { "pop": "624 000", "density": "337", "aging": "135,1", "migration": "+14 000", "growth": "+1,80" },
                    "2025": { "pop": "670 000", "density": "362", "aging": "190,5", "migration": "+2 000",  "growth": "+0,10" },
                    "2035": { "pop": "690 000", "density": "373", "aging": "280,0", "migration": "0",       "growth": "-0,20" },
                    "2045": { "pop": "670 000", "density": "362", "aging": "380,5", "migration": "-1 000",  "growth": "-0,50" },
                    "2055": { "pop": "630 000", "density": "340", "aging": "450,2", "migration": "-1 000",  "growth": "-0,80" },
                    "2065": { "pop": "580 000", "density": "313", "aging": "500,0", "migration": "-1 000",  "growth": "-0,90" },
                    "2075": { "pop": "530 000", "density": "286", "aging": "530,5", "migration": "-1 000",  "growth": "-0,95" },
                    "2085": { "pop": "480 000", "density": "259", "aging": "550,0", "migration": "-1 000",  "growth": "-0,90" }
                },

                "busan": {
                    "2015": { "pop": "3 448 000", "density": "4 480", "aging": "145,0", "migration": "-13 000", "growth": "-0,10" },
                    "2025": { "pop": "3 280 000", "density": "4 260", "aging": "250,5", "migration": "-15 000", "growth": "-0,75" },
                    "2035": { "pop": "2 950 000", "density": "3 830", "aging": "370,2", "migration": "-12 000", "growth": "-1,05" },
                    "2045": { "pop": "2 620 000", "density": "3 400", "aging": "480,5", "migration": "-10 000", "growth": "-1,20" },
                    "2055": { "pop": "2 300 000", "density": "2 980", "aging": "550,0", "migration": "-8 000",  "growth": "-1,35" },
                    "2065": { "pop": "2 010 000", "density": "2 610", "aging": "590,0", "migration": "-6 000",  "growth": "-1,40" },
                    "2075": { "pop": "1 780 000", "density": "2 310", "aging": "615,5", "migration": "-5 000",  "growth": "-1,30" },
                    "2085": { "pop": "1 580 000", "density": "2 050", "aging": "630,0", "migration": "-4 000",  "growth": "-1,25" }
                },

                "ulsan": {
                    "2015": { "pop": "1 173 000", "density": "1 100", "aging": "85,2",  "migration": "-1 000", "growth": "+0,50" },
                    "2025": { "pop": "1 100 000", "density": "1 030", "aging": "180,4", "migration": "-8 000", "growth": "-0,65" },
                    "2035": { "pop": "1 010 000", "density": "950",   "aging": "290,5", "migration": "-6 000", "growth": "-0,95" },
                    "2045": { "pop": "910 000",   "density": "855",   "aging": "410,2", "migration": "-5 000", "growth": "-1,10" },
                    "2055": { "pop": "820 000",   "density": "770",   "aging": "490,0", "migration": "-4 000", "growth": "-1,20" },
                    "2065": { "pop": "740 000",   "density": "695",   "aging": "540,5", "migration": "-3 000", "growth": "-1,25" },
                    "2075": { "pop": "670 000",   "density": "630",   "aging": "570,0", "migration": "-2 000", "growth": "-1,20" },
                    "2085": { "pop": "610 000",   "density": "570",   "aging": "590,5", "migration": "-2 000", "growth": "-1,15" }
                },

                "daegu": {
                    "2015": { "pop": "2 487 000", "density": "2 815", "aging": "127,5", "migration": "-13 000", "growth": "-0,15" },
                    "2025": { "pop": "2 370 000", "density": "2 680", "aging": "215,0", "migration": "-15 000", "growth": "-0,80" },
                    "2035": { "pop": "2 180 000", "density": "2 470", "aging": "325,5", "migration": "-12 000", "growth": "-1,10" },
                    "2045": { "pop": "1 950 000", "density": "2 210", "aging": "430,2", "migration": "-10 000", "growth": "-1,30" },
                    "2055": { "pop": "1 730 000", "density": "1 960", "aging": "510,0", "migration": "-8 000",  "growth": "-1,45" },
                    "2065": { "pop": "1 520 000", "density": "1 720", "aging": "560,5", "migration": "-7 000",  "growth": "-1,50" },
                    "2075": { "pop": "1 350 000", "density": "1 530", "aging": "590,0", "migration": "-6 000",  "growth": "-1,40" },
                    "2085": { "pop": "1 200 000", "density": "1 360", "aging": "610,5", "migration": "-5 000",  "growth": "-1,35" }
                },

                "incheon": {
                    "2015": { "pop": "2 890 000", "density": "2 720", "aging": "107,2", "migration": "+15 000", "growth": "+0,85" },
                    "2025": { "pop": "3 000 000", "density": "2 820", "aging": "185,0", "migration": "+10 000", "growth": "+0,20" },
                    "2035": { "pop": "3 030 000", "density": "2 850", "aging": "280,5", "migration": "+2 000",  "growth": "-0,10" },
                    "2045": { "pop": "2 920 000", "density": "2 740", "aging": "385,0", "migration": "-5 000",  "growth": "-0,45" },
                    "2055": { "pop": "2 710 000", "density": "2 540", "aging": "460,2", "migration": "-8 000",  "growth": "-0,75" },
                    "2065": { "pop": "2 480 000", "density": "2 330", "aging": "510,5", "migration": "-10 000", "growth": "-0,95" },
                    "2075": { "pop": "2 250 000", "density": "2 110", "aging": "540,0", "migration": "-8 000",  "growth": "-1,05" },
                    "2085": { "pop": "2 050 000", "density": "1 920", "aging": "565,5", "migration": "-6 000",  "growth": "-1,10" }
                },

                "seoul": {
                    "2015": { "pop": "9 904 000", "density": "16 360", "aging": "105,1", "migration": "-137 000", "growth": "-0,14" },
                    "2025": { "pop": "9 380 000", "density": "15 500", "aging": "205,4", "migration": "-60 000",  "growth": "-0,45" },
                    "2035": { "pop": "8 800 000", "density": "14 540", "aging": "310,2", "migration": "-40 000",  "growth": "-0,60" },
                    "2045": { "pop": "8 100 000", "density": "13 380", "aging": "420,5", "migration": "-30 000",  "growth": "-0,85" },
                    "2055": { "pop": "7 300 000", "density": "12 060", "aging": "510,0", "migration": "-20 000",  "growth": "-1,05" },
                    "2065": { "pop": "6 500 000", "density": "10 740", "aging": "560,0", "migration": "-15 000",  "growth": "-1,15" },
                    "2075": { "pop": "5 800 000", "density": "9 580",  "aging": "580,5", "migration": "-10 000",  "growth": "-1,10" },
                    "2085": { "pop": "5 200 000", "density": "8 590",  "aging": "595,0", "migration": "-5 000",   "growth": "-1,05" }
                },

                "gangwon": {
                    "2015": { "pop": "1 540 000", "density": "91", "aging": "165,0", "migration": "+2 000", "growth": "+0,15" },
                    "2025": { "pop": "1 520 000", "density": "90", "aging": "250,5", "migration": "+1 000", "growth": "-0,30" },
                    "2035": { "pop": "1 450 000", "density": "86", "aging": "360,0", "migration": "-2 000", "growth": "-0,65" },
                    "2045": { "pop": "1 350 000", "density": "80", "aging": "460,5", "migration": "-3 000", "growth": "-0,85" },
                    "2055": { "pop": "1 250 000", "density": "74", "aging": "530,2", "migration": "-4 000", "growth": "-1,05" },
                    "2065": { "pop": "1 150 000", "density": "68", "aging": "580,0", "migration": "-4 000", "growth": "-1,10" },
                    "2075": { "pop": "1 050 000", "density": "62", "aging": "610,5", "migration": "-3 000", "growth": "-1,05" },
                    "2085": { "pop": "950 000",  "density": "56", "aging": "630,0", "migration": "-3 000", "growth": "-1,00" }
                },

                "sejong": {
                    "2015": { "pop": "210 000", "density": "450", "aging": "45,5",  "migration": "+53 000", "growth": "+8,50" },
                    "2025": { "pop": "390 000", "density": "838", "aging": "105,0", "migration": "+12 000", "growth": "+1,20" },
                    "2035": { "pop": "430 000", "density": "924", "aging": "180,5", "migration": "+3 000",  "growth": "+0,45" },
                    "2045": { "pop": "440 000", "density": "946", "aging": "270,0", "migration": "-1 000",  "growth": "-0,15" },
                    "2055": { "pop": "420 000", "density": "903", "aging": "350,5", "migration": "-2 000",  "growth": "-0,45" },
                    "2065": { "pop": "390 000", "density": "838", "aging": "420,0", "migration": "-2 000",  "growth": "-0,65" },
                    "2075": { "pop": "360 000", "density": "774", "aging": "470,5", "migration": "-2 000",  "growth": "-0,75" },
                    "2085": { "pop": "330 000", "density": "709", "aging": "510,0", "migration": "-1 000",  "growth": "-0,80" }
                },

                "chungS": {
                    "2015": { "pop": "2 110 000", "density": "256", "aging": "155,0", "migration": "+12 000", "growth": "+0,65" },
                    "2025": { "pop": "2 180 000", "density": "265", "aging": "235,5", "migration": "+8 000",  "growth": "+0,15" },
                    "2035": { "pop": "2 150 000", "density": "261", "aging": "340,0", "migration": "+2 000",  "growth": "-0,25" },
                    "2045": { "pop": "2 050 000", "density": "249", "aging": "435,5", "migration": "-3 000",  "growth": "-0,65" },
                    "2055": { "pop": "1 910 000", "density": "232", "aging": "500,0", "migration": "-5 000",  "growth": "-0,95" },
                    "2065": { "pop": "1 760 000", "density": "214", "aging": "550,5", "migration": "-6 000",  "growth": "-1,15" },
                    "2075": { "pop": "1 610 000", "density": "196", "aging": "580,0", "migration": "-5 000",  "growth": "-1,20" },
                    "2085": { "pop": "1 480 000", "density": "180", "aging": "600,5", "migration": "-4 000",  "growth": "-1,15" }
                },

                "chungN": {
                    "2015": { "pop": "1 580 000", "density": "213", "aging": "148,5", "migration": "+8 000", "growth": "+0,40" },
                    "2025": { "pop": "1 620 000", "density": "218", "aging": "225,0", "migration": "+5 000", "growth": "+0,10" },
                    "2035": { "pop": "1 590 000", "density": "214", "aging": "330,5", "migration": "+1 000", "growth": "-0,30" },
                    "2045": { "pop": "1 510 000", "density": "203", "aging": "425,0", "migration": "-2 000", "growth": "-0,70" },
                    "2055": { "pop": "1 410 000", "density": "190", "aging": "490,5", "migration": "-3 000", "growth": "-1,00" },
                    "2065": { "pop": "1 290 000", "density": "174", "aging": "540,0", "migration": "-4 000", "growth": "-1,20" },
                    "2075": { "pop": "1 180 000", "density": "159", "aging": "570,5", "migration": "-3 000", "growth": "-1,25" },
                    "2085": { "pop": "1 080 000", "density": "145", "aging": "590,0", "migration": "-3 000", "growth": "-1,20" }
                },

                "gyeonggi": {
                    "2015": { "pop": "12 520 000", "density": "1 230", "aging": "105,5", "migration": "+150 000", "growth": "+1,10" },
                    "2025": { "pop": "13 800 000", "density": "1 350", "aging": "180,0", "migration": "+110 000", "growth": "+0,50" },
                    "2035": { "pop": "14 100 000", "density": "1 380", "aging": "270,5", "migration": "+60 000",  "growth": "+0,10" },
                    "2045": { "pop": "13 700 000", "density": "1 340", "aging": "360,0", "migration": "+30 000",  "growth": "-0,30" },
                    "2055": { "pop": "12 900 000", "density": "1 260", "aging": "440,5", "migration": "+10 000",  "growth": "-0,60" },
                    "2065": { "pop": "12 000 000", "density": "1 170", "aging": "490,0", "migration": "0",        "growth": "-0,75" },
                    "2075": { "pop": "11 200 000", "density": "1 090", "aging": "515,5", "migration": "-5 000",   "growth": "-0,80" },
                    "2085": { "pop": "10 500 000", "density": "1 030", "aging": "530,0", "migration": "-5 000",   "growth": "-0,75" }
                },

                "gwangju": {
                    "2015": { "pop": "1 500 000", "density": "2 990", "aging": "115,0", "migration": "-5 000",  "growth": "+0,20" },
                    "2025": { "pop": "1 430 000", "density": "2 850", "aging": "195,5", "migration": "-8 000",  "growth": "-0,60" },
                    "2035": { "pop": "1 340 000", "density": "2 670", "aging": "290,0", "migration": "-7 000",  "growth": "-0,85" },
                    "2045": { "pop": "1 230 000", "density": "2 450", "aging": "385,5", "migration": "-6 000",  "growth": "-1,05" },
                    "2055": { "pop": "1 130 000", "density": "2 250", "aging": "470,0", "migration": "-5 000",  "growth": "-1,15" },
                    "2065": { "pop": "1 050 000", "density": "2 090", "aging": "520,5", "migration": "-4 000",  "growth": "-1,20" },
                    "2075": { "pop": "990 000",   "density": "1 970", "aging": "540,0", "migration": "-4 000",  "growth": "-1,15" },
                    "2085": { "pop": "950 000",   "density": "1 890", "aging": "550,5", "migration": "-3 000",  "growth": "-1,10" }
                },

                "daejeon": {
                    "2015": { "pop": "1 530 000", "density": "2 830", "aging": "110,5", "migration": "-2 000",  "growth": "+0,15" },
                    "2025": { "pop": "1 450 000", "density": "2 680", "aging": "190,0", "migration": "-9 000",  "growth": "-0,55" },
                    "2035": { "pop": "1 370 000", "density": "2 530", "aging": "285,5", "migration": "-6 000",  "growth": "-0,75" },
                    "2045": { "pop": "1 270 000", "density": "2 350", "aging": "370,0", "migration": "-5 000",  "growth": "-0,95" },
                    "2055": { "pop": "1 180 000", "density": "2 180", "aging": "450,5", "migration": "-4 000",  "growth": "-1,05" },
                    "2065": { "pop": "1 110 000", "density": "2 050", "aging": "500,0", "migration": "-4 000",  "growth": "-1,10" },
                    "2075": { "pop": "1 070 000", "density": "1 980", "aging": "520,5", "migration": "-3 000",  "growth": "-1,05" },
                    "2085": { "pop": "1 050 000", "density": "1 940", "aging": "530,0", "migration": "-3 000",  "growth": "-1,00" }
                },

                "jeollaN": { /* 전북 (North) */
                    "2015": { "pop": "1 870 000", "density": "232", "aging": "175,0", "migration": "-4 000",  "growth": "-0,20" },
                    "2025": { "pop": "1 750 000", "density": "217", "aging": "255,5", "migration": "-8 000",  "growth": "-0,85" },
                    "2035": { "pop": "1 590 000", "density": "197", "aging": "370,0", "migration": "-6 000",  "growth": "-1,15" },
                    "2045": { "pop": "1 430 000", "density": "177", "aging": "470,5", "migration": "-5 000",  "growth": "-1,35" },
                    "2055": { "pop": "1 280 000", "density": "159", "aging": "550,0", "migration": "-4 000",  "growth": "-1,45" },
                    "2065": { "pop": "1 180 000", "density": "146", "aging": "595,5", "migration": "-4 000",  "growth": "-1,40" },
                    "2075": { "pop": "1 130 000", "density": "140", "aging": "615,0", "migration": "-3 000",  "growth": "-1,35" },
                    "2085": { "pop": "1 100 000", "density": "136", "aging": "630,5", "migration": "-3 000",  "growth": "-1,30" }
                },

                "jeollaS": { /* 전남 (South) */
                    "2015": { "pop": "1 900 000", "density": "155", "aging": "210,0", "migration": "-3 000",  "growth": "-0,15" },
                    "2025": { "pop": "1 800 000", "density": "147", "aging": "270,5", "migration": "-6 000",  "growth": "-0,75" },
                    "2035": { "pop": "1 650 000", "density": "134", "aging": "390,0", "migration": "-5 000",  "growth": "-1,10" },
                    "2045": { "pop": "1 480 000", "density": "120", "aging": "490,5", "migration": "-4 000",  "growth": "-1,30" },
                    "2055": { "pop": "1 330 000", "density": "108", "aging": "570,0", "migration": "-3 000",  "growth": "-1,40" },
                    "2065": { "pop": "1 220 000", "density": "99",  "aging": "610,5", "migration": "-3 000",  "growth": "-1,35" },
                    "2075": { "pop": "1 180 000", "density": "96",  "aging": "635,0", "migration": "-2 000",  "growth": "-1,30" },
                    "2085": { "pop": "1 150 000", "density": "94",  "aging": "650,0", "migration": "-2 000",  "growth": "-1,25" }
                },

                "gyeongN": { /* 경북 (North) */
                    "2015": { "pop": "2 700 000", "density": "142", "aging": "178,5", "migration": "-6 000",  "growth": "-0,10" },
                    "2025": { "pop": "2 580 000", "density": "135", "aging": "250,0", "migration": "-11 000", "growth": "-0,80" },
                    "2035": { "pop": "2 350 000", "density": "123", "aging": "365,5", "migration": "-9 000",  "growth": "-1,15" },
                    "2045": { "pop": "2 100 000", "density": "110", "aging": "470,0", "migration": "-7 000",  "growth": "-1,35" },
                    "2055": { "pop": "1 880 000", "density": "98",  "aging": "550,5", "migration": "-6 000",  "growth": "-1,45" },
                    "2065": { "pop": "1 720 000", "density": "90",  "aging": "595,0", "migration": "-5 000",  "growth": "-1,40" },
                    "2075": { "pop": "1 620 000", "density": "85",  "aging": "620,5", "migration": "-4 000",  "growth": "-1,35" },
                    "2085": { "pop": "1 550 000", "density": "81",  "aging": "640,0", "migration": "-4 000",  "growth": "-1,35" }
                },

                "gyeongS": { /* 경남 (South) */
                    "2015": { "pop": "3 360 000", "density": "319", "aging": "135,0", "migration": "+5 000",  "growth": "+0,40" },
                    "2025": { "pop": "3 250 000", "density": "308", "aging": "220,5", "migration": "-15 000", "growth": "-0,60" },
                    "2035": { "pop": "2 980 000", "density": "283", "aging": "330,0", "migration": "-12 000", "growth": "-0,95" },
                    "2045": { "pop": "2 680 000", "density": "254", "aging": "440,5", "migration": "-9 000",  "growth": "-1,20" },
                    "2055": { "pop": "2 380 000", "density": "226", "aging": "520,0", "migration": "-7 000",  "growth": "-1,35" },
                    "2065": { "pop": "2 150 000", "density": "204", "aging": "570,5", "migration": "-6 000",  "growth": "-1,35" },
                    "2075": { "pop": "2 010 000", "density": "191", "aging": "595,0", "migration": "-5 000",  "growth": "-1,30" },
                    "2085": { "pop": "1 900 000", "density": "180", "aging": "610,0", "migration": "-6 000",  "growth": "-1,25" }
                }
                
            };

            const currentData = (regionYearData[regionId] && regionYearData[regionId][currentYear]) 
                                ? regionYearData[regionId][currentYear] 
                                : { pop: "N/A", density: "N/A", aging: "N/A", migration: "N/A", growth: "N/A" };

            if ($('data-pop-year')) $('data-pop-year').innerText = currentYear; 
            if ($('data-pop-value')) $('data-pop-value').innerText = currentData.pop; 

            Object.entries({
                'density': currentData.density + ' hab/km²',
                'aging': currentData.aging + ' %',
                'migration': currentData.migration,
                'sub-migration': currentData.migration + '(Concentration)',
                'growth': currentData.growth + '%',
                'sub-growth': currentData.growth + '%'
            }).forEach(([id, val]) => { if ($(`data-${id}`)) $(`data-${id}`).innerText = val; });
        }
        updateBoxData();

    const regionPositions = {
            "seoul": {
                "box-pop": { top: "47.9%", left: "222.5%" },
                "box-density": { top: "0.5%", left: "257.1%" },
                "box-aging": { top: "34.1%", left: "45.1%" },
                "box-migration": { top: "17.1%", left: "22.9%" },
                "box-sub-migration": { top: "1.9%", left: "87.7%" },
                "box-growth": { top: "61.0%", left: "154.7%" },
                "box-sub-growth": { top: "89.3%", left: "102.4%" },
            },
            "incheon": {
                "box-pop": { top: "3.6%", left: "61.5%" },
                "box-density": { top: "23.7%", left: "36.0%" },
                "box-aging": { top: "31.3%", left: "184.6%" },
                "box-migration": { top: "63.2%", left: "115.0%" },
                "box-sub-migration": { top: "92.2%", left: "53.6%" },
                "box-growth": { top: "-2.0%", left: "217.8%" },
                "box-sub-growth": { top: "11.8%", left: "182.0%" },
            },
            "gyeonggi": {
                "box-pop": { top: "38.2%", left: "94.7%" },
                "box-density": { top: "53.4%", left: "253.2%" },
                "box-aging": { top: "-2.4%", left: "34.6%" },
                "box-migration": { top: "16.7%", left: "214.2%" },
                "box-sub-migration": { top: "67.5%", left: "170.0%" },
                "box-growth": { top: "56.8%", left: "23.9%" },
                "box-sub-growth": { top: "82.1%", left: "153.0%" },
            },
            "gangwon": {
                "box-pop": { top: "42.3%", left: "239.9%" },
                "box-density": { top: "-2.0%", left: "107.7%" },
                "box-aging": { top: "11.0%", left: "30.0%" },
                "box-migration": { top: "60.4%", left: "55.3%" },
                "box-sub-migration": { top: "93.1%", left: "15.8%" },
                "box-growth": { top: "63.6%", left: "173.9%" },
                "box-sub-growth": { top: "55.2%", left: "148.6%" },
            },
            "chungS": {
                "box-pop": { top: "1.9%", left: "32.0%" },
                "box-density": { top: "52.4%", left: "254.7%" },
                "box-aging": { top: "2.4%", left: "227.1%" },
                "box-migration": { top: "29.0%", left: "52.8%" },
                "box-sub-migration": { top: "56.0%", left: "53.4%" },
                "box-growth": { top: "63.4%", left: "113.6%" },
                "box-sub-growth": { top: "77.5%", left: "74.5%" },
            },
            "sejong": {
                "box-pop": { top: "12.5%", left: "12.1%" },
                "box-density": { top: "-0.6%", left: "82.2%" },
                "box-aging": { top: "3.3%", left: "222.3%" },
                "box-migration": { top: "67.1%", left: "230.2%" },
                "box-sub-migration": { top: "57.1%", left: "170.0%" },
                "box-growth": { top: "54.6%", left: "34.8%" },
                "box-sub-growth": { top: "79.8%", left: "160.1%" },
            },
            "daejeon": {
                "box-pop": { top: "1.6%", left: "25.7%" },
                "box-density": { top: "9.1%", left: "79.8%" },
                "box-aging": { top: "57.8%", left: "209.9%" },
                "box-migration": { top: "-2.1%", left: "187.8%" },
                "box-sub-migration": { top: "33.3%", left: "212.5%" },
                "box-growth": { top: "65.3%", left: "44.5%" },
                "box-sub-growth": { top: "69.5%", left: "153.4%" },
            },
            "chungN": {
                "box-pop": { top: "-1.0%", left: "232.2%" },
                "box-density": { top: "0.7%", left: "103.2%" },
                "box-aging": { top: "29.3%", left: "31.2%" },
                "box-migration": { top: "71.3%", left: "222.3%" },
                "box-sub-migration": { top: "44.4%", left: "243.9%" },
                "box-growth": { top: "64.6%", left: "100.0%" },
                "box-sub-growth": { top: "63.3%", left: "183.0%" },
            },
            "gyeongN": {
                "box-pop": { top: "3.6%", left: "17.0%" },
                "box-density": { top: "-2.7%", left: "127.3%" },
                "box-aging": { top: "30.5%", left: "19.2%" },
                "box-migration": { top: "65.9%", left: "221.5%" },
                "box-sub-migration": { top: "43.7%", left: "246.8%" },
                "box-growth": { top: "64.9%", left: "105.3%" },
                "box-sub-growth": { top: "80.0%", left: "74.9%" },
            },
            "daegu": {
                "box-pop": { top: "71.0%", left: "203.8%" },
                "box-density": { top: "0.9%", left: "253.4%" },
                "box-aging": { top: "55.1%", left: "56.7%" },
                "box-migration": { top: "1.6%", left: "97.4%" },
                "box-sub-migration": { top: "25.4%", left: "158.7%" },
                "box-growth": { top: "13.8%", left: "20.9%" },
                "box-sub-growth": { top: "42.7%", left: "156.7%" },
            },
            "gyeongS": {
                "box-pop": { top: "44.7%", left: "247.6%" },
                "box-density": { top: "-0.7%", left: "221.5%" },
                "box-aging": { top: "-1.5%", left: "86.0%" },
                "box-migration": { top: "28.8%", left: "13.0%" },
                "box-sub-migration": { top: "50.1%", left: "90.3%" },
                "box-growth": { top: "58.2%", left: "37.7%" },
                "box-sub-growth": { top: "91.7%", left: "256.7%" },
            },
            "ulsan": {
                "box-pop": { top: "74.4%", left: "184.0%" },
                "box-density": { top: "-1.6%", left: "122.7%" },
                "box-aging": { top: "12.9%", left: "220.6%" },
                "box-migration": { top: "70.8%", left: "50.6%" },
                "box-sub-migration": { top: "63.6%", left: "95.3%" },
                "box-growth": { top: "24.9%", left: "33.2%" },
                "box-sub-growth": { top: "46.7%", left: "171.1%" },
            },
            "busan": {
                "box-pop": { top: "23.2%", left: "175.7%" },
                "box-density": { top: "6.3%", left: "268.2%" },
                "box-aging": { top: "37.2%", left: "24.3%" },
                "box-migration": { top: "14.8%", left: "76.7%" },
                "box-sub-migration": { top: "1.0%", left: "149.0%" },
                "box-growth": { top: "64.5%", left: "101.2%" },
                "box-sub-growth": { top: "86.0%", left: "254.5%" },
            },
            "jeollaN": {
                "box-pop": { top: "11.4%", left: "123.7%" },
                "box-density": { top: "-1.2%", left: "17.8%" },
                "box-aging": { top: "42.1%", left: "30.6%" },
                "box-migration": { top: "31.3%", left: "226.9%" },
                "box-sub-migration": { top: "22.5%", left: "226.9%" },
                "box-growth": { top: "64.8%", left: "207.7%" },
                "box-sub-growth": { top: "77.0%", left: "155.3%" },
            },
            "gwangju": {
                "box-pop": { top: "37.8%", left: "141.7%" },
                "box-density": { top: "0.1%", left: "85.6%" },
                "box-aging": { top: "45.0%", left: "24.9%" },
                "box-migration": { top: "9.2%", left: "203.2%" },
                "box-sub-migration": { top: "43.2%", left: "217.2%" },
                "box-growth": { top: "60.4%", left: "204.0%" },
                "box-sub-growth": { top: "86.6%", left: "139.9%" },
            },
            "jeollaS": {
                "box-pop": { top: "-1.7%", left: "177.1%" },
                "box-density": { top: "0.0%", left: "106.5%" },
                "box-aging": { top: "45.0%", left: "24.9%" },
                "box-migration": { top: "72.6%", left: "221.9%" },
                "box-sub-migration": { top: "46.8%", left: "132.6%" },
                "box-growth": { top: "21.1%", left: "225.5%" },
                "box-sub-growth": { top: "61.7%", left: "296.2%" },
            },
            "jeju": {
                "box-pop": { top: "32.0%", left: "47.4%" },
                "box-density": { top: "-3.5%", left: "120.6%" },
                "box-aging": { top: "57.7%", left: "211.1%" },
                "box-migration": { top: "76.8%", left: "29.4%" },
                "box-sub-migration": { top: "65.8%", left: "78.7%" },
                "box-growth": { top: "10.9%", left: "198.8%" },
                "box-sub-growth": { top: "-0.9%", left: "201.2%" },
            }
            
        };

        
        if (regionPositions[regionId]) {
            Object.entries(regionPositions[regionId]).forEach(([id, pos]) => {
                const box = document.getElementById(id);
                if (box) {
                    box.style.top = pos.top;
                    box.style.left = pos.left;
                }
            });
        }

    //안내창 드래그 및 활성화 로직//
        let activeBox = null;
        let shiftX = 0; 
        let shiftY = 0;

        draggableBoxes.forEach(box => {
            
            box.addEventListener('mousedown', (e) => {
                
                if(e.target.classList.contains('close-icon')) return;

                draggableBoxes.forEach(b => b.classList.remove('active-box'));
                box.classList.add('active-box');

                activeBox = box;
                const rect = box.getBoundingClientRect();
                shiftX = e.clientX - rect.left;
                shiftY = e.clientY - rect.top;

                topZIndex++;
                box.style.zIndex = topZIndex;
                e.preventDefault(); 
            });
        });

        document.addEventListener('mousemove', (e) => {
            if (!activeBox) return;
            const containerRect = infoView.getBoundingClientRect();
            let newX = e.clientX - containerRect.left - shiftX;
            let newY = e.clientY - containerRect.top - shiftY;
            activeBox.style.left = `${newX}px`;
            activeBox.style.top = `${newY}px`;
            updateCurves(); 
        });

        document.addEventListener('mouseup', () => { activeBox = null; });
        
        //점선 곡선
       
        function getCenter(el) {
            if (!el) return { x: 0, y: 0 };
            const rect = el.getBoundingClientRect();
            return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }

        function updateCurves() {
            const pairs = [
                { m: 'box-migration', s: 'box-sub-migration', p: 'curve-1', oy: -150 }, 
                { m: 'box-growth', s: 'box-sub-growth', p: 'curve-2', oy: 150 },
                { m: 'box-density', s: 'box-aging', p: 'curve-3', ox: -180 } 
            ];

            pairs.forEach(pair => {
                const m = document.getElementById(pair.m);
                const s = document.getElementById(pair.s);
                const path = document.getElementById(pair.p);
                
                if (m && s && path) {
                    const cM = getCenter(m);
                    const cS = getCenter(s);
                    let cpX = (cM.x + cS.x) / 2;
                    let cpY = (cM.y + cS.y) / 2;
                    
                    if (pair.oy) cpY += pair.oy;
                    if (pair.ox) cpX += pair.ox;
                    
                    path.setAttribute('d', `M ${cM.x},${cM.y} Q ${cpX},${cpY} ${cS.x},${cS.y}`);
                }
            });
        }

        updateCurves();
        window.addEventListener('resize', updateCurves);

        
        //지도 상호작용
        
        const mapGroups = document.querySelectorAll('.map-area svg g');
        mapGroups.forEach(region => {
            region.addEventListener('mouseenter', () => {
                const id = region.getAttribute('id');
                if (tooltip && regionNames[id]) {
                    tooltip.textContent = regionNames[id];
                    tooltip.style.display = 'block';
                }
            });
            
            region.addEventListener('mousemove', (e) => {
                if (tooltip) {
                    tooltip.style.left = (e.pageX + 15) + 'px';
                    tooltip.style.top = (e.pageY + 15) + 'px';
                }
            });
            
            region.addEventListener('mouseleave', () => { 
                if (tooltip) tooltip.style.display = 'none'; 
            });
            
            region.addEventListener('click', () => {
                const id = region.getAttribute('id');
                if (id && id !== regionId) {
                    window.location.href = `../detail/detail_FR.html?region=${id}`;
                }
            });
        });
    
        //P키 콘솔 로그 
       
        document.addEventListener('keydown', (e) => {
            if (e.code === 'KeyP' || e.key === 'p' || e.key === 'P' || e.key === 'ㅔ') {
                const infoContainer = document.getElementById('info-view');
                if (!infoContainer) return; 

                const containerRect = infoContainer.getBoundingClientRect();
                const currentRegion = new URLSearchParams(window.location.search).get('region') || 'seoul';
                let result = `"${currentRegion}": {\n`;
                
                document.querySelectorAll('.draggable-box').forEach(box => {
                    const topPx = box.offsetTop;
                    const leftPx = box.offsetLeft;
                    
                    const topPercent = ((topPx / containerRect.height) * 100).toFixed(1);
                    const leftPercent = ((leftPx / containerRect.width) * 100).toFixed(1);
                    
                    result += `    "${box.id}": { top: "${topPercent}%", left: "${leftPercent}%" },\n`;
                });
                result += `},`;
                
                console.clear(); 
                console.log(`📍 [${currentRegion}] 복사해서 regionPositions에 넣으세요:\n\n${result}`);
            }
        });

    });

    document.addEventListener('DOMContentLoaded', () => {
        if (window.innerWidth <= 768) {
            const timeline = document.getElementById('timeline-container');
            const infoView = document.getElementById('info-view');
            
            if (timeline && infoView) {
                infoView.prepend(timeline);
            }
        }
    });

    document.addEventListener('DOMContentLoaded', () => {
        const timelineContainer = document.getElementById('timeline-container');
        const modal = document.getElementById('mobile-year-modal');
        const yearButtons = document.querySelectorAll('.year-grid button');
        const closeBtn = document.querySelector('.modal-close');
        const slider = document.getElementById('year-slider');

        
        if (timelineContainer) {
            timelineContainer.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    modal.style.display = 'flex';
                    
                    yearButtons.forEach(btn => {
                        btn.classList.toggle('active', btn.dataset.year === slider.value);
                    });
                }
            });
        }

        
    yearButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            slider.value = btn.dataset.year; // 1. 슬라이더 값을 선택한 연도로 바꿈
            slider.dispatchEvent(new Event('input')); 
            modal.style.display = 'none';
        });
    });

        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => modal.style.display = 'none');
        }
    });