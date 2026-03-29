/* ===============================
   1) 시설별 체크리스트 데이터
   =============================== */
   const checklistMap = {
    "교실": [
      { section: "바닥", items:[
        { code:"1.1.1", desc:"교실 바닥의 안전 상태 (균열, 마감재 탈락/노후화, 보행 장애물 여부)" }
      ]},
      { section: "벽", items:[
        { code:"1.2.1", desc:"벽체 안전 상태 (균열 및 기울어짐 등 여부)" },
        { code:"1.2.2", desc:"벽체 부착물 안전 상태 (칠판, 게시판 및 선풍기 등의 고정 여부)" },
        { code:"1.2.3", desc:"콘센트 안전 상태 (먼지, 탄 자국, 고정 불량, 문어발식 사용 여부)" }
      ]},
      { section: "출입문", items:[
        { code:"1.3.1", desc:"출입문의 안전 상태 (레일, 끼임 방지 패드, 부착물 등 상태)" }
      ]},
      { section: "창호", items:[
        { code:"1.4.1", desc:"창호 안전 상태 (유리, 방충망, 추락 방지 시설 고정 등 상태)" },
        { code:"1.4.2", desc:"창호 개폐 상태 (레일, 창틀의 뒤틀림 등 손상 여부)" }
      ]},
      { section: "복도", items:[
        { code:"1.5.1", desc:"복도의 안전 상태 (보행 장애물, 피난 관련 시설 등 상태)" }
      ]},
      { section: "천장", items:[
        { code:"1.6.1", desc:"천장 마감재 안전 상태 (처짐, 파손, 누수 흔적 등 여부)" },
        { code:"1.6.2", desc:"천장 부착물 안전 상태 (전등, 선풍기, 냉난방기, 빔프로젝터 등 고정 여부)" }
      ]},
      { section: "기타", items:[
        { code:"1.7.1", desc:"소화 설비 및 가스 설비 안전 상태 (파손, 동작 여부 및 전문 점검 결과)" },
        { code:"1.7.2", desc:"책걸상 안전 상태 (파손 등 상태)" }
      ]}
    ],
    "관리실": [
      { section: "바닥", items:[
        { code:"1.1.1", desc:"교실 바닥의 안전 상태 (균열, 마감재 탈락/노후화, 보행 장애물 여부)" }
      ]},
      { section: "벽", items:[
        { code:"1.2.1", desc:"벽체 안전 상태 (균열 및 기울어짐 등 여부)" },
        { code:"1.2.2", desc:"벽체 부착물 안전 상태 (칠판, 게시판 및 선풍기 등의 고정 여부)" },
        { code:"1.2.3", desc:"콘센트 안전 상태 (먼지, 탄 자국, 고정 불량, 문어발식 사용 여부)" }
      ]},
      { section: "출입문", items:[
        { code:"1.3.1", desc:"출입문의 안전 상태 (레일, 끼임 방지 패드, 부착물 등 상태)" }
      ]},
      { section: "창호", items:[
        { code:"1.4.1", desc:"창호 안전 상태 (유리, 방충망, 추락 방지 시설 고정 등 상태)" },
        { code:"1.4.2", desc:"창호 개폐 상태 (레일, 창틀의 뒤틀림 등 손상 여부)" }
      ]},
      { section: "복도", items:[
        { code:"1.5.1", desc:"복도의 안전 상태 (보행 장애물, 피난 관련 시설 등 상태)" }
      ]},
      { section: "천장", items:[
        { code:"1.6.1", desc:"천장 마감재 안전 상태 (처짐, 파손, 누수 흔적 등 여부)" },
        { code:"1.6.2", desc:"천장 부착물 안전 상태 (전등, 선풍기, 냉난방기, 빔프로젝터 등 고정 여부)" }
      ]},
      { section: "기타", items:[
        { code:"1.7.1", desc:"소화 설비 및 가스 설비 안전 상태 (파손, 동작 여부 및 전문 점검 결과)" },
        { code:"1.7.2", desc:"책걸상 안전 상태 (파손 등 상태)" }
      ]}
    ],
    "도서관": [
      { section: "바닥", items:[
        { code:"1.1.1", desc:"도서관 바닥의 안전 상태 (균열, 마감재 탈락/노후화, 보행 장애물 여부)" }
      ]},
      { section: "벽", items:[
        { code:"1.2.1", desc:"벽체 안전 상태 (균열 및 기울어짐 등 여부)" },
        { code:"1.2.2", desc:"벽체 부착물 안전 상태 (칠판, 게시판 및 선풍기 등의 고정 여부)" },
        { code:"1.2.3", desc:"콘센트 안전 상태 (먼지, 탄 자국, 고정 불량, 문어발식 사용 여부)" }
      ]},
      { section: "출입문", items:[
        { code:"1.3.1", desc:"출입문의 안전 상태 (레일, 끼임 방지 패드, 부착물 등 상태)" }
      ]},
      { section: "창호", items:[
        { code:"1.4.1", desc:"창호 안전 상태 (유리, 방충망, 추락 방지 시설 고정 등 상태)" },
        { code:"1.4.2", desc:"창호 개폐 상태 (레일, 창틀의 뒤틀림 등 손상 여부)" }
      ]},
      { section: "복도", items:[
        { code:"1.5.1", desc:"복도의 안전 상태 (보행 장애물, 피난 관련 시설 등 상태)" }
      ]},
      { section: "천장", items:[
        { code:"1.6.1", desc:"천장 마감재 안전 상태 (처짐, 파손, 누수 흔적 등 여부)" },
        { code:"1.6.2", desc:"천장 부착물 안전 상태 (전등, 선풍기, 냉난방기, 빔프로젝터 등 고정 여부)" }
      ]},
      { section: "기타", items:[
        { code:"1.7.1", desc:"소화 설비 및 가스 설비 안전 상태 (파손, 동작 여부 및 전문 점검 결과)" },
        { code:"1.7.2", desc:"책걸상 안전 상태 (파손 등 상태)" }
      ]}
    ],
    "과학실": [
      { section: "안전계획", items: [
          { code:"2.1.1", desc:"안전수칙/대응요령 게시 상태" }
      ]},
      { section: "안전관리", items: [
          { code:"2.2.1", desc:"실험 안전용품 구비 상태 (실험복, 마스크 및 보안경 등 구비 여부)" },
          { code:"2.2.2", desc:"실험 중 사고 대비 상태 (소화기, 콘센트, 비상구 표시, 대피로 등 상태)" },
          { code:"2.2.3", desc:"시약 보관 상태 (시약보관함 유무, 잠금 및 환기 상태 등)" },
          { code:"2.2.4", desc:"특수 시약 관리 상태 (독극물, 위험 실험 시약 보관 상태 등)" },
          { code:"2.2.5", desc:"사후 처리 상태 (사용 후 약품 및 약품출납대장 관리, 청소 등)" }
      ]},
      { section: "기타", items: [
          { code:"2.3.1", desc:"보안 관리 상태 (실험실 잠금장치, CCTV 상태 등)" },
          { code:"2.3.2", desc:"비상 시 대비 상태 (비상대피로 확보, 비상연락망 게시 여부 등)" }
      ]},
      { section:"공통", items:[
        { code:"6.4", desc:"비상 시 대비 상태(소화기, 완강기, 비상구 표시 등)" },
        { code:"6.4.2.", desc:"콘센트 사용 상태(문어발식 사용 여부, 탄자국, 청소 상태 등)" },
        { code:"6.4.3.", desc:"가스 점검 및 화재 감지기 정기 점검 여부" }, 
        { code:"6.4.4.", desc:"출입문의 안전 상태 (레일, 끼임 방지 패드, 부착물 등 상태)" },
        { code:"6.4.5.", desc:"냉난방기, 선풍기 등의 고정 및 정상 작동 여부"},  
        { code:"6.4.6.", desc:"칠판, 게시판, 유리, 방충망, 추락 방지 시설 고정 등 상태"},
        { code:"6.4.7.", desc:"바닥, 천장 및 벽체 마감재 안전 상태 균열, 파손, 누수 흔적 등 여부"}
      ]}
    ],
    "식생활관": [
      { section:"조리실, 재료보관실", items:[
        { code:"6.1", desc:"일일 위생안전점검표 작성 상태" },
        { code:"6.2", desc:"일일 화재예방점검표 작성 상태" },
        { code:"6.3", desc:"일일 청소점검표 작성 상태" }
      ]},
      { section:"조리실, 영양사실, 조리사실, 재료보관실", items:[
        { code:"6.4", desc:"비상 시 대비 상태(소화기, 완강기, 비상구 표시 등)" },
        { code:"6.4.2.", desc:"콘센트 사용 상태(문어발식 사용 여부, 탄자국, 청소 상태 등)" },
        { code:"6.4.3.", desc:"가스 점검 및 화재 감지기 정기 점검 여부" }, 
        { code:"6.4.4.", desc:"출입문의 안전 상태 (레일, 끼임 방지 패드, 부착물 등 상태)" },
        { code:"6.4.5.", desc:"냉난방기, 선풍기 등의 고정 및 정상 작동 여부"},  
        { code:"6.4.6.", desc:"게시판, 유리, 방충망, 추락 방지 시설 고정 등 상태"},
        { code:"6.4.7.", desc:"바닥, 천장 및 벽체 마감재 안전 상태 균열, 파손, 누수 흔적 등 여부"}
      ]}
    ],
    "청운관(강당)": [
      { section:"강당체육시설", items:[
        { code:"4.2.1", desc:"체육시설의 근본적 낙후/파손 상태" },
        { code:"4.2.2", desc:"체육시설의 금이 가거나 깨진 부위 유무" },
        { code:"4.2.3", desc:"금속 재질 체육시설의 녹 발생, 페인트 칠 벗겨짐 여부" },
        { code:"4.2.4", desc:"체육시설 내 고압선, 유독물질, 유리조각 등 위험물질 존재 여부" }
      ]},
     { section:"공통", items:[
        { code:"6.4", desc:"비상 시 대비 상태(소화기, 완강기, 비상구 표시 등)" },
        { code:"6.4.2.", desc:"콘센트 사용 상태(문어발식 사용 여부, 탄자국, 청소 상태 등)" },
        { code:"6.4.3.", desc:"가스 점검 및 화재 감지기 정기 점검 여부" }, 
        { code:"6.4.4.", desc:"출입문의 안전 상태 (레일, 끼임 방지 패드, 부착물 등 상태)" },
        { code:"6.4.5.", desc:"냉난방기, 선풍기 등의 고정 및 정상 작동 여부"},  
        { code:"6.4.6.", desc:"게시판, 유리, 방충망, 추락 방지 시설 고정 등 상태"},
        { code:"6.4.7.", desc:"바닥, 천장 및 벽체 마감재 안전 상태 균열, 파손, 누수 흔적 등 여부"}
      ]}
    ],

    "통학로": [
      { section:"통학로", items:[
        { code:"5.1.1", desc:"교내 차량 통행로 및 통학로 안전 상태 (보차도 구분, 도로 파손 여부 및 장애물 유무)" },
        { code:"5.1.2", desc:"학교 앞 통학로 및 도로의 안전 상태 (보행 장애물 유무, 도로/보도블록 등 파손 상태)" },
        { code:"5.1.3", desc:"학교 앞 교통시설물 안전 상태 (교통표지판, 볼록거울, 안전펜스 등 설치 및 파손 여부, 시야 확보 및 어린이보호구역 지정 여부)" }
      ]},
      { section:"통학버스", items:[
        { code:"5.2.1", desc:"어린이통학버스 등록 여부 및 차량 앞유리 통학버스 신고필증 부착 여부" },
        { code:"5.2.2", desc:"차내 모든 좌석 안전벨트/안전시트의 설치 및 정상 작동 상태" },
        { code:"5.2.3", desc:"광곽후사경 설치 및 고정 여부" },
        { code:"5.2.4", desc:"차량 내 날카로운 곳 또는 불필요한 물건 유무" },
        { code:"5.2.5", desc:"정기적 차량 안전점검 실시/기록 여부 및 안전수칙 부착, 안전교육 실시 여부" }
      ]}
    ],
    "건축물": [ 
          { section:"건축 분야", items:[
            { code:"3.1.1", desc:"구조체 안전 상태 (보, 기둥, 슬래브, 벽체의 균열 및 기울어짐 여부)" },
             { code:"3.1.2", desc:"옥상 안전 상태 (균열, 탈락, 청소 및 배수 상태)" },
          { code:"3.1.3", desc:"화장실 안전 상태 (파손, 동작 등 상태)" },
          { code:"3.1.4", desc:"계단 안전 상태 (난간 고정, 미끄럼방지 패드 고정 여부 등)" },
            { code:"3.1.5", desc:"마감재 안전 상태 (파손, 고정 등 상태)" }
          ]},
           { section:"일반시설물 분야", items:[
            { code:"3.2.1", desc:"일반시설 안전 상태 (옹벽, 담장, 석축, 절개사면, 교문 등의 이상 여부)" },
             { code:"3.2.3", desc:"CCTV 안전 상태 (파손, 고정, 작동 등 여부)" }
          ]},
          { section:"소방 분야", items:[
            { code:"3.3.1", desc:"소화 및 감지 설비 안전 상태 (소화기, 소화전의 동작, 고정 등 상태)" },
            { code:"3.3.2", desc:"피난 및 방화 설비 안전 상태 (피난구, 유도표시/등, 방화문/셔터 등의 상태)" },
            { code:"3.3.3", desc:"소방용역업체 점검 및 지적 사항 조치 상태" },
            { code:"3.3.4", desc:"소방차 진입로 상태" }
          ]},
          { section:"전기 분야", items:[
            { code:"3.4.1", desc:"조명 설비 안전 상태 (동작, 파손, 고정 등 상태)" },
            { code:"3.4.2", desc:"전열 설비 안전 상태 (동작, 파손, 고정, 문어발식 및 개인 전열기 사용 등)" },
            { code:"3.4.3", desc:"전기 관리실의 안전 상태 (전기 관련 시설의 위험/접근금지 경고 표시 상태)" },
            { code:"3.4.4", desc:"전기용역업체 점검 및 지적 사항 조치 상태" }
          ]},
          { section:"기계 분야", items:[
            { code:"3.5.1", desc:"냉난방 설비 안전 상태 (실내외기 등의 동작, 파손, 부식 등 상태)" },
            { code:"3.5.2", desc:"급수 및 급탕 설비 안전 상태 (펌프, 보일러, 세면기 등의 동작, 파손, 부식, 누수 등)" },
            { code:"3.5.3", desc:"환기 설비 안전 상태 (환풍기 등의 동작, 파손, 부식 등 상태)" },
            { code:"3.5.4", desc:"승강기 등 안전 상태 (승강기, 비상통화장치 동작, 파손, 점검 등 여부)" },
          { code:"3.5.5", desc:"기계 관리실의 안전 상태 (기계실, 보일러실 위험/접근금지 경고 표시 상태)" },
            { code:"3.5.6", desc:"승강기 및 보일러 정기 점검 상태" }
          ]},
          { section:"가스 분야", items:[
            { code:"3.6.1", desc:"가스 설비 안전 상태 (가스 설비 부식/파손 상태 및 전문 점검 결과)" },
            { code:"3.6.2", desc:"가스 관리실 안전 상태 (가스 관련 시설의 위험/접근금지 경고 표시 상태)" },
            { code:"3.6.3", desc:"기타 가스 설비 정기점검 상태" }
       ]}
    ],

    "기타": [
      { section:"공통", items:[
        { code:"0.1", desc:"비상구 및 피난통로 확보" }
      ]}
    ]
  };
  
  /* ===============================
     2) 뷰 그리기 유틸
     =============================== */
  function groupForArea(area){
    if(area.includes('반') || area.includes('교실')) return "교실";
    if(['교장실','교무실','행정실','보건실'].includes(area)) return "관리실";
    if(area.includes('도서관')) return "도서관";
    if(area.includes('과학')) return "과학실";
    if(area.includes('식생활관')) return "식생활관";
    if(area.includes('청운관(강당)')) return "청운관(강당)";
    if(area.includes('통학로')) return "통학로";
    if(area.includes('건축물')) return "건축물";
    return "기타";
  }
  
  function renderChecklist(area){
    document.getElementById('area-display').textContent = '담당구역: ' + area;
    const tbody = document.getElementById('checklist-body');
    tbody.innerHTML = '';
  
    const data = checklistMap[groupForArea(area)];
    data.forEach(sec=>{
      const trSec = document.createElement('tr');
      trSec.className = 'section-header';
      trSec.innerHTML = `<td colspan="3">${sec.section}</td>`;
      tbody.appendChild(trSec);
  
      sec.items.forEach(it=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${it.code} ${it.desc}</td>
          <td>
            <select>
              <option value="">정상</option>
              <option>보통</option>
              <option>위험</option><option>해당없음</option>
            </select>
          </td>
          <td><input type="text" placeholder="이상없음"></td>`;
        tbody.appendChild(tr);
      });
    });
  }
  
  function activate(li){
    // Deactivate any active tree items
    document.querySelectorAll('.tree li').forEach(x=>x.classList.remove('active'));
    // Also clear active state from direct-menu buttons so they don't remain highlighted
    document.querySelectorAll('.direct-menu').forEach(btn=>btn.classList.remove('active'));
    // Activate the clicked tree item and render its checklist
    li.classList.add('active');
    renderChecklist(li.dataset.area);
  }
  
  /* ===============================
     3) 메뉴 토글 처리
     =============================== */
  let lastClickedMenu = null;  // 마지막으로 클릭한 메뉴 저장

  function toggleMenu(label) {
    const radio = document.querySelector(`input[id="${label.getAttribute('for')}"]`);
    const tree = label.nextElementSibling;
    
    if (lastClickedMenu === label) {
      // 같은 메뉴를 다시 클릭한 경우: 닫기
      radio.checked = false;
      tree.style.display = 'none';
      lastClickedMenu = null;
    } else {
      // 다른 메뉴를 클릭한 경우: 이전 메뉴 닫고 새 메뉴 열기
      document.querySelectorAll('.tree').forEach(t => t.style.display = 'none');
      document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
      
      // Clear active state from direct-menu buttons when opening a tree
      document.querySelectorAll('.direct-menu').forEach(btn => btn.classList.remove('active'));

      radio.checked = true;
      tree.style.display = 'block';
      lastClickedMenu = label;
    }
  }

  /* ===============================
     4) 최초 초기화
     =============================== */
  function init(){
      /* ── 오늘 날짜를 기본값으로 세팅 ───────────────── */
    const today   = new Date();
    const yyyy    = today.getFullYear();
    const mm      = String(today.getMonth() + 1).padStart(2, '0');
    const dd      = String(today.getDate()).padStart(2, '0');

    /* 1) 날짜 input 기본값 */
    const dateInput = document.getElementById('date');
    dateInput.value = `${yyyy}-${mm}-${dd}`;

    /* 2) 제목·출력용 날짜도 바로 반영 */
    document.getElementById('page-title').textContent =
        `${yyyy}년 ${parseInt(mm)}월 학교안전점검 체크리스트`;
    document.getElementById('print-date').textContent =
        `${yyyy}년 ${parseInt(mm)}월 ${parseInt(dd)}일`;
    /* ──────────────────────────────────────────────── */

    /* ↓↓↓ 이하 기존 init 코드 그대로 ↓↓↓ */
    // 메뉴 클릭 …
    // 점검자 입력 …
    // dateInput.oninput …  (이미 작성돼 있음)
    // 첫 구역 선택 … 
    /* 메뉴 클릭 */
    document.querySelectorAll('.tree li').forEach(li=>{
      li.onclick = () => activate(li);
    });
    /* 라벨이 자식 하나면 자동 선택 */
    document.querySelectorAll('.nav-menu label.parent').forEach(label=>{
      label.onclick = ()=>{
        const tree = label.nextElementSibling;
        if(tree && tree.classList.contains('tree') && tree.children.length === 1){
          activate(tree.children[0]);
        }
      };
    });
    /* 점검자/날짜 입력 */
    document.getElementById('inspector').oninput = e=>{
      document.getElementById('print-inspector-name').textContent = e.target.value;
    };
    document.getElementById('date').oninput = e=>{
      const [y,m,d] = e.target.value.split('-');
      if(y){
        document.getElementById('print-date').textContent =
          `${y}년 ${parseInt(m)}월 ${parseInt(d)}일`;
        document.getElementById('page-title').textContent =
          `${y}년 ${parseInt(m)}월 학교안전점검 체크리스트`;
      }
    };
    /* 첫 구역 자동 선택 */
    const first = document.querySelector('.tree li[data-area]');
    if(first) activate(first);
  }
  
  /* ===============================
     4) 서명 팝업
     =============================== */
  function openSignaturePopup(){
    const w = 430, h = 220;
    const left = (screen.width - w) / 2;
    const top  = (screen.height - h) / 3;
    const pop = window.open(
      'signature.html',
      'sigPop',
      `width=${w},height=${h},left=${left},top=${top},resizable=no`
    );
    if(!pop) alert('팝업이 차단되었습니다. 브라우저 설정을 확인해 주세요!');
  }
  
  function receiveSignature(dataURL){
    console.log('parent: receiveSignature called, dataURL length=', dataURL ? dataURL.length : 0);
    const img = document.getElementById('signature-img');
    if(!img){ console.error('#signature-img 없음'); return; }
    img.src = dataURL;
    img.style.display = 'block';
  }

  // Expose to global immediately so popup can call it even before DOMContentLoaded handler runs
  window.receiveSignature = receiveSignature;
  
  /* ===============================
     5) DOMContentLoaded
     =============================== */
document.addEventListener('DOMContentLoaded', () => {
    init();  // ← 반드시 호출!
    
    // 직접 메뉴 버튼 클릭 이벤트 처리
    document.querySelectorAll('.direct-menu').forEach(button => {
      button.addEventListener('click', (e) => {
          const area = button.dataset.area;
          renderChecklist(area);

          // Close any open tree toggles and uncheck radios
          document.querySelectorAll('.tree').forEach(t => t.style.display = 'none');
          document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
          // Remove active states from any tree items
          document.querySelectorAll('.tree li').forEach(li => li.classList.remove('active'));

          // 모든 direct-menu 비활성화
          document.querySelectorAll('.direct-menu').forEach(btn => btn.classList.remove('active'));
          // 클릭한 메뉴 활성화
          button.classList.add('active');
      });
    });

    // 토글 메뉴 이벤트 연결
    document.querySelectorAll('label.parent:not(.direct-menu)').forEach(label => {
      label.addEventListener('click', (e) => {
        e.preventDefault();
        toggleMenu(label);
      });
    });

    // 서명 버튼 이벤트 연결
    const signBtn = document.getElementById('signBtn');
    if (signBtn) signBtn.addEventListener('click', openSignaturePopup);
    window.receiveSignature = receiveSignature;  // 팝업→부모 연결  /* ==== 팝업 → 부모 창 서명 전달 ==== */
if (!window.receiveSignature) {
  window.receiveSignature = function (dataURL) {
    console.log('✅ receiveSignature called');
    const img = document.getElementById('signature-img');
    if (!img) { console.error('#signature-img 없음'); return; }
    img.src = dataURL;
    img.style.display = 'block';
  };
}});