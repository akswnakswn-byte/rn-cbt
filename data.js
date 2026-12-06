/* ============================================================
   간호사 국가고시 · NCLEX-RN CBT — 문제 데이터
   2026-12-06 제작 / 임상 10년 RN 저자 관점 자체 창작 문제
   ※ 국시원·NCLEX 기출 원문을 복제하지 않고 새로 쓴 문제입니다.
   ※ 회차 구성
      · 간호사 국가고시 : 1~4회차 × 30문항 = 120문항 (한국어 5지선다)
      · NCLEX-RN NGN    : 1~4회차 × 25문항 = 100문항 (영문 발문·선택지)
   ※ 문항을 추가·수정할 때: choices 배열 순서와 answer 인덱스(0부터)를
      반드시 함께 확인하세요. 자세한 검수 방법은 README.md 참고.
   ============================================================ */

window.QUIZ_DATA = {
  "version": "2.0.0",
  "updated": "2026-12-06",
  "author": {
    "badge": "임상 10년 RN · 다락원 교재 3권 집필",
    "title": "대학병원 마취회복실 임상 10년",
    "site": "간호공부"
  },
  "tracks": [
    {
      "id": "rn",
      "name": "2027 간호사 국가고시 모의고사",
      "short": "간호사 국시",
      "tag": "4회차 · 120문항 · 8과목",
      "intro": "국시원 출제 범위 8과목(성인·모성·아동·지역사회·정신·간호관리·기본간호·보건의약관계법규)을 4회차로 나눴습니다. 회차마다 30문항, 심전도·체위·동맥혈가스 도식 문제가 들어 있습니다.",
      "estimateMin": 35,
      "subjects": ["성인간호학", "모성간호학", "아동간호학", "지역사회간호학", "정신간호학", "간호관리학", "기본간호학", "보건의약관계법규"],
      "rounds": [
        {
          "id": "rn-r1",
          "label": "1회차",
          "name": "1회차 · 기본 종합",
          "desc": "8과목을 고르게 담은 기본 세트. 2026년 12월 첫 배포판의 30문항을 그대로 이어받아 기존 기록과 호환됩니다.",
          "estimateMin": 35,
          "storeKey": "rn",
          "questions": [
            {
              "id": "rn-01",
              "subject": "성인간호학",
              "topic": "급성 관상동맥증후군",
              "type": "mcq",
              "stem": "가슴 통증으로 응급실에 온 58세 남자가 식은땀을 흘리며 '가슴을 쥐어짜는 것 같다'고 한다. 가장 먼저 할 간호는?",
              "diagram": `<svg viewBox="0 0 320 215" role="img" aria-label="12유도 심전도 전극 부착 위치">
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
              "diagramCaption": "12유도 심전도 전극 부착 위치 — 흉부유도 V1~V6는 늑간을 따라 붙입니다.",
              "choices": ["12유도 심전도를 찍는다", "진통제를 먹인다", "걷게 해 기분을 전환한다", "식사를 제공한다", "퇴원 교육을 한다"],
              "answer": 0,
              "explanation": "급성 관상동맥증후군이 의심되면 12유도 심전도로 ST 변화를 확인하는 것이 가장 먼저입니다. 동시에 산소·정맥로 확보·심장 모니터·니트로글리세린과 아스피린 투여 준비, 트로포닌 검사를 진행합니다.",
              "tip": "흉통 = 12유도 심전도 먼저 (내원 10분 이내)"
            },
            {
              "id": "rn-02",
              "subject": "성인간호학",
              "topic": "COPD 산소요법",
              "type": "mcq",
              "stem": "만성 폐쇄성 폐질환(COPD) 대상자의 산소요법으로 가장 옳은 것은?",
              "choices": [
                "고유량 산소를 10L/분으로 준다",
                "1~2L/분의 저유량 산소로 SpO2 88~92%를 유지한다",
                "산소를 주면 호흡이 멈추므로 주지 않는다",
                "산소 농도를 100%로 계속 유지한다",
                "산소를 주는 동안에는 스스로 호흡하지 않아도 된다"
              ],
              "answer": 1,
              "explanation": "COPD 대상자는 만성적인 이산화탄소 축적으로 저산소 상태가 호흡 자극이 되므로 고유량 산소는 호흡 억제를 일으킬 수 있습니다. 1~2L/분으로 시작해 SpO2 88~92%를 유지합니다.",
              "tip": "COPD = 저유량 1~2L · SpO2 88~92%"
            },
            {
              "id": "rn-03",
              "subject": "성인간호학",
              "topic": "동정맥루",
              "type": "mcq",
              "stem": "혈액투석을 위해 왼쪽 팔에 동정맥루(AV fistula)를 만든 대상자의 간호로 옳은 것은?",
              "diagram": `<svg viewBox="0 0 320 132" role="img" aria-label="왼팔 전완의 동정맥루 도식">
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
              "diagramCaption": "왼팔 전완의 동정맥루 — A는 동맥과 정맥을 이어 준 문합부, B는 손목 맥박 확인 부위입니다.",
              "choices": [
                "동정맥루 쪽 팔에서 혈압을 잰다",
                "동정맥루 쪽 팔에 무거운 물건을 걸지 않고 혈관 잡음(bruit)을 매일 확인한다",
                "동정맥루 부위를 자주 눌러 혈류를 줄인다",
                "동정맥루 쪽 팔에 정맥주사를 놓는다",
                "투석 직후에는 출혈이 없어도 압박하지 않는다"
              ],
              "answer": 1,
              "explanation": "동정맥루는 혈관 잡음(bruit)과 진동(thrill)으로 개통을 확인하고, 그 팔에서는 혈압 측정·채혈·정맥주사·무거운 물건을 피합니다. 투석 후에는 출혈이 멈출 때까지 압박합니다.",
              "tip": "동정맥루 팔 = 혈압·채혈·주사·무거운 것 금지 · bruit 확인"
            },
            {
              "id": "rn-04",
              "subject": "성인간호학",
              "topic": "갑상선절제술 합병증",
              "type": "mcq",
              "stem": "갑상선절제술 후 12시간째 대상자가 입 주위가 저리고 손끝이 찌릿하다고 한다. 가장 의심할 합병증은?",
              "choices": ["저칼슘혈증", "고칼륨혈증", "저혈당", "갑상선중독증", "기관지 천식"],
              "answer": 0,
              "explanation": "수술 중 부갑상선이 손상되면 저칼슘혈증이 생겨 입 주위·손끝 저림과 경련(테타니)이 나타납니다. 칼슘 수치를 확인하고 칼슘 보충과 기도 관찰이 필요합니다.",
              "tip": "갑상선 수술 후 저림·경련 = 부갑상선 손상 → 저칼슘"
            },
            {
              "id": "rn-05",
              "subject": "모성간호학",
              "topic": "분만 후 자궁저",
              "type": "mcq",
              "stem": "정상 질분만 후 2시간째 산모의 간호로 옳은 것은?",
              "choices": [
                "자궁저가 단단하고 배꼽 높이에 있는지 확인한다",
                "자궁이 이완되어 부드러우면 그대로 둔다",
                "오로의 양이 갑자기 늘어도 정상이라고 안내한다",
                "회음부 통증은 참게 하고 냉찜질을 피한다",
                "출혈 여부는 24시간 뒤에 한 번만 확인한다"
              ],
              "answer": 0,
              "explanation": "분만 직후 자궁저는 배꼽 높이에서 단단하게 만져져야 하며, 이완되어 부드러우면 자궁 마사지를 하고 출혈을 확인합니다. 오로가 갑자기 늘거나 큰 혈괴가 나오면 즉시 보고합니다.",
              "tip": "분만 후 자궁저 = 배꼽 높이 · 단단 · 이완되면 마사지"
            },
            {
              "id": "rn-06",
              "subject": "모성간호학",
              "topic": "철분제",
              "type": "mcq",
              "stem": "임신 중 철결핍성 빈혈로 철분제를 처방받은 산모의 복용 교육으로 옳은 것은?",
              "choices": [
                "우유와 함께 먹는다",
                "공복에 비타민 C와 함께 먹고 변비·검은 변을 안내한다",
                "녹차와 함께 먹으면 흡수가 좋아진다",
                "변비가 생기면 철분제를 임의로 끊는다",
                "출산 후에는 철분제를 먹지 않는다"
              ],
              "answer": 1,
              "explanation": "철분제는 공복에 비타민 C와 함께 먹으면 흡수가 좋고, 우유·차·커피는 흡수를 방해합니다. 변비와 검은 변은 흔한 부작용이므로 수분과 섬유소를 늘리도록 교육합니다.",
              "tip": "철분제 = 공복 + 비타민C · 우유·차 금지 · 검은 변은 정상"
            },
            {
              "id": "rn-07",
              "subject": "모성간호학",
              "topic": "임신성 당뇨",
              "type": "mcq",
              "stem": "임신성 당뇨병 선별검사 시기로 가장 적절한 것은?",
              "choices": ["임신 6~8주", "임신 24~28주", "임신 36주 이후", "분만 직전", "산후 6주"],
              "answer": 1,
              "explanation": "임신성 당뇨병은 대개 임신 24~28주에 50g 경구 포도당 부하검사로 선별합니다. 고위험 산모는 첫 진찰 때부터 검사합니다.",
              "tip": "임신성 당뇨 선별 = 24~28주"
            },
            {
              "id": "rn-08",
              "subject": "모성간호학",
              "topic": "제왕절개 후 간호",
              "type": "mcq",
              "stem": "제왕절개 분만 후 간호로 가장 옳은 것은?",
              "choices": [
                "수술 후 24시간은 침상에만 있게 한다",
                "가스 배출을 돕기 위해 조기에 움직이도록 돕고 수술 부위 출혈을 확인한다",
                "수술 부위 통증은 참게 한다",
                "수유는 1주일 뒤에 시작한다",
                "복부를 단단히 묶어 호흡을 제한한다"
              ],
              "answer": 1,
              "explanation": "제왕절개 후에는 조기 이상으로 장운동 회복과 혈전 예방을 돕고, 수술 부위 출혈·자궁 수축·오로를 확인합니다. 통증은 적절히 조절해야 기침·이동·수유가 가능합니다.",
              "tip": "제왕절개 = 조기 이상 · 출혈 확인 · 통증 조절"
            },
            {
              "id": "rn-09",
              "subject": "아동간호학",
              "topic": "영아 탈수",
              "type": "mcq",
              "stem": "구토와 설사가 있는 8개월 영아에서 탈수 징후로 옳은 것은?",
              "choices": ["천문이 볼록해진다", "천문이 함몰되고 피부 탄력이 떨어진다", "소변량이 늘고 소변이 맑아진다", "체중이 늘어난다", "맥박이 느려진다"],
              "answer": 1,
              "explanation": "영아 탈수에서는 천문 함몰, 피부 탄력 저하, 눈물·소변 감소, 점막 건조, 빈맥이 나타납니다. 천문이 볼록한 것은 뇌압 상승을 뜻합니다.",
              "tip": "영아 탈수 = 천문 함몰 · 피부 탄력↓ · 소변↓"
            },
            {
              "id": "rn-10",
              "subject": "아동간호학",
              "topic": "열성경련",
              "type": "mcq",
              "stem": "18개월 아동이 고열과 함께 팔·다리를 뻣뻣하게 떨며 눈을 위로 굴렸다. 보호자에게 가장 먼저 할 교육은?",
              "choices": [
                "입에 숟가락을 넣어 혀를 눌러 준다",
                "옆으로 눕히고 주변 위험한 물건을 치운 뒤 경련 시간을 확인한다",
                "찬물로 온몸을 문질러 열을 내린다",
                "억지로 잡아 눌러 경련을 멈추게 한다",
                "경련이 10분 이상 가도 그대로 둔다"
              ],
              "answer": 1,
              "explanation": "경련 중에는 옆으로 눕혀 기도와 흡인을 막고 주변의 위험한 물건을 치우며 시작 시간과 형태를 관찰합니다. 입에 물건을 넣거나 억지로 누르지 말고, 5분 이상 지속되면 119에 신고합니다.",
              "tip": "경련 = 옆으로 눕히기 · 물건 치우기 · 시간 확인 · 5분 이상 119"
            },
            {
              "id": "rn-11",
              "subject": "아동간호학",
              "topic": "구개열 수술 후",
              "type": "mcq",
              "stem": "구개열 봉합술을 받은 18개월 아동의 수술 후 간호로 옳은 것은?",
              "choices": [
                "숟가락으로 뜨거운 죽을 먹인다",
                "팔꿈치 억제대를 적용하고 빨대·숟가락 대신 부드러운 도구로 먹인다",
                "빨대를 사용해 음료를 마시게 한다",
                "수술 부위를 확인하려고 입을 자주 벌리게 한다",
                "딱딱한 과자를 간식으로 준다"
              ],
              "answer": 1,
              "explanation": "구개열 수술 후에는 봉합 부위를 다치지 않도록 팔꿈치 억제대를 적용하고 숟가락·빨대·딱딱한 음식은 피합니다. 수술 부위를 보호자가 임의로 벌려 확인하지 않습니다.",
              "tip": "구개열 수술 후 = 팔꿈치 억제대 · 빨대·숟가락 금지"
            },
            {
              "id": "rn-12",
              "subject": "아동간호학",
              "topic": "예방접종",
              "type": "mcq",
              "stem": "생백신에 해당하는 것은?",
              "choices": ["MMR(홍역·볼거리·풍진)", "B형간염 백신", "파상풍 톡소이드", "폐구균 백신", "인플루엔자 백신"],
              "answer": 0,
              "explanation": "MMR, 수두, 로타바이러스는 살아 있는 생백신으로 면역억제 상태나 임신 중에는 금기입니다. B형간염·파상풍·폐구균·인플루엔자 백신은 사백신입니다.",
              "tip": "생백신 = MMR · 수두 · 로타 (면역저하·임신 금기)"
            },
            {
              "id": "rn-13",
              "subject": "지역사회간호학",
              "topic": "일차보건의료",
              "type": "mcq",
              "stem": "1978년 알마아타 선언의 핵심 개념으로 옳은 것은?",
              "choices": [
                "고가의 첨단 의료 장비를 우선 확충한다",
                "주민이 참여하는 일차보건의료를 모든 사람에게 제공한다",
                "병원 중심의 전문 진료를 확대한다",
                "민간 보험 가입자에게만 의료를 제공한다",
                "전염병만 관리하고 만성질환은 제외한다"
              ],
              "answer": 1,
              "explanation": "알마아타 선언은 2000년까지 모든 사람에게 건강을(Health for All) 달성하기 위해 주민 참여와 형평성을 바탕으로 한 일차보건의료를 강조했습니다.",
              "tip": "알마아타 = 일차보건의료 · Health for All · 주민 참여"
            },
            {
              "id": "rn-14",
              "subject": "지역사회간호학",
              "topic": "결핵 관리",
              "type": "mcq",
              "stem": "결핵 환자의 지역사회 관리로 가장 옳은 것은?",
              "choices": [
                "결핵은 신고 대상이 아니다",
                "직접 복약 확인(DOT)으로 규칙적인 복약을 돕고 완치까지 치료를 유지한다",
                "증상이 좋아지면 약을 끊어도 된다",
                "환자는 격리만 하고 영양 상담은 필요 없다",
                "가족 접촉자는 검사하지 않는다"
              ],
              "answer": 1,
              "explanation": "결핵은 법정감염병으로 신고해야 하며, 직접 복약 확인(DOT)으로 6개월 이상 규칙 복약을 도와 내성과 재발을 막습니다. 가족과 접촉자는 검진 대상입니다.",
              "tip": "결핵 = 신고 + DOT + 완치까지 복약 + 접촉자 검진"
            },
            {
              "id": "rn-15",
              "subject": "지역사회간호학",
              "topic": "예방 단계",
              "type": "mcq",
              "stem": "보건소에서 고혈압 환자를 조기 발견해 치료하는 것은 어느 예방 단계인가?",
              "choices": ["1차 예방", "2차 예방", "3차 예방", "4차 예방", "1차 보건의료"],
              "answer": 1,
              "explanation": "질병이 생기기 전 예방(예방접종·금연)은 1차, 조기 발견·조기 치료(선별검사)는 2차, 합병증과 장애 예방·재활은 3차 예방입니다.",
              "tip": "1차 = 예방접종 · 2차 = 조기발견·치료 · 3차 = 재활"
            },
            {
              "id": "rn-16",
              "subject": "지역사회간호학",
              "topic": "가정방문 안전",
              "type": "mcq",
              "stem": "독거노인 가정방문 간호 시 낙상 예방을 위해 가장 먼저 할 일은?",
              "choices": [
                "집 안의 조명·문턱·욕실 미끄럼 등 위험 요소를 사정한다",
                "침대를 높게 바꾼다",
                "밤에는 화장실을 가지 않게 한다",
                "카펫을 여러 겹 깐다",
                "어지럼증을 일으키는 약은 그대로 복용하게 한다"
              ],
              "answer": 0,
              "explanation": "가정 낙상 예방은 조명, 문턱·전선 같은 걸림, 욕실 미끄럼, 침대·변기 높이, 어지럼증 유발 약물을 먼저 사정하는 것에서 시작합니다.",
              "tip": "가정 낙상 = 조명 · 걸림 · 미끄럼 · 약물 사정"
            },
            {
              "id": "rn-17",
              "subject": "정신간호학",
              "topic": "명령형 환청",
              "type": "mcq",
              "stem": "조현병 대상자가 '나를 죽이라고 목소리가 말해요'라고 한다. 가장 적절한 간호는?",
              "choices": [
                "목소리는 실제가 아니라고 논리적으로 설득한다",
                "안전을 확인하고 함께 있어 주며 환청의 내용과 대처를 묻는다",
                "혼자 병실에 두고 관찰한다",
                "환청을 부정하고 화제를 돌린다",
                "억제대를 바로 적용한다"
              ],
              "answer": 1,
              "explanation": "명령형 환청은 자해·타해 위험이 있어 안전 확인이 우선입니다. 함께 있어 주고 환청의 내용과 대처 방법을 물으며, 위험한 물건을 치우고 즉시 보고합니다. 논쟁하거나 부정하지 않습니다.",
              "tip": "명령형 환청 = 안전 확인 · 함께 있기 · 즉시 보고"
            },
            {
              "id": "rn-18",
              "subject": "정신간호학",
              "topic": "자살 위험 사정",
              "type": "mcq",
              "stem": "우울증으로 입원한 대상자의 자살 위험 사정으로 옳은 것은?",
              "choices": [
                "자살 생각을 물으면 오히려 부추기므로 묻지 않는다",
                "직접·간접적으로 자살 생각을 묻고 계획·수단·이전 시도를 확인한다",
                "표정이 밝아지면 위험이 완전히 사라진 것이다",
                "자살 이야기는 가족에게만 알린다",
                "위험한 물건은 대상자 손이 닿는 곳에 둔다"
              ],
              "answer": 1,
              "explanation": "자살 생각을 직접 묻는 것이 위험을 높이지 않으며, 계획·수단·이전 시도·보호 요인을 사정합니다. 갑작스러운 밝은 표정은 결심을 굳힌 신호일 수 있어 주의하고 위험 물건은 치웁니다.",
              "tip": "자살 사정 = 직접 묻기 · 계획·수단·이전 시도 · 위험물 제거"
            },
            {
              "id": "rn-19",
              "subject": "정신간호학",
              "topic": "알코올 금단",
              "type": "mcq",
              "stem": "알코올 사용장애 대상자가 입원 2일째 손 떨림·발한·초조를 보이며 '벌레가 보인다'고 한다. 가장 의심할 것은?",
              "choices": ["알코올 금단 섬망(DT)", "알코올 중독", "우울 삽화", "조현병 급성기", "치매"],
              "answer": 0,
              "explanation": "금단 후 24~72시간에 떨림·발한·빈맥·환각·혼돈이 나타나면 진전섬망(DT)으로 생명을 위협할 수 있습니다. 벤조디아제핀 투여와 활력징후·전해질·수분 관리가 필요합니다.",
              "tip": "금단 24~72시간 = DT · 벤조디아제핀 · 활력징후"
            },
            {
              "id": "rn-20",
              "subject": "정신간호학",
              "topic": "조증 간호",
              "type": "mcq",
              "stem": "조증 상태로 입원한 대상자의 간호로 옳은 것은?",
              "choices": [
                "자극이 많은 활동에 참여시킨다",
                "환경 자극을 줄이고 짧고 분명한 지시로 한 번에 한 가지를 전달한다",
                "여러 가지를 한꺼번에 설명한다",
                "잠을 줄여 활동량을 늘린다",
                "과도한 자신감을 무시하고 논쟁한다"
              ],
              "answer": 1,
              "explanation": "조증 대상자는 자극 과부하와 주의 집중 저하가 있어 조용한 환경, 짧고 분명한 한 가지 지시, 규칙적인 수면과 식사가 필요합니다. 논쟁하거나 자극을 늘리지 않습니다.",
              "tip": "조증 = 자극 줄이기 · 한 번에 한 가지 · 수면·식사 규칙"
            },
            {
              "id": "rn-21",
              "subject": "간호관리학",
              "topic": "업무 위임",
              "type": "mcq",
              "stem": "간호사가 보조인력에게 업무를 위임할 때 옳은 것은?",
              "choices": [
                "위임한 업무의 결과에 대한 책임도 함께 넘긴다",
                "대상자의 사정과 교육은 위임하지 않고 간호사가 직접 한다",
                "안정된 대상자의 정맥 투약도 위임할 수 있다",
                "위임 후에는 결과를 확인하지 않아도 된다",
                "신규 간호사에게도 모든 업무를 위임할 수 있다"
              ],
              "answer": 1,
              "explanation": "위임은 업무 수행만 넘기는 것이고 사정·계획·평가·교육의 책임은 간호사에게 남습니다. 위임 후에도 결과를 확인하며 투약과 초기 사정은 위임하지 않습니다.",
              "tip": "위임해도 책임은 간호사 · 사정·교육·평가·투약은 직접"
            },
            {
              "id": "rn-22",
              "subject": "간호관리학",
              "topic": "투약 오류",
              "type": "mcq",
              "stem": "투약 오류가 발생했을 때 간호사가 가장 먼저 할 일은?",
              "choices": [
                "기록을 수정하고 보고하지 않는다",
                "대상자의 상태를 확인하고 의사에게 알린 뒤 사고 보고 체계에 따라 보고한다",
                "동료에게만 알리고 넘어간다",
                "다음 근무자에게 구두로만 전달한다",
                "오류를 숨기기 위해 투약 기록을 지운다"
              ],
              "answer": 1,
              "explanation": "투약 오류 시 대상자 안전을 위해 상태를 즉시 확인하고 의사에게 알리며, 정해진 절차에 따라 사고를 보고하고 사실대로 기록합니다. 숨기거나 기록을 고치면 재발과 신뢰 문제가 커집니다.",
              "tip": "투약 오류 = 대상자 확인 → 의사 보고 → 사고 보고 → 사실 기록"
            },
            {
              "id": "rn-23",
              "subject": "간호관리학",
              "topic": "윤리 원칙",
              "type": "mcq",
              "stem": "말기 암 대상자가 충분한 설명을 듣고 연명의료 중단 의사를 밝혔다. 간호사가 가장 우선해 존중할 윤리 원칙은?",
              "choices": ["선행", "자율성 존중", "정의", "충실성", "해악 금지"],
              "answer": 1,
              "explanation": "환자가 충분한 정보를 이해하고 스스로 결정한 경우 자율성 존중이 우선합니다. 사전연명의료의향서와 가족 확인 등 법적 절차를 따르고 환자의 결정을 지지합니다.",
              "tip": "환자의 자기 결정 = 자율성 존중"
            },
            {
              "id": "rn-24",
              "subject": "간호관리학",
              "topic": "갈등 관리",
              "type": "mcq",
              "stem": "부서 내 갈등을 해결하는 간호관리자의 행동으로 가장 적절한 것은?",
              "choices": [
                "갈등을 무시하고 시간이 지나면 해결되게 한다",
                "당사자들이 함께 문제를 이야기하도록 자리를 마련하고 공통 목표에 합의하게 한다",
                "한쪽 편을 들어 빠르게 결정한다",
                "갈등 사실을 다른 부서에 알린다",
                "문제 직원을 바로 징계한다"
              ],
              "answer": 1,
              "explanation": "갈등 해결은 당사자 간 협력과 의사소통을 통해 공통 목표에 합의하는 것이 효과적입니다. 회피·강압·편향된 결정은 갈등을 키웁니다.",
              "tip": "갈등 = 협력 · 공통 목표 · 당사자 대화"
            },
            {
              "id": "rn-25",
              "subject": "기본간호학",
              "topic": "멸균 장갑",
              "type": "mcq",
              "stem": "멸균 장갑을 착용하는 방법으로 옳은 것은?",
              "choices": [
                "장갑의 바깥면을 맨손으로 만져 착용한다",
                "첫 장갑은 안쪽 커프를 잡고 끼고, 두 번째 장갑은 첫 장갑 낀 손으로 바깥면을 잡아 끼운다",
                "장갑을 낀 뒤 손을 소독액에 씻는다",
                "장갑 커프는 손목 아래로 내려 둔다",
                "장갑을 낀 손으로 얼굴을 만져도 된다"
              ],
              "answer": 1,
              "explanation": "멸균 장갑은 첫 장갑을 안쪽 커프로 잡아 끼고, 두 번째는 첫 장갑을 낀 손으로 반대 장갑의 바깥면을 잡아 끼웁니다. 커프는 손목 위로 올려 오염을 막습니다.",
              "tip": "장갑 = 첫 장갑 안쪽 커프 · 두 번째는 바깥면"
            },
            {
              "id": "rn-26",
              "subject": "기본간호학",
              "topic": "체위",
              "type": "mcq",
              "stem": "복부 수술 후 대상자의 호흡을 돕기 위한 체위로 가장 적절한 것은?",
              "diagram": `<svg viewBox="0 0 320 140" role="img" aria-label="세 가지 침상 체위 비교">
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
              "diagramCaption": "A는 머리를 평평하게 눕힌 자세, B는 상체를 올린 자세, C는 머리를 낮춘 자세입니다.",
              "choices": ["앙와위", "반좌위(Fowler's position)", "머리를 아래로 한 체위", "복위", "트렌델렌버그 체위"],
              "answer": 1,
              "explanation": "반좌위는 횡격막 운동을 돕고 복부 수술 부위의 긴장을 줄여 호흡과 편안함을 돕습니다. 머리를 낮추는 체위는 복부 압박과 호흡 곤란을 키웁니다.",
              "tip": "복부 수술 후 호흡 = 반좌위"
            },
            {
              "id": "rn-27",
              "subject": "기본간호학",
              "topic": "유치도뇨 관리",
              "type": "mcq",
              "stem": "유치도뇨관을 삽입한 대상자의 요로감염 예방 간호로 옳은 것은?",
              "choices": [
                "소변주머니를 방광보다 높게 건다",
                "폐쇄식 배액 체계를 유지하고 소변주머니를 방광 아래에 둔다",
                "도뇨관을 매일 새로 교체한다",
                "회음부를 소변에 젖은 채로 둔다",
                "소변주머니가 바닥에 닿게 둔다"
              ],
              "answer": 1,
              "explanation": "유치도뇨관 관련 요로감염 예방은 폐쇄식 배액 유지, 주머니를 방광 아래에 두기, 역류·꺾임 방지, 회음부 청결, 불필요한 도뇨관의 조기 제거입니다. 주머니가 바닥에 닿으면 오염됩니다.",
              "tip": "유치도뇨 = 폐쇄식 · 방광 아래 · 바닥 닿지 않게"
            },
            {
              "id": "rn-28",
              "subject": "기본간호학",
              "topic": "산소요법",
              "type": "mcq",
              "stem": "비강 캐뉼라로 산소를 투여할 때의 간호로 옳은 것은?",
              "choices": [
                "산소 투여 중에도 흡연이 가능하다고 교육한다",
                "피부 압박과 점막 건조를 확인하고 처방된 유량을 유지한다",
                "대상자가 답답하면 유량을 마음대로 올리게 한다",
                "산소 튜브에 물이 차도 그대로 둔다",
                "산소 농도는 확인하지 않아도 된다"
              ],
              "answer": 1,
              "explanation": "비강 캐뉼라 산소요법은 처방 유량 유지, 귀·코 피부 압박과 점막 건조 확인, 금연 교육, 화재 예방이 핵심입니다. 유량은 임의로 조절하지 않습니다.",
              "tip": "산소 = 처방 유량 · 피부·점막 확인 · 금연"
            },
            {
              "id": "rn-29",
              "subject": "보건의약관계법규",
              "topic": "응급의료법",
              "type": "mcq",
              "stem": "응급의료에 관한 법률에 대한 설명으로 옳은 것은?",
              "choices": [
                "응급환자는 본인 동의가 없으면 절대 치료할 수 없다",
                "응급의료 종사자는 응급환자를 정당한 사유 없이 거부하거나 지연할 수 없다",
                "응급환자 이송은 환자 가족만 할 수 있다",
                "응급의료기관은 지정 없이 아무 곳이나 운영한다",
                "응급처치 중 발생한 손해는 모두 환자가 부담한다"
              ],
              "answer": 1,
              "explanation": "응급의료 종사자는 응급환자에게 최선의 응급의료를 제공해야 하며 정당한 사유 없이 진료를 거부·지연할 수 없습니다. 응급상황에서는 동의를 기다리지 않고 필요한 처치를 할 수 있습니다.",
              "tip": "응급환자 = 거부·지연 금지 · 선처치 후 동의"
            },
            {
              "id": "rn-30",
              "subject": "보건의약관계법규",
              "topic": "태아 성별 고지",
              "type": "mcq",
              "stem": "의료법상 태아의 성별 고지에 대한 설명으로 옳은 것은?",
              "choices": [
                "임신 어느 시기에도 고지할 수 없다",
                "임신 32주 이전에는 태아의 성별을 알려 줄 수 없다",
                "임신 12주 이후면 항상 고지할 수 있다",
                "부모가 원하면 언제든 고지할 수 있다",
                "성별 고지는 법의 제한 대상이 아니다"
              ],
              "answer": 1,
              "explanation": "의료법 제20조에 따라 임신 32주 이전에는 태아의 성별을 확인해 알려 줄 수 없습니다. 32주 이후에는 고지할 수 있습니다.",
              "tip": "태아 성별 고지 = 임신 32주 이후"
            }
          ]
        },
        {
          "id": "rn-r2",
          "label": "2회차",
          "name": "2회차 · 질환 집중",
          "desc": "심전도·동맥혈가스·체위 도식 포함. 급성기 질환과 산욕·아동 감염, 정신 응급을 집중 점검합니다.",
          "estimateMin": 35,
          "questions": [
            {
              "id": "rn-r2-01",
              "subject": "성인간호학",
              "topic": "급성 심근경색 재관류",
              "type": "mcq",
              "stem": "가슴 통증이 40분째 지속되는 58세 남자의 심전도다. 트로포닌이 상승했고 혈압은 118/72mmHg, 맥박은 96회/분이다. 가장 먼저 할 간호는?",
              "diagram": `<svg viewBox="0 0 320 118" role="img" aria-label="심전도 리듬 스트립(Lead II)">
  <rect x="0" y="0" width="320" height="118" rx="12" fill="#ffffff"/>
<path d="M8 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M16 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M24 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M32 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M40 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M48 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M56 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M64 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M72 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M80 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M88 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M96 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M104 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M112 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M120 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M128 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M136 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M144 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M152 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M160 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M168 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M176 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M184 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M192 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M200 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M208 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M216 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M224 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M232 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M240 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M248 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M256 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M264 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M272 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M280 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M288 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M296 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M304 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M312 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 10 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M8 18 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 26 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 34 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 42 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 50 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M8 58 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 66 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 74 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 82 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 90 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M14.0 62.0 L19.0 62.0 L20.5 57.8 L22.0 62.0 L24.4 62.0 L25.4 65.1 L27.0 36.0 L28.6 71.9 L30.0 54.2 L36.0 53.2 L40.0 52.6 L43.0 47.7 L46.0 57.3 L48.0 53.2 L54.0 61.5 L58.0 62.0 L58.0 62.0 L63.0 62.0 L64.5 57.8 L66.0 62.0 L68.4 62.0 L69.4 65.1 L71.0 36.0 L72.6 71.9 L74.0 54.2 L80.0 53.2 L84.0 52.6 L87.0 47.7 L90.0 57.3 L92.0 53.2 L98.0 61.5 L102.0 62.0 L102.0 62.0 L107.0 62.0 L108.5 57.8 L110.0 62.0 L112.4 62.0 L113.4 65.1 L115.0 36.0 L116.6 71.9 L118.0 54.2 L124.0 53.2 L128.0 52.6 L131.0 47.7 L134.0 57.3 L136.0 53.2 L142.0 61.5 L146.0 62.0 L146.0 62.0 L151.0 62.0 L152.5 57.8 L154.0 62.0 L156.4 62.0 L157.4 65.1 L159.0 36.0 L160.6 71.9 L162.0 54.2 L168.0 53.2 L172.0 52.6 L175.0 47.7 L178.0 57.3 L180.0 53.2 L186.0 61.5 L190.0 62.0 L190.0 62.0 L195.0 62.0 L196.5 57.8 L198.0 62.0 L200.4 62.0 L201.4 65.1 L203.0 36.0 L204.6 71.9 L206.0 54.2 L212.0 53.2 L216.0 52.6 L219.0 47.7 L222.0 57.3 L224.0 53.2 L230.0 61.5 L234.0 62.0 L234.0 62.0 L239.0 62.0 L240.5 57.8 L242.0 62.0 L244.4 62.0 L245.4 65.1 L247.0 36.0 L248.6 71.9 L250.0 54.2 L256.0 53.2 L260.0 52.6 L263.0 47.7 L266.0 57.3 L268.0 53.2 L274.0 61.5 L278.0 62.0 L278.0 62.0 L283.0 62.0 L284.5 57.8 L286.0 62.0 L288.4 62.0 L289.4 65.1 L291.0 36.0 L292.6 71.9 L294.0 54.2 L300.0 53.2 L304.0 52.6 L307.0 47.7 L310.0 57.3 L312.0 53.2 L318.0 61.5 L322.0 62.0" fill="none" stroke="#0e2740" stroke-width="2.0" stroke-linejoin="round" stroke-linecap="round"/>
<text x="14" y="18" font-size="9.5" fill="#74899c" font-family="sans-serif">Lead II · 25 mm/s</text>
</svg>`,
              "diagramCaption": "II·III·aVF 유도에서 ST 분절이 상승해 있습니다 — 하벽 심근경색 소견.",
              "choices": [
                "즉시 의사에게 알리고 경피적 관상동맥중재술(PCI) 준비를 한다",
                "니트로글리세린을 투여한 뒤 30분 동안 관찰만 한다",
                "식사 후 퇴원 교육을 하고 귀가시킨다",
                "산책을 시켜 통증을 줄이도록 한다",
                "아스피린 투여를 보류하고 다음 날 검사실로 보낸다"
              ],
              "answer": 0,
              "explanation": "II·III·aVF 유도에 ST 분절 상승이 있어 하벽 심근경색이 의심됩니다. ST 상승 심근경색은 내원 90분 이내 재관류(PCI)가 예후를 좌우하므로 즉시 보고하고 중재실 준비·출혈 위험 확인·아스피린 투여를 진행합니다.",
              "tip": "ST 상승 = 시간이 심근 — 즉시 PCI 준비(90분 이내)"
            },
            {
              "id": "rn-r2-02",
              "subject": "성인간호학",
              "topic": "폐렴 산소요법 체위",
              "type": "mcq",
              "stem": "65세 남자가 기침·발열·호흡곤란으로 입원했다. SpO2 88%, 호흡수 28회/분, 보조근을 사용해 숨쉰다. 산소를 공급할 때 가장 적절한 체위는?",
              "diagram": `<svg viewBox="0 0 320 150" role="img" aria-label="상체 35도 거상 체위">
  <rect x="0" y="0" width="320" height="150" rx="12" fill="#ffffff"/>
<path d="M26 118 H300" stroke="#c9d6e2" stroke-width="3" stroke-linecap="round"/>
<path d="M40 118 V100 M286 118 V100" stroke="#c9d6e2" stroke-width="2.5"/>
<rect x="40" y="94" width="246" height="14" rx="7" fill="#eef4f9" stroke="#d6e2ec"/>
<path d="M176 100 L125 65" stroke="#d6e2ec" stroke-width="20" stroke-linecap="round"/>
<path d="M176 98 H282" stroke="#e6cfc2" stroke-width="11" stroke-linecap="round"/>
<path d="M176 98 L125 62" stroke="#e6cfc2" stroke-width="16" stroke-linecap="round"/>
<circle cx="118" cy="57" r="9" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.6"/>
<path d="M127 68 L143 80" stroke="#e6cfc2" stroke-width="6" stroke-linecap="round"/>
<text x="202" y="72" font-size="11" font-weight="800" fill="#1fc8a9" font-family="sans-serif">35°</text>
<text x="30" y="140" font-size="9" fill="#74899c" font-family="sans-serif">상체 거상</text>
<text x="286" y="140" font-size="9" fill="#74899c" text-anchor="end" font-family="sans-serif">하지는 편평</text>
</svg>`,
              "diagramCaption": "상체를 30~45도 올린 반좌위 — 횡격막이 내려가 폐활량이 늘어납니다.",
              "choices": [
                "머리와 몸을 편평하게 눕힌 앙와위",
                "상체를 30~45도 올린 반좌위",
                "머리를 발보다 낮춘 트렌델렌버그 체위",
                "얼굴을 아래로 향한 복위",
                "완전 측위로 2시간마다 고정하는 자세"
              ],
              "answer": 1,
              "explanation": "폐렴으로 호흡곤란이 있을 때는 반좌위(상체 30~45도)로 횡격막을 내려 폐활량을 늘리고 환기가 쉬워지게 합니다. 동시에 산소를 공급하고 활력징후·객담·의식 변화를 사정합니다.",
              "tip": "호흡곤란 = 반좌위(30~45도) + 산소 + 수분"
            },
            {
              "id": "rn-r2-03",
              "subject": "성인간호학",
              "topic": "만성 신부전 식이",
              "type": "mcq",
              "stem": "만성 신부전 4기로 외래를 다니는 62세 여성의 식이 교육으로 가장 옳은 것은?",
              "choices": [
                "단백질은 많이 먹을수록 좋으므로 육류를 늘린다",
                "소금은 자유롭게 먹어도 된다",
                "치즈·우유처럼 인이 많은 식품을 늘린다",
                "칼륨이 많은 바나나·오렌지주스 대신 사과·배를 먹는다",
                "수분은 하루 5L 이상 마신다"
              ],
              "answer": 3,
              "explanation": "만성 신부전에서는 칼륨·인·나트륨 배설이 줄어 고칼륨혈증과 고인산혈증 위험이 큽니다. 칼륨이 많은 바나나·오렌지·감자 국물을 줄이고 사과·배·포도로 대신하며, 인이 많은 유제품·가공식품과 염분을 제한하고 단백질은 적정량을 유지합니다.",
              "tip": "신부전 식이 = 저칼륨·저인·저염 + 적정 단백질"
            },
            {
              "id": "rn-r2-04",
              "subject": "성인간호학",
              "topic": "간성혼수 락툴로오스",
              "type": "mcq",
              "stem": "간경변으로 입원한 60세 남자가 낮에도 졸리고 두 손을 펼 때 떨림(asterixis)이 보인다. 락툴로오스(lactulose) 투여의 목표로 옳은 것은?",
              "choices": [
                "하루 2~3회 무른 변을 볼 정도로 유지한다",
                "단단한 변을 보도록 변비 상태를 유지한다",
                "소변량을 하루 3L 이상으로 늘린다",
                "혈압을 150/90mmHg 이상으로 올린다",
                "36시간 이상 대변을 보지 않게 한다"
              ],
              "answer": 0,
              "explanation": "간성혼수에서는 장내 암모니아 생성 세균을 줄이고 배출을 늘리는 것이 목표입니다. 락툴로오스는 하루 2~3회 무른 변을 볼 정도로 조절하며, 너무 많으면 탈수·전해질 이상이 생기므로 변 횟수와 전해질을 함께 봅니다.",
              "tip": "락툴로오스 = 하루 2~3회 무른 변이 목표"
            },
            {
              "id": "rn-r2-05",
              "subject": "성인간호학",
              "topic": "뇌졸중 연하곤란",
              "type": "mcq",
              "stem": "발병 8시간 된 뇌경색 대상자가 물을 마시면 사레가 들린다. 가장 먼저 할 간호는?",
              "choices": [
                "식사와 물을 계속 경구로 주면서 관찰한다",
                "경구 섭취를 중단하고 연하검사 결과를 기다린다",
                "차가운 물부터 조금씩 먹여 본다",
                "고개를 뒤로 젖힌 자세로 물을 준다",
                "죽을 진하게 갈아 큰 숟가락으로 준다"
              ],
              "answer": 1,
              "explanation": "뇌졸중 후 연하곤란이 있으면 흡인성 폐렴 위험이 큽니다. 사레가 들리면 경구 섭취를 멈추고(NPO) 연하검사로 안전한 식이 형태와 자세를 정한 뒤 시작합니다. 고개를 뒤로 젖히면 흡인 위험이 커집니다.",
              "tip": "사레 = NPO 후 연하검사, 고개 뒤로 젖히지 않기"
            },
            {
              "id": "rn-r2-06",
              "subject": "성인간호학",
              "topic": "당뇨병성 케톤산증",
              "type": "mcq",
              "stem": "제1형 당뇨병을 앓는 22세 여성이 3일간 구토와 복통으로 응급실에 왔다. 의식이 처지고 입 냄새가 과일 같다. 검사 결과는 그림과 같다. 가장 먼저 할 처치는?",
              "diagram": `<svg viewBox="0 0 320 196" role="img" aria-label="동맥혈가스분석 · 혈액검사">
  <rect x="0" y="0" width="320" height="196" rx="12" fill="#ffffff"/>
<text x="16" y="22" font-size="10.5" font-weight="700" fill="#0e2740" font-family="sans-serif">동맥혈가스분석 · 혈액검사</text>
<path d="M12 30 H308" stroke="#dfe9f2" stroke-width="1"/>
<text x="18" y="46" font-size="9.5" fill="#74899c" font-family="sans-serif">pH (7.35–7.45)</text>
<text x="214" y="46" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">7.21</text>
<path d="M16 55 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="70" font-size="9.5" fill="#74899c" font-family="sans-serif">PaCO₂ (35–45 mmHg)</text>
<text x="214" y="70" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">24</text>
<path d="M16 79 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="94" font-size="9.5" fill="#74899c" font-family="sans-serif">HCO₃⁻ (22–26 mEq/L)</text>
<text x="214" y="94" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">11</text>
<path d="M16 103 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="118" font-size="9.5" fill="#74899c" font-family="sans-serif">Na⁺ / K⁺ (mEq/L)</text>
<text x="214" y="118" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">132 / 5.2</text>
<path d="M16 127 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="142" font-size="9.5" fill="#74899c" font-family="sans-serif">Glucose (mg/dL)</text>
<text x="214" y="142" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">486</text>
<path d="M16 151 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="166" font-size="9.5" fill="#74899c" font-family="sans-serif">혈청 케톤</text>
<text x="214" y="166" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">강양성</text>
<text x="18" y="182" font-size="8.5" fill="#74899c" font-family="sans-serif">호흡은 깊고 빠르며(Kussmaul), 피부는 건조하다.</text>
</svg>`,
              "diagramCaption": "고혈당·대사성 산증·케톤 양성 — 당뇨병성 케톤산증 소견입니다.",
              "choices": [
                "0.9% 생리식염수를 넓은 정맥로로 빠르게 주입한다",
                "인슐린을 정맥으로 먼저 밀어 넣는다",
                "중탄산나트륨을 곧바로 투여한다",
                "칼륨을 정맥으로 밀어 넣는다",
                "경구로 물을 마시게 하고 경과를 본다"
              ],
              "answer": 0,
              "explanation": "DKA에서는 심한 탈수와 삼투압 상승이 먼저 교정되어야 합니다. 0.9% 생리식염수로 수액을 먼저 넣고, 이어서 인슐린 지속 정맥주입을 시작합니다. 혈청 칼륨이 정상이어도 체내 총칼륨은 부족하므로 인슐린 투여와 함께 칼륨을 보충합니다. 중탄산나트륨은 pH 6.9 미만에서만 고려합니다.",
              "tip": "DKA = 수액 먼저 → 인슐린 → 칼륨 보충"
            },
            {
              "id": "rn-r2-07",
              "subject": "모성간호학",
              "topic": "임신성 당뇨 초기 관리",
              "type": "mcq",
              "stem": "임신 24주에 임신성 당뇨병을 새로 진단받은 산모에게 가장 먼저 권할 중재는?",
              "choices": [
                "식이 조절과 규칙적인 운동을 하고 1~2주 뒤 혈당을 다시 평가한다",
                "즉시 인슐린 지속 정맥주입을 시작한다",
                "임신 중에는 혈당을 조절하지 않아도 된다",
                "조기 분만을 위해 바로 입원한다",
                "단 음식은 줄이지 않고 활동량만 줄인다"
              ],
              "answer": 0,
              "explanation": "임신성 당뇨병의 첫 치료는 식이 조절과 규칙적인 운동입니다. 공복 95mg/dL 미만, 식후 1시간 140mg/dL 미만으로 조절되지 않으면 인슐린을 시작합니다. 혈당 조절이 안 되면 거대아·신생아 저혈당 위험이 커집니다.",
              "tip": "GDM 1단계 = 식이·운동, 안 되면 인슐린"
            },
            {
              "id": "rn-r2-08",
              "subject": "모성간호학",
              "topic": "산후출혈 자궁이완",
              "type": "mcq",
              "stem": "자연분만 30분 뒤 산모의 패드가 10분 만에 흠뻑 젖었고 자궁저부가 부드럽게 만져진다. 가장 먼저 할 간호는?",
              "choices": [
                "산모를 앉혀 회음부만 관찰한다",
                "자궁저부를 마사지하고 방광이 비었는지 확인한다",
                "수유를 금하고 금식시킨다",
                "다음 회진까지 패드 수를 세어 본다",
                "혈압을 4시간 뒤에 측정한다"
              ],
              "answer": 1,
              "explanation": "분만 직후 출혈의 가장 흔한 원인은 자궁이완입니다. 자궁저부를 마사지해 수축을 유도하고 방광을 비워 자궁 수축을 방해하지 않게 합니다. 그래도 출혈이 계속되면 산소·수액·처방된 자궁수축제를 준비하고 의사에게 보고합니다.",
              "tip": "산후출혈 1순위 = 자궁저부 마사지 + 방광 비우기"
            },
            {
              "id": "rn-r2-09",
              "subject": "모성간호학",
              "topic": "전치태반",
              "type": "mcq",
              "stem": "임신 32주 임신부가 통증 없이 질에서 선홍색 출혈을 보였다. 입원 후 간호로 가장 옳은 것은?",
              "choices": [
                "질내 검진으로 자궁경부 개대를 확인한다",
                "관장으로 장을 비운다",
                "질내 검진과 관장을 하지 않고 즉시 의사에게 보고한다",
                "출혈이 멈추면 바로 귀가시킨다",
                "배를 강하게 눌러 태아 위치를 확인한다"
              ],
              "answer": 2,
              "explanation": "통증 없는 선홍색 출혈은 전치태반을 시사합니다. 질내 검진은 태반을 건드려 대량 출혈을 일으킬 수 있어 금기이며, 관장·성교도 피합니다. 절대 안정과 태아 상태·출혈량 관찰, 수혈 준비를 하며 즉시 보고합니다.",
              "tip": "무통성 선홍색 출혈 = 전치태반 → 질 검진 금지"
            },
            {
              "id": "rn-r2-10",
              "subject": "모성간호학",
              "topic": "황산마그네슘 모니터링",
              "type": "mcq",
              "stem": "자간전증 산모에게 황산마그네슘(magnesium sulfate) 정맥주입을 시작했다. 투여 중 가장 중요하게 사정할 항목은?",
              "choices": ["체중과 피부색", "식욕과 변비 여부", "시력과 청력만", "심부건반사, 호흡수, 시간당 소변량", "수축기 혈압만"],
              "answer": 3,
              "explanation": "황산마그네슘은 치료 범위가 좁아 독성이 나타나기 쉽습니다. 심부건반사 소실, 호흡수 12회/분 미만, 소변량 30mL/시간 미만은 독성 신호이며 즉시 중단하고 의사에게 보고합니다. 해독제는 글루콘산칼슘입니다.",
              "tip": "MgSO₄ 독성 = 반사↓ · 호흡<12 · 소변<30mL/h → 글루콘산칼슘"
            },
            {
              "id": "rn-r2-11",
              "subject": "아동간호학",
              "topic": "RSV 세기관지염",
              "type": "mcq",
              "stem": "8개월 영아가 콧물과 쌕쌕거리는 숨소리로 입원했다. 호흡곤란이 있고 RSV 검사가 양성이다. 간호로 가장 옳은 것은?",
              "choices": [
                "접촉주의 격리와 함께 비강 흡인·수분 공급·산소를 제공한다",
                "예방접종을 오늘 안에 마저 맞힌다",
                "항생제를 반드시 정맥으로 투여한다",
                "보호자와 함께 병실 밖을 자유롭게 돌아다닌다",
                "수유를 전부 중단하고 금식한다"
              ],
              "answer": 0,
              "explanation": "RSV는 접촉으로 잘 전파되어 손 위생과 접촉주의 격리가 핵심입니다. 치료는 산소·수분·비강 흡인 같은 지지 요법이며 항생제는 세균 합병증이 있을 때만 씁니다. 수유는 조금씩 자주 계속합니다.",
              "tip": "RSV = 접촉주의 + 비강 흡인 + 수분·산소"
            },
            {
              "id": "rn-r2-12",
              "subject": "아동간호학",
              "topic": "열성경련",
              "type": "mcq",
              "stem": "18개월 아동이 39.2℃ 열과 함께 전신 경련을 하고 있다. 경련 중 간호로 가장 옳은 것은?",
              "choices": [
                "팔과 다리를 힘으로 눌러 경련을 멈추게 한다",
                "주변 위험물을 치우고 옆으로 눕혀 기도를 유지하며 경련 시간을 기록한다",
                "입에 숟가락을 넣어 혀를 보호한다",
                "얼음물에 몸을 담근다",
                "경련이 끝날 때까지 혼자 방에 둔다"
              ],
              "answer": 1,
              "explanation": "경련 중에는 억제하지 말고 주변 위험물을 치운 뒤 옆으로 눕혀 기도를 유지합니다. 입에 물건을 넣으면 이물·손상 위험이 있어 금기입니다. 경련 시작과 끝 시간, 양상, 의식 회복을 기록하고 해열제를 준비합니다.",
              "tip": "경련 = 보호·측위·시간 기록, 억제·입에 물건 금지"
            },
            {
              "id": "rn-r2-13",
              "subject": "아동간호학",
              "topic": "심실중격결손",
              "type": "mcq",
              "stem": "심실중격결손(VSD)으로 폐혈류가 증가한 3개월 영아에서 관찰되는 특징은?",
              "choices": [
                "청색발작이 나타난다",
                "수축기 혈압이 150mmHg 이상으로 오른다",
                "수유 중 땀을 흘리고 금방 지치며 체중이 잘 늘지 않는다",
                "맥박이 1분에 50회로 느려진다",
                "손톱이 파랗게 변하고 얼굴이 창백해진다"
              ],
              "answer": 2,
              "explanation": "VSD는 좌우 단락으로 폐혈류가 늘어 심부전 증상이 나타납니다. 수유 중 피로와 발한, 빈호흡, 체중 증가 지연, 잦은 호흡기 감염이 특징입니다. 청색발작은 팔로사징에서 나타납니다.",
              "tip": "VSD = 폐혈류↑ → 수유 중 피로·발한·체중 지연"
            },
            {
              "id": "rn-r2-14",
              "subject": "아동간호학",
              "topic": "생백신 금기",
              "type": "mcq",
              "stem": "홍역·볼거리·풍진(MMR) 생백신 접종을 미뤄야 하는 대상자는?",
              "choices": [
                "생후 12개월로 건강한 남아",
                "감기에서 회복된 5세 아동",
                "모유수유 중인 30세 산모",
                "현재 임신 중인 28세 여성",
                "마지막 접종 후 3년이 지난 성인"
              ],
              "answer": 3,
              "explanation": "생백신은 살아 있는 약독화 바이러스로, 임신 중이거나 심한 면역결핍이 있으면 접종하지 않습니다. 모유수유는 금기가 아니며, 접종 후 임신은 최소 4주(28일) 뒤에 권합니다.",
              "tip": "생백신 금기 = 임신 · 심한 면역결핍"
            },
            {
              "id": "rn-r2-15",
              "subject": "지역사회간호학",
              "topic": "방문간호 낙상예방",
              "type": "mcq",
              "stem": "보건소 방문간호사가 독거노인 가정을 방문했다. 낙상 예방을 위해 가장 먼저 할 일은?",
              "choices": [
                "욕실 미끄럼 방지 매트와 야간 조명 등 집안 환경을 점검한다",
                "약을 문 앞에 두고 일주일에 한 번만 방문한다",
                "걷지 말고 누워 지내라고 교육한다",
                "카펫을 여러 장 겹쳐 깐다",
                "조명을 모두 없애고 어둡게 한다"
              ],
              "answer": 0,
              "explanation": "노인 낙상은 환경 요인이 크므로 욕실 미끄럼 방지·야간 조명·문턱 제거·잡을 곳 마련을 먼저 점검합니다. 활동을 줄이면 근력이 떨어져 오히려 낙상 위험이 커지므로 보행 보조기와 운동을 함께 안내합니다.",
              "tip": "낙상예방 = 환경 점검(조명·미끄럼·문턱) + 근력 유지"
            },
            {
              "id": "rn-r2-16",
              "subject": "지역사회간호학",
              "topic": "역학 지표",
              "type": "mcq",
              "stem": "2026년 한 지역에서 새로 진단된 결핵 환자 수를 그 해 총인구로 나눈 값은?",
              "choices": [
                "유병률(prevalence rate)",
                "사망률(mortality rate)",
                "발생률(incidence rate)",
                "치명률(case fatality rate)",
                "상대위험도(relative risk)"
              ],
              "answer": 2,
              "explanation": "발생률은 일정 기간 동안 새로 발생한 환자 수를 인구로 나눈 값입니다. 유병률은 특정 시점에 존재하는 전체 환자 수를 인구로 나눈 값으로, 만성질환의 부담을 볼 때 씁니다.",
              "tip": "발생률 = 새 환자, 유병률 = 현재 있는 모든 환자"
            },
            {
              "id": "rn-r2-17",
              "subject": "지역사회간호학",
              "topic": "1차예방",
              "type": "mcq",
              "stem": "지역사회 간호에서 1차 예방에 해당하는 것은?",
              "choices": ["당뇨병 합병증을 찾기 위한 안저검사", "뇌졸중 환자의 재활 훈련", "이미 생긴 장애의 재활", "금연 교육과 예방접종", "말기 환자의 통증 관리"],
              "answer": 3,
              "explanation": "1차 예방은 질병이 생기기 전에 막는 활동으로 예방접종·금연·운동·안전교육이 해당합니다. 조기 발견(안저검사 등)은 2차, 재활과 합병증 관리·통증 관리는 3차 예방입니다.",
              "tip": "1차 예방 = 질병 발생 전(예방접종·금연)"
            },
            {
              "id": "rn-r2-18",
              "subject": "정신간호학",
              "topic": "자살 위험 사정",
              "type": "mcq",
              "stem": "우울증으로 입원한 40세 남자가 '다 사라지고 싶다'고 말한다. 간호사의 첫 대응으로 가장 옳은 것은?",
              "choices": [
                "'자살에 대해 생각하고 있나요?'라고 직접 묻고 안전을 확인한다",
                "기분이 곧 나아질 것이라고 말하고 화제를 바꾼다",
                "'그런 말은 하지 마세요'라고 주의를 준다",
                "혼자 있게 두고 저녁에 다시 확인한다",
                "가족에게 알리지 않고 퇴원을 준비한다"
              ],
              "answer": 0,
              "explanation": "자살 생각을 직접 묻는 것은 위험을 높이지 않으며, 오히려 평가와 안전 계획의 출발점입니다. 방법·계획·수단 접근성·보호요인을 사정하고, 위험이 높으면 1:1 관찰과 환경 정리, 즉시 보고가 필요합니다.",
              "tip": "자살 사정 = 직접 묻기 + 계획·수단 확인 + 안전"
            },
            {
              "id": "rn-r2-19",
              "subject": "정신간호학",
              "topic": "명령형 환청",
              "type": "mcq",
              "stem": "조현병 대상자가 '목소리가 창문에서 뛰어내리라고 해요'라고 말한다. 간호로 가장 옳은 것은?",
              "choices": [
                "환청이 실제라고 인정하고 창문을 열어 준다",
                "환청에 따르지 않도록 안전을 확인하고 곁에 머무르며 관찰한다",
                "혼자 병실에 두고 정규 관찰만 한다",
                "'목소리는 없어요'라고만 말하고 대화를 끝낸다",
                "다음 날 외래에서 상담하도록 안내한다"
              ],
              "answer": 1,
              "explanation": "명령형 환청은 자해·타해 위험이 있어 가장 위험한 증상입니다. 안전을 먼저 확인하고 1:1 관찰, 위험물 제거, 환경 조정을 하며 곁에 머물러 현실감을 제공합니다. 환청 내용을 부정하기보다 괴로움을 인정하고 약물·안전 계획으로 이어갑니다.",
              "tip": "명령형 환청 = 최우선 안전 · 1:1 관찰"
            },
            {
              "id": "rn-r2-20",
              "subject": "정신간호학",
              "topic": "알코올 금단",
              "type": "mcq",
              "stem": "매일 소주 2병을 마시던 50세 남자가 입원 24시간 뒤 손 떨림·발한·초조를 보인다. 간호로 가장 옳은 것은?",
              "choices": [
                "금단 증상이 가라앉을 때까지 술을 한 병 더 마시게 한다",
                "섬망을 줄이기 위해 억제대를 바로 적용한다",
                "금단 경련과 섬망을 관찰하고 처방된 벤조디아제핀과 티아민을 투여한다",
                "수액과 비타민은 주지 않는다",
                "혼자 조용한 방에 두고 8시간마다 확인한다"
              ],
              "answer": 2,
              "explanation": "알코올 금단은 24~72시간에 경련과 섬망(DT)으로 진행할 수 있습니다. 벤조디아제핀으로 금단을 조절하고 티아민을 먼저 보충해 베르니케 뇌병증을 예방합니다. 활력징후·의식·전해질을 자주 확인하고 낙상·억제는 최소화합니다.",
              "tip": "알코올 금단 = 벤조디아제핀 + 티아민 먼저"
            },
            {
              "id": "rn-r2-21",
              "subject": "정신간호학",
              "topic": "공황장애",
              "type": "mcq",
              "stem": "공황장애 대상자가 갑자기 가슴이 두근거리고 숨이 막힌다며 응급실을 찾았다. 간호로 가장 옳은 것은?",
              "choices": [
                "'심장병이 맞다'고 단정해 준다",
                "즉시 억제대를 적용한다",
                "혼자 두고 검사 결과만 기다린다",
                "곁에 머물며 안심시키고 천천히 복식호흡을 함께 한다",
                "카페인이 많은 커피를 마시게 한다"
              ],
              "answer": 3,
              "explanation": "공황발작에서는 안심과 함께 호흡 수를 낮추는 것이 도움이 됩니다. 곁에 머물러 짧고 분명하게 말하고 복식호흡을 함께 하며, 카페인·니코틴은 증상을 악화시키므로 피합니다. 신체 원인 감별은 함께 진행합니다.",
              "tip": "공황 = 안심 + 느린 복식호흡 + 카페인 회피"
            },
            {
              "id": "rn-r2-22",
              "subject": "간호관리학",
              "topic": "SBAR 보고",
              "type": "mcq",
              "stem": "SBAR 보고의 구성 순서로 옳은 것은?",
              "choices": [
                "상황(S) → 배경(B) → 사정(A) → 권고(R)",
                "사정(A) → 상황(S) → 권고(R) → 배경(B)",
                "배경(B) → 권고(R) → 상황(S) → 사정(A)",
                "권고(R) → 사정(A) → 배경(B) → 상황(S)",
                "상황(S) → 권고(R) → 배경(B) → 사정(A)"
              ],
              "answer": 0,
              "explanation": "SBAR은 Situation(현재 상황) → Background(배경) → Assessment(사정) → Recommendation(권고) 순으로 짧고 구조화해 보고하는 방법입니다. 응급 상황에서 정보 누락을 줄이고 환자 안전을 높입니다.",
              "tip": "SBAR = 상황-배경-사정-권고 순서"
            },
            {
              "id": "rn-r2-23",
              "subject": "간호관리학",
              "topic": "위임 범위",
              "type": "mcq",
              "stem": "간호사가 무면허 보조인력(UAP)에게 위임할 수 있는 업무는?",
              "choices": [
                "입원 첫날 대상자의 초기 간호사정",
                "상태가 안정된 대상자의 활력징후 측정과 이동 돕기",
                "퇴원 교육과 투약 설명",
                "정맥 항암제 투여",
                "중심정맥관 드레싱 교체"
              ],
              "answer": 1,
              "explanation": "위임은 예측 가능하고 표준화된 업무에 한합니다. 활력징후 측정·이동·식사 돕기는 위임할 수 있지만, 초기 사정·교육·평가·침습적 처치는 간호사의 책임입니다. 위임 후에도 결과 확인과 판단은 간호사가 합니다.",
              "tip": "위임 가능 = 예측 가능한 단순 업무, 사정·교육은 불가"
            },
            {
              "id": "rn-r2-24",
              "subject": "간호관리학",
              "topic": "질 향상 활동",
              "type": "mcq",
              "stem": "투약 오류가 발생했을 때 질 향상(QI) 활동으로 가장 옳은 것은?",
              "choices": [
                "개인 기록에만 적고 공식 보고는 하지 않는다",
                "다음 근무자에게 구두로만 전달한다",
                "오류를 숨기지 않고 보고한 뒤 원인을 분석해 재발을 막는다",
                "오류를 낸 직원을 즉시 해고한다",
                "환자에게 알리지 않고 넘어간다"
              ],
              "answer": 2,
              "explanation": "질 향상은 개인 처벌이 아니라 시스템 개선이 목적입니다. 오류를 보고하면 원인 분석(RCA)으로 절차·환경·교육을 고칩니다. 환자에게는 사실을 알리고 필요한 조치를 취해야 합니다.",
              "tip": "QI = 비처벌 보고 → 원인 분석 → 시스템 개선"
            },
            {
              "id": "rn-r2-25",
              "subject": "기본간호학",
              "topic": "멸균 장갑",
              "type": "mcq",
              "stem": "멸균 장갑을 착용한 뒤의 행동으로 옳은 것은?",
              "choices": [
                "손을 허리 아래로 내려 놓는다",
                "장갑을 낀 채 문손잡이를 만진다",
                "장갑 표면을 소독하지 않은 손으로 만진다",
                "멸균된 손을 허리 위·어깨 아래 높이로 유지한다",
                "장갑을 벗지 않고 병실을 이동한다"
              ],
              "answer": 3,
              "explanation": "멸균 영역은 허리 위·어깨 아래·몸 앞쪽으로 유지합니다. 허리 아래나 등 뒤는 비멸균으로 보며, 닿으면 오염된 것으로 간주해 장갑을 교체합니다.",
              "tip": "멸균 = 허리 위·어깨 아래·몸 앞"
            },
            {
              "id": "rn-r2-26",
              "subject": "기본간호학",
              "topic": "욕창 예방 체위",
              "type": "mcq",
              "stem": "욕창 예방을 위한 체위 변경 간호로 가장 옳은 것은?",
              "choices": [
                "2시간마다 체위를 바꾸고 옆으로 눕힐 때 30도 측위로 압력을 분산한다",
                "한 자세로 6시간 이상 눕혀 둔다",
                "뼈 돌출부를 세게 마사지한다",
                "젖은 시트를 그대로 둔다",
                "머리만 높이고 몸은 움직이지 않는다"
              ],
              "answer": 0,
              "explanation": "욕창 예방의 기본은 2시간마다 체위 변경과 30도 측위로 압력을 분산하는 것입니다. 뼈 돌출부 마사지는 조직 손상을 일으킬 수 있어 하지 않으며, 피부는 청결·건조하게 유지합니다.",
              "tip": "욕창 예방 = 2시간 체위변경 + 30도 측위 + 건조"
            },
            {
              "id": "rn-r2-27",
              "subject": "기본간호학",
              "topic": "유치도뇨관 관리",
              "type": "mcq",
              "stem": "유치도뇨관을 가진 대상자의 간호로 옳은 것은?",
              "choices": [
                "소변주머니를 침대 위에 올려 둔다",
                "소변주머니를 방광보다 낮게 두고 튜브가 꺾이지 않게 한다",
                "튜브를 잡아당겨 팽팽하게 고정한다",
                "소변주머니 배출구를 소독하지 않고 만진다",
                "소변색이 맑아도 8시간마다 도뇨관을 새로 넣는다"
              ],
              "answer": 1,
              "explanation": "소변주머니는 방광보다 낮게 두어 역류를 막고, 튜브는 꺾이거나 눌리지 않게 합니다. 폐쇄성 배액 체계를 유지하고 가능한 빨리 제거해 요로감염을 예방합니다.",
              "tip": "도뇨 = 주머니는 방광보다 낮게, 폐쇄 유지"
            },
            {
              "id": "rn-r2-28",
              "subject": "기본간호학",
              "topic": "수혈 초기 관찰",
              "type": "mcq",
              "stem": "농축적혈구 수혈을 시작한 지 10분이 지났다. 가장 중요하게 관찰할 것은?",
              "choices": [
                "수혈이 끝날 때까지 4시간마다 한 번씩 확인한다",
                "다음 날 검사 결과만 확인한다",
                "활력징후와 오한·발진·호흡곤란 등 급성 수혈 반응",
                "수혈 속도를 최대로 올려 빨리 끝낸다",
                "수혈 중에는 활력징후를 재지 않는다"
              ],
              "answer": 2,
              "explanation": "급성 수혈 반응은 시작 후 15분 이내에 많이 나타나므로 처음 15분은 천천히 주입하며 활력징후를 자주 확인합니다. 발열·오한·발진·호흡곤란·요통이 있으면 즉시 중단하고 생리식염수로 유지하며 보고합니다.",
              "tip": "수혈 첫 15분 = 천천히 + 활력징후 + 반응 관찰"
            },
            {
              "id": "rn-r2-29",
              "subject": "보건의약관계법규",
              "topic": "간호기록",
              "type": "mcq",
              "stem": "간호기록 작성 방법으로 옳은 것은?",
              "choices": [
                "기억에 의존해 다음 날 한꺼번에 적는다",
                "틀린 내용은 수정액으로 지우고 덮어쓴다",
                "다른 사람의 이름으로 대신 서명한다",
                "객관적 사실을 시간 순서대로 기록하고 수정 시 원 기록을 알아볼 수 있게 남긴다",
                "환자에 대한 추측과 평가를 사실처럼 적는다"
              ],
              "answer": 3,
              "explanation": "간호기록은 법적 문서로, 사실을 시간 순서대로 객관적으로 기록합니다. 수정할 때는 원 기록을 지우지 않고 한 줄을 그은 뒤 수정 날짜·시간·서명을 남깁니다. 대리 서명이나 추측 기록은 하지 않습니다.",
              "tip": "기록 수정 = 원문 유지 + 수정일시·서명"
            },
            {
              "id": "rn-r2-30",
              "subject": "보건의약관계법규",
              "topic": "감염병 신고",
              "type": "mcq",
              "stem": "1급 감염병 환자를 진단한 의료기관의 신고 방법으로 옳은 것은?",
              "choices": [
                "다음 달 초에 모아서 신고한다",
                "환자가 퇴원한 뒤에 신고한다",
                "보호자가 원하지 않으면 신고하지 않는다",
                "신고는 의사만 할 수 있고 간호사는 관여하지 않는다",
                "지체 없이 관할 보건소장에게 신고한다"
              ],
              "answer": 4,
              "explanation": "감염병의 예방 및 관리에 관한 법률에 따라 1급 감염병은 진단 즉시 지체 없이 관할 보건소장에게 신고합니다. 신고 의무는 의사·치과의사·한의사·의료기관의 장 등에게 있으며, 환자 동의와 무관하게 법정 감염병은 신고합니다.",
              "tip": "1급 감염병 = 지체 없이 보건소 신고"
            }
          ],
          "storeKey": "rn-r2"
        },
        {
          "id": "rn-r3",
          "label": "3회차",
          "name": "3회차 · 약물·검사",
          "desc": "디곡신 독성, 태아안녕검사, 인슐린 주사, 산소 기구처럼 수치와 기구가 나오는 문항을 모았습니다.",
          "estimateMin": 35,
          "questions": [
            {
              "id": "rn-r3-01",
              "subject": "성인간호학",
              "topic": "디곡신 독성",
              "type": "mcq",
              "stem": "심부전으로 디곡신을 복용하는 78세 여성이 오심과 식욕 부진을 호소하며 '사물이 노랗게 보인다'고 한다. 맥박 48회/분, 혈청 칼륨 3.2mEq/L이다. 가장 먼저 할 간호는?",
              "diagram": `<svg viewBox="0 0 320 118" role="img" aria-label="심전도 리듬 스트립(Lead II)">
  <rect x="0" y="0" width="320" height="118" rx="12" fill="#ffffff"/>
<path d="M8 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M16 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M24 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M32 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M40 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M48 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M56 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M64 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M72 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M80 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M88 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M96 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M104 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M112 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M120 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M128 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M136 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M144 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M152 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M160 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M168 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M176 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M184 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M192 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M200 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M208 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M216 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M224 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M232 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M240 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M248 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M256 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M264 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M272 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M280 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M288 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M296 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M304 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M312 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 10 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M8 18 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 26 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 34 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 42 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 50 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M8 58 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 66 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 74 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 82 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 90 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M14.0 62.0 L19.0 62.0 L20.5 57.8 L22.0 62.0 L25.0 62.0 L32.0 62.0 L33.2 65.6 L35.0 36.0 L36.6 72.9 L38.0 62.0 L42.0 62.0 L47.0 54.2 L51.0 60.7 L54.0 62.0 L58.0 62.0 L58.0 62.0 L63.0 62.0 L64.5 57.8 L66.0 62.0 L69.0 62.0 L76.0 62.0 L77.2 65.6 L79.0 36.0 L80.6 72.9 L82.0 62.0 L86.0 62.0 L91.0 54.2 L95.0 60.7 L98.0 62.0 L102.0 62.0 L102.0 62.0 L107.0 62.0 L108.5 57.8 L110.0 62.0 L113.0 62.0 L120.0 62.0 L121.2 65.6 L123.0 36.0 L124.6 72.9 L126.0 62.0 L130.0 62.0 L135.0 54.2 L139.0 60.7 L142.0 62.0 L146.0 62.0 L146.0 62.0 L151.0 62.0 L152.5 57.8 L154.0 62.0 L157.0 62.0 L164.0 62.0 L165.2 65.6 L167.0 36.0 L168.6 72.9 L170.0 62.0 L174.0 62.0 L179.0 54.2 L183.0 60.7 L186.0 62.0 L190.0 62.0 L190.0 62.0 L195.0 62.0 L196.5 57.8 L198.0 62.0 L201.0 62.0 L208.0 62.0 L209.2 65.6 L211.0 36.0 L212.6 72.9 L214.0 62.0 L218.0 62.0 L223.0 54.2 L227.0 60.7 L230.0 62.0 L234.0 62.0 L234.0 62.0 L239.0 62.0 L240.5 57.8 L242.0 62.0 L245.0 62.0 L252.0 62.0 L253.2 65.6 L255.0 36.0 L256.6 72.9 L258.0 62.0 L262.0 62.0 L267.0 54.2 L271.0 60.7 L274.0 62.0 L278.0 62.0 L278.0 62.0 L283.0 62.0 L284.5 57.8 L286.0 62.0 L289.0 62.0 L296.0 62.0 L297.2 65.6 L299.0 36.0 L300.6 72.9 L302.0 62.0 L306.0 62.0 L311.0 54.2 L315.0 60.7 L318.0 62.0 L322.0 62.0" fill="none" stroke="#0e2740" stroke-width="2.0" stroke-linejoin="round" stroke-linecap="round"/>
<text x="14" y="18" font-size="9.5" fill="#74899c" font-family="sans-serif">Lead II · 25 mm/s</text>
</svg>`,
              "diagramCaption": "심박수 48회/분, PR 간격이 길어져 있습니다.",
              "choices": [
                "디곡신을 한 번 더 투여하고 경과를 본다",
                "칼륨을 낮추기 위해 이뇨제를 추가한다",
                "디곡신 투여를 보류하고 즉시 의사에게 보고한다",
                "맥박이 60회/분이 될 때까지 기다린다",
                "식사량을 늘리도록 교육한다"
              ],
              "answer": 2,
              "explanation": "디곡신 혈중농도 치료범위는 0.5~2.0ng/mL로 좁고, 저칼륨혈증·고령·신기능 저하가 있으면 독성이 쉽게 나타납니다. 맥박 60회/분 미만, 오심·시야 이상(황록색), 부정맥은 독성 신호이므로 투여를 보류하고 보고합니다.",
              "tip": "디곡신 독성 = 맥박<60 · 오심 · 황록시야 · K 낮으면 위험"
            },
            {
              "id": "rn-r3-02",
              "subject": "성인간호학",
              "topic": "천식 급성발작",
              "type": "mcq",
              "stem": "24세 천식 환자가 갑자기 숨이 차고 쌕쌕거리며 한 문장도 끝까지 말하기 어렵다. SpO2 89%이다. 가장 먼저 할 간호는?",
              "choices": [
                "경구 스테로이드만 처방될 때까지 기다린다",
                "누워서 휴식하게 한다",
                "가래를 억지로 뱉게 한다",
                "찬 공기를 쐬게 한다",
                "속효성 β₂작용제 흡입과 산소를 즉시 제공한다"
              ],
              "answer": 4,
              "explanation": "급성 천식 발작에서는 기관지확장제(속효성 β₂작용제) 흡입과 산소가 가장 먼저입니다. 말을 못 이을 정도면 중증이므로 조기 스테로이드, 반좌위, 재평가가 필요합니다.",
              "tip": "천식 발작 = β₂흡입 + 산소 + 반좌위"
            },
            {
              "id": "rn-r3-03",
              "subject": "성인간호학",
              "topic": "뇌압상승",
              "type": "mcq",
              "stem": "두부손상으로 입원한 40세 남자의 의식이 처지고 한쪽 동공이 커졌다. 뇌압상승을 줄이기 위한 간호로 가장 옳은 것은?",
              "choices": [
                "머리를 편평하게 하고 목을 구부린다",
                "머리를 30도 올리고 목을 중립으로 유지한다",
                "목을 조이는 옷깃을 그대로 둔다",
                "기침과 배변을 참게 한다",
                "수분을 시간당 500mL로 빠르게 준다"
              ],
              "answer": 1,
              "explanation": "뇌압상승에서는 머리 30도 거상과 목 정렬로 정맥 환류를 돕고, 기침·배변 참기·Valsalva처럼 뇌압을 올리는 행동을 피합니다. 동공 변화와 의식 저하는 즉시 보고해야 하는 위험 신호입니다.",
              "tip": "뇌압↑ = 머리 30도 + 목 중립 + 뇌압 올리는 행동 금지"
            },
            {
              "id": "rn-r3-04",
              "subject": "성인간호학",
              "topic": "방사성요오드 치료",
              "type": "mcq",
              "stem": "그레이브스병으로 방사성요오드(¹³¹I) 치료를 앞둔 32세 여성이다. 투여 전 가장 먼저 확인할 것은?",
              "choices": ["혈액형", "예방접종력", "최근 감기 여부", "임신 여부", "키와 몸무게"],
              "answer": 3,
              "explanation": "방사성요오드는 태아와 수유 중 영아의 갑상선을 파괴할 수 있어 임신·수유 중에는 금기입니다. 투여 전 임신 검사를 확인하고, 투여 후 일정 기간 수유를 중단하도록 안내합니다.",
              "tip": "¹³¹I 금기 = 임신 · 수유"
            },
            {
              "id": "rn-r3-05",
              "subject": "성인간호학",
              "topic": "지방색전증",
              "type": "mcq",
              "stem": "대퇴골 골절로 수술한 26세 남자가 수술 48시간 뒤 갑자기 호흡곤란과 혼돈을 보이고 가슴·겨드랑이에 점상출혈이 나타났다. 간호로 가장 옳은 것은?",
              "choices": [
                "산소를 공급하고 즉시 의사에게 보고한다",
                "진통제를 주고 4시간 뒤 다시 본다",
                "다리를 강하게 마사지한다",
                "금식을 시키고 다음 날 검사한다",
                "걷게 해 혈액순환을 돕는다"
              ],
              "answer": 0,
              "explanation": "장골 골절 후 24~72시간에 나타나는 호흡곤란·혼돈·점상출혈(발진)은 지방색전증을 시사합니다. 산소 공급과 함께 즉시 보고하고 수액·스테로이드 준비, 이동과 마사지는 피합니다.",
              "tip": "장골골절 24~72h + 호흡곤란·혼돈·점상출혈 = 지방색전"
            },
            {
              "id": "rn-r3-06",
              "subject": "성인간호학",
              "topic": "급성 췌장염",
              "type": "mcq",
              "stem": "술을 많이 마시는 45세 남자가 상복부 통증과 구토로 왔다. 검사 결과는 그림과 같다. 초기 간호로 가장 옳은 것은?",
              "diagram": `<svg viewBox="0 0 320 196" role="img" aria-label="혈액검사 결과">
  <rect x="0" y="0" width="320" height="196" rx="12" fill="#ffffff"/>
<text x="16" y="22" font-size="10.5" font-weight="700" fill="#0e2740" font-family="sans-serif">혈액검사 결과</text>
<path d="M12 30 H308" stroke="#dfe9f2" stroke-width="1"/>
<text x="18" y="46" font-size="9.5" fill="#74899c" font-family="sans-serif">Amylase (28–100 U/L)</text>
<text x="214" y="46" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">620</text>
<path d="M16 55 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="70" font-size="9.5" fill="#74899c" font-family="sans-serif">Lipase (13–60 U/L)</text>
<text x="214" y="70" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">410</text>
<path d="M16 79 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="94" font-size="9.5" fill="#74899c" font-family="sans-serif">WBC (4,000–10,000/µL)</text>
<text x="214" y="94" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">16,800</text>
<path d="M16 103 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="118" font-size="9.5" fill="#74899c" font-family="sans-serif">CRP (<0.5 mg/dL)</text>
<text x="214" y="118" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">9.8</text>
<path d="M16 127 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="142" font-size="9.5" fill="#74899c" font-family="sans-serif">AST / ALT (U/L)</text>
<text x="214" y="142" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">88 / 74</text>
<path d="M16 151 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="166" font-size="9.5" fill="#74899c" font-family="sans-serif">Serum Ca²⁺ (8.6–10.2 mg/dL)</text>
<text x="214" y="166" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">8.1</text>
<text x="18" y="182" font-size="8.5" fill="#74899c" font-family="sans-serif">상복부 통증이 등으로 방사되고, 구토 후에도 통증이 줄지 않는다.</text>
</svg>`,
              "diagramCaption": "아밀라아제·리파아제가 정상의 3배 이상으로 올라 있습니다.",
              "choices": [
                "기름진 음식을 먹여 췌장을 자극한다",
                "복부를 따뜻하게 찜질하고 마사지한다",
                "금식하고 비위관 감압과 진통을 제공한다",
                "우유를 마시게 한다",
                "즉시 관장을 시행한다"
              ],
              "answer": 2,
              "explanation": "급성 췌장염에서는 췌장 자극을 줄이기 위해 금식(NPO)하고 비위관으로 감압하며 진통을 조절합니다. 복부 마사지·온찜질은 염증과 통증을 악화시킬 수 있어 피하고, 회복되면 지방을 제한한 식이를 단계적으로 시작합니다.",
              "tip": "췌장염 = 금식 + 감압 + 진통, 복부 마사지 금지"
            },
            {
              "id": "rn-r3-07",
              "subject": "모성간호학",
              "topic": "무자극검사(NST)",
              "type": "mcq",
              "stem": "임신 38주 임신부의 무자극검사(NST) 기록이다. 20분 동안 태아심음이 15bpm 이상 15초 이상 2회 상승했다. 해석으로 옳은 것은?",
              "diagram": `<svg viewBox="0 0 320 150" role="img" aria-label="태아심음과 자궁수축 기록">
  <rect x="0" y="0" width="320" height="150" rx="12" fill="#ffffff"/>
<rect x="8" y="8" width="304" height="74" rx="8" fill="#fbfdff" stroke="#dfe9f2"/>
<rect x="8" y="92" width="304" height="46" rx="8" fill="#fbfdff" stroke="#dfe9f2"/>
<text x="16" y="22" font-size="8.5" fill="#74899c" font-family="sans-serif">태아심음 (bpm)</text>
<text x="16" y="106" font-size="8.5" fill="#74899c" font-family="sans-serif">자궁수축</text>
<path d="M28 68 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="70" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">120</text>
<path d="M28 55 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="58" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">150</text>
<path d="M28 43 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="45" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">180</text>
<path d="M30.0 59.4 L32.0 59.4 L34.0 59.4 L36.0 59.4 L38.0 59.4 L40.0 59.4 L42.0 59.4 L44.0 59.4 L46.0 59.4 L48.0 59.4 L50.0 59.4 L52.0 59.4 L54.0 59.4 L56.0 59.4 L58.0 59.4 L60.0 59.4 L62.0 59.4 L64.0 59.4 L66.0 59.4 L68.0 59.4 L70.0 59.4 L72.0 59.4 L74.0 59.4 L76.0 59.4 L78.0 59.4 L80.0 59.4 L82.0 59.4 L84.0 59.4 L86.0 59.4 L88.0 59.4 L90.0 59.4 L92.0 59.4 L94.0 59.4 L96.0 59.4 L98.0 59.4 L100.0 59.4 L102.0 59.4 L104.0 59.4 L106.0 59.4 L108.0 59.4 L110.0 59.4 L112.0 59.4 L114.0 59.4 L116.0 59.4 L118.0 59.4 L120.0 59.4 L122.0 59.4 L124.0 59.4 L126.0 59.4 L128.0 59.4 L130.0 59.4 L132.0 59.4 L134.0 58.4 L136.0 57.3 L138.0 56.3 L140.0 55.3 L142.0 54.3 L144.0 53.2 L146.0 52.2 L148.0 51.2 L150.0 50.2 L152.0 51.2 L154.0 52.2 L156.0 53.2 L158.0 54.3 L160.0 55.3 L162.0 56.3 L164.0 57.3 L166.0 58.4 L168.0 59.4 L170.0 59.4 L172.0 59.4 L174.0 59.4 L176.0 59.4 L178.0 59.4 L180.0 59.4 L182.0 59.4 L184.0 59.4 L186.0 59.4 L188.0 59.4 L190.0 59.4 L192.0 59.4 L194.0 59.4 L196.0 59.4 L198.0 59.4 L200.0 59.4 L202.0 59.4 L204.0 59.4 L206.0 59.4 L208.0 59.4 L210.0 59.4 L212.0 59.4 L214.0 59.4 L216.0 59.4 L218.0 59.4 L220.0 59.4 L222.0 59.4 L224.0 59.4 L226.0 59.4 L228.0 59.4 L230.0 59.4 L232.0 59.4 L234.0 59.4 L236.0 59.4 L238.0 59.4 L240.0 59.4 L242.0 59.4 L244.0 59.4 L246.0 59.4 L248.0 59.4 L250.0 59.4 L252.0 59.4 L254.0 59.4 L256.0 59.4 L258.0 59.4 L260.0 59.4 L262.0 59.4 L264.0 59.4 L266.0 59.4 L268.0 59.4 L270.0 59.4 L272.0 59.4 L274.0 59.4 L276.0 59.4 L278.0 59.4 L280.0 59.4 L282.0 59.4 L284.0 59.4 L286.0 59.4 L288.0 59.4 L290.0 59.4 L292.0 59.4 L294.0 59.4 L296.0 59.4 L298.0 59.4 L300.0 59.4 L302.0 59.4 L304.0 59.4" fill="none" stroke="#0e2740" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M30.0 132.0 L32.0 132.0 L34.0 132.0 L36.0 132.0 L38.0 132.0 L40.0 132.0 L42.0 132.0 L44.0 132.0 L46.0 132.0 L48.0 132.0 L50.0 132.0 L52.0 132.0 L54.0 132.0 L56.0 132.0 L58.0 132.0 L60.0 132.0 L62.0 132.0 L64.0 132.0 L66.0 128.3 L68.0 124.6 L70.0 120.9 L72.0 117.1 L74.0 113.4 L76.0 109.7 L78.0 106.0 L80.0 109.7 L82.0 113.4 L84.0 117.1 L86.0 120.9 L88.0 124.6 L90.0 128.3 L92.0 132.0 L94.0 132.0 L96.0 132.0 L98.0 132.0 L100.0 132.0 L102.0 132.0 L104.0 132.0 L106.0 132.0 L108.0 132.0 L110.0 132.0 L112.0 132.0 L114.0 132.0 L116.0 132.0 L118.0 132.0 L120.0 132.0 L122.0 132.0 L124.0 132.0 L126.0 132.0 L128.0 132.0 L130.0 132.0 L132.0 132.0 L134.0 132.0 L136.0 132.0 L138.0 132.0 L140.0 132.0 L142.0 132.0 L144.0 132.0 L146.0 132.0 L148.0 132.0 L150.0 132.0 L152.0 132.0 L154.0 132.0 L156.0 132.0 L158.0 132.0 L160.0 132.0 L162.0 132.0 L164.0 132.0 L166.0 132.0 L168.0 132.0 L170.0 132.0 L172.0 132.0 L174.0 132.0 L176.0 132.0 L178.0 132.0 L180.0 132.0 L182.0 132.0 L184.0 132.0 L186.0 132.0 L188.0 132.0 L190.0 132.0 L192.0 132.0 L194.0 132.0 L196.0 128.3 L198.0 124.6 L200.0 120.9 L202.0 117.1 L204.0 113.4 L206.0 109.7 L208.0 106.0 L210.0 109.7 L212.0 113.4 L214.0 117.1 L216.0 120.9 L218.0 124.6 L220.0 128.3 L222.0 132.0 L224.0 132.0 L226.0 132.0 L228.0 132.0 L230.0 132.0 L232.0 132.0 L234.0 132.0 L236.0 132.0 L238.0 132.0 L240.0 132.0 L242.0 132.0 L244.0 132.0 L246.0 132.0 L248.0 132.0 L250.0 132.0 L252.0 132.0 L254.0 132.0 L256.0 132.0 L258.0 132.0 L260.0 132.0 L262.0 132.0 L264.0 132.0 L266.0 132.0 L268.0 132.0 L270.0 132.0 L272.0 132.0 L274.0 132.0 L276.0 132.0 L278.0 132.0 L280.0 132.0 L282.0 132.0 L284.0 132.0 L286.0 132.0 L288.0 132.0 L290.0 132.0 L292.0 132.0 L294.0 132.0 L296.0 132.0 L298.0 132.0 L300.0 132.0 L302.0 132.0 L304.0 132.0" fill="none" stroke="#4f7fae" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M78 90 V140" stroke="#c9d6e2" stroke-width="0.8" stroke-dasharray="2 3"/>
<path d="M208 90 V140" stroke="#c9d6e2" stroke-width="0.8" stroke-dasharray="2 3"/>
</svg>`,
              "diagramCaption": "태아심음이 15bpm 이상 상승하는 가속이 2회 나타났고 자궁수축은 없습니다.",
              "choices": [
                "비반응성으로 즉시 분만해야 한다",
                "반응성(reactive)으로 태아 안녕을 시사한다",
                "태아 곤란증이므로 산소를 끊는다",
                "자궁수축이 과다하다",
                "검사 결과를 무시하고 24시간 뒤 다시 본다"
              ],
              "answer": 1,
              "explanation": "NST에서 20분 내 15bpm 이상·15초 이상의 가속이 2회 이상이면 반응성으로, 태아의 산소 공급이 양호함을 뜻합니다. 가속이 없으면 비반응성으로 초음파·수축자극검사 등 추가 평가를 합니다.",
              "tip": "NST 반응성 = 20분 내 15bpm↑ 2회 이상"
            },
            {
              "id": "rn-r3-08",
              "subject": "모성간호학",
              "topic": "제왕절개 후 간호",
              "type": "mcq",
              "stem": "제왕절개로 분만한 지 24시간이 지난 산모의 간호로 가장 옳은 것은?",
              "choices": [
                "가스가 찰 때까지 3일간 침상 안정한다",
                "복부를 강하게 눌러 자궁을 확인한다",
                "수술 부위를 물에 담가 씻긴다",
                "조기 보행을 격려하고 가스 배출 여부를 확인한다",
                "진통제는 참게 하고 투여하지 않는다"
              ],
              "answer": 3,
              "explanation": "제왕절개 후에는 조기 보행으로 장운동을 촉진하고 혈전을 예방하며, 가스 배출(장음)을 확인한 뒤 식이를 진행합니다. 통증은 참지 않도록 적절히 조절하고 상처는 물에 담그지 않습니다.",
              "tip": "제왕절개 = 조기 보행 + 가스 확인 + 통증 조절"
            },
            {
              "id": "rn-r3-09",
              "subject": "모성간호학",
              "topic": "모유수유와 자궁수축",
              "type": "mcq",
              "stem": "모유수유를 시작한 산모가 수유 중 아랫배가 조여 오는 느낌을 호소한다. 간호사의 설명으로 가장 옳은 것은?",
              "choices": [
                "흡착 자극으로 옥시토신이 분비되어 자궁이 수축하는 정상 반응이다",
                "자궁감염의 신호이므로 수유를 중단해야 한다",
                "골반 골절의 신호이다",
                "수유를 오래 하면 자궁이 이완되어 출혈이 늘어난다",
                "즉시 자궁절제술을 고려해야 한다"
              ],
              "answer": 0,
              "explanation": "유두 흡착은 옥시토신 분비를 자극해 자궁 수축을 일으키며, 이는 오로 배출과 자궁 회복에 도움이 되는 정상 반응입니다. 통증이 심하거나 오로에서 악취·발열이 있으면 감염을 의심합니다.",
              "tip": "수유 중 자궁 수축 = 옥시토신 분비, 정상"
            },
            {
              "id": "rn-r3-10",
              "subject": "모성간호학",
              "topic": "임신 중 금기 약물",
              "type": "mcq",
              "stem": "임신 중 복용을 피해야 하는 약물로 옳은 것은?",
              "choices": ["아세트아미노펜과 철분제", "엽산과 비타민 D", "생리식염수와 포도당", "인슐린과 헤파린", "이소트레티노인과 와파린"],
              "answer": 4,
              "explanation": "이소트레티노인은 심한 기형을, 와파린은 태아 와파린 증후군을 일으킬 수 있어 임신 중 금기입니다. 아세트아미노펜·철분·엽산·인슐린은 필요 시 사용하며, 헤파린은 태반을 통과하지 않아 와파린보다 안전합니다.",
              "tip": "임신 금기 = 이소트레티노인 · 와파린(헤파린은 가능)"
            },
            {
              "id": "rn-r3-11",
              "subject": "아동간호학",
              "topic": "인슐린 주사",
              "type": "mcq",
              "stem": "제1형 당뇨병 아동에게 정규인슐린 8단위를 피하주사하려 한다. 그림과 같은 주사기를 사용할 때 옳은 방법은?",
              "diagram": `<svg viewBox="0 0 320 110" role="img" aria-label="인슐린 주사기(U-100)">
  <rect x="0" y="0" width="320" height="110" rx="12" fill="#ffffff"/>
<rect x="30" y="38" width="240" height="26" rx="5" fill="#ffffff" stroke="#0e2740" stroke-width="1.6"/>
<rect x="30" y="38" width="47" height="26" rx="5" fill="#dff0fb"/>
<path d="M270 51 H300" stroke="#0e2740" stroke-width="2.4"/>
<path d="M30 44 V58" stroke="#0e2740" stroke-width="2.4"/>
<rect x="14" y="46" width="16" height="10" rx="2" fill="#c9d6e2"/>
<path d="M30.0 38 V46" stroke="#0e2740" stroke-width="1.4"/>
<text x="30.0" y="34" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">0</text>
<path d="M52.0 38 V43" stroke="#0e2740" stroke-width="0.9"/>
<path d="M74.0 38 V43" stroke="#0e2740" stroke-width="0.9"/>
<text x="74.0" y="34" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">20</text>
<path d="M96.0 38 V43" stroke="#0e2740" stroke-width="0.9"/>
<path d="M118.0 38 V43" stroke="#0e2740" stroke-width="0.9"/>
<text x="118.0" y="34" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">40</text>
<path d="M140.0 38 V46" stroke="#0e2740" stroke-width="1.4"/>
<path d="M162.0 38 V43" stroke="#0e2740" stroke-width="0.9"/>
<text x="162.0" y="34" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">60</text>
<path d="M184.0 38 V43" stroke="#0e2740" stroke-width="0.9"/>
<path d="M206.0 38 V43" stroke="#0e2740" stroke-width="0.9"/>
<text x="206.0" y="34" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">80</text>
<path d="M228.0 38 V43" stroke="#0e2740" stroke-width="0.9"/>
<path d="M250.0 38 V46" stroke="#0e2740" stroke-width="1.4"/>
<text x="250.0" y="34" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">100</text>
<text x="270" y="34" font-size="8" fill="#74899c" text-anchor="end" font-family="sans-serif">U-100 · 100 units/mL</text>
<text x="160" y="86" font-size="10" font-weight="700" fill="#1fc8a9" text-anchor="middle" font-family="sans-serif">플런저 8단위</text>
</svg>`,
              "diagramCaption": "U-100 인슐린 전용 주사기 — 눈금의 단위는 mL가 아니라 unit입니다.",
              "choices": [
                "일반 1mL 주사기로 눈금 8mL를 재어 넣는다",
                "근육으로 깊게 주사한다",
                "U-100 전용 주사기로 8단위를 재어 90도로 피하주사한다",
                "정맥으로 밀어 넣는다",
                "식후 2시간 뒤에 혈당과 상관없이 준다"
              ],
              "answer": 2,
              "explanation": "인슐린은 U-100 전용 주사기로 단위(unit)를 재며, 복부·허벅지 등 피하에 90도로 주사합니다. 정맥·근육 주사는 금기이고, 정규인슐린은 식사 30분 전에 투여해 식후 혈당 상승을 막습니다.",
              "tip": "인슐린 = U-100 주사기 · 피하 · 식전 30분"
            },
            {
              "id": "rn-r3-12",
              "subject": "아동간호학",
              "topic": "가와사키병",
              "type": "mcq",
              "stem": "4세 아동이 5일 이상 발열, 양쪽 결막 충혈, 딸기혀, 손발 부종, 목의 림프절 종대로 입원했다. 가와사키병 치료로 옳은 것은?",
              "choices": [
                "정맥 면역글로불린(IVIG)과 고용량 아스피린을 투여하고 심초음파를 추적한다",
                "항생제만 2주 투여한다",
                "스테로이드를 단독으로 장기 투여한다",
                "해열제만 주고 퇴원시킨다",
                "수술로 관상동맥을 바로 이식한다"
              ],
              "answer": 0,
              "explanation": "가와사키병은 관상동맥 합병증이 핵심이므로 IVIG와 고용량 아스피린을 빨리 시작하고 심초음파로 관상동맥을 추적합니다. 아스피린은 인플루엔자·수두 감염 시 라이증후군 위험이 있어 주의합니다.",
              "tip": "가와사키 = IVIG + 아스피린 + 관상동맥 추적"
            },
            {
              "id": "rn-r3-13",
              "subject": "아동간호학",
              "topic": "세균성 뇌수막염",
              "type": "mcq",
              "stem": "3세 아동이 발열, 목 경직, 구토로 응급실에 왔다. 세균성 뇌수막염이 의심될 때 간호로 가장 옳은 것은?",
              "choices": [
                "항생제를 일주일 뒤에 시작한다",
                "격리 없이 일반 병실에 입원시킨다",
                "목을 앞으로 숙여 경직을 풀어 준다",
                "호흡기 격리를 적용하고 혈액·뇌척수액 채취 후 즉시 항생제를 투여한다",
                "수분을 제한하고 금식만 유지한다"
              ],
              "answer": 3,
              "explanation": "세균성 뇌수막염은 droplet 격리가 필요하고, 원인균 확인을 위한 검체 채취 후 가능한 빨리 항생제를 시작해야 예후가 좋습니다. 목 경직을 억지로 풀면 통증과 손상이 생기므로 피하고, 두개내압·의식을 관찰합니다.",
              "tip": "뇌수막염 = droplet 격리 + 검체 후 즉시 항생제"
            },
            {
              "id": "rn-r3-14",
              "subject": "아동간호학",
              "topic": "영아 고열 간호",
              "type": "mcq",
              "stem": "6개월 영아가 체온 39.5℃로 응급실에 왔다. 간호로 가장 옳은 것은?",
              "choices": [
                "알코올로 온몸을 닦아 체온을 내린다",
                "옷을 벗기고 처방된 해열제를 투여하며 수분과 탈수 징후를 관찰한다",
                "얼음물에 몸을 담근다",
                "아스피린을 먹인다",
                "담요로 덮어 땀을 뺀다"
              ],
              "answer": 1,
              "explanation": "영아 고열에서는 과도한 옷과 담요를 벗기고 해열제(아세트아미노펜)를 체중에 맞게 투여합니다. 알코올 마사지·얼음물 목욕은 경련과 저체온을 유발할 수 있고, 아스피린은 라이증후군 위험으로 소아에게 쓰지 않습니다.",
              "tip": "영아 고열 = 옷 벗기기 + 아세트아미노펜, 알코올·아스피린 금지"
            },
            {
              "id": "rn-r3-15",
              "subject": "지역사회간호학",
              "topic": "국가 암검진",
              "type": "mcq",
              "stem": "우리나라 국가 암검진 사업에서 위암 검진 대상과 주기로 옳은 것은?",
              "choices": [
                "만 20세 이상은 매년 위내시경을 받는다",
                "만 60세 이상만 5년마다 받는다",
                "만 40세 이상은 2년마다 위내시경 또는 위장관 조영검사를 받는다",
                "여성만 3년마다 받는다",
                "증상이 있는 사람만 검진 대상이다"
              ],
              "answer": 2,
              "explanation": "국가 암검진에서 위암은 만 40세 이상 남녀를 대상으로 2년마다 위내시경 또는 위장관 조영검사를 시행합니다. 대장암은 50세 이상 1년마다 분변잠혈검사가 기본입니다.",
              "tip": "위암 검진 = 만 40세 이상 2년마다"
            },
            {
              "id": "rn-r3-16",
              "subject": "지역사회간호학",
              "topic": "소음성 난청 예방",
              "type": "mcq",
              "stem": "소음이 심한 제조업 사업장의 근로자 건강관리로 가장 옳은 것은?",
              "choices": [
                "청력보호구 착용을 교육하고 정기 청력검사를 실시한다",
                "보호구 없이 작업 시간을 늘린다",
                "청력검사는 퇴직할 때 한 번만 한다",
                "소음은 난청과 무관하므로 교육하지 않는다",
                "귀마개를 착용하면 검사는 필요 없다"
              ],
              "answer": 0,
              "explanation": "소음성 난청은 초기에는 회복되지만 계속되면 영구적입니다. 청력보호구 착용, 소음원 차단, 정기 청력검사와 조기 발견이 핵심입니다.",
              "tip": "소음성 난청 = 보호구 + 정기 청력검사 + 조기 발견"
            },
            {
              "id": "rn-r3-17",
              "subject": "지역사회간호학",
              "topic": "모자보건 사업",
              "type": "mcq",
              "stem": "보건소 모자보건 사업의 내용으로 가장 옳은 것은?",
              "choices": [
                "노인 요양시설 입소를 결정한다",
                "성인 만성질환자만 관리한다",
                "직장인의 건강검진만 담당한다",
                "산전·산후 관리와 신생아 방문간호, 영유아 예방접종을 제공한다",
                "응급 수술을 직접 시행한다"
              ],
              "answer": 3,
              "explanation": "모자보건 사업은 임신부 등록과 산전·산후 관리, 신생아·영유아 방문간호, 예방접종, 영양·모유수유 상담 등으로 임산부와 영유아의 건강을 지원합니다.",
              "tip": "모자보건 = 산전·산후 + 신생아 방문 + 예방접종"
            },
            {
              "id": "rn-r3-18",
              "subject": "정신간호학",
              "topic": "조증 간호",
              "type": "mcq",
              "stem": "양극성장애 조증 상태로 입원한 30세 남자가 잠을 거의 자지 않고 말이 빠르며 계속 움직인다. 간호로 가장 옳은 것은?",
              "choices": [
                "긴 회의를 열어 생각을 정리하게 한다",
                "자극을 줄이고 짧게 자주 면담하며 고열량 간식을 제공한다",
                "자극이 많은 활동에 참여시킨다",
                "식사는 한 번에 많이 먹게 한다",
                "잠을 자지 않도록 밤새 대화한다"
              ],
              "answer": 1,
              "explanation": "조증에서는 과잉 활동으로 탈진·탈수·영양 부족이 생기므로 자극을 줄이고 짧고 빈번하게 접촉하며, 이동식 고열량 간식과 수분을 제공합니다. 수면과 안전을 확보하고 과도한 자극·긴 대화는 피합니다.",
              "tip": "조증 = 자극↓ · 짧게 자주 · 고열량 간식 · 수면"
            },
            {
              "id": "rn-r3-19",
              "subject": "정신간호학",
              "topic": "신경성 식욕부진",
              "type": "mcq",
              "stem": "신경성 식욕부진으로 입원한 18세 여성의 식사 후 간호로 가장 옳은 것은?",
              "choices": [
                "식후 바로 화장실에 가게 한다",
                "먹은 것을 스스로 토하게 한다",
                "식사량을 줄이고 물만 주게 한다",
                "체중은 한 달에 한 번만 잰다",
                "식후 1시간 이상 관찰하며 화장실에 혼자 가지 않게 한다"
              ],
              "answer": 4,
              "explanation": "신경성 식욕부진 대상자는 구토·이뇨제 사용으로 체중을 조절하려 하므로 식후 1시간 이상 관찰하고 화장실 출입을 관리합니다. 체중은 정해진 시간에 같은 조건으로 자주 재고, 식사에 대한 통제감을 함께 다룹니다.",
              "tip": "식욕부진 = 식후 1시간 관찰 + 체중 정기 측정"
            },
            {
              "id": "rn-r3-20",
              "subject": "정신간호학",
              "topic": "섬망과 치매 감별",
              "type": "mcq",
              "stem": "섬망(delirium)과 치매(dementia)를 구별하는 설명으로 옳은 것은?",
              "choices": [
                "섬망은 갑자기 시작해 하루 중에도 의식이 변동한다",
                "섬망은 서서히 진행되고 의식은 항상 명료하다",
                "치매는 갑자기 시작해 몇 시간 만에 회복된다",
                "치매는 의식 수준이 시간마다 크게 변한다",
                "두 질환은 완전히 같아 구별할 필요가 없다"
              ],
              "answer": 0,
              "explanation": "섬망은 급성으로 시작해 주의집중 저하와 의식 변동이 하루 중에도 심하고 원인 교정으로 회복될 수 있습니다. 치매는 서서히 진행되며 초기에는 의식이 명료하고 증상이 비교적 안정적입니다.",
              "tip": "섬망 = 급성·변동, 치매 = 서서히·안정"
            },
            {
              "id": "rn-r3-21",
              "subject": "정신간호학",
              "topic": "세로토닌증후군",
              "type": "mcq",
              "stem": "우울증으로 SSRI를 복용하던 환자가 다른 병원에서 받은 MAOI를 함께 먹은 뒤 근경직, 고열, 발한, 빠른 맥박을 보인다. 가장 의심되는 상태는?",
              "choices": ["신경이완제악성증후군", "저혈당 쇼크", "알코올 금단", "세로토닌증후군", "갑상선기능저하증"],
              "answer": 3,
              "explanation": "SSRI와 MAOI·트립탄·일부 진통제를 함께 쓰면 세로토닌 과다로 근경직·고열·자율신경 불안정(발한·빈맥)이 나타나는 세로토닌증후군이 생길 수 있습니다. 원인 약을 중단하고 즉시 보고합니다.",
              "tip": "세로토닌증후군 = SSRI + MAOI 등 → 근경직·고열·발한"
            },
            {
              "id": "rn-r3-22",
              "subject": "간호관리학",
              "topic": "폐쇄루프 의사소통",
              "type": "mcq",
              "stem": "수술실에서 구두 처방을 받을 때 오류를 줄이는 방법으로 가장 옳은 것은?",
              "choices": [
                "기억에 의존해 나중에 적는다",
                "고개만 끄덕여 확인한다",
                "처방을 그대로 따라 읽어(되받아 말하기) 확인한 뒤 기록한다",
                "전달자에게 다시 확인하지 않는다",
                "구두 처방은 모두 무시한다"
              ],
              "answer": 2,
              "explanation": "구두 처방은 폐쇄루프 의사소통(되받아 말하기)으로 정확성을 확인하고, 가능한 한 빨리 전자 처방으로 전환합니다. 확인 없는 구두 처방은 투약 오류의 주요 원인입니다.",
              "tip": "구두 처방 = 되받아 말하기 + 즉시 기록"
            },
            {
              "id": "rn-r3-23",
              "subject": "간호관리학",
              "topic": "간호사 배치",
              "type": "mcq",
              "stem": "수간호사가 근무별로 환자를 배정할 때 가장 먼저 고려할 기준은?",
              "choices": ["환자의 중증도와 간호 요구도", "환자가 입원한 순서", "병실 번호 순서", "환자의 나이 순서", "보호자가 요청한 순서"],
              "answer": 0,
              "explanation": "환자 배정은 중증도·간호 요구도·간호사의 역량을 함께 고려해 안전을 확보하는 것이 우선입니다. 입원 순서나 병실 번호 같은 행정적 기준은 우선순위가 아닙니다.",
              "tip": "환자 배정 = 중증도 + 간호요구도 + 간호사 역량"
            },
            {
              "id": "rn-r3-24",
              "subject": "간호관리학",
              "topic": "손위생 질향상",
              "type": "mcq",
              "stem": "병동의 손위생 수행률을 높이기 위한 질 향상 활동으로 가장 옳은 것은?",
              "choices": [
                "교육만 하고 측정은 하지 않는다",
                "직접 관찰로 수행률을 측정하고 결과를 피드백한 뒤 교육한다",
                "수행률이 낮은 직원을 즉시 해고한다",
                "손위생 제품을 모두 치운다",
                "연 1회 설문만으로 평가한다"
              ],
              "answer": 1,
              "explanation": "질 향상은 측정 가능한 지표를 정해 현재 수준을 확인하고, 결과를 피드백하며 교육·환경 개선을 반복하는 순환 과정입니다. 직접 관찰이 가장 신뢰도 높은 측정 방법입니다.",
              "tip": "QI = 측정 → 피드백 → 교육 → 재측정"
            },
            {
              "id": "rn-r3-25",
              "subject": "기본간호학",
              "topic": "수혈 시작",
              "type": "mcq",
              "stem": "농축적혈구 수혈을 준비하는 간호사가 옳게 시행한 것은?",
              "choices": [
                "포도당액에 적혈구를 섞어 투여한다",
                "수혈 세트에 다른 약물을 함께 넣는다",
                "수혈 전 환자 확인은 한 사람이 한다",
                "0.9% 생리식염수로 수혈 세트를 연결하고 다른 약물과 섞지 않는다",
                "수혈 속도를 처음부터 최대로 올린다"
              ],
              "answer": 3,
              "explanation": "수혈은 0.9% 생리식염수와 함께 투여하며, 포도당이나 칼슘 함유 수액은 용혈·응고를 일으켜 섞지 않습니다. 시작 전 두 사람이 환자·혈액 정보를 확인하고 처음 15분은 천천히 주입합니다.",
              "tip": "수혈 = 생리식염수만 · 두 사람 확인 · 첫 15분 천천히"
            },
            {
              "id": "rn-r3-26",
              "subject": "기본간호학",
              "topic": "기관절개 흡인",
              "type": "mcq",
              "stem": "기관절개관을 가진 대상자의 분비물 흡인 간호로 옳은 것은?",
              "choices": [
                "흡인 전 100% 산소로 산소화하고 한 번에 10~15초 이내로 흡인한다",
                "한 번에 1분 이상 계속 흡인한다",
                "흡인 전 산소화는 하지 않는다",
                "흡인 카테터를 재사용한다",
                "흡인 중에는 산소를 끄고 한다"
              ],
              "answer": 0,
              "explanation": "흡인은 저산소혈증과 부정맥을 유발할 수 있어 전후 산소화가 필요하고, 한 번에 10~15초를 넘기지 않습니다. 무균적으로 시행하고 분비물 양상·SpO2를 관찰합니다.",
              "tip": "흡인 = 산소화 → 10~15초 이내 · 무균"
            },
            {
              "id": "rn-r3-27",
              "subject": "기본간호학",
              "topic": "산소 기구 선택",
              "type": "mcq",
              "stem": "만성 폐쇄성 폐질환 대상자에게 정확한 산소 농도(28%)를 일정하게 공급해야 한다. 가장 적절한 기구는?",
              "diagram": `<svg viewBox="0 0 320 140" role="img" aria-label="산소 공급 기구">
  <rect x="0" y="0" width="320" height="140" rx="12" fill="#ffffff"/>
<circle cx="52" cy="52" r="14" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.4"/>
<path d="M52 66 V100" stroke="#fbeae0" stroke-width="20" stroke-linecap="round"/>
<path d="M52 40 L74 56 L52 72 L30 56 Z" fill="#eaf7fb" stroke="#4f7fae" stroke-width="1.6"/>
<circle cx="52" cy="56" r="4" fill="#1fc8a9"/>
<text x="142" y="48" font-size="9" fill="#74899c" font-family="sans-serif">벤츄리 마스크</text>
<text x="142" y="66" font-size="9" font-weight="700" fill="#0e2740" font-family="sans-serif">24–50% (fixed)</text>
<text x="30" y="128" font-size="8.5" fill="#74899c" font-family="sans-serif">산소 공급 기구</text>
</svg>`,
              "diagramCaption": "벤츄리 마스크 — 색깔 부품으로 산소 농도를 24~50% 사이에서 고정합니다.",
              "choices": ["비강 캐뉼라", "단순 안면 마스크", "벤츄리 마스크", "산소 텐트 없이 실내 공기", "비재호흡 마스크"],
              "answer": 2,
              "explanation": "벤츄리 마스크는 특정 농도(24~50%)를 정확히 고정해 공급할 수 있습니다. 비강 캐뉼라는 1~6L/분에서 24~44%로 농도가 불확실하고, 단순 안면 마스크는 40~60%입니다.",
              "tip": "정확한 농도 = 벤츄리 마스크(24~50%)"
            },
            {
              "id": "rn-r3-28",
              "subject": "기본간호학",
              "topic": "냉요법",
              "type": "mcq",
              "stem": "발목 염좌로 온 20세 남자에게 냉찜질을 적용하려 한다. 옳은 방법은?",
              "choices": [
                "한 번에 2시간 이상 계속 적용한다",
                "한 번에 20~30분 적용하고 1시간 이상 쉬며 피부색을 확인한다",
                "피부가 하얗게 변해도 계속한다",
                "감각이 없는 부위에 그대로 적용한다",
                "얼음을 직접 맨살에 오래 대고 있는다"
              ],
              "answer": 1,
              "explanation": "냉요법은 20~30분 적용 후 1시간 이상 휴식해 조직 손상을 막고, 피부색·감각을 확인합니다. 감각 저하·말초혈관질환 부위에는 적용하지 않으며 얼음은 천으로 싸서 댑니다.",
              "tip": "냉요법 = 20~30분 + 1시간 휴식 + 피부 확인"
            },
            {
              "id": "rn-r3-29",
              "subject": "보건의약관계법규",
              "topic": "응급환자 거부",
              "type": "mcq",
              "stem": "응급의료에 관한 법률에 따른 응급의료 종사자의 의무로 옳은 것은?",
              "choices": [
                "환자가 돈이 없으면 진료를 거부할 수 있다",
                "보호자가 없으면 응급처치를 하지 않는다",
                "다른 병원으로 무조건 먼저 보낸다",
                "응급환자는 야간에만 진료한다",
                "응급환자가 생명의 위험이 있으면 이유 없이 진료를 거부하거나 전원을 지연할 수 없다"
              ],
              "answer": 4,
              "explanation": "응급의료에 관한 법률은 응급환자의 생명과 건강을 보호하기 위해 응급의료 종사자가 정당한 이유 없이 진료를 거부하거나 전원을 지연하는 것을 금지합니다.",
              "tip": "응급환자 = 정당한 이유 없는 거부·전원 지연 금지"
            },
            {
              "id": "rn-r3-30",
              "subject": "보건의약관계법규",
              "topic": "개인정보 보호",
              "type": "mcq",
              "stem": "의료기관에서 환자의 개인정보를 다루는 방법으로 옳은 것은?",
              "choices": [
                "진료 목적에 필요한 최소한의 정보만 수집하고 목적 외로 이용하지 않는다",
                "친구에게 환자 병명을 알려 준다",
                "SNS에 환자 사진을 올린다",
                "목적과 무관한 정보를 모두 수집한다",
                "동의 없이 연구에 사용해도 된다"
              ],
              "answer": 0,
              "explanation": "개인정보 보호법과 의료법에 따라 진료 목적에 필요한 최소 정보만 수집하고, 목적 외 이용·제3자 제공은 환자 동의나 법적 근거가 있어야 합니다. 환자 사진·병명을 SNS에 올리는 것은 위법입니다.",
              "tip": "개인정보 = 최소 수집 · 목적 외 이용 금지"
            }
          ],
          "storeKey": "rn-r3"
        },
        {
          "id": "rn-r4",
          "label": "4회차",
          "name": "4회차 · 응급·법규",
          "desc": "COPD 악화, 골격견인, 화상 수액 계산, 산후정신증, 아동학대 신고까지 실전형으로 구성했습니다.",
          "estimateMin": 35,
          "questions": [
            {
              "id": "rn-r4-01",
              "subject": "성인간호학",
              "topic": "COPD 급성악화",
              "type": "mcq",
              "stem": "COPD로 입원한 68세 남자가 가래가 늘고 졸려 한다. 검사 결과는 그림과 같다. 가장 적절한 중재는?",
              "diagram": `<svg viewBox="0 0 320 172" role="img" aria-label="동맥혈가스분석(ABGA)">
  <rect x="0" y="0" width="320" height="172" rx="12" fill="#ffffff"/>
<text x="16" y="22" font-size="10.5" font-weight="700" fill="#0e2740" font-family="sans-serif">동맥혈가스분석(ABGA)</text>
<path d="M12 30 H308" stroke="#dfe9f2" stroke-width="1"/>
<text x="18" y="46" font-size="9.5" fill="#74899c" font-family="sans-serif">pH (7.35–7.45)</text>
<text x="214" y="46" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">7.32</text>
<path d="M16 55 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="70" font-size="9.5" fill="#74899c" font-family="sans-serif">PaCO₂ (35–45 mmHg)</text>
<text x="214" y="70" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">58</text>
<path d="M16 79 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="94" font-size="9.5" fill="#74899c" font-family="sans-serif">HCO₃⁻ (22–26 mEq/L)</text>
<text x="214" y="94" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">28</text>
<path d="M16 103 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="118" font-size="9.5" fill="#74899c" font-family="sans-serif">PaO₂ (80–100 mmHg)</text>
<text x="214" y="118" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">55</text>
<path d="M16 127 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="142" font-size="9.5" fill="#74899c" font-family="sans-serif">SaO₂ (95–100%)</text>
<text x="214" y="142" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">86%</text>
<text x="18" y="158" font-size="8.5" fill="#74899c" font-family="sans-serif">호흡수 26회/분, 졸림이 있고 손끝이 따뜻하다.</text>
</svg>`,
              "diagramCaption": "이산화탄소 축적과 산증 — 만성 폐쇄성 폐질환의 급성 악화 소견입니다.",
              "choices": [
                "고유량 산소를 10L/분으로 올린다",
                "중탄산나트륨을 바로 정맥 투여한다",
                "진정제를 주어 호흡을 편하게 한다",
                "산소를 모두 끄고 경과를 관찰한다",
                "기관지확장제와 처방된 스테로이드를 주고 비침습적 환기(NIV)를 준비한다"
              ],
              "answer": 4,
              "explanation": "COPD 급성악화에서 이산화탄소가 축적되어 호흡성 산증이 생기면 환기 개선이 핵심입니다. 기관지확장제·스테로이드, 저유량 산소(SpO2 88~92%), NIV 적용을 준비합니다. 고유량 산소와 진정제는 환기를 더 억제할 수 있습니다.",
              "tip": "COPD 악화 = 기관지확장제 + 저유량 O₂ + NIV"
            },
            {
              "id": "rn-r4-02",
              "subject": "성인간호학",
              "topic": "골격견인 간호",
              "type": "mcq",
              "stem": "대퇴골 골절로 골격견인을 시작한 30세 남자의 간호로 옳은 것은?",
              "diagram": `<svg viewBox="0 0 320 150" role="img" aria-label="골격 견인 장치">
  <rect x="0" y="0" width="320" height="150" rx="12" fill="#ffffff"/>
<rect x="26" y="32" width="238" height="86" rx="10" fill="#fbfdff" stroke="#d6e2ec" stroke-width="1.6"/>
<path d="M40 118 V128 M250 118 V128" stroke="#c9d6e2" stroke-width="3"/>
<circle cx="58" cy="76" r="11" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.4"/>
<path d="M70 78 H126" stroke="#fbeae0" stroke-width="18" stroke-linecap="round"/>
<path d="M126 80 L236 90" stroke="#fbeae0" stroke-width="13" stroke-linecap="round"/>
<path d="M238 90 L282 74" stroke="#0e2740" stroke-width="2"/>
<circle cx="282" cy="74" r="6" fill="#ffffff" stroke="#0e2740" stroke-width="2"/>
<path d="M282 80 V104" stroke="#0e2740" stroke-width="2"/>
<rect x="268" y="104" width="30" height="22" rx="4" fill="#f2f5f8" stroke="#0e2740" stroke-width="1.8"/>
<text x="283" y="119" font-size="7.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">5 kg</text>
<path d="M264 34 V104" stroke="#c9d6e2" stroke-width="2" stroke-dasharray="3 3"/>
<text x="26" y="142" font-size="9" fill="#74899c" font-family="sans-serif">골격견인 — 추는 바닥에 닿지 않고 줄은 일직선</text>
</svg>`,
              "diagramCaption": "골격견인 — 추가 바닥에 닿지 않게 매달려 있고 줄이 팽팽하게 유지됩니다.",
              "choices": [
                "추를 침대 위에 올려 둔다",
                "추가 바닥에 닿지 않게 매달린 상태를 유지하고 매듭을 확인한다",
                "견인줄이 느슨해지면 그대로 둔다",
                "몸을 옆으로 돌려 눕게 한다",
                "견인 부위를 자주 마사지한다"
              ],
              "answer": 1,
              "explanation": "골격견인은 일정한 힘이 계속 유지되어야 하므로 추가 바닥에 닿거나 침대에 걸리지 않게 하고, 줄·매듭·도르래를 매 근무 확인합니다. 체위 변경 시에는 견인 축을 유지합니다.",
              "tip": "견인 = 추는 항상 매달린 상태 · 축 유지"
            },
            {
              "id": "rn-r4-03",
              "subject": "성인간호학",
              "topic": "파킨슨병",
              "type": "mcq",
              "stem": "파킨슨병으로 레보도파를 복용하는 72세 남자의 간호로 가장 옳은 것은?",
              "choices": [
                "증상이 좋아지면 약을 임의로 끊게 한다",
                "단백질이 많은 식사를 약과 함께 준다",
                "침대에만 있게 하고 보행을 금한다",
                "약 복용 시간을 지키게 하고 기립성 저혈압과 낙상을 예방한다",
                "변비 예방은 필요 없다"
              ],
              "answer": 3,
              "explanation": "레보도파는 복용 시간이 흔들리면 증상이 급격히 나빠지므로 정해진 시간에 투여합니다. 기립성 저혈압·낙상·변비·연하곤란이 흔하므로 안전과 배변 관리가 중요합니다.",
              "tip": "파킨슨 = 약 시간 엄수 + 낙상·변비 관리"
            },
            {
              "id": "rn-r4-04",
              "subject": "성인간호학",
              "topic": "페니토인 투여",
              "type": "mcq",
              "stem": "뇌전증으로 페니토인을 정맥 투여해야 한다. 옳은 방법은?",
              "choices": [
                "생리식염수로 희석해 천천히 주입하고 심전도와 혈압을 감시한다",
                "포도당액에 섞어 빠르게 주입한다",
                "근육으로 깊게 주사한다",
                "맥박이 빨라져도 그대로 주입한다",
                "혀밑으로 투여한다"
              ],
              "answer": 0,
              "explanation": "페니토인은 생리식염수에만 희석하고(포도당액에서는 침전) 50mg/분 이하로 천천히 주입하며 심전도·혈압을 감시합니다. 급속 투여는 저혈압·부정맥을 일으킵니다.",
              "tip": "페니토인 = 생리식염수 희석 · 천천히 · ECG 감시"
            },
            {
              "id": "rn-r4-05",
              "subject": "성인간호학",
              "topic": "HIV 감염",
              "type": "mcq",
              "stem": "HIV 감염으로 외래를 다니는 35세 남자의 CD4 수치가 180/µL이다. 간호로 가장 옳은 것은?",
              "choices": [
                "격리를 해제하고 아무 제한 없이 지내게 한다",
                "CD4가 낮아도 예방접종은 모두 생백신으로 맞힌다",
                "기회감염 예방과 표준주의, 감염 신호 교육을 제공한다",
                "음식은 익히지 않은 것을 권한다",
                "약은 증상이 생길 때만 복용하게 한다"
              ],
              "answer": 2,
              "explanation": "CD4가 200/µL 미만이면 폐렴구균 폐렴·주폐포자충 등 기회감염 위험이 커집니다. 표준주의를 지키고 예방접종(생백신은 피함)과 감염 신호, 항레트로바이러스제 복용 순응도를 교육합니다.",
              "tip": "HIV CD4<200 = 기회감염 예방 · 생백신 금지"
            },
            {
              "id": "rn-r4-06",
              "subject": "성인간호학",
              "topic": "화상 수액 계산",
              "type": "mcq",
              "stem": "체중 70kg 남자가 몸통 앞면과 오른팔에 2도 화상을 입어 그림의 9의 법칙으로 27%가 계산되었다. Parkland 공식(4mL×체중×화상면적%)을 적용할 때 첫 8시간에 주입할 수액량은?",
              "diagram": `<svg viewBox="0 0 320 176" role="img" aria-label="화상 9의 법칙 도식">
  <rect x="0" y="0" width="320" height="176" rx="12" fill="#ffffff"/>
<circle cx="84" cy="34" r="13" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.4"/>
<rect x="67" y="49" width="34" height="52" rx="8" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="52" y="51" width="12" height="48" rx="6" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="104" y="51" width="12" height="48" rx="6" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="68" y="103" width="14" height="54" rx="7" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="86" y="103" width="14" height="54" rx="7" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<circle cx="236" cy="34" r="13" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.4"/>
<rect x="219" y="49" width="34" height="52" rx="8" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="204" y="51" width="12" height="48" rx="6" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="256" y="51" width="12" height="48" rx="6" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="220" y="103" width="14" height="54" rx="7" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="238" y="103" width="14" height="54" rx="7" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<text x="84" y="38" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="84" y="80" font-size="9.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="58" y="80" font-size="8" fill="#74899c" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="110" y="80" font-size="8" fill="#74899c" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="74" y="134" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="94" y="134" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="84" y="171" font-size="9" fill="#74899c" text-anchor="middle" font-family="sans-serif">앞면</text>
<text x="236" y="38" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="236" y="80" font-size="9.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="210" y="80" font-size="8" fill="#74899c" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="262" y="80" font-size="8" fill="#74899c" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="226" y="134" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="246" y="134" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="236" y="171" font-size="9" fill="#74899c" text-anchor="middle" font-family="sans-serif">뒷면</text>
</svg>`,
              "diagramCaption": "성인 9의 법칙 — 머리 9%, 몸통 앞 18%·뒤 18%, 팔 각 9%, 다리 각 18%.",
              "choices": ["7,560mL", "3,780mL", "1,890mL", "2,700mL", "5,400mL"],
              "answer": 1,
              "explanation": "Parkland 공식은 4mL×체중(kg)×화상면적(%)로 24시간 총량을 구합니다. 4×70×27=7,560mL이고, 이 중 절반인 3,780mL를 첫 8시간에, 나머지 절반을 다음 16시간에 주입합니다.",
              "tip": "Parkland = 4mL×kg×% → 24h 총량, 첫 8시간에 절반"
            },
            {
              "id": "rn-r4-07",
              "subject": "모성간호학",
              "topic": "HELLP 증후군",
              "type": "mcq",
              "stem": "임신 35주 임신부가 오른쪽 윗배 통증과 두통을 호소한다. 혈소판 78,000/µL, AST 220U/L, LDH 상승, 혈압 168/110mmHg이다. 가장 적절한 간호는?",
              "choices": [
                "진통제를 주고 퇴원시킨다",
                "혈압이 정상이므로 경과만 본다",
                "수분을 제한하고 금식만 유지한다",
                "태아가 움직이므로 2주 뒤 외래로 보낸다",
                "즉시 의사에게 보고하고 분만 준비와 혈액제제 준비를 한다"
              ],
              "answer": 4,
              "explanation": "HELLP 증후군은 용혈(H), 간효소 상승(EL), 혈소판 감소(LP)로 구성되며 모체·태아에 치명적입니다. 즉시 보고하고 분만 시기 결정, 혈압 조절, 혈소판·혈액제제 준비, 경련 예방을 진행합니다.",
              "tip": "HELLP = 용혈 + 간효소↑ + 혈소판↓ → 즉시 분만 준비"
            },
            {
              "id": "rn-r4-08",
              "subject": "모성간호학",
              "topic": "산후정신증",
              "type": "mcq",
              "stem": "분만 5일 된 산모가 '아이가 나를 해치러 온다'고 말하며 잠을 못 자고 말이 빨라졌다. 가장 적절한 간호는?",
              "choices": [
                "정신과 응급으로 보고하고 모체와 영아의 안전을 확보한다",
                "산후우울증이므로 2주 뒤 외래로 보낸다",
                "영아와 단둘이 있게 하고 관찰한다",
                "수유 문제로 보고 수유만 교육한다",
                "증상이 가라앉을 때까지 기다린다"
              ],
              "answer": 0,
              "explanation": "산후정신증은 분만 후 2주 내에 망상·환각·혼돈으로 나타나는 정신과 응급으로, 자해와 영아 살해 위험이 있습니다. 즉시 정신과 협진과 입원, 모체·영아 안전 확보가 필요합니다.",
              "tip": "산후정신증 = 정신과 응급 · 모체·영아 안전"
            },
            {
              "id": "rn-r4-09",
              "subject": "모성간호학",
              "topic": "태아순환",
              "type": "mcq",
              "stem": "태아 순환에서 산소가 풍부한 제대정맥 혈액이 가는 경로로 옳은 것은?",
              "choices": [
                "제대정맥 → 폐 → 좌심방 → 대동맥",
                "제대동맥 → 간 → 상대정맥 → 우심실",
                "제대정맥 → 위 → 상대정맥 → 좌심방",
                "제대정맥 → 간 → 하대정맥 → 우심방",
                "제대동맥 → 폐동맥 → 폐정맥"
              ],
              "answer": 3,
              "explanation": "제대정맥의 산소가 풍부한 혈액은 간을 지나 하대정맥으로 들어가 우심방에 도달하고, 난원공과 동맥관을 통해 좌심방·대동맥으로 우회합니다. 폐는 태아에서 거의 환기하지 않습니다.",
              "tip": "태아순환 = 제대정맥 → 간 → 하대정맥 → 우심방(난원공 우회)"
            },
            {
              "id": "rn-r4-10",
              "subject": "모성간호학",
              "topic": "경구피임제",
              "type": "mcq",
              "stem": "경구피임제를 처음 시작하려는 25세 여성에게 옳은 복용법을 교육한 것은?",
              "choices": [
                "생리 중간에 시작해 아무 때나 먹는다",
                "생리 시작 첫날부터 매일 같은 시간에 복용한다",
                "두 알씩 격일로 먹는다",
                "월경이 끝난 뒤 한 번만 먹는다",
                "임신 중에도 계속 먹는다"
              ],
              "answer": 1,
              "explanation": "복합 경구피임제는 생리 첫날부터 매일 같은 시간에 복용하며, 한 알을 잊으면 가능한 빨리 먹고 다음 알은 정해진 시간에 먹습니다. 흡연과 혈전 위험, 임신 중 금기를 함께 교육합니다.",
              "tip": "경구피임제 = 생리 첫날부터 매일 같은 시간"
            },
            {
              "id": "rn-r4-11",
              "subject": "아동간호학",
              "topic": "중이염",
              "type": "mcq",
              "stem": "5세 아동이 귀를 잡아당기며 울고 체온 38.5℃이다. 급성 중이염으로 진단되었다. 간호로 가장 옳은 것은?",
              "choices": [
                "귀에 물을 넣어 씻어 준다",
                "항생제 없이 1주일 기다린다",
                "처방된 항생제와 진통제를 투여하고 귀를 따뜻하게 해 준다",
                "고개를 아래로 숙이게 한다",
                "수영을 하도록 권한다"
              ],
              "answer": 2,
              "explanation": "급성 중이염은 항생제와 진통·해열로 통증을 조절하고, 귀를 따뜻하게 해 주면 통증이 줄어듭니다. 귀에 물이 들어가지 않게 하고, 고름·청력 저하·고열 지속 시 재평가합니다.",
              "tip": "중이염 = 항생제 + 진통 + 귀 보온"
            },
            {
              "id": "rn-r4-12",
              "subject": "아동간호학",
              "topic": "선천성 갑상선기능저하",
              "type": "mcq",
              "stem": "신생아 선별검사에서 선천성 갑상선기능저하증이 의심된다. 간호사의 설명으로 옳은 것은?",
              "choices": [
                "6세까지 기다렸다가 치료한다",
                "성장에 영향이 없으므로 치료하지 않는다",
                "요오드를 과량 투여하면 완치된다",
                "치료는 증상이 생길 때만 한다",
                "치료를 늦으면 지능 저하가 생기므로 빨리 확진하고 레보티록신을 시작한다"
              ],
              "answer": 4,
              "explanation": "선천성 갑상선기능저하증은 신생아기에 치료하지 않으면 영구적인 지능 저하와 성장 장애가 생깁니다. 선별검사 후 확진 즉시 레보티록신을 시작하고 성장·발달을 추적합니다.",
              "tip": "선천성 갑상선기능저하 = 조기 레보티록신, 늦으면 지능 저하"
            },
            {
              "id": "rn-r4-13",
              "subject": "아동간호학",
              "topic": "영아 철분",
              "type": "mcq",
              "stem": "생후 8개월 영아의 영양 상담으로 가장 옳은 것은?",
              "choices": [
                "철분이 강화된 이유식과 고기·달걀노른자를 제공한다",
                "모유만 계속 먹이고 이유식은 18개월까지 미룬다",
                "우유만 하루 1L 이상 먹인다",
                "철분은 필요 없으므로 신경 쓰지 않는다",
                "꿀을 매일 먹여 철분을 보충한다"
              ],
              "answer": 0,
              "explanation": "생후 6개월 이후에는 모유의 철분이 부족해 철분 강화 이유식과 고기·달걀노른자 등 고철분 식품이 필요합니다. 돌 전에는 꿀(보툴리누스 위험)과 과량의 우유를 피합니다.",
              "tip": "6개월 이후 = 철분 강화 이유식, 꿀 금지"
            },
            {
              "id": "rn-r4-14",
              "subject": "아동간호학",
              "topic": "소아 두부손상",
              "type": "mcq",
              "stem": "머리를 부딪힌 8개월 영아가 구토를 두 번 하고 졸려 보인다. 간호로 가장 옳은 것은?",
              "choices": [
                "재워서 4시간 뒤 깨워 본다",
                "머리를 아래로 두고 눕힌다",
                "진통제를 먹이고 귀가시킨다",
                "즉시 의사에게 보고하고 의식·동공·천문을 관찰한다",
                "목을 세게 흔들어 반응을 본다"
              ],
              "answer": 3,
              "explanation": "영아 두부손상에서 구토·졸림·천문 팽융은 두개내압 상승 신호입니다. 즉시 보고하고 의식·동공·활력징후를 관찰하며, 경추 손상 가능성이 있으면 목을 고정합니다. 재우거나 흔드는 것은 위험합니다.",
              "tip": "소아 두부손상 = 구토·졸림·천문 팽융 → 즉시 보고"
            },
            {
              "id": "rn-r4-15",
              "subject": "지역사회간호학",
              "topic": "감염병 역학조사",
              "type": "mcq",
              "stem": "보건소에서 결핵 환자가 발생했을 때 역학조사로 가장 먼저 할 일은?",
              "choices": [
                "환자를 즉시 퇴원시킨다",
                "접촉자를 파악해 검진과 예방적 치료 대상을 정한다",
                "접촉자에게 예방접종만 권한다",
                "발생 사실을 숨긴다",
                "환자의 직장을 폐쇄한다"
              ],
              "answer": 1,
              "explanation": "역학조사는 발생원과 전파 경로를 파악해 접촉자를 추적·검진하고 예방적 치료를 제공하는 것이 핵심입니다. 결핵은 호흡기 격리와 치료 순응도 관리가 함께 이루어집니다.",
              "tip": "역학조사 = 접촉자 파악 → 검진 → 예방적 치료"
            },
            {
              "id": "rn-r4-16",
              "subject": "지역사회간호학",
              "topic": "재난 중증도 분류",
              "type": "mcq",
              "stem": "대량 사상자가 발생한 재난 현장에서 간호사가 가장 먼저 할 일은?",
              "choices": [
                "모든 환자를 한 곳에 모아 순서대로 치료한다",
                "가벼운 부상자부터 먼저 이송한다",
                "중증도 분류(트리아지)를 해 치료 우선순위를 정한다",
                "현장을 떠나 병원에서만 기다린다",
                "이름을 모두 확인한 뒤 치료를 시작한다"
              ],
              "answer": 2,
              "explanation": "재난에서는 한정된 자원으로 최대의 생존자를 구해야 하므로 즉시 중증도 분류(red·yellow·green·black)를 시행해 우선순위를 정합니다. 기도·호흡·순환의 위급도를 기준으로 이송 순서를 결정합니다.",
              "tip": "재난 = 트리아지 먼저, 빨강(즉시) 우선"
            },
            {
              "id": "rn-r4-17",
              "subject": "지역사회간호학",
              "topic": "방문건강관리",
              "type": "mcq",
              "stem": "의료취약지역 독거 만성질환자 가정을 방문한 간호사의 중재로 가장 옳은 것은?",
              "choices": [
                "복약·혈압·혈당 자가관리 교육을 하고 정기 방문 계획을 세운다",
                "약을 모두 끊게 한다",
                "병원 방문만 하도록 하고 교육은 하지 않는다",
                "가족에게만 알리고 환자 교육은 생략한다",
                "한 번 방문으로 관리를 끝낸다"
              ],
              "answer": 0,
              "explanation": "방문건강관리는 대상자의 자가관리 능력을 높이는 것이 목표입니다. 복약·혈압·혈당 관리 교육과 응급 신호 안내, 정기 방문과 지역 자원 연계를 함께 계획합니다.",
              "tip": "방문건강관리 = 자가관리 교육 + 정기 방문 + 자원 연계"
            },
            {
              "id": "rn-r4-18",
              "subject": "정신간호학",
              "topic": "PTSD",
              "type": "mcq",
              "stem": "교통사고 후 외상후스트레스장애로 입원한 30세 여성이 사고 장면을 떠올리며 극심한 불안을 보인다. 간호로 가장 옳은 것은?",
              "choices": [
                "사고 장면을 반복해서 자세히 말하게 한다",
                "불안을 무시하고 활동에 참여시킨다",
                "혼자 두고 약만 주게 한다",
                "안전을 확인하고 지지하며 사고를 강제로 이야기하게 하지 않는다",
                "술을 마시게 해 긴장을 푼다"
              ],
              "answer": 3,
              "explanation": "PTSD에서는 안전과 신뢰를 먼저 세우고, 대상자가 준비될 때 외상 기억을 다룹니다. 강제 노출은 재외상화를 일으킬 수 있어 피하고, 안정화 기법·약물·지지가 우선입니다.",
              "tip": "PTSD = 안전·지지 먼저, 강제 노출 금지"
            },
            {
              "id": "rn-r4-19",
              "subject": "정신간호학",
              "topic": "성폭력 피해자",
              "type": "mcq",
              "stem": "성폭력 피해를 입은 22세 여성이 응급실에 왔다. 간호로 가장 옳은 것은?",
              "choices": [
                "샤워와 옷 갈아입기를 먼저 권한다",
                "동의와 비밀을 지키며 증거가 될 옷과 검체를 보존한다",
                "보호자에게 자세히 설명하고 동의 없이 검사한다",
                "경찰 신고를 강요한다",
                "피해 사실을 병동 게시판에 적는다"
              ],
              "answer": 1,
              "explanation": "성폭력 피해자 간호는 동의와 비밀 유지가 기본입니다. 샤워·배뇨·옷 교체 전에 증거 보존이 필요함을 설명하고, 검체 채취와 예방적 치료(임신·성매개감염)를 안내합니다. 신고는 본인의 결정을 존중합니다.",
              "tip": "성폭력 = 동의·비밀 + 증거 보존 + 선택 존중"
            },
            {
              "id": "rn-r4-20",
              "subject": "정신간호학",
              "topic": "가정폭력",
              "type": "mcq",
              "stem": "가정폭력으로 응급실에 온 35세 여성이 남편이 또 때릴까 봐 두렵다고 한다. 간호로 가장 옳은 것은?",
              "choices": [
                "남편을 불러 화해를 권한다",
                "집으로 돌려보내고 다음에 오라고 한다",
                "폭력 사실을 기록하지 않는다",
                "아이들 앞에서 이야기하도록 한다",
                "안전 계획을 함께 세우고 신고 의무와 보호 절차를 안내한다"
              ],
              "answer": 4,
              "explanation": "가정폭력 피해자에게는 안전 확보가 최우선입니다. 폭력 사실을 기록하고 신고 의무와 보호시설·법적 절차를 안내하며, 안전 계획(대피 장소·연락처·서류)을 함께 세웁니다. 가해자와의 화해 권유는 위험합니다.",
              "tip": "가정폭력 = 안전 계획 + 신고 의무 + 기록"
            },
            {
              "id": "rn-r4-21",
              "subject": "정신간호학",
              "topic": "보호적 격리",
              "type": "mcq",
              "stem": "조현병 대상자가 다른 환자를 때릴 것 같아 보호적 격리를 결정했다. 옳은 간호는?",
              "choices": [
                "이유를 설명하지 않고 장시간 격리한다",
                "격리 중에는 관찰하지 않는다",
                "최소 시간만 격리하고 이유를 설명하며 규칙적으로 관찰한다",
                "억제대를 24시간 그대로 둔다",
                "물과 화장실 이용을 모두 금한다"
              ],
              "answer": 2,
              "explanation": "격리·억제는 최후의 수단으로 최소 시간 적용하고, 이유를 설명하며 활력징후·순환·안전을 규칙적으로 관찰합니다. 기본적 인권(수분·화장실·체온)을 보장하고 가능한 빨리 해제합니다.",
              "tip": "격리 = 최소 시간 + 설명 + 규칙적 관찰"
            },
            {
              "id": "rn-r4-22",
              "subject": "간호관리학",
              "topic": "환자 확인",
              "type": "mcq",
              "stem": "투약 전 환자 확인 방법으로 가장 옳은 것은?",
              "choices": [
                "이름과 생년월일 두 가지 정보로 확인한다",
                "병실 번호만 확인한다",
                "침대 위치만 보고 확인한다",
                "보호자에게 물어본다",
                "환자 얼굴만 기억해 확인한다"
              ],
              "answer": 0,
              "explanation": "환자 확인은 이름과 생년월일(또는 등록번호) 두 가지 이상의 정보로 합니다. 병실·침대 위치는 환자가 바뀔 수 있어 확인 수단이 될 수 없습니다.",
              "tip": "환자 확인 = 두 가지 정보(이름+생년월일)"
            },
            {
              "id": "rn-r4-23",
              "subject": "간호관리학",
              "topic": "재난 대비",
              "type": "mcq",
              "stem": "병동의 재난 대비 활동으로 가장 옳은 것은?",
              "choices": [
                "재난은 예측할 수 없으므로 준비하지 않는다",
                "비상구에 물건을 쌓아 둔다",
                "훈련은 10년에 한 번이면 충분하다",
                "대피 경로와 비상연락체계를 점검하고 모의훈련을 정기적으로 한다",
                "환자 대피는 보호자에게만 맡긴다"
              ],
              "answer": 3,
              "explanation": "재난 대비는 대피 경로 확보, 비상연락체계, 역할 분담, 정기 모의훈련으로 실제 상황에서의 대응 능력을 높입니다. 비상구는 항상 비워 두어야 합니다.",
              "tip": "재난 대비 = 경로·연락체계·모의훈련"
            },
            {
              "id": "rn-r4-24",
              "subject": "간호관리학",
              "topic": "갈등 관리",
              "type": "mcq",
              "stem": "두 간호사가 근무표 때문에 갈등을 겪고 있다. 수간호사의 중재로 가장 옳은 것은?",
              "choices": [
                "한쪽 편을 들어 빠르게 결정한다",
                "양쪽의 입장을 각각 듣고 공동 목표를 기준으로 해결책을 함께 찾는다",
                "갈등을 무시하고 넘어간다",
                "두 사람을 같은 근무에 계속 배치한다",
                "문제를 다른 직원에게만 알린다"
              ],
              "answer": 1,
              "explanation": "갈등 중재는 양측의 입장과 감정을 충분히 듣고, 환자 안전이라는 공동 목표를 기준으로 대안을 함께 마련하는 협상 과정입니다. 편들기나 회피는 갈등을 키웁니다.",
              "tip": "갈등 = 경청 → 공동 목표 → 함께 해결"
            },
            {
              "id": "rn-r4-25",
              "subject": "기본간호학",
              "topic": "중심정맥관 관리",
              "type": "mcq",
              "stem": "중심정맥관을 가진 대상자의 드레싱 교체 시 옳은 간호는?",
              "choices": [
                "비멸균 장갑으로 드레싱을 만진다",
                "카테터를 잡아당겨 위치를 확인한다",
                "드레싱은 2주에 한 번만 교체한다",
                "공기색전 예방은 필요 없다",
                "무균적으로 교체하고 공기색전 예방을 위해 드레싱 중 숨을 참게 한다"
              ],
              "answer": 4,
              "explanation": "중심정맥관은 감염과 공기색전 위험이 커 무균 드레싱을 하고, 드레싱 교체·연결 해제 시 환자에게 Valsalva(숨 참기)를 하게 해 공기 유입을 막습니다. 카테터를 당기지 않습니다.",
              "tip": "중심정맥관 = 무균 드레싱 + 공기색전 예방(Valsalva)"
            },
            {
              "id": "rn-r4-26",
              "subject": "기본간호학",
              "topic": "욕창 3단계",
              "type": "mcq",
              "stem": "천골에 3단계 압력손상(욕창)이 있는 대상자의 상처 간호로 가장 옳은 것은?",
              "choices": [
                "상처를 마르게 하기 위해 공기 중에 오래 노출한다",
                "괴사조직을 그대로 두고 소독만 한다",
                "괴사조직을 제거하고 습윤 드레싱으로 치유 환경을 만든다",
                "압력을 계속 가해 삼출물을 짜낸다",
                "상처 위에 바로 압박 붕대를 감는다"
              ],
              "answer": 2,
              "explanation": "3단계 욕창은 피부 전층이 손상된 상태로, 괴사조직 제거와 적절한 습윤 드레싱, 압력 분산이 필요합니다. 건조시키거나 압력을 가하면 치유가 지연됩니다.",
              "tip": "욕창 3단계 = 괴사조직 제거 + 습윤 드레싱 + 압력 분산"
            },
            {
              "id": "rn-r4-27",
              "subject": "기본간호학",
              "topic": "변비 예방",
              "type": "mcq",
              "stem": "장기간 침상 안정 중인 대상자의 변비 예방 간호로 가장 옳은 것은?",
              "choices": [
                "수분과 섬유소를 충분히 주고 가능한 범위에서 활동을 격려한다",
                "수분을 하루 500mL로 제한한다",
                "식이섬유를 모두 제한한다",
                "매일 관장을 시행한다",
                "배변 욕구를 참게 한다"
              ],
              "answer": 0,
              "explanation": "변비 예방은 수분·식이섬유·활동과 규칙적인 배변 습관이 기본입니다. 배변 욕구를 참으면 변이 단단해지고, 관장은 습관화될 수 있어 먼저 생활 관리를 시행합니다.",
              "tip": "변비 = 수분 + 섬유소 + 활동 + 배변 습관"
            },
            {
              "id": "rn-r4-28",
              "subject": "기본간호학",
              "topic": "투약 5원칙",
              "type": "mcq",
              "stem": "투약의 5원칙(rights)에 포함되지 않는 것은?",
              "choices": ["대상자", "환자의 혈액형", "약물", "용량", "경로"],
              "answer": 1,
              "explanation": "투약 5원칙은 대상자·약물·용량·경로·시간입니다. 최근에는 기록과 이유까지 포함해 7원칙으로 확장하기도 합니다. 혈액형은 투약 원칙이 아닙니다.",
              "tip": "투약 5원칙 = 대상자·약물·용량·경로·시간"
            },
            {
              "id": "rn-r4-29",
              "subject": "보건의약관계법규",
              "topic": "아동학대 신고",
              "type": "mcq",
              "stem": "진료 중 3세 아동에게서 설명이 안 되는 멍과 골절이 발견되어 학대가 의심된다. 간호사의 의무로 옳은 것은?",
              "choices": [
                "보호자에게 먼저 확인하고 신고 여부를 맡긴다",
                "증거가 확실할 때까지 신고하지 않는다",
                "아동을 집으로 돌려보낸다",
                "즉시 아동학대 신고 의무자로서 신고하고 아동의 안전을 확보한다",
                "기록하지 않고 다음 진료 때 본다"
              ],
              "answer": 3,
              "explanation": "아동학대범죄의 처벌 등에 관한 특례법에 따라 의료인 등은 아동학대를 알게 되면 즉시 신고해야 합니다. 신고 의무는 의심 단계에서 발생하며, 아동의 안전 확보와 기록이 우선입니다.",
              "tip": "아동학대 = 의심만으로도 즉시 신고 의무"
            },
            {
              "id": "rn-r4-30",
              "subject": "보건의약관계법규",
              "topic": "면허와 보수교육",
              "type": "mcq",
              "stem": "간호사 면허를 가진 사람이 지켜야 할 사항으로 옳은 것은?",
              "choices": [
                "면허를 다른 사람에게 빌려준다",
                "보수교육은 받지 않아도 된다",
                "면허 신고 없이 계속 근무한다",
                "면허가 정지되어도 진료를 계속한다",
                "보건복지부장관에게 면허를 신고하고 정해진 보수교육을 이수한다"
              ],
              "answer": 4,
              "explanation": "간호사는 의료법에 따라 보건복지부장관에게 면허를 신고하고 보수교육을 정기적으로 이수해야 하며, 면허 대여나 자격 정지 중 진료는 불법입니다.",
              "tip": "면허 = 신고 + 보수교육 이수 · 대여 금지"
            }
          ],
          "storeKey": "rn-r4"
        }
      ]
    },
    {
      "id": "nclex",
      "name": "2027 NCLEX-RN NGN 모의고사",
      "short": "NCLEX-RN",
      "tag": "4회차 · 100문항 · All English",
      "intro": "실제 NCLEX-RN 문장으로 쓴 영어 4회차. 매 회차 SATA(Select all that apply)와 NGN 키워드, 심전도·태아심음 도식이 포함됩니다. 해설과 암기 팁은 한국어로, 핵심 영문 용어를 함께 표기했습니다.",
      "estimateMin": 30,
      "subjects": ["우선순위·ABCDE", "위임·리더십", "약리·해독제", "전해질·ABGA", "응급·감염·안전", "모성·소아"],
      "rounds": [
        {
          "id": "nclex-r1",
          "label": "1회차",
          "name": "1회차 · 기본 종합",
          "desc": "우선순위·위임·약리·전해질·응급·모성소아를 고르게 담은 기본 세트. 기존 25문항을 그대로 이어받습니다.",
          "estimateMin": 30,
          "storeKey": "nclex",
          "questions": [
            {
              "id": "nclex-01",
              "subject": "우선순위·ABCDE",
              "topic": "기도 우선",
              "type": "mcq",
              "keyword": "stridor · airway obstruction · ABCDE",
              "stem": "A nurse is assessing four clients on a medical-surgical unit. Which client should the nurse assess first?",
              "choices": [
                "A client who has inspiratory stridor 30 minutes after extubation",
                "A client who reports incisional pain at 7 on a 0-to-10 scale",
                "A client who has not had a bowel movement for 2 days",
                "A client who reports nausea after eating",
                "A client who is waiting for discharge teaching"
              ],
              "answer": 0,
              "explanation": "Stridor(천명성 들숨 소리)는 상기도 폐색(airway obstruction)의 신호이므로 기도 확보가 가장 먼저입니다. 통증·변비·오심도 중요하지만 ABCDE의 A(airway)보다 앞설 수 없습니다.",
              "tip": "우선순위는 ABCDE — 기도가 막히면 나머지는 의미가 없다"
            },
            {
              "id": "nclex-02",
              "subject": "우선순위·ABCDE",
              "topic": "쇼크 초기",
              "type": "mcq",
              "keyword": "hypovolemic shock · oliguria · tachycardia",
              "stem": "A nurse is caring for a client 6 hours after abdominal surgery. The client's blood pressure is 88/52 mm Hg, heart rate is 124/min, respiratory rate is 24/min, and urine output is 15 mL/hr. The skin is pale and clammy. Which action should the nurse take first?",
              "choices": [
                "Administer a PRN dose of analgesic",
                "Check for bleeding, notify the provider, and prepare for IV fluid replacement",
                "Wait for the next scheduled set of vital signs",
                "Ambulate the client to improve circulation",
                "Start a clear liquid diet"
              ],
              "answer": 1,
              "explanation": "빈맥(tachycardia), 저혈압(hypotension), 소변량 감소(oliguria), 창백하고 축축한 피부는 저혈량성 쇼크(hypovolemic shock)의 초기 신호입니다. 출혈 부위를 확인하고 즉시 보고해 수액·수혈을 준비합니다.",
              "tip": "수술 후 빈맥 + 소변량 감소 = 출혈부터 의심"
            },
            {
              "id": "nclex-03",
              "subject": "위임·리더십",
              "topic": "UAP 위임",
              "type": "mcq",
              "keyword": "delegation · UAP · stable client",
              "stem": "A nurse is delegating tasks to unlicensed assistive personnel (UAP). Which task is appropriate for the nurse to delegate?",
              "choices": [
                "Repositioning and transferring a stable client",
                "Obtaining the first set of vital signs on a client immediately after surgery",
                "Teaching a client to self-administer insulin",
                "Administering IV antibiotics",
                "Performing the initial admission assessment"
              ],
              "answer": 0,
              "explanation": "UAP는 교육과 검증을 받은 기본 간호(체위 변경, 이동, 안정된 대상자의 활력징후·체중 측정)를 수행할 수 있습니다. 사정(assessment)·교육(teaching)·투약(medication)·평가(evaluation)는 RN의 책임입니다.",
              "tip": "위임 불가 = 사정 · 교육 · 평가 · 투약"
            },
            {
              "id": "nclex-04",
              "subject": "위임·리더십",
              "topic": "LPN 위임",
              "type": "mcq",
              "keyword": "LPN scope · stable · assessment",
              "stem": "Which task can the nurse delegate to a licensed practical nurse (LPN)?",
              "choices": [
                "Administering oral medications to a stable client",
                "Initiating a blood transfusion",
                "Providing discharge teaching about self-care",
                "Inserting a central venous catheter",
                "Assessing a client for a first allergic reaction after medication"
              ],
              "answer": 0,
              "explanation": "LPN은 안정된 대상자의 기본 간호와 경구약 투여를 할 수 있습니다. 초기 사정, 교육, IV push, 혈액제제 시작은 RN이 직접 합니다.",
              "tip": "LPN은 안정된 대상자까지, 사정·교육은 RN"
            },
            {
              "id": "nclex-05",
              "subject": "약리·해독제",
              "topic": "ACE 억제제",
              "type": "mcq",
              "keyword": "ACE inhibitor · dry cough · hyperkalemia",
              "stem": "A nurse is teaching a client who is starting enalapril. Which statement by the client indicates an understanding of the teaching?",
              "choices": [
                "\"I will report a persistent dry cough to my provider.\"",
                "\"I should take potassium supplements every day.\"",
                "\"This medication is safe to take during pregnancy.\"",
                "\"I can drive right after my first dose if I do not feel dizzy.\"",
                "\"I should increase my salt intake.\""
              ],
              "answer": 0,
              "explanation": "ACE 억제제(-pril)는 브래디키닌(bradykinin) 증가로 마른기침(dry cough)이 흔하고 칼륨을 올리며(hyperkalemia) 임신 중 금기입니다. 첫 복용 후 기립성 저혈압(orthostatic hypotension)이 생길 수 있습니다.",
              "tip": "-pril = 마른기침 · 고칼륨 · 임신 금기 · 기립성 저혈압"
            },
            {
              "id": "nclex-06",
              "subject": "약리·해독제",
              "topic": "해독제",
              "type": "mcq",
              "keyword": "warfarin · vitamin K · INR",
              "stem": "A client who takes warfarin has an INR of 8.0 and is bleeding from the gums. Which medication should the nurse anticipate administering?",
              "choices": [
                "Vitamin K (phytonadione)",
                "Protamine sulfate",
                "Naloxone",
                "Flumazenil",
                "Acetylcysteine"
              ],
              "answer": 0,
              "explanation": "와파린(warfarin)은 비타민 K 의존 응고인자를 억제하므로 비타민 K로 길항합니다. 헤파린→프로타민, 오피오이드→날록손, 벤조디아제핀→플루마제닐, 아세트아미노펜→N-아세틸시스테인입니다.",
              "tip": "와파린-K, 헤파린-프로타민, 오피오이드-날록손, 벤조-플루마제닐"
            },
            {
              "id": "nclex-07",
              "subject": "전해질·ABGA",
              "topic": "고칼륨",
              "type": "mcq",
              "keyword": "hyperkalemia · peaked T wave · calcium gluconate",
              "stem": "A client has a serum potassium level of 6.9 mEq/L, and the ECG shows peaked T waves. Which intervention should the nurse implement first?",
              "diagram": `<svg viewBox="0 0 320 132" role="img" aria-label="뾰족한 T파가 보이는 심전도">
  <rect x="0" y="0" width="320" height="132" rx="12" fill="#ffffff"/>
  <defs><pattern id="ecg07grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#e8f0f7" stroke-width="1"/></pattern></defs>
  <rect x="10" y="8" width="300" height="100" fill="url(#ecg07grid)" rx="6"/>
  <path d="M10 80 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9 h4 q3 -7 6 0 h3 l2 6 l4 -40 l5 40 l3 -6 h2 l3 -3 l4 -26 l4 26 l3 3 h9" fill="none" stroke="#0e2740" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="16" y="24" font-size="10" fill="#74899c" font-family="sans-serif" font-weight="700">Lead II</text>
  <text x="160" y="124" font-size="9.5" fill="#74899c" text-anchor="middle" font-family="sans-serif">K 6.9 mEq/L · 뾰족하게 솟은 T파</text>
</svg>`,
              "diagramCaption": "Lead II 리듬 스트립 — T파가 뾰족하고 좀게 솟아 있습니다.",
              "choices": [
                "Administer oral sodium polystyrene sulfonate",
                "Administer calcium gluconate IV",
                "Administer insulin with dextrose IV",
                "Prepare the client for hemodialysis",
                "Teach the client about a low-potassium diet"
              ],
              "answer": 1,
              "explanation": "고칼륨(hyperkalemia)으로 심전도 변화(peaked T wave)가 있으면 칼슘 글루코네이트(calcium gluconate)로 심근을 먼저 안정시킵니다. 그다음 인슐린·포도당과 알부테롤로 세포 내 이동을 돕고, 제거제·투석으로 칼륨을 뺍니다.",
              "tip": "고칼륨 + 심전도 변화 = 칼슘 먼저(심근 안정)"
            },
            {
              "id": "nclex-08",
              "subject": "전해질·ABGA",
              "topic": "ABGA 해석",
              "type": "mcq",
              "keyword": "respiratory acidosis · hypoventilation · PaCO2",
              "stem": "A client's arterial blood gas results are pH 7.30, PaCO2 52 mm Hg, HCO3 26 mEq/L, and PaO2 68 mm Hg. Which interpretation is correct?",
              "choices": [
                "Respiratory acidosis",
                "Respiratory alkalosis",
                "Metabolic acidosis",
                "Metabolic alkalosis",
                "Normal blood gas values"
              ],
              "answer": 0,
              "explanation": "pH가 7.35 미만으로 산증(acidosis)이고 PaCO2가 45를 넘어 이산화탄소가 쌓였습니다. HCO3가 26으로 정상인 것은 신장 보상(renal compensation)이 시작되기 전의 급성 호흡성 산증(respiratory acidosis)입니다.",
              "tip": "pH 낮고 CO2 높으면 호흡성 산증(환기 부족)"
            },
            {
              "id": "nclex-09",
              "subject": "전해질·ABGA",
              "topic": "DKA",
              "type": "mcq",
              "keyword": "DKA · metabolic acidosis · Kussmaul",
              "stem": "A client with diabetes mellitus has pH 7.28, PaCO2 28 mm Hg, HCO3 14 mEq/L, blood glucose 480 mg/dL, and positive urine ketones. Which interpretation and priority intervention are correct?",
              "choices": [
                "Metabolic acidosis — administer 0.9% sodium chloride and IV insulin",
                "Respiratory acidosis — administer oxygen",
                "Metabolic alkalosis — treat the vomiting",
                "Respiratory alkalosis — administer a sedative",
                "Normal findings — encourage oral fluids"
              ],
              "answer": 0,
              "explanation": "pH와 HCO3가 모두 낮고 PaCO2가 낮은 것은 대사성 산증(metabolic acidosis)에 대한 호흡성 보상입니다. 케톤산증(ketoacidosis)이므로 수액과 인슐린 정맥 투여가 우선이며 칼륨도 함께 확인합니다.",
              "tip": "HCO3 낮고 CO2 낮으면 대사성 산증 + Kussmaul 호흡"
            },
            {
              "id": "nclex-10",
              "subject": "응급·감염·안전",
              "topic": "아나필락시스",
              "type": "mcq",
              "keyword": "anaphylaxis · epinephrine IM · hypotension",
              "stem": "Five minutes after receiving IV contrast media, a client develops urticaria, wheezing, and a blood pressure of 80/40 mm Hg. Which action should the nurse take first?",
              "choices": [
                "Administer epinephrine IM",
                "Give an oral antihistamine",
                "Administer IV corticosteroids",
                "Apply oxygen and continue to monitor",
                "Prepare the client for the next scan"
              ],
              "answer": 0,
              "explanation": "아나필락시스(anaphylaxis)는 기도 폐색과 쇼크가 동시에 오는 응급상황으로 에피네프린(epinephrine) 근육주사(대퇴 외측광근)가 첫 치료입니다. 항히스타민제·스테로이드는 보조 요법입니다.",
              "tip": "아나필락시스 = 에피네프린 IM이 1순위"
            },
            {
              "id": "nclex-11",
              "subject": "약리·해독제",
              "topic": "인슐린 혼합",
              "type": "mcq",
              "keyword": "regular clear · NPH cloudy · air into NPH first",
              "stem": "A nurse is preparing to mix regular insulin and NPH insulin in one syringe. Which sequence is correct?",
              "choices": [
                "Inject air into the NPH vial, inject air into the regular vial, then withdraw regular insulin first",
                "Withdraw NPH insulin first, then withdraw regular insulin",
                "Mix both insulins and shake the syringe before use",
                "Inject air into the regular vial and omit air into the NPH vial",
                "Withdraw the cloudy NPH insulin first"
              ],
              "answer": 0,
              "explanation": "탁한 NPH에 먼저 공기를 넣어 압력을 만들고, 맑은 Regular부터 뽑아야 NPH가 Regular 쪽으로 섞이지 않습니다. 원칙은 공기는 탁한 쪽 먼저, 주사기는 맑은 쪽 먼저입니다.",
              "tip": "공기 → 탁한 NPH, 주사기 → 맑은 Regular"
            },
            {
              "id": "nclex-12",
              "subject": "응급·감염·안전",
              "topic": "호중구 감소",
              "type": "mcq",
              "keyword": "neutropenic precautions · ANC under 500",
              "stem": "A client who is receiving chemotherapy has an absolute neutrophil count (ANC) of 400/μL. Which instruction should the nurse include in the teaching?",
              "choices": [
                "Avoid raw fruits and vegetables, and eat cooked foods",
                "Keep potted plants in the bedroom",
                "Place fresh flower bouquets in the room",
                "Spend time in crowded indoor areas",
                "Use a daily enema to prevent constipation"
              ],
              "answer": 0,
              "explanation": "ANC가 500 미만이면 감염 위험이 매우 높습니다. 생과일·생채소, 생화, 화분, 사람이 많은 곳을 피하고 손위생(hand hygiene)과 마스크를 지킵니다. 관장·좌약은 점막 손상 위험으로 피합니다.",
              "tip": "ANC 500 미만 = 익힌 음식 · 마스크 · 생화·화분 금지"
            },
            {
              "id": "nclex-13",
              "subject": "약리·해독제",
              "topic": "디곡신",
              "type": "mcq",
              "keyword": "digoxin · apical pulse · bradycardia · toxicity",
              "stem": "Which assessment should the nurse obtain before administering digoxin?",
              "diagram": `<svg viewBox="0 0 320 196" role="img" aria-label="맥박 측정 부위 A~D">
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
              "diagramCaption": "몸에서 맥박을 느낄 수 있는 부위(A~D)를 표시했습니다.",
              "choices": [
                "Apical pulse for 1 full minute",
                "Temperature",
                "Weight",
                "Urine color",
                "Blood glucose"
              ],
              "answer": 0,
              "explanation": "디곡신(digoxin)은 서맥(bradycardia)을 일으키므로 투여 전 1분간 심첨맥박(apical pulse)을 재고 60회/분 미만이면 투여를 보류하고 보고합니다. 구역, 시야 황록색 변화, 혼돈은 독성(toxicity) 신호입니다.",
              "tip": "디곡신 전 = 심첨맥박 1분, 60 미만이면 보류"
            },
            {
              "id": "nclex-14",
              "subject": "응급·감염·안전",
              "topic": "패혈증",
              "type": "sata",
              "keyword": "sepsis · SIRS · hypotension · oliguria",
              "stem": "A nurse is assessing a client for early signs of sepsis. Which findings should the nurse expect? Select all that apply.",
              "choices": [
                "Fever or hypothermia",
                "Tachycardia (heart rate 110/min)",
                "Tachypnea (respiratory rate 24/min)",
                "Hypertension",
                "Altered mental status",
                "Increased urine output"
              ],
              "answer": [0, 1, 2, 4],
              "explanation": "패혈증(sepsis) 초기에는 발열이나 저체온, 빈맥, 빈호흡, 의식 변화가 나타나고 혈압은 오히려 떨어지며 소변량은 줄어듭니다. 저혈압이 뚜렷해지면 패혈성 쇼크(septic shock)로 진행한 것입니다.",
              "tip": "패혈증 = 발열/저체온 · 빈맥 · 빈호흡 · 의식변화"
            },
            {
              "id": "nclex-15",
              "subject": "응급·감염·안전",
              "topic": "저혈당",
              "type": "sata",
              "keyword": "hypoglycemia · 15-15 rule · neuroglycopenia",
              "stem": "Which findings are manifestations of hypoglycemia? Select all that apply.",
              "choices": ["Diaphoresis", "Tremors", "Confusion", "Polyuria", "Excessive thirst", "Blurred vision"],
              "answer": [0, 1, 2, 5],
              "explanation": "저혈당(hypoglycemia)은 교감신경 항진(식은땀, 떨림, 빈맥, 배고픔)과 신경당 감소(혼돈, 시야 흐림, 경련, 의식 소실)로 나타납니다. 의식이 있으면 15g 탄수화물을 주고 15분 뒤 재측정합니다.",
              "tip": "15g 탄수화물 → 15분 뒤 재측정 (15-15 rule)"
            },
            {
              "id": "nclex-16",
              "subject": "우선순위·ABCDE",
              "topic": "대사 응급",
              "type": "mcq",
              "keyword": "DKA · Kussmaul respiration · metabolic acidosis",
              "stem": "A nurse is reviewing four clients. Which client should the nurse assess first?",
              "choices": [
                "A client with diabetic ketoacidosis who has Kussmaul respirations and a blood glucose of 480 mg/dL",
                "A client who reports incisional pain at 6 on a 0-to-10 scale",
                "A client who has not had a bowel movement for 2 days",
                "A client who is waiting for discharge teaching",
                "A client who reports nausea after meals"
              ],
              "answer": 0,
              "explanation": "Kussmaul 호흡은 대사성 산증(metabolic acidosis)에 대한 보상으로, 산증이 심해 환기가 보상하지 못하면 위험합니다. 기도·호흡·순환(ABC)과 생명을 위협하는 대사 이상이 통증·배변·교육보다 먼저입니다.",
              "tip": "우선순위 = ABC + 생명 위협 · Kussmaul은 깊고 빠른 호흡"
            },
            {
              "id": "nclex-17",
              "subject": "위임·리더십",
              "topic": "UAP 위임 SATA",
              "type": "sata",
              "keyword": "delegation · UAP · scope of practice",
              "stem": "A nurse is delegating tasks to unlicensed assistive personnel (UAP). Which tasks are appropriate for the nurse to delegate? Select all that apply.",
              "choices": [
                "Bathing a stable client",
                "Measuring the weight of a stable client",
                "Teaching a client about self-care before discharge",
                "Obtaining the first set of postoperative vital signs",
                "Assisting a stable client with meals",
                "Administering IV antibiotics"
              ],
              "answer": [0, 1, 4],
              "explanation": "UAP는 교육·검증을 받은 기본 간호(목욕, 식사 돕기, 안정된 대상자의 체중·활력징후 측정)를 수행할 수 있습니다. 초기 사정, 교육, 투약, 평가는 RN의 책임입니다.",
              "tip": "위임 불가 = 사정 · 교육 · 투약 · 평가"
            },
            {
              "id": "nclex-18",
              "subject": "약리·해독제",
              "topic": "리튬",
              "type": "mcq",
              "keyword": "lithium · 0.6-1.2 mEq/L · dehydration · toxicity",
              "stem": "A nurse is teaching a client who is taking lithium. Which statement by the client indicates an understanding of the teaching?",
              "choices": [
                "\"I will drink plenty of fluids and keep my salt intake steady.\"",
                "\"I should increase my dose when my mood improves.\"",
                "\"Diuretics will lower my lithium level.\"",
                "\"Lithium is safe to take during pregnancy.\"",
                "\"Nausea and a fine tremor are never signs of toxicity.\""
              ],
              "answer": 0,
              "explanation": "리튬(lithium)은 탈수·저염분·이뇨제·NSAIDs로 농도가 올라 독성(toxicity)이 생깁니다. 충분한 수분과 일정한 염분 섭취가 중요하고, 구역·심한 손 떨림·혼돈·경련은 독성 신호입니다. 치료 범위는 0.6~1.2mEq/L입니다.",
              "tip": "리튬 = 물 충분히 · 염분 일정히 · 0.6~1.2 · 떨림·혼돈은 독성"
            },
            {
              "id": "nclex-19",
              "subject": "약리·해독제",
              "topic": "항결핵제",
              "type": "mcq",
              "keyword": "rifampin · orange body fluids · CYP induction",
              "stem": "A nurse is teaching a client who is starting rifampin. Which statement by the client indicates an understanding of the teaching?",
              "choices": [
                "\"My urine may turn orange.\"",
                "\"Oral contraceptives will be more effective.\"",
                "\"I do not need liver function tests.\"",
                "\"I can stop the medication when I feel better.\"",
                "\"My contact lenses will not change color.\""
              ],
              "answer": 0,
              "explanation": "리팜핀(rifampin)은 소변·눈물·콘택트렌즈를 주황색으로 만들며, 간 효소를 유도(CYP induction)해 경구 피임약 효과를 떨어뜨리고 간독성(hepatotoxicity)을 일으킬 수 있습니다. 결핵약은 임의로 중단하면 내성이 생겨 끝까지 복용해야 합니다.",
              "tip": "리팜핀 = 오렌지색 체액 · 피임약 효과↓ · 간독성 · 끝까지 복용"
            },
            {
              "id": "nclex-20",
              "subject": "전해질·ABGA",
              "topic": "저나트륨",
              "type": "mcq",
              "keyword": "SIADH · hyponatremia · fluid restriction · osmotic demyelination",
              "stem": "A client with SIADH has a serum sodium level of 118 mEq/L and is confused and nauseated. Which nursing action is appropriate?",
              "choices": [
                "Encourage a high fluid intake",
                "Restrict fluids and confirm the rate of hypertonic saline correction with the provider",
                "Infuse 3% saline rapidly to normalize the sodium level immediately",
                "Start a low-sodium diet",
                "Withhold reporting because the client has not had a seizure"
              ],
              "answer": 1,
              "explanation": "SIADH는 수분 저류로 저나트륨(hyponatremia)이 생기므로 수분을 제한(fluid restriction)합니다. 중증 저나트륨은 고장성 식염수(hypertonic saline)로 교정하지만 24시간에 8~10mEq/L 이상 빠르게 올리면 삼투성 탈수초증후군(osmotic demyelination)이 생기므로 천천히 교정합니다.",
              "tip": "SIADH = 수분 제한 · 저나트륨 교정은 천천히(24h 8~10 이내)"
            },
            {
              "id": "nclex-21",
              "subject": "응급·감염·안전",
              "topic": "뇌졸중 tPA",
              "type": "mcq",
              "keyword": "ischemic stroke · tPA · last known well · 4.5 hours",
              "stem": "A client with suspected ischemic stroke arrives in the emergency department. Which information is most important for the nurse to obtain when considering tPA therapy?",
              "choices": [
                "The time the client was last known to be well",
                "Whether the family has arrived at the hospital",
                "The client's blood pressure, which can be checked after tPA is started",
                "Whether the client has eaten, because food increases energy",
                "Whether symptoms have improved, which would allow discharge"
              ],
              "answer": 0,
              "explanation": "tPA는 마지막 정상 상태(last known well) 후 4.5시간 이내에 투여할 수 있어 시간 확인이 가장 중요합니다. 투여 전 혈압 조절과 출혈 위험·혈당 확인이 필요하고 금식 상태를 유지합니다.",
              "tip": "tPA = 마지막 정상 시간 4.5시간 이내 · BP·출혈 확인"
            },
            {
              "id": "nclex-22",
              "subject": "응급·감염·안전",
              "topic": "전기화상",
              "type": "sata",
              "keyword": "electrical burn · ECG monitoring · rhabdomyolysis · myoglobinuria",
              "stem": "A client is admitted after contact with a high-voltage electrical source. Which nursing actions are appropriate in the initial care? Select all that apply.",
              "choices": [
                "Apply cardiac monitoring",
                "Monitor urine output and urine color",
                "Apply ice directly to the burn areas",
                "Assess for cardiac and muscle injury even when the skin burns appear small",
                "Disconnect the power source with wet hands",
                "Prepare to administer IV fluids to promote myoglobin excretion"
              ],
              "answer": [0, 1, 3, 5],
              "explanation": "전기화상(electrical burn)은 피부가 작아 보여도 전류가 지나간 심장·근육에 손상이 생겨 부정맥(dysrhythmia)과 횡문근융해(rhabdomyolysis, 미오글로빈뇨) 위험이 큽니다. 심전도 모니터, 소변량·색 확인, 수액이 필요하며 구조자는 마른 물체로 전원을 차단해야 합니다.",
              "tip": "전기화상 = 심장 모니터 · 미오글로빈뇨 · 작은 상처도 큰 손상"
            },
            {
              "id": "nclex-23",
              "subject": "모성·소아",
              "topic": "황산마그네슘 독성",
              "type": "sata",
              "keyword": "preeclampsia · magnesium sulfate · toxicity · calcium gluconate",
              "stem": "A client with preeclampsia is receiving IV magnesium sulfate. Which findings indicate magnesium toxicity? Select all that apply.",
              "choices": [
                "Loss of deep tendon reflexes",
                "Respiratory rate of 10/min",
                "Urine output of 20 mL/hr",
                "Severe diarrhea",
                "Hypertension",
                "A regular respiratory rate of 20/min"
              ],
              "answer": [0, 1, 2],
              "explanation": "마그네슘 독성(magnesium toxicity)은 심부건 반사(deep tendon reflex) 소실, 호흡 억제(12회/분 미만), 소변량 감소(30mL/hr 미만)로 나타납니다. 투여 전 반사·호흡·소변량을 확인하고 독성 시 칼슘 글루코네이트(calcium gluconate)를 준비합니다.",
              "tip": "MgSO4 = 반사 · 호흡 12↑ · 소변 30mL/h↑ 확인, 해독 칼슘"
            },
            {
              "id": "nclex-24",
              "subject": "모성·소아",
              "topic": "태아 심음",
              "type": "mcq",
              "keyword": "late deceleration · uteroplacental insufficiency · left lateral",
              "stem": "A nurse notes repetitive late decelerations on the fetal monitor during labor. Which action should the nurse take?",
              "diagram": `<svg viewBox="0 0 320 172" role="img" aria-label="태아 심음과 자궁수축 감시 기록">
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
              "diagramCaption": "자궁수축이 정점을 지난 뒤에 태아 심음이 떨어지는 양상이 반복되고 있습니다.",
              "choices": [
                "Place the client supine and instruct her to push",
                "Position the client in the left lateral position, apply oxygen, increase IV fluids, and notify the provider",
                "Increase the oxytocin infusion rate",
                "Auscultate the fetal heart rate every 30 minutes only",
                "Continue to monitor because this is a normal finding"
              ],
              "answer": 1,
              "explanation": "늦은 하강(late deceleration)은 자궁태반 관류 부족(uteroplacental insufficiency)을 뜻합니다. 좌측위(left lateral)로 눕혀 자궁이 대혈관을 누르지 않게 하고, 산소 공급·수액 증가·옥시토신 중단 후 의사에게 보고합니다.",
              "tip": "Late decel = 태반 관류↓ · 좌측위 · 산소 · 수액 · oxytocin 중단"
            },
            {
              "id": "nclex-25",
              "subject": "모성·소아",
              "topic": "팔로사징 발작",
              "type": "mcq",
              "keyword": "Tetralogy of Fallot · knee-chest position · hypercyanotic spell",
              "stem": "An infant with tetralogy of Fallot becomes acutely cyanotic and tachypneic after crying. Which action should the nurse take first?",
              "diagram": `<svg viewBox="0 0 320 142" role="img" aria-label="영아 세 가지 자세 비교">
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
              "diagramCaption": "A는 바로 누운 자세, B는 앉아서 무릎을 가슴 쪽으로 당긴 자세, C는 머리를 낮추고 다리를 높인 자세입니다.",
              "choices": [
                "Hold the infant in an upright position and bring the knees to the chest",
                "Place the infant supine with the arms extended",
                "Feed the infant",
                "Leave the infant alone to observe the episode",
                "Turn off the oxygen and open a window"
              ],
              "answer": 0,
              "explanation": "팔로사징(tetralogy of Fallot)의 저산소 발작(hypercyanotic spell)에는 무릎-가슴 자세(knee-chest position)로 체순환 저항을 높여 폐혈류를 늘립니다. 안아 주며 진정시키고 산소·수액을 주며 의사에게 보고합니다.",
              "tip": "TOF 발작 = 무릎-가슴 자세 · 안아서 진정 · 산소"
            }
          ]
        },
        {
          "id": "nclex-r2",
          "label": "2회차",
          "name": "2회차 · Acute Care",
          "desc": "Sepsis, PE, stroke, digoxin and warfarin, hyperkalemia ECG, C. diff isolation, preeclampsia and fetal monitoring.",
          "estimateMin": 30,
          "questions": [
            {
              "id": "nclex-r2-01",
              "subject": "우선순위·ABCDE",
              "topic": "Sepsis recognition",
              "type": "sata",
              "keyword": "sepsis · lactate · oliguria",
              "stem": "A nurse is assessing a client who was admitted with pneumonia 2 days ago. Which findings should the nurse report to the provider immediately? Select all that apply.",
              "choices": [
                "Blood pressure 86/54 mm Hg",
                "Urine output 20 mL/hr for the past 2 hours",
                "Serum lactate 4 mmol/L",
                "Heart rate 78/min",
                "Bowel sounds hyperactive in all quadrants",
                "Serum glucose 110 mg/dL"
              ],
              "answer": [0, 1, 2],
              "explanation": "저혈압(hypotension), 소변량 감소(oliguria), 젖산 상승(lactate 4 mmol/L)은 폐렴 환자에서 패혈증 쇼크(septic shock)로 진행하는 신호입니다. 심박수 78회, 장음 항진, 혈당 110mg/dL은 즉시 보고할 소견이 아닙니다.",
              "tip": "Sepsis triad = hypotension · oliguria · lactate↑ → 즉시 보고"
            },
            {
              "id": "nclex-r2-02",
              "subject": "우선순위·ABCDE",
              "topic": "Postoperative PE",
              "type": "mcq",
              "keyword": "pulmonary embolism · hypoxemia · postoperative",
              "stem": "A nurse is caring for a client on postoperative day 2 after hip replacement. The client suddenly reports shortness of breath and pleuritic chest pain. SpO₂ is 88% on room air, heart rate 118/min, respiratory rate 30/min. Which action should the nurse take first?",
              "choices": [
                "Apply oxygen, elevate the head of the bed, and notify the provider",
                "Encourage the client to ambulate in the hallway",
                "Administer a PRN opioid for the chest pain",
                "Document the finding and reassess in 1 hour",
                "Place the client in a flat supine position"
              ],
              "answer": 0,
              "explanation": "수술 후 갑작스러운 호흡곤란·흉막성 흉통·저산소증은 폐색전증(pulmonary embolism)을 시사합니다. 산소를 주고 상체를 올리며 즉시 보고하고, 항응고 요법 준비와 활력징후 감시를 시작합니다.",
              "tip": "수술 후 갑작스러운 호흡곤란 + SpO₂↓ = 폐색전증(PE) → 산소·상체 거상·보고"
            },
            {
              "id": "nclex-r2-03",
              "subject": "우선순위·ABCDE",
              "topic": "Acute stroke",
              "type": "mcq",
              "keyword": "stroke · tPA window · last known well",
              "stem": "A client arrives in the emergency department with sudden right-sided facial droop and slurred speech. The last known well time was 45 minutes ago. Which action should the nurse take first?",
              "choices": [
                "Activate the stroke protocol and prepare the client for a CT scan",
                "Give the client aspirin and send the client home",
                "Wait for the provider to finish rounds",
                "Offer the client a glass of water to test swallowing",
                "Start a clear liquid diet"
              ],
              "answer": 0,
              "explanation": "발병 4.5시간 이내 뇌졸중은 정맥 혈전용해제(tPA) 후보가 될 수 있어, 마지막으로 정상이었던 시간(last known well)을 확인하고 즉시 뇌졸중 프로토콜을 가동해 CT로 출혈을 배제합니다. 경구 섭취는 연하검사 전 금합니다.",
              "tip": "Stroke window = LKW 확인 → CT → tPA 후보(4.5h)"
            },
            {
              "id": "nclex-r2-04",
              "subject": "우선순위·ABCDE",
              "topic": "Chest tube disconnection",
              "type": "mcq",
              "keyword": "chest tube · water seal · pneumothorax",
              "stem": "A nurse finds that a client's chest tube has become disconnected from the drainage system. The client is awake and breathing. Which action should the nurse take first?",
              "choices": [
                "Clamp the chest tube for 30 minutes",
                "Reconnect the tube with a sterile dressing and wait",
                "Ask the client to take shallow breaths",
                "Leave the tube open to air and document the event",
                "Place the end of the tubing in sterile water to create a water seal and call for help"
              ],
              "answer": 4,
              "explanation": "흉관이 배액 장치와 분리되면 공기 흡입으로 기흉이 악화될 수 있습니다. 튜브 끝을 멸균 생리식염수에 1~2cm 담가 수봉(water seal)을 만들고 즉시 도움을 요청합니다. 오랜 시간 견자(clamp)는 긴장성 기흉 위험이 있어 피합니다.",
              "tip": "흉관 분리 = 멸균 생리식염수에 담가 water seal + 즉시 도움 요청"
            },
            {
              "id": "nclex-r2-05",
              "subject": "우선순위·ABCDE",
              "topic": "Priority assessment",
              "type": "mcq",
              "keyword": "acute confusion · tachypnea · priority",
              "stem": "A nurse is assigned to four clients. Which client should the nurse assess first?",
              "choices": [
                "A client who reports pain 4/10 after physical therapy",
                "A client with a new onset of confusion and a respiratory rate of 32/min",
                "A client who needs discharge teaching before lunch",
                "A client who has not had a bowel movement for 2 days",
                "A client requesting a snack before dinner"
              ],
              "answer": 1,
              "explanation": "새로 생긴 혼돈(acute confusion)과 호흡수 32회는 저산소증·패혈증·뇌졸중 등 급성 변화를 시사하므로 ABCDE 우선순위에서 가장 먼저 사정합니다. 통증·교육·변비·간식 요구는 즉각적인 생명 위협이 아닙니다.",
              "tip": "새 혼돈 + 빈호흡 = ABCDE상 가장 먼저 사정"
            },
            {
              "id": "nclex-r2-06",
              "subject": "위임·리더십",
              "topic": "Delegation to UAP",
              "type": "sata",
              "keyword": "delegation · UAP · scope of practice",
              "stem": "A nurse is delegating tasks to unlicensed assistive personnel (UAP). Which tasks are appropriate for the nurse to delegate? Select all that apply.",
              "choices": [
                "Measuring vital signs for a client who is stable",
                "Assisting a client with ambulation to the bathroom",
                "Recording intake and output",
                "Performing the initial admission assessment",
                "Teaching a client how to inject insulin",
                "Administering a PRN oral analgesic"
              ],
              "answer": [0, 1, 2],
              "explanation": "안정 환자의 활력징후 측정, 보행 보조, 입출량 기록은 표준화되어 있고 결과 예측이 가능해 UAP에게 위임할 수 있습니다. 초기 사정, 교육, 투약은 간호사의 책임으로 위임할 수 없습니다.",
              "tip": "위임 가능 = 안정 환자 VS·보행·I&O / 사정·교육·투약은 불가"
            },
            {
              "id": "nclex-r2-07",
              "subject": "위임·리더십",
              "topic": "LPN assignment",
              "type": "mcq",
              "keyword": "LPN · assignment · acuity",
              "stem": "A charge nurse is assigning clients to a licensed practical nurse (LPN). Which client is most appropriate for the LPN to care for?",
              "choices": [
                "A client who just returned from surgery with a new chest tube",
                "A client with an acute stroke receiving tPA infusion",
                "A client who is 2 days after an appendectomy with stable vital signs",
                "A client with new-onset seizures awaiting a CT scan",
                "A client admitted with an acute myocardial infarction"
              ],
              "answer": 2,
              "explanation": "LPN은 예측 가능하고 안정된 환자에게 표준화된 간호를 제공할 수 있습니다. 수술 직후, 혈전용해제 투여, 새로 발생한 경련, 급성 심근경색처럼 상태 변화 위험이 큰 환자는 RN이 맡습니다.",
              "tip": "LPN에게는 안정되고 예측 가능한 환자 배정"
            },
            {
              "id": "nclex-r2-08",
              "subject": "위임·리더십",
              "topic": "Assigning a new graduate",
              "type": "mcq",
              "keyword": "new graduate · assignment · supervision",
              "stem": "A charge nurse is making assignments for a nurse who graduated 2 weeks ago. Which client should the charge nurse assign to this nurse?",
              "choices": [
                "A client receiving a blood transfusion for the first time",
                "A client with a new tracheostomy requiring frequent suctioning",
                "A client after a coronary artery bypass graft with chest tubes",
                "A client with COPD who is stable and awaiting discharge",
                "A client with an acute GI bleed and a hemoglobin of 7 g/dL"
              ],
              "answer": 3,
              "explanation": "신규 간호사에게는 예측 가능하고 안정된 환자를 배정하고, 복잡하거나 급성 변화 위험이 큰 환자는 경험 있는 간호사와 짝을 지어 배정합니다. 필요 시 지원 인력을 함께 배치합니다.",
              "tip": "신규 간호사 = 안정되고 예측 가능한 환자"
            },
            {
              "id": "nclex-r2-09",
              "subject": "위임·리더십",
              "topic": "Follow-up on UAP report",
              "type": "mcq",
              "keyword": "delegation · follow-up · hypotension",
              "stem": "Unlicensed assistive personnel (UAP) report to the nurse that a client's blood pressure is 88/50 mm Hg and the client is drowsy. Which action should the nurse take?",
              "choices": [
                "Ask the UAP to recheck the blood pressure in 2 hours",
                "Tell the UAP to give the client a glass of water",
                "Document the report and continue the current assignment",
                "Delegate the assessment to another UAP",
                "Assess the client immediately and notify the provider"
              ],
              "answer": 4,
              "explanation": "UAP가 비정상 소견을 보고하면 간호사가 직접 사정하고 판단해야 합니다. 저혈압과 졸림은 쇼크의 신호일 수 있어 즉시 환자 상태를 확인하고 보고합니다. 위임 후에도 결과 확인은 간호사의 책임입니다.",
              "tip": "UAP의 비정상 보고 → 간호사가 즉시 직접 사정"
            },
            {
              "id": "nclex-r2-10",
              "subject": "약리·해독제",
              "topic": "Digoxin toxicity",
              "type": "mcq",
              "keyword": "digoxin · bradycardia · hold dose",
              "stem": "A nurse is preparing to administer digoxin to a client with heart failure. The apical pulse is 52/min. Which action should the nurse take?",
              "choices": [
                "Withhold the digoxin and notify the provider",
                "Administer the dose and recheck the pulse in 1 hour",
                "Give half of the ordered dose",
                "Administer the dose with a potassium supplement",
                "Encourage the client to walk before giving the dose"
              ],
              "answer": 0,
              "explanation": "디곡신은 심첨맥박이 60회/분 미만이면 투여를 보류하고 보고합니다. 서맥(bradycardia)은 디곡신 독성의 흔한 신호이며, 저칼륨혈증이 있으면 독성이 더 쉽게 나타납니다.",
              "tip": "디곡신(digoxin) = 심첨맥박 60회 미만이면 보류·보고"
            },
            {
              "id": "nclex-r2-11",
              "subject": "약리·해독제",
              "topic": "Warfarin reversal",
              "type": "mcq",
              "keyword": "warfarin · INR · vitamin K",
              "stem": "A client taking warfarin for atrial fibrillation has an INR of 5.5 and bruising on both arms. Which action should the nurse anticipate?",
              "choices": [
                "Administering the next warfarin dose as prescribed",
                "Withholding warfarin and preparing to administer vitamin K",
                "Giving protamine sulfate intravenously",
                "Encouraging the client to eat more leafy green vegetables",
                "Increasing the warfarin dose to stabilize the INR"
              ],
              "answer": 1,
              "explanation": "와파린 치료 범위(대개 INR 2~3)를 크게 넘고 출혈 징후가 있으면 와파린을 중단하고 비타민 K(phytomenadione)를 투여합니다. 프로타민은 헤파린 해독제이며 와파린에는 효과가 없습니다.",
              "tip": "와파린 과다 = 중단 + 비타민 K (프로타민은 헤파린 해독제)"
            },
            {
              "id": "nclex-r2-12",
              "subject": "약리·해독제",
              "topic": "Heparin antidote",
              "type": "mcq",
              "keyword": "heparin · protamine · aPTT",
              "stem": "A client receiving a continuous heparin infusion develops a large hematoma and has a markedly elevated aPTT. Which medication should the nurse anticipate administering?",
              "choices": ["Vitamin K", "Naloxone", "Protamine sulfate", "Flumazenil", "Calcium gluconate"],
              "answer": 2,
              "explanation": "헤파린 과다로 출혈이 생기면 프로타민설페이트(protamine sulfate)가 해독제입니다. 비타민 K는 와파린, 날록손은 오피오이드, 플루마제닐은 벤조디아제핀, 글루콘산칼슘은 황산마그네슘 해독제입니다.",
              "tip": "헤파린(heparin) 해독제 = 프로타민설페이트"
            },
            {
              "id": "nclex-r2-13",
              "subject": "약리·해독제",
              "topic": "Warfarin teaching",
              "type": "sata",
              "keyword": "warfarin · bleeding precautions · vitamin K",
              "stem": "A nurse is teaching a client who is starting warfarin. Which statements should the nurse include? Select all that apply.",
              "choices": [
                "Use a soft toothbrush and an electric razor",
                "Avoid taking aspirin and NSAIDs unless prescribed",
                "Report black stools or unusual bruising to the provider",
                "Double the next dose if one dose is missed",
                "Keep the intake of leafy green vegetables consistent",
                "Stop the medication when the bruising resolves"
              ],
              "answer": [0, 1, 2, 4],
              "explanation": "와파린 복용 중에는 출혈 위험을 낮추기 위해 부드러운 칫솔·전기면도기를 쓰고, 아스피린·NSAIDs를 피하며, 검은 변·멍·출혈을 보고합니다. 비타민 K가 많은 녹색 채소는 금지가 아니라 섭취량을 일정하게 유지하는 것이 중요합니다.",
              "tip": "와파린 = 출혈 예방·녹색채소 섭취 일정·출혈 보고"
            },
            {
              "id": "nclex-r2-14",
              "subject": "전해질·ABGA",
              "topic": "Hyperkalemia ECG",
              "type": "mcq",
              "keyword": "hyperkalemia · peaked T · calcium gluconate",
              "stem": "A nurse reviews the cardiac monitor of a client with chronic kidney disease. The rhythm strip is shown. Serum potassium is 6.8 mEq/L. Which medication should the nurse prepare to administer first?",
              "diagram": `<svg viewBox="0 0 320 118" role="img" aria-label="Rhythm strip, lead II">
  <rect x="0" y="0" width="320" height="118" rx="12" fill="#ffffff"/>
<path d="M8 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M16 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M24 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M32 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M40 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M48 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M56 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M64 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M72 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M80 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M88 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M96 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M104 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M112 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M120 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M128 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M136 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M144 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M152 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M160 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M168 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M176 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M184 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M192 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M200 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M208 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M216 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M224 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M232 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M240 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M248 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M256 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M264 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M272 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M280 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M288 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M296 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M304 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M312 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 10 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M8 18 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 26 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 34 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 42 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 50 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M8 58 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 66 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 74 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 82 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 90 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M14.0 62.0 L19.0 62.0 L20.5 57.8 L22.0 62.0 L24.4 62.0 L25.4 65.6 L27.0 36.0 L28.6 72.4 L30.0 62.0 L33.0 62.0 L36.0 43.3 L38.5 58.1 L41.0 62.0 L54.0 62.0 L54.0 62.0 L59.0 62.0 L60.5 57.8 L62.0 62.0 L64.4 62.0 L65.4 65.6 L67.0 36.0 L68.6 72.4 L70.0 62.0 L73.0 62.0 L76.0 43.3 L78.5 58.1 L81.0 62.0 L94.0 62.0 L94.0 62.0 L99.0 62.0 L100.5 57.8 L102.0 62.0 L104.4 62.0 L105.4 65.6 L107.0 36.0 L108.6 72.4 L110.0 62.0 L113.0 62.0 L116.0 43.3 L118.5 58.1 L121.0 62.0 L134.0 62.0 L134.0 62.0 L139.0 62.0 L140.5 57.8 L142.0 62.0 L144.4 62.0 L145.4 65.6 L147.0 36.0 L148.6 72.4 L150.0 62.0 L153.0 62.0 L156.0 43.3 L158.5 58.1 L161.0 62.0 L174.0 62.0 L174.0 62.0 L179.0 62.0 L180.5 57.8 L182.0 62.0 L184.4 62.0 L185.4 65.6 L187.0 36.0 L188.6 72.4 L190.0 62.0 L193.0 62.0 L196.0 43.3 L198.5 58.1 L201.0 62.0 L214.0 62.0 L214.0 62.0 L219.0 62.0 L220.5 57.8 L222.0 62.0 L224.4 62.0 L225.4 65.6 L227.0 36.0 L228.6 72.4 L230.0 62.0 L233.0 62.0 L236.0 43.3 L238.5 58.1 L241.0 62.0 L254.0 62.0 L254.0 62.0 L259.0 62.0 L260.5 57.8 L262.0 62.0 L264.4 62.0 L265.4 65.6 L267.0 36.0 L268.6 72.4 L270.0 62.0 L273.0 62.0 L276.0 43.3 L278.5 58.1 L281.0 62.0 L294.0 62.0" fill="none" stroke="#0e2740" stroke-width="2.0" stroke-linejoin="round" stroke-linecap="round"/>
<text x="14" y="18" font-size="9.5" fill="#74899c" font-family="sans-serif">Lead II</text>
</svg>`,
              "diagramCaption": "Tall, peaked T waves in a client with chronic kidney disease.",
              "choices": [
                "Intravenous calcium gluconate",
                "Oral potassium chloride",
                "Furosemide by mouth",
                "Insulin with a glucose solution only after 1 hour",
                "Sodium bicarbonate by mouth"
              ],
              "answer": 0,
              "explanation": "심전도에서 뾰족한 T파(peaked T waves)와 QRS 확대는 고칼륨혈증의 위험 신호입니다. 심근을 먼저 안정시키는 칼슘글루콘산염(calcium gluconate)을 가장 먼저 주고, 이어서 인슐린·포도당과 흡착제로 칼륨을 세포 내로 이동·배출시킵니다.",
              "tip": "고칼륨혈증 + 심전도 변화 = 칼슘글루콘산염 먼저"
            },
            {
              "id": "nclex-r2-15",
              "subject": "전해질·ABGA",
              "topic": "Hypokalemia",
              "type": "mcq",
              "keyword": "hypokalemia · NG suction · potassium replacement",
              "stem": "A client with prolonged nasogastric suction has a serum potassium of 3.0 mEq/L. Which action should the nurse take?",
              "choices": [
                "Administer potassium chloride by IV push",
                "Notify the provider and prepare for intravenous potassium replacement",
                "Encourage a low-potassium diet",
                "Withhold all oral fluids",
                "Place the client in a high-Fowler position"
              ],
              "answer": 1,
              "explanation": "비위관 흡인으로 칼륨이 소실되면 저칼륨혈증(hypokalemia)이 생깁니다. 칼륨은 절대 정맥으로 밀어 넣지(IV push) 않고 희석해 천천히 주입하며, 심전도·소변량·마그네슘을 함께 확인합니다.",
              "tip": "저칼륨혈증 = 천천히 교체, 절대 IV push 금지"
            },
            {
              "id": "nclex-r2-16",
              "subject": "전해질·ABGA",
              "topic": "Respiratory acidosis",
              "type": "mcq",
              "keyword": "ABG · respiratory acidosis · ventilation",
              "stem": "A client with COPD has the arterial blood gas results shown. Which action should the nurse take?",
              "diagram": `<svg viewBox="0 0 320 172" role="img" aria-label="Arterial Blood Gas">
  <rect x="0" y="0" width="320" height="172" rx="12" fill="#ffffff"/>
<text x="16" y="22" font-size="10.5" font-weight="700" fill="#0e2740" font-family="sans-serif">Arterial Blood Gas</text>
<path d="M12 30 H308" stroke="#dfe9f2" stroke-width="1"/>
<text x="18" y="46" font-size="9.5" fill="#74899c" font-family="sans-serif">pH (7.35–7.45)</text>
<text x="214" y="46" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">7.28</text>
<path d="M16 55 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="70" font-size="9.5" fill="#74899c" font-family="sans-serif">PaCO₂ (35–45 mm Hg)</text>
<text x="214" y="70" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">55</text>
<path d="M16 79 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="94" font-size="9.5" fill="#74899c" font-family="sans-serif">HCO₃⁻ (22–26 mEq/L)</text>
<text x="214" y="94" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">26</text>
<path d="M16 103 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="118" font-size="9.5" fill="#74899c" font-family="sans-serif">PaO₂ (80–100 mm Hg)</text>
<text x="214" y="118" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">58</text>
<path d="M16 127 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="142" font-size="9.5" fill="#74899c" font-family="sans-serif">SaO₂ (95–100%)</text>
<text x="214" y="142" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">88%</text>
<text x="18" y="158" font-size="8.5" fill="#74899c" font-family="sans-serif">The client is drowsy and using accessory muscles.</text>
</svg>`,
              "diagramCaption": "Low pH with an elevated PaCO₂ and a normal bicarbonate level.",
              "choices": [
                "Administer intravenous sodium bicarbonate immediately",
                "Increase the oxygen flow rate to 10 L/min",
                "Improve ventilation and administer oxygen as prescribed",
                "Encourage the client to breathe rapidly",
                "Withhold all bronchodilators"
              ],
              "answer": 2,
              "explanation": "pH 7.28, PaCO₂ 55mmHg로 이산화탄소 축적에 의한 호흡성 산증(respiratory acidosis)입니다. 환기를 개선하는 것이 핵심으로 기관지확장제·산소·필요 시 비침습적 환기를 적용합니다. COPD에서 고유량 산소는 환기를 억제할 수 있습니다.",
              "tip": "pH↓ + PaCO₂↑ = 호흡성 산증 → 환기 개선"
            },
            {
              "id": "nclex-r2-17",
              "subject": "전해질·ABGA",
              "topic": "Hypernatremia",
              "type": "mcq",
              "keyword": "hypernatremia · dehydration · free water",
              "stem": "An older adult client who has been confused and unable to drink fluids has a serum sodium of 158 mEq/L. Which action should the nurse take?",
              "choices": [
                "Restrict all fluids to 500 mL/day",
                "Administer intravenous 3% sodium chloride",
                "Encourage a high-sodium diet",
                "Provide oral fluids and prepare for intravenous hypotonic fluid as prescribed",
                "Place the client in a Trendelenburg position"
              ],
              "answer": 3,
              "explanation": "고나트륨혈증(hypernatremia)은 수분 부족으로 생기는 경우가 많아 수분을 보충합니다. 경구 수분을 우선하고 처방에 따라 저장성(hypotonic) 수액을 주며, 혈청 나트륨은 24시간에 10mEq/L 이상 빠르게 낮추지 않습니다.",
              "tip": "고나트륨혈증 = 수분 보충, 천천히 교정"
            },
            {
              "id": "nclex-r2-18",
              "subject": "응급·감염·안전",
              "topic": "C. difficile precautions",
              "type": "sata",
              "keyword": "C. difficile · contact precautions · hand hygiene",
              "stem": "A client has Clostridioides difficile diarrhea. Which actions should the nurse take? Select all that apply.",
              "choices": [
                "Wash hands with soap and water after contact",
                "Wear a gown and gloves when entering the room",
                "Use dedicated equipment such as a thermometer for this client",
                "Use an alcohol-based hand rub instead of soap and water",
                "Place the client in a negative-pressure room",
                "Allow fresh flowers in the room"
              ],
              "answer": [0, 1, 2],
              "explanation": "C. difficile는 아포를 형성해 알코올 손소독이 충분하지 않으므로 비누와 물로 손을 씻고, 접촉주의(gown·gloves)와 전용 장비를 사용합니다. 음압실은 공기매개 감염(결핵·홍역)에 필요합니다.",
              "tip": "C. diff = 비누와 물 손씻기 + 접촉주의 + 전용 장비"
            },
            {
              "id": "nclex-r2-19",
              "subject": "응급·감염·안전",
              "topic": "Anaphylaxis",
              "type": "mcq",
              "keyword": "anaphylaxis · epinephrine · antibiotic",
              "stem": "A client develops hives, wheezing, and a blood pressure of 80/50 mm Hg minutes after an IV antibiotic infusion is started. Which action should the nurse take first?",
              "choices": [
                "Slow the infusion and observe for 15 minutes",
                "Administer oral diphenhydramine and continue the infusion",
                "Place the client in a sitting position and document the reaction",
                "Start a second IV line with the same antibiotic",
                "Stop the infusion and administer epinephrine intramuscularly"
              ],
              "answer": 4,
              "explanation": "아나필락시스(anaphylaxis)는 기도 부종과 저혈압으로 생명을 위협합니다. 가장 먼저 수액을 중단하고 에피네프린(epinephrine)을 근육주사하며, 산소·수액·항히스타민과 기도 확보를 준비합니다.",
              "tip": "아나필락시스 = 수액 중단 + 에피네프린 IM 먼저"
            },
            {
              "id": "nclex-r2-20",
              "subject": "응급·감염·안전",
              "topic": "Fire response",
              "type": "mcq",
              "keyword": "fire safety · RACE · rescue",
              "stem": "A nurse discovers a fire in a client's room. Which action should the nurse take first?",
              "choices": [
                "Rescue the client who is in immediate danger",
                "Extinguish the fire with the nearest extinguisher",
                "Turn off all electrical equipment on the unit",
                "Call the fire department from the nurses' station",
                "Close all doors on the unit"
              ],
              "answer": 0,
              "explanation": "화재 대응은 RACE 순서입니다. Rescue(즉시 위험에 있는 사람 구조) → Alarm(경보) → Contain(문 닫아 확산 차단) → Extinguish/Evacuate. 구조가 가장 먼저입니다.",
              "tip": "화재 = RACE, 구조(Rescue)가 먼저"
            },
            {
              "id": "nclex-r2-21",
              "subject": "응급·감염·안전",
              "topic": "Restraint monitoring",
              "type": "mcq",
              "keyword": "restraints · circulation · q15min",
              "stem": "A client is placed in soft wrist restraints. Which nursing action is required?",
              "choices": [
                "Remove the restraints once every 8 hours",
                "Assess circulation, skin integrity, and range of motion every 15 minutes",
                "Tie the restraints to the side rails",
                "Leave the client alone to reduce stimulation",
                "Apply the restraints tightly to prevent escape"
              ],
              "answer": 1,
              "explanation": "억제대 적용 중에는 15분마다 순환·피부·관절 운동 범위를 사정하고, 필요 시 자주 풀어 주며, 침상 난간에 묶지 않습니다. 억제는 최소한으로, 대상자와 가족에게 설명하고 대체 방법을 먼저 시도합니다.",
              "tip": "억제대 = 15분마다 순환·피부·ROM, 난간에 묶지 않기"
            },
            {
              "id": "nclex-r2-22",
              "subject": "모성·소아",
              "topic": "Magnesium toxicity",
              "type": "mcq",
              "keyword": "magnesium sulfate · toxicity · calcium gluconate",
              "stem": "A client with preeclampsia is receiving magnesium sulfate intravenously. The nurse notes a respiratory rate of 10/min and absent deep tendon reflexes. Which action should the nurse take first?",
              "choices": [
                "Increase the infusion rate to control blood pressure",
                "Administer a second loading dose",
                "Stop the infusion and prepare to administer calcium gluconate",
                "Encourage the client to take deep breaths and continue the infusion",
                "Document the findings and reassess in 1 hour"
              ],
              "answer": 2,
              "explanation": "호흡수 12회/분 미만, 심부건반사 소실은 황산마그네슘 독성(magnesium toxicity)입니다. 주입을 즉시 멈추고 글루콘산칼슘(calcium gluconate)을 준비하며 산소와 지속적 감시를 시작합니다.",
              "tip": "MgSO₄ 독성 = 주입 중단 + 글루콘산칼슘"
            },
            {
              "id": "nclex-r2-23",
              "subject": "모성·소아",
              "topic": "Late decelerations",
              "type": "mcq",
              "keyword": "late deceleration · uteroplacental insufficiency",
              "stem": "A nurse is monitoring a client in labor. The fetal monitor strip is shown. Which action should the nurse take first?",
              "diagram": `<svg viewBox="0 0 320 150" role="img" aria-label="Fetal heart rate and contraction tracing">
  <rect x="0" y="0" width="320" height="150" rx="12" fill="#ffffff"/>
<rect x="8" y="8" width="304" height="74" rx="8" fill="#fbfdff" stroke="#dfe9f2"/>
<rect x="8" y="92" width="304" height="46" rx="8" fill="#fbfdff" stroke="#dfe9f2"/>
<text x="16" y="22" font-size="8.5" fill="#74899c" font-family="sans-serif">FHR (bpm)</text>
<text x="16" y="106" font-size="8.5" fill="#74899c" font-family="sans-serif">UC</text>
<path d="M28 68 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="70" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">120</text>
<path d="M28 55 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="58" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">150</text>
<path d="M28 43 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="45" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">180</text>
<path d="M30.0 59.4 L32.0 59.4 L34.0 59.4 L36.0 59.4 L38.0 59.4 L40.0 59.4 L42.0 59.4 L44.0 59.4 L46.0 59.4 L48.0 59.4 L50.0 59.4 L52.0 59.4 L54.0 59.4 L56.0 59.4 L58.0 59.4 L60.0 59.4 L62.0 59.4 L64.0 59.4 L66.0 59.4 L68.0 59.4 L70.0 59.4 L72.0 59.4 L74.0 59.4 L76.0 59.4 L78.0 59.4 L80.0 59.4 L82.0 59.4 L84.0 59.4 L86.0 60.9 L88.0 62.4 L90.0 63.8 L92.0 65.3 L94.0 66.8 L96.0 68.3 L98.0 69.7 L100.0 71.2 L102.0 72.7 L104.0 74.2 L106.0 75.7 L108.0 77.1 L110.0 77.1 L112.0 75.7 L114.0 74.2 L116.0 72.7 L118.0 71.2 L120.0 69.7 L122.0 68.3 L124.0 66.8 L126.0 65.3 L128.0 63.8 L130.0 62.4 L132.0 60.9 L134.0 59.4 L136.0 59.4 L138.0 59.4 L140.0 59.4 L142.0 59.4 L144.0 59.4 L146.0 59.4 L148.0 59.4 L150.0 59.4 L152.0 59.4 L154.0 59.4 L156.0 59.4 L158.0 59.4 L160.0 59.4 L162.0 59.4 L164.0 59.4 L166.0 59.4 L168.0 59.4 L170.0 59.4 L172.0 59.4 L174.0 59.4 L176.0 59.4 L178.0 59.4 L180.0 59.4 L182.0 59.4 L184.0 59.4 L186.0 59.4 L188.0 59.4 L190.0 59.4 L192.0 59.4 L194.0 59.4 L196.0 59.4 L198.0 59.4 L200.0 59.4 L202.0 59.4 L204.0 59.4 L206.0 59.4 L208.0 59.4 L210.0 59.4 L212.0 59.4 L214.0 59.4 L216.0 60.9 L218.0 62.4 L220.0 63.8 L222.0 65.3 L224.0 66.8 L226.0 68.3 L228.0 69.7 L230.0 71.2 L232.0 72.7 L234.0 74.2 L236.0 75.7 L238.0 77.1 L240.0 77.1 L242.0 75.7 L244.0 74.2 L246.0 72.7 L248.0 71.2 L250.0 69.7 L252.0 68.3 L254.0 66.8 L256.0 65.3 L258.0 63.8 L260.0 62.4 L262.0 60.9 L264.0 59.4 L266.0 59.4 L268.0 59.4 L270.0 59.4 L272.0 59.4 L274.0 59.4 L276.0 59.4 L278.0 59.4 L280.0 59.4 L282.0 59.4 L284.0 59.4 L286.0 59.4 L288.0 59.4 L290.0 59.4 L292.0 59.4 L294.0 59.4 L296.0 59.4 L298.0 59.4 L300.0 59.4 L302.0 59.4 L304.0 59.4" fill="none" stroke="#0e2740" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M30.0 132.0 L32.0 132.0 L34.0 132.0 L36.0 132.0 L38.0 132.0 L40.0 132.0 L42.0 132.0 L44.0 132.0 L46.0 132.0 L48.0 132.0 L50.0 132.0 L52.0 132.0 L54.0 132.0 L56.0 132.0 L58.0 132.0 L60.0 132.0 L62.0 132.0 L64.0 132.0 L66.0 128.3 L68.0 124.6 L70.0 120.9 L72.0 117.1 L74.0 113.4 L76.0 109.7 L78.0 106.0 L80.0 109.7 L82.0 113.4 L84.0 117.1 L86.0 120.9 L88.0 124.6 L90.0 128.3 L92.0 132.0 L94.0 132.0 L96.0 132.0 L98.0 132.0 L100.0 132.0 L102.0 132.0 L104.0 132.0 L106.0 132.0 L108.0 132.0 L110.0 132.0 L112.0 132.0 L114.0 132.0 L116.0 132.0 L118.0 132.0 L120.0 132.0 L122.0 132.0 L124.0 132.0 L126.0 132.0 L128.0 132.0 L130.0 132.0 L132.0 132.0 L134.0 132.0 L136.0 132.0 L138.0 132.0 L140.0 132.0 L142.0 132.0 L144.0 132.0 L146.0 132.0 L148.0 132.0 L150.0 132.0 L152.0 132.0 L154.0 132.0 L156.0 132.0 L158.0 132.0 L160.0 132.0 L162.0 132.0 L164.0 132.0 L166.0 132.0 L168.0 132.0 L170.0 132.0 L172.0 132.0 L174.0 132.0 L176.0 132.0 L178.0 132.0 L180.0 132.0 L182.0 132.0 L184.0 132.0 L186.0 132.0 L188.0 132.0 L190.0 132.0 L192.0 132.0 L194.0 132.0 L196.0 128.3 L198.0 124.6 L200.0 120.9 L202.0 117.1 L204.0 113.4 L206.0 109.7 L208.0 106.0 L210.0 109.7 L212.0 113.4 L214.0 117.1 L216.0 120.9 L218.0 124.6 L220.0 128.3 L222.0 132.0 L224.0 132.0 L226.0 132.0 L228.0 132.0 L230.0 132.0 L232.0 132.0 L234.0 132.0 L236.0 132.0 L238.0 132.0 L240.0 132.0 L242.0 132.0 L244.0 132.0 L246.0 132.0 L248.0 132.0 L250.0 132.0 L252.0 132.0 L254.0 132.0 L256.0 132.0 L258.0 132.0 L260.0 132.0 L262.0 132.0 L264.0 132.0 L266.0 132.0 L268.0 132.0 L270.0 132.0 L272.0 132.0 L274.0 132.0 L276.0 132.0 L278.0 132.0 L280.0 132.0 L282.0 132.0 L284.0 132.0 L286.0 132.0 L288.0 132.0 L290.0 132.0 L292.0 132.0 L294.0 132.0 L296.0 132.0 L298.0 132.0 L300.0 132.0 L302.0 132.0 L304.0 132.0" fill="none" stroke="#4f7fae" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M78 90 V140" stroke="#c9d6e2" stroke-width="0.8" stroke-dasharray="2 3"/>
<path d="M208 90 V140" stroke="#c9d6e2" stroke-width="0.8" stroke-dasharray="2 3"/>
</svg>`,
              "diagramCaption": "Fetal heart rate falls after the contraction begins and returns after it ends.",
              "choices": [
                "Increase the oxytocin infusion rate",
                "Ask the client to push with the next contraction",
                "Document the tracing as a normal variant",
                "Reposition the client to the left lateral position and give oxygen",
                "Place the client in a supine position with the legs elevated"
              ],
              "answer": 3,
              "explanation": "늦은 하강(late deceleration)은 자궁태반 관류 부족을 뜻합니다. 좌측위로 눕혀 자궁이 대혈관을 누르지 않게 하고, 산소를 주며 옥시토신을 중단하고 수액을 늘린 뒤 의사에게 보고합니다.",
              "tip": "늦은 하강(late decel) = 좌측위·산소·옥시토신 중단·보고"
            },
            {
              "id": "nclex-r2-24",
              "subject": "모성·소아",
              "topic": "Newborn cold stress",
              "type": "mcq",
              "keyword": "newborn · thermoregulation · cold stress",
              "stem": "A newborn is placed on the mother's abdomen immediately after birth. The newborn's skin is cool and mottled, and the axillary temperature is 36.2°C (97.2°F). Which action should the nurse take first?",
              "choices": [
                "Give a warm bath immediately",
                "Place the newborn in an air-conditioned room",
                "Delay breastfeeding for 6 hours",
                "Wrap the newborn in a cool, wet blanket",
                "Dry the newborn, place a cap on the head, and use a radiant warmer"
              ],
              "answer": 4,
              "explanation": "신생아는 체표면적이 크고 열 손실이 쉬워 저체온(cold stress)이 되면 저혈당·대사성 산증이 생깁니다. 즉시 물기를 닦아 말리고 모자를 씌우며 방사형 보온기(radiant warmer)나 피부접촉(skin-to-skin)으로 데웁니다.",
              "tip": "저체온(cold stress) = 말리기·모자·따뜻하게(피부접촉·보온기)"
            },
            {
              "id": "nclex-r2-25",
              "subject": "모성·소아",
              "topic": "Postpartum hemorrhage",
              "type": "sata",
              "keyword": "postpartum hemorrhage · boggy uterus · shock",
              "stem": "A nurse is assessing a client 1 hour after a vaginal birth. Which findings require immediate intervention? Select all that apply.",
              "choices": [
                "A perineal pad saturated within 15 minutes",
                "A boggy uterus that does not firm with massage",
                "Blood pressure 84/50 mm Hg and heart rate 122/min",
                "Lochia rubra in moderate amounts",
                "Afterpains during breastfeeding",
                "Fundus at the level of the umbilicus and firm"
              ],
              "answer": [0, 1, 2],
              "explanation": "15분 내 패드가 흠뻑 젖는 출혈, 마사지에도 단단해지지 않는 자궁, 저혈압과 빈맥은 산후출혈(postpartum hemorrhage)과 쇼크 신호입니다. 중등도 오로, 수유 시 후진통, 단단한 자궁저부는 정상 소견입니다.",
              "tip": "산후출혈 = 패드 흠뻑·자궁 이완·저혈압/빈맥"
            }
          ],
          "storeKey": "nclex-r2"
        },
        {
          "id": "nclex-r3",
          "label": "3회차",
          "name": "3회차 · Medication & Safety",
          "desc": "Opioid sedation, GI bleeding, lithium and phenytoin levels, hypocalcemia, burns, croup and newborn jaundice.",
          "estimateMin": 30,
          "questions": [
            {
              "id": "nclex-r3-01",
              "subject": "우선순위·ABCDE",
              "topic": "Opioid sedation",
              "type": "mcq",
              "keyword": "opioid · respiratory depression · naloxone",
              "stem": "A nurse is caring for an older adult client who received morphine 30 minutes ago. The client is difficult to arouse and the respiratory rate is 10/min. Which action should the nurse take first?",
              "choices": [
                "Document the finding and reassess in 1 hour",
                "Encourage the client to drink coffee",
                "Assess the client's respiratory status and prepare to administer naloxone",
                "Administer another dose of morphine for pain",
                "Turn the client to the prone position"
              ],
              "answer": 2,
              "explanation": "오피오이드 투여 후 과도한 진정과 호흡수 10회/분은 호흡 억제(respiratory depression)를 시사합니다. 기도·호흡을 사정하고 산소를 주며 날록손(naloxone) 투여를 준비합니다.",
              "tip": "오피오이드 진정 + 호흡수 12 미만 = 날록손(naloxone)"
            },
            {
              "id": "nclex-r3-02",
              "subject": "우선순위·ABCDE",
              "topic": "GI bleeding",
              "type": "mcq",
              "keyword": "GI bleeding · hypovolemia · IV fluids",
              "stem": "A client with a peptic ulcer has vomited 300 mL of coffee-ground material. Blood pressure is 92/58 mm Hg and heart rate is 120/min. Which action should the nurse take first?",
              "choices": [
                "Establish IV access and prepare for fluid resuscitation",
                "Give oral antacids and encourage a bland diet",
                "Obtain a stool specimen for occult blood",
                "Place the client in a supine position and wait for the provider",
                "Encourage the client to drink clear fluids"
              ],
              "answer": 0,
              "explanation": "커피색 구토(hematemesis)와 저혈압·빈맥은 상부 위장관 출혈로 인한 저혈량 쇼크(hypovolemic shock)입니다. 큰 정맥로를 확보해 수액을 주고, 산소·혈액 준비·지속적 활력징후 감시를 시작합니다.",
              "tip": "위장관 출혈 + 쇼크 = 정맥로 확보·수액이 먼저"
            },
            {
              "id": "nclex-r3-03",
              "subject": "우선순위·ABCDE",
              "topic": "Hypoglycemia",
              "type": "mcq",
              "keyword": "hypoglycemia · 15-15 rule · glucose",
              "stem": "A client with type 1 diabetes is awake, diaphoretic, and shaky. The blood glucose is 45 mg/dL. Which action should the nurse take?",
              "choices": [
                "Administer the next scheduled dose of insulin",
                "Encourage the client to sleep and check in 1 hour",
                "Give a high-protein snack and wait 30 minutes",
                "Give 15 g of a fast-acting carbohydrate and recheck in 15 minutes",
                "Start an IV insulin infusion"
              ],
              "answer": 3,
              "explanation": "의식이 있고 삼킬 수 있는 저혈당(hypoglycemia)에서는 15g의 속효성 탄수화물을 주고 15분 뒤 재측정합니다(15-15 rule). 의식이 없으면 포도당을 정맥으로 주며 인슐린은 절대 주지 않습니다.",
              "tip": "저혈당 = 15g 탄수화물, 15분 뒤 재측정"
            },
            {
              "id": "nclex-r3-04",
              "subject": "우선순위·ABCDE",
              "topic": "Seizure precautions",
              "type": "mcq",
              "keyword": "seizure · airway · protection",
              "stem": "A client begins to have a tonic-clonic seizure while in bed. Which action should the nurse take?",
              "choices": [
                "Insert a tongue blade between the teeth",
                "Protect the client's head and maintain a patent airway",
                "Restrain the client's arms and legs",
                "Leave the room to get the provider",
                "Give oral lorazepam during the seizure"
              ],
              "answer": 1,
              "explanation": "경련 중에는 머리를 보호하고 옆으로 돌려 기도를 유지하며 경련 시간을 기록합니다. 입에 물건을 넣거나 사지를 억제하지 않습니다. 5분 이상 지속되면 상태적 간질(status epilepticus)로 처치합니다.",
              "tip": "경련 = 머리 보호·기도 유지·시간 기록, 억제 금지"
            },
            {
              "id": "nclex-r3-05",
              "subject": "우선순위·ABCDE",
              "topic": "Pulseless VT",
              "type": "mcq",
              "keyword": "pulseless VT · CPR · defibrillation",
              "stem": "A nurse finds an unresponsive client with no pulse. The cardiac monitor shows the rhythm below. Which action should the nurse take first?",
              "diagram": `<svg viewBox="0 0 320 118" role="img" aria-label="Rhythm strip, lead II">
  <rect x="0" y="0" width="320" height="118" rx="12" fill="#ffffff"/>
<path d="M8 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M16 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M24 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M32 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M40 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M48 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M56 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M64 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M72 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M80 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M88 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M96 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M104 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M112 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M120 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M128 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M136 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M144 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M152 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M160 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M168 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M176 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M184 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M192 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M200 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M208 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M216 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M224 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M232 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M240 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M248 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M256 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M264 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M272 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M280 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M288 8 V96" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M296 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M304 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M312 8 V96" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 10 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M8 18 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 26 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 34 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 42 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 50 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M8 58 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 66 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 74 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 82 H312" stroke="#fae3e8" stroke-width="0.6"/>
<path d="M8 90 H312" stroke="#f6cfd8" stroke-width="0.9"/>
<path d="M14.0 64.6 L18.0 49.0 L22.0 36.0 L26.0 47.7 L29.0 65.9 L32.0 77.6 L36.0 85.4 L40.0 69.8 L40.0 64.6 L44.0 49.0 L48.0 36.0 L52.0 47.7 L55.0 65.9 L58.0 77.6 L62.0 85.4 L66.0 69.8 L66.0 64.6 L70.0 49.0 L74.0 36.0 L78.0 47.7 L81.0 65.9 L84.0 77.6 L88.0 85.4 L92.0 69.8 L92.0 64.6 L96.0 49.0 L100.0 36.0 L104.0 47.7 L107.0 65.9 L110.0 77.6 L114.0 85.4 L118.0 69.8 L118.0 64.6 L122.0 49.0 L126.0 36.0 L130.0 47.7 L133.0 65.9 L136.0 77.6 L140.0 85.4 L144.0 69.8 L144.0 64.6 L148.0 49.0 L152.0 36.0 L156.0 47.7 L159.0 65.9 L162.0 77.6 L166.0 85.4 L170.0 69.8 L170.0 64.6 L174.0 49.0 L178.0 36.0 L182.0 47.7 L185.0 65.9 L188.0 77.6 L192.0 85.4 L196.0 69.8 L196.0 64.6 L200.0 49.0 L204.0 36.0 L208.0 47.7 L211.0 65.9 L214.0 77.6 L218.0 85.4 L222.0 69.8 L222.0 64.6 L226.0 49.0 L230.0 36.0 L234.0 47.7 L237.0 65.9 L240.0 77.6 L244.0 85.4 L248.0 69.8 L248.0 64.6 L252.0 49.0 L256.0 36.0 L260.0 47.7 L263.0 65.9 L266.0 77.6 L270.0 85.4 L274.0 69.8 L274.0 64.6 L278.0 49.0 L282.0 36.0 L286.0 47.7 L289.0 65.9 L292.0 77.6 L296.0 85.4 L300.0 69.8" fill="none" stroke="#0e2740" stroke-width="2.0" stroke-linejoin="round" stroke-linecap="round"/>
<text x="14" y="18" font-size="9.5" fill="#74899c" font-family="sans-serif">Lead II</text>
</svg>`,
              "diagramCaption": "Wide, regular QRS complexes at a rapid rate.",
              "choices": [
                "Administer a dose of oral amiodarone",
                "Check the blood pressure manually",
                "Give atropine intravenously",
                "Place the client in the recovery position",
                "Start chest compressions and prepare for defibrillation"
              ],
              "answer": 4,
              "explanation": "무맥성 심실빈맥(pulseless ventricular tachycardia)은 심정지 리듬입니다. 즉시 가슴압박을 시작하고 제세동(defibrillation)하며, 가능한 빨리 에피네프린·아미오다론 등 ACLS 알고리즘을 따릅니다.",
              "tip": "무맥성 VT = 즉시 가슴압박 + 제세동"
            },
            {
              "id": "nclex-r3-06",
              "subject": "위임·리더십",
              "topic": "Non-delegable tasks",
              "type": "sata",
              "keyword": "delegation · assessment · evaluation",
              "stem": "A nurse is working with unlicensed assistive personnel (UAP). Which actions should the nurse perform rather than delegate? Select all that apply.",
              "choices": [
                "Performing the initial assessment of a newly admitted client",
                "Teaching the client how to use an incentive spirometer",
                "Evaluating whether the client's pain is controlled after medication",
                "Assisting the client with a bed bath",
                "Obtaining a stool specimen",
                "Measuring blood pressure on a stable client"
              ],
              "answer": [0, 1, 2],
              "explanation": "초기 사정, 교육, 평가는 간호사의 고유 업무로 위임할 수 없습니다. 침상 목욕, 검체 채취, 안정 환자의 혈압 측정은 표준화된 업무로 UAP에게 위임할 수 있습니다.",
              "tip": "위임 불가 = 사정·교육·평가"
            },
            {
              "id": "nclex-r3-07",
              "subject": "위임·리더십",
              "topic": "LPN scope",
              "type": "mcq",
              "keyword": "LPN · scope · medication administration",
              "stem": "Which action is appropriate for the nurse to delegate to a licensed practical nurse (LPN)?",
              "choices": [
                "Developing the initial care plan for a new client",
                "Teaching a client about a new anticoagulant",
                "Administering oral medications to a stable client",
                "Performing the admission assessment",
                "Inserting a central venous catheter"
              ],
              "answer": 2,
              "explanation": "LPN은 안정된 환자의 투약·드레싱·표준화된 간호를 수행할 수 있습니다. 초기 사정, 교육, 간호계획 수립은 RN의 책임입니다.",
              "tip": "LPN = 안정 환자 투약·일상 간호 / RN = 사정·교육"
            },
            {
              "id": "nclex-r3-08",
              "subject": "위임·리더십",
              "topic": "Float nurse assignment",
              "type": "mcq",
              "keyword": "float nurse · assignment · competency",
              "stem": "A nurse from a medical-surgical unit is floated to the cardiac unit. Which client is most appropriate to assign to this nurse?",
              "choices": [
                "A client with an arterial line and a dobutamine infusion",
                "A client who just returned from cardiac surgery",
                "A client with frequent runs of ventricular tachycardia",
                "A client with stable heart failure awaiting discharge",
                "A client who had a pacemaker inserted 4 hours ago"
              ],
              "answer": 3,
              "explanation": "다른 병동에서 온 간호사(float nurse)에게는 예측 가능하고 안정된 환자를 배정하고, 고위험·복잡한 환자는 해당 병동 경험이 있는 간호사가 맡습니다. 필요 시 오리엔테이션과 지원을 제공합니다.",
              "tip": "다른 병동에서 온 간호사(float) = 안정 환자"
            },
            {
              "id": "nclex-r3-09",
              "subject": "위임·리더십",
              "topic": "Medication error reporting",
              "type": "mcq",
              "keyword": "medication error · incident report · documentation",
              "stem": "A nurse administers a medication to the wrong client. The client is stable. Which action should the nurse take?",
              "choices": [
                "Report the error, complete an incident report, and document the client's condition",
                "Document the error only in the incident report and not in the chart",
                "Wait to see whether the client has a reaction before reporting",
                "Ask a coworker to document the event as their own",
                "Tell the client that no error occurred"
              ],
              "answer": 0,
              "explanation": "투약 오류는 즉시 환자 상태를 사정하고 보고하며 사고보고서(incident report)를 작성합니다. 사고보고서는 의무기록에 포함하지 않지만, 환자 상태와 투여 내용은 의무기록에 사실대로 기록합니다.",
              "tip": "오류 = 사정·보고·사고보고서(의무기록에도 사실 기록)"
            },
            {
              "id": "nclex-r3-10",
              "subject": "약리·해독제",
              "topic": "Lithium toxicity",
              "type": "sata",
              "keyword": "lithium · toxicity · therapeutic range",
              "stem": "A client taking lithium for bipolar disorder has a serum lithium level of 1.8 mEq/L. Which findings should the nurse expect? Select all that apply.",
              "choices": [
                "Coarse hand tremor",
                "Confusion",
                "Vomiting and diarrhea",
                "Constipation",
                "Bradycardia",
                "Increased appetite"
              ],
              "answer": [0, 1, 2],
              "explanation": "리튬 치료범위는 0.6~1.2mEq/L이며, 1.5mEq/L 이상이면 거친 손떨림(coarse tremor)·혼돈·오심·구토·설사 등 독성이 나타납니다. 탈수와 NSAIDs·이뇨제는 리튬 농도를 높입니다.",
              "tip": "리튬 > 1.5 = 거친 손떨림·혼돈·오심/설사"
            },
            {
              "id": "nclex-r3-11",
              "subject": "약리·해독제",
              "topic": "Phenytoin level",
              "type": "mcq",
              "keyword": "phenytoin · ataxia · therapeutic level",
              "stem": "A client taking phenytoin has a serum level of 25 mcg/mL and reports unsteadiness and blurred vision. Which action should the nurse take?",
              "choices": [
                "Administer the next dose as ordered",
                "Hold the next dose and notify the provider",
                "Encourage the client to walk for exercise",
                "Increase the dose to control seizures",
                "Double the next dose to make up for the missed level"
              ],
              "answer": 1,
              "explanation": "페니토인 치료범위는 10~20mcg/mL입니다. 25mcg/mL에서는 안구진탕(nystagmus)·운동실조(ataxia)·시야 흐림 등 독성이 나타나므로 다음 용량을 보류하고 보고합니다.",
              "tip": "페니토인 치료범위 10~20mcg/mL, 운동실조(ataxia) = 독성"
            },
            {
              "id": "nclex-r3-12",
              "subject": "약리·해독제",
              "topic": "Aminoglycoside trough",
              "type": "mcq",
              "keyword": "gentamicin · trough · nephrotoxicity",
              "stem": "A client receiving gentamicin has a trough level of 3.2 mcg/mL. Which action should the nurse take?",
              "choices": [
                "Administer the next dose early",
                "Document the result as therapeutic",
                "Increase the infusion rate",
                "Recheck the level in 7 days without notifying the provider",
                "Notify the provider because the trough level is elevated"
              ],
              "answer": 4,
              "explanation": "젠타마이신 등 아미노글리코사이드의 목표 trough는 대개 1~2mcg/mL 미만입니다. trough가 높으면 축적되어 신독성(nephrotoxicity)·이독성(ototoxicity) 위험이 커지므로 보고하고 청력·소변량·크레아티닌을 확인합니다.",
              "tip": "젠타마이신 trough 상승 = 신독성·이독성 위험"
            },
            {
              "id": "nclex-r3-13",
              "subject": "약리·해독제",
              "topic": "Levothyroxine teaching",
              "type": "mcq",
              "keyword": "levothyroxine · absorption · hypothyroidism",
              "stem": "A nurse is teaching a client who is starting levothyroxine. Which instruction should the nurse include?",
              "choices": [
                "Take the medication on an empty stomach 30 to 60 minutes before breakfast",
                "Take the medication with breakfast and coffee",
                "Stop the medication when weight returns to normal",
                "Take an extra dose when feeling tired",
                "Take the medication at bedtime with a calcium supplement"
              ],
              "answer": 0,
              "explanation": "레보티록신은 공복에 물과 함께 아침 식사 30~60분 전에 복용해 흡수를 일정하게 합니다. 칼슘·철분·콩 제품은 흡수를 방해하므로 4시간 간격을 두고, 두근거림·체중 감소·불면은 과다 투여 신호입니다.",
              "tip": "레보티록신 = 공복, 아침 식사 30~60분 전"
            },
            {
              "id": "nclex-r3-14",
              "subject": "전해질·ABGA",
              "topic": "Hypocalcemia signs",
              "type": "sata",
              "keyword": "hypocalcemia · Chvostek · Trousseau",
              "stem": "A client has a serum calcium level of 7.2 mg/dL after thyroid surgery. Which findings should the nurse expect? Select all that apply.",
              "choices": [
                "Tingling around the mouth and in the fingers",
                "A positive Chvostek sign",
                "A positive Trousseau sign",
                "Muscle weakness and decreased deep tendon reflexes",
                "Constipation",
                "Shortened QT interval on the ECG"
              ],
              "answer": [0, 1, 2],
              "explanation": "저칼륨혈증이 아니라 저칼슘혈증(hypocalcemia)에서는 입 주위·손끝 저림, Chvostek·Trousseau 징후, 테타니, QT 연장이 나타납니다. 근력 약화·변비·QT 단축은 고칼슘혈증 소견입니다.",
              "tip": "저칼슘혈증 = 저림·Chvostek·Trousseau·QT 연장"
            },
            {
              "id": "nclex-r3-15",
              "subject": "전해질·ABGA",
              "topic": "Metabolic alkalosis",
              "type": "mcq",
              "keyword": "metabolic alkalosis · NG suction · potassium",
              "stem": "A client with prolonged nasogastric suction has a pH of 7.50 and an HCO₃⁻ of 34 mEq/L. Which action should the nurse anticipate?",
              "choices": [
                "Administer intravenous sodium bicarbonate",
                "Restrict all fluids",
                "Encourage rapid breathing",
                "Replace fluid and electrolytes as prescribed and monitor potassium",
                "Encourage the client to take shallow, rapid breaths"
              ],
              "answer": 3,
              "explanation": "위산의 지속적 소실로 대사성 알칼리증(metabolic alkalosis)이 생기며 저칼륨혈증이 동반됩니다. 처방에 따라 생리식염수와 칼륨을 보충하고, 호흡 억제·부정맥을 관찰합니다. 중탄산나트륨은 알칼리증을 악화시킵니다.",
              "tip": "비위관 흡인 = 대사성 알칼리증 + 저칼륨혈증"
            },
            {
              "id": "nclex-r3-16",
              "subject": "전해질·ABGA",
              "topic": "SIADH",
              "type": "mcq",
              "keyword": "SIADH · hyponatremia · fluid restriction",
              "stem": "A client with syndrome of inappropriate antidiuretic hormone (SIADH) has a serum sodium of 124 mEq/L. Which order should the nurse question?",
              "choices": [
                "Restrict oral fluids to 1,000 mL/day",
                "Monitor daily weight",
                "Infuse 0.9% sodium chloride at 200 mL/hr",
                "Check serum sodium every 6 hours",
                "Restrict sodium intake to 2 g/day"
              ],
              "answer": 2,
              "explanation": "SIADH에서는 수분 저류로 저나트륨혈증이 생기므로 수분 제한이 기본입니다. 등장성 생리식염수를 다량으로 빠르게 주면 오히려 나트륨이 더 낮아질 수 있어 처방을 확인해야 합니다. 나트륨 교정은 24시간에 8~10mEq/L를 넘기지 않습니다.",
              "tip": "SIADH = 수분 제한, 등장성 식염수 급속 주입 주의"
            },
            {
              "id": "nclex-r3-17",
              "subject": "전해질·ABGA",
              "topic": "Respiratory alkalosis",
              "type": "mcq",
              "keyword": "respiratory alkalosis · hyperventilation",
              "stem": "A client who is anxious has the arterial blood gas results shown. Which action should the nurse take?",
              "diagram": `<svg viewBox="0 0 320 172" role="img" aria-label="Arterial Blood Gas">
  <rect x="0" y="0" width="320" height="172" rx="12" fill="#ffffff"/>
<text x="16" y="22" font-size="10.5" font-weight="700" fill="#0e2740" font-family="sans-serif">Arterial Blood Gas</text>
<path d="M12 30 H308" stroke="#dfe9f2" stroke-width="1"/>
<text x="18" y="46" font-size="9.5" fill="#74899c" font-family="sans-serif">pH (7.35–7.45)</text>
<text x="214" y="46" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">7.48</text>
<path d="M16 55 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="70" font-size="9.5" fill="#74899c" font-family="sans-serif">PaCO₂ (35–45 mm Hg)</text>
<text x="214" y="70" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">30</text>
<path d="M16 79 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="94" font-size="9.5" fill="#74899c" font-family="sans-serif">HCO₃⁻ (22–26 mEq/L)</text>
<text x="214" y="94" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">22</text>
<path d="M16 103 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="118" font-size="9.5" fill="#74899c" font-family="sans-serif">PaO₂ (80–100 mm Hg)</text>
<text x="214" y="118" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">96</text>
<path d="M16 127 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="142" font-size="9.5" fill="#74899c" font-family="sans-serif">SaO₂ (95–100%)</text>
<text x="214" y="142" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">98%</text>
<text x="18" y="158" font-size="8.5" fill="#74899c" font-family="sans-serif">The client is anxious and reports numbness around the mouth.</text>
</svg>`,
              "diagramCaption": "High pH with a low PaCO₂ and a normal bicarbonate level.",
              "choices": [
                "Administer sodium bicarbonate",
                "Help the client slow the breathing rate and provide reassurance",
                "Encourage the client to breathe faster",
                "Withhold oxygen",
                "Administer a prescribed sedative to slow breathing"
              ],
              "answer": 1,
              "explanation": "pH 7.48, PaCO₂ 30mmHg는 과환기로 인한 호흡성 알칼리증(respiratory alkalosis)입니다. 불안을 낮추고 호흡을 느리게 하도록 돕고, 지속되면 원인(폐색전·패혈증·과환기)을 찾습니다.",
              "tip": "pH↑ + PaCO₂↓ = 호흡성 알칼리증 → 호흡 느리게"
            },
            {
              "id": "nclex-r3-18",
              "subject": "응급·감염·안전",
              "topic": "Burn initial care",
              "type": "sata",
              "keyword": "burn · airway · fluid resuscitation",
              "stem": "A client is brought to the emergency department with burns to the face and chest after a kitchen fire. Which actions should the nurse take? Select all that apply.",
              "choices": [
                "Assess the airway and prepare for early intubation",
                "Start two large-bore IV lines and begin fluid resuscitation",
                "Remove jewelry and clothing that is not stuck to the skin",
                "Apply ice directly to the burned areas",
                "Cover the burns with a thick dry blanket and keep the room warm",
                "Give oral fluids freely to replace losses"
              ],
              "answer": [0, 1, 2],
              "explanation": "화상 초기에는 기도 화상(그을음·쉰 목소리·스트라이더)을 먼저 사정하고 조기 삽관을 준비합니다. 큰 정맥로 2개로 수액을 시작하고, 피부에 붙지 않은 장신구·옷은 제거합니다. 얼음 직접 적용과 과도한 담요 보온은 피합니다.",
              "tip": "화상 = 기도 먼저, 그다음 수액·냉각"
            },
            {
              "id": "nclex-r3-19",
              "subject": "응급·감염·안전",
              "topic": "Heat stroke",
              "type": "mcq",
              "keyword": "heat stroke · hyperthermia · cooling",
              "stem": "A marathon runner is brought in with a temperature of 41°C (105.8°F), confusion, and hot, dry skin. Which action should the nurse take first?",
              "choices": [
                "Begin rapid cooling with cool water and fans",
                "Give oral acetaminophen for fever",
                "Apply warm blankets to prevent shivering",
                "Place the client in the Trendelenburg position",
                "Give an intravenous diuretic to increase urine output"
              ],
              "answer": 0,
              "explanation": "열사병(heat stroke)은 중추신경 이상과 40℃ 이상의 고체온을 특징으로 하는 응급상황입니다. 즉시 냉수·팬으로 적극적 냉각을 시작하고 수액·전해질을 보충하며, 해열제는 효과가 없습니다.",
              "tip": "열사병 = 즉시 적극적 냉각"
            },
            {
              "id": "nclex-r3-20",
              "subject": "응급·감염·안전",
              "topic": "Needlestick injury",
              "type": "mcq",
              "keyword": "needlestick · post-exposure · reporting",
              "stem": "A nurse sustains a needlestick injury while drawing blood. Which action should the nurse take first?",
              "choices": [
                "Squeeze the site firmly and apply alcohol",
                "Report to employee health after the shift",
                "Wash the site thoroughly with soap and water",
                "Cover the site and continue working",
                "Apply a tight tourniquet above the site"
              ],
              "answer": 2,
              "explanation": "주사침 손상 후에는 비누와 물로 즉시 씻고(압착·알코올 문지르기는 권장되지 않음) 점막 노출이면 물로 세척합니다. 곧바로 감염관리·직원보건에 보고하고 HIV·HBV·HCV 노출 후 예방 조치를 시작합니다.",
              "tip": "주사침 손상 = 비누와 물로 씻고 즉시 보고"
            },
            {
              "id": "nclex-r3-21",
              "subject": "응급·감염·안전",
              "topic": "Disaster triage",
              "type": "mcq",
              "keyword": "disaster · triage · immediate",
              "stem": "During a mass casualty event, which client should be tagged as immediate (red) and treated first?",
              "choices": [
                "A client with a sprained ankle who can walk",
                "A client with a small laceration who is talking on a phone",
                "A client with no respirations after the airway is opened",
                "A client with a minor burn who is walking and talking",
                "A client with an open fracture and a weak, rapid pulse"
              ],
              "answer": 4,
              "explanation": "재난 분류에서 빨강(immediate)은 즉시 치료로 생존 가능성이 큰 중증 환자입니다. 개방골절과 쇼크 징후가 있는 환자가 해당하며, 검은색(expectant)은 기도 개방 후에도 호흡이 없는 환자, 초록색은 경상입니다.",
              "tip": "재난 트리아지 빨강 = 즉시 치료로 생존 가능한 환자"
            },
            {
              "id": "nclex-r3-22",
              "subject": "모성·소아",
              "topic": "Variable decelerations",
              "type": "mcq",
              "keyword": "variable deceleration · cord compression",
              "stem": "A nurse is reviewing the fetal monitor tracing of a client at 39 weeks of gestation. The tracing shows a sharp, V-shaped drop in the fetal heart rate that does not coincide with contractions. Which action should the nurse take first?",
              "diagram": `<svg viewBox="0 0 320 150" role="img" aria-label="Fetal heart rate and contraction tracing">
  <rect x="0" y="0" width="320" height="150" rx="12" fill="#ffffff"/>
<rect x="8" y="8" width="304" height="74" rx="8" fill="#fbfdff" stroke="#dfe9f2"/>
<rect x="8" y="92" width="304" height="46" rx="8" fill="#fbfdff" stroke="#dfe9f2"/>
<text x="16" y="22" font-size="8.5" fill="#74899c" font-family="sans-serif">FHR (bpm)</text>
<text x="16" y="106" font-size="8.5" fill="#74899c" font-family="sans-serif">UC</text>
<path d="M28 68 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="70" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">120</text>
<path d="M28 55 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="58" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">150</text>
<path d="M28 43 H304" stroke="#dbe6ef" stroke-width="0.6" stroke-dasharray="3 3"/>
<text x="24" y="45" font-size="7" fill="#74899c" text-anchor="end" font-family="sans-serif">180</text>
<path d="M30.0 59.4 L32.0 59.4 L34.0 59.4 L36.0 59.4 L38.0 59.4 L40.0 59.4 L42.0 59.4 L44.0 59.4 L46.0 59.4 L48.0 59.4 L50.0 59.4 L52.0 59.4 L54.0 59.4 L56.0 59.4 L58.0 59.4 L60.0 59.4 L62.0 59.4 L64.0 59.4 L66.0 59.4 L68.0 59.4 L70.0 59.4 L72.0 59.4 L74.0 59.4 L76.0 59.4 L78.0 59.4 L80.0 59.4 L82.0 59.4 L84.0 59.4 L86.0 59.4 L88.0 59.4 L90.0 59.4 L92.0 59.4 L94.0 59.4 L96.0 59.4 L98.0 59.4 L100.0 59.4 L102.0 59.4 L104.0 59.4 L106.0 59.4 L108.0 59.4 L110.0 59.4 L112.0 59.4 L114.0 59.4 L116.0 59.4 L118.0 59.4 L120.0 59.4 L122.0 59.4 L124.0 59.4 L126.0 59.4 L128.0 59.4 L130.0 59.4 L132.0 59.4 L134.0 59.4 L136.0 59.4 L138.0 59.4 L140.0 59.4 L142.0 59.4 L144.0 65.7 L146.0 72.0 L148.0 78.3 L150.0 84.6 L152.0 78.3 L154.0 72.0 L156.0 65.7 L158.0 59.4 L160.0 59.4 L162.0 59.4 L164.0 59.4 L166.0 59.4 L168.0 59.4 L170.0 59.4 L172.0 59.4 L174.0 59.4 L176.0 59.4 L178.0 59.4 L180.0 59.4 L182.0 59.4 L184.0 59.4 L186.0 59.4 L188.0 59.4 L190.0 59.4 L192.0 59.4 L194.0 59.4 L196.0 59.4 L198.0 59.4 L200.0 59.4 L202.0 59.4 L204.0 59.4 L206.0 59.4 L208.0 59.4 L210.0 59.4 L212.0 59.4 L214.0 59.4 L216.0 59.4 L218.0 59.4 L220.0 59.4 L222.0 59.4 L224.0 59.4 L226.0 59.4 L228.0 59.4 L230.0 59.4 L232.0 59.4 L234.0 59.4 L236.0 59.4 L238.0 59.4 L240.0 59.4 L242.0 59.4 L244.0 59.4 L246.0 59.4 L248.0 59.4 L250.0 59.4 L252.0 59.4 L254.0 59.4 L256.0 59.4 L258.0 59.4 L260.0 59.4 L262.0 59.4 L264.0 59.4 L266.0 59.4 L268.0 59.4 L270.0 59.4 L272.0 59.4 L274.0 59.4 L276.0 59.4 L278.0 59.4 L280.0 59.4 L282.0 59.4 L284.0 59.4 L286.0 59.4 L288.0 59.4 L290.0 59.4 L292.0 59.4 L294.0 59.4 L296.0 59.4 L298.0 59.4 L300.0 59.4 L302.0 59.4 L304.0 59.4" fill="none" stroke="#0e2740" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M30.0 132.0 L32.0 132.0 L34.0 132.0 L36.0 132.0 L38.0 132.0 L40.0 132.0 L42.0 132.0 L44.0 132.0 L46.0 132.0 L48.0 132.0 L50.0 132.0 L52.0 132.0 L54.0 132.0 L56.0 132.0 L58.0 132.0 L60.0 132.0 L62.0 132.0 L64.0 132.0 L66.0 128.3 L68.0 124.6 L70.0 120.9 L72.0 117.1 L74.0 113.4 L76.0 109.7 L78.0 106.0 L80.0 109.7 L82.0 113.4 L84.0 117.1 L86.0 120.9 L88.0 124.6 L90.0 128.3 L92.0 132.0 L94.0 132.0 L96.0 132.0 L98.0 132.0 L100.0 132.0 L102.0 132.0 L104.0 132.0 L106.0 132.0 L108.0 132.0 L110.0 132.0 L112.0 132.0 L114.0 132.0 L116.0 132.0 L118.0 132.0 L120.0 132.0 L122.0 132.0 L124.0 132.0 L126.0 132.0 L128.0 132.0 L130.0 132.0 L132.0 132.0 L134.0 132.0 L136.0 132.0 L138.0 132.0 L140.0 132.0 L142.0 132.0 L144.0 132.0 L146.0 132.0 L148.0 132.0 L150.0 132.0 L152.0 132.0 L154.0 132.0 L156.0 132.0 L158.0 132.0 L160.0 132.0 L162.0 132.0 L164.0 132.0 L166.0 132.0 L168.0 132.0 L170.0 132.0 L172.0 132.0 L174.0 132.0 L176.0 132.0 L178.0 132.0 L180.0 132.0 L182.0 132.0 L184.0 132.0 L186.0 132.0 L188.0 132.0 L190.0 132.0 L192.0 132.0 L194.0 132.0 L196.0 128.3 L198.0 124.6 L200.0 120.9 L202.0 117.1 L204.0 113.4 L206.0 109.7 L208.0 106.0 L210.0 109.7 L212.0 113.4 L214.0 117.1 L216.0 120.9 L218.0 124.6 L220.0 128.3 L222.0 132.0 L224.0 132.0 L226.0 132.0 L228.0 132.0 L230.0 132.0 L232.0 132.0 L234.0 132.0 L236.0 132.0 L238.0 132.0 L240.0 132.0 L242.0 132.0 L244.0 132.0 L246.0 132.0 L248.0 132.0 L250.0 132.0 L252.0 132.0 L254.0 132.0 L256.0 132.0 L258.0 132.0 L260.0 132.0 L262.0 132.0 L264.0 132.0 L266.0 132.0 L268.0 132.0 L270.0 132.0 L272.0 132.0 L274.0 132.0 L276.0 132.0 L278.0 132.0 L280.0 132.0 L282.0 132.0 L284.0 132.0 L286.0 132.0 L288.0 132.0 L290.0 132.0 L292.0 132.0 L294.0 132.0 L296.0 132.0 L298.0 132.0 L300.0 132.0 L302.0 132.0 L304.0 132.0" fill="none" stroke="#4f7fae" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M78 90 V140" stroke="#c9d6e2" stroke-width="0.8" stroke-dasharray="2 3"/>
<path d="M208 90 V140" stroke="#c9d6e2" stroke-width="0.8" stroke-dasharray="2 3"/>
</svg>`,
              "diagramCaption": "A sharp V-shaped drop in the fetal heart rate unrelated to contractions.",
              "choices": [
                "Increase the oxytocin rate",
                "Reposition the client and assess for cord compression",
                "Encourage the client to push",
                "Document the pattern as reassuring",
                "Perform a sterile vaginal examination to check dilation"
              ],
              "answer": 1,
              "explanation": "변동성 하강(variable deceleration)은 제대 압박(cord compression)을 시사합니다. 체위를 바꾸고(측위·무릎-가슴) 산소를 주며, 옥시토신을 중단하고 태아 상태를 재평가합니다.",
              "tip": "변동성 하강(variable decel) = 제대 압박 → 체위 변경"
            },
            {
              "id": "nclex-r3-23",
              "subject": "모성·소아",
              "topic": "Pyloric stenosis",
              "type": "mcq",
              "keyword": "pyloric stenosis · metabolic alkalosis · infant",
              "stem": "A 6-week-old infant has projectile vomiting after feeding and a firm, olive-shaped mass in the right upper abdomen. Which laboratory finding should the nurse expect?",
              "choices": [
                "Metabolic acidosis with hyperkalemia",
                "Hypernatremia with hyperglycemia",
                "Metabolic alkalosis with hypokalemia",
                "Low hematocrit with thrombocytopenia",
                "Respiratory acidosis with hypercapnia"
              ],
              "answer": 2,
              "explanation": "유문협착증(pyloric stenosis)에서는 위 내용물을 반복해서 토해 염산을 잃어 저염소성·저칼륨성 대사성 알칼리증(metabolic alkalosis)이 생깁니다. 수술 전 수액·전해질 교정이 필요합니다.",
              "tip": "유문협착 = 분출성 구토 → 대사성 알칼리증"
            },
            {
              "id": "nclex-r3-24",
              "subject": "모성·소아",
              "topic": "Croup",
              "type": "mcq",
              "keyword": "croup · stridor · dexamethasone",
              "stem": "A 3-year-old child has a barking cough, inspiratory stridor, and a low-grade fever. Which action should the nurse take first?",
              "choices": [
                "Keep the child calm and administer dexamethasone as prescribed",
                "Examine the throat with a tongue depressor",
                "Encourage the child to cry to open the airway",
                "Place the child flat in bed",
                "Give oral antibiotics immediately"
              ],
              "answer": 0,
              "explanation": "크룹(croup)에서는 침착하게 안정시키고 습윤 산소와 덱사메타손(dexamethasone)·네불라이즈드 에피네프린을 투여합니다. 목을 억지로 벌려 검사하면 후두 경련을 유발할 수 있어 피합니다.",
              "tip": "크룹 = 안정 + 덱사메타손 ± 에피네프린 흡입"
            },
            {
              "id": "nclex-r3-25",
              "subject": "모성·소아",
              "topic": "Newborn jaundice",
              "type": "sata",
              "keyword": "newborn jaundice · phototherapy · bilirubin",
              "stem": "A nurse is caring for a 3-day-old newborn receiving phototherapy for jaundice. Which actions should the nurse take? Select all that apply.",
              "choices": [
                "Feed the newborn frequently to promote bilirubin excretion",
                "Monitor serum bilirubin levels as prescribed",
                "Cover the newborn's eyes during phototherapy",
                "Apply lotion to the skin before phototherapy",
                "Keep the newborn tightly wrapped in blankets during therapy",
                "Assess the skin for rashes and dehydration"
              ],
              "answer": [0, 1, 2, 5],
              "explanation": "광선요법 중에는 자주 수유해 빌리루빈 배설을 늘리고, 빌리루빈 수치와 피부 발진·탈수를 관찰하며 눈을 보호합니다. 로션은 빛을 차단하고 화상을 유발할 수 있어 바르지 않으며, 담요로 감싸면 피부 노출이 줄어 치료 효과가 떨어집니다.",
              "tip": "광선요법 = 자주 수유·눈 보호·빌리루빈과 피부 관찰"
            }
          ],
          "storeKey": "nclex-r3"
        },
        {
          "id": "nclex-r4",
          "label": "4회차",
          "name": "4회차 · Critical Care",
          "desc": "Head injury, compartment syndrome, transfusion reaction, chest tube, vancomycin, ABG compensation and cord prolapse.",
          "estimateMin": 30,
          "questions": [
            {
              "id": "nclex-r4-01",
              "subject": "우선순위·ABCDE",
              "topic": "Epidural hematoma",
              "type": "mcq",
              "keyword": "epidural hematoma · herniation · fixed pupil",
              "stem": "A client who struck his head 2 hours ago was alert and oriented, but is now difficult to arouse. The right pupil is dilated and does not react to light. Which action should the nurse take first?",
              "choices": [
                "Reassess the client in 30 minutes",
                "Document the finding as a normal post-injury change",
                "Notify the provider immediately and prepare for surgery",
                "Administer a sedative to prevent agitation",
                "Place the client in a flat position with the head turned"
              ],
              "answer": 2,
              "explanation": "잠깐 깨어 있다가 의식이 급격히 나빠지고 동공이 고정·확대되는 것은 경막외혈종(epidural hematoma)으로 인한 뇌탈출 위험을 시사합니다. 즉시 보고하고 응급 수술 준비, 머리 30도 거상과 과환기 여부 등 처방을 따릅니다.",
              "tip": "명료기(lucid interval) + 고정 확대 동공 = 경막외혈종 → 수술"
            },
            {
              "id": "nclex-r4-02",
              "subject": "우선순위·ABCDE",
              "topic": "Compartment syndrome",
              "type": "mcq",
              "keyword": "compartment syndrome · cast · pain",
              "stem": "A client with a lower leg cast reports severe pain that is not relieved by morphine. The toes are pale and the pedal pulse is weak. Which action should the nurse take first?",
              "choices": [
                "Notify the provider immediately and loosen the cast as prescribed",
                "Elevate the leg above heart level and apply ice",
                "Give another dose of morphine and reassess in 1 hour",
                "Encourage the client to wiggle the toes vigorously",
                "Massage the calf to improve circulation"
              ],
              "answer": 0,
              "explanation": "진통제로 조절되지 않는 심한 통증, 창백, 약한 맥박, 감각 저하는 구획증후군(compartment syndrome)의 6P입니다. 석고붕대를 느슨하게 하고 즉시 보고하며, 다리를 심장보다 높이면 동맥 관류가 줄어 오히려 해로울 수 있습니다.",
              "tip": "6P + 조절되지 않는 통증 = 구획증후군 → 보고·석고 느슨하게"
            },
            {
              "id": "nclex-r4-03",
              "subject": "우선순위·ABCDE",
              "topic": "Transfusion reaction",
              "type": "mcq",
              "keyword": "transfusion reaction · hemolysis · stop transfusion",
              "stem": "Ten minutes into a blood transfusion, the client reports chills, low back pain, and has a temperature of 38.9°C. Which action should the nurse take first?",
              "choices": [
                "Slow the transfusion and give an antipyretic",
                "Continue the transfusion and obtain a urine specimen",
                "Flush the IV tubing with the blood product",
                "Stop the transfusion and maintain IV access with 0.9% sodium chloride",
                "Obtain a urine specimen before stopping the transfusion"
              ],
              "answer": 3,
              "explanation": "오한·요통·발열은 급성 용혈성 수혈 반응(acute hemolytic transfusion reaction)의 신호입니다. 수혈을 즉시 중단하고 생리식염수로 정맥로를 유지하며, 활력징후 감시·소변량 확인·혈액은행과 의사 보고를 합니다.",
              "tip": "수혈 반응 = 먼저 중단, 생리식염수로 정맥로 유지"
            },
            {
              "id": "nclex-r4-04",
              "subject": "우선순위·ABCDE",
              "topic": "Chest tube removal accident",
              "type": "mcq",
              "keyword": "chest tube · dislodgement · occlusive dressing",
              "stem": "A client accidentally pulls out a chest tube while turning in bed. There is air bubbling from the insertion site. Which action should the nurse take first?",
              "diagram": `<svg viewBox="0 0 320 172" role="img" aria-label="Three-chamber chest drainage system">
  <rect x="0" y="0" width="320" height="172" rx="12" fill="#ffffff"/>
<path d="M24 58 Q24 44 42 42 H64 Q82 44 82 58 L80 118 Q79 126 70 126 H36 Q27 126 26 118 Z" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.4"/>
<circle cx="53" cy="34" r="10" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.4"/>
<path d="M70 74 Q84 82 96 76" stroke="#c25a52" stroke-width="2.4" fill="none"/>
<text x="54" y="144" font-size="7.5" fill="#74899c" text-anchor="middle" font-family="sans-serif">Patient</text>
<rect x="100" y="64" width="62" height="86" rx="7" fill="#fbfdff" stroke="#0e2740" stroke-width="1.4"/>
<text x="131" y="80" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">Collection</text>
<rect x="102" y="118" width="58" height="28" rx="4" fill="#f7d9d4"/>
<path d="M102 118 H160" stroke="#c25a52" stroke-width="1.2"/>
<rect x="168" y="64" width="62" height="86" rx="7" fill="#fbfdff" stroke="#0e2740" stroke-width="1.4"/>
<text x="199" y="80" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">Water seal</text>
<rect x="170" y="118" width="58" height="28" rx="4" fill="#dff0fb"/>
<path d="M170 118 H228" stroke="#4f7fae" stroke-width="1.2"/>
<rect x="236" y="64" width="62" height="86" rx="7" fill="#fbfdff" stroke="#0e2740" stroke-width="1.4"/>
<text x="267" y="80" font-size="7" fill="#74899c" text-anchor="middle" font-family="sans-serif">Suction</text>
<rect x="238" y="118" width="58" height="28" rx="4" fill="#dff7f2"/>
<path d="M238 118 H296" stroke="#1fc8a9" stroke-width="1.2"/>
<path d="M96 76 L104 76" stroke="#c25a52" stroke-width="2.4"/>
<path d="M162 70 H168 V74" stroke="#74899c" stroke-width="2" fill="none"/>
<path d="M230 70 H236 V74" stroke="#74899c" stroke-width="2" fill="none"/>
<path d="M298 70 H308 V60" stroke="#74899c" stroke-width="2" fill="none"/>
<text x="14" y="160" font-size="8" fill="#74899c" font-family="sans-serif">Three-chamber system</text>
</svg>`,
              "diagramCaption": "Three-chamber system: collection, water seal, and suction control.",
              "choices": [
                "Insert the tube back into the site",
                "Apply a sterile occlusive dressing to the insertion site and notify the provider",
                "Clamp the site with a hemostat for 1 hour",
                "Ask the client to lie flat and wait",
                "Irrigate the site with sterile saline"
              ],
              "answer": 1,
              "explanation": "흉관이 빠지면 삽입 부위로 공기가 들어가 기흉이 악화될 수 있습니다. 멸균 폐쇄 드레싱(occlusive dressing)을 적용하고 즉시 보고하며 산소와 호흡 상태를 관찰합니다. 튜브를 다시 넣거나 오래 견자하지 않습니다.",
              "tip": "흉관 탈락 = 폐쇄 드레싱 + 보고"
            },
            {
              "id": "nclex-r4-05",
              "subject": "우선순위·ABCDE",
              "topic": "Burn TBSA",
              "type": "mcq",
              "keyword": "rule of nines · TBSA · burn",
              "stem": "A client has deep partial-thickness burns to the anterior trunk, the entire right arm, and the head. Using the rule of nines shown, what percentage of total body surface area is burned?",
              "diagram": `<svg viewBox="0 0 320 176" role="img" aria-label="Rule of nines burn chart">
  <rect x="0" y="0" width="320" height="176" rx="12" fill="#ffffff"/>
<circle cx="84" cy="34" r="13" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.4"/>
<rect x="67" y="49" width="34" height="52" rx="8" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="52" y="51" width="12" height="48" rx="6" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="104" y="51" width="12" height="48" rx="6" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="68" y="103" width="14" height="54" rx="7" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="86" y="103" width="14" height="54" rx="7" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<circle cx="236" cy="34" r="13" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.4"/>
<rect x="219" y="49" width="34" height="52" rx="8" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="204" y="51" width="12" height="48" rx="6" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="256" y="51" width="12" height="48" rx="6" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="220" y="103" width="14" height="54" rx="7" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<rect x="238" y="103" width="14" height="54" rx="7" fill="#fbeae0" stroke="#cbb3a6" stroke-width="1.2"/>
<text x="84" y="38" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="84" y="80" font-size="9.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="58" y="80" font-size="8" fill="#74899c" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="110" y="80" font-size="8" fill="#74899c" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="74" y="134" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="94" y="134" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="84" y="171" font-size="9" fill="#74899c" text-anchor="middle" font-family="sans-serif">Anterior</text>
<text x="236" y="38" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="236" y="80" font-size="9.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="210" y="80" font-size="8" fill="#74899c" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="262" y="80" font-size="8" fill="#74899c" text-anchor="middle" font-family="sans-serif">9%</text>
<text x="226" y="134" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="246" y="134" font-size="8.5" font-weight="700" fill="#0e2740" text-anchor="middle" font-family="sans-serif">18%</text>
<text x="236" y="171" font-size="9" fill="#74899c" text-anchor="middle" font-family="sans-serif">Posterior</text>
</svg>`,
              "diagramCaption": "Adult rule of nines: head 9%, anterior trunk 18%, each arm 9%, each leg 18%.",
              "choices": ["27%", "45%", "18%", "54%", "36%"],
              "answer": 4,
              "explanation": "성인 9의 법칙에서 몸통 앞면 18%, 팔 한쪽 9%, 머리 9%를 합하면 36%입니다. 화상 면적은 수액량(Parkland)과 중증도 판정의 기준이 됩니다.",
              "tip": "몸통 앞 18 + 팔 한쪽 9 + 머리 9 = 36%"
            },
            {
              "id": "nclex-r4-06",
              "subject": "위임·리더십",
              "topic": "Delegation matching",
              "type": "sata",
              "keyword": "delegation · UAP · stable client",
              "stem": "A nurse is assigning tasks to unlicensed assistive personnel (UAP). Which tasks are appropriate to delegate? Select all that apply.",
              "choices": [
                "Assisting a stable client to the bedside commode",
                "Measuring intake and output for a client with heart failure",
                "Obtaining a blood pressure on a client who is stable",
                "Teaching a client how to perform a fingerstick glucose test",
                "Assessing a postoperative client's incision",
                "Administering a scheduled oral medication"
              ],
              "answer": [0, 1, 2],
              "explanation": "안정 환자의 이동 보조·입출량 측정·혈압 측정은 UAP에게 위임할 수 있습니다. 교육, 사정, 투약은 간호사의 책임이며 위임할 수 없습니다.",
              "tip": "안정된 일상 업무만 위임, 교육·사정·투약은 직접"
            },
            {
              "id": "nclex-r4-07",
              "subject": "위임·리더십",
              "topic": "SBAR content",
              "type": "mcq",
              "keyword": "SBAR · handoff · communication",
              "stem": "A nurse is calling the provider about a client whose condition is worsening. Which statement is the best example of the assessment component of SBAR?",
              "choices": [
                "The client's name is John and the room number is 512",
                "The client's oxygen saturation has dropped and I think the client is developing heart failure",
                "I need an order for a chest x-ray",
                "The client was admitted 3 days ago for pneumonia",
                "The heart rate is 118/min and the blood pressure is 92/58 mm Hg"
              ],
              "answer": 1,
              "explanation": "SBAR의 A(Assessment)는 간호사가 확인한 자료를 바탕으로 한 판단입니다. 환자 이름·병실은 Situation, 입원 배경은 Background, 필요한 처방 요청은 Recommendation에 해당합니다.",
              "tip": "SBAR의 A = 자료에 대한 간호사의 판단"
            },
            {
              "id": "nclex-r4-08",
              "subject": "위임·리더십",
              "topic": "Assignment of unstable client",
              "type": "mcq",
              "keyword": "assignment · acuity · heparin",
              "stem": "A charge nurse is assigning four clients to four nurses. Which client should be assigned to the most experienced nurse?",
              "choices": [
                "A client with stable angina awaiting discharge",
                "A client who needs teaching about a new diet",
                "A client with a fractured wrist in a cast",
                "A client receiving a heparin infusion whose aPTT is 120 seconds",
                "A client requesting pain medication after physical therapy"
              ],
              "answer": 3,
              "explanation": "항응고제 투여 중 aPTT가 매우 길어 출혈 위험이 높은 환자는 경험이 많은 간호사에게 배정합니다. 안정된 협심증, 교육, 단순 골절 환자는 다른 간호사에게 배정할 수 있습니다.",
              "tip": "중증도가 가장 높은 환자 = 경험 많은 간호사"
            },
            {
              "id": "nclex-r4-09",
              "subject": "위임·리더십",
              "topic": "Primary nursing responsibility",
              "type": "mcq",
              "keyword": "scope of practice · care plan · RN",
              "stem": "Which action is the legal responsibility of the registered nurse and cannot be delegated?",
              "choices": [
                "Developing the client's initial nursing care plan",
                "Taking a client's temperature",
                "Assisting with a shower",
                "Changing bed linens",
                "Feeding a client who is blind"
              ],
              "answer": 0,
              "explanation": "초기 간호계획을 세우고 평가하는 책임은 RN의 고유 업무로 위임할 수 없습니다. 체온 측정·샤워 보조·침대 시트 교체는 표준화된 업무로 위임할 수 있습니다.",
              "tip": "간호계획 수립은 RN의 고유 책임"
            },
            {
              "id": "nclex-r4-10",
              "subject": "약리·해독제",
              "topic": "Vancomycin trough",
              "type": "mcq",
              "keyword": "vancomycin · trough · nephrotoxicity",
              "stem": "A client receiving vancomycin has a trough level of 25 mcg/mL and a rising creatinine. Which action should the nurse take first?",
              "choices": [
                "Hold the next dose and notify the provider",
                "Administer the next dose as scheduled",
                "Encourage the client to increase water intake",
                "Document the level as therapeutic",
                "Give the next dose with an antacid"
              ],
              "answer": 0,
              "explanation": "반코마이신 trough가 높고 크레아티닌이 오르면 신독성(nephrotoxicity) 위험이 있습니다. 투여를 보류하고 보고하며, 소변량·청력·신장 기능을 관찰합니다. 목표 trough는 적응증에 따라 다르지만 일반적으로 10~20mcg/mL입니다.",
              "tip": "반코마이신 trough 상승 + 크레아티닌 상승 = 보류·보고"
            },
            {
              "id": "nclex-r4-11",
              "subject": "약리·해독제",
              "topic": "Acetaminophen overdose",
              "type": "mcq",
              "keyword": "acetaminophen · acetylcysteine · liver",
              "stem": "A client is admitted 4 hours after ingesting 20 g of acetaminophen. Which medication should the nurse anticipate?",
              "choices": ["Naloxone", "Acetylcysteine", "Vitamin K", "Protamine sulfate", "Sodium bicarbonate"],
              "answer": 1,
              "explanation": "아세트아미노펜 과다복용은 간 손상을 일으키며 해독제는 아세틸시스테인(acetylcysteine)입니다. 섭취 8~10시간 이내에 시작하는 것이 가장 효과적입니다.",
              "tip": "아세트아미노펜 과다 = 아세틸시스테인(NAC)"
            },
            {
              "id": "nclex-r4-12",
              "subject": "약리·해독제",
              "topic": "PCA opioid",
              "type": "mcq",
              "keyword": "PCA · opioid · naloxone",
              "stem": "A client using a morphine PCA is found unresponsive with a respiratory rate of 8/min. Which action should the nurse take first?",
              "choices": [
                "Increase the PCA demand dose",
                "Encourage the client to sleep",
                "Stop the PCA and administer naloxone",
                "Assess the pain score in 30 minutes",
                "Increase the oxygen flow and reassess in 1 hour"
              ],
              "answer": 2,
              "explanation": "오피오이드 PCA 사용 중 무반응과 호흡수 8회/분은 치명적인 호흡 억제입니다. PCA를 중단하고 산소를 주며 날록손(naloxone)을 투여하고 활력징후를 지속 관찰합니다.",
              "tip": "PCA + 호흡수 8 = PCA 중단·날록손"
            },
            {
              "id": "nclex-r4-13",
              "subject": "약리·해독제",
              "topic": "Potassium administration",
              "type": "mcq",
              "keyword": "potassium chloride · IV push · safety",
              "stem": "A client has a serum potassium of 2.8 mEq/L and an order for potassium chloride. Which action should the nurse take?",
              "choices": [
                "Give the potassium by IV push",
                "Give the potassium undiluted by rapid IV bolus",
                "Withhold the potassium because it is dangerous",
                "Administer the potassium diluted through an infusion pump",
                "Give the potassium intramuscularly"
              ],
              "answer": 3,
              "explanation": "염화칼륨은 절대 정맥으로 밀어 넣지 않으며, 희석해 주입펌프로 시간당 정해진 속도로 투여합니다. 심정지 위험이 있고 자극이 심해 중심정맥 또는 적절한 농도로 주입하며 심전도·소변량을 확인합니다.",
              "tip": "칼륨 = 절대 IV push 금지, 희석해 펌프로"
            },
            {
              "id": "nclex-r4-14",
              "subject": "전해질·ABGA",
              "topic": "Hypercalcemia signs",
              "type": "sata",
              "keyword": "hypercalcemia · confusion · constipation",
              "stem": "A client has a serum calcium level of 12.8 mg/dL. Which findings should the nurse expect? Select all that apply.",
              "choices": [
                "Constipation",
                "Confusion and lethargy",
                "Muscle weakness",
                "Positive Trousseau sign",
                "Tingling around the mouth",
                "Prolonged QT interval"
              ],
              "answer": [0, 1, 2],
              "explanation": "고칼슘혈증(hypercalcemia)에서는 'stones, bones, groans, psychiatric overtones'로 표현되는 신장결석·골통증·변비·복통·혼돈·근력 약화가 나타나고 QT가 짧아집니다. Trousseau·저림·QT 연장은 저칼슘혈증 소견입니다.",
              "tip": "고칼슘혈증 = 결석·골통·복통 + 혼돈, QT 단축"
            },
            {
              "id": "nclex-r4-15",
              "subject": "전해질·ABGA",
              "topic": "Fluid overload",
              "type": "sata",
              "keyword": "fluid overload · crackles · JVD",
              "stem": "A client receiving 0.9% sodium chloride at 200 mL/hr has gained 3 kg in 2 days. Which findings should the nurse report? Select all that apply.",
              "choices": [
                "Crackles in the lung bases",
                "Jugular vein distention",
                "A weight gain of 1 kg since yesterday",
                "Blood pressure 100/60 mm Hg",
                "Urine output of 60 mL/hr",
                "Flat neck veins when sitting"
              ],
              "answer": [0, 1, 2],
              "explanation": "수액 과다(fluid overload)에서는 폐기저부 수포음(crackles), 경정맥 팽창(JVD), 하루 1kg 이상의 급격한 체중 증가가 나타납니다. 저혈압·충분한 소변량·편평한 경정맥은 과다와 거리가 있습니다.",
              "tip": "수액 과다 = 수포음·경정맥 팽창·급격한 체중 증가"
            },
            {
              "id": "nclex-r4-16",
              "subject": "전해질·ABGA",
              "topic": "Hyponatremia correction",
              "type": "mcq",
              "keyword": "hyponatremia · osmotic demyelination · correction rate",
              "stem": "A client with a serum sodium of 112 mEq/L is receiving hypertonic saline. Which statement shows the nurse understands the safe correction rate?",
              "choices": [
                "The sodium level should rise by no more than 8 to 10 mEq/L in 24 hours",
                "The sodium level should return to normal within 2 hours",
                "The sodium level should rise as fast as possible",
                "The sodium level does not need to be rechecked",
                "The sodium level should be checked only when symptoms appear"
              ],
              "answer": 0,
              "explanation": "저나트륨혈증 교정이 너무 빠르면 삼투성 탈수초증후군(osmotic demyelination)이 생길 수 있어 24시간에 8~10mEq/L 이하로 서서히 올립니다. 신경학적 상태와 나트륨을 자주 확인합니다.",
              "tip": "나트륨 교정은 24시간에 8~10mEq/L 이하"
            },
            {
              "id": "nclex-r4-17",
              "subject": "전해질·ABGA",
              "topic": "Metabolic acidosis",
              "type": "mcq",
              "keyword": "DKA · metabolic acidosis · compensation",
              "stem": "A client with diabetic ketoacidosis has the arterial blood gas results shown. Which finding indicates the client is compensating?",
              "diagram": `<svg viewBox="0 0 320 172" role="img" aria-label="Arterial Blood Gas">
  <rect x="0" y="0" width="320" height="172" rx="12" fill="#ffffff"/>
<text x="16" y="22" font-size="10.5" font-weight="700" fill="#0e2740" font-family="sans-serif">Arterial Blood Gas</text>
<path d="M12 30 H308" stroke="#dfe9f2" stroke-width="1"/>
<text x="18" y="46" font-size="9.5" fill="#74899c" font-family="sans-serif">pH (7.35–7.45)</text>
<text x="214" y="46" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">7.30</text>
<path d="M16 55 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="70" font-size="9.5" fill="#74899c" font-family="sans-serif">PaCO₂ (35–45 mm Hg)</text>
<text x="214" y="70" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">30</text>
<path d="M16 79 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="94" font-size="9.5" fill="#74899c" font-family="sans-serif">HCO₃⁻ (22–26 mEq/L)</text>
<text x="214" y="94" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">15</text>
<path d="M16 103 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="118" font-size="9.5" fill="#74899c" font-family="sans-serif">PaO₂ (80–100 mm Hg)</text>
<text x="214" y="118" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">92</text>
<path d="M16 127 H304" stroke="#eef4f9" stroke-width="1"/>
<text x="18" y="142" font-size="9.5" fill="#74899c" font-family="sans-serif">SaO₂ (95–100%)</text>
<text x="214" y="142" font-size="10" font-weight="700" fill="#0e2740" font-family="sans-serif">97%</text>
<text x="18" y="158" font-size="8.5" fill="#74899c" font-family="sans-serif">The client has deep, rapid respirations and dry mucous membranes.</text>
</svg>`,
              "diagramCaption": "Low pH with low bicarbonate and a low PaCO₂.",
              "choices": [
                "The heart rate is 60/min",
                "The respiratory rate is deep and rapid",
                "The urine output is 10 mL/hr",
                "The client is drowsy and confused",
                "The client is drinking large amounts of water"
              ],
              "answer": 1,
              "explanation": "대사성 산증(metabolic acidosis)에서 pH를 올리기 위해 호흡이 깊고 빨라지는 Kussmaul 호흡은 호흡성 보상입니다. 빈뇨·졸림은 보상이 아니라 탈수·산증 악화의 신호입니다.",
              "tip": "대사성 산증 + Kussmaul 호흡 = 호흡성 보상"
            },
            {
              "id": "nclex-r4-18",
              "subject": "응급·감염·안전",
              "topic": "Carbon monoxide",
              "type": "mcq",
              "keyword": "carbon monoxide · 100% oxygen · carboxyhemoglobin",
              "stem": "A client is brought in after being found unconscious in a garage with a running car. Carboxyhemoglobin is 25%. Which action should the nurse take first?",
              "choices": [
                "Give a sedative to prevent agitation",
                "Encourage the client to walk to increase circulation",
                "Administer 100% oxygen",
                "Apply ice packs to the extremities",
                "Obtain an abdominal CT scan immediately"
              ],
              "answer": 2,
              "explanation": "일산화탄소 중독(carbon monoxide poisoning)에서는 100% 산소가 가장 먼저입니다. 필요 시 고압산소를 고려하고, 신경학적 상태·심전도·ABG를 감시합니다.",
              "tip": "일산화탄소 중독 = 100% 산소 먼저"
            },
            {
              "id": "nclex-r4-19",
              "subject": "응급·감염·안전",
              "topic": "Organophosphate exposure",
              "type": "mcq",
              "keyword": "organophosphate · cholinergic · atropine",
              "stem": "A farm worker has excessive salivation, small pupils, and muscle twitching after spraying crops. Which medication should the nurse anticipate?",
              "choices": ["Naloxone", "Flumazenil", "Calcium gluconate", "Atropine", "Insulin infusion"],
              "answer": 3,
              "explanation": "유기인제 중독(organophosphate poisoning)은 콜린성 위기로 침흘림·동공 축소·근섬유다발·기관지 분비 증가를 보입니다. 아트로핀(atropine)을 충분히 투여하고 경우에 따라 프랄리독심을 함께 사용합니다.",
              "tip": "유기인제 중독 = 아트로핀"
            },
            {
              "id": "nclex-r4-20",
              "subject": "응급·감염·안전",
              "topic": "Radiation exposure",
              "type": "sata",
              "keyword": "radiation · shielding · time distance",
              "stem": "A client is admitted after radiation exposure. Which actions should the nurse take? Select all that apply.",
              "choices": [
                "Wear a lead apron and dosimeter if required",
                "Increase the distance from the radiation source",
                "Limit the time spent near the client",
                "Allow visitors to sit close to the client without protection",
                "Place the client in a room near the nurses' station with the door open",
                "Dispose of all personal belongings as radiation waste without assessment"
              ],
              "answer": [0, 1, 2],
              "explanation": "방사선 노출 대응의 원칙은 시간(time)·거리(distance)·차폐(shielding)입니다. 노출 시간을 줄이고 거리를 두며 납치마·선량계를 사용합니다. 안정화 후에는 필수 직원만 접근하고 오염 평가 전 무조건 폐기하지 않습니다.",
              "tip": "방사선 안전 = 시간·거리·차폐"
            },
            {
              "id": "nclex-r4-21",
              "subject": "응급·감염·안전",
              "topic": "Activated charcoal",
              "type": "mcq",
              "keyword": "activated charcoal · airway · poisoning",
              "stem": "Which client should the nurse question receiving activated charcoal?",
              "choices": [
                "A client who is alert after ingesting an unknown pill",
                "A client who is awake and willing to drink",
                "A client who is saline-locked and alert",
                "A client who has an intact gag reflex",
                "A client who is drowsy with a decreased level of consciousness"
              ],
              "answer": 4,
              "explanation": "활성탄은 의식이 저하된 환자에게 투여하면 흡인 위험이 커 금기입니다. 기도가 보호되고 의식이 명료한 환자에서, 투여 후 장음과 배변을 관찰합니다.",
              "tip": "활성탄 = 기도가 보호되지 않으면 금기"
            },
            {
              "id": "nclex-r4-22",
              "subject": "모성·소아",
              "topic": "Cord prolapse",
              "type": "mcq",
              "keyword": "cord prolapse · knee-chest · emergency",
              "stem": "A client in labor has a cord protruding from the vagina. Which action should the nurse take first?",
              "choices": [
                "Place the client in the knee-chest position and call for help",
                "Push the cord back into the vagina",
                "Encourage the client to push with the next contraction",
                "Leave the client supine and wait for the provider",
                "Apply fundal pressure to keep the cord inside"
              ],
              "answer": 0,
              "explanation": "제대탈출(cord prolapse)은 태아 사망을 일으킬 수 있는 응급상황입니다. 무릎-가슴 자세나 트렌델렌버그로 태아 선진부의 압력을 줄이고, 손으로 선진부를 밀어 올려 제대 압박을 완화한 뒤 즉시 제왕절개를 준비합니다.",
              "tip": "제대탈출 = 무릎-가슴 + 선진부 거상 + 응급분만"
            },
            {
              "id": "nclex-r4-23",
              "subject": "모성·소아",
              "topic": "Newborn hypoglycemia",
              "type": "mcq",
              "keyword": "newborn · hypoglycemia · gestational diabetes",
              "stem": "A newborn of a mother with gestational diabetes has a blood glucose of 30 mg/dL and is jittery. Which action should the nurse take first?",
              "choices": [
                "Wait 2 hours and recheck the glucose",
                "Feed the newborn and recheck the glucose",
                "Give the newborn sterile water only",
                "Decrease the environmental temperature",
                "Stop feeding until the glucose is rechecked"
              ],
              "answer": 1,
              "explanation": "임신성 당뇨 산모의 신생아는 고인슐린혈증으로 저혈당(hypoglycemia)이 흔합니다. 40mg/dL 미만이고 증상이 있으면 즉시 수유하고 재측정하며, 지속되면 정맥 포도당을 투여합니다.",
              "tip": "신생아 혈당 40 미만 + 증상 = 수유·재측정·필요 시 포도당"
            },
            {
              "id": "nclex-r4-24",
              "subject": "모성·소아",
              "topic": "Cystic fibrosis care",
              "type": "sata",
              "keyword": "cystic fibrosis · pancreatic enzymes · airway clearance",
              "stem": "A nurse is caring for a child with cystic fibrosis. Which interventions should the nurse include? Select all that apply.",
              "choices": [
                "Administer pancreatic enzymes with meals and snacks",
                "Perform chest physiotherapy and encourage airway clearance",
                "Provide a high-calorie, high-protein diet",
                "Restrict fluids to decrease mucus production",
                "Withhold pancreatic enzymes when the child has diarrhea",
                "Encourage large, low-calorie meals"
              ],
              "answer": [0, 1, 2],
              "explanation": "낭포성섬유증(cystic fibrosis)에서는 췌장효소를 식사·간식과 함께 주고, 기도 청결(chest physiotherapy)·고열량 고단백 식이·충분한 수분이 필요합니다. 효소는 설사가 있어도 임의로 중단하지 않습니다.",
              "tip": "낭포성섬유증 = 식사와 함께 효소 + 기도 청결 + 고열량"
            },
            {
              "id": "nclex-r4-25",
              "subject": "모성·소아",
              "topic": "Suspected child abuse",
              "type": "mcq",
              "keyword": "child abuse · mandatory reporting · safety",
              "stem": "A 2-year-old child has multiple bruises in different stages of healing and a spiral fracture. The caregiver's explanation does not match the injuries. Which action should the nurse take?",
              "choices": [
                "Confront the caregiver and demand an explanation",
                "Send the child home with follow-up instructions",
                "Report the findings to the appropriate child protective agency",
                "Wait for the provider to decide whether to report",
                "Ask the caregiver to sign the child out against medical advice"
              ],
              "answer": 2,
              "explanation": "설명과 맞지 않는 여러 시기의 멍과 나선형 골절은 학대를 시사합니다. 의료인은 아동학대가 의심되면 즉시 신고할 의무가 있으며, 신체검진과 기록, 아동의 안전 확보를 함께 진행합니다.",
              "tip": "학대 의심 = 의무 신고, 귀가시키지 않기"
            }
          ],
          "storeKey": "nclex-r4"
        }
      ]
    }
  ]
};
