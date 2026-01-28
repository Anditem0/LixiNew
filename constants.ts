import { WishItem, Prize } from './types';

export const WISHES: WishItem[] = [
  { id: '1', icon: 'celebration', title: 'AN KHANG', description: 'Sức khỏe dồi dào' },
  { id: '2', icon: 'redeem', title: 'THỊNH VƯỢNG', description: 'Phú quý cả năm' },
  { id: '3', icon: 'auto_awesome', title: 'VẠN SỰ\nNHƯ Ý', description: 'Cầu được ước thấy' },
  { id: '4', icon: 'monetization_on', title: 'PHÁT TÀI', description: 'Tiền vô như nước' },
  { id: '5', icon: 'trending_up', title: 'TẤN TỚI', description: 'Sự nghiệp thăng tiến' },
  { id: '6', icon: 'volunteer_activism', title: 'BÌNH AN', description: 'Gia đạo êm ấm' },
];

export const PRIZES: Prize[] = [
  { amount: 10000, text: 'Mười Ngàn Đồng', code: '2026-LOC', message: 'Lộc nhỏ đầu năm, cả năm may mắn!' },
  { amount: 20000, text: 'Hai Mươi Ngàn Đồng', code: '2026-VUI', message: 'Niềm vui nhân đôi, nụ cười rạng rỡ!' },
  { amount: 50000, text: 'Năm Mươi Ngàn Đồng', code: '2026-MAY', message: 'Vận may gõ cửa, tiền tài như ý!' },
  { amount: 100000, text: 'Một Trăm Ngàn Đồng', code: '2026-PHAT', message: 'Phát tài phát lộc, vạn sự hanh thông!' },
  { amount: 200000, text: 'Hai Trăm Ngàn Đồng', code: '2026-VINH', message: 'Vinh hoa phú quý, rủng rỉnh cả năm!' },
  { amount: 500000, text: 'Năm Trăm Ngàn Đồng', code: '2026-DAIGIA', message: 'Đại gia Bính Ngọ là đây! Chúc mừng!' },
];

export const getRandomPrize = (): Prize => {
  const rand = Math.random();
  if (rand < 0.50) return PRIZES[0]; // 50% - 10k
  if (rand < 0.80) return PRIZES[1]; // 30% - 20k
  if (rand < 0.90) return PRIZES[2]; // 10% - 50k
  if (rand < 0.95) return PRIZES[3]; // 5% - 100k
  if (rand < 0.98) return PRIZES[4]; // 3% - 200k
  return PRIZES[5]; // 2% - 500k
};