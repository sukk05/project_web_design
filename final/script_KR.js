document.addEventListener('DOMContentLoaded', () => {
    const listItems = document.querySelectorAll('.region-list li');
    const mapRegions = document.querySelectorAll('.map-area svg g');
    const mapArea = document.querySelector('.map-area');

    let cycleTimeouts = [];

 // 1. 지도 소멸 애니메이션 로직
  
    const allIds = Array.from(mapRegions).map(g => g.getAttribute('id')).filter(id => id);
    const coreKeywords = ['seoul', 'gyeonggi', 'busan', 'incheon'];
    const seoulId = allIds.find(id => id.toLowerCase().includes('seoul'));
    const coreRegions = allIds.filter(id => coreKeywords.some(kw => id.toLowerCase().includes(kw)) && id !== seoulId);
    const localRegions = allIds.filter(id => !coreRegions.includes(id) && id !== seoulId);

    function drainColor(targetId, currentStep) {
        if (!targetId || currentStep > 5) return;
        const t = setTimeout(() => {
            const target = document.getElementById(targetId);
            if (target && !mapArea.classList.contains('map-active')) {
                for(let i=1; i<=5; i++) target.classList.remove(`color-step-${i}`);
                target.classList.add(`color-step-${currentStep}`);
                if (currentStep < 5) drainColor(targetId, currentStep + 1);
            }
        }, 600); 
        cycleTimeouts.push(t);
    }

    function runExtinctionCycle() {
        cycleTimeouts.forEach(t => clearTimeout(t));
        cycleTimeouts = [];
        
        mapRegions.forEach(g => {
            for(let i=1; i<=5; i++) g.classList.remove(`color-step-${i}`);
            g.classList.add('color-step-1');
        });

        localRegions.forEach((id, index) => {
            cycleTimeouts.push(setTimeout(() => drainColor(id, 2), 500 + (index * 400)));
        });

        const localEndDelay = 500 + (localRegions.length * 400) + 1000;
        coreRegions.forEach((id, index) => {
            cycleTimeouts.push(setTimeout(() => drainColor(id, 2), localEndDelay + (index * 800)));
        });

        if (seoulId) {
            cycleTimeouts.push(setTimeout(() => drainColor(seoulId, 2), localEndDelay + (coreRegions.length * 800) + 1500));
        }

        const totalTime = localEndDelay + (coreRegions.length * 800) + 1500 + 2400 + 1500;
        cycleTimeouts.push(setTimeout(runExtinctionCycle, totalTime));
    }

    runExtinctionCycle();

    //2. 호버 제어 및 페이지 이동 로직
  
    function activateHover(id) {
        if (!id) return;
        listItems.forEach(li => li.classList.remove('active'));
        mapRegions.forEach(g => g.classList.remove('active-region'));
        if (mapArea) mapArea.classList.add('map-active');

        const targetLi = document.querySelector(`.region-list li[data-id="${id}"]`);
        const targetGroup = document.getElementById(id); 

        if (targetLi) targetLi.classList.add('active');
        if (targetGroup) {
            targetGroup.classList.add('active-region');
            targetGroup.parentNode.appendChild(targetGroup);
        }
    }

    function deactivateHover() {
        listItems.forEach(li => li.classList.remove('active'));
        mapRegions.forEach(g => g.classList.remove('active-region'));
        if (mapArea) mapArea.classList.remove('map-active');
    }

    //클릭 시 두 번째 화면 HTML로 이동하며 주소창에 지역 이름 넘기기
    function goToRegionDetail(id) {
        if (!id) return;
        window.location.href = `../detail/detail_KR.html?region=${id}`;
    }

    listItems.forEach(item => {
        item.addEventListener('mouseenter', () => activateHover(item.getAttribute('data-id')));
        item.addEventListener('mouseleave', deactivateHover);
        item.addEventListener('click', () => goToRegionDetail(item.getAttribute('data-id')));
    });

    
    mapRegions.forEach(region => {
        region.addEventListener('mouseenter', () => activateHover(region.getAttribute('id')));
        region.addEventListener('mouseleave', deactivateHover);
        region.addEventListener('click', () => goToRegionDetail(region.getAttribute('id')));
    });
});

// 모바일 버전 캡슐 팝업 로직
document.addEventListener('DOMContentLoaded', () => {
    const listHeader = document.querySelector('.list-header');
    const regionList = document.querySelector('.region-list');

    if (listHeader && regionList) {
        
        listHeader.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                regionList.classList.add('show-modal');
            }
        });

        
        regionList.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                regionList.classList.remove('show-modal');
            }
        });
    }
});