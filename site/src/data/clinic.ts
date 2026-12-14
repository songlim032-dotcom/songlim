export function sitePath(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}

const naverPlaceUrl = 'https://map.naver.com/p/entry/place/11687480';

export const clinic = {
  name: '송림한의원',
  doctor: '박정환',
  phone: '032-762-3025',
  fax: '032-762-3026',
  tel: 'tel:0327623025',
  internationalPhone: '+82-32-762-3025',
  address: {
    streetAddress: '송림로 96 503호',
    addressLocality: '제물포구',
    addressRegion: '인천광역시',
    addressCountry: 'KR',
  },
  addressLine: '인천 제물포구 송림로 96 503호',
  landmark: '송림오거리 국민은행 5층',
  transit: '1호선 도원역 2번 출구에서 약 885m',
  parking: [
    '농협 앞 공영 주차장을 이용하시면 주차권을 드립니다.',
    '건물 지하 주차장을 이용하실 수 있습니다.',
  ],
  maps: [
    { label: '네이버 지도에서 보기', url: naverPlaceUrl },
    { label: '카카오맵에서 보기', url: 'https://map.kakao.com/?q=%EC%86%A1%EB%A6%BC%ED%95%9C%EC%9D%98%EC%9B%90' },
  ],
};

const fullDay = { label: '오전 9시 – 오후 6시', closes: '18:00' };
const shortDay = { label: '오전 9시 – 오후 1시', closes: '13:00' };
export const hours = [
  { day: '월', schemaDay: 'Monday', ...fullDay },
  { day: '화', schemaDay: 'Tuesday', ...fullDay },
  { day: '수', schemaDay: 'Wednesday', ...shortDay },
  { day: '목', schemaDay: 'Thursday', ...fullDay },
  { day: '금', schemaDay: 'Friday', ...fullDay },
  { day: '토', schemaDay: 'Saturday', ...shortDay },
  { day: '일', schemaDay: 'Sunday', label: '휴진', closes: null },
];
export const hoursSummary = `월·화·목·금 ${fullDay.label}, 수·토 ${shortDay.label} · 일·공휴일 휴진`;
export const lunch = '점심시간 오후 1시 – 2시';

export const care = [
  {
    slug: 'pain', name: '통증 클리닉', path: 'care/pain/',
    symptom: '허리, 목, 어깨, 무릎이 아플 때',
    detail: '허리디스크 · 협착증 · 오십견 · 테니스 엘보 · 퇴행성 관절염 · 족저근막염',
  },
  {
    slug: 'internal', name: '내과 클리닉', path: 'care/internal/',
    symptom: '소화가 안 되고 기침이 오래갈 때',
    detail: '기능성 소화장애 · 역류성 식도염 · 과민성 대장 · 만성 기침 · 비염 · 갱년기 · 만성 피로',
  },
  {
    slug: 'car-accident', name: '교통사고 자동차 보험', path: 'care/car-accident/',
    symptom: '교통사고 뒤 몸이 불편할 때',
    detail: '자동차보험 진료기관. 진료, 침, 약침, 부항, 한약 치료까지 자동차 보험으로 받으실 수 있습니다.',
  },
  {
    slug: 'herb-insurance', name: '한약 건강보험', title: '한약 건강보험 · 실손보험 청구', path: 'care/herb-insurance/',
    symptom: '한약도 보험이 되는지 궁금할 때',
    detail: '기능성 소화불량 · 알레르기 비염 · 허리 디스크 · 뇌혈관질환 후유증 · 생리통 · 안면마비. 건강보험 한약 처방과 실손보험 청구가 됩니다',
  },
  {
    slug: 'gongjindan', name: '공진단', path: 'care/gongjindan/',
    symptom: '기력이 떨어지고 쉽게 지칠 때',
    detail: '기력 회복과 원기 보강',
  },
  {
    slug: 'diet', name: '한방 다이어트', path: 'care/diet/',
    symptom: '체질에 맞게 체중을 관리하고 싶을 때',
    detail: '체질 분석에 따른 맞춤 한약 처방',
  },
];

export const navigation = [
  {
    label: '한의원 소개', path: 'about/',
    children: [
      { label: '의료진 안내', path: 'about/#doctor' },
      { label: '내부시설', path: 'about/#facilities' },
    ],
  },
  {
    label: '진료과목', path: 'care/',
    children: care.map(({ name, path }) => ({ label: name, path })),
  },
  {
    label: '진료방법', path: 'method/',
    children: [
      { label: '진찰 방법', path: 'method/#exam' },
      { label: '치료 방법', path: 'method/#treatment' },
      { label: '송림한의원의 한약', path: 'method/herb/' },
    ],
  },
  {
    label: '진료시간·오시는 길', path: 'visit/',
    children: [
      { label: '진료시간', path: 'visit/#hours' },
      { label: '오시는 길', path: 'visit/#directions' },
      { label: '주차 안내', path: 'visit/#parking' },
    ],
  },
  {
    label: '서류 발급', path: 'documents/',
    children: [
      { label: '보험 청구 서류', path: 'documents/#claim-docs' },
      { label: '실손보험 간편 청구', path: 'documents/#silson' },
    ],
  },
];

export const herbSummary = [
  '30여 년간의 풍부한 임상 경험을 바탕으로, 원장이 직접 처방하고 조제하는 한약입니다. 모든 과정은 원장의 세심한 손길 아래 이뤄지며, 탕전실까지 철저히 책임지고 관리합니다.',
  '식약처 GMP 인증을 받은 엄선된 한약재만 사용합니다. 약맛이 순하고 부드러워 남녀노소 누구나 편안하게 복용하실 수 있습니다.',
];

export const medicalClinic = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: clinic.name,
  url: new URL(sitePath(), import.meta.env.SITE).href,
  sameAs: [naverPlaceUrl],
  telephone: clinic.internationalPhone,
  address: { '@type': 'PostalAddress', ...clinic.address },
  geo: { '@type': 'GeoCoordinates', latitude: 37.475763, longitude: 126.645339 },
  openingHoursSpecification: hours.map(({ schemaDay, closes }) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${schemaDay}`,
    opens: closes ? '09:00' : '00:00',
    closes: closes ?? '00:00',
  })),
  image: sitePath('img/entrance.jpg'),
};
