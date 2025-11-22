// Year Page - 연도 선택 및 노트 표시 기능

// 노트별 사용 기간 데이터 (노트 번호: [시작연도, 종료연도])
const notePeriods = {
    1: [2012, 2017],  // 2012.2.9 ~ 2017.1.30
    2: [2012, 2021],  // 2012.2.10 ~ 2021.1.25
    3: [2013, 2016],  // 2013.7.18 ~ 2016.12.17
    4: [2015, 2016],  // 2015.8.14 ~ 2016.2.12
    5: [2016, 2016],  // 2016.4 ~ 2016.10.3
    6: [2016, 2016],  // 2016.2.14 ~ 2016년대
    7: [2016, 2024],  // 2016.7 ~ - (끝나지 않음)
    8: [2016, 2018],  // 2016.12.25 ~ 2018.2
    9: [2017, 2020],  // 2017.1.31 ~ 2020.10.23
    10: [2019, 2020], // 2019.1.20 ~ 2020.12.20
    11: [2021, 2021], // 2021.2.25 ~ 2021.12.23
    12: [2021, 2022], // 2021.1.1 ~ 2022.3.9
    13: [2022, 2023], // 2022.1.2 ~ 2023.12.10
    14: [2022, 2024], // 2022.4.25 ~ 2024.3.21
    15: [2023, 2023], // 2023.1 ~ 2023.12.6
    16: [2021, 2023], // 2021.11.26 ~ 2023.12.31
    17: [2023, 2024], // 2023.12.25 ~ 2025.1.24
    18: [2023, 2024], // 2023.12.28 ~ 2024.8.16
    19: [2024, 2024]  // 2024.6.20 ~ 2024.12.4
};

// Overview 그리드 생성 함수
function createOverviewGrid() {
    const overviewGrid = document.querySelector('.overview-grid');
    if (!overviewGrid) return;

    // 연도 배열 (2012 ~ 2024)
    const years = [];
    for (let year = 2012; year <= 2024; year++) {
        years.push(year);
    }

    // 그리드 HTML 생성
    let gridHTML = '<div class="overview-grid-container">';
    
    // 첫 번째 행: 노트 이미지 헤더
    gridHTML += '<div class="overview-grid-row overview-grid-header-row">';
    for (let noteNum = 1; noteNum <= 19; noteNum++) {
        const noteNumber = noteNum.toString().padStart(2, '0');
        gridHTML += `
            <div class="overview-grid-cell overview-grid-header-cell">
                <img src="../entities/images/note_cover/note_${noteNumber}.png" alt="note_${noteNumber}">
            </div>
        `;
    }
    gridHTML += '</div>';

    // 연도별 행 생성
    years.forEach(function(year) {
        gridHTML += `<div class="overview-grid-row overview-grid-year-row" data-year="${year}">`;
        
        // 각 노트에 대해 셀 생성
        for (let noteNum = 1; noteNum <= 19; noteNum++) {
            const period = notePeriods[noteNum];
            const isActive = period && year >= period[0] && year <= period[1];
            
            gridHTML += `
                <div class="overview-grid-cell overview-grid-year-cell ${isActive ? 'active' : ''}" 
                     data-note="${noteNum}" 
                     data-year="${year}">
                </div>
            `;
        }
        
        gridHTML += '</div>';
    });

    gridHTML += '</div>';
    overviewGrid.innerHTML = gridHTML;
}

document.addEventListener('DOMContentLoaded', function() {
    // Overview 그리드 생성
    createOverviewGrid();

    // 모든 연도 헤더 요소 선택
    const yearHeaders = document.querySelectorAll('.year-header');
    // 모든 연도별 노트 리스트 요소 선택
    const yearNoteLists = document.querySelectorAll('.year-note-list');

    // 각 연도 헤더에 클릭 이벤트 리스너 추가
    yearHeaders.forEach(function(header) {
        header.addEventListener('click', function() {
            // 클릭된 헤더의 data-year 속성 값 가져오기
            const selectedYear = this.getAttribute('data-year');

            // 모든 연도 헤더에서 active 클래스 제거
            yearHeaders.forEach(function(h) {
                h.classList.remove('active');
            });

            // 클릭된 연도 헤더에 active 클래스 추가
            this.classList.add('active');

            // 모든 연도별 노트 리스트에서 active 클래스 제거 (숨김)
            yearNoteLists.forEach(function(list) {
                list.classList.remove('active');
            });

            // 선택된 연도와 일치하는 노트 리스트 찾기
            const targetList = document.querySelector(`.year-note-list[data-year="${selectedYear}"]`);
            
            // 일치하는 노트 리스트가 있으면 active 클래스 추가 (표시)
            if (targetList) {
                targetList.classList.add('active');
            }
        });
    });
});

