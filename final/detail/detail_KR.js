    document.addEventListener('DOMContentLoaded', () => {
        
        //기본 요소 & 변수 세팅

        const $ = id => document.getElementById(id);
        const slider = $('year-slider'), timelineThumb = $('timeline-thumb'), thumbYearText = $('thumb-year-text');
        const infoView = $('info-view'), draggableBoxes = document.querySelectorAll('.draggable-box');
        const tooltip = $('region-tooltip'), activeRegionTitleEl = $('active-region-title');
        
        let currentYear = "2025", topZIndex = 100;

        const regionNames = {
        seoul: "서울", incheon: "인천", gyeonggi: "경기도", gangwon: "강원도",
        chungS: "충청남도", sejong: "세종특별시", daejeon: "대전",
        chungN: "충청북도", gyeongN: "경상북도", daegu: "대구",
        gyeongS: "경상남도", ulsan: "울산", busan: "부산", jeollaN: "전라북도",
        gwangju: "광주", jeollaS: "전라남도", jeju: "제주특별시"
    };

        
        const regionId = new URLSearchParams(window.location.search).get('region') || 'seoul';
        const targetGroup = $(regionId);

        
        // 초기 지역 세팅, 뒤로가기 & 좌측 하단 정보 패널 연동
       
        if (targetGroup) {
            targetGroup.classList.add('active-region');
            targetGroup.parentNode.appendChild(targetGroup);
        }
        
        if (activeRegionTitleEl && regionNames[regionId]) {
            activeRegionTitleEl.textContent = regionNames[regionId];
        }
        
        const backBtn = $('back-to-list');
        if (backBtn) {
            backBtn.addEventListener('click', () => window.location.href = '../index_KR.html');
        }

        const panelName = $('panel-region-name');
        const panelDesc = $('panel-region-desc');

        const regionDescriptions = {
        "seoul": `<div class="panel-iso">[ISO 3166-2: KR-11]</div>
        
        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">한국의 경제 중심지인 서울은 대기업 본사, 금융 및 첨단 산업이 밀집해 있습니다. 이러한 초집중 현상은 고도로 발달한 서비스 경제를 주도합니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">한강이 관통하고 산으로 둘러싸여 있어 건축 가능한 공간이 완전히 포화 상태입니다. 이로 인해 도시 주거 형태가 극단적으로 수직화되어 있습니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">취업을 위해 청년층이 끊임없이 유입됨에도 불구하고 전국 최저 출산율을 기록하고 있습니다. 이는 정주 인구의 고령화를 크게 가속화하고 있습니다.</div>`,

        "busan":`<div class="panel-iso">[ISO 3166-2: KR-26]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">국내 제1의 항구로서 물류, 조선업, 해양 관광에 경제 기반을 두고 있습니다. 현재는 글로벌 해양 금융 산업으로의 다각화를 꾀하고 있습니다.</div>
        
        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">동남쪽의 바다와 내륙의 험준한 산맥 사이에 끼어 있어 공간적 확장이 어렵습니다. 그로 인해 해안선과 계곡을 따라 길게 뻗은 형태로 도시가 발달했습니다.</div> 

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">전통 산업의 쇠퇴로 인해 인구 고령화가 매우 빠르게 진행되고 있습니다. 화이트칼라 일자리를 찾아 수도권으로 떠나는 청년층의 유출이 이 현상을 심화시킵니다.</div>`,
        
        
        "daegu":`<div class="panel-iso">[ISO 3166-2: KR-27]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">과거 한국 섬유 산업의 심장이었으나, 현재는 산업 쇠퇴를 극복하기 위해 고군분투 중입니다. 첨단 의료 기술과 로봇 산업으로의 구조조정을 시도하고 있습니다.</div>
        
        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">높은 산으로 둘러싸인 거대한 분지 지형에 위치하여 여름철 기온이 매우 높은 것으로 유명합니다. 이러한 폐쇄적 지형은 역사적으로 강한 지역적 결속력을 형성했습니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">장기화된 경제 정체로 인해 청년 인구의 수도권 유출이 지속적으로 발생하고 있습니다. 결과적으로 내륙 대도시 중 가장 빠르게 고령화가 진행되는 곳 중 하나입니다.</div>`,

                
        "incheon":`<div class="panel-iso">[ISO 3166-2: KR-28]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">세계적인 공항과 항구를 갖춘 대한민국의 관문으로 국제 물류를 통해 번영하고 있습니다. 전통 제조업에 강력한 바이오 산업이 더해져 경제를 이끌고 있습니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">서해안에 위치한 해안 도시로, 대규모 간척 사업을 통해 영토를 크게 확장했습니다. 바다를 메워 만든 이 부지에는 현재 거대한 미래형 신도시들이 들어서 있습니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">다른 지방 대도시들과 달리 안정적인 인구 성장을 유지하고 있습니다. 경제자유구역으로 젊은 가족 단위의 유입이 지속되며 연령 구조를 젊게 유지하고 있습니다.</div>`,


        "gwangju":`<div class="panel-iso">[ISO 3166-2: KR-29]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">남서부 지역의 주요 경제 중심지로 대기업의 자동차 제조업에 크게 의존하고 있습니다. 최근에는 국가 인공지능(AI) 수도로 도약하기 위해 막대한 투자를 진행 중입니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">넓은 평야의 중심에 위치하여 방사형 도시 확장에 유리한 평탄한 지형을 갖추고 있습니다. 주변 지역 전체를 아우르는 물류 및 문화의 허브 역할을 수행합니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">인근 농촌 지역에 비해 전통적으로 젊은 인구 구조를 띠고 있으나, 3차 산업 일자리 부족이 문제입니다. 이로 인해 지역 우수 인재들이 수도권으로 지속적으로 유출되고 있습니다.</div>`,

        
        "daejeon":`<div class="panel-iso">[ISO 3166-2: KR-30]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">한국의 과학 수도로 인정받으며, 국책 연구 단지와 대학들이 경제를 이끌고 있습니다. 이러한 생태계는 수많은 첨단 기술 스타트업의 성장을 촉진합니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">대한민국 지리적 중심에 전략적으로 위치하여 전국 어디서나 접근이 용이합니다. 국가 철도 및 도로 교통망의 핵심 교차로 역할을 수행하고 있습니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">연구 기관이 밀집해 있어 엘리트 청년 연구원과 학생들의 규칙적인 유입이 보장됩니다. 덕분에 고학력자의 비율이 높고 비교적 안정적인 인구 구조를 유지합니다.</div>`,


        
        "ulsan":`<div class="panel-iso">[ISO 3166-2: KR-31]</div>
                
        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">명실상부한 한국의 중화학 공업 엔진으로 막대한 제조업 부를 창출합니다. 자동차 제조, 조선, 석유화학 분야의 거대 대기업들이 경제를 지배하고 있습니다.</div>


        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">수심이 깊은 자연만을 갖춘 동남부 해안 도시로 산업 수출에 이상적인 조건을 갖추고 있습니다. 해안을 따라 늘어선 거대한 공장들을 중심으로 도시가 형성되어 있습니다.</div>


        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">숙련된 노동자들에게 높은 임금을 제공하며 국내 1인당 지역내총생산(GRDP) 1위를 기록합니다. 그러나 남성 중심적인 노동 환경 탓에 성비 불균형과 청년 여성의 유출이 발생하고 있습니다.</div>`,



        "sejong":`<div class="panel-iso">[ISO 3166-2: KR-50]</div>


        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">순수 행정 도시로서 정부 부처를 중심으로 경제가 완벽하게 구조화되어 있습니다. 국책 연구 기관과 공무원을 대상으로 한 서비스업이 절대적인 기반을 형성합니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">수도권 권력 분산을 위해 국토 중심부에 백지상태에서 건설된 신도시입니다. 넓은 녹지와 스마트 시티 기술이 통합된 독특한 환상형(원형) 도시 계획으로 설계되었습니다.</div>


        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">전국에서 가장 젊은 인구와 압도적으로 높은 출산율을 기록하는 파격적인 인구학적 예외 지역입니다. 이러한 활력은 거주 공무원들의 높은 직업 안정성에서 기인합니다.</div>`,


        
        "gyeonggi":`<div class="panel-iso">[ISO 3166-2: KR-41]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">압도적인 경제 엔진으로 세계 최대 규모의 반도체 단지와 판교 테크노밸리를 품고 있습니다. 타 지역을 크게 뛰어넘는 매우 다각화된 제조업 기반을 보유하고 있습니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">서울을 완전히 감싸고 있는 거대한 영토로, 서부의 평야와 동부의 산지로 이루어져 있습니다. 무수한 위성도시들을 연결하는 거미줄 같은 고속도로망과 거대한 도시 스프롤 현상이 특징입니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">한국에서 가장 인구가 많으며, 국가 인구 성장의 대부분을 블랙홀처럼 흡수하고 있습니다. 살인적인 서울의 집값을 피해 이주한 젊은 가구들이 정착하고 있습니다.</div>`,

         
        
        "gangwon":`<div class="panel-iso">[ISO 3166-2: KR-42]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">국내에서 제조업 기반이 가장 취약하며 자연 자원 활용에 경제를 크게 의존하고 있습니다. 스키 리조트와 국립공원 등 야외 관광업이 지역 수입의 가장 큰 원천입니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">장엄한 태백산맥이 지역을 지배하고 있어 경작 가능한 평야가 극히 적습니다. 내륙과 동해안을 단절시키는 험준한 지형 덕분에 훼손되지 않은 자연 생태계가 보존되어 있습니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">전국 최저 인구 밀도를 보이며, 지속적인 이촌향도와 극단적인 인구 고령화를 겪고 있습니다. 수많은 산간 소도시와 마을들이 임박한 소멸 위기에 처해 있습니다.</div>`,


        "chungN":`<div class="panel-iso">[ISO 3166-2: KR-43]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">과거 농업 중심지였으나 공격적인 투자를 통해 강력한 첨단 기술 허브로 탈바꿈했습니다. 현재는 바이오 산업, 제약, 이차 전지 등 미래 유망 산업에 경제가 집중되어 있습니다.</div>
        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">바다와 접한 곳이 전혀 없는 유일한 내륙 도로, 산맥들에 완전히 둘러싸여 있습니다. 이 지형이 오랫동안 발전을 저해했으나, 교통 인프라 확충으로 고립에서 벗어났습니다.</div>
        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">폭발적으로 확장하는 산업 단지들 덕분에 새로운 숙련 노동력을 끌어들이고 있습니다. 그 결과 비수도권 도 단위 중에서는 드물게 인구 증가와 연령 구조의 젊어짐을 보여줍니다.</div>`,
                
        "chungS":`<div class="panel-iso">[ISO 3166-2: KR-44]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">서해안의 중화학 공업과 첨단 기술 단지가 경제를 양분하고 있습니다. 동시에 대규모 농업 부문 역시 지역 경제에서 매우 중요한 비중을 차지합니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">서해안을 향해 완만하게 펼쳐진 넓고 비옥한 평야 지대로 이루어져 있습니다. 이러한 지리는 대중국 해상 무역, 거대 공장 건설 및 농업에 완벽한 환경을 제공합니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">인구 통계학적으로 뚜렷한 양극화를 보입니다. 수도권과 가깝고 산업화된 북부는 젊은 인구를 끌어들이는 반면, 농촌 중심의 남부는 급격한 고령화와 인구 감소를 겪고 있습니다.</div>`,


                
        "jeollaN":`<div class="panel-iso">[ISO 3166-2: KR-45]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">역사적으로 국가 최대의 곡창지대였으나 현재는 어려운 경제 전환기를 겪고 있습니다. 신재생 에너지와 탄소 섬유 산업의 중심지가 되기 위해 막대한 투자를 쏟고 있습니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">서부의 광활한 호남평야와 동부의 가파른 산맥들로 뚜렷하게 구분됩니다. 현재 세계 최대 규모의 새만금 간척 사업이 해안선의 지도를 극적으로 바꿔놓고 있습니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">양질의 산업 일자리 부족으로 인해 매우 깊은 인구 위기를 겪고 있습니다. 청년층의 지속적인 타지역 이탈이 발생하며, 고령화된 농촌 인구만이 지역에 남겨지고 있습니다.</div>`,

        
        "jeollaS":`<div class="panel-iso">[ISO 3166-2: KR-46]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">전국 최대 규모의 농업과 수산업 등 강력한 1차 산업을 바탕으로 경제가 돌아갑니다. 동시에 해안가에는 거대한 석유화학 및 철강 국가산업단지를 품고 있습니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">한반도 최남서단에 위치하며 리아스식으로 심하게 굴곡진 해안선으로 유명합니다. 수천 개의 섬들이 흩어져 있어 육상 교통 인프라를 개발하는 데 엄청난 비용과 어려움이 따릅니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">불행히도 대한민국 전체에서 가장 높은 고령화율을 기록하고 있는 지역입니다. 섬 지역과 농어촌 마을들의 빠른 인구 소멸 현상은 국가적 차원의 긴급한 과제가 되었습니다.</div>`,
        
        "gyeongN":`<div class="panel-iso">[ISO 3166-2: KR-47]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">과거 한국 중화학 공업의 든든한 기둥이었으나, 현재는 전통 공장들의 장기적인 쇠퇴와 싸우고 있습니다. 원자력 에너지와 배터리 제조 산업으로의 방향 전환을 통해 활로를 모색 중입니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">대한민국에서 가장 면적이 넓은 도로, 내륙의 매우 험준한 산악 지형이 특징입니다. 동해를 따라 뻗은 길고 고립된 해안선 탓에 특정 지역으로의 접근성이 크게 떨어집니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">핵심 산업 도시들의 활력 저하와 농촌 지역의 지리적 고립이 맞물려 이중의 인구 유출을 낳고 있습니다. 오늘날 수도권으로 가장 많은 거주민을 빼앗기고 있는 지역 중 하나입니다.</div>`,

                
        "gyeongS":`<div class="panel-iso">[ISO 3166-2: KR-48]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">세계적인 수준의 제조업 기지로 역사적으로 중공업과 기계 공학에 의존해 왔습니다. 세계 최대 규모의 조선소들과 함께 한국 항공우주 및 방위 산업의 심장부를 수용하고 있습니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">동남단에 위치하여 거대 산업 항구를 건설하기에 최적화된 해안선을 누리고 있습니다. 내륙으로는 낙동강이 흐르는 비옥한 평야 지대가 수익성 높은 특용작물 농업을 뒷받침합니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">2010년대 글로벌 조선업 침체는 이 지역에 대규모 일자리 파괴를 가져왔습니다. 이로 인해 경제활동인구의 대규모 유출이 발생했으며, 결과적으로 지역의 고령화가 걷잡을 수 없이 빨라졌습니다.</div>`,

                
        "jeju":`<div class="panel-iso">[ISO 3166-2: KR-49]</div>

        <div class="panel-subtitle">⚙️ 산업 및 경제 기반</div>
        <div class="panel-text">섬의 경제는 기형적일 정도로 서비스업에 전적으로 의존하고 있습니다. 대규모 관광업과 고급 숙박업, 특화 농업이 경제를 이끌며 일반적인 제조업은 거의 존재하지 않습니다.</div>

        <div class="panel-subtitle">🗺️ 지리적 특성</div>
        <div class="panel-text">한반도 남쪽 멀리 떨어진 국내 최대의 섬으로 섬 전체가 고대 화산 활동으로 형성되었습니다. 바다 한가운데 고립된 지리적 특성 덕분에 독특한 자연 생태계와 문화를 보존할 수 있었습니다.</div>

        <div class="panel-subtitle">👥 인구학적 구조</div>
        <div class="panel-text">여유로운 삶을 찾아 내려온 도시민들로 인해 폭발적인 이주 붐을 겪었으나 현재 인구 성장은 멈췄습니다. 천정부지로 솟은 부동산 가격과 양질의 일자리 부족이 새로운 유입을 막고 있습니다.</div>`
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

        //데이터 업데이트 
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
                'sub-migration': currentData.migration + '(인구 집중)',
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
                    window.location.href = `../detail/detail_KR.html?region=${id}`;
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