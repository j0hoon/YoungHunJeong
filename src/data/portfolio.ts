export type Lang = 'en' | 'kr'

export interface BiText {
  en: string
  kr: string
}

export interface NewsItem {
  date: BiText
  text: BiText
}

export interface PaperFigure {
  src: string
  alt: string
  caption: BiText
}

export interface Publication {
  id: string
  badge: BiText
  title: string
  authors: { name: string; isMe?: boolean }[]
  venue: BiText
  summary: BiText
  thumb: string
  thumbAlt: string
  doi?: string
  bibtex?: string
  preprint?: {
    badge: BiText
    abstract: BiText[]
    figures: PaperFigure[]
    contributions: { title: BiText; body: BiText }[]
  }
}

export interface ProjectItem {
  id: string
  title: BiText
  period: BiText
  org: BiText
  figures: { src: string; caption: BiText }[]
  description: BiText
  tech: string[]
  preprintIds?: { id: string; label: BiText }[]
}

export interface CvEntry {
  period: BiText
  title: BiText
  org: BiText
  bullets?: BiText[]
}

export const UI_TEXT = {
  nav: {
    about: { en: 'about', kr: '소개' },
    publications: { en: 'publications', kr: '논문' },
    projects: { en: 'projects', kr: '프로젝트' },
    cv: { en: 'cv', kr: '이력서' },
  },
  sections: {
    news: { en: 'News', kr: '최근 소식' },
    publications: { en: 'Selected Publications', kr: '주요 논문 실적' },
    projects: { en: 'Selected Projects', kr: '주요 프로젝트' },
  },
  buttons: {
    preprint: { en: 'Preprint', kr: '프리프린트' },
    doi: { en: 'DOI', kr: 'DOI' },
    bibtex: { en: 'BibTeX', kr: 'BibTeX' },
    copied: { en: 'Copied!', kr: '복사됨!' },
    backHome: { en: '← Back to Homepage', kr: '← 홈으로 돌아가기' },
    publishedPaper: { en: 'Published Paper (DOI)', kr: '게재 논문 보기 (DOI)' },
    printPdf: { en: 'Print / Save PDF', kr: '인쇄 / PDF 저장' },
    email: { en: 'Email', kr: '이메일' },
    cv: { en: 'CV', kr: '이력서' },
  },
  preprintLabels: {
    abstract: { en: 'Abstract', kr: '초록 (Abstract)' },
    figures: { en: 'Key Figures', kr: '핵심 그림' },
    contributions: { en: 'Key Contributions', kr: '주요 기여' },
    bibtex: { en: 'BibTeX', kr: 'BibTeX 인용' },
  },
  cv: {
    title: { en: 'Curriculum Vitae', kr: '이력서 (Curriculum Vitae)' },
    subtitle: {
      en: 'Younghun Jeong (정영훈) · Autonomous Driving Planning Engineer',
      kr: '정영훈 (Younghun Jeong) · 자율주행 플래닝 엔지니어',
    },
    tocTitle: { en: 'Table of Contents', kr: '목차' },
    sections: {
      basics: { en: 'Basics', kr: '기본 정보' },
      work: { en: 'Work Experience', kr: '경력' },
      education: { en: 'Education', kr: '학력' },
      publications: { en: 'Publications', kr: '논문' },
      awards: { en: 'Awards & Honors', kr: '수상 및 자격' },
      skills: { en: 'Skills', kr: '기술 스택' },
      interests: { en: 'Interests', kr: '관심 분야' },
    },
    basicsLabels: {
      name: { en: 'Name', kr: '이름' },
      position: { en: 'Position', kr: '소속 / 직무' },
      email: { en: 'Email', kr: '이메일' },
      github: { en: 'GitHub', kr: 'GitHub' },
      linkedin: { en: 'LinkedIn', kr: 'LinkedIn' },
      location: { en: 'Location', kr: '지역' },
      languages: { en: 'Languages', kr: '언어' },
    },
  },
  footer: {
    en: '© 2026 Younghun Jeong · Hosted on GitHub Pages',
    kr: '© 2026 정영훈 (Younghun Jeong) · GitHub Pages',
  },
}

export const PROFILE = {
  email: 'riverwind97@gmail.com',
  github: 'https://github.com/j0hoon',
  linkedin: 'https://www.linkedin.com/in/younghun-jeong-61463b373/',
  a2zUrl: 'https://autoa2z.co.kr/',
  ajouUrl: 'https://www.ajou.ac.kr/',
  location: { en: 'Suwon / Yongin, South Korea', kr: '경기도 수원 / 용인' },
  captionOrg: { en: 'Autonomous a2z', kr: '오토노머스에이투지' },
  position: {
    en: 'Autonomous Driving Planning Engineer, Autonomous a2z',
    kr: '자율주행 플래닝 엔지니어, 오토노머스에이투지(Autonomous a2z)',
  },
  languages: {
    en: 'Korean (Native), English (OPIc IH, Aug. 2024)',
    kr: '한국어 (모국어), 영어 (OPIc IH, 2024.08)',
  },
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    date: { en: 'Feb 2026', kr: '2026.02' },
    text: {
      en: 'First-author journal paper on Active-Curriculum Learning for vehicle collision prediction was published in Transactions of KSAE.',
      kr: '능동-커리큘럼 학습 기반 차량 간 충돌 예측 연구 논문(1저자)이 한국자동차공학회논문집(KSAE)에 게재되었습니다.',
    },
  },
  {
    date: { en: 'Sep 2025', kr: '2025.09' },
    text: {
      en: 'Joined Autonomous a2z as a Planning Engineer in the Autonomous Driving Advanced Development Team.',
      kr: '오토노머스에이투지(Autonomous a2z) 자율주행선행개발팀에 플래닝 엔지니어로 합류했습니다.',
    },
  },
  {
    date: { en: 'Aug 2025', kr: '2025.08' },
    text: {
      en: 'Graduated with M.S. in AI Mobility Engineering from Ajou University.',
      kr: '아주대학교 AI모빌리티공학(D.N.A.+ 융합대학원) 석사 학위를 취득했습니다.',
    },
  },
  {
    date: { en: 'Nov 2024', kr: '2024.11' },
    text: {
      en: 'Received the Best Dialogue Award at 2024 APAC 22 (Asia Pacific Automotive Engineering Conference).',
      kr: '2024 APAC 22(아시아태평양 자동차공학 학술대회)에서 Best Dialogue Award를 수상했습니다.',
    },
  },
]

export const PUBLICATIONS: Publication[] = [
  {
    id: 'acl-collision-2026',
    badge: { en: 'KSAE 2026', kr: 'KSAE 2026 · 1저자' },
    title:
      'A Study on Active-curriculum Learning with Consideration of Dataset Balancing Based on Virtual and Real Driving Data for Vehicle Collision Prediction',
    authors: [
      { name: 'Younghun Jeong', isMe: true },
      { name: 'Nayoung Oh' },
      { name: 'Bongsob Song' },
      { name: 'Jangho Shin' },
    ],
    venue: {
      en: 'Transactions of the Korean Society of Automotive Engineers (KSAE), Vol. 34, No. 2, pp. 267–279, Feb. 2026.',
      kr: '한국자동차공학회논문집 (Transactions of KSAE), 제34권 제2호, pp. 267–279, 2026년 2월.',
    },
    summary: {
      en: 'Proposes an Active-Curriculum Learning framework combining scenario/class-balanced virtual simulation data and real-driving logs to reduce real-world false positive warnings in vehicle collision prediction.',
      kr: '시뮬레이션과 실도로 데이터의 시나리오·클래스 균형 샘플링 및 난이도 기반 능동-커리큘럼 학습을 결합하여, 실도로 주행에서의 충돌 예측 오판단을 완화하는 프레임워크를 제안했습니다.',
    },
    thumb: 'assets/figures/acl-loop.png',
    thumbAlt: 'Active-Curriculum Learning Loop',
    doi: 'https://doi.org/10.7467/KSAE.2026.34.2.267',
    bibtex: `@article{jeong2026active,
  title={A Study on Active-curriculum Learning with Consideration of Dataset Balancing Based on Virtual and Real Driving Data for Vehicle Collision Prediction},
  author={Jeong, Younghun and Oh, Nayoung and Song, Bongsob and Shin, Jangho},
  journal={Transactions of the Korean Society of Automotive Engineers},
  volume={34},
  number={2},
  pages={267--279},
  year={2026},
  doi={10.7467/KSAE.2026.34.2.267}
}`,
    preprint: {
      badge: {
        en: 'Author Preprint Summary · KSAE 2026',
        kr: '저자 프리프린트 요약 · KSAE 2026',
      },
      abstract: [
        {
          en: 'Deep learning-based vehicle collision prediction models trained predominantly on virtual simulation datasets often suffer from domain shift and excessive false positive warnings when deployed on real-world roads. To address this sim-to-real generalization gap without compromising safety-critical recall, we propose an Active-Curriculum Learning (ACL) framework that jointly considers scenario-catalog balancing, class balancing, and sample difficulty scheduling across virtual (IPG CarMaker) and real-driving Field Operational Test (FOT) datasets.',
          kr: '가상 시뮬레이션 데이터 위주로 학습된 딥러닝 기반 차량 충돌 예측 모델은 실도로 주행 환경에 적용 시 도메인 격차로 인해 과도한 오판단(False Positive) 경고를 유발하는 한계가 있습니다. 본 연구는 안전 필수 상황의 탐지 성능을 유지하면서 Sim-to-Real 일반화 성능을 확보하기 위해, 시나리오 카탈로그 균형·클래스 균형·난이도 기반 스케줄링을 통합한 능동-커리큘럼 학습(Active-Curriculum Learning, ACL) 프레임워크를 제안합니다.',
        },
        {
          en: 'Starting from 14 traffic-accident-based simulation scenarios (TAAS/IGLAD) combined with 25 hours (1,787 km) of real-road driving data, the proposed framework measures sample difficulty via collision-risk and scene complexity metrics, progressively schedules training batches (discrete Baby-step and continuous Linear schedulers), and iteratively queries informative real-driving false positive events for targeted scenario augmentation and retraining.',
          kr: '교통사고 통계(TAAS/IGLAD) 기반 14종 시뮬레이션 시나리오(IPG CarMaker)와 25시간(1,787km)의 실도로 주행 데이터를 결합하고, 충돌 위험도와 장면 복잡도 지표로 데이터 난이도를 정량화했습니다. 이산형(Baby-step) 및 연속형(Linear) 스케줄러로 학습 배치를 점진적으로 구성하고, 실도로 오판단 이벤트를 능동적으로 질의·증강하여 반복 재학습하는 체계를 검증했습니다.',
        },
      ],
      figures: [
        {
          src: 'assets/figures/acl-loop.png',
          alt: 'Active-Curriculum Learning Loop',
          caption: {
            en: 'Fig. 1. Overview of the proposed Active-Curriculum Learning (ACL) loop integrating scenario/class-balanced initialization, difficulty measurement, curriculum scheduling, and active querying.',
            kr: '그림 1. 시나리오·클래스 균형 초기화, 난이도 정량화, 커리큘럼 스케줄링 및 능동 질의를 통합한 능동-커리큘럼 학습(ACL) 루프 구조.',
          },
        },
        {
          src: 'assets/figures/acl-dataset-dist.png',
          alt: 'Collision Mode Dataset Distribution',
          caption: {
            en: 'Fig. 2. Dataset distribution across collision mode ground-truth categories and iterative training stages, addressing severe class imbalance between safe driving and safety-critical collision modes.',
            kr: '그림 2. 반복 학습 단계별 충돌 모드(Collision Mode) 데이터 분포. 정상 주행과 위험 충돌 모드 간의 극심한 클래스 불균형을 완화하는 과정을 보여줍니다.',
          },
        },
        {
          src: 'assets/figures/real-driving-bev.png',
          alt: 'Real-driving camera and Bird-eye view validation',
          caption: {
            en: 'Fig. 3. Real-road validation example showing front/rear camera views and reconstructed Bird’s-Eye View (BEV) multi-vehicle trajectories for false positive event analysis.',
            kr: '그림 3. 실도로 검증 사례: 전·후방 카메라 영상과 오판단 이벤트 분석을 위해 재구성한 Bird’s-Eye View(BEV) 다중 차량 궤적.',
          },
        },
      ],
      contributions: [
        {
          title: { en: 'Sim-to-Real Dataset Balancing', kr: '시뮬레이션-실도로 데이터 균형화' },
          body: {
            en: 'Combines 14 TAAS/IGLAD-based virtual scenarios with real-driving FOT logs under scenario-balanced and class-balanced sampling.',
            kr: 'TAAS/IGLAD 기반 14종 가상 시나리오와 실도로 주행 로그를 시나리오·클래스 균형 샘플링으로 통합했습니다.',
          },
        },
        {
          title: { en: 'Active-Curriculum Loop', kr: '능동-커리큘럼 학습 루프' },
          body: {
            en: 'Integrates difficulty measurement (complexity & risk) with discrete/continuous training schedulers and active false-positive querying.',
            kr: '복잡도·위험도 기반 난이도 측정기, 이산/연속 학습 스케줄러, 오판단 능동 질의 루프를 결합했습니다.',
          },
        },
        {
          title: { en: 'Safety-Oriented Validation', kr: 'SOTIF 관점의 실도로 안전성 검증' },
          body: {
            en: 'Substantially reduces real-driving false positive warnings while improving collision prediction reliability aligned with ISO 21448 (SOTIF).',
            kr: 'ISO 21448(SOTIF) 관점의 오판단 분석과 취약 시나리오 증강을 통해 실도로 오판단을 크게 낮추고 예측 신뢰성을 높였습니다.',
          },
        },
      ],
    },
  },
  {
    id: 'transformer-multitask-2024',
    badge: { en: 'KSAE 2024', kr: 'KSAE 2024 · 공저자' },
    title:
      'Multi-Task Prediction of Collision and Trajectories Based on Transformer Network for Safety-Critical Scenarios of Automated Vehicles',
    authors: [
      { name: 'Sungwoo Lee' },
      { name: 'Younghun Jeong', isMe: true },
      { name: 'Bongsob Song' },
    ],
    venue: {
      en: 'Transactions of the Korean Society of Automotive Engineers (KSAE), Vol. 32, No. 10, pp. 843–852, Oct. 2024.',
      kr: '한국자동차공학회논문집 (Transactions of KSAE), 제32권 제10호, pp. 843–852, 2024년 10월.',
    },
    summary: {
      en: 'Introduces a parallel Multi-Task Transformer that jointly predicts collision risk and future trajectories for multiple surrounding vehicles in real time on an embedded ROS platform.',
      kr: '다중 주변 차량의 충돌 위험과 미래 궤적을 병렬적으로 동시 예측하는 Multi-Task Transformer 구조를 제안하고, 임베디드 ROS 환경에서 실시간성을 검증했습니다.',
    },
    thumb: 'assets/figures/real-driving-bev.png',
    thumbAlt: 'Real-driving BEV multi-vehicle trajectory validation',
    doi: 'https://doi.org/10.7467/KSAE.2024.32.10.843',
    bibtex: `@article{lee2024multitask,
  title={Multi-Task Prediction of Collision and Trajectories Based on Transformer Network for Safety-Critical Scenarios of Automated Vehicles},
  author={Lee, Sungwoo and Jeong, Younghun and Song, Bongsob},
  journal={Transactions of the Korean Society of Automotive Engineers},
  volume={32},
  number={10},
  pages={843--852},
  year={2024},
  doi={10.7467/KSAE.2024.32.10.843}
}`,
    preprint: {
      badge: {
        en: 'Author Preprint Summary · KSAE 2024',
        kr: '저자 프리프린트 요약 · KSAE 2024',
      },
      abstract: [
        {
          en: 'Predicting both collision risk and future motion trajectories of multiple surrounding vehicles in real time is essential for safety-critical decision-making and planning in automated vehicles. Sequential autoregressive architectures struggle to scale when the number of surrounding agents increases in dense traffic.',
          kr: '자율주행 차량의 안전 필수 판단 및 플래닝을 위해서는 다중 주변 차량의 충돌 위험과 미래 궤적을 실시간으로 예측하는 것이 중요합니다. 기존 순차적(Autoregressive) 구조는 혼잡한 교통 환경에서 주변 차량 수가 늘어날수록 추론 지연이 커지는 한계가 있습니다.',
        },
        {
          en: 'In this work, we present a parallel Multi-Task Transformer architecture that processes 1-second historical state sequences of surrounding vehicles and jointly outputs both collision mode probability and 1-second future trajectories through shared encoder-decoder representations. The proposed model achieves real-time inference on an embedded ROS environment even with multiple surrounding vehicles.',
          kr: '본 논문에서는 주변 차량의 과거 1초 상태 시계열을 병렬 처리하여 공유 인코더-디코더 표현으로부터 충돌 모드 확률과 1초 미래 궤적을 동시에 출력하는 Multi-Task Transformer 구조를 제안합니다. 제안 모델은 다중 주변 차량이 존재하는 환경에서도 임베디드 ROS 기반 실시간 추론 성능을 달성했습니다.',
        },
      ],
      figures: [
        {
          src: 'assets/figures/transformer-arch.png',
          alt: 'Multi-Task Transformer Architecture',
          caption: {
            en: 'Fig. 1. Multi-Task Transformer network architecture taking historical state sequences of surrounding vehicles to jointly predict collision risk (Safe / Collision Mode) and future trajectories.',
            kr: '그림 1. 주변 차량 과거 상태 시계열을 입력받아 충돌 위험(Safe / Collision Mode)과 미래 궤적을 동시에 예측하는 Multi-Task Transformer 네트워크 구조.',
          },
        },
        {
          src: 'assets/figures/real-driving-bev.png',
          alt: 'Real-road BEV validation',
          caption: {
            en: 'Fig. 2. Multi-vehicle trajectory prediction validation on real-road driving data (front/rear camera views and Bird’s-Eye View trajectory comparison).',
            kr: '그림 2. 실도로 주행 데이터 기반 다중 차량 궤적 예측 검증 결과 (전·후방 카메라 영상 및 Bird’s-Eye View 궤적 비교).',
          },
        },
      ],
      contributions: [
        {
          title: { en: 'Joint Multi-Task Prediction', kr: '충돌·궤적 동시 멀티태스크 예측' },
          body: {
            en: 'Simultaneously predicts collision risk classification and future vehicle trajectories from a unified Transformer backbone.',
            kr: '단일 트랜스포머 백본에서 충돌 위험 분류와 미래 궤적 회귀를 동시에 수행합니다.',
          },
        },
        {
          title: { en: 'Real-Time Multi-Agent Scalability', kr: '다중 차량 실시간 병렬 추론' },
          body: {
            en: 'Parallel processing enables low-latency inference on embedded ROS hardware even in dense multi-vehicle scenes.',
            kr: '병렬 처리 구조를 통해 주변 차량 수가 증가하는 혼잡 환경에서도 임베디드 ROS 실시간성을 유지합니다.',
          },
        },
        {
          title: { en: 'Safety-Critical Scenario Verification', kr: '안전 필수 시나리오 검증' },
          body: {
            en: 'Validated across diverse safety-critical traffic scenarios and real-road driving logs.',
            kr: '다양한 안전 필수 교통 시나리오와 실도로 주행 로그에서 예측 성능을 검증했습니다.',
          },
        },
      ],
    },
  },
  {
    id: 'ms-thesis-2025',
    badge: { en: 'M.S. Thesis', kr: '석사 학위논문' },
    title:
      'Active-Curriculum Learning for Vehicle Collision Prediction based on False Positive Event Analysis of Real-Driving Data',
    authors: [{ name: 'Younghun Jeong', isMe: true }],
    venue: {
      en: 'Graduate School of Ajou University, Department of Data, Networks, and AI (AI Mobility Engineering), Aug. 2025. (Advisor: Prof. Bongsob Song)',
      kr: '아주대학교 일반대학원 AI모빌리티공학과(D.N.A.+ 융합대학원), 2025년 8월. (지도교수: 송봉섭)',
    },
    summary: {
      en: 'Systematically analyzes false positive events on real-road driving logs under ISO 21448 (SOTIF) perspectives and augments corner-case scenarios for iterative Active-Curriculum retraining.',
      kr: '실도로 주행 로그의 오판단 이벤트를 ISO 21448(SOTIF) 관점에서 체계적으로 분석하고, 취약 시나리오 증강 및 반복적 능동-커리큘럼 재학습 체계를 정립한 석사 학위논문입니다.',
    },
    thumb: 'assets/figures/acl-dataset-dist.png',
    thumbAlt: 'Dataset distribution across collision modes',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'a2z-planning',
    title: {
      en: 'Real-Vehicle Cut-in Decision & Longitudinal Speed Planning',
      kr: '실차 비정형 도로 끼어들기 판단 및 종방향 속도 계획',
    },
    period: { en: '2025.09 – Present', kr: '2025.09 – 현재' },
    org: {
      en: 'Autonomous a2z · Autonomous Driving Advanced Development Team',
      kr: '오토노머스에이투지(Autonomous a2z) · 자율주행선행개발팀',
    },
    figures: [
      {
        src: 'assets/figures/cutin-prediction.png',
        caption: {
          en: 'HD-Map & Motion Model Trajectory Prediction',
          kr: '정밀도로지도 및 운동 모델 융합 궤적 예측',
        },
      },
      {
        src: 'assets/figures/cutin-jerk.png',
        caption: {
          en: 'Cut-in Longitudinal Acceleration & Jerk Profile Analysis',
          kr: '끼어들기 구간 종방향 가속도 및 Jerk 프로파일 분석',
        },
      },
    ],
    description: {
      en: 'Developing real-vehicle behavior decision and longitudinal speed planning modules for urban and unstructured road environments. Fuses Kalman Filter / IMM state estimation with HD-map lane geometry constraints to predict surrounding vehicle paths, detects cut-in maneuvers within a Frenet-frame corridor using hysteresis filtering, and generates smooth jerk-constrained velocity profiles. Validated continuously through an automated log-replay & MORAI scenario verification pipeline.',
      kr: '도심 및 비정형 도로 주행을 위한 실차 판단·종방향 속도 계획 로직을 개발하고 있습니다. 칼만필터(IMM) 기반 객체 상태 추정과 정밀도로지도 차선 형상 제약을 융합해 주변 차량 궤적을 예측하고, Frenet 주행 통로 기반 끼어들기 판단(히스테리시스 오판단 억제) 및 Jerk 제약 종방향 속도 프로파일을 생성합니다. 또한 실차 로그 및 MORAI 시나리오 기반 자동 검증 파이프라인으로 정량·정성 평가를 수행합니다.',
    },
    tech: ['C/C++', 'Linux', 'Frenet Planning', 'Kalman Filter / IMM', 'HD Map', 'MORAI', 'Python'],
  },
  {
    id: 'hyundai-collision-prediction',
    title: {
      en: 'Deep Learning-Based Vehicle-to-Vehicle Collision Prediction & Sim-to-Real Validation',
      kr: '딥러닝 기반 차량 간 충돌 예측 및 시뮬레이션-실도로 검증 체계 구축',
    },
    period: { en: '2024.03 – 2025.08', kr: '2024.03 – 2025.08' },
    org: {
      en: 'Ajou University · Hyundai Motor Company Industry-Academia Collaboration',
      kr: '아주대학교 · 현대자동차 산학협력 과제',
    },
    figures: [
      {
        src: 'assets/figures/transformer-arch.png',
        caption: {
          en: 'Multi-Task Transformer (Collision + Trajectory)',
          kr: 'Multi-Task Transformer (충돌·궤적 동시 예측)',
        },
      },
      {
        src: 'assets/figures/prediction-validation.png',
        caption: {
          en: 'Quantitative & Qualitative Prediction Validation Pipeline',
          kr: '정량·정성 예측 성능 검증 파이프라인',
        },
      },
    ],
    description: {
      en: 'Designed a real-time Multi-Task Transformer for joint collision risk and trajectory prediction of surrounding vehicles, alongside an automated MongoDB-backed Active-Curriculum Learning pipeline. Combined accident-statistics-based IPG CarMaker scenarios with real-road FOT logs to analyze false positive events and improve sim-to-real reliability on an embedded ROS environment.',
      kr: '주변 다중 차량의 충돌 위험과 미래 궤적을 실시간으로 동시 예측하는 Multi-Task Transformer와 MongoDB 기반 자동화 능동-커리큘럼 학습 파이프라인을 구축했습니다. 교통사고 통계 기반 IPG CarMaker 시나리오와 실도로 주행 데이터를 결합해 오판단 이벤트를 분석하고 임베디드 ROS 환경에서 실도로 일반화 성능을 검증했습니다.',
    },
    tech: ['PyTorch', 'Transformer', 'Active-Curriculum Learning', 'IPG CarMaker', 'MongoDB', 'ROS'],
    preprintIds: [
      { id: 'acl-collision-2026', label: { en: "Preprint (KSAE '26)", kr: "프리프린트 (KSAE '26)" } },
      { id: 'transformer-multitask-2024', label: { en: "Preprint (KSAE '24)", kr: "프리프린트 (KSAE '24)" } },
    ],
  },
]

export const CV_WORK: CvEntry[] = [
  {
    period: { en: '2025.09 – Present', kr: '2025.09 – 현재' },
    title: {
      en: 'Planning Engineer, Autonomous Driving Advanced Development Team',
      kr: '연구원 (플래닝), 자율주행선행개발팀',
    },
    org: { en: 'Autonomous a2z · Korea', kr: '오토노머스에이투지 (Autonomous a2z)' },
    bullets: [
      {
        en: 'Developing real-vehicle behavior decision-making (Frenet-frame cut-in detection with hysteresis) and jerk-constrained longitudinal speed planning.',
        kr: '실차 자율주행을 위한 Frenet 기반 끼어들기 판단(히스테리시스 오판단 억제) 및 Jerk 제약 종방향 속도 계획 로직 개발.',
      },
      {
        en: 'Fusing Kalman Filter / IMM state estimation with HD-map lane geometry constraints for multi-object trajectory prediction in C/C++.',
        kr: 'C/C++ 기반 칼만필터(IMM) 객체 상태 추정과 정밀도로지도 차선 형상 제약 융합 다중 객체 궤적 예측 고도화.',
      },
      {
        en: 'Building automated quantitative and qualitative verification pipelines across MORAI scenarios and real-vehicle driving logs.',
        kr: 'MORAI 시나리오 및 실차 주행 로그 기반 정량·정성 자동 검증 파이프라인 구축 및 파라미터 튜닝.',
      },
    ],
  },
]

export const CV_EDUCATION: CvEntry[] = [
  {
    period: { en: '2023.03 – 2025.08', kr: '2023.03 – 2025.08' },
    title: {
      en: 'M.S. in Data, Networks, and AI (AI Mobility Engineering)',
      kr: '아주대학교 일반대학원 AI모빌리티공학과 석사 (D.N.A.+ 융합대학원)',
    },
    org: {
      en: 'Ajou University, Suwon, Korea · GPA 3.85 / 4.5 · Advisor: Prof. Bongsob Song',
      kr: '아주대학교 (수원) · 평점 3.85 / 4.5 · 지도교수: 송봉섭',
    },
    bullets: [
      {
        en: 'Thesis: Active-Curriculum Learning for Vehicle Collision Prediction based on False Positive Event Analysis of Real-Driving Data.',
        kr: '학위논문: 실도로 주행 데이터에 대한 오판단 분석 기반 차량 간 충돌 예측 알고리즘에 대한 능동-커리큘럼 학습 연구.',
      },
      {
        en: 'Hyundai Motor Company collaboration on real-time Transformer collision/trajectory prediction and sim-to-real SOTIF validation.',
        kr: '현대자동차 산학협력: 실시간 트랜스포머 충돌·궤적 예측 모델 및 Sim-to-Real SOTIF 검증 체계 연구.',
      },
    ],
  },
  {
    period: { en: '2017.03 – 2023.02', kr: '2017.03 – 2023.02' },
    title: {
      en: 'B.S. in Mechanical Engineering',
      kr: '아주대학교 기계공학과 학사',
    },
    org: {
      en: 'Ajou University, Suwon, Korea · GPA 3.53 / 4.5',
      kr: '아주대학교 (수원) · 평점 3.53 / 4.5',
    },
  },
]

export const CV_AWARDS: CvEntry[] = [
  {
    period: { en: '2024.11', kr: '2024.11' },
    title: { en: 'Best Dialogue Award', kr: 'Best Dialogue Award' },
    org: {
      en: '2024 APAC 22 (Asia Pacific Automotive Engineering Conference)',
      kr: '2024 APAC 22 (아시아태평양 자동차공학 학술대회)',
    },
  },
  {
    period: { en: '2022.12', kr: '2022.12' },
    title: { en: 'Encouragement Award', kr: '장려상 (Encouragement Award)' },
    org: {
      en: 'Autonomous Mobility Competition · Mando & HL Klemove',
      kr: '자율주행 모빌리티 경진대회 · 만도 & HL 클레무브',
    },
  },
]

export const CV_SKILLS: { category: BiText; items: string[] }[] = [
  {
    category: { en: 'Languages & Systems', kr: '언어 및 시스템' },
    items: ['C / C++', 'Python', 'PyTorch', 'ROS / ROS 2', 'Linux', 'Git'],
  },
  {
    category: { en: 'Planning & Prediction', kr: '플래닝 및 예측' },
    items: [
      'Longitudinal Speed Planning',
      'Frenet Decision-Making',
      'Kalman Filter / IMM',
      'Trajectory Prediction',
      'Transformer / ACL',
    ],
  },
  {
    category: { en: 'Simulation & Verification', kr: '시뮬레이션 및 검증' },
    items: ['MORAI', 'IPG CarMaker', 'Log-Replay Evaluation', 'MongoDB'],
  },
  {
    category: { en: 'Safety & Standards', kr: '안전 표준' },
    items: ['ISO 21448 (SOTIF)', 'ISO/PAS 8800', 'Scenario-based Validation'],
  },
]

export const CV_INTERESTS: BiText[] = [
  { en: 'Real-Vehicle Motion Planning', kr: '실차 모션 플래닝' },
  { en: 'Prediction-Aware Decision-Making', kr: '예측 인지형 주행 판단' },
  { en: 'Multi-Agent Trajectory & Collision Prediction', kr: '다중 차량 궤적·충돌 예측' },
  { en: 'Closed-Loop Scenario Validation', kr: '시나리오 기반 폐루프(Closed-loop) 검증' },
]
