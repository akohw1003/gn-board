/********************************************************************
 * [강남담당 게시판] 로그인 비밀번호 및 26개 지점장 명단 관리 파일 (stores.js)
 * - 인사이동으로 지점장 변경 시 아래 목록에서 성명(manager), 사번(empNo),
 *   생년월일 6자리(birth), 담당 실행팀(exec)만 수정 후 저장(Commit)하세요.
 ********************************************************************/

window.AUTH_CONFIG = {
  ADMIN_PIN: "7273", // 👑 관리자 모드 접속 비밀번호 (4자리)
  EXEC_PIN: "1234"   // 🏃 실행팀 모드 접속 비밀번호 (4자리)
};

window.STORES = [
  // ================= [임찬울 권역 : 7개점] =================
  { id: 'S14', name: '문정본점',      manager: '신현수', empNo: '13838', birth: '871207', exec: '임찬울' },
  { id: 'S15', name: '분당본점',      manager: '김현식', empNo: '15940', birth: '700112', exec: '임찬울' },
  { id: 'S16', name: '모란점',        manager: '안경현', empNo: '11951', birth: '820226', exec: '임찬울' },
  { id: 'S17', name: '죽전본점',      manager: '이충열', empNo: '12123', birth: '781005', exec: '임찬울' },
  { id: 'S18', name: '광명소하점',    manager: '진시호', empNo: '15943', birth: '791119', exec: '임찬울' },
  { id: 'S19', name: '이케아 광명점', manager: '김한준', empNo: '13518', birth: '841018', exec: '임찬울' },
  { id: 'S20', name: '수지점',        manager: '강태수', empNo: '10755', birth: '690301', exec: '임찬울' },

  // ================= [이현우 권역 : 6개점] =================
  { id: 'S01', name: 'LG전자 플래그십 D5', manager: '이동진', empNo: '12237', birth: '850227', exec: '이현우' },
  { id: 'S02', name: '대치본점',      manager: '신재혁', empNo: '19784', birth: '711223', exec: '이현우' },
  { id: 'S03', name: '강동본점',      manager: '여진구', empNo: '11810', birth: '820109', exec: '이현우' },
  { id: 'S04', name: '고덕점',        manager: '김새롬', empNo: '15456', birth: '861112', exec: '이현우' },
  { id: 'S05', name: '송파점',        manager: '노광용', empNo: '14043', birth: '811113', exec: '이현우' },
  { id: 'S06', name: '미사본점',      manager: '정병삼', empNo: '11884', birth: '790530', exec: '이현우' },

  // ================= [김관수 권역 : 7개점] =================
  { id: 'S07', name: '서초본점',      manager: '이성관', empNo: '14560', birth: '831116', exec: '김관수' },
  { id: 'S08', name: '반포점',        manager: '정승우', empNo: '14411', birth: '870929', exec: '김관수' },
  { id: 'S09', name: '금천본점',      manager: '지승하', empNo: '15746', birth: '790905', exec: '김관수' },
  { id: 'S10', name: '봉천센트럴점',  manager: '임상두', empNo: '13863', birth: '830818', exec: '김관수' },
  { id: 'S11', name: '관악점',        manager: '최광욱', empNo: '12879', birth: '841029', exec: '김관수' },
  { id: 'S12', name: '이수점',        manager: '이승화', empNo: '16981', birth: '860819', exec: '김관수' },
  { id: 'S13', name: '상도점',        manager: '신민수', empNo: '13802', birth: '820226', exec: '김관수' },

  // ================= [문석호 권역 : 6개점] =================
  { id: 'S21', name: '강서본점',      manager: '조주형', empNo: '10628', birth: '760129', exec: '문석호' },
  { id: 'S22', name: '구로본점',      manager: '여명구', empNo: '11615', birth: '790926', exec: '문석호' },
  { id: 'S23', name: '양천점',        manager: '이운순', empNo: '12035', birth: '821212', exec: '문석호' },
  { id: 'S24', name: '서울양평220점', manager: '김동균', empNo: '12176', birth: '771122', exec: '문석호' },
  { id: 'S25', name: '목동점',        manager: '한석훈', empNo: '13876', birth: '881212', exec: '문석호' },
  { id: 'S26', name: '문래점',        manager: '이정수', empNo: '11643', birth: '790713', exec: '문석호' }
];