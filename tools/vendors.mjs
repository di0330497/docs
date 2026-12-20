// 토픽 분류. 회사·재단이 분명한 것은 벤더로, 그렇지 않은 것은 주제로 묶는다.
// 위에서부터 먼저 맞는 규칙이 이긴다. 배열 순서가 곧 화면에 그려지는 순서다.
export const VENDORS = [
  { id: 'aws',       name: 'Amazon Web Services', sub: 'AWS 클라우드 서비스',
    test: (t) => /^(Amazon|AWS)_/.test(t) || t === 'Elastic_Load_Balancing' },
  { id: 'cncf',      name: 'Cloud Native Computing Foundation', sub: '쿠버네티스 생태계 오픈소스 재단',
    test: (t) => ['Kubernetes', 'Helm', 'Argo_CD', 'Podman', 'podman'].includes(t) }, // podman=CNCF 샌드박스 Podman Container Tools
  { id: 'haproxy',   name: 'HAProxy Technologies', sub: '로드밸런서 · 프록시',
    test: (t) => /^HAProxy/.test(t) },
  { id: 'cisco',     name: 'Cisco Systems', sub: '네트워크 장비와 공인 자격증',
    test: (t) => /^(350-\d+|CCNA|Cisco)/.test(t) },
  { id: 'docker',    name: 'Docker, Inc.', sub: '컨테이너 플랫폼',
    test: (t) => t === 'Docker' },
  { id: 'hashicorp', name: 'HashiCorp', sub: '인프라 자동화 도구',
    test: (t) => ['Terraform', 'Vault', 'Consul', 'Nomad', 'Packer'].includes(t) },
  { id: 'github',    name: 'GitHub', sub: '코드 호스팅과 자동화',
    test: (t) => /^GitHub/.test(t) },
  { id: 'git',       name: 'Git 프로젝트', sub: '분산 버전 관리 오픈소스',
    test: (t) => t === 'Git' },
  { id: 'microsoft', name: 'Microsoft', sub: '서버 운영체제와 클라우드',
    test: (t) => /^(Windows|Azure|Active_Directory)/.test(t) },
  { id: 'fortinet',  name: 'Fortinet', sub: '네트워크 보안 장비',
    test: (t) => /^Forti/.test(t) },
  { id: 'stanford', name: 'Stanford University', sub: '대학 공개 강의',
    test: (t) => /^(CS|EE|STATS|MS&E)\d{2,3}[A-Z]?(_|$)/.test(t) },
  { id: 'neutral',   name: '벤더 중립', sub: '특정 회사에 매이지 않는 방법론·관행',
    test: (t) => ['DevOps', 'CICD', 'CI_CD', 'SRE', 'Agile', 'SDLC', 'ITGC', 'ITSM', 'ITIL'].includes(t) },
  { id: 'opengroup', name: 'The Open Group', sub: '엔터프라이즈 아키텍처 표준',
    test: (t) => /^(TOGAF|ArchiMate)/.test(t) },
  { id: 'ietf',      name: 'Internet Engineering Task Force', sub: '인터넷 프로토콜 표준(RFC)',
    test: (t) => /^(TCP_IP|TCP|UDP|HTTP|DNS|TLS|IPv[46])/.test(t) },

  // ── 주제별 묶음 ──
  // 회사·재단 하나로 묶기 어려운 토픽을 '기타' 한 덩어리에 쌓지 않고 주제로 나눈다.
  { id: 'net-model', name: '네트워크 계층 모델', sub: 'OSI 계층과 계층별 동작 원리',
    test: (t) => /^L[1-5]_Network$/.test(t) },
  { id: 'net-device', name: '네트워크 장비 · 구성', sub: '스위칭 · 무선 · 주소 변환 · 트래픽 분배',
    test: (t) => ['Router_integrated_switching', 'Multiport_MAC_Bridge', 'Wireless_Access_Point_WLAN_AP',
      'WLAN_Controller', 'NAT_Network_Address_Translator', 'VPN_Gateway_L2TP_PPTP',
      'Application_Delivery_Controller_ADC'].includes(t) },
  { id: 'net-security', name: '네트워크 보안', sub: '방화벽 · VPN · 세션 경계',
    test: (t) => ['Packet_Filter_Firewall', 'IPsec_Security_Gateway', 'Session_Border_Controller_SBC',
      'Web_Application_Firewall_WAF'].includes(t) },
  { id: 'database', name: '데이터베이스', sub: '관계형 · 인메모리 오픈소스',
    test: (t) => ['MySQL', 'PostgreSQL', 'Redis', 'Microsoft_SQL_Server', 'Supabase'].includes(t) },
  { id: 'net-infra', name: '네트워크 인프라', sub: '게이트웨이 · 로드밸런서 · 리버스 프록시',
    test: (t) => ['Application_Gateway', 'Load_Balancer', 'Reverse_Proxy'].includes(t) },
  { id: 'os-hardware', name: '운영체제 · 하드웨어', sub: '서버 OS와 PC 하드웨어',
    test: (t) => ['Ubuntu_Server_LTS', 'PC_하드웨어', '조립식_PC_구축', 'GPU'].includes(t) },
  { id: 'it-governance', name: 'IT 거버넌스 · 감리', sub: '감리 기준과 통제 프레임워크',
    test: (t) => ['COBIT', '정보시스템_감리_수행_가이드'].includes(t) },
  { id: 'problem-solving', name: '문제 해결 · 사고법', sub: '구조화 · 컨설팅 · 에센셜리즘',
    test: (t) => ['로지컬_씽킹', '피라미드_원칙', 'McKinsey_Way_맥킨지식_사고와_기술',
      '이슈에서_시작하라_아타카_카즈토_야후_재팬_CSO',
      '보스턴컨설팅그룹_BCG_문제해결의_기술', '에센셜리즘_Essentialism'].includes(t) },
  { id: 'leadership-collab', name: '리더십 · 협업 · 조직', sub: '팀 · 이해관계 · 소통',
    test: (t) => ['엄마_테스트_The_Mom_Test_롭_피츠패트릭',
      '이해관계_기반_접근_Interest-Based_Relational_Approach',
      '조직행동론_Organizational_Behavior',
      '맨먼스_미신_The_Mythical_Man-Month'].includes(t) },
  { id: 'software-engineering', name: '소프트웨어 공학', sub: '요구 · 테스트 · 성숙도 모델',
    test: (t) => ['요구공학', 'Vmodel', 'STLC', 'CMMI'].includes(t) },
  { id: 'architecture', name: '소프트웨어 아키텍처', sub: '설계 원칙과 엔터프라이즈 구조',
    test: (t) => ['Clean_Architecture', 'Domain-Driven_Design', 'Enterprise_Architecture',
      '소프트웨어_아키텍트_엘리베이터_The_Software_Architect_Elevator',
      '엔터프라이즈_아키텍처_전략_Enterprise_Architecture_as_Strategy'].includes(t) },
  { id: 'project-management', name: '프로젝트 관리', sub: '관리 체계와 표준 산출물',
    test: (t) => ['PMBOK', 'Project_Management', '프로젝트_표준_산출물'].includes(t) },
  { id: 'ai', name: '인공지능', sub: '신경망 · 대규모 언어 모델 · 에이전트',
    test: (t) => ['인공신경망', '대규모_언어_모델', 'AI_에이전트', '컨텍스트_엔지니어링', 'Claude',
      'AI', 'GraphRAG', 'LangChain', 'LangGraph', 'LLMOps', 'Ollama'].includes(t) },
  { id: 'test', name: '테스트 · 샘플', sub: '검증용 임시 토픽',
    test: (t) => ['__glossary_test__', '_pipeline_smoke_test_', 'sample-check', 't_lc', 't_s5'].includes(t) },

  { id: 'suse',       name: 'SUSE', sub: '컨테이너 관리와 오픈 인프라',
    test: (t) => /^(Rancher|SUSE)/.test(t) },
  { id: 'etc',       name: '기타', sub: '아직 분류되지 않은 토픽', test: () => true },
];

export const vendorOf = (topic) => VENDORS.find((v) => v.test(topic));

// ── 두 번째 축 : 같은 벤더 안에서 서비스·제품과 공인 자격증을 가른다 ──
// 벤더 한 축만으로는 AWS 그룹에 S3 와 시험 대비서가 한 덩어리로 섞인다.
// 배열 순서가 곧 화면에 그려지는 순서다. 두 test 는 서로 배타적이라 먼저 맞는 쪽 규칙이 필요 없다.
const isCert = (t) =>
  /(^|_)Certified(_|$)/.test(t)          // AWS_Certified_*
  || /^(CCNA|CCNP|CCIE|CCDE)/.test(t)    // Cisco 자격증
  || /^\d{3}-\d{3}_/.test(t)             // 350-401_ENCOR 같은 시험 코드
  || /_(Administrator|Specialist|Professional|Associate)$/.test(t);

export const KINDS = [
  { id: 'product', name: '서비스 · 제품', test: (t) => !isCert(t) },
  { id: 'cert',    name: '공인 자격증',   test: isCert },
];

export const kindOf = (topic) => KINDS.find((k) => k.test(topic));
