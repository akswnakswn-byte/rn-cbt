/* ============================================================
   간호사 국가고시 · NCLEX-RN CBT — 문제 데이터
   2026-12-06 제작 / 임상 10년 RN 저자 관점 자체 창작 문제
   ※ 국시원·NCLEX 기출 원문을 복제하지 않고 새로 쓴 문제입니다.
   ※ 문항을 추가·수정할 때: choices 배열 순서와 answer 인덱스(0부터)를
      반드시 함께 확인하세요. 자세한 검수 방법은 README.md 참고.
   ============================================================ */

window.QUIZ_DATA = {
  version: "1.1.0",
  updated: "2026-12-06",
  author: {
    badge: "임상 10년 RN · 다락원 교재 3권 집필",
    title: "대학병원 마취회복실 임상 10년",
    site: "간호공부"
  },

  tracks: [
    {
      id: "rn",
      name: "2027 간호사 국가고시 모의고사",
      short: "간호사 국시",
      tag: "30문항 · 8과목 · 약 35분",
      intro: "국시원 간호사 국가시험 출제 범위 8과목을 30문항으로 압축했습니다. 성인·모성·아동·지역사회·정신·간호관리·기본간호·보건의약관계법규를 골고루 담았습니다.",
      estimateMin: 35,
      subjects: ["성인간호학", "모성간호학", "아동간호학", "지역사회간호학", "정신간호학", "간호관리학", "기본간호학", "보건의약관계법규"],
      questions: [
        {
          id: "rn-01",
          subject: "성인간호학",
          topic: "급성 관상동맥증후군",
          type: "mcq",
          stem: "가슴 통증으로 응급실에 온 58세 남자가 식은땀을 흘리며 '가슴을 쥐어짜는 것 같다'고 한다. 가장 먼저 할 간호는?",
          diagram: `<svg viewBox="0 0 320 215" role="img" aria-label="12유도 심전도 전극 부착 위치">
  <rect x="0" y="0" width="320" height="215" rx="12" fill="#ffffff"/>
  <rect x="146" y="28" width="28" height="26" rx="9" fill="#f7fafd" stroke="#0e2740" stroke-width="1.4"/>
  <circle cx="160" cy="22" r="14" fill="#f7fafd" stroke="#0e2740" stroke-width="1.4"/>
  <path d="M74 66 Q74 52 96 50 H224 Q246 52 246 66 L243 178 Q242 188 232 188 H88 Q78 188 77 178 Z" fill="#f7fafd" stroke="#0e2740" stroke-width="1.4"/>
  <path d="M104 74 Q124 92 160 92 Q196 92 216 74" fill="none" stroke="#c9d9e6" stroke-width="1.2"/>
  <path d="M160 96 V176" stroke="#c9d9e6" stroke-width="1.2" stroke-dasharray="4 4"/>
  <circle cx="100" cy="84" r="8.5" fill="#0e2740"/><text x="100" y="87" font-size="6.2" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">RA</text>
  <circle cx="220" cy="84" r="8.5" fill="#0e2740"/><text x="220" y="87" font-size="6.2" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">LA</text>
  <circle cx="228" cy="164" r="8.5" fill="#0e2740"/><text x="228" y="167" font-size="6.2" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">LL</text>
  <circle cx="92" cy="164" r="8.5" fill="#0e2740"/><text x="92" y="167" font-size="6.2" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">RL</text>
  <circle cx="152" cy="104" r="7.5" fill="#1fc8a9"/><text x="152" y="107" font-size="7.5" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">1</text>
  <circle cx="170" cy="104" r="7.5" fill="#1fc8a9"/><text x="170" y="107" font-size="7.5" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">2</text>
  <circle cx="184" cy="120" r="7.5" fill="#1fc8a9"/><text x="184" y="123" font-size="7.5" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">3</text>
  <circle cx="186" cy="140" r="7.5" fill="#1fc8a9"/><text x="186" y="143" font-size="7.5" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">4</text>
  <circle cx="208" cy="140" r="7.5" fill="#1fc8a9"/><text x="208" y="143" font-size="7.5" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">5</text>
  <circle cx="226" cy="136" r="7.5" fill="#1fc8a9"/><text x="226" y="139" font-size="7.5" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="700">6</text>
  <text x="160" y="205" font-size="9.5" fill="#74899c" text-anchor="middle" font-family="sans-serif">사지유도 RA·LA·LL·RL   |   흉부유도 V1~V6</text>
</svg>`,
          diagramCaption: "12유도 심전도 전극 부착 위치 — 흉부유도 V1~V6는 늑간을 따라 붙입니다.",
          choices: [
            "12유도 심전도를 찍는다",
            "진통제를 먹인다",
            "걷게 해 기분을 전환한다",
            "식사를 제공한다",
            "퇴원 교육을 한다"
          ],
          answer: 0,
          explanation: "급성 관상동맥증후군이 의심되면 12유도 심전도로 ST 변화를 확인하는 것이 가장 먼저입니다. 동시에 산소·정맥로 확보·심장 모니터·니트로글리세린과 아스피린 투여 준비, 트로포닌 검사를 진행합니다.",
          tip: "흉통 = 12유도 심전도 먼저 (내원 10분 이내)"
        },
        {
          id: "rn-02",
          subject: "성인간호학",
          topic: "COPD 산소요법",
          type: "mcq",
          stem: "만성 폐쇄성 폐질환(COPD) 대상자의 산소요법으로 가장 옳은 것은?",
          choices: [
            "고유량 산소를 10L/분으로 준다",
            "1~2L/분의 저유량 산소로 SpO2 88~92%를 유지한다",
            "산소를 주면 호흡이 멈추므로 주지 않는다",
            "산소 농도를 100%로 계속 유지한다",
            "산소를 주는 동안에는 스스로 호흡하지 않아도 된다"
          ],
          answer: 1,
          explanation: "COPD 대상자는 만성적인 이산화탄소 축적으로 저산소 상태가 호흡 자극이 되므로 고유량 산소는 호흡 억제를 일으킬 수 있습니다. 1~2L/분으로 시작해 SpO2 88~92%를 유지합니다.",
          tip: "COPD = 저유량 1~2L · SpO2 88~92%"
        },
        {
          id: "rn-03",
          subject: "성인간호학",
          topic: "동정맥루",
          type: "mcq",
          stem: "혈액투석을 위해 왼쪽 팔에 동정맥루(AV fistula)를 만든 대상자의 간호로 옳은 것은?",
          diagram: `<svg viewBox="0 0 320 132" role="img" aria-label="왼팔 전완의 동정맥루 도식">
  <rect x="0" y="0" width="320" height="132" rx="12" fill="#ffffff"/>
  <path d="M34 84 H276" stroke="#e6cfc2" stroke-width="46" stroke-linecap="round" fill="none"/>
  <path d="M34 84 H276" stroke="#fbeae0" stroke-width="41" stroke-linecap="round" fill="none"/>
  <path d="M146 66 Q150 100 146 104" stroke="#e6cfc2" stroke-width="2" fill="none"/>
  <path d="M176 70 C176 44 208 44 208 70" stroke="#c25a52" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M176 70 C176 60 186 58 192 62" stroke="#4f7fae" stroke-width="4" fill="none"/>
  <circle cx="192" cy="62" r="6" fill="#c25a52"/>
  <text x="192" y="34" font-size="12" fill="#0e2740" text-anchor="middle" font-family="sans-serif" font-weight="800">A</text>
  <circle cx="258" cy="84" r="4" fill="#1fc8a9"/>
  <text x="276" y="62" font-size="9.5" fill="#74899c" font-family="sans-serif" text-anchor="middle">손목</text>
  <text x="258" y="112" font-size="11" fill="#0e2740" text-anchor="middle" font-family="sans-serif" font-weight="800">B</text>
  <text x="60" y="118" font-size="9.5" fill="#74899c" font-family="sans-serif">팔꿈치</text>
</svg>`,
          diagramCaption: "왼팔 전완의 동정맥루 — A는 동맥과 정맥을 이어 준 문합부, B는 손목 맥박 확인 부위입니다.",
          choices: [
            "동정맥루 쪽 팔에서 혈압을 잰다",
            "동정맥루 쪽 팔에 무거운 물건을 걸지 않고 혈관 잡음(bruit)을 매일 확인한다",
            "동정맥루 부위를 자주 눌러 혈류를 줄인다",
            "동정맥루 쪽 팔에 정맥주사를 놓는다",
            "투석 직후에는 출혈이 없어도 압박하지 않는다"
          ],
          answer: 1,
          explanation: "동정맥루는 혈관 잡음(bruit)과 진동(thrill)으로 개통을 확인하고, 그 팔에서는 혈압 측정·채혈·정맥주사·무거운 물건을 피합니다. 투석 후에는 출혈이 멈출 때까지 압박합니다.",
          tip: "동정맥루 팔 = 혈압·채혈·주사·무거운 것 금지 · bruit 확인"
        },
        {
          id: "rn-04",
          subject: "성인간호학",
          topic: "갑상선절제술 합병증",
          type: "mcq",
          stem: "갑상선절제술 후 12시간째 대상자가 입 주위가 저리고 손끝이 찌릿하다고 한다. 가장 의심할 합병증은?",
          choices: ["저칼슘혈증", "고칼륨혈증", "저혈당", "갑상선중독증", "기관지 천식"],
          answer: 0,
          explanation: "수술 중 부갑상선이 손상되면 저칼슘혈증이 생겨 입 주위·손끝 저림과 경련(테타니)이 나타납니다. 칼슘 수치를 확인하고 칼슘 보충과 기도 관찰이 필요합니다.",
          tip: "갑상선 수술 후 저림·경련 = 부갑상선 손상 → 저칼슘"
        },
        {
          id: "rn-05",
          subject: "모성간호학",
          topic: "분만 후 자궁저",
          type: "mcq",
          stem: "정상 질분만 후 2시간째 산모의 간호로 옳은 것은?",
          choices: [
            "자궁저가 단단하고 배꼽 높이에 있는지 확인한다",
            "자궁이 이완되어 부드러우면 그대로 둔다",
            "오로의 양이 갑자기 늘어도 정상이라고 안내한다",
            "회음부 통증은 참게 하고 냉찜질을 피한다",
            "출혈 여부는 24시간 뒤에 한 번만 확인한다"
          ],
          answer: 0,
          explanation: "분만 직후 자궁저는 배꼽 높이에서 단단하게 만져져야 하며, 이완되어 부드러우면 자궁 마사지를 하고 출혈을 확인합니다. 오로가 갑자기 늘거나 큰 혈괴가 나오면 즉시 보고합니다.",
          tip: "분만 후 자궁저 = 배꼽 높이 · 단단 · 이완되면 마사지"
        },
        {
          id: "rn-06",
          subject: "모성간호학",
          topic: "철분제",
          type: "mcq",
          stem: "임신 중 철결핍성 빈혈로 철분제를 처방받은 산모의 복용 교육으로 옳은 것은?",
          choices: [
            "우유와 함께 먹는다",
            "공복에 비타민 C와 함께 먹고 변비·검은 변을 안내한다",
            "녹차와 함께 먹으면 흡수가 좋아진다",
            "변비가 생기면 철분제를 임의로 끊는다",
            "출산 후에는 철분제를 먹지 않는다"
          ],
          answer: 1,
          explanation: "철분제는 공복에 비타민 C와 함께 먹으면 흡수가 좋고, 우유·차·커피는 흡수를 방해합니다. 변비와 검은 변은 흔한 부작용이므로 수분과 섬유소를 늘리도록 교육합니다.",
          tip: "철분제 = 공복 + 비타민C · 우유·차 금지 · 검은 변은 정상"
        },
        {
          id: "rn-07",
          subject: "모성간호학",
          topic: "임신성 당뇨",
          type: "mcq",
          stem: "임신성 당뇨병 선별검사 시기로 가장 적절한 것은?",
          choices: ["임신 6~8주", "임신 24~28주", "임신 36주 이후", "분만 직전", "산후 6주"],
          answer: 1,
          explanation: "임신성 당뇨병은 대개 임신 24~28주에 50g 경구 포도당 부하검사로 선별합니다. 고위험 산모는 첫 진찰 때부터 검사합니다.",
          tip: "임신성 당뇨 선별 = 24~28주"
        },
        {
          id: "rn-08",
          subject: "모성간호학",
          topic: "제왕절개 후 간호",
          type: "mcq",
          stem: "제왕절개 분만 후 간호로 가장 옳은 것은?",
          choices: [
            "수술 후 24시간은 침상에만 있게 한다",
            "가스 배출을 돕기 위해 조기에 움직이도록 돕고 수술 부위 출혈을 확인한다",
            "수술 부위 통증은 참게 한다",
            "수유는 1주일 뒤에 시작한다",
            "복부를 단단히 묶어 호흡을 제한한다"
          ],
          answer: 1,
          explanation: "제왕절개 후에는 조기 이상으로 장운동 회복과 혈전 예방을 돕고, 수술 부위 출혈·자궁 수축·오로를 확인합니다. 통증은 적절히 조절해야 기침·이동·수유가 가능합니다.",
          tip: "제왕절개 = 조기 이상 · 출혈 확인 · 통증 조절"
        },
        {
          id: "rn-09",
          subject: "아동간호학",
          topic: "영아 탈수",
          type: "mcq",
          stem: "구토와 설사가 있는 8개월 영아에서 탈수 징후로 옳은 것은?",
          choices: ["천문이 볼록해진다", "천문이 함몰되고 피부 탄력이 떨어진다", "소변량이 늘고 소변이 맑아진다", "체중이 늘어난다", "맥박이 느려진다"],
          answer: 1,
          explanation: "영아 탈수에서는 천문 함몰, 피부 탄력 저하, 눈물·소변 감소, 점막 건조, 빈맥이 나타납니다. 천문이 볼록한 것은 뇌압 상승을 뜻합니다.",
          tip: "영아 탈수 = 천문 함몰 · 피부 탄력↓ · 소변↓"
        },
        {
          id: "rn-10",
          subject: "아동간호학",
          topic: "열성경련",
          type: "mcq",
          stem: "18개월 아동이 고열과 함께 팔·다리를 뻣뻣하게 떨며 눈을 위로 굴렸다. 보호자에게 가장 먼저 할 교육은?",
          choices: [
            "입에 숟가락을 넣어 혀를 눌러 준다",
            "옆으로 눕히고 주변 위험한 물건을 치운 뒤 경련 시간을 확인한다",
            "찬물로 온몸을 문질러 열을 내린다",
            "억지로 잡아 눌러 경련을 멈추게 한다",
            "경련이 10분 이상 가도 그대로 둔다"
          ],
          answer: 1,
          explanation: "경련 중에는 옆으로 눕혀 기도와 흡인을 막고 주변의 위험한 물건을 치우며 시작 시간과 형태를 관찰합니다. 입에 물건을 넣거나 억지로 누르지 말고, 5분 이상 지속되면 119에 신고합니다.",
          tip: "경련 = 옆으로 눕히기 · 물건 치우기 · 시간 확인 · 5분 이상 119"
        },
        {
          id: "rn-11",
          subject: "아동간호학",
          topic: "구개열 수술 후",
          type: "mcq",
          stem: "구개열 봉합술을 받은 18개월 아동의 수술 후 간호로 옳은 것은?",
          choices: [
            "숟가락으로 뜨거운 죽을 먹인다",
            "팔꿈치 억제대를 적용하고 빨대·숟가락 대신 부드러운 도구로 먹인다",
            "빨대를 사용해 음료를 마시게 한다",
            "수술 부위를 확인하려고 입을 자주 벌리게 한다",
            "딱딱한 과자를 간식으로 준다"
          ],
          answer: 1,
          explanation: "구개열 수술 후에는 봉합 부위를 다치지 않도록 팔꿈치 억제대를 적용하고 숟가락·빨대·딱딱한 음식은 피합니다. 수술 부위를 보호자가 임의로 벌려 확인하지 않습니다.",
          tip: "구개열 수술 후 = 팔꿈치 억제대 · 빨대·숟가락 금지"
        },
        {
          id: "rn-12",
          subject: "아동간호학",
          topic: "예방접종",
          type: "mcq",
          stem: "생백신에 해당하는 것은?",
          choices: ["MMR(홍역·볼거리·풍진)", "B형간염 백신", "파상풍 톡소이드", "폐구균 백신", "인플루엔자 백신"],
          answer: 0,
          explanation: "MMR, 수두, 로타바이러스는 살아 있는 생백신으로 면역억제 상태나 임신 중에는 금기입니다. B형간염·파상풍·폐구균·인플루엔자 백신은 사백신입니다.",
          tip: "생백신 = MMR · 수두 · 로타 (면역저하·임신 금기)"
        },
        {
          id: "rn-13",
          subject: "지역사회간호학",
          topic: "일차보건의료",
          type: "mcq",
          stem: "1978년 알마아타 선언의 핵심 개념으로 옳은 것은?",
          choices: [
            "고가의 첨단 의료 장비를 우선 확충한다",
            "주민이 참여하는 일차보건의료를 모든 사람에게 제공한다",
            "병원 중심의 전문 진료를 확대한다",
            "민간 보험 가입자에게만 의료를 제공한다",
            "전염병만 관리하고 만성질환은 제외한다"
          ],
          answer: 1,
          explanation: "알마아타 선언은 2000년까지 모든 사람에게 건강을(Health for All) 달성하기 위해 주민 참여와 형평성을 바탕으로 한 일차보건의료를 강조했습니다.",
          tip: "알마아타 = 일차보건의료 · Health for All · 주민 참여"
        },
        {
          id: "rn-14",
          subject: "지역사회간호학",
          topic: "결핵 관리",
          type: "mcq",
          stem: "결핵 환자의 지역사회 관리로 가장 옳은 것은?",
          choices: [
            "결핵은 신고 대상이 아니다",
            "직접 복약 확인(DOT)으로 규칙적인 복약을 돕고 완치까지 치료를 유지한다",
            "증상이 좋아지면 약을 끊어도 된다",
            "환자는 격리만 하고 영양 상담은 필요 없다",
            "가족 접촉자는 검사하지 않는다"
          ],
          answer: 1,
          explanation: "결핵은 법정감염병으로 신고해야 하며, 직접 복약 확인(DOT)으로 6개월 이상 규칙 복약을 도와 내성과 재발을 막습니다. 가족과 접촉자는 검진 대상입니다.",
          tip: "결핵 = 신고 + DOT + 완치까지 복약 + 접촉자 검진"
        },
        {
          id: "rn-15",
          subject: "지역사회간호학",
          topic: "예방 단계",
          type: "mcq",
          stem: "보건소에서 고혈압 환자를 조기 발견해 치료하는 것은 어느 예방 단계인가?",
          choices: ["1차 예방", "2차 예방", "3차 예방", "4차 예방", "1차 보건의료"],
          answer: 1,
          explanation: "질병이 생기기 전 예방(예방접종·금연)은 1차, 조기 발견·조기 치료(선별검사)는 2차, 합병증과 장애 예방·재활은 3차 예방입니다.",
          tip: "1차 = 예방접종 · 2차 = 조기발견·치료 · 3차 = 재활"
        },
        {
          id: "rn-16",
          subject: "지역사회간호학",
          topic: "가정방문 안전",
          type: "mcq",
          stem: "독거노인 가정방문 간호 시 낙상 예방을 위해 가장 먼저 할 일은?",
          choices: [
            "집 안의 조명·문턱·욕실 미끄럼 등 위험 요소를 사정한다",
            "침대를 높게 바꾼다",
            "밤에는 화장실을 가지 않게 한다",
            "카펫을 여러 겹 깐다",
            "어지럼증을 일으키는 약은 그대로 복용하게 한다"
          ],
          answer: 0,
          explanation: "가정 낙상 예방은 조명, 문턱·전선 같은 걸림, 욕실 미끄럼, 침대·변기 높이, 어지럼증 유발 약물을 먼저 사정하는 것에서 시작합니다.",
          tip: "가정 낙상 = 조명 · 걸림 · 미끄럼 · 약물 사정"
        },
        {
          id: "rn-17",
          subject: "정신간호학",
          topic: "명령형 환청",
          type: "mcq",
          stem: "조현병 대상자가 '나를 죽이라고 목소리가 말해요'라고 한다. 가장 적절한 간호는?",
          choices: [
            "목소리는 실제가 아니라고 논리적으로 설득한다",
            "안전을 확인하고 함께 있어 주며 환청의 내용과 대처를 묻는다",
            "혼자 병실에 두고 관찰한다",
            "환청을 부정하고 화제를 돌린다",
            "억제대를 바로 적용한다"
          ],
          answer: 1,
          explanation: "명령형 환청은 자해·타해 위험이 있어 안전 확인이 우선입니다. 함께 있어 주고 환청의 내용과 대처 방법을 물으며, 위험한 물건을 치우고 즉시 보고합니다. 논쟁하거나 부정하지 않습니다.",
          tip: "명령형 환청 = 안전 확인 · 함께 있기 · 즉시 보고"
        },
        {
          id: "rn-18",
          subject: "정신간호학",
          topic: "자살 위험 사정",
          type: "mcq",
          stem: "우울증으로 입원한 대상자의 자살 위험 사정으로 옳은 것은?",
          choices: [
            "자살 생각을 물으면 오히려 부추기므로 묻지 않는다",
            "직접·간접적으로 자살 생각을 묻고 계획·수단·이전 시도를 확인한다",
            "표정이 밝아지면 위험이 완전히 사라진 것이다",
            "자살 이야기는 가족에게만 알린다",
            "위험한 물건은 대상자 손이 닿는 곳에 둔다"
          ],
          answer: 1,
          explanation: "자살 생각을 직접 묻는 것이 위험을 높이지 않으며, 계획·수단·이전 시도·보호 요인을 사정합니다. 갑작스러운 밝은 표정은 결심을 굳힌 신호일 수 있어 주의하고 위험 물건은 치웁니다.",
          tip: "자살 사정 = 직접 묻기 · 계획·수단·이전 시도 · 위험물 제거"
        },
        {
          id: "rn-19",
          subject: "정신간호학",
          topic: "알코올 금단",
          type: "mcq",
          stem: "알코올 사용장애 대상자가 입원 2일째 손 떨림·발한·초조를 보이며 '벌레가 보인다'고 한다. 가장 의심할 것은?",
          choices: ["알코올 금단 섬망(DT)", "알코올 중독", "우울 삽화", "조현병 급성기", "치매"],
          answer: 0,
          explanation: "금단 후 24~72시간에 떨림·발한·빈맥·환각·혼돈이 나타나면 진전섬망(DT)으로 생명을 위협할 수 있습니다. 벤조디아제핀 투여와 활력징후·전해질·수분 관리가 필요합니다.",
          tip: "금단 24~72시간 = DT · 벤조디아제핀 · 활력징후"
        },
        {
          id: "rn-20",
          subject: "정신간호학",
          topic: "조증 간호",
          type: "mcq",
          stem: "조증 상태로 입원한 대상자의 간호로 옳은 것은?",
          choices: [
            "자극이 많은 활동에 참여시킨다",
            "환경 자극을 줄이고 짧고 분명한 지시로 한 번에 한 가지를 전달한다",
            "여러 가지를 한꺼번에 설명한다",
            "잠을 줄여 활동량을 늘린다",
            "과도한 자신감을 무시하고 논쟁한다"
          ],
          answer: 1,
          explanation: "조증 대상자는 자극 과부하와 주의 집중 저하가 있어 조용한 환경, 짧고 분명한 한 가지 지시, 규칙적인 수면과 식사가 필요합니다. 논쟁하거나 자극을 늘리지 않습니다.",
          tip: "조증 = 자극 줄이기 · 한 번에 한 가지 · 수면·식사 규칙"
        },
        {
          id: "rn-21",
          subject: "간호관리학",
          topic: "업무 위임",
          type: "mcq",
          stem: "간호사가 보조인력에게 업무를 위임할 때 옳은 것은?",
          choices: [
            "위임한 업무의 결과에 대한 책임도 함께 넘긴다",
            "대상자의 사정과 교육은 위임하지 않고 간호사가 직접 한다",
            "안정된 대상자의 정맥 투약도 위임할 수 있다",
            "위임 후에는 결과를 확인하지 않아도 된다",
            "신규 간호사에게도 모든 업무를 위임할 수 있다"
          ],
          answer: 1,
          explanation: "위임은 업무 수행만 넘기는 것이고 사정·계획·평가·교육의 책임은 간호사에게 남습니다. 위임 후에도 결과를 확인하며 투약과 초기 사정은 위임하지 않습니다.",
          tip: "위임해도 책임은 간호사 · 사정·교육·평가·투약은 직접"
        },
        {
          id: "rn-22",
          subject: "간호관리학",
          topic: "투약 오류",
          type: "mcq",
          stem: "투약 오류가 발생했을 때 간호사가 가장 먼저 할 일은?",
          choices: [
            "기록을 수정하고 보고하지 않는다",
            "대상자의 상태를 확인하고 의사에게 알린 뒤 사고 보고 체계에 따라 보고한다",
            "동료에게만 알리고 넘어간다",
            "다음 근무자에게 구두로만 전달한다",
            "오류를 숨기기 위해 투약 기록을 지운다"
          ],
          answer: 1,
          explanation: "투약 오류 시 대상자 안전을 위해 상태를 즉시 확인하고 의사에게 알리며, 정해진 절차에 따라 사고를 보고하고 사실대로 기록합니다. 숨기거나 기록을 고치면 재발과 신뢰 문제가 커집니다.",
          tip: "투약 오류 = 대상자 확인 → 의사 보고 → 사고 보고 → 사실 기록"
        },
        {
          id: "rn-23",
          subject: "간호관리학",
          topic: "윤리 원칙",
          type: "mcq",
          stem: "말기 암 대상자가 충분한 설명을 듣고 연명의료 중단 의사를 밝혔다. 간호사가 가장 우선해 존중할 윤리 원칙은?",
          choices: ["선행", "자율성 존중", "정의", "충실성", "해악 금지"],
          answer: 1,
          explanation: "환자가 충분한 정보를 이해하고 스스로 결정한 경우 자율성 존중이 우선합니다. 사전연명의료의향서와 가족 확인 등 법적 절차를 따르고 환자의 결정을 지지합니다.",
          tip: "환자의 자기 결정 = 자율성 존중"
        },
        {
          id: "rn-24",
          subject: "간호관리학",
          topic: "갈등 관리",
          type: "mcq",
          stem: "부서 내 갈등을 해결하는 간호관리자의 행동으로 가장 적절한 것은?",
          choices: [
            "갈등을 무시하고 시간이 지나면 해결되게 한다",
            "당사자들이 함께 문제를 이야기하도록 자리를 마련하고 공통 목표에 합의하게 한다",
            "한쪽 편을 들어 빠르게 결정한다",
            "갈등 사실을 다른 부서에 알린다",
            "문제 직원을 바로 징계한다"
          ],
          answer: 1,
          explanation: "갈등 해결은 당사자 간 협력과 의사소통을 통해 공통 목표에 합의하는 것이 효과적입니다. 회피·강압·편향된 결정은 갈등을 키웁니다.",
          tip: "갈등 = 협력 · 공통 목표 · 당사자 대화"
        },
        {
          id: "rn-25",
          subject: "기본간호학",
          topic: "멸균 장갑",
          type: "mcq",
          stem: "멸균 장갑을 착용하는 방법으로 옳은 것은?",
          choices: [
            "장갑의 바깥면을 맨손으로 만져 착용한다",
            "첫 장갑은 안쪽 커프를 잡고 끼고, 두 번째 장갑은 첫 장갑 낀 손으로 바깥면을 잡아 끼운다",
            "장갑을 낀 뒤 손을 소독액에 씻는다",
            "장갑 커프는 손목 아래로 내려 둔다",
            "장갑을 낀 손으로 얼굴을 만져도 된다"
          ],
          answer: 1,
          explanation: "멸균 장갑은 첫 장갑을 안쪽 커프로 잡아 끼고, 두 번째는 첫 장갑을 낀 손으로 반대 장갑의 바깥면을 잡아 끼웁니다. 커프는 손목 위로 올려 오염을 막습니다.",
          tip: "장갑 = 첫 장갑 안쪽 커프 · 두 번째는 바깥면"
        },
        {
          id: "rn-26",
          subject: "기본간호학",
          topic: "체위",
          type: "mcq",
          stem: "복부 수술 후 대상자의 호흡을 돕기 위한 체위로 가장 적절한 것은?",
          diagram: `<svg viewBox="0 0 320 140" role="img" aria-label="세 가지 침상 체위 비교">
  <rect x="0" y="0" width="320" height="140" rx="12" fill="#ffffff"/>
  <g stroke="#dfe9f2" stroke-width="7" stroke-linecap="round">
    <path d="M14 96 H94"/><path d="M118 96 H198"/><path d="M222 96 H302"/>
  </g>
  <g fill="#e8f0f7" stroke="#c9d9e6" stroke-width="1.2">
    <rect x="20" y="88" width="12" height="8" rx="2"/><rect x="124" y="88" width="12" height="8" rx="2"/><rect x="228" y="88" width="12" height="8" rx="2"/>
  </g>
  <path d="M34 86 H84" stroke="#0e2740" stroke-width="9" stroke-linecap="round"/>
  <circle cx="30" cy="83" r="7" fill="#0e2740"/>
  <path d="M141 58 L164 86 H190" stroke="#0e2740" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <circle cx="139" cy="54" r="7" fill="#0e2740"/>
  <path d="M248 90 H300" stroke="#0e2740" stroke-width="9" stroke-linecap="round"/>
  <circle cx="244" cy="94" r="7" fill="#0e2740"/>
  <g font-size="12" font-family="sans-serif" font-weight="800" fill="#0e2740" text-anchor="middle">
    <text x="54" y="126">A</text><text x="158" y="126">B</text><text x="262" y="126">C</text>
  </g>
</svg>`,
          diagramCaption: "A는 머리를 평평하게 눕힌 자세, B는 상체를 올린 자세, C는 머리를 낮춘 자세입니다.",
          choices: ["앙와위", "반좌위(Fowler's position)", "머리를 아래로 한 체위", "복위", "트렌델렌버그 체위"],
          answer: 1,
          explanation: "반좌위는 횡격막 운동을 돕고 복부 수술 부위의 긴장을 줄여 호흡과 편안함을 돕습니다. 머리를 낮추는 체위는 복부 압박과 호흡 곤란을 키웁니다.",
          tip: "복부 수술 후 호흡 = 반좌위"
        },
        {
          id: "rn-27",
          subject: "기본간호학",
          topic: "유치도뇨 관리",
          type: "mcq",
          stem: "유치도뇨관을 삽입한 대상자의 요로감염 예방 간호로 옳은 것은?",
          choices: [
            "소변주머니를 방광보다 높게 건다",
            "폐쇄식 배액 체계를 유지하고 소변주머니를 방광 아래에 둔다",
            "도뇨관을 매일 새로 교체한다",
            "회음부를 소변에 젖은 채로 둔다",
            "소변주머니가 바닥에 닿게 둔다"
          ],
          answer: 1,
          explanation: "유치도뇨관 관련 요로감염 예방은 폐쇄식 배액 유지, 주머니를 방광 아래에 두기, 역류·꺾임 방지, 회음부 청결, 불필요한 도뇨관의 조기 제거입니다. 주머니가 바닥에 닿으면 오염됩니다.",
          tip: "유치도뇨 = 폐쇄식 · 방광 아래 · 바닥 닿지 않게"
        },
        {
          id: "rn-28",
          subject: "기본간호학",
          topic: "산소요법",
          type: "mcq",
          stem: "비강 캐뉼라로 산소를 투여할 때의 간호로 옳은 것은?",
          choices: [
            "산소 투여 중에도 흡연이 가능하다고 교육한다",
            "피부 압박과 점막 건조를 확인하고 처방된 유량을 유지한다",
            "대상자가 답답하면 유량을 마음대로 올리게 한다",
            "산소 튜브에 물이 차도 그대로 둔다",
            "산소 농도는 확인하지 않아도 된다"
          ],
          answer: 1,
          explanation: "비강 캐뉼라 산소요법은 처방 유량 유지, 귀·코 피부 압박과 점막 건조 확인, 금연 교육, 화재 예방이 핵심입니다. 유량은 임의로 조절하지 않습니다.",
          tip: "산소 = 처방 유량 · 피부·점막 확인 · 금연"
        },
        {
          id: "rn-29",
          subject: "보건의약관계법규",
          topic: "응급의료법",
          type: "mcq",
          stem: "응급의료에 관한 법률에 대한 설명으로 옳은 것은?",
          choices: [
            "응급환자는 본인 동의가 없으면 절대 치료할 수 없다",
            "응급의료 종사자는 응급환자를 정당한 사유 없이 거부하거나 지연할 수 없다",
            "응급환자 이송은 환자 가족만 할 수 있다",
            "응급의료기관은 지정 없이 아무 곳이나 운영한다",
            "응급처치 중 발생한 손해는 모두 환자가 부담한다"
          ],
          answer: 1,
          explanation: "응급의료 종사자는 응급환자에게 최선의 응급의료를 제공해야 하며 정당한 사유 없이 진료를 거부·지연할 수 없습니다. 응급상황에서는 동의를 기다리지 않고 필요한 처치를 할 수 있습니다.",
          tip: "응급환자 = 거부·지연 금지 · 선처치 후 동의"
        },
        {
          id: "rn-30",
          subject: "보건의약관계법규",
          topic: "태아 성별 고지",
          type: "mcq",
          stem: "의료법상 태아의 성별 고지에 대한 설명으로 옳은 것은?",
          choices: [
            "임신 어느 시기에도 고지할 수 없다",
            "임신 32주 이전에는 태아의 성별을 알려 줄 수 없다",
            "임신 12주 이후면 항상 고지할 수 있다",
            "부모가 원하면 언제든 고지할 수 있다",
            "성별 고지는 법의 제한 대상이 아니다"
          ],
          answer: 1,
          explanation: "의료법 제20조에 따라 임신 32주 이전에는 태아의 성별을 확인해 알려 줄 수 없습니다. 32주 이후에는 고지할 수 있습니다.",
          tip: "태아 성별 고지 = 임신 32주 이후"
        }
      ]
    },

    {
      id: "nclex",
      name: "2027 NCLEX-RN NGN 모의고사",
      short: "NCLEX-RN",
      tag: "25문항 · All English · 약 30분",
      intro: "실제 NCLEX-RN 문장으로 출제한 영어 25문항. 우선순위(ABCDE)·위임·약리·전해질/ABGA·응급·모성·소아를 담았고 SATA 5문항이 포함됩니다. 해설과 암기 팁은 한국어로, 핵심 영문 용어를 함께 표기했습니다.",
      estimateMin: 30,
      subjects: ["우선순위·ABCDE", "위임·리더십", "약리·해독제", "전해질·ABGA", "응급·감염·안전", "모성·소아"],
      questions: [
        {
          id: "nclex-01",
          subject: "우선순위·ABCDE",
          topic: "기도 우선",
          type: "mcq",
          keyword: "stridor · airway obstruction · ABCDE",
          stem: "A nurse is assessing four clients on a medical-surgical unit. Which client should the nurse assess first?",
          choices: [
            "A client who has inspiratory stridor 30 minutes after extubation",
            "A client who reports incisional pain at 7 on a 0-to-10 scale",
            "A client who has not had a bowel movement for 2 days",
            "A client who reports nausea after eating",
            "A client who is waiting for discharge teaching"
          ],
          answer: 0,
          explanation: "Stridor(천명성 들숨 소리)는 상기도 폐색(airway obstruction)의 신호이므로 기도 확보가 가장 먼저입니다. 통증·변비·오심도 중요하지만 ABCDE의 A(airway)보다 앞설 수 없습니다.",
          tip: "우선순위는 ABCDE — 기도가 막히면 나머지는 의미가 없다"
        },
        {
          id: "nclex-02",
          subject: "우선순위·ABCDE",
          topic: "쇼크 초기",
          type: "mcq",
          keyword: "hypovolemic shock · oliguria · tachycardia",
          stem: "A nurse is caring for a client 6 hours after abdominal surgery. The client's blood pressure is 88/52 mm Hg, heart rate is 124/min, respiratory rate is 24/min, and urine output is 15 mL/hr. The skin is pale and clammy. Which action should the nurse take first?",
          choices: [
            "Administer a PRN dose of analgesic",
            "Check for bleeding, notify the provider, and prepare for IV fluid replacement",
            "Wait for the next scheduled set of vital signs",
            "Ambulate the client to improve circulation",
            "Start a clear liquid diet"
          ],
          answer: 1,
          explanation: "빈맥(tachycardia), 저혈압(hypotension), 소변량 감소(oliguria), 창백하고 축축한 피부는 저혈량성 쇼크(hypovolemic shock)의 초기 신호입니다. 출혈 부위를 확인하고 즉시 보고해 수액·수혈을 준비합니다.",
          tip: "수술 후 빈맥 + 소변량 감소 = 출혈부터 의심"
        },
        {
          id: "nclex-03",
          subject: "위임·리더십",
          topic: "UAP 위임",
          type: "mcq",
          keyword: "delegation · UAP · stable client",
          stem: "A nurse is delegating tasks to unlicensed assistive personnel (UAP). Which task is appropriate for the nurse to delegate?",
          choices: [
            "Repositioning and transferring a stable client",
            "Obtaining the first set of vital signs on a client immediately after surgery",
            "Teaching a client to self-administer insulin",
            "Administering IV antibiotics",
            "Performing the initial admission assessment"
          ],
          answer: 0,
          explanation: "UAP는 교육과 검증을 받은 기본 간호(체위 변경, 이동, 안정된 대상자의 활력징후·체중 측정)를 수행할 수 있습니다. 사정(assessment)·교육(teaching)·투약(medication)·평가(evaluation)는 RN의 책임입니다.",
          tip: "위임 불가 = 사정 · 교육 · 평가 · 투약"
        },
        {
          id: "nclex-04",
          subject: "위임·리더십",
          topic: "LPN 위임",
          type: "mcq",
          keyword: "LPN scope · stable · assessment",
          stem: "Which task can the nurse delegate to a licensed practical nurse (LPN)?",
          choices: [
            "Administering oral medications to a stable client",
            "Initiating a blood transfusion",
            "Providing discharge teaching about self-care",
            "Inserting a central venous catheter",
            "Assessing a client for a first allergic reaction after medication"
          ],
          answer: 0,
          explanation: "LPN은 안정된 대상자의 기본 간호와 경구약 투여를 할 수 있습니다. 초기 사정, 교육, IV push, 혈액제제 시작은 RN이 직접 합니다.",
          tip: "LPN은 안정된 대상자까지, 사정·교육은 RN"
        },
        {
          id: "nclex-05",
          subject: "약리·해독제",
          topic: "ACE 억제제",
          type: "mcq",
          keyword: "ACE inhibitor · dry cough · hyperkalemia",
          stem: "A nurse is teaching a client who is starting enalapril. Which statement by the client indicates an understanding of the teaching?",
          choices: [
            "\"I will report a persistent dry cough to my provider.\"",
            "\"I should take potassium supplements every day.\"",
            "\"This medication is safe to take during pregnancy.\"",
            "\"I can drive right after my first dose if I do not feel dizzy.\"",
            "\"I should increase my salt intake.\""
          ],
          answer: 0,
          explanation: "ACE 억제제(-pril)는 브래디키닌(bradykinin) 증가로 마른기침(dry cough)이 흔하고 칼륨을 올리며(hyperkalemia) 임신 중 금기입니다. 첫 복용 후 기립성 저혈압(orthostatic hypotension)이 생길 수 있습니다.",
          tip: "-pril = 마른기침 · 고칼륨 · 임신 금기 · 기립성 저혈압"
        },
        {
          id: "nclex-06",
          subject: "약리·해독제",
          topic: "해독제",
          type: "mcq",
          keyword: "warfarin · vitamin K · INR",
          stem: "A client who takes warfarin has an INR of 8.0 and is bleeding from the gums. Which medication should the nurse anticipate administering?",
          choices: ["Vitamin K (phytonadione)", "Protamine sulfate", "Naloxone", "Flumazenil", "Acetylcysteine"],
          answer: 0,
          explanation: "와파린(warfarin)은 비타민 K 의존 응고인자를 억제하므로 비타민 K로 길항합니다. 헤파린→프로타민, 오피오이드→날록손, 벤조디아제핀→플루마제닐, 아세트아미노펜→N-아세틸시스테인입니다.",
          tip: "와파린-K, 헤파린-프로타민, 오피오이드-날록손, 벤조-플루마제닐"
        },
        {
          id: "nclex-07",
          subject: "전해질·ABGA",
          topic: "고칼륨",
          type: "mcq",
          keyword: "hyperkalemia · peaked T wave · calcium gluconate",
          stem: "A client has a serum potassium level of 6.9 mEq/L, and the ECG shows peaked T waves. Which intervention should the nurse implement first?",
          diagram: `<svg viewBox="0 0 320 132" role="img" aria-label="뾰족한 T파가 보이는 심전도">
  <rect x="0" y="0" width="320" height="132" rx="12" fill="#ffffff"/>
  <defs><pattern id="ecg07grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#e8f0f7" stroke-width="1"/></pattern></defs>
  <rect x="10" y="8" width="300" height="100" fill="url(#ecg07grid)" rx="6"/>
  <path d="M10 80 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9" fill="none" stroke="#0e2740" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="16" y="24" font-size="10" fill="#74899c" font-family="sans-serif" font-weight="700">Lead II</text>
  <text x="160" y="124" font-size="9.5" fill="#74899c" text-anchor="middle" font-family="sans-serif">K 6.9 mEq/L · 뾰족하게 솟은 T파</text>
</svg>`,
          diagramCaption: "Lead II 리듬 스트립 — T파가 뾰족하고 좀게 솟아 있습니다.",
          choices: [
            "Administer oral sodium polystyrene sulfonate",
            "Administer calcium gluconate IV",
            "Administer insulin with dextrose IV",
            "Prepare the client for hemodialysis",
            "Teach the client about a low-potassium diet"
          ],
          answer: 1,
          explanation: "고칼륨(hyperkalemia)으로 심전도 변화(peaked T wave)가 있으면 칼슘 글루코네이트(calcium gluconate)로 심근을 먼저 안정시킵니다. 그다음 인슐린·포도당과 알부테롤로 세포 내 이동을 돕고, 제거제·투석으로 칼륨을 뺍니다.",
          tip: "고칼륨 + 심전도 변화 = 칼슘 먼저(심근 안정)"
        },
        {
          id: "nclex-08",
          subject: "전해질·ABGA",
          topic: "ABGA 해석",
          type: "mcq",
          keyword: "respiratory acidosis · hypoventilation · PaCO2",
          stem: "A client's arterial blood gas results are pH 7.30, PaCO2 52 mm Hg, HCO3 26 mEq/L, and PaO2 68 mm Hg. Which interpretation is correct?",
          choices: ["Respiratory acidosis", "Respiratory alkalosis", "Metabolic acidosis", "Metabolic alkalosis", "Normal blood gas values"],
          answer: 0,
          explanation: "pH가 7.35 미만으로 산증(acidosis)이고 PaCO2가 45를 넘어 이산화탄소가 쌓였습니다. HCO3가 26으로 정상인 것은 신장 보상(renal compensation)이 시작되기 전의 급성 호흡성 산증(respiratory acidosis)입니다.",
          tip: "pH 낮고 CO2 높으면 호흡성 산증(환기 부족)"
        },
        {
          id: "nclex-09",
          subject: "전해질·ABGA",
          topic: "DKA",
          type: "mcq",
          keyword: "DKA · metabolic acidosis · Kussmaul",
          stem: "A client with diabetes mellitus has pH 7.28, PaCO2 28 mm Hg, HCO3 14 mEq/L, blood glucose 480 mg/dL, and positive urine ketones. Which interpretation and priority intervention are correct?",
          choices: [
            "Metabolic acidosis — administer 0.9% sodium chloride and IV insulin",
            "Respiratory acidosis — administer oxygen",
            "Metabolic alkalosis — treat the vomiting",
            "Respiratory alkalosis — administer a sedative",
            "Normal findings — encourage oral fluids"
          ],
          answer: 0,
          explanation: "pH와 HCO3가 모두 낮고 PaCO2가 낮은 것은 대사성 산증(metabolic acidosis)에 대한 호흡성 보상입니다. 케톤산증(ketoacidosis)이므로 수액과 인슐린 정맥 투여가 우선이며 칼륨도 함께 확인합니다.",
          tip: "HCO3 낮고 CO2 낮으면 대사성 산증 + Kussmaul 호흡"
        },
        {
          id: "nclex-10",
          subject: "응급·감염·안전",
          topic: "아나필락시스",
          type: "mcq",
          keyword: "anaphylaxis · epinephrine IM · hypotension",
          stem: "Five minutes after receiving IV contrast media, a client develops urticaria, wheezing, and a blood pressure of 80/40 mm Hg. Which action should the nurse take first?",
          choices: [
            "Administer epinephrine IM",
            "Give an oral antihistamine",
            "Administer IV corticosteroids",
            "Apply oxygen and continue to monitor",
            "Prepare the client for the next scan"
          ],
          answer: 0,
          explanation: "아나필락시스(anaphylaxis)는 기도 폐색과 쇼크가 동시에 오는 응급상황으로 에피네프린(epinephrine) 근육주사(대퇴 외측광근)가 첫 치료입니다. 항히스타민제·스테로이드는 보조 요법입니다.",
          tip: "아나필락시스 = 에피네프린 IM이 1순위"
        },
        {
          id: "nclex-11",
          subject: "약리·해독제",
          topic: "인슐린 혼합",
          type: "mcq",
          keyword: "regular clear · NPH cloudy · air into NPH first",
          stem: "A nurse is preparing to mix regular insulin and NPH insulin in one syringe. Which sequence is correct?",
          choices: [
            "Inject air into the NPH vial, inject air into the regular vial, then withdraw regular insulin first",
            "Withdraw NPH insulin first, then withdraw regular insulin",
            "Mix both insulins and shake the syringe before use",
            "Inject air into the regular vial and omit air into the NPH vial",
            "Withdraw the cloudy NPH insulin first"
          ],
          answer: 0,
          explanation: "탁한 NPH에 먼저 공기를 넣어 압력을 만들고, 맑은 Regular부터 뽑아야 NPH가 Regular 쪽으로 섞이지 않습니다. 원칙은 공기는 탁한 쪽 먼저, 주사기는 맑은 쪽 먼저입니다.",
          tip: "공기 → 탁한 NPH, 주사기 → 맑은 Regular"
        },
        {
          id: "nclex-12",
          subject: "응급·감염·안전",
          topic: "호중구 감소",
          type: "mcq",
          keyword: "neutropenic precautions · ANC under 500",
          stem: "A client who is receiving chemotherapy has an absolute neutrophil count (ANC) of 400/μL. Which instruction should the nurse include in the teaching?",
          choices: [
            "Avoid raw fruits and vegetables, and eat cooked foods",
            "Keep potted plants in the bedroom",
            "Place fresh flower bouquets in the room",
            "Spend time in crowded indoor areas",
            "Use a daily enema to prevent constipation"
          ],
          answer: 0,
          explanation: "ANC가 500 미만이면 감염 위험이 매우 높습니다. 생과일·생채소, 생화, 화분, 사람이 많은 곳을 피하고 손위생(hand hygiene)과 마스크를 지킵니다. 관장·좌약은 점막 손상 위험으로 피합니다.",
          tip: "ANC 500 미만 = 익힌 음식 · 마스크 · 생화·화분 금지"
        },
        {
          id: "nclex-13",
          subject: "약리·해독제",
          topic: "디곡신",
          type: "mcq",
          keyword: "digoxin · apical pulse · bradycardia · toxicity",
          stem: "Which assessment should the nurse obtain before administering digoxin?",
          diagram: `<svg viewBox="0 0 320 196" role="img" aria-label="맥박 측정 부위 A~D">
  <rect x="0" y="0" width="320" height="196" rx="12" fill="#ffffff"/>
  <rect x="146" y="26" width="28" height="26" rx="9" fill="#f7fafd" stroke="#0e2740" stroke-width="1.4"/>
  <path d="M74 64 Q74 50 96 48 H224 Q246 50 246 64 V172 Q246 180 238 180 H82 Q74 180 74 172 Z" fill="#f7fafd" stroke="#0e2740" stroke-width="1.4"/>
  <path d="M160 96 V168" stroke="#c9d9e6" stroke-width="1.2" stroke-dasharray="4 4"/>
  <path d="M74 120 Q52 132 46 156" fill="none" stroke="#e6cfc2" stroke-width="13" stroke-linecap="round"/>
  <circle cx="188" cy="120" r="9" fill="#1fc8a9"/><text x="188" y="124" font-size="9" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="800">A</text>
  <circle cx="158" cy="40" r="9" fill="#0e2740"/><text x="158" y="44" font-size="8" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="800">B</text>
  <circle cx="47" cy="160" r="9" fill="#0e2740"/><text x="47" y="164" font-size="8" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="800">C</text>
  <circle cx="130" cy="164" r="9" fill="#0e2740"/><text x="130" y="168" font-size="8" fill="#ffffff" text-anchor="middle" font-family="sans-serif" font-weight="800">D</text>
  <text x="160" y="190" font-size="9" fill="#74899c" text-anchor="middle" font-family="sans-serif">A~D: 몸에서 맥박을 느낄 수 있는 부위</text>
</svg>`,
          diagramCaption: "몸에서 맥박을 느낄 수 있는 부위(A~D)를 표시했습니다.",
          choices: ["Apical pulse for 1 full minute", "Temperature", "Weight", "Urine color", "Blood glucose"],
          answer: 0,
          explanation: "디곡신(digoxin)은 서맥(bradycardia)을 일으키므로 투여 전 1분간 심첨맥박(apical pulse)을 재고 60회/분 미만이면 투여를 보류하고 보고합니다. 구역, 시야 황록색 변화, 혼돈은 독성(toxicity) 신호입니다.",
          tip: "디곡신 전 = 심첨맥박 1분, 60 미만이면 보류"
        },
        {
          id: "nclex-14",
          subject: "응급·감염·안전",
          topic: "패혈증",
          type: "sata",
          keyword: "sepsis · SIRS · hypotension · oliguria",
          stem: "A nurse is assessing a client for early signs of sepsis. Which findings should the nurse expect? Select all that apply.",
          choices: [
            "Fever or hypothermia",
            "Tachycardia (heart rate 110/min)",
            "Tachypnea (respiratory rate 24/min)",
            "Hypertension",
            "Altered mental status",
            "Increased urine output"
          ],
          answer: [0, 1, 2, 4],
          explanation: "패혈증(sepsis) 초기에는 발열이나 저체온, 빈맥, 빈호흡, 의식 변화가 나타나고 혈압은 오히려 떨어지며 소변량은 줄어듭니다. 저혈압이 뚜렷해지면 패혈성 쇼크(septic shock)로 진행한 것입니다.",
          tip: "패혈증 = 발열/저체온 · 빈맥 · 빈호흡 · 의식변화"
        },
        {
          id: "nclex-15",
          subject: "응급·감염·안전",
          topic: "저혈당",
          type: "sata",
          keyword: "hypoglycemia · 15-15 rule · neuroglycopenia",
          stem: "Which findings are manifestations of hypoglycemia? Select all that apply.",
          choices: ["Diaphoresis", "Tremors", "Confusion", "Polyuria", "Excessive thirst", "Blurred vision"],
          answer: [0, 1, 2, 5],
          explanation: "저혈당(hypoglycemia)은 교감신경 항진(식은땀, 떨림, 빈맥, 배고픔)과 신경당 감소(혼돈, 시야 흐림, 경련, 의식 소실)로 나타납니다. 의식이 있으면 15g 탄수화물을 주고 15분 뒤 재측정합니다.",
          tip: "15g 탄수화물 → 15분 뒤 재측정 (15-15 rule)"
        },
        {
          id: "nclex-16",
          subject: "우선순위·ABCDE",
          topic: "대사 응급",
          type: "mcq",
          keyword: "DKA · Kussmaul respiration · metabolic acidosis",
          stem: "A nurse is reviewing four clients. Which client should the nurse assess first?",
          choices: [
            "A client with diabetic ketoacidosis who has Kussmaul respirations and a blood glucose of 480 mg/dL",
            "A client who reports incisional pain at 6 on a 0-to-10 scale",
            "A client who has not had a bowel movement for 2 days",
            "A client who is waiting for discharge teaching",
            "A client who reports nausea after meals"
          ],
          answer: 0,
          explanation: "Kussmaul 호흡은 대사성 산증(metabolic acidosis)에 대한 보상으로, 산증이 심해 환기가 보상하지 못하면 위험합니다. 기도·호흡·순환(ABC)과 생명을 위협하는 대사 이상이 통증·배변·교육보다 먼저입니다.",
          tip: "우선순위 = ABC + 생명 위협 · Kussmaul은 깊고 빠른 호흡"
        },
        {
          id: "nclex-17",
          subject: "위임·리더십",
          topic: "UAP 위임 SATA",
          type: "sata",
          keyword: "delegation · UAP · scope of practice",
          stem: "A nurse is delegating tasks to unlicensed assistive personnel (UAP). Which tasks are appropriate for the nurse to delegate? Select all that apply.",
          choices: [
            "Bathing a stable client",
            "Measuring the weight of a stable client",
            "Teaching a client about self-care before discharge",
            "Obtaining the first set of postoperative vital signs",
            "Assisting a stable client with meals",
            "Administering IV antibiotics"
          ],
          answer: [0, 1, 4],
          explanation: "UAP는 교육·검증을 받은 기본 간호(목욕, 식사 돕기, 안정된 대상자의 체중·활력징후 측정)를 수행할 수 있습니다. 초기 사정, 교육, 투약, 평가는 RN의 책임입니다.",
          tip: "위임 불가 = 사정 · 교육 · 투약 · 평가"
        },
        {
          id: "nclex-18",
          subject: "약리·해독제",
          topic: "리튬",
          type: "mcq",
          keyword: "lithium · 0.6-1.2 mEq/L · dehydration · toxicity",
          stem: "A nurse is teaching a client who is taking lithium. Which statement by the client indicates an understanding of the teaching?",
          choices: [
            "\"I will drink plenty of fluids and keep my salt intake steady.\"",
            "\"I should increase my dose when my mood improves.\"",
            "\"Diuretics will lower my lithium level.\"",
            "\"Lithium is safe to take during pregnancy.\"",
            "\"Nausea and a fine tremor are never signs of toxicity.\""
          ],
          answer: 0,
          explanation: "리튬(lithium)은 탈수·저염분·이뇨제·NSAIDs로 농도가 올라 독성(toxicity)이 생깁니다. 충분한 수분과 일정한 염분 섭취가 중요하고, 구역·심한 손 떨림·혼돈·경련은 독성 신호입니다. 치료 범위는 0.6~1.2mEq/L입니다.",
          tip: "리튬 = 물 충분히 · 염분 일정히 · 0.6~1.2 · 떨림·혼돈은 독성"
        },
        {
          id: "nclex-19",
          subject: "약리·해독제",
          topic: "항결핵제",
          type: "mcq",
          keyword: "rifampin · orange body fluids · CYP induction",
          stem: "A nurse is teaching a client who is starting rifampin. Which statement by the client indicates an understanding of the teaching?",
          choices: [
            "\"My urine may turn orange.\"",
            "\"Oral contraceptives will be more effective.\"",
            "\"I do not need liver function tests.\"",
            "\"I can stop the medication when I feel better.\"",
            "\"My contact lenses will not change color.\""
          ],
          answer: 0,
          explanation: "리팜핀(rifampin)은 소변·눈물·콘택트렌즈를 주황색으로 만들며, 간 효소를 유도(CYP induction)해 경구 피임약 효과를 떨어뜨리고 간독성(hepatotoxicity)을 일으킬 수 있습니다. 결핵약은 임의로 중단하면 내성이 생겨 끝까지 복용해야 합니다.",
          tip: "리팜핀 = 오렌지색 체액 · 피임약 효과↓ · 간독성 · 끝까지 복용"
        },
        {
          id: "nclex-20",
          subject: "전해질·ABGA",
          topic: "저나트륨",
          type: "mcq",
          keyword: "SIADH · hyponatremia · fluid restriction · osmotic demyelination",
          stem: "A client with SIADH has a serum sodium level of 118 mEq/L and is confused and nauseated. Which nursing action is appropriate?",
          choices: [
            "Encourage a high fluid intake",
            "Restrict fluids and confirm the rate of hypertonic saline correction with the provider",
            "Infuse 3% saline rapidly to normalize the sodium level immediately",
            "Start a low-sodium diet",
            "Withhold reporting because the client has not had a seizure"
          ],
          answer: 1,
          explanation: "SIADH는 수분 저류로 저나트륨(hyponatremia)이 생기므로 수분을 제한(fluid restriction)합니다. 중증 저나트륨은 고장성 식염수(hypertonic saline)로 교정하지만 24시간에 8~10mEq/L 이상 빠르게 올리면 삼투성 탈수초증후군(osmotic demyelination)이 생기므로 천천히 교정합니다.",
          tip: "SIADH = 수분 제한 · 저나트륨 교정은 천천히(24h 8~10 이내)"
        },
        {
          id: "nclex-21",
          subject: "응급·감염·안전",
          topic: "뇌졸중 tPA",
          type: "mcq",
          keyword: "ischemic stroke · tPA · last known well · 4.5 hours",
          stem: "A client with suspected ischemic stroke arrives in the emergency department. Which information is most important for the nurse to obtain when considering tPA therapy?",
          choices: [
            "The time the client was last known to be well",
            "Whether the family has arrived at the hospital",
            "The client's blood pressure, which can be checked after tPA is started",
            "Whether the client has eaten, because food increases energy",
            "Whether symptoms have improved, which would allow discharge"
          ],
          answer: 0,
          explanation: "tPA는 마지막 정상 상태(last known well) 후 4.5시간 이내에 투여할 수 있어 시간 확인이 가장 중요합니다. 투여 전 혈압 조절과 출혈 위험·혈당 확인이 필요하고 금식 상태를 유지합니다.",
          tip: "tPA = 마지막 정상 시간 4.5시간 이내 · BP·출혈 확인"
        },
        {
          id: "nclex-22",
          subject: "응급·감염·안전",
          topic: "전기화상",
          type: "sata",
          keyword: "electrical burn · ECG monitoring · rhabdomyolysis · myoglobinuria",
          stem: "A client is admitted after contact with a high-voltage electrical source. Which nursing actions are appropriate in the initial care? Select all that apply.",
          choices: [
            "Apply cardiac monitoring",
            "Monitor urine output and urine color",
            "Apply ice directly to the burn areas",
            "Assess for cardiac and muscle injury even when the skin burns appear small",
            "Disconnect the power source with wet hands",
            "Prepare to administer IV fluids to promote myoglobin excretion"
          ],
          answer: [0, 1, 3, 5],
          explanation: "전기화상(electrical burn)은 피부가 작아 보여도 전류가 지나간 심장·근육에 손상이 생겨 부정맥(dysrhythmia)과 횡문근융해(rhabdomyolysis, 미오글로빈뇨) 위험이 큽니다. 심전도 모니터, 소변량·색 확인, 수액이 필요하며 구조자는 마른 물체로 전원을 차단해야 합니다.",
          tip: "전기화상 = 심장 모니터 · 미오글로빈뇨 · 작은 상처도 큰 손상"
        },
        {
          id: "nclex-23",
          subject: "모성·소아",
          topic: "황산마그네슘 독성",
          type: "sata",
          keyword: "preeclampsia · magnesium sulfate · toxicity · calcium gluconate",
          stem: "A client with preeclampsia is receiving IV magnesium sulfate. Which findings indicate magnesium toxicity? Select all that apply.",
          choices: [
            "Loss of deep tendon reflexes",
            "Respiratory rate of 10/min",
            "Urine output of 20 mL/hr",
            "Severe diarrhea",
            "Hypertension",
            "A regular respiratory rate of 20/min"
          ],
          answer: [0, 1, 2],
          explanation: "마그네슘 독성(magnesium toxicity)은 심부건 반사(deep tendon reflex) 소실, 호흡 억제(12회/분 미만), 소변량 감소(30mL/hr 미만)로 나타납니다. 투여 전 반사·호흡·소변량을 확인하고 독성 시 칼슘 글루코네이트(calcium gluconate)를 준비합니다.",
          tip: "MgSO4 = 반사 · 호흡 12↑ · 소변 30mL/h↑ 확인, 해독 칼슘"
        },
        {
          id: "nclex-24",
          subject: "모성·소아",
          topic: "태아 심음",
          type: "mcq",
          keyword: "late deceleration · uteroplacental insufficiency · left lateral",
          stem: "A nurse notes repetitive late decelerations on the fetal monitor during labor. Which action should the nurse take?",
          diagram: `<svg viewBox="0 0 320 172" role="img" aria-label="태아 심음과 자궁수축 감시 기록">
  <rect x="0" y="0" width="320" height="172" rx="12" fill="#ffffff"/>
  <text x="12" y="20" font-size="9.5" fill="#74899c" font-family="sans-serif" font-weight="700">태아 심음 (bpm)</text>
  <text x="12" y="132" font-size="9.5" fill="#74899c" font-family="sans-serif" font-weight="700">자궁수축</text>
  <g stroke="#e8f0f7" stroke-width="1"><path d="M10 36 H310"/><path d="M10 96 H310"/><path d="M10 118 H310"/><path d="M10 158 H310"/></g>
  <path d="M12 48 H64 Q72 48 78 78 Q86 50 96 48 H150 Q158 48 164 78 Q172 50 182 48 H236 Q244 48 250 78 Q258 50 268 48 H306" fill="none" stroke="#0e2740" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M52 148 Q72 118 92 148 H136 Q156 118 176 148 H220 Q240 118 260 148 H300" fill="none" stroke="#4f7fae" stroke-width="2" stroke-linejoin="round"/>
  <g stroke="#c9d9e6" stroke-width="1" stroke-dasharray="3 3">
    <path d="M72 122 V52"/><path d="M156 122 V52"/><path d="M240 122 V52"/>
  </g>
  <text x="160" y="168" font-size="9" fill="#74899c" text-anchor="middle" font-family="sans-serif">점선: 자궁수축 정점 · 이후에 내려가는 태아 심음</text>
</svg>`,
          diagramCaption: "자궁수축이 정점을 지난 뒤에 태아 심음이 떨어지는 양상이 반복되고 있습니다.",
          choices: [
            "Place the client supine and instruct her to push",
            "Position the client in the left lateral position, apply oxygen, increase IV fluids, and notify the provider",
            "Increase the oxytocin infusion rate",
            "Auscultate the fetal heart rate every 30 minutes only",
            "Continue to monitor because this is a normal finding"
          ],
          answer: 1,
          explanation: "늦은 하강(late deceleration)은 자궁태반 관류 부족(uteroplacental insufficiency)을 뜻합니다. 좌측위(left lateral)로 눕혀 자궁이 대혈관을 누르지 않게 하고, 산소 공급·수액 증가·옥시토신 중단 후 의사에게 보고합니다.",
          tip: "Late decel = 태반 관류↓ · 좌측위 · 산소 · 수액 · oxytocin 중단"
        },
        {
          id: "nclex-25",
          subject: "모성·소아",
          topic: "팔로사징 발작",
          type: "mcq",
          keyword: "Tetralogy of Fallot · knee-chest position · hypercyanotic spell",
          stem: "An infant with tetralogy of Fallot becomes acutely cyanotic and tachypneic after crying. Which action should the nurse take first?",
          diagram: `<svg viewBox="0 0 320 142" role="img" aria-label="영아 세 가지 자세 비교">
  <rect x="0" y="0" width="320" height="142" rx="12" fill="#ffffff"/>
  <g stroke="#dfe9f2" stroke-width="6" stroke-linecap="round"><path d="M14 102 H96"/><path d="M118 102 H200"/><path d="M222 102 H304"/></g>
  <circle cx="26" cy="86" r="9" fill="#ffffff" stroke="#0e2740" stroke-width="2"/>
  <path d="M36 90 H84" stroke="#0e2740" stroke-width="12" stroke-linecap="round"/>
  <circle cx="134" cy="56" r="9" fill="#ffffff" stroke="#0e2740" stroke-width="2"/>
  <path d="M136 66 L152 96" stroke="#0e2740" stroke-width="12" stroke-linecap="round"/>
  <path d="M150 92 L138 74 M150 92 L164 78" stroke="#0e2740" stroke-width="7" stroke-linecap="round" fill="none"/>
  <circle cx="238" cy="96" r="9" fill="#ffffff" stroke="#0e2740" stroke-width="2"/>
  <path d="M248 92 L296 80" stroke="#0e2740" stroke-width="12" stroke-linecap="round"/>
  <g font-size="12" font-family="sans-serif" font-weight="800" fill="#0e2740" text-anchor="middle">
    <text x="55" y="126">A</text><text x="159" y="126">B</text><text x="263" y="126">C</text>
  </g>
</svg>`,
          diagramCaption: "A는 바로 누운 자세, B는 앉아서 무릎을 가슴 쪽으로 당긴 자세, C는 머리를 낮추고 다리를 높인 자세입니다.",
          choices: [
            "Hold the infant in an upright position and bring the knees to the chest",
            "Place the infant supine with the arms extended",
            "Feed the infant",
            "Leave the infant alone to observe the episode",
            "Turn off the oxygen and open a window"
          ],
          answer: 0,
          explanation: "팔로사징(tetralogy of Fallot)의 저산소 발작(hypercyanotic spell)에는 무릎-가슴 자세(knee-chest position)로 체순환 저항을 높여 폐혈류를 늘립니다. 안아 주며 진정시키고 산소·수액을 주며 의사에게 보고합니다.",
          tip: "TOF 발작 = 무릎-가슴 자세 · 안아서 진정 · 산소"
        }
      ]
    }
  ]
};
