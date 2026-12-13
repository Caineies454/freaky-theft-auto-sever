(() => {
      'use strict';

      /* =======================================================================
         1. STATIC DATA: 5 CHAPTERS, 24 SHOP ITEMS, 20 WEAPONS, 20 ACHIEVEMENTS,
            10 ENEMIES & 5 BOSSES
         ======================================================================= */
      const CHAPTERS = [
        {
          id: 1,
          name: 'Trung Tâm Giờ Tan Tầm',
          icon: '🌆',
          color: '#10b981',
          bg: '#232c3d',
          sidewalk: '#475569',
          line: 'rgba(251,191,36,0.58)',
          desc: 'Đường nhựa đô thị Việt Nam kẹt xe giờ tan tầm, vạch sang đường, hàng cây và ánh đèn hoàng hôn chuyển đêm.',
          goldMult: 1.0,
          hpMult: 1.0,
          hazard: 'sunset'
        },
        {
          id: 2,
          name: 'Hẻm Nhỏ Sài Gòn',
          icon: '🏮',
          color: '#f97316',
          bg: '#382c26',
          sidewalk: '#574238',
          line: 'rgba(253,186,116,0.45)',
          desc: 'Con hẻm lát gạch ấm áp với đèn lồng đỏ, quán ăn vỉa hè và lũ chó rượt, Ninja Lead phục kích bất ngờ.',
          goldMult: 1.35,
          hpMult: 1.35,
          hazard: 'alley'
        },
        {
          id: 3,
          name: 'Đê Điều Triều Cường',
          icon: '🌧️',
          color: '#38bdf8',
          bg: '#162436',
          sidewalk: '#273c54',
          line: 'rgba(125,211,252,0.45)',
          desc: 'Mưa lớn tầm tã kèm sấm chớp! Đường ngập sâu triều cường làm chậm tốc độ nếu không có lốp chống trượt.',
          goldMult: 1.75,
          hpMult: 1.75,
          hazard: 'rain'
        },
        {
          id: 4,
          name: 'Khu Công Nghiệp Đêm',
          icon: '🏭',
          color: '#a855f7',
          bg: '#1c1926',
          sidewalk: '#312b42',
          line: 'rgba(250,204,21,0.65)',
          desc: 'Bê tông công nghiệp tối màu, vạch cảnh báo vàng-đen, vũng dầu độc phát sáng và đội xe bồn hung hãn.',
          goldMult: 2.25,
          hpMult: 2.25,
          hazard: 'toxic'
        },
        {
          id: 5,
          name: 'Cao Tốc Siêu Bão',
          icon: '⚡',
          color: '#ec4899',
          bg: '#0c1024',
          sidewalk: '#1c183b',
          line: 'rgba(236,72,153,0.65)',
          desc: 'Cao tốc tương lai rực ánh neon, gió bão quét ngang, tia laser quét đường và mật độ quái cực đại!',
          goldMult: 3.0,
          hpMult: 2.9,
          hazard: 'cyber'
        }
      ];

      // 24 SHOP ITEMS (3 Categories x 8 Items)
      const SHOP_UPGRADES = [
        { id: 'u_turbo', name: 'Động Cơ Turbo', icon: '🚀', maxLvl: 8, baseCost: 150, curr: 'gold', desc: 'Tăng tốc độ di chuyển cơ bản của xe máy.', statText: l => `+${l * 5}% Tốc độ chạy` },
        { id: 'u_frame', name: 'Khung Xe Thép', icon: '🛡️', maxLvl: 8, baseCost: 140, curr: 'gold', desc: 'Gia cố khung xe giúp tăng Máu tối đa.', statText: l => `+${l * 20} Máu tối đa` },
        { id: 'u_tire', name: 'Lốp Chống Trượt', icon: '🛞', maxLvl: 6, baseCost: 180, curr: 'gold', desc: 'Giảm hiệu ứng làm chậm từ nước ngập & dầu loang.', statText: l => `+${l * 14}% Kháng làm chậm` },
        { id: 'u_horn', name: 'Còi Hơi Độ', icon: '📢', maxLvl: 8, baseCost: 180, curr: 'gold', desc: 'Tăng sát thương cơ bản của toàn bộ vũ khí.', statText: l => `+${l * 8}% Sát thương` },
        { id: 'u_tank', name: 'Bình Xăng Lớn', icon: '⛽', maxLvl: 6, baseCost: 220, curr: 'gold', desc: 'Rút ngắn thời gian hồi chiêu mọi kỹ năng.', statText: l => `-${l * 5}% Hồi chiêu` },
        { id: 'u_magnet', name: 'Nam Châm Hút Sao', icon: '🧲', maxLvl: 6, baseCost: 160, curr: 'gold', desc: 'Mở rộng phạm vi tự động hút sao EXP & vàng.', statText: l => `+${l * 22}px Phạm vi hút` },
        { id: 'u_thorns', name: 'Giáp Phản Đòn', icon: '🦔', maxLvl: 6, baseCost: 200, curr: 'gold', desc: 'Tăng Giáp giảm sát thương và phản đòn kẻ đụng xe.', statText: l => `+${l * 2} Giáp • Phản ${l * 18} ST` },
        { id: 'u_led', name: 'Đèn Pha LED', icon: '🔦', maxLvl: 6, baseCost: 210, curr: 'gold', desc: 'Chiếu rõ điểm yếu giúp tăng tỉ lệ chí mạng.', statText: l => `+${l * 4}% Tỉ lệ chí mạng` }
      ];

      const SHOP_GEAR = [
        { id: 'g_helmet', name: 'Mũ Bảo Hiểm 3/4', icon: '⛑️', maxLvl: 2, baseCost: 15, curr: 'gems', desc: 'Hồi sinh ngay giữa trận với 60% Máu & sóng đẩy lùi.', statText: l => `+${l} Lần Hồi Sinh / trận` },
        { id: 'g_box', name: 'Thùng Hàng Titan', icon: '📦', maxLvl: 5, baseCost: 240, curr: 'gold', desc: 'Chở nhiều đơn hơn, tăng lượng Vàng rơi ra.', statText: l => `+${l * 15}% Vàng thu được` },
        { id: 'g_gloves', name: 'Găng Tay Lái Lụa', icon: '🧤', maxLvl: 5, baseCost: 260, curr: 'gold', desc: 'Thao tác siêu mượt giúp tăng tốc độ tấn công.', statText: l => `+${l * 7}% Tốc độ bắn` },
        { id: 'g_charm', name: 'Bùa Bình An', icon: '🧿', maxLvl: 5, baseCost: 8, curr: 'gems', desc: 'Ban may mắn giúp né hoàn toàn sát thương.', statText: l => `+${l * 5}% Tỉ lệ né đòn` },
        { id: 'g_nitro', name: 'Bình Nitro', icon: '💨', maxLvl: 5, baseCost: 230, curr: 'gold', desc: 'Giảm thời gian hồi chiêu Lạng Lách (Space).', statText: l => `-${l * 10}% Hồi Lạng Lách` },
        { id: 'g_mask', name: 'Khẩu Trang Chống Bụi', icon: '😷', maxLvl: 5, baseCost: 250, curr: 'gold', desc: 'Giữ sức bền, tự động hồi máu mỗi giây.', statText: l => `+${(l * 0.8).toFixed(1)} HP / giây` },
        { id: 'g_powerbank', name: 'Sạc Dự Phòng', icon: '🔋', maxLvl: 5, baseCost: 220, curr: 'gold', desc: 'Nhận đơn liên tục, tăng lượng Kinh nghiệm (XP).', statText: l => `+${l * 12}% Kinh nghiệm` },
        { id: 'g_shades', name: 'Kính Râm Ngầu Lòi', icon: '🕶️', maxLvl: 5, baseCost: 10, curr: 'gems', desc: 'Tăng mạnh sát thương khi ra đòn Chí Mạng.', statText: l => `+${l * 20}% ST Chí Mạng` }
      ];

      const SHOP_BIKES = [
        { id: 'b_classic', name: 'Xe Số Huyền Thoại', icon: '🛵', cost: 0, curr: 'gold', color: '#10b981', desc: 'Chiếc xe số quốc dân bền bỉ của mọi tài xế công nghệ.', statText: 'Chỉ số cân bằng (Mặc định)', bonus: {} },
        { id: 'b_scooter', name: 'Xe Tay Ga Thời Thượng', icon: '🛴', cost: 600, curr: 'gold', color: '#38bdf8', desc: 'Lướt phố cực êm với tốc độ vượt trội.', statText: '+10% Tốc độ di chuyển', bonus: { speed: 0.10 } },
        { id: 'b_manual', name: 'Xe Côn Tay Đua', icon: '🏍️', cost: 1200, curr: 'gold', color: '#ef4444', desc: 'Bứt tốc ngoạn mục, đánh chí mạng cực gắt.', statText: '+15% Tỉ lệ Chí Mạng', bonus: { crit: 0.15 } },
        { id: 'b_electric', name: 'Xe Điện Xanh', icon: '🔋', cost: 1800, curr: 'gold', color: '#22c55e', desc: 'Thân thiện môi trường, xả kỹ năng liên tục.', statText: '-15% Thời gian hồi chiêu', bonus: { cdr: 0.15 } },
        { id: 'b_tricycle', name: 'Xe Ba Gác Chở Hàng', icon: '🛺', cost: 2400, curr: 'gold', color: '#f59e0b', desc: 'Nồi đồng cối đá, lượng máu trâu bò húc xuyên đám đông.', statText: '+40% Máu tối đa', bonus: { hpMult: 0.40 } },
        { id: 'b_superbike', name: 'Mô Tô Phân Khối Lớn', icon: '🔥', cost: 35, curr: 'gems', color: '#f97316', desc: 'Tiếng pô gầm rú khiến mọi quái vật phải khiếp sợ.', statText: '+20% Sát thương & +15% Tốc độ', bonus: { dmg: 0.20, speed: 0.15 } },
        { id: 'b_sonic', name: 'Xe Shipper Siêu Thanh', icon: '⚡', cost: 60, curr: 'gems', color: '#a855f7', desc: 'Công nghệ tương lai, bắn cực nhanh & hút sao siêu rộng.', statText: '+25% Tốc độ bắn & +80px Hút sao', bonus: { fireRate: 0.25, magnet: 80 } },
        { id: 'b_dragon', name: 'Xe Rồng Vàng 5 Sao', icon: '🐉', cost: 110, curr: 'gems', color: '#fbbf24', desc: 'Báu vật tối thượng của Shipper huyền thoại!', statText: '+25% Toàn bộ chỉ số (HP, ST, Tốc độ)', bonus: { dmg: 0.25, speed: 0.25, hpMult: 0.25, crit: 0.1 } },
        // --- SKIN MỚI (Update 4) ---
        { id: 'b_steel', name: 'Xe Thép Công Nghiệp', icon: '🦾', cost: 2800, curr: 'gold', color: '#64748b', desc: 'Xe tải thép bản mini, trâu bò và dữ dội.', statText: '+50% Máu & +10 Giáp', bonus: { hpMult: 0.5, armor: 10 } },
        { id: 'b_ghost', name: 'Xe Bóng Ma', icon: '👻', cost: 18, curr: 'gems', color: '#a5f3fc', desc: 'Lướt qua đám đông như không tồn tại.', statText: '+20% Né đòn & +20% Tốc độ', bonus: { dodge: 0.20, speed: 0.20 } },
        { id: 'b_laser', name: 'Xe Laze Prime', icon: '🛸', cost: 24, curr: 'gems', color: '#22d3ee', desc: 'Công nghệ laser từ tương lai xa.', statText: '+35% ST & +20% Chí mạng', bonus: { dmg: 0.35, crit: 0.20 } },
        { id: 'b_volcano', name: 'Xe Núi Lửa', icon: '🌋', cost: 30, curr: 'gems', color: '#ef4444', desc: 'Rực cháy theo từng cú lướt.', statText: '+40% ST & Phản 80 ST', bonus: { dmg: 0.40, thorns: 80 } },
        { id: 'b_aurora', name: 'Xe Cực Quang', icon: '🌌', cost: 36, curr: 'gems', color: '#a78bfa', desc: 'Ánh sáng phương Bắc bay theo xe.', statText: '+30% Toàn bộ & +15% Hút sao', bonus: { dmg: 0.30, speed: 0.30, hpMult: 0.30, magnet: 120 } },
        { id: 'b_cookie', name: 'Xe Bánh Cookie', icon: '🍪', cost: 42, curr: 'gems', color: '#d97706', desc: 'Ngon quên lối về, hồi máu mỗi giây.', statText: '+5 HP/s & +35% Máu', bonus: { regen: 5, hpMult: 0.35 } },
        { id: 'b_cosmic', name: 'Xe Vũ Trụ Siêu Cấp', icon: '🌠', cost: 60, curr: 'gems', color: '#ec4899', desc: 'Chiếc xe mạnh nhất vũ trụ đường phố!', statText: '+50% Toàn bộ chỉ số & +25% Chí mạng', bonus: { dmg: 0.5, speed: 0.5, hpMult: 0.5, crit: 0.25, cdr: 0.2 } },
        // --- SKIN MỚI (Update 7) ---
        { id: 'b_dragon_fire', name: 'Rồng Lửa Hoàng Gia', icon: '🔥', cost: 90, curr: 'gems', color: '#dc2626', desc: 'Rồng phun lửa từ địa ngục.', statText: '+70% ST & Phản 150 ST', bonus: { dmg: 0.7, thorns: 150 } },
        { id: 'b_neon_phantom', name: 'Bóng Ma Neon', icon: '💜', cost: 95, curr: 'gems', color: '#a855f7', desc: 'Lướt trong ánh neon không dấu vết.', statText: '+40% Né & +40% Tốc độ & -20% hồi chiêu', bonus: { dodge: 0.4, speed: 0.4, cdr: 0.2 } },
        { id: 'b_golden_god', name: 'Thần Vàng Bất Diệt', icon: '👑', cost: 140, curr: 'gems', color: '#fbbf24', desc: 'Vua của mọi vua, bảo hộ bằng vàng.', statText: '+60% Máu & +20 Giáp & +25% Vàng', bonus: { hpMult: 0.6, armor: 20, goldMult: 0.25 } },
        { id: 'b_fta_apex', name: '⚡ FTA APEX — Đỉnh Cao', icon: '⚡', cost: 220, curr: 'gems', color: '#22d3ee', desc: 'Skin tối thượng duy nhất của Freaky Theft Auto I!', statText: '+80% Toàn bộ & +30% Chí mạng & +2 Hồi Sinh', bonus: { dmg: 0.8, speed: 0.8, hpMult: 0.8, crit: 0.3, cdr: 0.25, regen: 8 } }
      ];

      // ~36 IN-RUN WEAPONS & PASSIVES (Update 3: Brotato Edition) — MAX LV 10
      const RUN_ITEMS = {
        // --- 10 ACTIVE WEAPONS ---
        horn: { id: 'horn', type: 'active', name: 'Bấm Còi Hơi', icon: '📢', maxLvl: 10, desc: 'Phát sóng âm xung quanh đẩy lùi & làm choáng kẻ địch.' },
        boba: { id: 'boba', type: 'active', name: 'Trà Sữa Trân Châu', icon: '🧋', maxLvl: 10, desc: 'Ném ly trà sữa vỡ thành vũng đường đen làm chậm & đốt máu.' },
        raincoat: { id: 'raincoat', type: 'active', name: 'Áo Mưa Cánh Dơi', icon: '🧥', maxLvl: 10, desc: 'Tạo lá chắn chặn va chạm định kỳ và nổ sóng phản đòn.' },
        allies: { id: 'allies', type: 'active', name: 'Hội Đồng Nghiệp', icon: '🛵', maxLvl: 10, desc: 'Triệu hồi đồng nghiệp quay quanh húc địch & hút ⭐ ở xa.' },
        banhmi: { id: 'banhmi', type: 'active', name: 'Bánh Mì Nóng Hổi', icon: '🥖', maxLvl: 10, desc: 'Ném ổ bánh mì Boomerang xuyên thấu đám đông rồi bay về.' },
        coffee: { id: 'coffee', type: 'active', name: 'Cà Phê Sữa Đá', icon: '☕', maxLvl: 10, desc: 'Bắn liên thanh các tia cà phê tự động truy đuổi kẻ địch.' },
        pho: { id: 'pho', type: 'active', name: 'Phở Nóng Bốc Khói', icon: '🍜', maxLvl: 10, desc: 'Tạo vòng hơi nóng xung quanh xe thiêu đốt mọi kẻ tiến gần.' },
        laser: { id: 'laser', type: 'active', name: 'Đèn Xi-Nhan Laze', icon: '🔦', maxLvl: 10, desc: 'Bắn tia laser neon xuyên ngang/dọc màn hình cực mạnh.' },
        slipper: { id: 'slipper', type: 'active', name: 'Dép Tổ Ong Thần', icon: '🩴', maxLvl: 10, desc: 'Ném chiếc dép tổ ong nảy liên tiếp giữa các kẻ địch.' },
        parcel: { id: 'parcel', type: 'active', name: 'Gói Hàng Bùng Nổ', icon: '💣', maxLvl: 10, desc: 'Thả gói hàng hẹn giờ phía sau xe phát nổ diện rộng.' },
        // --- VŨ KHÍ CÔNG NGHIỆP (Update 3) ---
        w_drill: { id: 'w_drill', type: 'active', name: 'Máy Khoan Tường', icon: '🛠️', maxLvl: 10, desc: 'Mũi khoan quay quanh xe, húc xuyên liên tục mọi kẻ cận chiến.' },
        w_nailgun: { id: 'w_nailgun', type: 'active', name: 'Súng Bắn Đinh', icon: '🔨', maxLvl: 10, desc: 'Xả đinh công nghiệp siêu tốc truy đuổi kẻ địch gần nhất.' },
        w_saw: { id: 'w_saw', type: 'active', name: 'Lưỡi Cưa Xích', icon: '⚙️', maxLvl: 10, desc: 'Lưỡi cưa bay ra nảy liên hoàn giữa đám đông, sát thương diện hẹp cực gắt.' },
        w_tesla: { id: 'w_tesla', type: 'active', name: 'Máy Phát Điện Tesla', icon: '🔌', maxLvl: 10, desc: 'Triệu hồi sét công nghiệp đánh liên tục vào kẻ địch ngẫu nhiên.' },
        w_mortar: { id: 'w_mortar', type: 'active', name: 'Súng Cối Xây Dựng', icon: '🗼', maxLvl: 10, desc: 'Bắn đạn cối vẽ cung, nổ AoE rộng tại chỗ rơi xuống.' },
        w_flame: { id: 'w_flame', type: 'active', name: 'Vòi Hơ Bê Tông', icon: '🔥', maxLvl: 10, desc: 'Phun vòng lửa công nghiệp sát người, đốt cháy mọi kẻ áp sát.' },
        w_wrench: { id: 'w_wrench', type: 'active', name: 'Cờ Lê Rạch Vàng', icon: '🔧', maxLvl: 10, desc: 'Cờ lê boomerang lao tới bay về, xuyên nhiều mục tiêu.' },
        w_grinder: { id: 'w_grinder', type: 'active', name: 'Máy Nghiền Bi', icon: '🌀', maxLvl: 10, desc: 'Tia nghiền xoay quét tròn 360° quanh xe liên tục.' },
        w_drone: { id: 'w_drone', type: 'active', name: 'Drone AI Đồng Đội', icon: '🤖', maxLvl: 10, desc: 'AI drone bay theo tự động bắn hỗ trợ & hút sao hộ bạn.' },

        // --- 10 PASSIVE / RELIC ITEMS ---
        p_energy: { id: 'p_energy', type: 'passive', name: 'Nước Tăng Lực', icon: '⚡', maxLvl: 10, desc: 'Tăng +10% Tốc độ chạy và -8% Hồi chiêu mỗi cấp.' },
        p_rating: { id: 'p_rating', type: 'passive', name: 'Đánh Giá 5 Sao', icon: '⭐', maxLvl: 10, desc: 'Tăng +15% Kinh nghiệm và +15% Vàng rơi mỗi cấp.' },
        p_rice: { id: 'p_rice', type: 'passive', name: 'Hộp Cơm Tấm', icon: '🍛', maxLvl: 10, desc: 'Tăng +25 Máu tối đa và hồi ngay 25% Máu mỗi cấp.' },
        p_oil: { id: 'p_oil', type: 'passive', name: 'Dầu Nhớt Cao Cấp', icon: '🛢️', maxLvl: 10, desc: 'Tăng +14% Phạm vi & diện tích mọi vũ khí mỗi cấp.' },
        p_sim5g: { id: 'p_sim5g', type: 'passive', name: 'Sim 5G Tốc Độ Cao', icon: '📶', maxLvl: 10, desc: 'Tăng +12% Tốc độ ra đòn của toàn bộ vũ khí.' },
        p_jacket: { id: 'p_jacket', type: 'passive', name: 'Áo Khoác Chống Nắng', icon: '🦺', maxLvl: 10, desc: 'Tăng +3 Giáp giảm trực tiếp sát thương nhận vào.' },
        p_magnet: { id: 'p_magnet', type: 'passive', name: 'Nam Châm Đơn Hàng', icon: '🧲', maxLvl: 10, desc: 'Tăng +35px Phạm vi hút sao kinh nghiệm & vàng.' },
        p_tip: { id: 'p_tip', type: 'passive', name: 'Tiền Tip Hậu Hĩnh', icon: '💵', maxLvl: 10, desc: 'Tăng +8% Tỉ lệ chí mạng và +20% Sát thương chí mạng.' },
        p_tire: { id: 'p_tire', type: 'passive', name: 'Lốp Gai Địa Hình', icon: '🛞', maxLvl: 10, desc: 'Kháng làm chậm và phản 25 sát thương khi quái chạm vào.' },
        p_bell: { id: 'p_bell', type: 'passive', name: 'Chuông Giao Hàng', icon: '🔔', maxLvl: 10, desc: 'Định kỳ gọi sét đánh thẳng vào kẻ địch ngẫu nhiên.' },
        // --- PASSIVE MỚI (Update 3) ---
        p_engine: { id: 'p_engine', type: 'passive', name: 'Turbine Công Nghiệp', icon: '🏭', maxLvl: 10, desc: '+6% Sát thương toàn bộ vũ khí mỗi cấp.' },
        p_weld: { id: 'p_weld', type: 'passive', name: 'Bình Hàn Dẫn', icon: '⚗️', maxLvl: 10, desc: '+4 Máu tối đa & +0.6 HP/giây hồi mỗi cấp.' },
        p_gear: { id: 'p_gear', type: 'passive', name: 'Bánh Răng Thép', icon: '🔩', maxLvl: 10, desc: '+2 Giáp & +4% tốc bắn mỗi cấp.' },
        p_battery: { id: 'p_battery', type: 'passive', name: 'Pin Lithium 9D', icon: '🔋', maxLvl: 10, desc: '-5% hồi chiêu kỹ năng mỗi cấp.' },
        p_goggles: { id: 'p_goggles', type: 'passive', name: 'Kính Bảo Hộ IR', icon: '🥽', maxLvl: 10, desc: '+5% tỉ lệ chí mạng mỗi cấp.' },
        p_spring: { id: 'p_spring', type: 'passive', name: 'Lò So Đôi', icon: '🪀', maxLvl: 10, desc: '+6% tốc độ chạy & +5% hồi Lạng Lách mỗi cấp.' },
        p_scope: { id: 'p_scope', type: 'passive', name: 'Ống Ngắm Laser', icon: '🎯', maxLvl: 10, desc: '+15px phạm vi hút sao & +10% EXP mỗi cấp.' },
        p_anvil: { id: 'p_anvil', type: 'passive', name: 'Đe Thợ Rèn', icon: '🪨', maxLvl: 10, desc: '+3 Giáp & +12 phản đòn khi quái chạm xe mỗi cấp.' },
        // --- UPDATE 5: VŨ KHÍ MỚI ---
        w_riot: { id: 'w_riot', type: 'active', name: 'Laser Bạo Loạn', icon: '🟥', maxLvl: 10, desc: 'Tia laser đỏ xoay tròn quét quanh xe 360° liên tục, xuyên mọi mục tiêu.' },
        w_hive: { id: 'w_hive', type: 'active', name: 'Tổ Ong Đạn Nhiệt', icon: '🐝', maxLvl: 10, desc: 'Phóng đàn ong đạn nhiệt tự tìm mục tiêu, nổ nhỏ AoE khi chạm.' },
        w_regen: { id: 'w_regen', type: 'passive', name: 'Máy Tạo Oxy', icon: '💨', maxLvl: 10, desc: '+1.2 HP/giây hồi máu mỗi cấp, cực mạnh về lâu dài.' },
        // --- UPDATE 6: WEAPON STUFF (trang bị + ghép) ---
        w_minigun: { id: 'w_minigun', type: 'active', name: 'Minigun Máy Bay', icon: '🔫', maxLvl: 10, desc: 'Súng 6 nòng xả đạn cực nhanh theo hướng xe. Ghép 2 cái cùng Lv → +1 Lv.' },
        w_pistol: { id: 'w_pistol', type: 'active', name: 'Súng Lục 9MM', icon: '🔫', maxLvl: 10, desc: 'Bắn đơn chuẩn xác, đạn xuyên 1 mục tiêu. Ghép được.' },
        w_lazerbeam: { id: 'w_lazerbeam', type: 'active', name: 'Lazer Beam Prime', icon: '⚡', maxLvl: 10, desc: 'Tia laser dài xuyên thẳng mọi thứ trên đường. Ghép được.' },
        w_medic: { id: 'w_medic', type: 'active', name: 'Triệu Hồi Cứu Viện', icon: '🚑', maxLvl: 10, desc: 'Gọi xe cứu thương quanh xe, hồi máu + làm chậm quái. Ghép được.' },
        // ===== UPDATE 8: 50 ITEM MỚI =====
        // --- SÚNG/VŨ KHÍ MỚI (10) ---
        w_rail: { id: 'w_rail', type: 'active', name: 'Súng Rail Gun', icon: '🧿', maxLvl: 10, desc: 'Bắn viên đạn xuyên toàn map, sát thương cực đại.' },
        w_plasma: { id: 'w_plasma', type: 'active', name: 'Súng Plasma', icon: '🔵', maxLvl: 10, desc: 'Bắn cầu plasma nổ AoE lớn.' },
        w_gatling: { id: 'w_gatling', type: 'active', name: 'Gatling Gun', icon: '🌀', maxLvl: 10, desc: 'Xả đạn quay tròn cực nhanh.' },
        w_rocket: { id: 'w_rocket', type: 'active', name: 'Súng Rocket', icon: '🚀', maxLvl: 10, desc: 'Bắn rocket nổ AoE theo quái.' },
        w_smg: { id: 'w_smg', type: 'active', name: 'SMG L moms', icon: '💨', maxLvl: 10, desc: 'Tiểu liên xả đạn tầm gần cực nhanh.' },
        w_shotgun: { id: 'w_shotgun', type: 'active', name: 'Shotgun Bão Tố', icon: '🌧', maxLvl: 10, desc: 'Bắn 5 viên toả góc rộng.' },
        w_sword: { id: 'w_sword', type: 'active', name: 'Kiếm Xoay', icon: '⚔️', maxLvl: 10, desc: 'Kiếm bay xoay quanh xe chém mọi thứ.' },
        w_spear: { id: 'w_spear', type: 'active', name: 'Giáo Thần Tốc', icon: '🔱', maxLvl: 10, desc: 'Giáo lao tới xuyên quái, hồi nhanh.' },
        w_boomerang: { id: 'w_boomerang', type: 'active', name: 'Boomerang Thép', icon: '🪃', maxLvl: 10, desc: 'Bay đi bay về xuyên nhiều lần.' },
        w_bomb_cluster: { id: 'w_bomb_cluster', type: 'active', name: 'Bom Thân Phân', icon: '🎆', maxLvl: 10, desc: 'Thả bom tách 6 mảnh nhỏ nổ liên hoàn.' },
        // --- ULTRA / POWER-UP (12) ---
        u_tank_transform: { id: 'u_tank_transform', type: 'consumable', cat: 'super', name: '🚜 ULTRA: Hóa Xe Tăng', icon: '🚜', desc: '15s hóa xe tăng: bất tử + húc nổ + đạn pháo.', price: 400, apply: () => { run.player.tankForm = 15; showToast('🚜 HÓA XE TĂNG 15s!', '#4d7c0f'); } },
        u_thunder_god: { id: 'u_thunder_god', type: 'consumable', cat: 'super', name: '⚡ ULTRA: Lôi Thần', icon: '⚡', desc: '12s mỗi 0.3s một tia sét 500 ST rơi ngẫu nhiên.', price: 380, apply: () => { run.stormTimer = 12; run.stormDmg = 500; showToast('⚡ LÔI THẦN GIẢ LẠNG!', '#fde047'); } },
        u_meteor_rain: { id: 'u_meteor_rain', type: 'consumable', cat: 'super', name: '☄️ ULTRA: Mưa Thiên Thạch', icon: '☄️', desc: 'Gọi 20 thiên thạch rơi khắp map 10s.', price: 420, apply: () => { for (let i = 0; i < 20; i++) setTimeout(() => { if (!run) return; spawnRoadHazard('meteor', run.player.x + rand(-500, 500), run.player.y + rand(-500, 500)); }, i * 500); showToast('☄ MƯA THIÊN THẠCH!', '#f97316'); } },
        u_angelic: { id: 'u_angelic', type: 'consumable', cat: 'super', name: '👼 ULTRA: Thiên Thần Hộ Mệnh', icon: '👼', desc: '20s bất tử + hồi 5% HP/s + hào quang đốt địch.', price: 450, apply: () => { run.player.angelForm = 20; showToast('👼 THIÊN THẦN HỘ MỆNH!', '#fde68a'); } },
        u_shadow_clones: { id: 'u_shadow_clones', type: 'consumable', cat: 'super', name: '👥 ULTRA: 5 Phân Thân', icon: '👥', desc: 'Triệu gọi 5 phân thân đánh cùng 25s.', price: 380, apply: () => { for (let i = 0; i < 5; i++) run.allies.push({ ang: (Math.PI * 2 * i) / 5, x: run.player.x, y: run.player.y, hitMap: new Map(), temp: 25 }); showToast('👥 5 PHÂN THÂN 25s!', '#34d399'); } },
        u_time_stop: { id: 'u_time_stop', type: 'consumable', cat: 'super', name: '⏱️ ULTRA: Dừng Thời Gian', icon: '⏱️', desc: '6s đóng băng toàn bộ quái & đạn.', price: 350, apply: () => { run.enemies.forEach(e => e.stun = Math.max(e.stun, 6)); run.player.buffTimeWarp = 6; showToast('⏱ DỪNG THỜI GIAN 6s!', '#a5f3fc'); } },
        u_blackhole: { id: 'u_blackhole', type: 'consumable', cat: 'super', name: '🕳 ULTRA: Hố Đen', icon: '🕳', desc: 'Hút mọi quái về tâm & gây 3000 ST AoE.', price: 500, apply: () => { run.enemies.forEach(e => { const a = Math.atan2(run.player.y - e.y, run.player.x - e.x); e.x = clamp(e.x + Math.cos(a) * 260, 60, WORLD_SIZE - 60); e.y = clamp(e.y + Math.sin(a) * 260, 60, WORLD_SIZE - 60); hitEnemy(e, 600); }); showToast('🕳 HỐ ĐEN NUỐT CHỬNG!', '#a855f7'); } },
        u_dragon_summon: { id: 'u_dragon_summon', type: 'consumable', cat: 'super', name: '🐉 ULTRA: Rồng Thần Bay', icon: '🐉', desc: 'Rồng bay quét map 10s gây 1200 ST.', price: 480, apply: () => { run.player.dragonForm = 10; showToast('🐉 RỒNG THẦN BAY!', '#fbbf24'); } },
        u_golden_rush: { id: 'u_golden_rush', type: 'consumable', cat: 'super', name: '💰 ULTRA: Cơn Mưa Vàng', icon: '💰', desc: 'Rơi 40 túi vàng quanh map + x3 vàng 20s.', price: 300, apply: () => { for (let i = 0; i < 40; i++) spawnPickup(run.player.x + rand(-450, 450), run.player.y + rand(-450, 450), 'gold', 60); run.player.buffX2 = 20; showToast('💰 CƠN MƯA VÀNG!', '#fbbf24'); } },
        u_vampire_lord: { id: 'u_vampire_lord', type: 'consumable', cat: 'super', name: '🧛 ULTRA: Ma Cà Rồng Chúa', icon: '🧛', desc: '25s: mỗi kill hồi 30% Máu.', price: 360, apply: () => { run.player.buffVampire = 25; run.player.vampLord = true; showToast('🧛 MA CA RONG CHÚA!', '#dc2626'); } },
        u_nuclear: { id: 'u_nuclear', type: 'consumable', cat: 'nuke', name: '☢️ ULTRA: Nuke Code 99', icon: '☢️', desc: 'Nuclear: xoá 99% quái + 5000 ST Boss.', price: 650, apply: () => { run.enemies.forEach(e => hitEnemy(e, e.isBoss ? 5000 : 99999)); run.waves.push({ x: run.player.x, y: run.player.y, r: 40, maxR: WORLD_SIZE / 2, color: '#fbbf24', life: 1.5, maxLife: 1.5 }); addShake(25); sound.playUlt(); showToast('☢ NUCLEAR CODE 99! MAP SẠCH BÓNG!', '#fbbf24', 3600); } },
        u_berserk2: { id: 'u_berserk2', type: 'consumable', cat: 'super', name: '😤 ULTRA: Berserk Max', icon: '😤', desc: '40s: ST x3, tốc bắn x3, bất tử.', price: 440, apply: () => { run.player.buffBerserk = 40; run.player.ultActive = Math.max(run.player.ultActive, 40); showToast('😤 BERSERK MAX 40s!', '#ef4444'); } },
        // --- PASSIVE MỚI (18) ---
        p_lucky_clover: { id: 'p_lucky_clover', type: 'passive', name: 'Cỏ Bốn Lá', icon: '🍀', maxLvl: 10, desc: '+8% Luck mỗi cấp — tăng tỉ lệ rơi hiếm.' },
        p_vamp_fang: { id: 'p_vamp_fang', type: 'passive', name: 'Nanh Ma Cà Rồng', icon: '🦷', maxLvl: 10, desc: 'Hồi 1.5% Máu mỗi kill mỗi cấp.' },
        p_thunder_core: { id: 'p_thunder_core', type: 'passive', name: 'Nøy Lôi Thần', icon: '🌩', maxLvl: 10, desc: 'Mỗi 4s một tia sét 150 ST rơi ngẫu nhiên.' },
        p_mirror_shield: { id: 'p_mirror_shield', type: 'passive', name: 'Khiên Gương', icon: '🪞', maxLvl: 10, desc: 'Phản 8% sát thương nhận vào mỗi cấp.' },
        p_ghost_wing: { id: 'p_ghost_wing', type: 'passive', name: 'Cánh Bóng Ma', icon: '👻', maxLvl: 10, desc: '+4% né đòn & +3% tốc chạy mỗi cấp.' },
        p_titan_heart: { id: 'p_titan_heart', type: 'passive', name: 'Tim Titan', icon: '💗', maxLvl: 10, desc: '+6% Máu tối đa & +1 hồi sinh mỗi 5 cấp.' },
        p_dragon_scale: { id: 'p_dragon_scale', type: 'passive', name: 'Vảy Rồng', icon: '🐉', maxLvl: 10, desc: '+4 Giáp & +10 phản đòn mỗi cấp.' },
        p_star_core: { id: 'p_star_core', type: 'passive', name: 'Lõi Ngôi Sao', icon: '🌟', maxLvl: 10, desc: '+5% chí mạng & +10% ST chí mạng mỗi cấp.' },
        p_ninja_band: { id: 'p_ninja_band', type: 'passive', name: 'Băng Đô Ninja', icon: '🥷', maxLvl: 10, desc: '+7% tốc bắn & -4% hồi chiêu mỗi cấp.' },
        p_eagle_eye: { id: 'p_eagle_eye', type: 'passive', name: 'Mắt Đại Bàng', icon: '🦅', maxLvl: 10, desc: '+8% sát thương & +2% chí mạng mỗi cấp.' },
        p_coffee_bean: { id: 'p_coffee_bean', type: 'passive', name: 'Hạt Cà Phê Thần', icon: '☕', maxLvl: 10, desc: '+5% tốc chạy & +3% tốc bắn mỗi cấp.' },
        p_golden_touch: { id: 'p_golden_touch', type: 'passive', name: 'Tay Vàng Midas', icon: '🖐', maxLvl: 10, desc: '+12% vàng rơi ra mỗi cấp.' },
        p_frost_heart: { id: 'p_frost_heart', type: 'passive', name: 'Tim Băng Giá', icon: '❄', maxLvl: 10, desc: 'Quái gần bạn chậm thêm 5% mỗi cấp.' },
        p_solar_core: { id: 'p_solar_core', type: 'passive', name: 'Lõi Mặt Trời', icon: '☀', maxLvl: 10, desc: 'Aura 90px đốt 20 ST/s mỗi cấp.' },
        p_quantum_chip: { id: 'p_quantum_chip', type: 'passive', name: 'Chip Lượng Tử', icon: '🔬', maxLvl: 10, desc: '-6% hồi chiêu & +5% EXP mỗi cấp.' },
        p_angel_feather: { id: 'p_angel_feather', type: 'passive', name: 'Lông Thiên Thần', icon: '🪶', maxLvl: 10, desc: '+2 HP/s & khi chết 1 lần hồi 50% mỗi cấp (tối đa 3).' },
        p_war_drums: { id: 'p_war_drums', type: 'passive', name: 'Trống Chiến', icon: '🥁', maxLvl: 10, desc: 'Mỗi combo x10: +4% ST vĩnh viễn trận này.' },
        p_galaxy_orb: { id: 'p_galaxy_orb', type: 'passive', name: 'Cầu Ngân Hà', icon: '🌌', maxLvl: 10, desc: '1 ngôi sao quay quanh xuyen quái 80 ST/s.' }
      };

      /* =======================================================================
         1.5 RUN SHOP POOL (Brotato-style wave shop): items + power-ups + variants
         ======================================================================= */
      const RUN_CONSUMABLES = [
        { id: 'c_heal', type: 'consumable', cat: 'food', name: 'Phin Sữa Đá Cứu Tính', icon: '🥤', desc: 'Hồi ngay 40% Máu tối đa.', price: 45, apply: () => { run.player.hp = Math.min(run.player.maxHp, run.player.hp + Math.round(run.player.maxHp * 0.4)); } },
        { id: 'c_gold', type: 'consumable', cat: 'money', name: 'Túi Giẻ Đẹp', icon: '💰', desc: 'Lập tức nhận +120 Vàng (tiền sinh tiền).', price: 60, apply: () => { run.goldEarned += 120; } },
        { id: 'c_shield', type: 'consumable', cat: 'power', name: 'Lớp Phủ Chống Nước', icon: '🛡️', desc: 'Bất tử 6 giây + khiên Áo Mưa sạc đầy.', price: 70, apply: () => { run.player.invuln = 6; run.player.shieldReady = true; run.player.shieldCd = 0; } },
        { id: 'c_bomb', type: 'consumable', cat: 'nuke', name: 'Bom Xịt Công Nghiệp', icon: '🧨', desc: 'Nổ AoE 500 sát thương quanh xe + choáng 2s.', price: 90, apply: () => { run.waves.push({ x: run.player.x, y: run.player.y, r: 20, maxR: 340, color: '#f97316', life: 0.45, maxLife: 0.45 }); run.enemies.forEach(e => { if (dist(run.player.x, run.player.y, e.x, e.y) < 340) hitEnemy(e, 500, 0, 0, 2); }); addShake(12); sound.playBoom(); } },
        { id: 'c_magnet', type: 'consumable', cat: 'power', name: 'Cần Cẩu Nam Châm', icon: '🏗️', desc: 'Hút toàn bộ ⭐🪙💎 trên bản đồ về phía bạn.', price: 50, apply: () => { run.pickups.forEach(o => { if (o.type === 'star' || o.type === 'gold' || o.type === 'gem') o.mag = true; }); } },
        { id: 'c_ult', type: 'consumable', cat: 'power', name: 'Đơn Vip 5 Sao', icon: '🌟', desc: 'Sạc đầy cả 2 thanh Chiêu Cuối.', price: 80, apply: () => { run.player.ultCharge = 100; run.player.ult2Charge = 100; } },
        { id: 'c_xp', type: 'consumable', cat: 'food', name: 'Sách Tay Nghề', icon: '📗', desc: 'Nhận ngay 60 XP.', price: 55, apply: () => gainXp(60) },
        { id: 'c_speed', type: 'consumable', cat: 'power', name: 'Nitro Đường Phố', icon: '🏎️', desc: '+35% tốc độ chạy trong 20 giây.', price: 65, apply: () => { run.player.buffSpeed = 20; showToast('🏎️ NITRO KÍCH HOẠT 20s!', '#38bdf8'); } },
        // --- FOOD (Update 4) ---
        { id: 'f_banh', type: 'consumable', cat: 'food', name: 'Bánh Dày Nướng', icon: '🍡', desc: 'Hồi 25% Máu + tăng 10 Giáp 30 giây.', price: 40, apply: () => { run.player.hp = Math.min(run.player.maxHp, run.player.hp + Math.round(run.player.maxHp * 0.25)); run.player.buffArmor = 30; showToast('🍡 GIÁP +10 / 30s!', '#fbbf24'); } },
        { id: 'f_nuoc', type: 'consumable', cat: 'food', name: 'Nước Mía Đá', icon: '🥛', desc: 'Hồi 30% Máu trong 10 giây (regen burst).', price: 45, apply: () => { run.player.buffRegen = 10; showToast('🥛 HỒI MÁU 10s!', '#4ade80'); } },
        { id: 'f_com', type: 'consumable', cat: 'food', name: 'Cơm Tấm Sườn Bì', icon: '🍱', desc: 'Hồi đầy 70% Máu + 15 XP.', price: 75, apply: () => { run.player.hp = Math.min(run.player.maxHp, run.player.hp + Math.round(run.player.maxHp * 0.7)); gainXp(15); } },
        { id: 'f_cha', type: 'consumable', cat: 'food', name: 'Chả Lụa Lòng Nổ', icon: '🍢', desc: '+25% sát thương 45 giây.', price: 85, apply: () => { run.player.buffDmg = 45; showToast('🍢 SAT THUONG +25% / 45s!', '#f97316'); } },
        // --- NUKE (Update 4) ---
        { id: 'n_cluster', type: 'consumable', cat: 'nuke', name: 'Bom Thân Phân', icon: '🎆', desc: '8 vụ nổ nhỏ rải khắp quanh bản đồ, 250 ST/vụ.', price: 120, apply: () => { for (let i = 0; i < 8; i++) { const ex = clamp(run.player.x + rand(-420, 420), 60, WORLD_SIZE - 60), ey = clamp(run.player.y + rand(-420, 420), 60, WORLD_SIZE - 60); run.waves.push({ x: ex, y: ey, r: 16, maxR: 200, color: '#fb923c', life: 0.4, maxLife: 0.4 }); run.enemies.forEach(e => { if (dist(ex, ey, e.x, e.y) < 200) hitEnemy(e, 250); }); } addShake(14); sound.playBoom(); } },
        { id: 'n_nuke', type: 'consumable', cat: 'nuke', name: '🌸 NUKE HUYỀN THOẠI', icon: '☢️', desc: 'Xóa sạch mọi quái trên bản đồ (trừ Boss), 2000 ST Boss.', price: 220, apply: () => { run.enemies.forEach(e => hitEnemy(e, e.isBoss ? 2000 : 99999)); run.waves.push({ x: run.player.x, y: run.player.y, r: 30, maxR: WORLD_SIZE / 2, color: '#fbbf24', life: 1.2, maxLife: 1.2 }); addShake(20); sound.playUlt(); showToast('☢️ NUKE! BẢN ĐỒ SẠCH BÓNG!', '#fbbf24', 3200); } },
        { id: 'n_rail', type: 'consumable', cat: 'nuke', name: 'Pháo Hạm Chỉ Đạo', icon: '🚢', desc: 'Gọi 5 phát pháo laser dọc theo màn hình.', price: 130, apply: () => { for (let i = 0; i < 5; i++) { const a = Math.random() * Math.PI * 2; run.beams.push({ x1: run.player.x, y1: run.player.y, x2: run.player.x + Math.cos(a) * 800, y2: run.player.y + Math.sin(a) * 800, w: 34, color: '#38bdf8', life: 0.7, maxLife: 0.7 }); } run.enemies.forEach(e => { if (dist(run.player.x, run.player.y, e.x, e.y) < 700) hitEnemy(e, 380); }); sound.playLaser(); addShake(10); } },
        { id: 'n_freeze', type: 'consumable', cat: 'nuke', name: 'Bom Đông Lạnh', icon: '🧊', desc: 'Choáng toàn bộ quái trên bản đồ 4 giây.', price: 95, apply: () => { run.enemies.forEach(e => e.stun = Math.max(e.stun, 4)); showToast('🧊 ĐỐNG BĂNG TOÀN BỘ!', '#7dd3fc'); } },
        // --- SUPER POWER-UP (Update 4) ---
        { id: 'sp_berserk', type: 'consumable', cat: 'super', name: '⚡ SUPER: Berserk', icon: '😤', desc: '60s: +50% ST, +30% tốc bắn, -50% Giáp.', price: 150, apply: () => { run.player.buffBerserk = 60; showToast('😤 BERSERK 60s!', '#ef4444'); } },
        { id: 'sp_time', type: 'consumable', cat: 'super', name: '⚡ SUPER: Time Warp', icon: '⏰', desc: '12s: toàn bộ quái & đạn chậm 70%.', price: 160, apply: () => { run.player.buffTimeWarp = 12; showToast('⏰ TIME WARP 12s!', '#a855f7'); } },
        { id: 'sp_clone', type: 'consumable', cat: 'super', name: '⚡ SUPER: Phân Thân', icon: '👥', desc: 'Triệu gọi 3 đồng nghiệp VIP (30s).', price: 170, apply: () => { for (let i = 0; i < 3; i++) run.allies.push({ ang: Math.random() * 6.28, x: run.player.x, y: run.player.y, hitMap: new Map(), temp: 30 }); showToast('👥 PHÂN THÂN 30s!', '#34d399'); } },
        { id: 'sp_godmode', type: 'consumable', cat: 'super', name: '⚡ SUPER: Thần Kỹ 5s', icon: '✨', desc: '5s bất tử sát thương, phản 500 ST mỗi hit.', price: 180, apply: () => { run.player.ultActive = 5; run.player.ultCharge = 0; showToast('✨ THẦN KỸ 5s!', '#fbbf24'); } },
        { id: 'sp_vampire', type: 'consumable', cat: 'super', name: '⚡ SUPER: Ma Cà Rồng', icon: '🧛', desc: '30s: mỗi kill hồi 12% Máu tối đa.', price: 165, apply: () => { run.player.buffVampire = 30; showToast('🧛 MA CA RONG 30s!', '#dc2626'); } },
        { id: 'sp_orbit', type: 'consumable', cat: 'super', name: '⚡ SUPER: Sao Thổ', icon: '🪐', desc: '20s: 4 lưỡi lửa bay quanh xe húc địch.', price: 175, apply: () => { run.player.buffOrbit = 20; showToast('🪐 SAO THỔ 20s!', '#f97316'); } },
        // --- UPDATE 5: SUMMON & WAR ITEMS ---
        { id: 'su_cop', type: 'consumable', cat: 'super', name: '🚔 SUMMON: Cảnh Sát Đồng Minh', icon: '🚔', desc: 'Triệu gọi 2 CSGT bắn theo bạn (40s).', price: 200, apply: () => { for (let i = 0; i < 2; i++) run.allies.push({ ang: Math.random() * 6.28, x: run.player.x, y: run.player.y, hitMap: new Map(), temp: 40, cop: true }); showToast('🚔 CẢNH SÁT ĐỒNG MINH 40s!', '#38bdf8'); } },
        { id: 'su_army', type: 'consumable', cat: 'super', name: '🎖️ SUMMON: Tiểu Đội SWAT', icon: '🎖️', desc: 'Triệu gọi 4 lính SWAT bắn laser (35s).', price: 280, apply: () => { for (let i = 0; i < 4; i++) run.allies.push({ ang: (Math.PI * 2 * i) / 4, x: run.player.x, y: run.player.y, hitMap: new Map(), temp: 35, cop: true }); showToast('🎖️ TIỂU ĐỘI SWAT 35s!', '#60a5fa'); } },
        { id: 'su_heli', type: 'consumable', cat: 'super', name: '🚁 SUMMON: Trực Thăng Hỗ Trợ', icon: '🚁', desc: 'Trực thăng bay đầu bắn phủ đầu 15s.', price: 300, apply: () => { run.player.buffHeli = 15; showToast('🚁 TRỰC THĂNG 15s! ĐẠN PHỦ ĐẦU!', '#22d3ee'); } },
        // --- UPDATE 7: POWER-UPS MỚI ---
        { id: 'sp2_thunder', type: 'consumable', cat: 'super', name: '⚡ SUPER: Bão Sét Toàn Trang', icon: '🌩️', desc: '50 tia sét rơi khắp bản đồ trong 8s.', price: 250, apply: () => { run.stormTimer = 8; showToast('🌩️ BÃO SÉT 8s!', '#fde047'); } },
        { id: 'sp2_freeze2', type: 'consumable', cat: 'super', name: '❄️ SUPER: Băng Giá Vĩnh Cửu', icon: '🧊', desc: 'Đóng băng toàn bộ quái 8s + slow 50% thêm 15s.', price: 260, apply: () => { run.enemies.forEach(e => e.stun = Math.max(e.stun, 8)); run.player.buffTimeWarp = 15; showToast('❄️ BĂNG GIÁ VĨNH CỬU!', '#7dd3fc'); } },
        { id: 'sp2_mirror', type: 'consumable', cat: 'super', name: '🪞 SUPER: Gương Phản Kích', icon: '🪞', desc: '30s: phản lại 100% sát thương nhận vào.', price: 270, apply: () => { run.player.buffMirror = 30; showToast('🪞 GƯƠNG PHẢN KÍCH 30s!', '#a5f3fc'); } },
        { id: 'sp2_x2', type: 'consumable', cat: 'super', name: '✨ SUPER: Nhân Đôi 60s', icon: '✨', desc: '60s: toàn bộ sát thương & vàng x2.', price: 320, apply: () => { run.player.buffX2 = 60; showToast('✨ NHÂN ĐÔI 60s! ST & VÀNG x2!', '#fbbf24'); } }
      ];

      // Build the full shop pool: 36 items x 3 tiers + 22 consumables + super = 130+ cards
      const RUN_SHOP_POOL = [];
      Object.values(RUN_ITEMS).forEach(it => {
        RUN_SHOP_POOL.push({ ref: it, base: it.type === 'active' ? 70 : 50, tier: 1 });
        RUN_SHOP_POOL.push({ ref: it, base: it.type === 'active' ? 150 : 115, tier: 2, variant: '⭐ CAO CẤP', bonusQty: 2 });
        RUN_SHOP_POOL.push({ ref: it, base: it.type === 'active' ? 260 : 230, tier: 3, variant: '🔥 HUYỀN THOẠI', bonusQty: 3 });
      });
      RUN_CONSUMABLES.forEach(c => RUN_SHOP_POOL.push({ ref: c, base: c.price, tier: 1 }));

      // 10 REGULAR/ELITE ENEMIES + 5 BOSSES (For Bestiary & Spawning)
      const ENEMY_CODEX = [
        { id: 'obstacle', name: 'Lô Cốt / Ổ Gà', icon: '🚧', isBoss: false, desc: 'Chướng ngại vật xuất hiện số lượng lớn cản đường xe máy.' },
        { id: 'ebike', name: 'Xe Đạp Điện Tạt Đầu', icon: '🚲', isBoss: false, desc: 'Hiện vạch đỏ cảnh báo rồi bất ngờ lao thẳng vào xe bạn.' },
        { id: 'dog', name: 'Chó Rượt Shipper', icon: '🐕', isBoss: false, desc: 'Tốc độ cực nhanh, bám đuổi dai dẳng trong ngõ hẻm.' },
        { id: 'ninja', name: 'Ninja Lead', icon: '🛵', isBoss: false, desc: 'Xi-nhan trái nhưng đột ngột bẻ lái rẽ ngang khó lường.' },
        { id: 'bagac', name: 'Xe Ba Gác Quá Khổ', icon: '🛺', isBoss: false, desc: 'Máu cực trâu, khi bị hạ sẽ văng ra 2 lô cốt nhỏ.' },
        { id: 'watertruck', name: 'Xe Phun Nước', icon: '🚿', isBoss: false, desc: 'Bắn tia nước tầm xa làm ướt và giảm tốc độ của bạn.' },
        { id: 'drone', name: 'Drone Đối Thủ', icon: '🛸', isBoss: false, desc: 'Giữ khoảng cách và phóng gói hàng nổ về phía Shipper.' },
        { id: 'oiltruck', name: 'Xe Bồn Dầu Loang', icon: '⛽', isBoss: false, desc: 'Chạy tới đâu để lại vũng dầu trơn trượt gây sát thương tới đó.' },
        { id: 'police', name: 'CSGT Tuýt Còi', icon: '👮', isBoss: false, desc: 'Phát vòng sóng còi lan rộng buộc người chơi phải né tránh.' },
        { id: 'elite', name: 'Quái Tinh Anh', icon: '👑', isBoss: false, desc: 'Phát hào quang vàng từ Wave 15+, hạ gục chắc chắn rơi Rương Báu!' },
        { id: 'boss_bus', name: 'Xe Buýt Hung Thần', icon: '🚌', isBoss: true, desc: 'Boss tốc độ cao, húc thẳng và thả lô cốt trên đường.' },
        { id: 'boss_container', name: 'Container Khổng Lồ', icon: '🚛', isBoss: true, desc: 'Bắn sóng chấn động tròn và triệu hồi xe đạp điện.' },
        { id: 'boss_metro', name: 'Tàu Điện Lạc Đường', icon: '🚆', isBoss: true, desc: 'Quét tia laser cảnh báo rồi lao xuyên bản đồ cực nhanh.' },
        { id: 'boss_jam', name: 'Cỗ Máy Kẹt Xe', icon: '🤖', isBoss: true, desc: 'Xả đạn xoắn ốc dày đặc kết hợp lá chắn xoay.' },
        { id: 'boss_bomber', name: 'Trùm Bom Hàng Huyền Thoại', icon: '👹', isBoss: true, desc: 'Siêu Boss Wave 50 & 100: Dịch chuyển, gọi mưa thiên thạch bom hàng & phân thân!' },
        { id: 'crane', name: 'Cần Cẩu Tử Thần', icon: '🏗️', isBoss: false, desc: 'Bắt và ném thùng thép AoE từ trên cao xuống vị trí của bạn.' },
        { id: 'welder', name: 'Thợ Hàn Điên', icon: '👨‍🏭', isBoss: false, desc: 'Phun tia lửa hồng hơ đốt cháy từ xa, giáp rất dày.' },
        { id: 'minecart', name: 'Xe Moóc Thép', icon: '🛒', isBoss: false, desc: 'Lao thẳng theo đường ray, không thèm truy đuổi, đâm rất đau.' },
        { id: 'boss_crusher', name: 'MÁY NGHIỀN THÉP', icon: '🦾', isBoss: true, desc: 'Boss công nghiệp: quay đạn xoắn ốc kép + triệu hồi thợ hàn + húc khuể sóng chấn động.' },
        { id: 'boss_prima', name: 'NHÀ MÁY MẸ AI', icon: '🛸', isBoss: true, desc: 'Siêu Boss công nghệ: sinh drone con liên tục, bắn laser quét toàn bản đồ.' },
        // --- UPDATE 5: QUÁI MỚI & BOSS WAR ---
        { id: 'swat', name: 'SWAT Bọc Thép', icon: '🎖️', isBoss: false, desc: 'Giáp dày, bật khiên gãy mọi đạn thường trong 2s mỗi 6s.' },
        { id: 'heli', name: 'Trực Thám Sát', icon: '🚁', isBoss: false, desc: 'Bay lượn trên cao, chiếu đèn rọi đạn xuống vị trí dự đoán của bạn.' },
        { id: 'tank', name: 'Xe Tăng Mini', icon: '🚜', isBoss: false, desc: 'Di chuyển chậm nhưng nã đạn pháo AoE cực đau.' },
        { id: 'ghost_thief', name: 'Ma Trộm Đường', icon: '🕴️', isBoss: false, desc: 'Vô hình 2s rồi xuất hiện sau lưng bạn chớp thời điểm.' },
        { id: 'warlord', name: 'Tướng Quân Bạo Loạn', icon: '🧟', isBoss: false, desc: 'Đòn chạm gây nổ vùng, tăng mạnh khi có nhiều đồng bọn.' },
        { id: 'boss_warlord', name: '☠️ VUA BĂNG ĐỘC WAR', icon: '💀', isBoss: true, desc: 'Boss WAR: triệu hồi cả băng nhóm, hét sóng xung kích, tăng sát thương theo số đàn em còn sống.' },
        // --- UPDATE 7: QUÁI MỚI ---
        { id: 'sniper', name: 'Xạ Thủ Trên Cao Tốc', icon: '🎯', isBoss: false, desc: 'Bắn tỉa từ xa cực đau, cần né nhanh.' },
        { id: 'bomb_truck', name: 'Xe Tải Bom Cảm Tử', icon: '💥', isBoss: false, desc: 'Chạy tới gần rồi tự nổ AoE khủng khiếp.' },
        { id: 'shield_brute', name: 'Gã Khổng Lồ Khiên', icon: '🛡️', isBoss: false, desc: 'Khiên thép khổng lồ chặn mọi đạn phía trước, phải đánh từ sau lưng.' },
        { id: 'boss_hydra', name: '🐉 HYDRA BA ĐẦU', icon: '🐍', isBoss: true, desc: 'Boss Update 7: ba đầu phóng 3 loại đạn khác nhau, chia đầu rơm khi còn 2/3 máu.' }
      ];

      // 20 ACHIEVEMENTS
      const ACHIEVEMENTS = [
        { id: 'a_w10', name: 'Tân Binh Đường Phố', icon: '🏁', desc: 'Vượt qua Wave 10 ở bất kỳ Chapter nào.', target: 10, key: 'maxWave', gold: 200, gems: 3 },
        { id: 'a_w25', name: 'Tay Lái Lụa', icon: '🏍️', desc: 'Vượt qua Wave 25 ở bất kỳ Chapter nào.', target: 25, key: 'maxWave', gold: 450, gems: 6 },
        { id: 'a_w50', name: 'Bá Chủ Giờ Tan Tầm', icon: '👑', desc: 'Vượt qua Wave 50 ở bất kỳ Chapter nào.', target: 50, key: 'maxWave', gold: 1000, gems: 15 },
        { id: 'a_w100', name: 'Huyền Thoại Wave 100', icon: '🌟', desc: 'Chinh phục hoàn toàn Wave 100!', target: 100, key: 'maxWave', gold: 3000, gems: 40 },
        { id: 'a_ch2', name: 'Khám Phá Hẻm Nhỏ', icon: '🏮', desc: 'Mở khóa Chapter 2: Hẻm Nhỏ Sài Gòn.', target: 2, key: 'unlockedChapters', gold: 400, gems: 8 },
        { id: 'a_ch3', name: 'Vượt Bão Triều Cường', icon: '🌧️', desc: 'Mở khóa Chapter 3: Đê Điều Triều Cường.', target: 3, key: 'unlockedChapters', gold: 700, gems: 12 },
        { id: 'a_ch4', name: 'Thống Lĩnh Công Nghiệp', icon: '🏭', desc: 'Mở khóa Chapter 4: Khu Công Nghiệp Đêm.', target: 4, key: 'unlockedChapters', gold: 1100, gems: 18 },
        { id: 'a_ch5', name: 'Tốc Độ Siêu Bão', icon: '⚡', desc: 'Mở khóa Chapter 5: Cao Tốc Siêu Bão.', target: 5, key: 'unlockedChapters', gold: 1800, gems: 25 },
        { id: 'a_k100', name: 'Dọn Đường Nhẹ Nhàng', icon: '💥', desc: 'Hạ gục tổng cộng 100 kẻ địch.', target: 100, key: 'totalKills', gold: 180, gems: 2 },
        { id: 'a_k500', name: 'Cơn Lốc Đường Phố', icon: '🌪️', desc: 'Hạ gục tổng cộng 500 kẻ địch.', target: 500, key: 'totalKills', gold: 500, gems: 8 },
        { id: 'a_k2000', name: 'Ác Mộng Kẹt Xe', icon: '🔥', desc: 'Hạ gục tổng cộng 2.000 kẻ địch.', target: 2000, key: 'totalKills', gold: 1500, gems: 20 },
        { id: 'a_boss1', name: 'Kẻ Diệt Trùm', icon: '🚌', desc: 'Hạ gục Trùm cuối đầu tiên.', target: 1, key: 'bossKills', gold: 350, gems: 5 },
        { id: 'a_boss10', name: 'Thợ Săn Siêu Trùm', icon: '👹', desc: 'Hạ gục tổng cộng 10 Trùm cuối.', target: 10, key: 'bossKills', gold: 1400, gems: 22 },
        { id: 'a_ord10', name: 'Giao Hàng Hỏa Tốc', icon: '📦', desc: 'Hoàn thành 10 Đơn Hàng Hỏa Tốc.', target: 10, key: 'totalOrders', gold: 500, gems: 8 },
        { id: 'a_shop5', name: 'Tín Đồ Độ Xe', icon: '🔧', desc: 'Mua/nâng cấp 5 lần trong Cửa Hàng.', target: 5, key: 'shopBuys', gold: 300, gems: 5 },
        { id: 'a_shop15', name: 'Đại Gia Shipper', icon: '💎', desc: 'Mua/nâng cấp 15 lần trong Cửa Hàng.', target: 15, key: 'shopBuys', gold: 1000, gems: 15 },
        { id: 'a_combo50', name: 'Siêu Combo x50', icon: '⚡', desc: 'Đạt chuỗi Combo x50 trong 1 trận.', target: 50, key: 'maxCombo', gold: 600, gems: 10 },
        { id: 'a_lv20', name: 'Bậc Thầy Kỹ Năng', icon: '📈', desc: 'Đạt Cấp độ 20 trong 1 trận đấu.', target: 20, key: 'maxLevel', gold: 700, gems: 10 },
        { id: 'a_revive', name: 'Hồi Sinh Thần Kỳ', icon: '⛑️', desc: 'Kích hoạt hồi sinh nhờ Mũ Bảo Hiểm 3/4.', target: 1, key: 'revives', gold: 400, gems: 8 },
        { id: 'a_nodmg', name: 'Lạng Lách Không Tì Vết', icon: '✨', desc: 'Vượt qua 1 Wave mà không mất chút máu nào.', target: 1, key: 'flawlessWaves', gold: 350, gems: 6 },
        // --- Update 4: 30 THÀNH TỰU MỚI (tổng 50) ---
        { id: 'a_w5', name: 'Làm Quen Tay Lái', icon: '🛵', desc: 'Vượt qua Wave 5.', target: 5, key: 'maxWave', gold: 100, gems: 1 },
        { id: 'a_w75', name: 'Cận Ngày Sáng Chinh Phục', icon: '🌗', desc: 'Vượt qua Wave 75.', target: 75, key: 'maxWave', gold: 2000, gems: 28 },
        { id: 'a_k50', name: 'Súng Nước Rửa Đường', icon: '💦', desc: 'Hạ 50 quái tổng.', target: 50, key: 'totalKills', gold: 90, gems: 1 },
        { id: 'a_k1000', name: 'Phá Nát Giờ Cao Điểm', icon: '🚦', desc: 'Hạ 1000 quái tổng.', target: 1000, key: 'totalKills', gold: 800, gems: 12 },
        { id: 'a_k5000', name: 'Huyền Thoại Kẹt Xe', icon: '☄️', desc: 'Hạ 5000 quái tổng.', target: 5000, key: 'totalKills', gold: 2500, gems: 35 },
        { id: 'a_boss5', name: 'Siêu Sát Thần Boss', icon: '☠️', desc: 'Hạ 5 Boss tổng.', target: 5, key: 'bossKills', gold: 700, gems: 10 },
        { id: 'a_boss25', name: 'Vua Săn Trùm', icon: '🏆', desc: 'Hạ 25 Boss tổng.', target: 25, key: 'bossKills', gold: 1800, gems: 30 },
        { id: 'a_boss50', name: 'Bộ Sưu Tập Boss', icon: '🎖️', desc: 'Hạ 50 Boss tổng.', target: 50, key: 'bossKills', gold: 3200, gems: 45 },
        { id: 'a_ord50', name: 'Bậc Thầy Giao Hàng', icon: '📦', desc: 'Hoàn thành 50 đơn hỏa tốc.', target: 50, key: 'totalOrders', gold: 1200, gems: 18 },
        { id: 'a_ord200', name: 'Đại Gia Đơn Hàng', icon: '📮', desc: 'Hoàn thành 200 đơn hỏa tốc.', target: 200, key: 'totalOrders', gold: 2600, gems: 40 },
        { id: 'a_shop30', name: 'Trùm Sưu Tầm Đồ Xe', icon: '🧰', desc: '30 lần mua/nâng cấp Cửa Hàng.', target: 30, key: 'shopBuys', gold: 1500, gems: 20 },
        { id: 'a_shop50', name: 'Vua Cửa Hàng', icon: '🛒', desc: '50 lần mua/nâng cấp Cửa Hàng.', target: 50, key: 'shopBuys', gold: 2400, gems: 35 },
        { id: 'a_combo100', name: 'Siêu Combo Trăm Kill', icon: '🌟', desc: 'Đạt combo x100 trong 1 trận.', target: 100, key: 'maxCombo', gold: 1200, gems: 20 },
        { id: 'a_combo200', name: 'Combo Không Đáy', icon: '💫', desc: 'Đạt combo x200 trong 1 trận.', target: 200, key: 'maxCombo', gold: 2500, gems: 40 },
        { id: 'a_lv30', name: 'Đỉnh Cao Trận Đấu', icon: '🔝', desc: 'Đạt Lv.30 trong 1 trận.', target: 30, key: 'maxLevel', gold: 1300, gems: 20 },
        { id: 'a_lv50', name: 'Cấp Độ Trời Cho', icon: '🚀', desc: 'Đạt Lv.50 trong 1 trận.', target: 50, key: 'maxLevel', gold: 2800, gems: 45 },
        { id: 'a_revive5', name: 'Mèo Chín Xương', icon: '🐱', desc: 'Hồi sinh 5 lần tổng.', target: 5, key: 'revives', gold: 1000, gems: 16 },
        { id: 'a_flawless10', name: 'Ván Không Tì Vết', icon: '💠', desc: '10 wave không tì vết.', target: 10, key: 'flawlessWaves', gold: 900, gems: 14 },
        { id: 'a_gold5000', name: 'Tỷ Phú Hẻm Nhỏ', icon: '🤑', desc: 'Kiếm tổng 5000 Vàng.', target: 5000, key: 'totalGold', gold: 1000, gems: 15 },
        { id: 'a_gold25000', name: 'Đại Tỷ Phú 5 Sao', icon: '🏦', desc: 'Kiếm tổng 25000 Vàng.', target: 25000, key: 'totalGold', gold: 3000, gems: 50 },
        { id: 'a_gems100', name: 'Thợ Mỏ Kim Cương', icon: '💎', desc: 'Kiếm tổng 100 Đá Quý.', target: 100, key: 'totalGemsEarned', gold: 1500, gems: 0 },
        { id: 'a_time30', name: 'Ca Làm 30 Phút', icon: '⏱️', desc: 'Chơi tổng 30 phút.', target: 1800, key: 'timePlayedSec', gold: 800, gems: 12 },
        { id: 'a_time120', name: 'Cày Phố Chăm Chỉ', icon: '🕰️', desc: 'Chơi tổng 2 giờ.', target: 7200, key: 'timePlayedSec', gold: 2200, gems: 32 },
        { id: 'a_ult10', name: 'Chiêu Cuối Nhiệt Huyết', icon: '🔥', desc: 'Kích hoạt 10 Chiêu Cuối.', target: 10, key: 'ultsCasts', gold: 600, gems: 9 },
        { id: 'a_ult50', name: 'Bùng Nổ Chiêu Cuối', icon: '💥', desc: 'Kích hoạt 50 Chiêu Cuối.', target: 50, key: 'ultsCasts', gold: 1800, gems: 28 },
        { id: 'a_elite10', name: 'Thợ Săn Tinh Anh', icon: '👑', desc: 'Hạ 10 Quái Tinh Anh.', target: 10, key: 'eliteKills', gold: 700, gems: 10 },
        { id: 'a_elite50', name: 'Hoàng Gia Tinh Anh', icon: '🦁', desc: 'Hạ 50 Quái Tinh Anh.', target: 50, key: 'eliteKills', gold: 2000, gems: 30 },
        { id: 'a_reroll10', name: 'Đổi Ván Như Ý', icon: '🎲', desc: 'Reroll 10 lần trong Shop.', target: 10, key: 'rerolls', gold: 500, gems: 8 },
        { id: 'a_runshop25', name: 'Sưu Tầm Wave Shop', icon: '🛍️', desc: '25 lần mua trong Shop Wave.', target: 25, key: 'shopBuysRun', gold: 1100, gems: 16 },
        { id: 'a_runshop100', name: 'Khách Hàng VIP Shop', icon: '💳', desc: '100 lần mua trong Shop Wave.', target: 100, key: 'shopBuysRun', gold: 2800, gems: 42 }
      ];

      // ==== UPDATE 4: MISSIONS (Daily-style missions, in-hub) ====
      const MISSIONS = [
        { id: 'm_kills100', icon: '💥', name: 'Hạ 100 quái trong 1 trận', reward: 300, gems: 3 },
        { id: 'm_wave10', icon: '🌊', name: 'Đạt Wave 10 trong 1 trận', reward: 250, gems: 2 },
        { id: 'm_wave25', icon: '🌊', name: 'Đạt Wave 25 trong 1 trận', reward: 500, gems: 5 },
        { id: 'm_wave40', icon: '🌊', name: 'Đạt Wave 40 trong 1 trận', reward: 800, gems: 8 },
        { id: 'm_wave60', icon: '🌊', name: 'Đạt Wave 60 trong 1 trận', reward: 1200, gems: 12 },
        { id: 'm_wave80', icon: '🌊', name: 'Đạt Wave 80 trong 1 trận', reward: 1800, gems: 18 },
        { id: 'm_boss1', icon: '☠️', name: 'Hạ 1 Boss trong 1 trận', reward: 400, gems: 4 },
        { id: 'm_boss3', icon: '☠️', name: 'Hạ 3 Boss trong 1 trận', reward: 900, gems: 9 },
        { id: 'm_ord5', icon: '📦', name: '5 đơn hỏa tốc trong 1 trận', reward: 350, gems: 3 },
        { id: 'm_lv15', icon: '📈', name: 'Đạt Lv.15 trong 1 trận', reward: 300, gems: 3 },
        { id: 'm_lv25', icon: '📈', name: 'Đạt Lv.25 trong 1 trận', reward: 700, gems: 7 },
        { id: 'm_lv35', icon: '📈', name: 'Đạt Lv.35 trong 1 trận', reward: 1500, gems: 15 },
        { id: 'm_combo30', icon: '🔥', name: 'Combo x30 trong 1 trận', reward: 350, gems: 3 },
        { id: 'm_combo80', icon: '🔥', name: 'Combo x80 trong 1 trận', reward: 800, gems: 8 },
        { id: 'm_ult3', icon: '🌟', name: 'Dùng 3 Chiêu Cuối trong 1 trận', reward: 400, gems: 4 }
      ];

      function getMissionProgress(m) {
        if (!run) return save.missionBest && save.missionBest[m.id] ? save.missionBest[m.id] : 0;
        return Math.max(run.missionBest && run.missionBest[m.id] ? run.missionBest[m.id] : 0, missionLiveProgress(m));
      }
      function missionLiveProgress(m) {
        if (m.id.startsWith('m_kills100')) return Math.min(run.kills, 100);
        if (m.id.startsWith('m_wave')) return run.wave - 1;
        if (m.id.startsWith('m_boss')) return run.bossKilled || 0;
        if (m.id.startsWith('m_ord')) return run.ordersDone;
        if (m.id.startsWith('m_lv')) return run.player.level;
        if (m.id.startsWith('m_combo')) return run.maxCombo;
        if (m.id.startsWith('m_ult')) return run.ultsCasted || 0;
        return 0;
      }
      function missionTarget(m) {
        if (m.id.startsWith('m_kills100')) return 100;
        return Number(m.id.replace(/^m_(wave|boss|ord|lv|combo|ult)/, '')) || 0;
      }
      function updateMissionBests() {
        if (!run) return;
        if (!run.missionBest) run.missionBest = {};
        MISSIONS.forEach(m => {
          const live = missionLiveProgress(m);
          run.missionBest[m.id] = Math.max(run.missionBest[m.id] || 0, live);
        });
      }
      // Fix: gọi sau mỗi wave clear & kill để mission luôn cập nhật
      function updateMissionBestsSafe() { try { updateMissionBests(); } catch (_) {} }
      function claimMission(m) {
        if (!save.missionBest) save.missionBest = {};
        if (save.claimedMissions.includes(m.id)) return;
        const best = save.missionBest[m.id] || 0;
        if (best < missionTarget(m)) return showToast('❌ Chưa hoàn thành mission này!', '#ef4444');
        save.claimedMissions.push(m.id);
        save.gold += m.reward;
        save.gems += m.gems;
        sound.playAchievement();
        showToast(`✅ Mission hoàn thành: +${m.reward}🪙 +${m.gems}💎!`, '#fbbf24');
        persistSave();
        renderHub();
      }

      /* =======================================================================
         1.8 QUEST CHAIN (tuyến tính, mở khóa tuần tự)
         ======================================================================= */
      const QUESTS = [
        { id: 'q1', icon: '🛵', name: 'Chương 1: Khởi Nghiệp', desc: 'Chơi 1 ván đấu (bất kỳ Chapter).', target: 1, key: 'totalRuns', gold: 200, gems: 2 },
        { id: 'q2', icon: '💥', name: 'Chương 2: Dọn Đường', desc: 'Hạ tổng 200 quái.', target: 200, key: 'totalKills', gold: 350, gems: 3 },
        { id: 'q3', icon: '🛒', name: 'Chương 3: Đầu Tư Xe', desc: 'Mua 8 món trong Cửa Hàng chính.', target: 8, key: 'shopBuys', gold: 500, gems: 4 },
        { id: 'q4', icon: '🌊', name: 'Chương 4: Vượt Bão', desc: 'Đạt Wave 15.', target: 15, key: 'maxWave', gold: 700, gems: 6 },
        { id: 'q5', icon: '☠️', name: 'Chương 5: Săn Trùm', desc: 'Hạ 3 Boss.', target: 3, key: 'bossKills', gold: 1000, gems: 8 },
        { id: 'q6', icon: '🏆', name: 'Chương 6: Huy Hiệu Ngời Sáng', desc: 'Nhận 10 thành tựu.', target: 10, key: 'achClaimedCount', gold: 1200, gems: 10 },
        { id: 'q7', icon: '🔥', name: 'Chương 7: Chuỗi Liên Hoàn', desc: 'Combo x60 trong 1 trận.', target: 60, key: 'maxCombo', gold: 1500, gems: 12 },
        { id: 'q8', icon: '🗺️', name: 'Chương 8: Mở Đường Lên Cao Tốc', desc: 'Mở khóa Chapter 5.', target: 5, key: 'unlockedChapters', gold: 2000, gems: 15 },
        { id: 'q9', icon: '👑', name: 'Chương 9: Huyền Thoại Đường Phố', desc: 'Đạt Wave 50.', target: 50, key: 'maxWave', gold: 3000, gems: 25 },
        { id: 'q10', icon: '🌟', name: 'Chương Final: Vua 5 Sao', desc: 'Chinh phục Wave 100 (hoàn thành game).', target: 100, key: 'maxWave', gold: 8000, gems: 60 },
        // --- Update 7: quests mới ---
        { id: 'q11', icon: '🎰', name: 'Chương 11: Vua May Mắn', desc: 'Sử dụng 5 Lucky Spin.', target: 5, key: 'luckySpins', gold: 2500, gems: 20 },
        { id: 'q12', icon: '☠️', name: 'Chương 12: Thách Thức Hard', desc: 'Hạ 10 Boss trong Hard Mode.', target: 10, key: 'hardBossKills', gold: 3500, gems: 30 },
        { id: 'q13', icon: '🎁', name: 'Chương 13: Nhà Sưu Tầm Rương', desc: 'Mở 15 rương MYTHIC/ULTIMATE.', target: 15, key: 'legendaryChests', gold: 5000, gems: 40 },
        { id: 'q14', icon: '🌈', name: 'Chương 14: Thợ Săn Rainbow', desc: 'Mua 5 món RAINBOW.', target: 5, key: 'rainbowBuys', gold: 6000, gems: 50 },
        { id: 'q15', icon: '👑', name: 'Chương 15: Huyền Thoại Đường Phố FTA', desc: 'Chinh phục Wave 100 ở 3 chapter khác nhau.', target: 3, key: 'chaptersCleared', gold: 12000, gems: 100 }
      ];
      function getQuestProgress(q) {
        if (q.key === 'achClaimedCount') return save.claimedAch.length;
        if (q.key === 'chaptersCleared') return Object.values(save.bestWaves).filter(w => w >= 100).length;
        return save.stats[q.key] || save[q.key] || 0;
      }
      function claimQuest(q) {
        if (!save.claimedQuests) save.claimedQuests = [];
        if (save.claimedQuests.includes(q.id)) return;
        // Chỉ nhận tuần tự
        const idx = QUESTS.indexOf(q);
        if (idx > 0 && !save.claimedQuests.includes(QUESTS[idx - 1].id)) {
          return showToast('❌ Phải hoàn thành nhiệm vụ trước đó trước!', '#ef4444');
        }
        if (getQuestProgress(q) < q.target) return showToast('❌ Chưa đạt mục tiêu!', '#ef4444');
        save.claimedQuests.push(q.id);
        save.gold += q.gold;
        save.gems += q.gems;
        sound.playUlt();
        showToast(`📜 QUEST HOÀN THÀNH: ${q.name}! +${q.gold}🪙 +${q.gems}💎`, '#fbbf24', 3400);
        persistSave();
        renderHub();
      }

      const SAVE_KEY = 'shipper_adv_u2_save_v1';

      function defaultSave() {
        return {
          gold: 250,
          gems: 10,
          unlockedChapters: 1,
          bestWaves: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
          upgrades: {},     // id -> level
          gear: {},         // id -> level
          ownedBikes: ['b_classic'],
          equippedBike: 'b_classic',
          claimedAch: [],
          claimedMissions: [],
          claimedQuests: [],
          missionBest: {},
          encountered: ['obstacle'],
          stats: {
            maxWave: 0,
            totalKills: 0,
            bossKills: 0,
            totalOrders: 0,
            shopBuys: 0,
            maxCombo: 0,
            maxLevel: 1,
            revives: 0,
            flawlessWaves: 0,
            shopBuysRun: 0,
            rerolls: 0,
            totalGold: 0,
            bestCombo: 0,
            totalGemsEarned: 0,
            timePlayedSec: 0,
            ultCasts: 0,
            eliteKills: 0,
            totalRuns: 0,
            victoryRuns: 0,
            dmgDealtAll: 0,
            dmgTakenAll: 0,
            luckySpins: 0,
            hardBossKills: 0,
            legendaryChests: 0,
            rainbowBuys: 0
          },
          settings: {
            sfx: true,
            bgm: false,
            shake: true,
            animations: true,
            perfMode: false,
            aiAuto: false
          }
        };
      }

      let save = defaultSave();

      function loadSave() {
        try {
          const raw = localStorage.getItem(SAVE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            save = Object.assign(defaultSave(), parsed);
            save.bestWaves = Object.assign({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, parsed.bestWaves || {});
            save.stats = Object.assign(defaultSave().stats, parsed.stats || {});
            save.settings = Object.assign(defaultSave().settings, parsed.settings || {});
            if (!Array.isArray(save.ownedBikes) || !save.ownedBikes.includes('b_classic')) {
              save.ownedBikes = ['b_classic'];
            }
          }
        } catch (_) {
          save = defaultSave();
        }
      }

      function persistSave() {
        try {
          localStorage.setItem(SAVE_KEY, JSON.stringify(save));
        } catch (_) {}
        // Update 10: cloud sync (chỉ khi đã đăng nhập)
        if (typeof scheduleCloudSync === 'function') scheduleCloudSync();
      }

      function getAchProgress(a) {
        if (a.key === 'unlockedChapters') return save.unlockedChapters;
        return save.stats[a.key] || 0;
      }

      function countClaimableAch() {
        let c = 0;
        for (const a of ACHIEVEMENTS) {
          if (!save.claimedAch.includes(a.id) && getAchProgress(a) >= a.target) c++;
        }
        return c;
      }

      const notifiedAch = new Set();
      function checkAchievementToasts() {
        for (const a of ACHIEVEMENTS) {
          if (!save.claimedAch.includes(a.id) && !notifiedAch.has(a.id) && getAchProgress(a) >= a.target) {
            notifiedAch.add(a.id);
            showToast(`🏆 Mở khóa thành tựu: ${a.name}!`, '#fbbf24');
            sound.playAchievement();
          }
        }
      }

      /* =======================================================================
         3. WEB AUDIO API SYNTHESIZER (SFX + OPTIONAL RETRO CHIPTUNE BGM)
         ======================================================================= */
      class AudioEngine {
        constructor() {
          this.ctx = null;
          this.bgmInterval = null;
          this.bgmStep = 0;
        }
        init() {
          if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) this.ctx = new AC();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
          this.syncBgm();
        }
        tone(f1, f2, dur, type = 'sine', vol = 0.12, delay = 0) {
          if (!save.settings.sfx || !this.ctx) return;
          try {
            const t = this.ctx.currentTime + delay;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f1, t);
            if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(25, f2), t + dur);
            g.gain.setValueAtTime(0.001, t);
            g.gain.linearRampToValueAtTime(vol, t + 0.01);
            g.gain.exponentialRampToValueAtTime(0.001, t + dur);
            osc.connect(g);
            g.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + dur + 0.02);
          } catch (_) {}
        }
        syncBgm() {
          if (save.settings.bgm && this.ctx) {
            if (!this.bgmInterval) {
              const bass = [130.8, 130.8, 164.8, 196.0, 146.8, 146.8, 174.6, 196.0];
              const lead = [523.2, 0, 659.2, 587.3, 523.2, 392.0, 440.0, 523.2];
              this.bgmInterval = setInterval(() => {
                if (!save.settings.bgm || !this.ctx || this.ctx.state !== 'running') return;
                const i = this.bgmStep % bass.length;
                this.bgmStep++;
                this.bgmNote(bass[i], 0.16, 'triangle', 0.045);
                if (lead[i] > 0) this.bgmNote(lead[i], 0.12, 'square', 0.022);
              }, 210);
            }
          } else if (this.bgmInterval) {
            clearInterval(this.bgmInterval);
            this.bgmInterval = null;
          }
        }
        bgmNote(freq, dur, type, vol) {
          try {
            const t = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, t);
            g.gain.setValueAtTime(vol, t);
            g.gain.exponentialRampToValueAtTime(0.001, t + dur);
            osc.connect(g);
            g.connect(this.ctx.destination);
            osc.start(t);
            osc.stop(t + dur + 0.02);
          } catch (_) {}
        }
        playHorn() { this.tone(410, 380, 0.18, 'sawtooth', 0.07); this.tone(520, 490, 0.18, 'square', 0.05); }
        playBoba() { this.tone(620, 170, 0.14, 'triangle', 0.09); }
        playLaser() { this.tone(1100, 320, 0.15, 'sawtooth', 0.08); }
        playShoot() { this.tone(720, 420, 0.07, 'triangle', 0.06); }
        playBoom() { this.tone(140, 35, 0.28, 'sawtooth', 0.14); }
        playCoin() { this.tone(980, 1480, 0.09, 'sine', 0.08); }
        playDash() { this.tone(260, 740, 0.13, 'sine', 0.09); }
        playHit() { this.tone(160, 55, 0.15, 'sawtooth', 0.12); }
        playLevelUp() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, f * 1.02, 0.16, 'triangle', 0.11, i * 0.065)); }
        playAchievement() { [659, 880, 1174].forEach((f, i) => this.tone(f, f, 0.2, 'sine', 0.11, i * 0.08)); }
        playBossSiren() { for (let i = 0; i < 3; i++) { this.tone(420, 860, 0.24, 'sawtooth', 0.1, i * 0.3); } }
        playUlt() { [330, 440, 659, 880, 1318].forEach((f, i) => this.tone(f, f * 1.1, 0.22, 'sawtooth', 0.11, i * 0.05)); }
      }
      const sound = new AudioEngine();

      /* =======================================================================
         4. UI HELPERS & TOAST / CONFIRM MODAL (NO alert/confirm!)
         ======================================================================= */
      const canvas = document.getElementById('gameCanvas');
      const ctx = canvas.getContext('2d');
      const mmCanvas = document.getElementById('minimapCanvas');
      const mmCtx = mmCanvas.getContext('2d');

      const $ = id => document.getElementById(id);

      function showToast(msg, color = '#fbbf24', ms = 2600) {
        const el = document.createElement('div');
        el.className = 'toast-item';
        el.style.borderColor = color;
        el.textContent = msg;
        $('toastStack').appendChild(el);
        setTimeout(() => {
          el.style.opacity = '0';
          el.style.transition = 'opacity 0.25s';
          setTimeout(() => el.remove(), 260);
        }, ms);
      }

      let confirmCallback = null;
      function openConfirm(title, text, onYes) {
        $('confirmTitle').textContent = title;
        $('confirmText').textContent = text;
        confirmCallback = onYes;
        $('confirmModal').classList.remove('hidden');
      }
      $('btnConfirmYes').addEventListener('click', () => {
        $('confirmModal').classList.add('hidden');
        if (confirmCallback) confirmCallback();
        confirmCallback = null;
      });
      $('btnConfirmNo').addEventListener('click', () => {
        $('confirmModal').classList.add('hidden');
        confirmCallback = null;
      });

      function fmtTime(s) {
        const t = Math.max(0, Math.floor(s));
        return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
      }

      /* =======================================================================
         5. MENU HUB RENDERING (5 TABS)
         ======================================================================= */
      let activeHubTab = 'play';
      let activeShopSub = 'upgrades';

      function updateTopResources() {
        $('resGold').textContent = save.gold.toLocaleString('vi-VN');
        $('resGems').textContent = save.gems.toLocaleString('vi-VN');
        $('resAch').textContent = `${save.claimedAch.length}/${ACHIEVEMENTS.length}`;
        // Update 6: FTA Rank (C, B, A, S, SS, SSS theo % thành tựu)
        const achPct = save.claimedAch.length / ACHIEVEMENTS.length;
        const rank = achPct >= 0.9 ? 'SSS' : achPct >= 0.7 ? 'SS' : achPct >= 0.5 ? 'S' : achPct >= 0.3 ? 'A' : achPct >= 0.15 ? 'B' : 'C';
        const rankCol = { C: '#94a3b8', B: '#38bdf8', A: '#34d399', S: '#fbbf24', SS: '#f97316', SSS: '#ef4444' }[rank];
        const rankEl = $('resRank');
        if (rankEl) { rankEl.textContent = rank; rankEl.style.color = rankCol; }
        const claimable = countClaimableAch();
        const badge = $('achClaimBadge');
        if (claimable > 0) {
          badge.textContent = claimable;
          badge.classList.remove('hidden');
        } else {
          badge.classList.add('hidden');
        }
        $('btnToggleSfxTop').textContent = save.settings.sfx ? '🔊' : '🔇';
        $('btnToggleBgmTop').textContent = save.settings.bgm ? '🎵' : '🔕';
      }

      function renderHub() {
        updateTopResources();
        document.querySelectorAll('.nav-tab').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.tab === activeHubTab);
        });
        const container = $('hubContent');

        if (activeHubTab === 'play') renderTabPlay(container);
        else if (activeHubTab === 'shop') renderTabShop(container);
        else if (activeHubTab === 'quests') renderTabQuests(container);
        else if (activeHubTab === 'achievements') renderTabAchievements(container);
        else if (activeHubTab === 'missions') renderTabMissions(container);
        else if (activeHubTab === 'stats') renderTabStats(container);
        else if (activeHubTab === 'bestiary') renderTabBestiary(container);
        else if (activeHubTab === 'settings') renderTabSettings(container);
        else if (activeHubTab === 'account') renderTabAccount(container);
      }

      /* =======================================================================
         UPDATE 10: ACCOUNT / CLOUD TAB (Supabase + Vercel API)
         ======================================================================= */
      function renderTabAccount(container) {
        const A = window.FTA_Account;
        const logged = A && A.isLoggedIn();
        const offline = typeof location !== 'undefined' && !/^https?:$/.test(location.protocol);
        let html = `
          <div class="section-header">
            <div>
              <div class="section-title">👤 TÀI KHOẢN &amp; ĐỒNG BỘ ĐÁM MÂY</div>
              <div class="section-desc">Đăng nhập để lưu tiến trình trên server — đổi thiết bị/URL không mất dữ liệu.</div>
            </div>
          </div>`;

        if (offline) {
          html += `
            <div class="settings-panel" style="border-color:rgba(251,191,36,0.5);">
              <h3 style="color:#fbbf24;">⚠️ Chưa có kết nối Server</h3>
              <div style="font-size:0.84rem; color:#cbd5e1; line-height:1.7;">
                Bạn đang mở game bằng <code>file://</code> (file trực tiếp). Tài khoản cloud cần chạy qua <strong>http(s)</strong>.<br><br>
                Để bật tài khoản:<br>
                1. Deploy thư mục game + server lên <strong>Vercel</strong> (xem <code>server/README.md</code>).<br>
                2. Tạo project <strong>Supabase</strong>, chạy <code>schema.sql</code>.<br>
                3. Thêm biến môi trường <code>SUPABASE_URL</code> + <code>SUPABASE_SERVICE_ROLE_KEY</code> + <code>JWT_SECRET</code> trên Vercel.<br>
                4. Mở URL Vercel → tab Tài khoản → tạo tài khoản.<br><br>
                Game hiện vẫn chạy bình thường và lưu cục bộ trong trình duyệt.
              </div>
            </div>`;
          container.innerHTML = html;
          return;
        }

        if (!logged) {
          html += `
            <div class="settings-grid">
              <div class="settings-panel">
                <h3 style="color:#34d399;">🔐 Đăng Nhập</h3>
                <label style="font-size:0.78rem; color:#cbd5e1;">Tên tài khoản</label>
                <input class="save-textarea" id="accLoginUser" style="height:auto; padding:10px;" placeholder="Tên đăng nhập (3-20 ký tự)" autocomplete="username" />
                <label style="font-size:0.78rem; color:#cbd5e1;">Mật khẩu</label>
                <input class="save-textarea" id="accLoginPass" type="password" style="height:auto; padding:10px;" placeholder="Mật khẩu (>= 6 ký tự)" autocomplete="current-password" />
                <button class="btn btn-emerald" id="btnLogin">🔓 Đăng Nhập</button>
              </div>
              <div class="settings-panel">
                <h3 style="color:#38bdf8;">🆕 Tạo Tài Khoản</h3>
                <label style="font-size:0.78rem; color:#cbd5e1;">Tên tài khoản</label>
                <input class="save-textarea" id="accRegUser" style="height:auto; padding:10px;" placeholder="Tên đăng nhập mới" autocomplete="username" />
                <label style="font-size:0.78rem; color:#cbd5e1;">Mật khẩu</label>
                <input class="save-textarea" id="accRegPass" type="password" style="height:auto; padding:10px;" placeholder="Mật khẩu (>= 6 ký tự)" autocomplete="new-password" />
                <button class="btn btn-cyan" id="btnRegister">✨ Tạo &amp; Đăng Nhập</button>
              </div>
            </div>
            <div class="settings-panel" style="margin-top:14px;">
              <div style="font-size:0.8rem; color:#94a3b8; line-height:1.6;">
                ℹ️ <strong style="color:#fbbf24;">Chế độ offline:</strong> Nếu server chưa cấu hình, tài khoản sẽ không hoạt động và game vẫn lưu cục bộ như bình thường. Sau khi bạn deploy Vercel + Supabase, chỉ cần mở lại trang — đăng nhập sẽ tự đồng bộ.
              </div>
            </div>`;
        } else {
          const lastSync = A.lastSyncAt ? new Date(A.lastSyncAt).toLocaleTimeString('vi-VN') : '—';
          html += `
            <div class="equipped-banner" style="margin-bottom:16px;">
              <div style="display:flex; align-items:center; gap:12px;">
                <div style="font-size:2rem; width:50px; height:50px; border-radius:50%; background:linear-gradient(135deg,#10b981,#38bdf8); display:flex; align-items:center; justify-content:center;">👤</div>
                <div>
                  <div style="font-size:0.72rem; color:#94a3b8; font-weight:700;">ĐANG ĐĂNG NHẬP</div>
                  <div style="font-weight:800; font-size:1.1rem; color:#fff;">${A.getUsername()}</div>
                </div>
              </div>
              <button class="btn btn-danger btn-sm" id="btnLogout">🚪 Đăng Xuất</button>
            </div>
            <div class="settings-panel">
              <h3 style="color:#34d399;">☁️ Đồng Bộ Đám Mây</h3>
              <div style="font-size:0.82rem; color:#cbd5e1; line-height:1.6; margin-bottom:10px;">
                Tiến trình tự động lưu lên server mỗi khi có thay đổi (Vàng, Đá Quý, Xe, Thành Tựu...).
                <br>Lần đồng bộ cuối: <strong style="color:#fbbf24;">${lastSync}</strong>
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button class="btn btn-cyan btn-sm" id="btnCloudPush">⬆️ Đẩy Lên Server</button>
                <button class="btn btn-emerald btn-sm" id="btnCloudPull">⬇️ Tải Từ Server</button>
                <button class="btn btn-ghost btn-sm" id="btnCloudRefresh">🔄 Làm Mới</button>
              </div>
            </div>`;
        }
        container.innerHTML = html;

        if (!logged) {
          const doLogin = async () => {
            const u = ($('accLoginUser').value || '').trim();
            const p = $('accLoginPass').value || '';
            if (!u || !p) return showToast('Nhập tên và mật khẩu!', '#ef4444');
            try {
              await window.FTA_Account.login(u, p);
              showToast('✅ Đăng nhập thành công! Đang tải dữ liệu...', '#10b981');
              await cloudPullIntoGame(true);
              renderHub();
            } catch (e) {
              showToast('❌ ' + (e.message || 'Đăng nhập thất bại') + ' (Server chưa cấu hình?)', '#ef4444', 4000);
            }
          };
          const doReg = async () => {
            const u = ($('accRegUser').value || '').trim();
            const p = $('accRegPass').value || '';
            if (u.length < 3 || u.length > 20) return showToast('Tên phải 3-20 ký tự!', '#ef4444');
            if (p.length < 6) return showToast('Mật khẩu phải >= 6 ký tự!', '#ef4444');
            try {
              await window.FTA_Account.register(u, p);
              showToast('🎉 Tạo tài khoản thành công! Đã đăng nhập.', '#10b981');
              // Đẩy save hiện tại lên luôn
              await window.FTA_Account.pushSave(save);
              renderHub();
            } catch (e) {
              showToast('❌ ' + (e.message || 'Tạo tài khoản thất bại') + ' (Server chưa cấu hình?)', '#ef4444', 4000);
            }
          };
          if ($('btnLogin')) $('btnLogin').addEventListener('click', doLogin);
          if ($('btnRegister')) $('btnRegister').addEventListener('click', doReg);
          if ($('accLoginPass')) $('accLoginPass').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
          if ($('accRegPass')) $('accRegPass').addEventListener('keydown', e => { if (e.key === 'Enter') doReg(); });
        } else {
          $('btnLogout').addEventListener('click', () => {
            openConfirm('🚪 Đăng Xuất?', 'Bạn vẫn giữ dữ liệu cục bộ trên máy này, nhưng sẽ không còn đồng bộ lên server.', () => {
              window.FTA_Account.logout();
              renderHub();
              showToast('Đã đăng xuất.', '#94a3b8');
            });
          });
          $('btnCloudPush').addEventListener('click', async () => {
            const ok = await window.FTA_Account.pushSave(save);
            showToast(ok ? '⬆️ Đã đẩy dữ liệu lên server!' : '❌ Đẩy thất bại (server chưa cấu hình?)', ok ? '#10b981' : '#ef4444');
            renderHub();
          });
          $('btnCloudPull').addEventListener('click', async () => {
            const ok = await cloudPullIntoGame(false);
            showToast(ok ? '⬇️ Đã tải dữ liệu từ server!' : '❌ Không có dữ liệu server.', ok ? '#10b981' : '#ef4444');
            renderHub();
          });
          $('btnCloudRefresh').addEventListener('click', () => renderHub());
        }
      }

      // Tải save từ cloud và merge vào game
      async function cloudPullIntoGame(quiet) {
        try {
          const cloudSave = await window.FTA_Account.pullSave();
          if (!cloudSave) return false;
          save = Object.assign(defaultSave(), cloudSave);
          save.bestWaves = Object.assign({ 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }, cloudSave.bestWaves || {});
          save.stats = Object.assign(defaultSave().stats, cloudSave.stats || {});
          save.settings = Object.assign(defaultSave().settings, cloudSave.settings || {});
          persistSave();
          updateTopResources();
          if (!quiet) showToast('☁️ Đã tải tiến trình từ server!', '#10b981');
          return true;
        } catch (e) {
          if (!quiet) console.warn('[FTA] pull failed', e.message);
          return false;
        }
      }

      // Cloud auto-sync debounce
      let cloudSyncTimer = null;
      function scheduleCloudSync() {
        if (!window.FTA_Account || !window.FTA_Account.isLoggedIn()) return;
        clearTimeout(cloudSyncTimer);
        cloudSyncTimer = setTimeout(() => {
          window.FTA_Account.pushSave(save).then(ok => {
            if (ok && activeHubTab === 'account') renderHub();
          });
        }, 2500);
      }

      function renderTabQuests(container) {
        let html = `
          <div class="section-header">
            <div>
              <div class="section-title">📜 CÂU CHUYỆN CHÍNH (Quest Chain)</div>
              <div class="section-desc">Hoàn thành tuần tự từng chương để mở chương tiếp theo. Phần thưởng lớn!</div>
            </div>
          </div>
          <div class="ach-grid">
        `;
        QUESTS.forEach((q, i) => {
          const claimed = (save.claimedQuests || []).includes(q.id);
          const prevClaimed = i === 0 || (save.claimedQuests || []).includes(QUESTS[i - 1].id);
          const prog = getQuestProgress(q);
          const ready = !claimed && prevClaimed && prog >= q.target;
          const locked = !prevClaimed && !claimed;
          const pct = Math.min(100, Math.round((prog / q.target) * 100));
          html += `
            <div class="ach-card ${ready ? 'ready' : ''} ${claimed ? 'claimed' : ''} ${locked ? 'locked' : ''}" style="${locked ? 'opacity:0.5;' : ''}">
              <div class="ach-icon">${locked ? '🔒' : q.icon}</div>
              <div class="ach-body">
                <div class="ach-title">${q.name}</div>
                <div class="ach-desc">${q.desc}</div>
                <div class="progress-bar-wrap" style="height:7px; margin-bottom:5px;">
                  <div class="progress-bar-fill" style="width:${pct}%; background:${claimed ? '#10b981' : '#fbbf24'};"></div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="ach-reward">🪙 ${q.gold.toLocaleString('vi-VN')} • 💎 ${q.gems}</span>
                  <span style="font-size:0.72rem; color:#94a3b8;">${Math.min(prog, q.target)}/${q.target}</span>
                </div>
              </div>
              <div>
                ${claimed ? '<span style="color:#34d399; font-weight:800; font-size:0.78rem;">✅ XONG</span>' :
                  (ready ? `<button class="btn btn-gold btn-sm btn-claim-quest" data-id="${q.id}">NHẬN</button>` :
                  (locked ? '<span style="color:#64748b; font-weight:800; font-size:0.78rem;">🔒 KHÓA</span>' :
                  '<span style="color:#94a3b8; font-weight:800; font-size:0.78rem;">⚔️ CÀY</span>'))}
              </div>
            </div>
          `;
        });
        html += `</div>`;
        container.innerHTML = html;
        container.querySelectorAll('.btn-claim-quest').forEach(btn => {
          btn.addEventListener('click', () => claimQuest(QUESTS.find(x => x.id === btn.dataset.id)));
        });
      }

      function renderTabMissions(container) {
        let html = `
          <div class="section-header">
            <div>
              <div class="section-title">🎯 NHIỆM VỤ TRONG TRẬN (Mission)</div>
              <div class="section-desc">Hoàn thành mục tiêu trong 1 trận đấu để nhận Vàng & Đá Quý.</div>
            </div>
          </div>
          <div class="ach-grid">
        `;
        MISSIONS.forEach(m => {
          const claimed = save.claimedMissions.includes(m.id);
          const best = (save.missionBest || {})[m.id] || 0;
          const target = missionTarget(m);
          const ready = !claimed && best >= target;
          const pct = Math.min(100, Math.round((best / target) * 100));
          html += `
            <div class="ach-card ${ready ? 'ready' : ''} ${claimed ? 'claimed' : ''}">
              <div class="ach-icon">${m.icon}</div>
              <div class="ach-body">
                <div class="ach-title">${m.name}</div>
                <div class="progress-bar-wrap" style="height:7px; margin-bottom:5px;">
                  <div class="progress-bar-fill" style="width:${pct}%; background:${claimed ? '#10b981' : '#fbbf24'};"></div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="ach-reward">🪙 ${m.reward} • 💎 ${m.gems}</span>
                  <span style="font-size:0.72rem; color:#94a3b8;">Kỷ lục: ${best}/${target}</span>
                </div>
              </div>
              <div>
                ${claimed ? '<span style="color:#34d399; font-weight:800; font-size:0.78rem;">✅ ĐÃ NHẬN</span>' :
                  (ready ? `<button class="btn btn-gold btn-sm btn-claim-mission" data-id="${m.id}">NHẬN THƯỞNG</button>` :
                  `<span style="color:#94a3b8; font-weight:800; font-size:0.78rem;">🔒 ĐANG CÀY</span>`)}
              </div>
            </div>
          `;
        });
        html += `</div>`;
        container.innerHTML = html;
        container.querySelectorAll('.btn-claim-mission').forEach(btn => {
          btn.addEventListener('click', () => claimMission(MISSIONS.find(x => x.id === btn.dataset.id)));
        });
      }

      function renderTabStats(container) {
        const s = save.stats;
        const st = (label, val, col = '#fff') => `
          <div class="sum-box"><small>${label}</small><strong style="color:${col};">${val}</strong></div>`;
        const timeH = Math.floor((s.timePlayedSec || 0) / 3600), timeM = Math.floor(((s.timePlayedSec || 0) % 3600) / 60);
        container.innerHTML = `
          <div class="section-header">
            <div>
              <div class="section-title">📊 THỐNG KÊ CHI TIẾT TOÀN BỘ GAME</div>
              <div class="section-desc">Mọi con số của tay lái bạn được ghi lại tại đây.</div>
            </div>
          </div>
          <div class="settings-panel" style="margin-bottom:16px;">
            <h3 style="color:#38bdf8;">⚔️ CHIẾN ĐẤU</h3>
            <div class="summary-grid" style="margin:8px 0 0;">
              ${st('💥 Quái đã hạ', (s.totalKills || 0).toLocaleString('vi-VN'), '#f97316')}
              ${st('☠️ Boss đã hạ', s.bossKills || 0, '#ef4444')}
              ${st('👑 Quái tinh anh', s.eliteKills || 0, '#fbbf24')}
              ${st('🔥 Combo cao nhất', 'x' + (s.maxCombo || 0), '#ec4899')}
              ${st('📈 Cấp cao nhất', 'Lv.' + (s.maxLevel || 1), '#a855f7')}
              ${st('🌟 Chiêu cuối', s.ultsCasts || 0, '#fbbf24')}
            </div>
          </div>
          <div class="settings-panel" style="margin-bottom:16px;">
            <h3 style="color:#34d399;">📦 GIAO HÀNG & TIẾN ĐỘ</h3>
            <div class="summary-grid" style="margin:8px 0 0;">
              ${st('🌊 Wave cao nhất', s.maxWave || 0, '#38bdf8')}
              ${st('⚡ Đơn hỏa tốc', s.totalOrders || 0, '#34d399')}
              ${st('🛵 Ván đã chơi', s.totalRuns || 0, '#94a3b8')}
              ${st('⏱️ Tổng thời gian', `${timeH}h ${timeM}m`, '#fbbf24')}
              ${st('🛡️ Wave không tì vết', s.flawlessWaves || 0, '#a855f7')}
              ${st('⛑️ Số lần hồi sinh', s.revives || 0, '#ef4444')}
            </div>
          </div>
          <div class="settings-panel">
            <h3 style="color:#fbbf24;">🛒 KINH TẾ & SHOP</h3>
            <div class="summary-grid" style="margin:8px 0 0;">
              ${st('🪙 Tổng vàng kiếm được', (s.totalGold || 0).toLocaleString('vi-VN'), '#fde68a')}
              ${st('💎 Tổng đá quý kiếm được', s.totalGemsEarned || 0, '#7dd3fc')}
              ${st('🧰 Lượt mua Cửa Hàng chính', s.shopBuys || 0, '#94a3b8')}
              ${st('🛍️ Lượt mua Shop Wave', s.shopBuysRun || 0, '#94a3b8')}
              ${st('🎲 Lượt Reroll', s.rerolls || 0, '#94a3b8')}
              ${st('🏆 Thành tựu', `${save.claimedAch.length}/${ACHIEVEMENTS.length}`, '#fbbf24')}
            </div>
          </div>
        `;
      }

      let globalHardMode = false;
      function renderTabPlay(container) {
        const bike = SHOP_BIKES.find(b => b.id === save.equippedBike) || SHOP_BIKES[0];
        let html = `
          <div class="equipped-banner">
            <div style="display:flex; align-items:center; gap:12px;">
              <div style="font-size:2rem; background:rgba(15,23,42,0.8); width:50px; height:50px; border-radius:14px; display:flex; align-items:center; justify-content:center; border:2px solid ${bike.color};">${bike.icon}</div>
              <div>
                <div style="font-size:0.75rem; color:#94a3b8; font-weight:700;">XE ĐANG SỬ DỤNG</div>
                <div style="font-weight:800; font-size:1.05rem; color:#fff;">${bike.name} <span style="color:#6ee7b7; font-size:0.8rem;">• ${bike.statText}</span></div>
              </div>
            </div>
            <button class="btn btn-orange btn-sm" id="btnQuickShop">🛒 Đổi Xe / Nâng Cấp</button>
          </div>
          <div class="section-header">
            <div>
              <div class="section-title">🗺️ CHỌN BẢN ĐỒ CHAPTER (TỐI ĐA 100 WAVE)</div>
              <div class="section-desc">Vượt qua <strong>Wave 50</strong> ở mỗi Chapter để mở khóa Chapter tiếp theo!</div>
            </div>
          </div>
          <div class="chapters-grid">
        `;

        CHAPTERS.forEach(ch => {
          const unlocked = ch.id <= save.unlockedChapters;
          const best = save.bestWaves[ch.id] || 0;
          const cleared50 = best >= 50;
          let statusHtml = unlocked
            ? (cleared50 ? `<span class="chapter-status status-clear">★ ĐÃ VƯỢT W50</span>` : `<span class="chapter-status status-open">ĐÃ MỞ</span>`)
            : `<span class="chapter-status status-lock">🔒 CẦN W50 CH.${ch.id - 1}</span>`;

          html += `
            <div class="chapter-card ${unlocked ? '' : 'locked'}" style="--ch-color:${ch.color};">
              <div class="chapter-accent-bar"></div>
              <div class="chapter-top">
                <div style="display:flex; gap:12px; align-items:center;">
                  <div class="chapter-icon">${ch.icon}</div>
                  <div>
                    <div style="font-size:0.72rem; font-weight:800; color:${ch.color};">CHAPTER ${ch.id} • x${ch.goldMult} VÀNG</div>
                    <h3 style="font-size:1.05rem; font-weight:800; color:#fff;">${ch.name}</h3>
                  </div>
                </div>
                ${statusHtml}
              </div>
              <p style="font-size:0.81rem; color:#cbd5e1; line-height:1.45; flex:1;">${ch.desc}</p>
              <div>
                <div style="display:flex; justify-content:space-between; font-size:0.75rem; font-weight:700; margin-bottom:4px;">
                  <span>Kỷ lục Wave: <strong style="color:#fbbf24;">${best} / 100</strong></span>
                  <span>Mốc mở khóa: 50</span>
                </div>
                <div class="progress-bar-wrap">
                  <div class="progress-bar-fill" style="width:${Math.min(100, best)}%;"></div>
                </div>
              </div>
              <button class="btn ${unlocked ? 'btn-emerald' : 'btn-ghost'} btn-start-ch" data-ch="${ch.id}" ${unlocked ? '' : 'disabled'}>
                ${unlocked ? '🚀 XUẤT PHÁT NGAY' : `🔒 Vượt Wave 50 Chapter ${ch.id - 1}`}
              </button>
              ${unlocked ? `<button class="btn btn-sm ${globalHardMode ? 'btn-danger' : 'btn-ghost'} btn-diff-toggle" data-ch="${ch.id}" style="margin-top:6px; width:100%;">${globalHardMode ? '☠️ HARD MODE: BẬT' : '😉 HARD MODE: TẮT'}</button>` : ''}
            </div>
          `;
        });

        html += `</div>`;
        container.innerHTML = html;

        const quickBtn = $('btnQuickShop');
        if (quickBtn) quickBtn.addEventListener('click', () => { activeHubTab = 'shop'; renderHub(); });
        const isHard = globalHardMode;
        container.querySelectorAll('.btn-start-ch').forEach(btn => {
          btn.addEventListener('click', () => startChapterRun(Number(btn.dataset.ch), isHard));
        });
        container.querySelectorAll('.btn-diff-toggle').forEach(btn => {
          btn.addEventListener('click', () => { globalHardMode = !globalHardMode; renderHub(); });
        });
      }

      function renderTabShop(container) {
        let html = `
          <div class="section-header">
            <div>
              <div class="section-title">🛒 CỬA HÀNG FTA (24 MÓN ĐỒ VĨNH VIỄN)</div>
              <div class="section-desc">Mọi nâng cấp được lưu tự động và áp dụng cho tất cả các Chapter.</div>
            </div>
          </div>
          <div class="sub-tabs">
            <button class="sub-tab ${activeShopSub === 'upgrades' ? 'active' : ''}" data-sub="upgrades">🔧 Nâng Cấp Xe (8)</button>
            <button class="sub-tab ${activeShopSub === 'gear' ? 'active' : ''}" data-sub="gear">🧿 Trang Bị &amp; Bùa (8)</button>
            <button class="sub-tab ${activeShopSub === 'bikes' ? 'active' : ''}" data-sub="bikes">🏍️ Bộ Sưu Tập Xe (8)</button>
          </div>
          <div class="shop-grid">
        `;

        if (activeShopSub === 'upgrades' || activeShopSub === 'gear') {
          const list = activeShopSub === 'upgrades' ? SHOP_UPGRADES : SHOP_GEAR;
          const store = activeShopSub === 'upgrades' ? save.upgrades : save.gear;

          list.forEach(item => {
            const lvl = store[item.id] || 0;
            const isMax = lvl >= item.maxLvl;
            const cost = Math.round(item.baseCost * Math.pow(1.45, lvl));
            const iconCurr = item.curr === 'gold' ? '🪙' : '💎';
            const canAfford = !isMax && (item.curr === 'gold' ? save.gold >= cost : save.gems >= cost);

            html += `
              <div class="shop-card">
                <div class="shop-head">
                  <div class="shop-icon">${item.icon}</div>
                  <div>
                    <div class="shop-name">${item.name}</div>
                    <div class="shop-lvl">Cấp ${lvl} / ${item.maxLvl}</div>
                  </div>
                </div>
                <div class="shop-desc">${item.desc}</div>
                <div class="shop-stat">Hiện tại: ${lvl > 0 ? item.statText(lvl) : 'Chưa nâng cấp'}</div>
                <button class="btn ${isMax ? 'btn-ghost' : (canAfford ? 'btn-orange' : 'btn-ghost')} btn-sm btn-buy-stat"
                  data-cat="${activeShopSub}" data-id="${item.id}" data-cost="${cost}" data-curr="${item.curr}"
                  ${isMax || !canAfford ? 'disabled' : ''}>
                  ${isMax ? '✅ ĐÃ TỐI ĐA' : `Nâng Cấp (${iconCurr} ${cost.toLocaleString('vi-VN')})`}
                </button>
              </div>
            `;
          });
        } else {
          SHOP_BIKES.forEach(bike => {
            const owned = save.ownedBikes.includes(bike.id);
            const equipped = save.equippedBike === bike.id;
            const iconCurr = bike.curr === 'gold' ? '🪙' : '💎';
            const canAfford = !owned && (bike.curr === 'gold' ? save.gold >= bike.cost : save.gems >= bike.cost);

            html += `
              <div class="shop-card ${equipped ? 'equipped' : ''}">
                <div class="shop-head">
                  <div class="shop-icon" style="border-color:${bike.color};">${bike.icon}</div>
                  <div>
                    <div class="shop-name">${bike.name}</div>
                    <div class="shop-lvl" style="color:${equipped ? '#34d399' : '#94a3b8'};">${equipped ? '★ ĐANG TRANG BỊ' : (owned ? 'Đã sở hữu' : 'Chưa mở khóa')}</div>
                  </div>
                </div>
                <div class="shop-desc">${bike.desc}</div>
                <div class="shop-stat">${bike.statText}</div>
                ${owned
                  ? `<button class="btn ${equipped ? 'btn-ghost' : 'btn-emerald'} btn-sm btn-equip-bike" data-id="${bike.id}" ${equipped ? 'disabled' : ''}>${equipped ? '✅ Đang Dùng' : '🏍️ Trang Bị'}</button>`
                  : `<button class="btn ${canAfford ? 'btn-gold' : 'btn-ghost'} btn-sm btn-buy-bike" data-id="${bike.id}" ${canAfford ? '' : 'disabled'}>Mua (${iconCurr} ${bike.cost.toLocaleString('vi-VN')})</button>`
                }
              </div>
            `;
          });
        }

        html += `</div>`;
        container.innerHTML = html;

        container.querySelectorAll('.sub-tab').forEach(btn => {
          btn.addEventListener('click', () => { activeShopSub = btn.dataset.sub; renderHub(); });
        });

        container.querySelectorAll('.btn-buy-stat').forEach(btn => {
          btn.addEventListener('click', () => {
            sound.init();
            const cat = btn.dataset.cat;
            const id = btn.dataset.id;
            const cost = Number(btn.dataset.cost);
            const curr = btn.dataset.curr;
            if (curr === 'gold' && save.gold >= cost) save.gold -= cost;
            else if (curr === 'gems' && save.gems >= cost) save.gems -= cost;
            else return;

            const store = cat === 'upgrades' ? save.upgrades : save.gear;
            store[id] = (store[id] || 0) + 1;
            save.stats.shopBuys++;
            sound.playCoin();
            checkAchievementToasts();
            persistSave();
            renderHub();
          });
        });

        container.querySelectorAll('.btn-buy-bike').forEach(btn => {
          btn.addEventListener('click', () => {
            sound.init();
            const bike = SHOP_BIKES.find(b => b.id === btn.dataset.id);
            if (!bike) return;
            if (bike.curr === 'gold' && save.gold >= bike.cost) save.gold -= bike.cost;
            else if (bike.curr === 'gems' && save.gems >= bike.cost) save.gems -= bike.cost;
            else return;
            save.ownedBikes.push(bike.id);
            save.equippedBike = bike.id;
            save.stats.shopBuys++;
            sound.playLevelUp();
            showToast(`🏍️ Đã sở hữu & trang bị ${bike.name}!`, '#34d399');
            checkAchievementToasts();
            persistSave();
            renderHub();
          });
        });

        container.querySelectorAll('.btn-equip-bike').forEach(btn => {
          btn.addEventListener('click', () => {
            sound.init();
            save.equippedBike = btn.dataset.id;
            sound.playCoin();
            persistSave();
            renderHub();
          });
        });
      }

      function renderTabAchievements(container) {
        let html = `
          <div class="section-header">
            <div>
              <div class="section-title">🏆 HỆ THỐNG THÀNH TỰU (${save.claimedAch.length}/${ACHIEVEMENTS.length})</div>
              <div class="section-desc">Hoàn thành mục tiêu để nhận Vàng 🪙 và Đá Quý 5 Sao 💎 miễn phí!</div>
            </div>
          </div>
          <div class="ach-grid">
        `;

        ACHIEVEMENTS.forEach(a => {
          const prog = Math.min(a.target, getAchProgress(a));
          const pct = Math.round((prog / a.target) * 100);
          const claimed = save.claimedAch.includes(a.id);
          const ready = !claimed && prog >= a.target;

          html += `
            <div class="ach-card ${ready ? 'ready' : ''} ${claimed ? 'claimed' : ''}">
              <div class="ach-icon">${a.icon}</div>
              <div class="ach-body">
                <div class="ach-title">${a.name}</div>
                <div class="ach-desc">${a.desc}</div>
                <div class="progress-bar-wrap" style="height:7px; margin-bottom:5px;">
                  <div class="progress-bar-fill" style="width:${pct}%; background:${claimed ? '#10b981' : '#fbbf24'};"></div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="ach-reward">🪙 ${a.gold} • 💎 ${a.gems}</span>
                  <span style="font-size:0.72rem; color:#94a3b8;">${prog}/${a.target}</span>
                </div>
              </div>
              <div>
                ${claimed
                  ? `<span style="color:#34d399; font-weight:800; font-size:0.78rem;">✅ ĐÃ NHẬN</span>`
                  : (ready
                    ? `<button class="btn btn-gold btn-sm btn-claim-ach" data-id="${a.id}">Nhận</button>`
                    : `<span style="color:#64748b; font-size:0.75rem; font-weight:700;">🔒 Khóa</span>`)
                }
              </div>
            </div>
          `;
        });

        html += `</div>`;
        container.innerHTML = html;

        container.querySelectorAll('.btn-claim-ach').forEach(btn => {
          btn.addEventListener('click', () => {
            sound.init();
            const a = ACHIEVEMENTS.find(x => x.id === btn.dataset.id);
            if (!a || save.claimedAch.includes(a.id)) return;
            save.claimedAch.push(a.id);
            save.gold += a.gold;
            save.gems += a.gems;
            sound.playAchievement();
            showToast(`🎁 Nhận +${a.gold} 🪙 và +${a.gems} 💎!`, '#34d399');
            persistSave();
            renderHub();
          });
        });
      }

      function renderTabBestiary(container) {
        let html = `
          <div class="section-header">
            <div>
              <div class="section-title">🎮 HƯỚNG DẪN ĐIỀU KHIỂN</div>
              <div class="section-desc">
                • <strong>W A S D / Phím Mũi Tên</strong> (hoặc Joystick cảm ứng): Lái xe lạng lách.<br/>
                • <strong>SPACE / SHIFT</strong>: Lạng Lách siêu tốc (bất tử thoáng qua + để lại bóng mờ).<br/>
                • <strong>E</strong>: Kích hoạt <strong>Chiêu Cuối Giờ Cao Điểm 5 Sao</strong> khi thanh nộ đạt 100%.<br/>
                • <strong>1 / 2 / 3</strong>: Chọn nhanh thẻ nâng cấp khi lên cấp • <strong>ESC / P</strong>: Tạm dừng.
              </div>
            </div>
          </div>

          <div class="section-title" style="margin:14px 0 10px; font-size:1.1rem;">👾 SỔ TAY KẺ ĐỊCH &amp; TRÙM CUỐI (${save.encountered.length}/${ENEMY_CODEX.length})</div>
          <div class="bestiary-grid">
        `;
        ENEMY_CODEX.forEach(e => {
          const seen = save.encountered.includes(e.id);
          html += `
            <div class="bestiary-card ${seen ? '' : 'unknown'}">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:1.5rem;">${seen ? e.icon : '❓'}</span>
                <div>
                  <div style="font-weight:800; font-size:0.86rem; color:${e.isBoss ? '#fca5a5' : '#fff'};">${seen ? e.name : 'Chưa chạm trán'}</div>
                  <div style="font-size:0.68rem; color:${e.isBoss ? '#ef4444' : '#38bdf8'}; font-weight:700;">${e.isBoss ? 'TRÙM CUỐI' : 'QUÁI ĐƯỜNG PHỐ'}</div>
                </div>
              </div>
              <div style="font-size:0.76rem; color:#94a3b8; line-height:1.4;">${seen ? e.desc : 'Hãy chơi các Wave cao hơn để mở khóa thông tin.'}</div>
            </div>
          `;
        });
        html += `</div>`;

        html += `<div class="section-title" style="margin:14px 0 10px; font-size:1.1rem;">⚔️ KHO 20 VŨ KHÍ &amp; NỘI TẠI TRONG TRẬN</div><div class="bestiary-grid">`;
        Object.values(RUN_ITEMS).forEach(w => {
          html += `
            <div class="bestiary-card">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:1.45rem;">${w.icon}</span>
                <div>
                  <div style="font-weight:800; font-size:0.85rem;">${w.name}</div>
                  <div style="font-size:0.68rem; color:${w.type === 'active' ? '#34d399' : '#fbbf24'}; font-weight:700;">${w.type === 'active' ? 'VŨ KHÍ TỰ ĐỘNG' : 'NỘI TẠI / BẢO BỐI'}</div>
                </div>
              </div>
              <div style="font-size:0.76rem; color:#94a3b8; line-height:1.35;">${w.desc}</div>
            </div>
          `;
        });
        html += `</div>`;
        container.innerHTML = html;
      }

      function renderTabSettings(container) {
        const exportCode = btoa(unescape(encodeURIComponent(JSON.stringify(save))));
        container.innerHTML = `
          <div class="section-header">
            <div>
              <div class="section-title">💾 BỘ NHỚ LƯU TRỮ &amp; CÀI ĐẶT</div>
              <div class="section-desc">Dữ liệu được tự động lưu vào trình duyệt (localStorage). Bạn có thể sao lưu bằng mã bên dưới.</div>
            </div>
          </div>
          <div class="settings-grid">
            <div class="settings-panel">
              <h3 style="font-size:1rem; color:#38bdf8;">⚙️ Tùy Chọn Trải Nghiệm</h3>
              <div class="setting-row">
                <span>🔊 Hiệu ứng âm thanh (SFX)</span>
                <button class="btn btn-sm ${save.settings.sfx ? 'btn-emerald' : 'btn-ghost'}" id="setSfx">${save.settings.sfx ? 'BẬT' : 'TẮT'}</button>
              </div>
              <div class="setting-row">
                <span>🎵 Nhạc nền Chiptune (BGM)</span>
                <button class="btn btn-sm ${save.settings.bgm ? 'btn-emerald' : 'btn-ghost'}" id="setBgm">${save.settings.bgm ? 'BẬT' : 'TẮT'}</button>
              </div>
              <div class="setting-row">
                <span>📳 Hiệu ứng rung màn hình</span>
                <button class="btn btn-sm ${save.settings.shake ? 'btn-emerald' : 'btn-ghost'}" id="setShake">${save.settings.shake ? 'BẬT' : 'TẮT'}</button>
              </div>
              <div class="setting-row">
                <span>✨ Hiệu ứng Animation (particles, số bay)</span>
                <button class="btn btn-sm ${save.settings.animations ? 'btn-emerald' : 'btn-ghost'}" id="setAnim">${save.settings.animations ? 'BẬT' : 'TẮT'}</button>
              </div>
              <div class="setting-row">
                <span>🐌 Chế độ Giảm Lag / Csettings (bỏ cutscene FX)</span>
                <button class="btn btn-sm ${save.settings.perfMode ? 'btn-emerald' : 'btn-ghost'}" id="setPerf">${save.settings.perfMode ? 'BẬT' : 'TẮT'}</button>
              </div>
              <div class="setting-row">
                <span>🤖 AI Tự Lái Hộ (chạy tránh quái tự động)</span>
                <button class="btn btn-sm ${save.settings.aiAuto ? 'btn-emerald' : 'btn-ghost'}" id="setAi">${save.settings.aiAuto ? 'BẬT' : 'TẮT'}</button>
              </div>
              <div style="margin-top:8px; font-size:0.8rem; color:#94a3b8;">
                Tổng quái đã hạ: <strong style="color:#fff;">${save.stats.totalKills.toLocaleString('vi-VN')}</strong> •
                Trùm đã hạ: <strong style="color:#fff;">${save.stats.bossKills}</strong> •
                Đơn hỏa tốc: <strong style="color:#fff;">${save.stats.totalOrders}</strong>
              </div>
              <button class="btn btn-danger btn-sm" id="btnResetSave" style="margin-top:8px;">🗑️ Xóa Toàn Bộ Dữ Liệu (Reset)</button>
            </div>

            <div class="settings-panel">
              <h3 style="font-size:1rem; color:#fbbf24;">📋 Xuất / Nhập Mã Lưu (Save Code)</h3>
              <label style="font-size:0.78rem; color:#cbd5e1;">Mã lưu hiện tại của bạn:</label>
              <textarea class="save-textarea" id="exportBox" readonly>${exportCode}</textarea>
              <button class="btn btn-cyan btn-sm" id="btnCopySave">📋 Sao Chép Mã Lưu</button>

              <label style="font-size:0.78rem; color:#cbd5e1; margin-top:6px;">Dán mã lưu để khôi phục:</label>
              <textarea class="save-textarea" id="importBox" placeholder="Dán mã lưu vào đây..."></textarea>
              <button class="btn btn-emerald btn-sm" id="btnImportSave">📥 Nhập Mã Lưu</button>
            </div>
          </div>
        `;

        $('setSfx').addEventListener('click', () => { save.settings.sfx = !save.settings.sfx; sound.init(); persistSave(); renderHub(); });
        $('setBgm').addEventListener('click', () => { save.settings.bgm = !save.settings.bgm; sound.init(); persistSave(); renderHub(); });
        $('setShake').addEventListener('click', () => { save.settings.shake = !save.settings.shake; persistSave(); renderHub(); });
        $('setAnim').addEventListener('click', () => { save.settings.animations = !save.settings.animations; persistSave(); renderHub(); });
        $('setPerf').addEventListener('click', () => { save.settings.perfMode = !save.settings.perfMode; document.body.classList.toggle('perf-mode', save.settings.perfMode); persistSave(); renderHub(); });
        $('setAi').addEventListener('click', () => { save.settings.aiAuto = !save.settings.aiAuto; persistSave(); renderHub(); });

        $('btnCopySave').addEventListener('click', () => {
          const box = $('exportBox');
          box.select();
          try {
            document.execCommand('copy');
            showToast('✅ Đã sao chép mã lưu vào bộ nhớ tạm!', '#10b981');
          } catch (_) {
            showToast('Hãy bôi đen và copy thủ công mã trong ô!', '#fbbf24');
          }
        });

        $('btnImportSave').addEventListener('click', () => {
          const raw = $('importBox').value.trim();
          if (!raw) return showToast('Vui lòng dán mã lưu trước!', '#ef4444');
          try {
            const json = decodeURIComponent(escape(atob(raw)));
            const parsed = JSON.parse(json);
            if (typeof parsed.gold !== 'number') throw new Error('Invalid');
            save = Object.assign(defaultSave(), parsed);
            persistSave();
            showToast('✅ Khôi phục dữ liệu thành công!', '#10b981');
            renderHub();
          } catch (_) {
            showToast('❌ Mã lưu không hợp lệ!', '#ef4444');
          }
        });

        $('btnResetSave').addEventListener('click', () => {
          openConfirm('⚠️ Xóa Toàn Bộ Dữ Liệu?', 'Toàn bộ Vàng, Đá Quý, Xe, Cửa Hàng và tiến độ Chapter sẽ bị xóa vĩnh viễn!', () => {
            save = defaultSave();
            persistSave();
            showToast('🗑️ Đã đặt lại toàn bộ dữ liệu!', '#ef4444');
            renderHub();
          });
        });
      }

      /* =======================================================================
         6. GAME RUN STATE & META-PROGRESSION BONUSES
         ======================================================================= */
      const WORLD_SIZE = 3000;
      const BLOCK_SIZE = 380;
      const ROAD_W = 190;

      let appMode = 'menu'; // 'menu' | 'playing' | 'levelup' | 'paused' | 'wave50' | 'end'
      let run = null;
      let levelUpChoices = [];

      const keys = {};
      const joy = { active: false, dx: 0, dy: 0, id: null };

      // Background animated traffic for menu
      const menuTraffic = Array.from({ length: 18 }, () => ({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        vx: (Math.random() < 0.5 ? 1 : -1) * (50 + Math.random() * 90),
        color: ['#10b981', '#f97316', '#38bdf8', '#fbbf24', '#ef4444'][Math.floor(Math.random() * 5)],
        size: 16 + Math.random() * 14
      }));

      function computeMetaStats() {
        const u = save.upgrades;
        const g = save.gear;
        const bike = SHOP_BIKES.find(b => b.id === save.equippedBike) || SHOP_BIKES[0];
        const bb = bike.bonus || {};

        const maxHp = Math.round((110 + (u.u_frame || 0) * 20) * (1 + (bb.hpMult || 0)));
        const m = {
          bike,
          maxHp,
          speedMult: 1 + (u.u_turbo || 0) * 0.05 + (bb.speed || 0),
          slowResist: Math.min(0.85, (u.u_tire || 0) * 0.14),
          dmgMult: 1 + (u.u_horn || 0) * 0.08 + (bb.dmg || 0),
          cdr: Math.min(0.55, (u.u_tank || 0) * 0.05 + (bb.cdr || 0)),
          magnet: 90 + (u.u_magnet || 0) * 22 + (bb.magnet || 0),
          armor: (u.u_thorns || 0) * 2 + (bb.armor || 0),
          thorns: (u.u_thorns || 0) * 18 + (bb.thorns || 0),
          critChance: 0.08 + (u.u_led || 0) * 0.04 + (bb.crit || 0),
          critMult: 1.7 + (g.g_shades || 0) * 0.20,
          revives: g.g_helmet || 0,
          goldMult: 1 + (g.g_box || 0) * 0.15,
          fireRateMult: 1 + (g.g_gloves || 0) * 0.07 + (bb.fireRate || 0),
          dodge: (g.g_charm || 0) * 0.05 + (bb.dodge || 0),
          dashCdr: (g.g_nitro || 0) * 0.10,
          regen: (g.g_mask || 0) * 0.8 + (bb.regen || 0),
          xpMult: 1 + (g.g_powerbank || 0) * 0.12
        };
        // Update 3 passives are applied at run-time by getRunMeta (since run.items changes)
        return m;
      }

      // Merge meta stats with in-run passive levels — called whenever items change
      function getRunMeta() {
        if (!run) return computeMetaStats();
        const m = Object.assign({}, run.baseMeta);
        const ri = run.items || {};
        m.dmgMult += (ri.p_engine || 0) * 0.06;
        m.maxHp += (ri.p_weld || 0) * 4;
        m.regen += (ri.p_weld || 0) * 0.6;
        m.armor += (ri.p_gear || 0) * 2;
        m.fireRateMult += (ri.p_gear || 0) * 0.04;
        m.cdr = Math.min(0.65, m.cdr + (ri.p_battery || 0) * 0.05);
        m.critChance += (ri.p_goggles || 0) * 0.05;
        m.magnet += (ri.p_scope || 0) * 15;
        m.xpMult += (ri.p_scope || 0) * 0.10;
        // Update 8 passives
        m.dodge = Math.min(0.6, (m.dodge || 0) + (ri.p_ghost_wing || 0) * 0.04);
        m.dmgMult += (ri.p_eagle_eye || 0) * 0.08;
        m.critChance += (ri.p_eagle_eye || 0) * 0.02 + (ri.p_star_core || 0) * 0.05;
        m.critMult = (m.critMult || 1.7) + (ri.p_star_core || 0) * 0.10;
        m.fireRateMult += (ri.p_ninja_band || 0) * 0.07 + (ri.p_coffee_bean || 0) * 0.03;
        m.cdr = Math.min(0.7, (m.cdr || 0) + (ri.p_ninja_band || 0) * 0.04 + (ri.p_quantum_chip || 0) * 0.06);
        m.goldMult = (m.goldMult || 1) + (ri.p_golden_touch || 0) * 0.12;
        return m;
      }

      function createRun(chapterId) {
        const ch = CHAPTERS.find(c => c.id === chapterId) || CHAPTERS[0];
        const runObj = {
          ch,
          baseMeta: computeMetaStats(),
          get meta() { return getRunMeta(); },

          elapsed: 0,
          wave: 1,
          maxWave: 100,
          waveToSpawn: 12,
          waveKilled: 0,
          waveTotal: 12,
          waveSpawnTimer: 0.4,
          waveDamageTaken: false,
          wave50Shown: false,

          goldEarned: 0,
          gemsEarned: 0,
          kills: 0,
          ordersDone: 0,
          combo: 0,
          maxCombo: 0,
          comboTimer: 0,
          fever: false,

          shake: 0,
          lightningAlpha: 0,
          cam: { x: WORLD_SIZE / 2, y: WORLD_SIZE / 2 },

          player: {
            x: WORLD_SIZE / 2,
            y: WORLD_SIZE / 2,
            vx: 0, vy: 0,
            angle: 0,
            radius: 17,
            hp: runObj_maxHp(),
            maxHp: 0,
            xp: 0,
            xpNext: 16,
            level: 1,
            invuln: 0,
            revivesLeft: (save.gear.g_helmet || 0),
            inSlow: false,
            // Dash (Lạng Lách)
            dashCd: 0,
            dashMaxCd: 3.0 * (1 - (save.gear.g_nitro || 0) * 0.10),
            dashTimer: 0,
            dashDx: 0, dashDy: 0,
            // Ultimate (Giờ Cao Điểm 5 Sao)
            ultCharge: 0,
            ultActive: 0,
            // Ult 2: Bom Hàng Không (Q)
            ult2Charge: 0,
            ult2Active: 0,
            buffSpeed: 0,
            buffBerserk: 0,
            buffTimeWarp: 0,
            buffVampire: 0,
            buffOrbit: 0,
            buffRegen: 0,
            buffArmor: 0,
            buffDmg: 0,
            // Raincoat shield
            shieldReady: false,
            shieldCd: 0
          },

          items: { horn: 1 }, // Start with Bấm Còi Hơi Lv.1
          weaponCds: {
            horn: 0.4, boba: 0.5, banhmi: 0.6, coffee: 0.4, pho: 0.2,
            laser: 0.8, slipper: 0.7, parcel: 1.0, p_bell: 1.2,
            w_drill: 0, w_nailgun: 0.3, w_saw: 1.0, w_tesla: 1.4,
            w_mortar: 2.0, w_flame: 0.15, w_wrench: 1.2, w_grinder: 0, w_drone: 0.6, w_hive: 1.0,
            w_minigun: 0.12, w_pistol: 0.5, w_lazerbeam: 1.6, w_medic: 3.0,
            w_rail: 2.0, w_plasma: 1.0, w_gatling: 0.12, w_rocket: 1.8, w_smg: 0.2, w_shotgun: 1.2,
            w_sword: 0, w_spear: 0.8, w_boomerang: 1.6, w_bomb_cluster: 2.6
          },
          runShop: null,
          shopCards: null,
          rerollCost: 15,
          wsInventory: {},
          wsEquipped: [],
          dmgDealt: 0,
          dmgTaken: 0,
          dpsWindow: [],
          ultsCasted: 0,
          elitesKilled: 0,
          bossKilled: 0,

          allies: [],
          enemies: [],
          projectiles: [],
          enemyBullets: [],
          puddles: [],      // Boba slow puddles
          hazards: [],      // Flood / oil / laser warnings / meteor zones
          waves: [],        // Radial shockwaves
          beams: [],        // Visual laser beams
          lightnings: [],   // Visual lightning strikes
          pickups: [],      // star, gold, gem, banhmi, magnet, chest
          particles: [],
          ghosts: [],       // Dash afterimages
          texts: [],
          delivery: null,
          deliveryCd: 6,
          drones: [],
          rainDrops: Array.from({ length: 85 }, () => ({ x: Math.random() * 1600, y: Math.random() * 900, l: 12 + Math.random() * 14 }))
        };
        runObj.player.maxHp = runObj.baseMeta.maxHp;
        runObj.player.hp = runObj.player.maxHp;
        return runObj;
      }

      function runObj_maxHp() { return computeMetaStats().maxHp; }

      /* =======================================================================
         7. MATH & VISUAL FX HELPERS
         ======================================================================= */
      const rand = (a, b) => Math.random() * (b - a) + a;
      const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
      const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

      function addShake(val) {
        if (run && save.settings.shake) run.shake = Math.min(20, Math.max(run.shake, val));
      }

      function addParticles(x, y, n, color, sMin = 40, sMax = 170, sz = 4, life = 0.45) {
        if (!run || !save.settings.animations || run.particles.length > (save.settings.perfMode ? 140 : 360)) return;
        if (save.settings.perfMode) n = Math.ceil(n / 3);
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const s = rand(sMin, sMax);
          run.particles.push({
            x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
            size: rand(sz * 0.6, sz * 1.3), color, life: rand(life * 0.6, life), maxLife: life
          });
        }
      }

      function addFloatText(x, y, txt, color = '#fff', size = 14) {
        if (!run || !save.settings.animations || run.texts.length > 75) return;
        run.texts.push({ x: x + rand(-8, 8), y, vy: -46, txt, color, size, life: 0.78, maxLife: 0.78 });
      }

      function markEncountered(id) {
        if (!save.encountered.includes(id)) save.encountered.push(id);
      }

      /* =======================================================================
         8. RUN STAT CALCULATORS (META + IN-RUN PASSIVES)
         ======================================================================= */
      function getRunSpeed(dt) {
        const p = run.player;
        const pEnergy = run.items.p_energy || 0;
        let spd = 235 * run.meta.speedMult * (1 + pEnergy * 0.10) * (1 + (run.items.p_spring || 0) * 0.06) * (1 + (run.items.p_coffee_bean || 0) * 0.05);
        if (p.buffSpeed > 0 && dt !== undefined) { spd *= 1.35; p.buffSpeed = Math.max(0, p.buffSpeed - dt); }
        else if (p.buffSpeed > 0) spd *= 1.35;
        if (p.ultActive > 0) spd *= 1.35;
        if (p.inSlow) {
          const pTire = run.items.p_tire || 0;
          const resist = Math.min(0.95, run.meta.slowResist + pTire * 0.18);
          spd *= (1 - 0.45 * (1 - resist));
        }
        return spd;
      }

      function getRunCdr() {
        const pEnergy = run.items.p_energy || 0;
        const pSim = run.items.p_sim5g || 0;
        const rate = run.meta.fireRateMult * (1 + pSim * 0.12) * (run.player.ultActive > 0 ? 2.0 : 1.0);
        const cdr = Math.min(0.65, run.meta.cdr + pEnergy * 0.08);
        return (1 - cdr) / rate;
      }

      function getAreaMult() {
        return 1 + (run.items.p_oil || 0) * 0.14;
      }

      function getMagnetRadius() {
        return run.meta.magnet + (run.items.p_magnet || 0) * 35;
      }

      function rollDamage(base) {
        const pTip = run.items.p_tip || 0;
        const critCh = run.meta.critChance + pTip * 0.08;
        const critM = run.meta.critMult + pTip * 0.20;
        const isCrit = Math.random() < critCh;
        let dmg = Math.max(1, Math.round(base * run.meta.dmgMult * (isCrit ? critM : 1)));
        if (run.player.buffBerserk > 0) dmg = Math.round(dmg * 1.5);
        if (run.player.buffDmg > 0) dmg = Math.round(dmg * 1.25);
        if (run.player.buffX2 > 0) dmg = Math.round(dmg * 2);
        return { dmg, isCrit };
      }

      /* =======================================================================
         9. WAVE & ENEMY SPAWNING (WAVE 1 TO 100 + 5 BOSSES)
         ======================================================================= */
      function startWave(w) {
        run.wave = w;
        run.waveKilled = 0;
        run.waveDamageTaken = false;
        const isBossWave = w % 10 === 0;
        // Update 5: WAR EVENT — wave ≥ 15, 22% chance, quái x1.6 nhưng vàng x2.2
        run.warMode = w >= 15 && !isBossWave && Math.random() < 0.22;
        // Update 9: DEAD ZONE 1 (40-49) & DEAD ZONE 2 (90-99)
        run.deadZone = w >= 40 && w <= 49 ? 1 : (w >= 90 && w <= 99 ? 2 : 0);
        run.warGoldMult = run.deadZone ? 3.0 : (run.warMode ? 2.2 : 1);
        const warMult = run.warMode ? 1.6 : 1;
        const dzMult = run.deadZone === 1 ? 1 : (run.deadZone === 2 ? 2 : 1); // DZ2 = 200 quái
        run.waveTotal = isBossWave ? Math.round((8 + Math.floor(w * 0.35)) * warMult) : Math.round((run.deadZone ? 100 * dzMult : (10 + Math.floor(w * 0.9)) * warMult));
        run.waveToSpawn = run.waveTotal;
        run.waveSpawnTimer = run.deadZone ? 0.12 : (run.warMode ? 0.18 : 0.25);

        if (run.deadZone) {
          showToast(`☠️🚨 DEAD ZONE ${run.deadZone}! ${run.waveTotal} QUÁI + BOM MÀN + THIÊN THẠCH! VÀNG x3!`, '#ef4444', 4200);
          sound.playBossSiren(); addShake(16);
          if (run.deadZone >= 1) run.dzHeliTimer = 5;
        } else if (run.warMode) {
          showToast('⚔️⚡ WAR EVENT! BĂNG ĐỘC ĐÃ TỔ CHỨC TẤN CÔNG! VÀNG x2.2!', '#ef4444', 3600);
          sound.playBossSiren();
          addShake(12);
        } else {
          showToast(`🌊 WAVE ${w} / 100 ${isBossWave ? '— ⚠️ BOSS XUẤT HIỆN!' : ''}`, isBossWave ? '#ef4444' : '#38bdf8', 2400);
        }

        if (isBossWave) {
          spawnBossForWave(w);
          // Update 9: wave 50 = 2 boss, wave 100 = 3 boss (nhân đôi theo chapter)
          const extraBosses = (w === 50 ? 1 : (w === 100 ? 2 : 0)) * (run.ch.id >= 3 ? 2 : 1);
          for (let b = 0; b < extraBosses; b++) setTimeout(() => { if (run && appMode === 'playing') spawnBossForWave(w + b); }, 2500 + b * 3000);
        }

        // Chapter environmental hazards per wave
        if (run.ch.hazard === 'rain') {
          for (let i = 0; i < 2; i++) spawnRoadHazard('flood');
        } else if (run.ch.hazard === 'toxic') {
          spawnRoadHazard('oil');
        } else if (run.ch.hazard === 'cyber') {
          spawnRoadHazard('cyber_laser');
        }
      }

      function getOffscreenSpawn(margin = 85) {
        const hw = canvas.width / 2 + margin;
        const hh = canvas.height / 2 + margin;
        const side = Math.floor(Math.random() * 4);
        let x = run.cam.x, y = run.cam.y;
        if (side === 0) { x += rand(-hw, hw); y -= hh; }
        else if (side === 1) { x += rand(-hw, hw); y += hh; }
        else if (side === 2) { x -= hw; y += rand(-hh, hh); }
        else { x += hw; y += rand(-hh, hh); }
        return { x: clamp(x, 60, WORLD_SIZE - 60), y: clamp(y, 60, WORLD_SIZE - 60) };
      }

      function spawnRoadHazard(kind, x = null, y = null) {
        if (run.hazards.length > 16) run.hazards.shift();
        const hx = x !== null ? x : clamp(run.player.x + rand(-520, 520), 120, WORLD_SIZE - 120);
        const hy = y !== null ? y : clamp(run.player.y + rand(-520, 520), 120, WORLD_SIZE - 120);
        run.hazards.push({
          kind, // 'flood' | 'oil' | 'meteor' | 'cyber_laser'
          x: hx, y: hy,
          radius: kind === 'meteor' ? 62 : rand(65, 98),
          life: kind === 'meteor' ? 1.35 : 18,
          maxLife: kind === 'meteor' ? 1.35 : 18,
          tick: 0
        });
      }

      function spawnWaveEnemy() {
        const w = run.wave;
        // Update 6: cân bằng đồng đều — wave scale mượt, war mode yếu hơn 10% HP
        const warTone = run.warMode ? 0.9 : 1;
        const scaleHp = run.ch.hpMult * (1 + (w - 1) * 0.14) * warTone * (run.hardHpMult || 1);
        const scaleDmg = 1 + (w - 1) * 0.04;
        const pos = getOffscreenSpawn(75);

        // Build enemy pool unlocked by wave & chapter
        const pool = ['obstacle', 'ebike'];
        if (w >= 2 || run.ch.id >= 2) pool.push('dog');
        if (w >= 4 || run.ch.id >= 2) pool.push('ninja');
        if (w >= 6) pool.push('bagac');
        if (w >= 8 || run.ch.id >= 3) pool.push('watertruck');
        if (w >= 11 || run.ch.id >= 4) pool.push('drone');
        if (w >= 13 || run.ch.id >= 4) pool.push('oiltruck');
        if (w >= 16 || run.ch.id >= 5) pool.push('police');
        if (w >= 18 || run.ch.id >= 4) pool.push('swat');
        if (w >= 20 || run.ch.id >= 5) pool.push('heli');
        if (w >= 24) pool.push('tank');
        if (w >= 28) pool.push('ghost_thief');
        if (w >= 32) pool.push('warlord');
        if (w >= 35) pool.push('sniper');
        if (w >= 40) pool.push('bomb_truck');
        if (w >= 45) pool.push('shield_brute');
        if (w >= 7 || run.ch.id >= 2) pool.push('minecart');
        if (w >= 9 || run.ch.id >= 3) pool.push('welder');
        if (w >= 12 || run.ch.id >= 4) pool.push('crane');

        const type = pool[Math.floor(Math.random() * pool.length)];
        const isElite = w >= 15 && Math.random() < 0.09;
        markEncountered(isElite ? 'elite' : type);

        const defs = {
          obstacle:   { icon: Math.random() < 0.5 ? '🚧' : '🕳️', r: 20, hp: 32, spd: 46, dmg: 10, xp: 6, col: '#ea580c' },
          ebike:      { icon: '🚲', r: 18, hp: 46, spd: 112, dmg: 13, xp: 10, col: '#e11d48' },
          dog:        { icon: '🐕', r: 15, hp: 30, spd: 162, dmg: 11, xp: 9, col: '#d97706' },
          ninja:      { icon: '🛵', r: 18, hp: 52, spd: 122, dmg: 14, xp: 12, col: '#ec4899' },
          bagac:      { icon: '🛺', r: 26, hp: 115, spd: 72, dmg: 18, xp: 18, col: '#ca8a04' },
          watertruck: { icon: '🚿', r: 24, hp: 78, spd: 84, dmg: 14, xp: 15, col: '#0284c7' },
          drone:      { icon: '🛸', r: 17, hp: 58, spd: 118, dmg: 13, xp: 15, col: '#7c3aed' },
          oiltruck:   { icon: '⛽', r: 25, hp: 92, spd: 82, dmg: 15, xp: 16, col: '#475569' },
          police:     { icon: '👮', r: 19, hp: 74, spd: 95, dmg: 15, xp: 16, col: '#16a34a' },
          crane:      { icon: '🏗️', r: 27, hp: 130, spd: 58, dmg: 20, xp: 22, col: '#f59e0b' },
          welder:     { icon: '👨‍🏭', r: 21, hp: 160, spd: 66, dmg: 16, xp: 21, col: '#f43f5e' },
          minecart:   { icon: '🛒', r: 23, hp: 98, spd: 150, dmg: 19, xp: 18, col: '#a1a1aa' },
          swat:       { icon: '🎖️', r: 22, hp: 210, spd: 78, dmg: 20, xp: 24, col: '#1e40af' },
          heli:       { icon: '🚁', r: 24, hp: 150, spd: 108, dmg: 18, xp: 26, col: '#0891b2' },
          tank:       { icon: '🚜', r: 30, hp: 340, spd: 52, dmg: 26, xp: 32, col: '#4d7c0f' },
          ghost_thief:{ icon: '🕴️', r: 18, hp: 88, spd: 138, dmg: 21, xp: 24, col: '#6d28d9' },
          warlord:    { icon: '🧟', r: 25, hp: 240, spd: 74, dmg: 24, xp: 34, col: '#84cc16' },
          sniper:     { icon: '🎯', r: 18, hp: 80, spd: 60, dmg: 26, xp: 28, col: '#be123c' },
          bomb_truck: { icon: '💥', r: 24, hp: 120, spd: 128, dmg: 30, xp: 30, col: '#ea580c' },
          shield_brute: { icon: '🛡️', r: 28, hp: 380, spd: 44, dmg: 22, xp: 36, col: '#475569' }
        };

        const d = defs[type];
        const hp = Math.round(d.hp * scaleHp * (isElite ? 2.8 : 1));
        run.enemies.push({
          type,
          icon: d.icon,
          color: d.col,
          isElite,
          isBoss: false,
          x: pos.x, y: pos.y,
          vx: 0, vy: 0,
          radius: isElite ? d.r * 1.25 : d.r,
          hp, maxHp: hp,
          speed: d.spd * (1 + Math.min(0.45, w * 0.004)),
          damage: Math.round(d.dmg * scaleDmg * (isElite ? 1.35 : 1) * (run.hardDmgMult || 1)),
          xp: Math.round(d.xp * (isElite ? 3 : 1)),
          stun: 0, slow: 0, flash: 0,
          aiState: 'chase',
          aiTimer: rand(1.4, 2.8),
          dx: 0, dy: 0
        });
      }

      function spawnBossForWave(w) {
        sound.playBossSiren();
        addShake(14);
        const pos = getOffscreenSpawn(130);
        const scaleHp = run.ch.hpMult * (1 + w * 0.25);

        let bType = 'boss_bus';
        if (w === 50 || w === 100) bType = 'boss_bomber';
        else if (w === 30) bType = 'boss_crusher';
        else if (w === 70) bType = 'boss_prima';
        else if (w === 40 || w === 90) bType = 'boss_warlord';
        else if (w === 60) bType = 'boss_hydra';
        else {
          const cycle = ['boss_bus', 'boss_container', 'boss_metro', 'boss_jam'];
          bType = cycle[((w / 10) - 1) % cycle.length];
        }
        markEncountered(bType);

        const bDefs = {
          boss_bus:       { name: '🚌 XE BUÝT HUNG THẦN', icon: '🚌', r: 50, hp: 950, spd: 108, dmg: 24, col: '#dc2626' },
          boss_container: { name: '🚛 CONTAINER KHỔNG LỒ', icon: '🚛', r: 58, hp: 1350, spd: 90, dmg: 28, col: '#1d4ed8' },
          boss_metro:     { name: '🚆 TÀU ĐIỆN LẠC ĐƯỜNG', icon: '🚆', r: 54, hp: 1450, spd: 118, dmg: 30, col: '#0ea5e9' },
          boss_jam:       { name: '🤖 CỖ MÁY KẸT XE TỐI THƯỢNG', icon: '🤖', r: 56, hp: 1700, spd: 86, dmg: 30, col: '#9333ea' },
          boss_bomber:    { name: '👹 TRÙM BOM HÀNG HUYỀN THOẠI', icon: '👹', r: 62, hp: 2600, spd: 104, dmg: 34, col: '#f59e0b' },
          boss_crusher:   { name: '🦾 MÁY NGHIỀN THÉP', icon: '🦾', r: 60, hp: 2200, spd: 92, dmg: 32, col: '#84cc16' },
          boss_prima:     { name: '🛸 NHÀ MÁY MẸ AI', icon: '🛸', r: 64, hp: 2900, spd: 96, dmg: 33, col: '#a855f7' },
          boss_warlord:   { name: '☠️ VUA BĂNG ĐỘC WAR', icon: '💀', r: 58, hp: 2600, spd: 88, dmg: 35, col: '#65a30d' },
          boss_hydra:     { name: '🐉 HYDRA BA ĐẦU', icon: '🐍', r: 62, hp: 3200, spd: 84, dmg: 36, col: '#059669' }
        };

        const b = bDefs[bType];
        const hp = Math.round(b.hp * scaleHp);
        run.enemies.push({
          type: bType,
          name: b.name,
          icon: b.icon,
          color: b.col,
          isBoss: true,
          isElite: false,
          x: pos.x, y: pos.y,
          vx: 0, vy: 0,
          angle: 0,
          radius: b.r,
          hp, maxHp: hp,
          speed: b.spd,
          damage: Math.round(b.dmg * (1 + w * 0.025)),
          xp: 120,
          stun: 0, slow: 0, flash: 0,
          skillCd: 2.4,
          phaseTimer: 0,
          spiralAngle: 0,
          dx: 0, dy: 0
        });
      }

      /* =======================================================================
         10. COMBAT: DAMAGE, KILLS, COMBO, PICKUPS & LEVEL UP
         ======================================================================= */
      function hitEnemy(e, rawDmg, kbX = 0, kbY = 0, stunSec = 0, fromAngle = null) {
        if (e.hp <= 0) return;
        // SWAT shield: block all damage while shieldT > 0
        if (e.type === 'swat' && e.shieldT > 0) {
          addFloatText(e.x, e.y - e.radius, '🛡 CHẶN!', '#60a5fa', 13);
          return;
        }
        // Update 7: shield_brute — block đạn từ phía trước (trong 90° hướng facing)
        if (e.type === 'shield_brute' && fromAngle !== null) {
          let diff = fromAngle - (e.facing || 0);
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          if (Math.abs(diff) < Math.PI / 2) {
            addFloatText(e.x, e.y - e.radius, '🛡 KHIÊN!', '#94a3b8', 13);
            return;
          }
        }
        const { dmg, isCrit } = rollDamage(rawDmg);
        e.hp -= dmg;
        run.dmgDealt = (run.dmgDealt || 0) + dmg;
        e.flash = 0.1;
        // Update 5: crit pop animation (expanding ring on crit)
        if (isCrit && save.settings.animations) {
          run.waves.push({ x: e.x, y: e.y, r: 6, maxR: 34, color: '#fbbf24', life: 0.22, maxLife: 0.22 });
        }

        const kbFactor = e.isBoss ? 0.1 : (e.isElite ? 0.45 : 1);
        e.x = clamp(e.x + kbX * kbFactor, 30, WORLD_SIZE - 30);
        e.y = clamp(e.y + kbY * kbFactor, 30, WORLD_SIZE - 30);
        if (stunSec > 0) e.stun = Math.max(e.stun, stunSec * (e.isBoss ? 0.2 : 1));

        addFloatText(e.x, e.y - e.radius, isCrit ? `💥${dmg}!` : `${dmg}`, isCrit ? '#fbbf24' : '#ffffff', isCrit ? 17 : 13);

        if (e.hp <= 0) killEnemy(e);
      }

      function killEnemy(e) {
        run.kills++;
        if (e.isElite) { save.stats.eliteKills = (save.stats.eliteKills || 0) + 1; run.elitesKilled = (run.elitesKilled || 0) + 1; }
        run.waveKilled++;
        save.stats.totalKills++;

        // Combo & Fever System
        run.combo++;
        run.comboTimer = 3.2;
        if (run.player.buffVampire > 0) run.player.hp = Math.min(run.player.maxHp, run.player.hp + run.player.maxHp * (run.player.vampLord ? 0.30 : 0.12));
        // Update 8: Vamp Fang passive
        const lFang = run.items.p_vamp_fang || 0;
        if (lFang > 0) run.player.hp = Math.min(run.player.maxHp, run.player.hp + run.player.maxHp * 0.015 * lFang);
        if (run.combo > run.maxCombo) run.maxCombo = run.combo;
        if (run.combo > save.stats.maxCombo) save.stats.maxCombo = run.combo;
        run.fever = run.combo >= 25;
        // Update 5: combo milestones (escalate animation + bonus)
        if (run.combo === 25 || run.combo === 50 || run.combo === 75 || run.combo === 100 || run.combo === 150 || run.combo === 200) {
          showToast(`🔥🔥 COMBO x${run.combo}! PHONG THẦN! +${run.combo * 3}🪙`, '#f97316', 2200);
          run.goldEarned += run.combo * 3;
          sound.playUlt();
          run.waves.push({ x: run.player.x, y: run.player.y, r: 20, maxR: 220, color: '#f97316', life: 0.4, maxLife: 0.4 });
        }

        // Ultimate Gauge
        run.player.ultCharge = Math.min(100, run.player.ultCharge + (e.isBoss ? 35 : (e.isElite ? 12 : 2.2)));
        run.player.ult2Charge = Math.min(100, run.player.ult2Charge + (e.isBoss ? 30 : (e.isElite ? 10 : 1.8)));
        save.stats.eliteKills = (save.stats.eliteKills || 0) + (e.isElite && !e.isBoss ? 1 : 0);

        // Vampire buff: heal on kill
        if (run.player.buffVampire > 0) run.player.hp = Math.min(run.player.maxHp, run.player.hp + run.player.maxHp * 0.12);

        addParticles(e.x, e.y, e.isBoss ? 36 : 10, e.isBoss ? '#f97316' : e.color, 50, 230, 4, 0.55);

        // Xe Ba Gác splits into 2 mini obstacles on death
        if (e.type === 'bagac') {
          for (let k = 0; k < 2; k++) {
            run.enemies.push({
              type: 'obstacle', icon: '🚧', color: '#ea580c', isBoss: false, isElite: false,
              x: e.x + rand(-28, 28), y: e.y + rand(-28, 28), vx: 0, vy: 0,
              radius: 15, hp: Math.round(e.maxHp * 0.25), maxHp: Math.round(e.maxHp * 0.25),
              speed: 50, damage: Math.round(e.damage * 0.7), xp: 4, stun: 0, slow: 0, flash: 0,
              aiState: 'chase', aiTimer: 2, dx: 0, dy: 0
            });
          }
        }

        // Drops
        if (e.isBoss) {
          save.stats.bossKills++;
          if (run.hardMode) save.stats.hardBossKills = (save.stats.hardBossKills || 0) + 1;
          run.bossKilled = (run.bossKilled || 0) + 1;
          addShake(16);
          sound.playLevelUp();
          // Update 7: chest rarity system
          const cr = Math.random();
          const chestTier = cr > 0.97 ? 'ultimate' : cr > 0.88 ? 'mythic' : cr > 0.6 ? 'super' : 'rare';
          spawnPickup(e.x, e.y, 'chest', chestTier);
          for (let i = 0; i < 8; i++) spawnPickup(e.x + rand(-60, 60), e.y + rand(-60, 60), 'gold', Math.round(25 * run.ch.goldMult));
          spawnPickup(e.x + 20, e.y, 'gem', 3 + Math.floor(run.wave / 20));
          showToast(`🏆 ĐÃ HẠ ${e.name}! Rơi Rương ${chestTier.toUpperCase()}!`, '#10b981', 3200);
        } else if (e.isElite) {
          const cr2 = Math.random();
          spawnPickup(e.x, e.y, 'chest', cr2 > 0.85 ? 'mythic' : cr2 > 0.45 ? 'super' : 'rare');
          spawnPickup(e.x + 15, e.y, 'gem', 1);
        } else {
          spawnPickup(e.x, e.y, 'star', e.xp);
          if (Math.random() < 0.32) spawnPickup(e.x + rand(-12, 12), e.y, 'gold', Math.round((4 + run.wave * 0.4) * run.ch.goldMult * (run.warGoldMult || 1)));
          const r = Math.random();
          if (r < 0.018) spawnPickup(e.x, e.y, 'banhmi', 30);
          else if (r < 0.026) spawnPickup(e.x, e.y, 'magnet', 0);
        }

        checkAchievementToasts();
      }

      function hurtPlayer(rawDmg) {
        const p = run.player;
        if (p.invuln > 0 || p.dashTimer > 0 || p.ultActive > 0) return;

        // Dodge check
        if (Math.random() < run.meta.dodge) {
          p.invuln = 0.4;
          addFloatText(p.x, p.y - 24, '✨ NÉ ĐÒN!', '#38bdf8', 15);
          return;
        }

        // Áo Mưa Cánh Dơi Shield
        const rcLvl = run.items.raincoat || 0;
        if (rcLvl > 0 && p.shieldReady) {
          p.shieldReady = false;
          p.shieldCd = Math.max(3.5, (10 - rcLvl * 1.1) * getRunCdr());
          p.invuln = 0.85;
          sound.playBoom();
          addShake(8);
          addParticles(p.x, p.y, 18, '#c084fc', 70, 220, 4, 0.5);
          addFloatText(p.x, p.y - 26, '🧥 ÁO MƯA CHẶN!', '#d8b4fe', 15);
          const rad = (115 + rcLvl * 26) * getAreaMult();
          run.waves.push({ x: p.x, y: p.y, r: 16, maxR: rad, color: '#c084fc', life: 0.35, maxLife: 0.35 });
          run.enemies.forEach(e => {
            if (dist(p.x, p.y, e.x, e.y) <= rad + e.radius) {
              const a = Math.atan2(e.y - p.y, e.x - p.x);
              hitEnemy(e, 30 + rcLvl * 22, Math.cos(a) * 45, Math.sin(a) * 45, 0.8);
            }
          });
          return;
        }

        // Armor reduction
        const armor = run.meta.armor + (run.items.p_jacket || 0) * 3 + (run.items.p_anvil || 0) * 3 + ((run.player.buffArmor || 0) > 0 ? 10 : 0) - ((run.player.buffBerserk || 0) > 0 ? (run.meta.armor * 0.5) : 0);
        const dmg = Math.max(1, Math.round(rawDmg * (run.player.buffTimeWarp > 0 ? 0.6 : 1) - armor));
        p.hp = Math.max(0, p.hp - dmg);
        run.dmgTaken = (run.dmgTaken || 0) + dmg;
        // Update 7: Gương Phản Kích
        if (p.buffMirror > 0) {
          run.enemies.forEach(e2 => {
            if (dist(p.x, p.y, e2.x, e2.y) < 320) hitEnemy(e2, Math.round(dmg * 1.0));
          });
          run.waves.push({ x: p.x, y: p.y, r: 14, maxR: 320, color: '#a5f3fc', life: 0.35, maxLife: 0.35 });
          addFloatText(p.x, p.y - 30, '🪞 PHẢN KÍCH!', '#a5f3fc', 15);
        }
        p.invuln = 0.65;
        run.waveDamageTaken = true;
        sound.playHit();
        addShake(9);
        addParticles(p.x, p.y, 12, '#ef4444', 50, 170, 4, 0.4);
        addFloatText(p.x, p.y - 22, `-${dmg}`, '#f87171', 16);

        // Thorns damage to nearby touching enemies
        const thorns = run.meta.thorns + (run.items.p_tire || 0) * 25 + (run.items.p_anvil || 0) * 12;
        if (thorns > 0) {
          run.enemies.forEach(e => {
            if (dist(p.x, p.y, e.x, e.y) <= p.radius + e.radius + 18) hitEnemy(e, thorns);
          });
        }

        if (p.hp <= 0) {
          if (p.revivesLeft > 0) {
            p.revivesLeft--;
            p.hp = Math.round(p.maxHp * 0.6);
            p.invuln = 2.4;
            save.stats.revives++;
            sound.playUlt();
            addShake(15);
            run.waves.push({ x: p.x, y: p.y, r: 20, maxR: 280, color: '#fbbf24', life: 0.5, maxLife: 0.5 });
            run.enemies.forEach(e => {
              const d = dist(p.x, p.y, e.x, e.y);
              if (d < 280) {
                const a = Math.atan2(e.y - p.y, e.x - p.x);
                hitEnemy(e, 120, Math.cos(a) * 90, Math.sin(a) * 90, 1.5);
              }
            });
            showToast('⛑️ MŨ BẢO HIỂM 3/4: HỒI SINH THẦN KỲ!', '#fbbf24', 3200);
            checkAchievementToasts();
          } else {
            finishRun(false);
          }
        }
      }

      function spawnPickup(x, y, type, val) {
        if (run.pickups.length > 260 && type === 'star') {
          run.pickups[0].val += val;
          return;
        }
        run.pickups.push({ x, y, type, val, mag: false, bob: Math.random() * 6 });
      }

      function gainXp(amt) {
        const p = run.player;
        const mult = run.meta.xpMult * (1 + (run.items.p_rating || 0) * 0.15) * (run.fever ? 1.5 : 1);
        p.xp += amt * mult;
        if (p.xp >= p.xpNext) {
          p.xp -= p.xpNext;
          p.level++;
          if (p.level > save.stats.maxLevel) save.stats.maxLevel = p.level;
          p.xpNext = Math.round(16 + p.level * 11 + Math.pow(p.level, 1.32) * 3);
          p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.1));
          sound.playLevelUp();
          checkAchievementToasts();
          openLevelUp();
        }
      }

      /* =======================================================================
         11. LEVEL-UP 3-CARD MODAL (36 WEAPONS & PASSIVES, MAX LV 10)
         ======================================================================= */
      function openLevelUp() {
        appMode = 'levelup';
        $('lvlUpTitle').textContent = `CHỌN 1 THẺ NÂNG CẤP (LV.${run.player.level})`;

        const pool = Object.values(RUN_ITEMS).filter(it => (run.items[it.id] || 0) < it.maxLvl);
        pool.sort(() => Math.random() - 0.5);
        levelUpChoices = pool.slice(0, 3);

        // Fallback bonus cards if all 20 items maxed
        while (levelUpChoices.length < 3) {
          levelUpChoices.push({
            id: 'bonus_heal', type: 'bonus', name: 'Bánh Mì Siêu Cấp', icon: '🥖',
            desc: 'Hồi đầy 60% Máu & nhận ngay +150 Vàng thưởng!'
          });
        }

        const grid = $('lvlUpCards');
        grid.innerHTML = '';
        levelUpChoices.forEach((it, idx) => {
          const cur = run.items[it.id] || 0;
          const isNew = cur === 0 && it.type !== 'bonus';
          const tagBg = it.type === 'active' ? 'rgba(16,185,129,0.22)' : 'rgba(251,191,36,0.22)';
          const tagCol = it.type === 'active' ? '#6ee7b7' : '#fde68a';
          const tagTxt = it.type === 'bonus' ? 'THƯỞNG' : (isNew ? 'MỚI' : `LV.${cur} → ${cur + 1}`);

          const card = document.createElement('div');
          card.className = 'up-card';
          card.innerHTML = `
            <div class="up-key">${idx + 1}</div>
            <div class="up-tag" style="background:${tagBg}; color:${tagCol}; border:1px solid ${tagCol};">${tagTxt}</div>
            <div class="up-icon">${it.icon}</div>
            <div style="font-weight:800; font-size:1rem; margin-bottom:6px;">${it.name}</div>
            <div style="font-size:0.8rem; color:#cbd5e1; line-height:1.45; flex:1;">${it.desc}</div>
            <div style="margin-top:10px; font-size:0.72rem; font-weight:800; color:${tagCol};">
              ${it.type === 'active' ? '⚔️ VŨ KHÍ TỰ ĐỘNG' : (it.type === 'passive' ? '✨ NỘI TẠI / BẢO BỐI' : '🎁 PHẦN THƯỞNG')}
            </div>
          `;
          card.addEventListener('click', () => pickUpgrade(idx));
          grid.appendChild(card);
        });

        $('levelUpModal').classList.remove('hidden');
      }

      function pickUpgrade(idx) {
        if (appMode !== 'levelup') return;
        const it = levelUpChoices[idx];
        if (!it) return;

        if (it.id === 'bonus_heal') {
          run.player.hp = Math.min(run.player.maxHp, run.player.hp + Math.round(run.player.maxHp * 0.6));
          run.goldEarned += 150;
        } else {
          run.items[it.id] = (run.items[it.id] || 0) + 1;
          if (it.id === 'p_rice') {
            run.player.maxHp += 25;
            run.player.hp = Math.min(run.player.maxHp, run.player.hp + Math.round(run.player.maxHp * 0.25));
          }
          if (it.id === 'raincoat' && run.items.raincoat === 1) {
            run.player.shieldReady = true;
          }
          if (it.id === 'allies') syncAllies();
        }

        sound.playCoin();
        $('levelUpModal').classList.add('hidden');
        appMode = 'playing';
        renderWeaponsHud();
      }

      function syncAllies() {
        const lvl = run.items.allies || 0;
        const target = lvl === 0 ? 0 : Math.min(6, lvl);
        while (run.allies.length < target) {
          run.allies.push({ ang: 0, x: run.player.x, y: run.player.y, hitMap: new Map() });
        }
        run.allies.forEach((a, i) => a.ang = (Math.PI * 2 * i) / run.allies.length);
      }

      /* =======================================================================
         UPDATE 7: STATS PANEL (như ảnh Brotato) — Primary / Secondary
         ======================================================================= */
      let statsTab = 'primary';
      function renderStatsPanel() {
        if (!run) { $('statsBody').innerHTML = '<p style="color:#94a3b8;">Không có trận đấu đang chạy.</p>'; return; }
        const m = run.meta, p = run.player, ri = run.items;
        const row = (ico, label, val, col = '#4ade80') => `
          <div class="stat-row"><span>${ico} ${label}</span><strong style="color:${col};">${val}</strong></div>`;
        let html = `<div class="stats-tabs">
          <button class="stats-tab ${statsTab === 'primary' ? 'active' : ''}" data-st="primary">Primary</button>
          <button class="stats-tab ${statsTab === 'secondary' ? 'active' : ''}" data-st="secondary">Secondary</button>
        </div><div class="stats-rows">`;
        if (statsTab === 'primary') {
          html +=
            row('📈', 'Current Level', p.level) +
            row('🎯', 'Curse', run.curseCount || 0, '#a855f7') +
            row('❤️', 'Max HP', Math.round(p.maxHp)) +
            row('💚', 'HP Regeneration', m.regen.toFixed(1) + '/s') +
            row('🧛', '% Life Steal', (ri.w_medic || 0) * 5 + '%', '#a855f7') +
            row('💥', '% Damage', Math.round((m.dmgMult - 1) * 100) + '%') +
            row('🔥', 'Melee Damage', Math.round((ri.p_anvil || 0) * 12 + m.thorns)) +
            row('🏹', 'Ranged Damage', Math.round(30 + (ri.w_minigun || 0) * 6)) +
            row('🌈', 'Elemental Damage', Math.round((ri.w_tesla || 0) * 16 + (ri.w_hive || 0) * 9), '#ec4899') +
            row('⚡', '% Attack Speed', Math.round((m.fireRateMult - 1) * 100) + '%') +
            row('👁️', '% Crit Chance', Math.round(m.critChance * 100) + '%') +
            row('🎯', 'Engineering', Math.round((ri.w_drill || 0) * 10 + (ri.w_grinder || 0) * 7), '#84cc16');
        } else {
          html +=
            row('🧲', 'Range', Math.round(m.magnet) + 'px', '#38bdf8') +
            row('🛡️', 'Armor', Math.round(m.armor), '#94a3b8') +
            row('💀', '% Dodge', Math.round(m.dodge * 100) + '%', '#a855f7') +
            row('🪁', '% Speed', Math.round((m.speedMult - 1) * 100) + '%') +
            row('🍀', 'Luck', save.stats.luckBonus || 0, '#4ade80') +
            row('🌾', 'Harvesting', Math.round((save.stats.totalGold || 0) / 1000), '#fbbf24');
        }
        html += '</div>';
        $('statsBody').innerHTML = html;
        $('statsBody').querySelectorAll('.stats-tab').forEach(b => b.addEventListener('click', () => { statsTab = b.dataset.st; renderStatsPanel(); }));
      }

      function openStatsPanel() {
        if (appMode !== 'playing' && appMode !== 'shop' && appMode !== 'paused') return;
        statsTab = 'primary';
        renderStatsPanel();
        $('statsModal').classList.remove('hidden');
        if (appMode === 'playing') { appMode = 'paused'; $('pauseModal').classList.remove('hidden'); }
      }

      /* =======================================================================
         11.5 WAVE SHOP (Brotato-style) — Reroll / Lock / 4 cards
         ======================================================================= */
      let shopLockedCards = [null, null, null, null];

      function rollRunShop() {
        const cards = [];
        for (let i = 0; i < 4; i++) {
          if (shopLockedCards[i]) { cards.push(shopLockedCards[i]); continue; }
          const maxTier = Math.min(3, 1 + Math.floor(run.wave / 12));
          const tierRoll = Math.random();
          const tier = tierRoll > 0.92 ? 3 : (tierRoll > 0.62 ? 2 : 1);
          const choices = RUN_SHOP_POOL.filter(o => o.tier <= Math.min(tier, maxTier));
          const pick = choices[Math.floor(Math.random() * choices.length)];
          const scale = 1 + (run.wave - 1) * 0.06;
          // Update 7: Gold & Rainbow & Curse variants (vượt trên cả Huyền Thoại)
          let variant = pick.variant || null, bonusQty = pick.variant ? 2 : 1;
          let priceMult = 1, extraCurse = null;
          const lucky = (save.stats.luckBonus || 0) + (run && run.items ? (run.items.p_lucky_clover || 0) * 8 : 0);
          const roll2 = Math.random() + lucky * 0.02;
          if (roll2 > 1.10) { variant = '🌈 RAINBOW'; bonusQty = 5; priceMult = 3.2; }
          else if (roll2 > 0.97) { variant = '🥇 GOLD'; bonusQty = 3; priceMult = 2.2; }
          // Update 7: Curse (món rẻ hơn nhưng có nhược điểm)
          if (Math.random() < 0.12) {
            priceMult *= 0.55;
            extraCurse = CURSES[Math.floor(Math.random() * CURSES.length)];
          }
          cards.push({
            poolRef: pick,
            ref: pick.ref,
            variant,
            price: Math.max(8, Math.round(pick.base * scale * priceMult)),
            bonusQty,
            curse: extraCurse
          });
        }
        return cards;
      }

      // Update 7: curse pool (nhược điểm khi mua)
      const CURSES = [ // luckBonus cập nhật động khi có cỏ bốn lá
        { id: 'cur_hp', icon: '💔', name: 'Nguyền: Máu', desc: '-10% Máu tối đa vĩnh viễn trận này.', apply: () => { run.player.maxHp = Math.round(run.player.maxHp * 0.9); run.player.hp = Math.min(run.player.hp, run.player.maxHp); } },
        { id: 'cur_spd', icon: '🐌', name: 'Nguyền: Chậm', desc: '-12% tốc độ chạy vĩnh viễn trận này.', apply: () => { run.baseMeta.speedMult *= 0.88; } },
        { id: 'cur_dmg', icon: '🩸', name: 'Nguyền: Sát Thương', desc: '-10% sát thương vĩnh viễn trận này.', apply: () => { run.baseMeta.dmgMult *= 0.90; } },
        { id: 'cur_armor', icon: '🧊', name: 'Nguyền: Giáp', desc: '-3 Giáp vĩnh viễn trận này.', apply: () => { run.baseMeta.armor = Math.max(0, run.baseMeta.armor - 3); } },
        { id: 'cur_cdr', icon: '⏳', name: 'Nguyền: Hồi Chiêu', desc: '+15% hồi chiêu vĩnh viễn trận này.', apply: () => { run.baseMeta.cdr = Math.max(0, run.baseMeta.cdr - 0.15); } }
      ];

      /* =======================================================================
         UPDATE 7: LUCKY SPIN — free roll mạnh mỗi 5 phút
         ======================================================================= */
      let spinLastTime = 0; // performance.now-based
      function spinReadyIn() {
        const elapsed = run ? run.elapsed : 0;
        const remain = Math.max(0, 300 - (elapsed - (run && run.lastSpinAt || 0)));
        const m = Math.floor(remain / 60), s = Math.floor(remain % 60);
        return `${m}:${String(s).padStart(2, '0')}`;
      }
      function tryLuckySpin() {
        if (!run || appMode !== 'shop') return;
        const elapsed = run.elapsed;
        const last = run.lastSpinAt || 0;
        if (elapsed - last < 300) {
          return showToast(`🎰 Lucky Spin sẵn sàng sau ${spinReadyIn()}!`, '#fbbf24');
        }
        run.lastSpinAt = elapsed;
        save.stats.luckySpins = (save.stats.luckySpins || 0) + 1;
        sound.playUlt();
        addShake(10);
        // Spin: random big rewards
        const roll = Math.random();
        if (roll < 0.35) {
          const bonus = Math.round(80 + run.wave * 15);
          run.goldEarned += bonus;
          showToast(`🎰 LUCKY SPIN: +${bonus}🪙!`, '#fbbf24', 3200);
        } else if (roll < 0.6) {
          run.gemsEarned += 3;
          showToast('🎰 LUCKY SPIN: +3 💎!', '#7dd3fc', 3200);
        } else if (roll < 0.8) {
          run.player.hp = run.player.maxHp;
          showToast('🎰 LUCKY SPIN: FULL HP!', '#4ade80', 3200);
        } else if (roll < 0.92) {
          save.stats.luckBonus = (save.stats.luckBonus || 0) + 2;
          showToast(`🎰 LUCKY SPIN: +2 LUCK (tổng ${save.stats.luckBonus}) — tăng tỉ lệ Gold/Rainbow!`, '#4ade80', 3400);
        } else {
          // Jackpot: random weapon từ kho WS
          const wsPool = ['w_minigun', 'w_pistol', 'w_lazerbeam', 'w_medic'];
          const id = wsPool[Math.floor(Math.random() * wsPool.length)];
          wsAdd(id, 1);
          showToast(`🎰 JACKPOT! ${RUN_ITEMS[id].icon} ${RUN_ITEMS[id].name} Lv.1 vào kho!`, '#fbbf24', 4200);
        }
        renderRunShop();
      }

      function openRunShop() {
        appMode = 'shop';
        if (!run.shopCards) run.shopCards = rollRunShop();
        renderRunShop();
        $('runShopModal').classList.remove('hidden');
      }

      function renderRunShop() {
        $('shopGoldTxt').textContent = run.goldEarned.toLocaleString('vi-VN');
        $('shopWaveTxt').textContent = `WAVE ${run.wave}`;
        $('shopRerollTxt').textContent = `${run.rerollCost} 🪙`;
        const spinTxt = $('spinTimerTxt');
        if (spinTxt) spinTxt.textContent = spinReadyIn();
        const grid = $('runShopCards');
        grid.innerHTML = '';
        run.shopCards.forEach((card, idx) => {
          const it = card.ref;
          const owned = it.type === 'consumable' ? 0 : (run.items[it.id] || 0);
          const isMax = it.type !== 'consumable' && owned >= it.maxLvl;
          const canBuy = !isMax && run.goldEarned >= card.price;
          const tierCol = card.variant ? (card.variant.includes('RAINBOW') ? '#ec4899' : card.variant.includes('GOLD') ? '#fbbf24' : card.variant.includes('HUYỀN') ? '#f97316' : '#a855f7') : '#38bdf8';
          const el = document.createElement('div');
          el.className = 'shop-item-card';
          el.innerHTML = `
            <div class="sic-tier" style="color:${tierCol}; border-color:${tierCol};">${card.variant || 'THÔNG THƯỜNG'}</div>
            <div class="sic-head"><span class="sic-icon">${it.icon}</span>
              <div><div class="sic-name">${it.name}</div><div class="sic-type">${it.type === 'active' ? '⚔️ Vũ khí' : it.type === 'passive' ? '✨ Nội tại' : '🎁 Tiêu hao'}${it.type !== 'consumable' ? ` • Lv.${Math.min(owned + 1, it.maxLvl)}/${it.maxLvl}` : ''}</div></div>
            </div>
            <div class="sic-desc">${it.desc}</div>
            ${card.curse ? `<div class="sic-curse">${card.curse.icon} ${card.curse.name}: ${card.curse.desc}</div>` : ''}
            ${it.type !== 'consumable' && owned > 0 ? `<div class="sic-stat">Hiện tại: Lv.${owned}</div>` : ''}
            <div class="sic-foot">
              <button class="btn btn-sm ${isMax ? 'btn-ghost' : (canBuy ? 'btn-gold' : 'btn-ghost')} btn-shop-buy" ${isMax || !canBuy ? 'disabled' : ''}>
                ${isMax ? '✅ MAX' : `🪙 ${card.price}`}
              </button>
              <button class="btn btn-sm btn-ghost btn-shop-lock" title="Khoá thẻ cho lần sau">${shopLockedCards[idx] ? '🔒' : '🔓'}</button>
            </div>
          `;
          el.querySelector('.btn-shop-buy').addEventListener('click', () => buyShopCard(idx));
          el.querySelector('.btn-shop-lock').addEventListener('click', () => {
            shopLockedCards[idx] = shopLockedCards[idx] ? null : card;
            sound.playCoin();
            renderRunShop();
          });
          grid.appendChild(el);
        });
        renderWeaponStuff();
      }

      /* ======================================================================
         UPDATE 6: WEAPON STUFF — inventory vũ khí trang bị & ghép
         ====================================================================== */
      const WS_MAX_SLOTS = 6;
      function getWsInventory() {
        if (!run.wsInventory) run.wsInventory = {};
        return run.wsInventory;
      }
      function getWsEquipped() {
        if (!run.wsEquipped) run.wsEquipped = [];
        return run.wsEquipped;
      }
      // WS items: những vũ khí ghép được
      const WS_ITEMS = ['w_minigun', 'w_pistol', 'w_lazerbeam', 'w_medic'];
      function renderWeaponStuff() {
        const gridEl = $('weaponStuffGrid');
        if (!gridEl) return;
        const inv = getWsInventory();
        const eq = getWsEquipped();
        let html = '<div class="ws-slots">';
        // Equipped slots (6)
        for (let i = 0; i < WS_MAX_SLOTS; i++) {
          const slot = eq[i];
          if (slot) {
            const def = RUN_ITEMS[slot.id];
            html += `<div class="ws-slot filled" title="${def.name} Lv.${slot.lv}"><span class="ws-ico">${def.icon}</span><span class="ws-lv">Lv.${slot.lv}</span><button class="btn btn-sm btn-ghost btn-ws-unequip" data-idx="${i}">✖</button></div>`;
          } else {
            html += `<div class="ws-slot empty">Slot ${i + 1}</div>`;
          }
        }
        html += '</div><div style="margin:10px 0 6px; font-weight:800; color:#fbbf24; font-size:0.8rem;">📦 KHO VŨ KHÍ (bấm TRANG BỊ / GHÉP):</div><div class="ws-inv">';
        let hasItems = false;
        WS_ITEMS.forEach(id => {
          const stack = inv[id] || [];
          if (stack.length === 0) return;
          hasItems = true;
          const def = RUN_ITEMS[id];
          // Group theo Lv
          const byLv = {};
          stack.forEach(lv => { byLv[lv] = (byLv[lv] || 0) + 1; });
          Object.keys(byLv).sort((a, b) => a - b).forEach(lvS => {
            const lv = Number(lvS), count = byLv[lvS];
            const canMerge = count >= 2 && lv < def.maxLvl;
            html += `
              <div class="ws-item">
                <span class="ws-ico">${def.icon}</span>
                <div class="ws-info"><div class="ws-name">${def.name}</div><div class="ws-sub">Lv.${lv} ×${count}</div></div>
                <button class="btn btn-sm btn-cyan btn-ws-equip" data-id="${id}" data-lv="${lv}">TRANG BỊ</button>
                ${canMerge ? `<button class="btn btn-sm btn-gold btn-ws-merge" data-id="${id}" data-lv="${lv}">⚡ GHÉP → Lv.${lv + 1}</button>` : ''}
              </div>
            `;
          });
        });
        if (!hasItems) html += '<div style="color:#64748b; font-size:0.78rem;">Chưa có vũ khí Stuff. Mua trong Shop (Minigun, Súng Lục, Lazer Beam, Cứu Viện) để nhặt vào kho!</div>';
        html += '</div>';
        gridEl.innerHTML = html;
        // Events
        gridEl.querySelectorAll('.btn-ws-equip').forEach(b => b.addEventListener('click', () => wsEquip(b.dataset.id, Number(b.dataset.lv))));
        gridEl.querySelectorAll('.btn-ws-merge').forEach(b => b.addEventListener('click', () => wsMerge(b.dataset.id, Number(b.dataset.lv))));
        gridEl.querySelectorAll('.btn-ws-unequip').forEach(b => b.addEventListener('click', () => wsUnequip(Number(b.dataset.idx))));
      }
      function wsAdd(id, lv = 1) { const inv = getWsInventory(); if (!inv[id]) inv[id] = []; inv[id].push(lv); }
      function wsEquip(id, lv) {
        const eq = getWsEquipped();
        if (eq.length >= WS_MAX_SLOTS) return showToast('🎒 Đã đầy 6 slot! Gỡ một món trước.', '#ef4444');
        const inv = getWsInventory();
        const idx = inv[id].indexOf(lv);
        if (idx < 0) return;
        inv[id].splice(idx, 1);
        eq.push({ id, lv });
        // Áp dụng vào run.items ngay lập tức (buff theo slot)
        applyWsBuffs();
        sound.playCoin();
        showToast(`🎒 Đã trang bị ${RUN_ITEMS[id].name} Lv.${lv}!`, '#38bdf8');
        renderWeaponStuff();
      }
      function wsUnequip(idx) {
        const eq = getWsEquipped();
        const slot = eq[idx];
        if (!slot) return;
        eq.splice(idx, 1);
        wsAdd(slot.id, slot.lv);
        applyWsBuffs();
        sound.playCoin();
        renderWeaponStuff();
      }
      function wsMerge(id, lv) {
        const inv = getWsInventory();
        const stack = inv[id] || [];
        const i1 = stack.indexOf(lv), i2 = stack.indexOf(lv, i1 + 1);
        if (i1 < 0 || i2 < 0) return;
        // Remove 2, add lv+1
        stack.splice(i2, 1); stack.splice(i1, 1);
        stack.push(lv + 1);
        sound.playLevelUp();
        showToast(`⚡ GHÉP THÀNH CÔNG: ${RUN_ITEMS[id].name} Lv.${lv + 1}!`, '#fbbf24');
        renderWeaponStuff();
      }
      function applyWsBuffs() {
        // Reset các WS item về 0 trước, rồi cộng theo slot đang trang bị
        WS_ITEMS.forEach(id => { run.items[id] = 0; });
        getWsEquipped().forEach(s => { run.items[s.id] = Math.max(run.items[s.id] || 0, s.lv); });
        renderWeaponsHud();
      }
      function wsBuyDrop(id) { wsAdd(id, 1); showToast(`📦 ${RUN_ITEMS[id].name} Lv.1 vào kho Weapon Stuff!`, '#34d399'); }

      function buyShopCard(idx) {
        const card = run.shopCards[idx];
        if (!card || run.goldEarned < card.price) return;
        const it = card.ref;
        run.goldEarned -= card.price;
        save.stats.shopBuysRun++;
        if (it.type === 'consumable') {
          it.apply();
          showToast(`✅ Đã dùng ${it.name}!`, '#10b981');
          run.shopCards[idx] = { poolRef: null, ref: { type: 'used', name: 'Đã mua', icon: '✔️', desc: 'Vật phẩm này đã được tiêu thụ.' }, variant: null, price: 0, bonusQty: 0 };
        } else if (WS_ITEMS.includes(it.id)) {
          // Weapon Stuff item → vào kho, người chơi tự trang bị/ghép
          for (let k = 0; k < (card.bonusQty || 1); k++) wsAdd(it.id, 1);
          showToast(`📦 ${it.name} ×${card.bonusQty || 1} vào kho Weapon Stuff! Trang bị bên dưới.`, '#34d399', 3000);
          const scale = 1 + (run.wave - 1) * 0.06;
          card.price = Math.max(10, Math.round(card.price * 1.6));
        } else {
          run.items[it.id] = Math.min(it.maxLvl, (run.items[it.id] || 0) + card.bonusQty);
          if (it.id === 'p_rice') { run.player.maxHp += 25 * card.bonusQty; run.player.hp = Math.min(run.player.maxHp, run.player.hp + 25 * card.bonusQty); }
          if (it.id === 'allies') syncAllies();
          if (it.id === 'w_drone') syncDrone();
          showToast(`⬆️ ${it.name} → Lv.${run.items[it.id]}`, '#fbbf24');
          const scale = 1 + (run.wave - 1) * 0.06;
          card.price = Math.max(10, Math.round(card.price * 1.6));
        }
        // Update 7: áp dụng curse nếu có
        if (card.curse) {
          card.curse.apply();
          run.curseCount = (run.curseCount || 0) + 1;
          showToast(`${card.curse.icon} ${card.curse.name}! ${card.curse.desc}`, '#a855f7', 3400);
        }
        // Update 7: track rarity buys
        if (card.variant && card.variant.includes('RAINBOW')) save.stats.rainbowBuys = (save.stats.rainbowBuys || 0) + 1;
        sound.playCoin();
        renderWeaponsHud();
        renderRunShop();
      }

      function rerollShop() {
        if (run.goldEarned < run.rerollCost) return showToast('Không đủ vàng để Reroll!', '#ef4444');
        run.goldEarned -= run.rerollCost;
        run.rerollCost = Math.round(run.rerollCost * 1.5 + 5);
        save.stats.rerolls++;
        shopLockedCards = [null, null, null, null];
        run.shopCards = rollRunShop();
        sound.playCoin();
        renderRunShop();
      }

      function closeRunShop() {
        $('runShopModal').classList.add('hidden');
        run.shopCards = null;
        appMode = 'playing';
        renderWeaponsHud();
        startWave(run.wave + 1);
      }

      function syncDrone() {
        const lvl = run.items.w_drone || 0;
        const target = Math.min(3, Math.ceil(lvl / 4));
        while (run.drones.length < target) {
          run.drones.push({ ang: Math.random() * 6.28, x: run.player.x, y: run.player.y, cd: 0 });
        }
      }

      function castUlt2() {
        if (appMode !== 'playing' || !run) return;
        const p = run.player;
        if (p.ult2Charge < 100) return;
        p.ult2Charge = 0;
        p.ult2Active = 1.4;
        sound.playUlt();
        addShake(18);
        showToast('💥 BOM HÀNG KHÔNG! NEOTAIM!', '#ef4444', 2600);
        // Carpet bombing around the player
        for (let i = 0; i < 10; i++) {
          setTimeout(() => {
            if (!run) return;
            const hx = p.x + rand(-260, 260);
            const hy = p.y + rand(-260, 260);
            spawnRoadHazard('meteor', hx, hy);
          }, i * 120);
        }
        save.stats.ultsCasts++;
        run.ultsCasted = (run.ultsCasted || 0) + 1;
      }

      /* =======================================================================
         12. ACTIVE SKILLS: DASH (SPACE) & ULTIMATE (E)
         ======================================================================= */
      function triggerDash() {
        if (appMode !== 'playing' || !run) return;
        const p = run.player;
        if (p.dashCd > 0) return;

        let dx = Math.cos(p.angle), dy = Math.sin(p.angle);
        if (Math.hypot(p.vx, p.vy) > 10) {
          const m = Math.hypot(p.vx, p.vy);
          dx = p.vx / m; dy = p.vy / m;
        }
        p.dashDx = dx; p.dashDy = dy;
        p.dashTimer = 0.22;
        p.dashCd = p.dashMaxCd;
        sound.playDash();
        addParticles(p.x, p.y, 10, '#38bdf8', 40, 140, 4, 0.35);
      }

      function triggerUltimate() {
        if (appMode !== 'playing' || !run) return;
        const p = run.player;
        if (p.ultCharge < 100) return;

        p.ultCharge = 0;
        p.ultActive = 6.0;
        sound.playUlt();
        addShake(16);
        showToast('🌟 GIỜ CAO ĐIỂM 5 SAO! TỐC ĐỘ BẮN x2 & BẤT TỬ!', '#fbbf24', 3200);
        save.stats.ultsCasts++;
        run.ultsCasted = (run.ultsCasted || 0) + 1;

        // Massive radial blast & magnet all stars
        run.waves.push({ x: p.x, y: p.y, r: 24, maxR: 380, color: '#fbbf24', life: 0.55, maxLife: 0.55 });
        run.enemies.forEach(e => {
          const d = dist(p.x, p.y, e.x, e.y);
          if (d <= 380) {
            const a = Math.atan2(e.y - p.y, e.x - p.x);
            hitEnemy(e, 180 + run.wave * 12, Math.cos(a) * 80, Math.sin(a) * 80, 1.5);
          }
        });
        run.pickups.forEach(pk => { if (pk.type === 'star' || pk.type === 'gold') pk.mag = true; });
      }

      /* =======================================================================
         13. 10 AUTO-WEAPONS + LIGHTNING BELL UPDATE
         ======================================================================= */
      function updateAutoWeapons(dt) {
        const p = run.player;
        const cds = run.weaponCds;
        const cdr = getRunCdr();
        const area = getAreaMult();

        // 1. Bấm Còi Hơi
        const lHorn = run.items.horn || 0;
        if (lHorn > 0) {
          cds.horn -= dt;
          if (cds.horn <= 0) {
            cds.horn = Math.max(0.55, (2.1 - lHorn * 0.16) * cdr);
            const r = (118 + lHorn * 26) * area;
            const dmg = 20 + lHorn * 12;
            sound.playHorn();
            run.waves.push({ x: p.x, y: p.y, r: 18, maxR: r, color: '#38bdf8', life: 0.34, maxLife: 0.34 });
            run.enemies.forEach(e => {
              if (dist(p.x, p.y, e.x, e.y) <= r + e.radius) {
                const a = Math.atan2(e.y - p.y, e.x - p.x);
                hitEnemy(e, dmg, Math.cos(a) * (32 + lHorn * 8), Math.sin(a) * (32 + lHorn * 8), 0.6 + lHorn * 0.15);
              }
            });
          }
        }

        // 2. Trà Sữa Trân Châu
        const lBoba = run.items.boba || 0;
        if (lBoba > 0 && run.enemies.length > 0) {
          cds.boba -= dt;
          if (cds.boba <= 0) {
            cds.boba = Math.max(0.65, (2.3 - lBoba * 0.18) * cdr);
            const count = lBoba >= 5 ? 3 : (lBoba >= 3 ? 2 : 1);
            const nearest = [...run.enemies].sort((a, b) => dist(p.x, p.y, a.x, a.y) - dist(p.x, p.y, b.x, b.y));
            for (let i = 0; i < count; i++) {
              const t = nearest[i % nearest.length];
              if (!t || dist(p.x, p.y, t.x, t.y) > 580) continue;
              const a = Math.atan2(t.y - p.y, t.x - p.x);
              run.projectiles.push({
                kind: 'boba', x: p.x, y: p.y, vx: Math.cos(a) * 410, vy: Math.sin(a) * 410,
                r: 11, lvl: lBoba, life: 1.25, spin: 0
              });
            }
          }
        }

        // 3. Áo Mưa Cánh Dơi Shield Recharge
        const lRain = run.items.raincoat || 0;
        if (lRain > 0 && !p.shieldReady) {
          p.shieldCd -= dt;
          if (p.shieldCd <= 0) {
            p.shieldReady = true;
            addParticles(p.x, p.y, 10, '#c084fc', 30, 100, 3, 0.4);
          }
        }

        // 4. Hội Đồng Nghiệp
        const lAllies = run.items.allies || 0;
        if (lAllies > 0) {
          const orbR = (84 + lAllies * 12) * area;
          const orbSpd = 2.2 + lAllies * 0.38;
          const dmg = 18 + lAllies * 11;
          run.allies.forEach(a => {
            a.ang += orbSpd * dt;
            a.x = p.x + Math.cos(a.ang) * orbR;
            a.y = p.y + Math.sin(a.ang) * orbR;
            run.pickups.forEach(pk => {
              if ((pk.type === 'star' || pk.type === 'gold') && dist(a.x, a.y, pk.x, pk.y) < 125 + lAllies * 22) pk.mag = true;
            });
            run.enemies.forEach(e => {
              const last = a.hitMap.get(e) || 0;
              if (run.elapsed - last > 0.42 && dist(a.x, a.y, e.x, e.y) <= 18 + e.radius) {
                a.hitMap.set(e, run.elapsed);
                hitEnemy(e, dmg);
              }
            });
          });
        }

        // 5. Bánh Mì Nóng Hổi (Boomerang piercing)
        const lBanh = run.items.banhmi || 0;
        if (lBanh > 0 && run.enemies.length > 0) {
          cds.banhmi -= dt;
          if (cds.banhmi <= 0) {
            cds.banhmi = Math.max(0.65, (2.2 - lBanh * 0.16) * cdr);
            const cnt = lBanh >= 4 ? 2 : 1;
            const target = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            for (let i = 0; i < cnt; i++) {
              const a = Math.atan2(target.y - p.y, target.x - p.x) + (i === 1 ? Math.PI : 0);
              run.projectiles.push({
                kind: 'banhmi', x: p.x, y: p.y, vx: Math.cos(a) * 440, vy: Math.sin(a) * 440,
                r: 14 * area, dmg: 26 + lBanh * 14, life: 1.5, maxLife: 1.5, spin: 0, hitSet: new Set()
              });
            }
            sound.playShoot();
          }
        }

        // 6. Cà Phê Sữa Đá (Rapid-fire homing)
        const lCof = run.items.coffee || 0;
        if (lCof > 0 && run.enemies.length > 0) {
          cds.coffee -= dt;
          if (cds.coffee <= 0) {
            cds.coffee = Math.max(0.22, (0.75 - lCof * 0.08) * cdr);
            const target = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            if (dist(p.x, p.y, target.x, target.y) < 560) {
              const a = Math.atan2(target.y - p.y, target.x - p.x);
              run.projectiles.push({
                kind: 'coffee', x: p.x, y: p.y, vx: Math.cos(a) * 480, vy: Math.sin(a) * 480,
                r: 9, dmg: 16 + lCof * 9, life: 1.3, target
              });
              sound.playShoot();
            }
          }
        }

        // 7. Phở Nóng Bốc Khói (Burning Steam Aura)
        const lPho = run.items.pho || 0;
        if (lPho > 0) {
          cds.pho -= dt;
          if (cds.pho <= 0) {
            cds.pho = 0.35;
            const r = (74 + lPho * 18) * area;
            const dmg = 10 + lPho * 7;
            run.enemies.forEach(e => {
              if (dist(p.x, p.y, e.x, e.y) <= r + e.radius) hitEnemy(e, dmg);
            });
          }
        }

        // 8. Đèn Xi-Nhan Laze (Horizontal / Vertical piercing neon beams)
        const lLaz = run.items.laser || 0;
        if (lLaz > 0) {
          cds.laser -= dt;
          if (cds.laser <= 0) {
            cds.laser = Math.max(0.9, (3.0 - lLaz * 0.25) * cdr);
            const dmg = 38 + lLaz * 20;
            const thick = (18 + lLaz * 5) * area;
            const dirs = lLaz >= 3 ? [0, Math.PI, Math.PI / 2, -Math.PI / 2] : [0, Math.PI];
            sound.playLaser();
            dirs.forEach(ang => {
              const len = 520 * area;
              const x2 = p.x + Math.cos(ang) * len;
              const y2 = p.y + Math.sin(ang) * len;
              run.beams.push({ x1: p.x, y1: p.y, x2, y2, w: thick, color: '#38bdf8', life: 0.28, maxLife: 0.28 });
              run.enemies.forEach(e => {
                // Distance from enemy to beam segment
                const dx = x2 - p.x, dy = y2 - p.y;
                const t = clamp(((e.x - p.x) * dx + (e.y - p.y) * dy) / (len * len), 0, 1);
                const cx = p.x + t * dx, cy = p.y + t * dy;
                if (dist(e.x, e.y, cx, cy) <= thick / 2 + e.radius) hitEnemy(e, dmg);
              });
            });
          }
        }

        // 9. Dép Tổ Ong Thần Thánh (Bouncing slipper)
        const lSlip = run.items.slipper || 0;
        if (lSlip > 0 && run.enemies.length > 0) {
          cds.slipper -= dt;
          if (cds.slipper <= 0) {
            cds.slipper = Math.max(0.75, (2.4 - lSlip * 0.2) * cdr);
            const t = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            run.projectiles.push({
              kind: 'slipper', x: p.x, y: p.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520,
              r: 12, dmg: 34 + lSlip * 18, bounces: 2 + lSlip, life: 2.2, spin: 0, lastHit: null
            });
            sound.playShoot();
          }
        }

        // 10. Gói Hàng Bùng Nổ (Timed explosive parcels)
        const lPar = run.items.parcel || 0;
        if (lPar > 0) {
          cds.parcel -= dt;
          if (cds.parcel <= 0) {
            cds.parcel = Math.max(0.85, (2.6 - lPar * 0.22) * cdr);
            run.projectiles.push({
              kind: 'parcel', x: p.x, y: p.y, vx: 0, vy: 0,
              r: (78 + lPar * 18) * area, dmg: 45 + lPar * 24, life: 1.35, maxLife: 1.35
            });
          }
        }

        // Passive 20: Chuông Giao Hàng (Random Lightning Strikes)
        const lBell = run.items.p_bell || 0;
        if (lBell > 0 && run.enemies.length > 0) {
          cds.p_bell -= dt;
          if (cds.p_bell <= 0) {
            cds.p_bell = Math.max(0.65, (2.3 - lBell * 0.25) * cdr);
            const strikes = Math.min(run.enemies.length, 1 + Math.floor(lBell / 2));
            for (let i = 0; i < strikes; i++) {
              const e = run.enemies[Math.floor(Math.random() * run.enemies.length)];
              if (!e) continue;
              hitEnemy(e, 32 + lBell * 18, 0, 0, 0.3);
              run.lightnings.push({ x: e.x, y: e.y, life: 0.24, maxLife: 0.24 });
              addParticles(e.x, e.y, 8, '#fef08a', 40, 140, 3, 0.3);
            }
          }
        }

        // ===== UPDATE 3: INDUSTRIAL WEAPONS =====
        // Máy Khoan Tường (orbiting drill contact damage)
        const lDrill = run.items.w_drill || 0;
        if (lDrill > 0) {
          run.drillAng = (run.drillAng || 0) + dt * (4.5 + lDrill * 0.5);
          const dr = (95 + lDrill * 9) * area;
          run.enemies.forEach(e => {
            const dx = p.x + Math.cos(run.drillAng) * dr - e.x;
            const dy = p.y + Math.sin(run.drillAng) * dr - e.y;
            if (Math.hypot(dx, dy) < 26 + e.radius) {
              const last = (run.drillHit || new Map()).get(e) || 0;
              if (run.elapsed - last > 0.35) { run.drillHit = run.drillHit || new Map(); run.drillHit.set(e, run.elapsed); hitEnemy(e, 14 + lDrill * 10); }
            }
          });
        }
        // Súng Bắn Đinh (rapid nails)
        const lNail = run.items.w_nailgun || 0;
        if (lNail > 0 && run.enemies.length > 0) {
          cds.w_nailgun -= dt;
          if (cds.w_nailgun <= 0) {
            cds.w_nailgun = Math.max(0.09, (0.55 - lNail * 0.045) * cdr);
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            run.projectiles.push({ kind: 'nail', x: p.x, y: p.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, r: 6, dmg: 8 + lNail * 5, life: 0.9 });
            sound.playShoot();
          }
        }
        // Lưỡi Cưa Xích (bouncing saw)
        const lSaw = run.items.w_saw || 0;
        if (lSaw > 0 && run.enemies.length > 0) {
          cds.w_saw -= dt;
          if (cds.w_saw <= 0) {
            cds.w_saw = Math.max(0.6, (2.4 - lSaw * 0.18) * cdr);
            const t = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            run.projectiles.push({ kind: 'saw', x: p.x, y: p.y, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, r: 15 * area, dmg: 30 + lSaw * 20, bounces: 3 + lSaw, life: 2.6, spin: 0, lastHit: null });
            sound.playShoot();
          }
        }
        // Máy Phát Điện Tesla (chain lightning bolts)
        const lTes = run.items.w_tesla || 0;
        if (lTes > 0 && run.enemies.length > 0) {
          cds.w_tesla -= dt;
          if (cds.w_tesla <= 0) {
            cds.w_tesla = Math.max(0.35, (2.2 - lTes * 0.16) * cdr);
            let cur = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            let prev = { x: p.x, y: p.y };
            for (let i = 0; i < Math.min(run.enemies.length, 2 + Math.floor(lTes / 3)); i++) {
              if (!cur) break;
              run.beams.push({ x1: prev.x, y1: prev.y, x2: cur.x, y2: cur.y, w: 5, color: '#fde047', life: 0.18, maxLife: 0.18 });
              hitEnemy(cur, 24 + lTes * 16);
              prev = cur;
              cur = run.enemies.find(o => o !== cur && dist(cur.x, cur.y, o.x, o.y) < 300);
            }
            sound.playLaser();
          }
        }
        // Súng Cối (mortar AoE)
        const lMor = run.items.w_mortar || 0;
        if (lMor > 0 && run.enemies.length > 0) {
          cds.w_mortar -= dt;
          if (cds.w_mortar <= 0) {
            cds.w_mortar = Math.max(0.7, (2.6 - lMor * 0.2) * cdr);
            const t = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            spawnRoadHazard('meteor', t.x, t.y);
            sound.playShoot();
          }
        }
        // Vòi Hơ Bê Tông (flame ring)
        const lFlame = run.items.w_flame || 0;
        if (lFlame > 0) {
          cds.w_flame -= dt;
          if (cds.w_flame <= 0) {
            cds.w_flame = 0.15;
            const r = (80 + lFlame * 8) * area;
            run.enemies.forEach(e => {
              if (dist(p.x, p.y, e.x, e.y) <= r + e.radius) hitEnemy(e, 6 + lFlame * 5);
            });
          }
        }
        // Cờ Lê Rạch Vàng (boomerang wrench)
        const lWre = run.items.w_wrench || 0;
        if (lWre > 0 && run.enemies.length > 0) {
          cds.w_wrench -= dt;
          if (cds.w_wrench <= 0) {
            cds.w_wrench = Math.max(0.55, (2.0 - lWre * 0.16) * cdr);
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            run.projectiles.push({ kind: 'wrench', x: p.x, y: p.y, vx: Math.cos(a) * 470, vy: Math.sin(a) * 470, r: 13, dmg: 24 + lWre * 16, life: 1.5, maxLife: 1.5, spin: 0, hitSet: new Set() });
            sound.playShoot();
          }
        }
        // Máy Nghiền Bi (rotating grinder beams)
        const lGri = run.items.w_grinder || 0;
        if (lGri > 0) {
          run.grinderAng = (run.grinderAng || 0) + dt * (3.2 + lGri * 0.4);
          const gr = (100 + lGri * 8) * area;
          for (let k = 0; k < 2; k++) {
            const a = run.grinderAng + k * Math.PI;
            const ex = p.x + Math.cos(a) * gr, ey = p.y + Math.sin(a) * gr;
            run.enemies.forEach(e => {
              if (dist(ex, ey, e.x, e.y) < 30 + e.radius) hitEnemy(e, (9 + lGri * 7) * 0.25);
            });
          }
        }
        // ===== UPDATE 5: LASER BẠO LOẠN (rotating red laser sweep) =====
        const lRiot = run.items.w_riot || 0;
        if (lRiot > 0) {
          run.riotAng = (run.riotAng || 0) + dt * (2.4 + lRiot * 0.28);
          const rr2 = (130 + lRiot * 12) * area;
          const ex2 = p.x + Math.cos(run.riotAng) * rr2, ey2 = p.y + Math.sin(run.riotAng) * rr2;
          run.beams.push({ x1: p.x, y1: p.y, x2: ex2, y2: ey2, w: 8 + lRiot, color: '#ef4444', life: 0.06, maxLife: 0.06 });
          run.enemies.forEach(e => {
            const t = clamp(((e.x - p.x) * (ex2 - p.x) + (e.y - p.y) * (ey2 - p.y)) / (rr2 * rr2), 0, 1);
            const cx = p.x + t * (ex2 - p.x), cy = p.y + t * (ey2 - p.y);
            if (dist(e.x, e.y, cx, cy) < 14 + e.radius) hitEnemy(e, (6 + lRiot * 5) * 0.3);
          });
        }
        // ===== UPDATE 5: TỔ ONG ĐẠN NHIỆT (hive swarm homing) =====
        const lHive = run.items.w_hive || 0;
        if (lHive > 0 && run.enemies.length > 0) {
          cds.w_hive -= dt;
          if (cds.w_hive <= 0) {
            cds.w_hive = Math.max(0.5, (2.2 - lHive * 0.16) * cdr);
            const cnt = 2 + Math.floor(lHive / 3);
            for (let i = 0; i < cnt; i++) {
              const t = run.enemies[Math.floor(Math.random() * run.enemies.length)];
              const a = Math.random() * Math.PI * 2;
              run.projectiles.push({ kind: 'bee', x: p.x, y: p.y, vx: Math.cos(a) * 200, vy: Math.sin(a) * 200, r: 7, dmg: 14 + lHive * 9, life: 2.2, target: t });
            }
            sound.playShoot();
          }
        }
        // ===== UPDATE 6: MINIGUN (6-nòng xả đạn hướng xe) =====
        const lMini = run.items.w_minigun || 0;
        if (lMini > 0) {
          cds.w_minigun -= dt;
          if (cds.w_minigun <= 0) {
            cds.w_minigun = Math.max(0.04, (0.14 - lMini * 0.01) * cdr);
            const spread = rand(-0.08, 0.08);
            const a = p.angle + spread;
            run.projectiles.push({ kind: 'nail', x: p.x + Math.cos(a) * 20, y: p.y + Math.sin(a) * 20, vx: Math.cos(a) * 640, vy: Math.sin(a) * 640, r: 5, dmg: 9 + lMini * 6, life: 0.8 });
            if (Math.random() < 0.2) sound.playShoot();
          }
        }
        // ===== UPDATE 6: SÚNG LỤC 9MM (đơn chuẩn, xuyên 1) =====
        const lPis = run.items.w_pistol || 0;
        if (lPis > 0 && run.enemies.length > 0) {
          cds.w_pistol -= dt;
          if (cds.w_pistol <= 0) {
            cds.w_pistol = Math.max(0.18, (0.6 - lPis * 0.05) * cdr);
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            run.projectiles.push({ kind: 'bullet9', x: p.x, y: p.y, vx: Math.cos(a) * 620, vy: Math.sin(a) * 620, r: 6, dmg: 20 + lPis * 13, life: 1.1, pierce: 1 });
            sound.playShoot();
          }
        }
        // ===== UPDATE 6: LAZER BEAM PRIME =====
        const lLaz2 = run.items.w_lazerbeam || 0;
        if (lLaz2 > 0 && run.enemies.length > 0) {
          cds.w_lazerbeam -= dt;
          if (cds.w_lazerbeam <= 0) {
            cds.w_lazerbeam = Math.max(0.5, (1.8 - lLaz2 * 0.14) * cdr);
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            const len = 700;
            const x2 = p.x + Math.cos(a) * len, y2 = p.y + Math.sin(a) * len;
            run.beams.push({ x1: p.x, y1: p.y, x2, y2, w: 12 + lLaz2 * 2, color: '#a5f3fc', life: 0.25, maxLife: 0.25 });
            run.enemies.forEach(e => {
              const t2 = clamp(((e.x - p.x) * (x2 - p.x) + (e.y - p.y) * (y2 - p.y)) / (len * len), 0, 1);
              if (dist(e.x, e.y, p.x + t2 * (x2 - p.x), p.y + t2 * (y2 - p.y)) < 16 + e.radius) hitEnemy(e, 40 + lLaz2 * 26);
            });
            sound.playLaser();
          }
        }
        // ===== UPDATE 6: TRIỆU HỒI CỨU VIỆN (heal + slow aura) =====
        const lMed = run.items.w_medic || 0;
        if (lMed > 0) {
          cds.w_medic -= dt;
          if (cds.w_medic <= 0) {
            cds.w_medic = 1.0;
            p.hp = Math.min(p.maxHp, p.hp + 3 + lMed * 3);
            const r = (110 + lMed * 10) * area;
            run.enemies.forEach(e => { if (dist(p.x, p.y, e.x, e.y) <= r + e.radius) e.slow = Math.max(e.slow, 0.5); });
            if (save.settings.animations) run.waves.push({ x: p.x, y: p.y, r: 12, maxR: r, color: '#4ade80', life: 0.5, maxLife: 0.5 });
          }
        }
        // ===== UPDATE 8: SÚNG & VŨ KHÍ MỚI =====
        // Rail Gun (xuyên map)
        const lRail = run.items.w_rail || 0;
        if (lRail > 0 && run.enemies.length > 0) {
          cds.w_rail -= dt;
          if (cds.w_rail <= 0) {
            cds.w_rail = Math.max(0.8, (2.8 - lRail * 0.2) * cdr);
            const a = p.angle;
            const len = WORLD_SIZE;
            const x2 = p.x + Math.cos(a) * len, y2 = p.y + Math.sin(a) * len;
            run.beams.push({ x1: p.x, y1: p.y, x2, y2, w: 10 + lRail, color: '#c084fc', life: 0.3, maxLife: 0.3 });
            run.enemies.forEach(e => {
              const t2 = clamp(((e.x - p.x) * (x2 - p.x) + (e.y - p.y) * (y2 - p.y)) / (len * len), 0, 1);
              if (dist(e.x, e.y, p.x + t2 * (x2 - p.x), p.y + t2 * (y2 - p.y)) < 14 + e.radius) hitEnemy(e, 90 + lRail * 60);
            });
            sound.playLaser(); addShake(6);
          }
        }
        // Plasma Gun (AoE orb)
        const lPla = run.items.w_plasma || 0;
        if (lPla > 0 && run.enemies.length > 0) {
          cds.w_plasma -= dt;
          if (cds.w_plasma <= 0) {
            cds.w_plasma = Math.max(0.4, (1.4 - lPla * 0.1) * cdr);
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            run.projectiles.push({ kind: 'plasma', x: p.x, y: p.y, vx: Math.cos(a) * 380, vy: Math.sin(a) * 380, r: 14, dmg: 40 + lPla * 28, life: 1.6, aoe: 90 + lPla * 12 });
            sound.playShoot();
          }
        }
        // Gatling (quay tròn)
        const lGat = run.items.w_gatling || 0;
        if (lGat > 0) {
          cds.w_gatling -= dt;
          if (cds.w_gatling <= 0) {
            cds.w_gatling = Math.max(0.05, (0.16 - lGat * 0.012) * cdr);
            run.gatAng = (run.gatAng || 0) + 0.35;
            const a = p.angle + Math.sin(run.gatAng) * 0.35;
            run.projectiles.push({ kind: 'nail', x: p.x + Math.cos(a) * 22, y: p.y + Math.sin(a) * 22, vx: Math.cos(a) * 600, vy: Math.sin(a) * 600, r: 5, dmg: 10 + lGat * 7, life: 0.85 });
            if (Math.random() < 0.15) sound.playShoot();
          }
        }
        // Rocket (homing nổ)
        const lRoc = run.items.w_rocket || 0;
        if (lRoc > 0 && run.enemies.length > 0) {
          cds.w_rocket -= dt;
          if (cds.w_rocket <= 0) {
            cds.w_rocket = Math.max(0.55, (2.2 - lRoc * 0.17) * cdr);
            const t = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            run.projectiles.push({ kind: 'rocket', x: p.x, y: p.y, vx: rand(-100, 100), vy: rand(-100, 100), r: 12, dmg: 55 + lRoc * 35, life: 2.0, target: t, aoe: 110 + lRoc * 12 });
            sound.playShoot();
          }
        }
        // SMG (burst)
        const lSmg = run.items.w_smg || 0;
        if (lSmg > 0 && run.enemies.length > 0) {
          cds.w_smg -= dt;
          if (cds.w_smg <= 0) {
            cds.w_smg = Math.max(0.07, (0.24 - lSmg * 0.018) * cdr);
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const a = Math.atan2(t.y - p.y, t.x - p.x) + rand(-0.12, 0.12);
            run.projectiles.push({ kind: 'nail', x: p.x, y: p.y, vx: Math.cos(a) * 560, vy: Math.sin(a) * 560, r: 5, dmg: 12 + lSmg * 8, life: 0.9 });
            if (Math.random() < 0.2) sound.playShoot();
          }
        }
        // Shotgun (5 viên toả)
        const lShot = run.items.w_shotgun || 0;
        if (lShot > 0 && run.enemies.length > 0) {
          cds.w_shotgun -= dt;
          if (cds.w_shotgun <= 0) {
            cds.w_shotgun = Math.max(0.5, (1.6 - lShot * 0.12) * cdr);
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const base = Math.atan2(t.y - p.y, t.x - p.x);
            for (let i = 0; i < 5; i++) {
              const a = base + (i - 2) * 0.16;
              run.projectiles.push({ kind: 'nail', x: p.x, y: p.y, vx: Math.cos(a) * 520, vy: Math.sin(a) * 520, r: 6, dmg: 16 + lShot * 10, life: 0.7 });
            }
            sound.playShoot();
          }
        }
        // Kiếm Xoay (orbit sword)
        const lSword = run.items.w_sword || 0;
        if (lSword > 0) {
          run.swordAng = (run.swordAng || 0) + dt * (4.2 + lSword * 0.4);
          const sr = (105 + lSword * 9) * area;
          const sx2 = p.x + Math.cos(run.swordAng) * sr, sy2 = p.y + Math.sin(run.swordAng) * sr;
          run.enemies.forEach(e => {
            if (dist(sx2, sy2, e.x, e.y) < 28 + e.radius) {
              const last = (run.swordHit || new Map()).get(e) || 0;
              if (run.elapsed - last > 0.32) { run.swordHit = run.swordHit || new Map(); run.swordHit.set(e, run.elapsed); hitEnemy(e, 22 + lSword * 15); }
            }
          });
        }
        // Giáo Thần Tốc
        const lSpe = run.items.w_spear || 0;
        if (lSpe > 0 && run.enemies.length > 0) {
          cds.w_spear -= dt;
          if (cds.w_spear <= 0) {
            cds.w_spear = Math.max(0.25, (1.0 - lSpe * 0.07) * cdr);
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            run.projectiles.push({ kind: 'spear', x: p.x, y: p.y, vx: Math.cos(a) * 680, vy: Math.sin(a) * 680, r: 8, dmg: 30 + lSpe * 20, life: 1.0, pierce: 3 });
            sound.playShoot();
          }
        }
        // Boomerang Thép
        const lBoom = run.items.w_boomerang || 0;
        if (lBoom > 0 && run.enemies.length > 0) {
          cds.w_boomerang -= dt;
          if (cds.w_boomerang <= 0) {
            cds.w_boomerang = Math.max(0.6, (2.0 - lBoom * 0.15) * cdr);
            const a = p.angle + rand(-0.5, 0.5);
            run.projectiles.push({ kind: 'boomerang', x: p.x, y: p.y, vx: Math.cos(a) * 460, vy: Math.sin(a) * 460, r: 13, dmg: 28 + lBoom * 18, life: 1.7, maxLife: 1.7, spin: 0, hitSet: new Set() });
            sound.playShoot();
          }
        }
        // Bom Thân Phân (cluster)
        const lClus = run.items.w_bomb_cluster || 0;
        if (lClus > 0 && run.enemies.length > 0) {
          cds.w_bomb_cluster -= dt;
          if (cds.w_bomb_cluster <= 0) {
            cds.w_bomb_cluster = Math.max(0.9, (3.0 - lClus * 0.22) * cdr);
            const t = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            for (let i = 0; i < 6; i++) {
              run.projectiles.push({ kind: 'bee', x: p.x, y: p.y, vx: rand(-240, 240), vy: rand(-240, 240), r: 9, dmg: 30 + lClus * 20, life: 1.6, target: t });
            }
            sound.playShoot();
          }
        }
        // Drone AI Đồng Đội
        const lDr = run.items.w_drone || 0;
        if (lDr > 0) {
          syncDrone();
          const dr2 = 80 + lDr * 8;
          run.drones.forEach(d0 => {
            d0.ang += dt * 1.6;
            d0.x += ((p.x + Math.cos(d0.ang) * dr2) - d0.x) * Math.min(1, dt * 6);
            d0.y += ((p.y + Math.sin(d0.ang) * dr2) - d0.y) * Math.min(1, dt * 6);
            d0.cd -= dt;
            // AI targeting: shoot nearest enemy
            if (d0.cd <= 0 && run.enemies.length > 0) {
              d0.cd = Math.max(0.3, 1.4 - lDr * 0.1);
              const t = run.enemies.reduce((b, e) => dist(d0.x, d0.y, e.x, e.y) < dist(d0.x, d0.y, b.x, b.y) ? e : b, run.enemies[0]);
              if (dist(d0.x, d0.y, t.x, t.y) < 520) {
                const a = Math.atan2(t.y - d0.y, t.x - d0.x);
                run.projectiles.push({ kind: 'nail', x: d0.x, y: d0.y, vx: Math.cos(a) * 500, vy: Math.sin(a) * 500, r: 5, dmg: 10 + lDr * 7, life: 1.0 });
                sound.playShoot();
              }
            }
            run.pickups.forEach(pk => {
              if ((pk.type === 'star' || pk.type === 'gold') && dist(d0.x, d0.y, pk.x, pk.y) < 160) pk.mag = true;
            });
          });
        }
      }

      /* =======================================================================
         14. MAIN SIMULATION TICK (UPDATE)
         ======================================================================= */
      function updateRun(dt) {
        if (appMode !== 'playing' || !run) return;
        run.elapsed += dt;
        save.stats.timePlayedSec = (save.stats.timePlayedSec || 0) + dt;
        const p = run.player;

        // Regen HP & Combo Decay
        if (run.meta.regen > 0 && p.hp < p.maxHp) p.hp = Math.min(p.maxHp, p.hp + run.meta.regen * dt);
        if (p.buffRegen > 0) { p.buffRegen -= dt; p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.03 * dt); }
        // Update 4 buff timers
        ['buffArmor', 'buffDmg', 'buffBerserk', 'buffTimeWarp', 'buffVampire', 'buffOrbit', 'buffHeli', 'buffMirror', 'buffX2'].forEach(k => { if (p[k] > 0) p[k] -= dt; });
        // Update 7: Bão Sét Toàn Trang
        if (run.stormTimer > 0) {
          run.stormTimer -= dt;
          run.stormCd = (run.stormCd || 0) - dt;
          if (run.stormCd <= 0 && run.enemies.length > 0) {
            run.stormCd = 0.16;
            const e = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            hitEnemy(e, run.stormDmg || 90);
            run.lightnings.push({ x: e.x, y: e.y, life: 0.2, maxLife: 0.2 });
          }
        }
        // ===== UPDATE 8: FORMS (Tank / Angel / Dragon) =====
        if (p.tankForm > 0) {
          p.tankForm -= dt;
          p.invuln = Math.max(p.invuln, 0.1);
          run.tankFireCd = (run.tankFireCd || 0) - dt;
          if (run.tankFireCd <= 0 && run.enemies.length > 0) {
            run.tankFireCd = 0.8;
            const t = run.enemies.reduce((b, e) => dist(p.x, p.y, e.x, e.y) < dist(p.x, p.y, b.x, b.y) ? e : b, run.enemies[0]);
            const a = Math.atan2(t.y - p.y, t.x - p.x);
            run.projectiles.push({ kind: 'rocket', x: p.x, y: p.y, vx: Math.cos(a) * 400, vy: Math.sin(a) * 400, r: 14, dmg: 180, life: 1.6, target: t, aoe: 140 });
            sound.playBoom();
          }
          // Húc nổ
          run.enemies.forEach(e => { if (dist(p.x, p.y, e.x, e.y) < p.radius + e.radius + 6) hitEnemy(e, 120 * dt * 5); });
        }
        if (p.angelForm > 0) {
          p.angelForm -= dt;
          p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.05 * dt);
          p.invuln = Math.max(p.invuln, 0.1);
          run.angelCd = (run.angelCd || 0) - dt;
          if (run.angelCd <= 0) {
            run.angelCd = 0.25;
            const r = 160;
            run.enemies.forEach(e => { if (dist(p.x, p.y, e.x, e.y) < r + e.radius) hitEnemy(e, 45); });
          }
        }
        if (p.dragonForm > 0) {
          p.dragonForm -= dt;
          run.dragonCd = (run.dragonCd || 0) - dt;
          if (run.dragonCd <= 0 && run.enemies.length > 0) {
            run.dragonCd = 0.35;
            const e = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            hitEnemy(e, 220);
            run.beams.push({ x1: p.x, y1: p.y, x2: e.x, y2: e.y, w: 16, color: '#fbbf24', life: 0.2, maxLife: 0.2 });
            addParticles(e.x, e.y, 8, '#fbbf24', 40, 160, 4, 0.4);
          }
        }
        // ===== UPDATE 8: PASSIVES MỚI (thunder core, solar, galaxy orb, frost, war drums, vamp fang, angel feather revive) =====
        const lThC = run.items.p_thunder_core || 0;
        if (lThC > 0) {
          run.thCCd = (run.thCCd || 0) - dt;
          if (run.thCCd <= 0 && run.enemies.length > 0) {
            run.thCCd = 4;
            const e = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            hitEnemy(e, 150 + lThC * 120);
            run.lightnings.push({ x: e.x, y: e.y, life: 0.22, maxLife: 0.22 });
          }
        }
        const lSolar = run.items.p_solar_core || 0;
        if (lSolar > 0) {
          run.solarCd = (run.solarCd || 0) - dt;
          if (run.solarCd <= 0) {
            run.solarCd = 0.5;
            const r = 90;
            run.enemies.forEach(e => { if (dist(p.x, p.y, e.x, e.y) < r + e.radius) hitEnemy(e, 10 + lSolar * 10); });
          }
        }
        const lGal = run.items.p_galaxy_orb || 0;
        if (lGal > 0) {
          run.galAng = (run.galAng || 0) + dt * 3.4;
          const gr = 120;
          const gx = p.x + Math.cos(run.galAng) * gr, gy = p.y + Math.sin(run.galAng) * gr;
          run.enemies.forEach(e => {
            if (dist(gx, gy, e.x, e.y) < 20 + e.radius) {
              const last = (run.galHit || new Map()).get(e) || 0;
              if (run.elapsed - last > 0.4) { run.galHit = run.galHit || new Map(); run.galHit.set(e, run.elapsed); hitEnemy(e, 40 + lGal * 40); }
            }
          });
        }
        // War drums: combo bonus dmg
        if ((run.items.p_war_drums || 0) > 0 && run.combo >= 10 && !run.warDrumApplied) {
          const drumStacks = Math.floor(run.combo / 10);
          run.baseMeta.dmgMult = (run.warDrumBase || (run.warDrumBase = run.baseMeta.dmgMult)) * (1 + drumStacks * 0.04 * run.items.p_war_drums);
          run.warDrumApplied = true;
          run.warDrumStacks = drumStacks;
        } else if ((run.items.p_war_drums || 0) > 0 && run.combo < 10 && run.warDrumApplied) {
          run.baseMeta.dmgMult = run.warDrumBase || run.baseMeta.dmgMult;
          run.warDrumApplied = false;
        }
        // Update 5: temp allies decay (summon hết hạn)
        for (let i = run.allies.length - 1; i >= 0; i--) {
          const a = run.allies[i];
          if (a.temp !== undefined) {
            a.temp -= dt;
            if (a.temp <= 0) { addParticles(a.x, a.y, 6, '#94a3b8', 30, 90, 3, 0.3); run.allies.splice(i, 1); }
          }
        }
        // Update 5: buffHeli — trực thăng phủ đầu
        if (p.buffHeli > 0) {
          run.heliCd = (run.heliCd || 0) - dt;
          if (run.heliCd <= 0 && run.enemies.length > 0) {
            run.heliCd = 0.7;
            const t = run.enemies[Math.floor(Math.random() * run.enemies.length)];
            run.beams.push({ x1: t.x, y1: t.y - 500, x2: t.x, y2: t.y, w: 20, color: '#22d3ee', life: 0.2, maxLife: 0.2 });
            hitEnemy(t, 70);
            sound.playLaser();
          }
        }
        // Super Orbit: fire blades circling
        if (p.buffOrbit > 0) {
          run.orbAng = (run.orbAng || 0) + dt * 6;
          for (let k = 0; k < 4; k++) {
            const a = run.orbAng + k * Math.PI / 2;
            const ox = p.x + Math.cos(a) * 85, oy = p.y + Math.sin(a) * 85;
            run.enemies.forEach(e => {
              if (dist(ox, oy, e.x, e.y) < 24 + e.radius) {
                const last = (run.orbHit || new Map()).get(e) || 0;
                if (run.elapsed - last > 0.4) { run.orbHit = run.orbHit || new Map(); run.orbHit.set(e, run.elapsed); hitEnemy(e, 55); }
              }
            });
          }
        }
        if (run.comboTimer > 0) {
          run.comboTimer -= dt;
          if (run.comboTimer <= 0) { run.combo = 0; run.fever = false; }
        }
        if (p.invuln > 0) p.invuln -= dt;
        if (p.dashCd > 0) p.dashCd = Math.max(0, p.dashCd - dt);
        if (p.ultActive > 0) p.ultActive = Math.max(0, p.ultActive - dt);
        if (run.shake > 0) run.shake = Math.max(0, run.shake - dt * 34);
        if (run.lightningAlpha > 0) run.lightningAlpha = Math.max(0, run.lightningAlpha - dt * 2.5);

        // Chapter 3 random lightning flash
        if (run.ch.hazard === 'rain' && Math.random() < dt * 0.09) run.lightningAlpha = 0.55;

        // ===== UPDATE 9: DEAD ZONE HAZARDS =====
        if (run.deadZone) {
          // Máy bay thả bom vào người chơi
          run.dzHeliTimer -= dt;
          if (run.dzHeliTimer <= 0) {
            run.dzHeliTimer = run.deadZone === 2 ? 3.2 : 5;
            // 3 quả bom theo hình chữ V về phía player
            for (let b = 0; b < 3; b++) {
              setTimeout(() => {
                if (!run || appMode !== 'playing') return;
                const bx = run.player.x + rand(-90, 90), by = run.player.y + rand(-90, 90);
                spawnRoadHazard('meteor', bx, by);
              }, b * 350);
            }
            showToast('🚁 MÁY BAY THẢ BOM! NÉ!', '#ef4444', 1800);
          }
          // Mìn nổ gần người chơi (DZ2)
          if (run.deadZone === 2) {
            run.dzMineCd = (run.dzMineCd || 4) - dt;
            if (run.dzMineCd <= 0) {
              run.dzMineCd = rand(2.5, 5);
              const mx = clamp(run.player.x + rand(-200, 200), 60, WORLD_SIZE - 60);
              const my = clamp(run.player.y + rand(-200, 200), 60, WORLD_SIZE - 60);
              run.hazards.push({ kind: 'mine', x: mx, y: my, radius: 34, life: 6, maxLife: 6, tick: 0 });
            }
          }
          // Phân thân quái (DZ2): sinh clone mỗi 8s
          if (run.deadZone === 2) {
            run.dzCloneCd = (run.dzCloneCd || 8) - dt;
            if (run.dzCloneCd <= 0 && run.enemies.length > 0) {
              run.dzCloneCd = 8;
              const src = run.enemies[Math.floor(Math.random() * run.enemies.length)];
              run.enemies.push({ ...src, x: src.x + rand(-40, 40), y: src.y + rand(-40, 40), hp: Math.round(src.maxHp * 0.4), maxHp: Math.round(src.maxHp * 0.4) });
            }
          }
        }

        // --- Player Movement ---
        if (p.dashTimer > 0) {
          p.dashTimer -= dt;
          const dashSpd = getRunSpeed() * 3.1;
          p.vx = p.dashDx * dashSpd;
          p.vy = p.dashDy * dashSpd;
          run.ghosts.push({ x: p.x, y: p.y, ang: p.angle, life: 0.22, maxLife: 0.22 });
        } else {
          let mx = 0, my = 0;
          if (keys['ArrowUp'] || keys['KeyW']) my -= 1;
          if (keys['ArrowDown'] || keys['KeyS']) my += 1;
          if (keys['ArrowLeft'] || keys['KeyA']) mx -= 1;
          if (keys['ArrowRight'] || keys['KeyD']) mx += 1;
          if (joy.active) { mx = joy.dx; my = joy.dy; }
          // ===== AI AUTO-PILOT (Setting): né quái gần nhất + chạy về hướng an toàn =====
          if (save.settings.aiAuto && mx === 0 && my === 0 && run.enemies.length > 0) {
            let fx = 0, fy = 0;
            run.enemies.forEach(e => {
              const dd = dist(p.x, p.y, e.x, e.y);
              if (dd < 260) { const wgt = (260 - dd) / 260; fx -= (e.x - p.x) / dd * wgt; fy -= (e.y - p.y) / dd * wgt; }
            });
            // Hút về phía pickup gần
            const nearPk = run.pickups.find(pk => pk.type === 'star' && dist(p.x, p.y, pk.x, pk.y) < 400);
            if (nearPk && run.enemies.every(e => dist(p.x, p.y, e.x, e.y) > 200)) { fx += (nearPk.x - p.x) / 200; fy += (nearPk.y - p.y) / 200; }
            const fm = Math.hypot(fx, fy);
            if (fm > 0.08) { mx = fx / fm; my = fy / fm; }
          }
          const m = Math.hypot(mx, my);
          if (m > 0.05) {
            const spd = getRunSpeed(dt);
            p.vx = (mx / Math.max(1, m)) * spd;
            p.vy = (my / Math.max(1, m)) * spd;
            const ta = Math.atan2(p.vy, p.vx);
            let diff = ta - p.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            p.angle += diff * Math.min(1, dt * 15);
          } else {
            p.vx *= Math.pow(0.001, dt);
            p.vy *= Math.pow(0.001, dt);
          }
        }
        p.x = clamp(p.x + p.vx * dt, 38, WORLD_SIZE - 38);
        p.y = clamp(p.y + p.vy * dt, 38, WORLD_SIZE - 38);

        run.cam.x += (p.x - run.cam.x) * Math.min(1, dt * 8.5);
        run.cam.y += (p.y - run.cam.y) * Math.min(1, dt * 8.5);

        // --- Wave Spawning & Progression ---
        if (run.waveToSpawn > 0 && run.enemies.length < 75) {
          run.waveSpawnTimer -= dt;
          if (run.waveSpawnTimer <= 0) {
            const batch = Math.min(run.waveToSpawn, 1 + Math.floor(run.wave / 18));
            for (let i = 0; i < batch; i++) {
              spawnWaveEnemy();
              run.waveToSpawn--;
            }
            run.waveSpawnTimer = Math.max(0.05, (1.05 - run.wave * 0.008) / (run.speedWave || 1));
          }
        }

        // Check Wave Cleared
        const bossAlive = run.enemies.some(e => e.isBoss);
        if (run.waveToSpawn <= 0 && run.enemies.length === 0 && !bossAlive) {
          onWaveCleared();
          if (appMode !== 'playing') return;
        }

        // --- Express Delivery Mini-Quest ---
        if (run.delivery) {
          const d = run.delivery;
          d.timer -= dt;
          d.pulse += dt * 4.5;
          if (dist(p.x, p.y, d.x, d.y) <= d.r + p.radius) {
            d.prog += dt;
            if (d.prog >= 0.7) {
              const gBonus = Math.round((45 + run.wave * 4) * run.ch.goldMult * run.meta.goldMult);
              run.goldEarned += gBonus;
              run.ordersDone++;
              save.stats.totalOrders++;
              p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.25));
              p.ultCharge = Math.min(100, p.ultCharge + 28);
              sound.playAchievement();
              addParticles(d.x, d.y, 20, '#34d399', 50, 190, 4, 0.5);
              addFloatText(p.x, p.y - 30, `📦 HỎA TỐC! +${gBonus}🪙`, '#34d399', 16);
              checkAchievementToasts();
              run.delivery = null;
              run.deliveryCd = rand(14, 20);
            }
          } else {
            d.prog = Math.max(0, d.prog - dt * 0.5);
          }
          if (d && d.timer <= 0) {
            run.delivery = null;
            run.deliveryCd = rand(12, 18);
          }
        } else if (run.deliveryCd !== undefined) {
          run.deliveryCd -= dt;
          if (run.deliveryCd <= 0) {
            const ang = Math.random() * Math.PI * 2;
            const dis = rand(340, 560);
            run.delivery = {
              x: clamp(p.x + Math.cos(ang) * dis, 160, WORLD_SIZE - 160),
              y: clamp(p.y + Math.sin(ang) * dis, 160, WORLD_SIZE - 160),
              r: 46, timer: 24, prog: 0, pulse: 0
            };
          }
        }

        // --- Road Hazards (Flood, Oil, Meteor, Cyber Laser) ---
        p.inSlow = false;
        for (let i = run.hazards.length - 1; i >= 0; i--) {
          const h = run.hazards[i];
          h.life -= dt;
          h.tick -= dt;
          const d = dist(p.x, p.y, h.x, h.y);
          if (h.kind === 'flood' && d < h.radius) {
            p.inSlow = true;
          } else if (h.kind === 'mine') {
            // Mìn nổ khi người chơi đi gần
            if (d < h.radius) {
              sound.playBoom(); addShake(10);
              run.waves.push({ x: h.x, y: h.y, r: 12, maxR: 130, color: '#ef4444', life: 0.35, maxLife: 0.35 });
              hurtPlayer(35 + Math.floor(run.wave * 0.5));
              h.life = 0;
            }
          } else if (h.kind === 'oil' && d < h.radius) {
            p.inSlow = true;
            if (h.tick <= 0) { h.tick = 0.6; hurtPlayer(8 + Math.floor(run.wave * 0.2)); }
          } else if (h.kind === 'cyber_laser' && d < h.radius && h.life < h.maxLife - 1.2) {
            if (h.tick <= 0) { h.tick = 0.55; hurtPlayer(12 + Math.floor(run.wave * 0.25)); }
          } else if (h.kind === 'meteor' && h.life <= 0) {
            sound.playBoom();
            addShake(7);
            addParticles(h.x, h.y, 16, '#f97316', 50, 180, 4, 0.45);
            if (d <= h.radius + p.radius) hurtPlayer(24 + Math.floor(run.wave * 0.3));
          }
          if (h.life <= 0) run.hazards.splice(i, 1);
        }

        // --- Auto Weapons ---
        updateAutoWeapons(dt);

        // --- Player Projectiles ---
        for (let i = run.projectiles.length - 1; i >= 0; i--) {
          const pr = run.projectiles[i];
          pr.life -= dt;
          if (pr.spin !== undefined) pr.spin += dt * 11;

          if (pr.kind === 'coffee' && pr.target && pr.target.hp > 0) {
            const a = Math.atan2(pr.target.y - pr.y, pr.target.x - pr.x);
            pr.vx += (Math.cos(a) * 520 - pr.vx) * Math.min(1, dt * 8);
            pr.vy += (Math.sin(a) * 520 - pr.vy) * Math.min(1, dt * 8);
          } else if (pr.kind === 'bee') {
            // Homing + retarget nearest nếu target chết
            if (!pr.target || pr.target.hp <= 0) {
              pr.target = run.enemies.length ? run.enemies.reduce((b, e) => dist(pr.x, pr.y, e.x, e.y) < dist(pr.x, pr.y, b.x, b.y) ? e : b, run.enemies[0]) : null;
            }
            if (pr.target) {
              const a = Math.atan2(pr.target.y - pr.y, pr.target.x - pr.x);
              pr.vx += (Math.cos(a) * 420 - pr.vx) * Math.min(1, dt * 6);
              pr.vy += (Math.sin(a) * 420 - pr.vy) * Math.min(1, dt * 6);
            }
          } else if (pr.kind === 'banhmi' && pr.life < pr.maxLife * 0.52) {
            const a = Math.atan2(p.y - pr.y, p.x - pr.x);
            pr.vx = Math.cos(a) * 520;
            pr.vy = Math.sin(a) * 520;
          } else if (pr.kind === 'rocket' && pr.target && pr.target.hp > 0) {
            const a = Math.atan2(pr.target.y - pr.y, pr.target.x - pr.x);
            pr.vx += (Math.cos(a) * 420 - pr.vx) * Math.min(1, dt * 4);
            pr.vy += (Math.sin(a) * 420 - pr.vy) * Math.min(1, dt * 4);
            if (Math.random() < 0.4) addParticles(pr.x, pr.y, 1, '#fb923c', 10, 40, 3, 0.3);
          } else if ((pr.kind === 'wrench' || pr.kind === 'saw' || pr.kind === 'boomerang') && pr.life < pr.maxLife * 0.52) {
            const a = Math.atan2(p.y - pr.y, p.x - pr.x);
            pr.vx = Math.cos(a) * 480;
            pr.vy = Math.sin(a) * 480;
          }

          pr.x += pr.vx * dt;
          pr.y += pr.vy * dt;

          if (pr.kind === 'parcel') {
            if (pr.life <= 0) {
              sound.playBoom();
              addShake(6);
              run.waves.push({ x: pr.x, y: pr.y, r: 14, maxR: pr.r, color: '#f97316', life: 0.3, maxLife: 0.3 });
              addParticles(pr.x, pr.y, 16, '#fb923c', 50, 200, 4, 0.45);
              run.enemies.forEach(e => {
                if (dist(pr.x, pr.y, e.x, e.y) <= pr.r + e.radius) hitEnemy(e, pr.dmg);
              });
              run.projectiles.splice(i, 1);
            }
            continue;
          }

          let remove = pr.life <= 0;
          for (const e of run.enemies) {
            if (e.hp <= 0) continue;
            if (dist(pr.x, pr.y, e.x, e.y) <= pr.r + e.radius) {
              const fromAng = Math.atan2(pr.vy, pr.vx);
              if (pr.kind === 'boba') {
                sound.playBoba();
                run.puddles.push({
                  x: pr.x, y: pr.y, r: (56 + pr.lvl * 12) * getAreaMult(),
                  dps: 16 + pr.lvl * 10, slow: 0.45, life: 3.8 + pr.lvl * 0.4, maxLife: 4.5, tick: 0
                });
                addParticles(pr.x, pr.y, 8, '#78350f', 30, 110, 3, 0.35);
                remove = true;
                break;
              } else if (pr.kind === 'coffee') {
                hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                remove = true;
                break;
              } else if (pr.kind === 'nail') {
                hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                remove = true;
                break;
              } else if (pr.kind === 'bullet9') {
                hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                pr.pierce = (pr.pierce || 0) - 1;
                if (pr.pierce <= 0) { remove = true; break; }
              } else if (pr.kind === 'bee') {
                hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                // AoE nổ nhỏ khi ong chạm
                run.waves.push({ x: pr.x, y: pr.y, r: 8, maxR: 60, color: '#fbbf24', life: 0.25, maxLife: 0.25 });
                run.enemies.forEach(o => { if (o !== e && dist(pr.x, pr.y, o.x, o.y) < 60) hitEnemy(o, pr.dmg * 0.4); });
                remove = true;
                break;
              } else if (pr.kind === 'plasma') {
                hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                run.waves.push({ x: pr.x, y: pr.y, r: 10, maxR: pr.aoe, color: '#38bdf8', life: 0.3, maxLife: 0.3 });
                run.enemies.forEach(o => { if (o !== e && dist(pr.x, pr.y, o.x, o.y) < pr.aoe) hitEnemy(o, pr.dmg * 0.5); });
                addParticles(pr.x, pr.y, 10, '#38bdf8', 40, 160, 4, 0.4);
                remove = true;
                break;
              } else if (pr.kind === 'rocket') {
                hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                run.waves.push({ x: pr.x, y: pr.y, r: 12, maxR: pr.aoe, color: '#f97316', life: 0.35, maxLife: 0.35 });
                run.enemies.forEach(o => { if (o !== e && dist(pr.x, pr.y, o.x, o.y) < pr.aoe) hitEnemy(o, pr.dmg * 0.6); });
                addShake(7); addParticles(pr.x, pr.y, 14, '#f97316', 50, 200, 5, 0.5);
                sound.playBoom();
                remove = true;
                break;
              } else if (pr.kind === 'spear') {
                hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                pr.pierce = (pr.pierce || 0) - 1;
                if (pr.pierce <= 0) { remove = true; break; }
              } else if (pr.kind === 'boomerang') {
                if (!pr.hitSet.has(e)) {
                  pr.hitSet.add(e);
                  hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                }
              } else if (pr.kind === 'wrench') {
                if (!pr.hitSet.has(e)) {
                  pr.hitSet.add(e);
                  hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                }
              } else if (pr.kind === 'saw' && e !== pr.lastHit) {
                hitEnemy(e, pr.dmg, 0, 0, 0, fromAng);
                pr.lastHit = e;
                pr.bounces--;
                if (pr.bounces <= 0) { remove = true; break; }
                const next = run.enemies.find(o => o !== e && o.hp > 0 && dist(e.x, e.y, o.x, o.y) < 360);
                if (next) {
                  const a = Math.atan2(next.y - pr.y, next.x - pr.x);
                  pr.vx = Math.cos(a) * 540;
                  pr.vy = Math.sin(a) * 540;
                } else {
                  remove = true;
                }
                break;
              }
            }
          }
          if (remove) run.projectiles.splice(i, 1);
        }

        // --- Boba Puddles ---
        for (let i = run.puddles.length - 1; i >= 0; i--) {
          const pd = run.puddles[i];
          pd.life -= dt;
          pd.tick -= dt;
          const doDmg = pd.tick <= 0;
          if (doDmg) pd.tick = 0.35;
          run.enemies.forEach(e => {
            if (dist(pd.x, pd.y, e.x, e.y) <= pd.r + e.radius * 0.5) {
              e.slow = Math.max(e.slow, 0.3);
              if (doDmg) hitEnemy(e, pd.dps * 0.35);
            }
          });
          if (pd.life <= 0) run.puddles.splice(i, 1);
        }

        // --- Enemy Bullets ---
        for (let i = run.enemyBullets.length - 1; i >= 0; i--) {
          const b = run.enemyBullets[i];
          b.life -= dt;
          const warpSlow = run.player.buffTimeWarp > 0 ? 0.3 : 1;
          if (b.kind === 'ring') {
            b.r += b.speed * dt * warpSlow;
            const d = dist(p.x, p.y, b.x, b.y);
            if (Math.abs(d - b.r) < p.radius + 6) hurtPlayer(b.dmg);
          } else {
            b.x += b.vx * dt * warpSlow;
            b.y += b.vy * dt * warpSlow;
            if (dist(p.x, p.y, b.x, b.y) <= b.r + p.radius) {
              hurtPlayer(b.dmg);
              if (b.kind === 'water') p.inSlow = true;
              b.life = 0;
            }
          }
          if (b.life <= 0) run.enemyBullets.splice(i, 1);
        }

        // --- Enemies & Boss AI ---
        for (let i = run.enemies.length - 1; i >= 0; i--) {
          const e = run.enemies[i];
          if (e.hp <= 0) { run.enemies.splice(i, 1); continue; }
          if (e.flash > 0) e.flash -= dt;
          if (e.slow > 0) e.slow -= dt;
          if (e.shieldT > 0) e.shieldT -= dt;

          const sMult = e.slow > 0 ? 0.55 : (run.player.buffTimeWarp > 0 ? 0.3 : 1.0);
          if (e.stun > 0) {
            e.stun -= dt;
          } else {
            const ang = Math.atan2(p.y - e.y, p.x - e.x);
            const d = dist(e.x, e.y, p.x, p.y);

            if (e.isBoss) {
              updateBossAI(e, dt, ang, d, sMult);
            } else if (e.type === 'ebike') {
              e.aiTimer -= dt;
              if (e.aiState === 'chase') {
                e.vx = Math.cos(ang) * e.speed * sMult;
                e.vy = Math.sin(ang) * e.speed * sMult;
                if (e.aiTimer <= 0 && d < 350) {
                  e.aiState = 'warn'; e.aiTimer = 0.55; e.dx = Math.cos(ang); e.dy = Math.sin(ang); e.vx = 0; e.vy = 0;
                }
              } else if (e.aiState === 'warn') {
                if (e.aiTimer <= 0) { e.aiState = 'dash'; e.aiTimer = 0.6; }
              } else {
                e.vx = e.dx * e.speed * 2.5 * sMult;
                e.vy = e.dy * e.speed * 2.5 * sMult;
                if (e.aiTimer <= 0) { e.aiState = 'chase'; e.aiTimer = rand(1.6, 2.8); }
              }
            } else if (e.type === 'ninja') {
              e.aiTimer -= dt;
              if (e.aiTimer <= 0) {
                e.aiTimer = rand(0.8, 1.5);
                const snap = ang + (Math.random() < 0.5 ? 1 : -1) * 1.15;
                e.dx = Math.cos(snap); e.dy = Math.sin(snap);
              }
              e.vx = (Math.cos(ang) * 0.55 + e.dx * 0.65) * e.speed * sMult;
              e.vy = (Math.sin(ang) * 0.55 + e.dy * 0.65) * e.speed * sMult;
            } else if (e.type === 'drone') {
              const dir = d < 220 ? -0.6 : (d > 280 ? 1 : 0);
              e.vx = Math.cos(ang) * e.speed * dir * sMult;
              e.vy = Math.sin(ang) * e.speed * dir * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 460) {
                e.aiTimer = 2.4;
                run.enemyBullets.push({ kind: 'bomb', x: e.x, y: e.y, vx: Math.cos(ang) * 230, vy: Math.sin(ang) * 230, r: 9, dmg: e.damage, life: 2.5 });
              }
            } else if (e.type === 'watertruck') {
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 400) {
                e.aiTimer = 2.8;
                run.enemyBullets.push({ kind: 'water', x: e.x, y: e.y, vx: Math.cos(ang) * 260, vy: Math.sin(ang) * 260, r: 10, dmg: e.damage, life: 2.0 });
              }
            } else if (e.type === 'oiltruck') {
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0) {
                e.aiTimer = 3.2;
                spawnRoadHazard('oil', e.x, e.y);
              }
            } else if (e.type === 'police') {
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 360) {
                e.aiTimer = 3.2;
                run.enemyBullets.push({ kind: 'ring', x: e.x, y: e.y, r: 20, speed: 155, dmg: e.damage, life: 1.5 });
              }
            } else if (e.type === 'crane') {
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 520) {
                e.aiTimer = 3.6;
                spawnRoadHazard('meteor', run.player.x + rand(-40, 40), run.player.y + rand(-40, 40));
              }
            } else if (e.type === 'welder') {
              const dir2 = d < 200 ? -0.4 : (d > 330 ? 1 : 0);
              e.vx = Math.cos(ang) * e.speed * dir2 * sMult;
              e.vy = Math.sin(ang) * e.speed * dir2 * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 430) {
                e.aiTimer = 1.8;
                run.enemyBullets.push({ kind: 'flame', x: e.x, y: e.y, vx: Math.cos(ang) * 200, vy: Math.sin(ang) * 200, r: 12, dmg: e.damage, life: 1.6 });
              }
            } else if (e.type === 'minecart') {
              e.vx = Math.cos(ang) * e.speed * sMult * 1.15;
              e.vy = Math.sin(ang) * e.speed * sMult * 1.15;
            } else if (e.type === 'swat') {
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 380) { e.aiTimer = 6; e.shieldT = 2; run.waves.push({ x: e.x, y: e.y, r: 10, maxR: 60, color: '#60a5fa', life: 0.3, maxLife: 0.3 }); }
            } else if (e.type === 'heli') {
              const dir3 = d < 240 ? -0.5 : (d > 330 ? 1 : 0);
              e.vx = Math.cos(ang) * e.speed * dir3 * sMult;
              e.vy = Math.sin(ang) * e.speed * dir3 * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 460) {
                e.aiTimer = 2.6;
                // Shoot at predicted player position
                const px = run.player.x + run.player.vx * 0.5, py = run.player.y + run.player.vy * 0.5;
                const a2 = Math.atan2(py - e.y, px - e.x);
                run.enemyBullets.push({ kind: 'spot', x: e.x, y: e.y, vx: Math.cos(a2) * 290, vy: Math.sin(a2) * 290, r: 10, dmg: e.damage, life: 2.2 });
              }
            } else if (e.type === 'tank') {
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 520) {
                e.aiTimer = 3.4;
                spawnRoadHazard('meteor', run.player.x + rand(-60, 60), run.player.y + rand(-60, 60));
                sound.playBoom();
              }
            } else if (e.type === 'ghost_thief') {
              e.aiTimer -= dt;
              if (e.aiState === 'chase') {
                e.ghostAlpha = 1;
                if (e.aiTimer <= 0) { e.aiState = 'stealth'; e.aiTimer = 2; }
                e.vx = Math.cos(ang) * e.speed * sMult * 0.7;
                e.vy = Math.sin(ang) * e.speed * sMult * 0.7;
              } else {
                e.ghostAlpha = 0.15; // vô hình
                if (e.aiTimer <= 0) {
                  e.aiState = 'chase'; e.aiTimer = rand(2.5, 4);
                  // Ambush: teleport behind player
                  e.x = clamp(run.player.x - Math.cos(run.player.angle) * 120, 60, WORLD_SIZE - 60);
                  e.y = clamp(run.player.y - Math.sin(run.player.angle) * 120, 60, WORLD_SIZE - 60);
                  addParticles(e.x, e.y, 8, '#a78bfa', 30, 100, 3, 0.3);
                }
                e.vx = 0; e.vy = 0;
              }
            } else if (e.type === 'warlord') {
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
              // Damage scales with number of nearby minions
              const minions = run.enemies.filter(o => o !== e && !o.isBoss && dist(e.x, e.y, o.x, o.y) < 200).length;
              e.rageDmg = Math.round(e.damage * (1 + minions * 0.15));
            } else if (e.type === 'sniper') {
              // Giữ khoảng cách xa, bắn tỉa
              const dir4 = d < 420 ? -1 : (d > 560 ? 1 : 0);
              e.vx = Math.cos(ang) * e.speed * dir4 * sMult;
              e.vy = Math.sin(ang) * e.speed * dir4 * sMult;
              e.aiTimer -= dt;
              if (e.aiTimer <= 0 && d < 700) {
                e.aiTimer = 2.4;
                const a2 = Math.atan2(p.y - e.y, p.x - e.x);
                run.enemyBullets.push({ kind: 'snipe', x: e.x, y: e.y, vx: Math.cos(a2) * 700, vy: Math.sin(a2) * 700, r: 6, dmg: e.damage, life: 1.4 });
                run.beams.push({ x1: e.x, y1: e.y, x2: e.x + Math.cos(a2) * 700, y2: e.y + Math.sin(a2) * 700, w: 3, color: '#f43f5e', life: 0.3, maxLife: 0.3 });
                sound.playLaser();
              }
            } else if (e.type === 'bomb_truck') {
              // Lao thẳng vào người chơi, nổ khi gần
              e.vx = Math.cos(ang) * e.speed * 1.4 * sMult;
              e.vy = Math.sin(ang) * e.speed * 1.4 * sMult;
              if (d < 70 && !e.exploded) {
                e.exploded = true;
                e.hp = 0;
                run.waves.push({ x: e.x, y: e.y, r: 16, maxR: 150, color: '#f97316', life: 0.4, maxLife: 0.4 });
                addShake(12);
                sound.playBoom();
                if (dist(p.x, p.y, e.x, e.y) < 150) hurtPlayer(Math.round(e.damage * 1.4));
                addParticles(e.x, e.y, 22, '#f97316', 60, 220, 5, 0.55);
              }
            } else if (e.type === 'shield_brute') {
              // Chậm nhưng khiên chặn đạn từ phía trước
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
              e.facing = ang;
            } else {
              e.vx = Math.cos(ang) * e.speed * sMult;
              e.vy = Math.sin(ang) * e.speed * sMult;
            }

            e.x = clamp(e.x + e.vx * dt, 30, WORLD_SIZE - 30);
            e.y = clamp(e.y + e.vy * dt, 30, WORLD_SIZE - 30);
          }

          if (dist(e.x, e.y, p.x, p.y) <= e.radius + p.radius - 3) {
            hurtPlayer(e.rageDmg || e.damage);
            // Warlord: nổ vùng khi chạm
            if (e.type === 'warlord') {
              run.waves.push({ x: e.x, y: e.y, r: 14, maxR: 90, color: '#84cc16', life: 0.3, maxLife: 0.3 });
              if (dist(p.x, p.y, e.x, e.y) < 90) hurtPlayer(e.damage * 0.6);
            }
          }
        }

        // --- Pickups ---
        const magR = getMagnetRadius();
        for (let i = run.pickups.length - 1; i >= 0; i--) {
          const pk = run.pickups[i];
          pk.bob += dt * 4;
          const d = dist(p.x, p.y, pk.x, pk.y);
          if ((pk.type === 'star' || pk.type === 'gold') && (d < magR || pk.mag)) {
            pk.mag = true;
            const a = Math.atan2(p.y - pk.y, p.x - pk.x);
            pk.x += Math.cos(a) * 480 * dt;
            pk.y += Math.sin(a) * 480 * dt;
          }
          if (d <= p.radius + 18) {
            if (pk.type === 'star') {
              sound.playCoin();
              gainXp(pk.val);
            } else if (pk.type === 'gold') {
              const gAmt = Math.round(pk.val * run.meta.goldMult * (1 + (run.items.p_rating || 0) * 0.15) * (run.fever ? 1.5 : 1) * (run.warGoldMult || 1) * (p.buffX2 > 0 ? 2 : 1));
              run.goldEarned += gAmt;
              sound.playCoin();
            } else if (pk.type === 'gem') {
              run.gemsEarned += pk.val;
              sound.playAchievement();
              addFloatText(p.x, p.y - 28, `+${pk.val} 💎`, '#7dd3fc', 16);
            } else if (pk.type === 'banhmi') {
              const h = Math.round(p.maxHp * 0.35);
              p.hp = Math.min(p.maxHp, p.hp + h);
              sound.playCoin();
              addFloatText(p.x, p.y - 26, `🥖 +${h} HP`, '#4ade80', 15);
            } else if (pk.type === 'magnet') {
              sound.playAchievement();
              run.pickups.forEach(o => { if (o.type === 'star' || o.type === 'gold') o.mag = true; });
              addFloatText(p.x, p.y - 26, '🧲 HÚT TẤT CẢ!', '#38bdf8', 15);
            } else if (pk.type === 'chest') {
              // Update 7: chest tiers
              const tier = pk.val || 'rare';
              const tierCfg = {
                rare:     { gold: 60, gems: 1, col: '#38bdf8', label: 'RƯỚNG RARE' },
                super:    { gold: 130, gems: 3, col: '#a855f7', label: 'RƯỚNG SUPER RARE' },
                mythic:   { gold: 260, gems: 6, col: '#f97316', label: 'RƯỚNG MYTHIC' },
                ultimate: { gold: 500, gems: 12, col: '#ec4899', label: 'RƯỚNG ULTIMATE' }
              }[tier] || { gold: 60, gems: 1, col: '#38bdf8', label: 'RƯỚNG RARE' };
              const bonusG = Math.round(tierCfg.gold * run.ch.goldMult);
              run.goldEarned += bonusG;
              run.gemsEarned += tierCfg.gems;
              if (tier === 'mythic' || tier === 'ultimate') save.stats.legendaryChests = (save.stats.legendaryChests || 0) + 1;
              sound.playLevelUp();
              showToast(`🎁 ${tierCfg.label}: +${bonusG} 🪙 & +${tierCfg.gems} 💎 + NÂNG CẤP MIỄN PHÍ!`, tierCfg.col, 3000);
              run.pickups.splice(i, 1);
              openLevelUp();
              return;
            }
            run.pickups.splice(i, 1);
          }
        }

        // --- Visual FX Decay ---
        for (let i = run.waves.length - 1; i >= 0; i--) {
          const w = run.waves[i]; w.life -= dt;
          w.r = 16 + (w.maxR - 16) * (1 - w.life / w.maxLife);
          if (w.life <= 0) run.waves.splice(i, 1);
        }
        for (let i = run.beams.length - 1; i >= 0; i--) {
          run.beams[i].life -= dt; if (run.beams[i].life <= 0) run.beams.splice(i, 1);
        }
        for (let i = run.lightnings.length - 1; i >= 0; i--) {
          run.lightnings[i].life -= dt; if (run.lightnings[i].life <= 0) run.lightnings.splice(i, 1);
        }
        for (let i = run.ghosts.length - 1; i >= 0; i--) {
          run.ghosts[i].life -= dt; if (run.ghosts[i].life <= 0) run.ghosts.splice(i, 1);
        }
        for (let i = run.particles.length - 1; i >= 0; i--) {
          const pt = run.particles[i]; pt.life -= dt;
          pt.x += pt.vx * dt; pt.y += pt.vy * dt;
          pt.vx *= Math.pow(0.08, dt); pt.vy *= Math.pow(0.08, dt);
          if (pt.life <= 0) run.particles.splice(i, 1);
        }
        for (let i = run.texts.length - 1; i >= 0; i--) {
          const t = run.texts[i]; t.life -= dt; t.y += t.vy * dt;
          if (t.life <= 0) run.texts.splice(i, 1);
        }

        updateMissionBestsSafe();
        updateHud();
      }

      function updateBossAI(e, dt, ang, d, sMult) {
        e.angle = ang;
        e.skillCd -= dt;

        if (e.phaseTimer > 0) {
          e.phaseTimer -= dt;
          e.vx = e.dx * e.speed * 2.5 * sMult;
          e.vy = e.dy * e.speed * 2.5 * sMult;
          return;
        }

        e.vx = Math.cos(ang) * e.speed * sMult;
        e.vy = Math.sin(ang) * e.speed * sMult;

        if (e.skillCd <= 0) {
          if (e.type === 'boss_bus') {
            e.skillCd = 3.4;
            e.phaseTimer = 0.85;
            e.dx = Math.cos(ang); e.dy = Math.sin(ang);
            sound.playHorn();
          } else if (e.type === 'boss_container') {
            e.skillCd = 3.0;
            for (let k = 0; k < 10; k++) {
              const a = (Math.PI * 2 * k) / 10;
              run.enemyBullets.push({ kind: 'bomb', x: e.x, y: e.y, vx: Math.cos(a) * 210, vy: Math.sin(a) * 210, r: 10, dmg: e.damage * 0.7, life: 2.6 });
            }
          } else if (e.type === 'boss_metro') {
            e.skillCd = 3.2;
            e.phaseTimer = 0.7;
            e.dx = Math.cos(ang); e.dy = Math.sin(ang);
            run.beams.push({ x1: e.x, y1: e.y, x2: e.x + e.dx * 550, y2: e.y + e.dy * 550, w: 30, color: '#ef4444', life: 0.45, maxLife: 0.45 });
            sound.playLaser();
          } else if (e.type === 'boss_jam') {
            e.skillCd = 0.35;
            e.spiralAngle += 0.55;
            run.enemyBullets.push({
              kind: 'bomb', x: e.x, y: e.y,
              vx: Math.cos(e.spiralAngle) * 220, vy: Math.sin(e.spiralAngle) * 220,
              r: 9, dmg: e.damage * 0.65, life: 3.0
            });
          } else if (e.type === 'boss_bomber') {
            e.skillCd = 2.6;
            // Teleport near player & summon meteor parcel zones
            const ta = Math.random() * Math.PI * 2;
            e.x = clamp(run.player.x + Math.cos(ta) * 290, 80, WORLD_SIZE - 80);
            e.y = clamp(run.player.y + Math.sin(ta) * 290, 80, WORLD_SIZE - 80);
            addParticles(e.x, e.y, 18, '#fbbf24', 50, 180, 4, 0.45);
            for (let m = 0; m < 4; m++) {
              spawnRoadHazard('meteor', run.player.x + rand(-190, 190), run.player.y + rand(-190, 190));
            }
          } else if (e.type === 'boss_crusher') {
            e.skillCd = 0.3;
            e.spiralAngle += 0.5;
            for (let k = 0; k < 2; k++) {
              const a2 = e.spiralAngle + k * Math.PI;
              run.enemyBullets.push({
                kind: 'bomb', x: e.x, y: e.y,
                vx: Math.cos(a2) * 235, vy: Math.sin(a2) * 235,
                r: 10, dmg: e.damage * 0.6, life: 2.8
              });
            }
          } else if (e.type === 'boss_prima') {
            e.skillCd = 2.2;
            for (let k = 0; k < 2; k++) spawnWaveEnemy();
            const sa = Math.atan2(run.player.y - e.y, run.player.x - e.x);
            run.beams.push({ x1: e.x, y1: e.y, x2: e.x + Math.cos(sa) * 700, y2: e.y + Math.sin(sa) * 700, w: 26, color: '#a855f7', life: 0.5, maxLife: 0.5 });
            sound.playLaser();
          } else if (e.type === 'boss_warlord') {
            e.skillCd = 2.8;
            // Summon gang minions xung quanh
            for (let k = 0; k < 4; k++) spawnWaveEnemy();
            // Sóng xung kích (shockwave ring)
            const minions = run.enemies.filter(o => o.isBoss).length;
            run.enemyBullets.push({ kind: 'ring', x: e.x, y: e.y, r: 30, speed: 190, dmg: e.damage * 0.7, life: 2.2 });
            sound.playBossSiren();
          } else if (e.type === 'boss_hydra') {
            e.skillCd = 1.6;
            // 3 đầu phóng 3 loại đạn: bomb / water / snipe
            const kinds = ['bomb', 'water', 'snipe'];
            for (let k = 0; k < 3; k++) {
              const a2 = ang + (k - 1) * 0.5;
              run.enemyBullets.push({ kind: kinds[k], x: e.x, y: e.y, vx: Math.cos(a2) * 250, vy: Math.sin(a2) * 250, r: 10, dmg: e.damage * 0.55, life: 2.6 });
            }
            // 2/3 máu: tách đầu rơm (2 bomb_truck)
            if (e.hp < e.maxHp * 0.66 && !e.splitHeads) {
              e.splitHeads = true;
              for (let k = 0; k < 2; k++) spawnWaveEnemy();
              showToast('🐍 HYDRA TÁCH ĐẦU RƠM!', '#059669', 2600);
            }
            sound.playBossSiren();
          }
        }
      }

      function onWaveCleared() {
        const w = run.wave;
        if (!run.waveDamageTaken) save.stats.flawlessWaves++;
        if (w > (save.bestWaves[run.ch.id] || 0)) save.bestWaves[run.ch.id] = w;
        if (w > save.stats.maxWave) save.stats.maxWave = w;

        // Wave clear reward + small heal
        const waveGold = Math.round((18 + w * 4) * run.ch.goldMult * run.meta.goldMult);
        run.goldEarned += waveGold;
        save.stats.totalGold = (save.stats.totalGold || 0) + waveGold;
        run.player.hp = Math.min(run.player.maxHp, run.player.hp + Math.round(run.player.maxHp * 0.14));

        // MISSION CHECK (Update 4): mark completed per-run
        MISSIONS.forEach(m => {
          if (!run.missionsDone) run.missionsDone = [];
          if (!run.missionsDone.includes(m.id)) {
            const target = missionTarget(m);
            const prog = getMissionProgress(m);
            if (target > 0 && prog >= target) {
              run.missionsDone.push(m.id);
              run.goldEarned += m.reward;
              run.gemsEarned += m.gems;
              save.stats.totalGold = (save.stats.totalGold || 0) + m.reward;
              save.stats.totalGemsEarned = (save.stats.totalGemsEarned || 0) + m.gems;
              sound.playAchievement();
              showToast(`🎯 MISSION XONG: ${m.name} → +${m.reward}🪙 +${m.gems}💎`, '#34d399', 3200);
            }
          }
        });

        // Unlock next Chapter at Wave 50!
        if (w === 50 && !run.wave50Shown) {
          run.wave50Shown = true;
          if (run.ch.id < 5 && save.unlockedChapters <= run.ch.id) {
            save.unlockedChapters = run.ch.id + 1;
            $('wave50Msg').textContent = `Tuyệt vời! Bạn đã chinh phục Wave 50 và MỞ KHÓA CHAPTER ${run.ch.id + 1}: ${CHAPTERS[run.ch.id].name}! Bạn muốn tiếp tục chinh phục Wave 100 hay về Menu ngay?`;
          } else {
            $('wave50Msg').textContent = `Bạn đã vượt qua Wave 50 một lần nữa! Tiếp tục tiến thẳng tới Wave 100 nhé?`;
          }
          checkAchievementToasts();
          persistSave();
          appMode = 'wave50';
          $('wave50Modal').classList.remove('hidden');
          return;
        }

        if (w >= run.maxWave) {
          finishRun(true);
          return;
        }

        checkAchievementToasts();
        persistSave();
        openRunShop();
      }

      function finishRun(victory) {
        appMode = 'end';
        $('levelUpModal').classList.add('hidden');
        save.gold += run.goldEarned;
        save.gems += run.gemsEarned;
        save.stats.totalGold = (save.stats.totalGold || 0) + run.goldEarned;
        save.stats.totalGemsEarned = (save.stats.totalGemsEarned || 0) + run.gemsEarned;
        save.stats.totalRuns = (save.stats.totalRuns || 0) + 1;
        save.stats.dmgDealtAll = (save.stats.dmgDealtAll || 0) + (run.dmgDealt || 0);
        save.stats.dmgTakenAll = (save.stats.dmgTakenAll || 0) + (run.dmgTaken || 0);
        if (victory) save.stats.victoryRuns = (save.stats.victoryRuns || 0) + 1;
        // Update 4: mission best snapshot
        if (run.missionBest) {
          if (!save.missionBest) save.missionBest = {};
          Object.keys(run.missionBest).forEach(k => { save.missionBest[k] = Math.max(save.missionBest[k] || 0, run.missionBest[k]); });
        }
        if (run.wave > (save.bestWaves[run.ch.id] || 0)) save.bestWaves[run.ch.id] = run.wave;
        if (run.wave > save.stats.maxWave) save.stats.maxWave = run.wave;
        checkAchievementToasts();
        persistSave();

        if (victory) {
          sound.playUlt();
          $('endBadge').textContent = '👑 CHINH PHỤC WAVE 100 👑';
          $('endBadge').style.background = 'rgba(251,191,36,0.22)';
          $('endBadge').style.color = '#fde68a';
          $('endTitle').textContent = 'HUYỀN THOẠI 5 SAO!';
          $('endTitle').style.color = '#fbbf24';
          $('endDesc').textContent = `Bạn đã hoàn thành toàn bộ 100 Wave tại ${run.ch.name}!`;
        } else {
          sound.playHit();
          $('endBadge').textContent = '💥 KẾT THÚC CA LÀM';
          $('endBadge').style.background = 'rgba(239,68,68,0.22)';
          $('endBadge').style.color = '#fca5a5';
          $('endTitle').textContent = 'XE HỎNG GIỮA ĐƯỜNG!';
          $('endTitle').style.color = '#f87171';
          $('endDesc').textContent = 'Toàn bộ Vàng & Đá Quý đã được lưu vào ví. Hãy nâng cấp xe trong Cửa Hàng để mạnh hơn!';
        }

        $('sumWave').textContent = `${run.wave} / 100`;
        $('sumGold').textContent = `+${run.goldEarned.toLocaleString('vi-VN')}`;
        $('sumGems').textContent = `+${run.gemsEarned}`;
        $('sumKills').textContent = run.kills;
        $('sumOrders').textContent = run.ordersDone;
        $('sumCombo').textContent = `x${run.maxCombo}`;
        $('sumDmg').textContent = (run.dmgDealt || 0).toLocaleString('vi-VN');
        $('sumDps').textContent = Math.round((run.dmgDealt || 0) / Math.max(1, run.elapsed)).toLocaleString('vi-VN');
        $('sumTaken').textContent = (run.dmgTaken || 0).toLocaleString('vi-VN');
        $('endModal').classList.remove('hidden');
      }

      /* =======================================================================
         15. HUD & MINIMAP UPDATES
         ======================================================================= */
      function renderWeaponsHud() {
        const strip = $('hudWeaponsStrip');
        strip.innerHTML = '';
        Object.keys(run.items).forEach(id => {
          const def = RUN_ITEMS[id];
          if (!def) return;
          const div = document.createElement('div');
          div.className = `w-slot ${def.type === 'passive' ? 'passive' : ''}`;
          div.title = `${def.name} (Lv.${run.items[id]})`;
          div.innerHTML = `${def.icon}<span class="w-lvl">${run.items[id]}</span>`;
          strip.appendChild(div);
        });
      }

      function updateHud() {
        const p = run.player;
        $('hudBikeLabel').textContent = `${run.meta.bike.icon} ${run.ch.name}`;
        $('hudLvl').textContent = `LV.${p.level}`;
        $('hudHpBar').style.width = `${clamp((p.hp / p.maxHp) * 100, 0, 100)}%`;
        $('hudHpTxt').textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
        $('hudXpBar').style.width = `${clamp((p.xp / p.xpNext) * 100, 0, 100)}%`;
        $('hudXpTxt').textContent = `${Math.floor(p.xp)} / ${p.xpNext} XP`;

        const rcLvl = run.items.raincoat || 0;
        $('hudShieldTxt').textContent = rcLvl > 0 ? (p.shieldReady ? '🧥 Khiên: Sẵn sàng' : `🧥 Hồi: ${p.shieldCd.toFixed(1)}s`) : '🛡️ Chưa có Áo Mưa';
        $('hudReviveTxt').textContent = p.revivesLeft > 0 ? `⛑️ x${p.revivesLeft}` : '';

        $('hudWaveTxt').textContent = `${run.warMode ? '⚔️ WAR! ' : ''}WAVE ${run.wave} / 100`;
        $('hudWaveTxt').style.color = run.warMode ? '#ef4444' : '#fbbf24';
        $('hudTimerTxt').textContent = fmtTime(run.elapsed);
        const wPct = clamp((run.waveKilled / Math.max(1, run.waveTotal)) * 100, 0, 100);
        $('hudWaveBar').style.width = `${wPct}%`;
        $('hudWaveSub').textContent = `Còn lại: ${Math.max(0, run.waveToSpawn + run.enemies.length)} quái`;

        $('hudGold').textContent = run.goldEarned.toLocaleString('vi-VN');
        $('hudGems').textContent = run.gemsEarned;
        $('hudKills').textContent = run.kills;
        const cc = $('hudComboChip');
        cc.textContent = run.fever ? `🔥 FEVER x${run.combo}` : `🔥 x${run.combo}`;
        cc.classList.toggle('fever', run.fever);

        // Dash & Ult Buttons
        $('dashCdOverlay').style.height = `${clamp((p.dashCd / p.dashMaxCd) * 100, 0, 100)}%`;
        $('ultCdOverlay').style.height = `${100 - clamp(p.ultCharge, 0, 100)}%`;
        $('ultPctTxt').textContent = p.ultCharge >= 100 ? 'READY [E]' : `${Math.floor(p.ultCharge)}% [E]`;
        $('btnUlt').classList.toggle('ready', p.ultCharge >= 100);
        $('btnUlt2').classList.toggle('ready', p.ult2Charge >= 100);
        $('ult2CdOverlay').style.height = `${100 - clamp(p.ult2Charge, 0, 100)}%`;
        $('ult2PctTxt').textContent = p.ult2Charge >= 100 ? 'BOMB! [Q]' : `${Math.floor(p.ult2Charge)}% [Q]`;

        // Boss Bar
        const boss = run.enemies.find(e => e.isBoss);
        if (boss) {
          $('bossBarWrap').classList.remove('hidden');
          $('bossNameTxt').textContent = boss.name;
          $('bossHpTxt').textContent = `${Math.ceil(boss.hp)} / ${boss.maxHp}`;
          $('bossHpBar').style.width = `${clamp((boss.hp / boss.maxHp) * 100, 0, 100)}%`;
        } else {
          $('bossBarWrap').classList.add('hidden');
        }

        drawMinimap();
      }

      function drawMinimap() {
        const w = mmCanvas.width, h = mmCanvas.height, sc = w / WORLD_SIZE;
        mmCtx.fillStyle = '#090e1a';
        mmCtx.fillRect(0, 0, w, h);
        mmCtx.strokeStyle = 'rgba(148,163,184,0.16)';
        for (let g = 0; g <= WORLD_SIZE; g += BLOCK_SIZE) {
          const p = g * sc;
          mmCtx.beginPath(); mmCtx.moveTo(p, 0); mmCtx.lineTo(p, h); mmCtx.stroke();
          mmCtx.beginPath(); mmCtx.moveTo(0, p); mmCtx.lineTo(w, p); mmCtx.stroke();
        }
        run.enemies.forEach(e => {
          mmCtx.fillStyle = e.isBoss ? '#ef4444' : (e.isElite ? '#fbbf24' : 'rgba(248,113,113,0.7)');
          mmCtx.beginPath(); mmCtx.arc(e.x * sc, e.y * sc, e.isBoss ? 4.2 : 1.6, 0, Math.PI * 2); mmCtx.fill();
        });
        if (run.delivery) {
          mmCtx.fillStyle = '#10b981';
          mmCtx.beginPath(); mmCtx.arc(run.delivery.x * sc, run.delivery.y * sc, 3.8, 0, Math.PI * 2); mmCtx.fill();
        }
        mmCtx.fillStyle = '#38bdf8';
        mmCtx.beginPath(); mmCtx.arc(run.player.x * sc, run.player.y * sc, 3.4, 0, Math.PI * 2); mmCtx.fill();
      }

      /* =======================================================================
         16. 2D CANVAS RENDERING (5 BIOME MAPS + ENTITIES + FX)
         ======================================================================= */
      function drawBiomeMap(ch, camX, camY) {
        const vw = canvas.width, vh = canvas.height;
        const sx0 = Math.floor((camX - vw / 2) / BLOCK_SIZE) * BLOCK_SIZE;
        const ex0 = camX + vw / 2 + BLOCK_SIZE;
        const sy0 = Math.floor((camY - vh / 2) / BLOCK_SIZE) * BLOCK_SIZE;
        const ey0 = camY + vh / 2 + BLOCK_SIZE;

        ctx.fillStyle = ch.bg;
        ctx.fillRect(camX - vw / 2 - 40, camY - vh / 2 - 40, vw + 80, vh + 80);

        const sw = BLOCK_SIZE - ROAD_W;
        for (let bx = sx0; bx <= ex0; bx += BLOCK_SIZE) {
          for (let by = sy0; by <= ey0; by += BLOCK_SIZE) {
            if (bx < -BLOCK_SIZE || by < -BLOCK_SIZE || bx > WORLD_SIZE + BLOCK_SIZE || by > WORLD_SIZE + BLOCK_SIZE) continue;

            // Road center dashed lines
            ctx.strokeStyle = ch.line;
            ctx.lineWidth = ch.id === 5 ? 4 : 3;
            ctx.setLineDash([22, 18]);
            ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + BLOCK_SIZE, by); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + BLOCK_SIZE); ctx.stroke();
            ctx.setLineDash([]);

            // Crosswalk for Chapter 1 & 3
            if (ch.id === 1 || ch.id === 3) {
              ctx.fillStyle = 'rgba(226,232,240,0.32)';
              for (let s = -ROAD_W / 2 + 18; s < ROAD_W / 2 - 12; s += 22) {
                ctx.fillRect(bx + s, by - ROAD_W / 2 - 14, 10, 22);
                ctx.fillRect(bx + s, by + ROAD_W / 2 - 8, 10, 22);
              }
            }

            // Sidewalk / Landmark blocks
            const lx = bx + ROAD_W / 2;
            const ly = by + ROAD_W / 2;
            ctx.fillStyle = ch.sidewalk;
            ctx.beginPath(); ctx.roundRect(lx, ly, sw, sw, 14); ctx.fill();
            ctx.strokeStyle = ch.id === 5 ? '#ec4899' : (ch.id === 4 ? '#facc15' : 'rgba(148,163,184,0.45)');
            ctx.lineWidth = ch.id === 4 || ch.id === 5 ? 3 : 2;
            ctx.stroke();

            // Biome landmarks
            if (ch.id === 1) {
              ctx.fillStyle = '#15803d';
              ctx.beginPath(); ctx.arc(lx + 18, ly + 18, 12, 0, Math.PI * 2); ctx.arc(lx + sw - 18, ly + sw - 18, 12, 0, Math.PI * 2); ctx.fill();
            } else if (ch.id === 2) {
              // Red lanterns in Saigon Alley
              ctx.fillStyle = '#ef4444';
              ctx.beginPath(); ctx.arc(lx + 18, ly + 18, 9, 0, Math.PI * 2); ctx.arc(lx + sw - 18, ly + 18, 9, 0, Math.PI * 2); ctx.fill();
            } else if (ch.id === 4) {
              // Industrial hazard stripes
              ctx.fillStyle = 'rgba(250,204,21,0.22)';
              ctx.fillRect(lx + 24, ly + 24, sw - 48, 18);
            } else if (ch.id === 5) {
              // Cyber neon grid inside block
              ctx.strokeStyle = 'rgba(56,189,248,0.35)';
              ctx.strokeRect(lx + 22, ly + 22, sw - 44, sw - 44);
            }
          }
        }

        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, WORLD_SIZE - 28, WORLD_SIZE - 28);
      }

      function renderMenuBackground(dt) {
        const vw = canvas.width, vh = canvas.height;
        ctx.fillStyle = '#0a1020';
        ctx.fillRect(0, 0, vw, vh);
        if (!save.settings.animations || save.settings.perfMode) return; // Perf mode: static background

        // Animated neon street grid
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
        ctx.lineWidth = 2;
        const step = 90;
        const off = (Date.now() * 0.04) % step;
        for (let x = -step; x < vw + step; x += step) {
          ctx.beginPath(); ctx.moveTo(x + off, 0); ctx.lineTo(x + off, vh); ctx.stroke();
        }
        for (let y = 0; y < vh; y += step) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(vw, y); ctx.stroke();
        }

        // Animated moving street lights / traffic streaks
        menuTraffic.forEach(t => {
          t.x += t.vx * dt;
          if (t.x > vw + 60) t.x = -60;
          if (t.x < -60) t.x = vw + 60;
          ctx.fillStyle = t.color;
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          ctx.roundRect(t.x, t.y % vh, t.size * 2.2, 6, 4);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      function renderRun() {
        const vw = canvas.width, vh = canvas.height;
        ctx.clearRect(0, 0, vw, vh);
        const sx = run.shake > 0 ? rand(-run.shake, run.shake) : 0;
        const sy = run.shake > 0 ? rand(-run.shake, run.shake) : 0;

        ctx.save();
        ctx.translate(vw / 2 - run.cam.x + sx, vh / 2 - run.cam.y + sy);

        // 1. Biome Map
        drawBiomeMap(run.ch, run.cam.x, run.cam.y);

        // 2. Road Hazards
        run.hazards.forEach(h => {
          ctx.save();
          if (h.kind === 'flood') {
            ctx.fillStyle = 'rgba(14,165,233,0.42)';
            ctx.strokeStyle = 'rgba(125,211,252,0.7)';
          } else if (h.kind === 'oil') {
            ctx.fillStyle = 'rgba(168,85,247,0.38)';
            ctx.strokeStyle = '#c084fc';
          } else if (h.kind === 'mine') {
            ctx.fillStyle = `rgba(239,68,68,${0.25 + Math.sin(Date.now() / 150) * 0.2})`;
            ctx.strokeStyle = '#ef4444';
          } else if (h.kind === 'cyber_laser') {
            ctx.fillStyle = 'rgba(236,72,153,0.32)';
            ctx.strokeStyle = '#f472b6';
          } else {
            // Meteor warning
            const prog = 1 - h.life / h.maxLife;
            ctx.fillStyle = `rgba(239,68,68,${0.18 + prog * 0.45})`;
            ctx.strokeStyle = '#ef4444';
          }
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(h.x, h.y, h.radius, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        });

        // 3. Boba Puddles
        run.puddles.forEach(pd => {
          ctx.fillStyle = 'rgba(120,53,15,0.62)';
          ctx.strokeStyle = 'rgba(245,158,11,0.75)';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(pd.x, pd.y, pd.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });

        // 4. Express Delivery Zone
        if (run.delivery) {
          const d = run.delivery;
          ctx.save();
          ctx.translate(d.x, d.y);
          ctx.fillStyle = 'rgba(16,185,129,0.22)';
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(0, 0, d.r + Math.sin(d.pulse) * 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (d.prog > 0) {
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.arc(0, 0, d.r + 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (d.prog / 0.7)); ctx.stroke();
          }
          ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('📦', 0, -4);
          ctx.font = 'bold 11px Be Vietnam Pro'; ctx.fillStyle = '#a7f3d0';
          ctx.fillText(`HỎA TỐC ${Math.ceil(d.timer)}s`, 0, 20);
          ctx.restore();
        }

        // 5. Pickups
        run.pickups.forEach(pk => {
          const yOff = Math.sin(pk.bob) * 3;
          ctx.font = pk.type === 'chest' ? '26px sans-serif' : '18px sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const ico = pk.type === 'star' ? '⭐' : pk.type === 'gold' ? '🪙' : pk.type === 'gem' ? '💎' : pk.type === 'banhmi' ? '🥖' : pk.type === 'magnet' ? '🧲' : pk.type === 'chest' ? (pk.val === 'ultimate' ? '🎁' : pk.val === 'mythic' ? '🎁' : pk.val === 'super' ? '🎁' : '📦') : '🎁';
          ctx.fillText(ico, pk.x, pk.y + yOff);
        });

        // 6. Phở Aura Ring
        const lPho = run.items.pho || 0;
        if (lPho > 0) {
          const r = (74 + lPho * 18) * getAreaMult();
          ctx.save();
          ctx.fillStyle = 'rgba(249,115,22,0.14)';
          ctx.strokeStyle = 'rgba(251,146,60,0.65)';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(run.player.x, run.player.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }

        // 7. Shockwaves, Beams, Lightnings
        run.waves.forEach(w => {
          ctx.save(); ctx.strokeStyle = w.color; ctx.globalAlpha = clamp(w.life / w.maxLife, 0, 1);
          ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        });
        run.beams.forEach(b => {
          ctx.save(); ctx.strokeStyle = b.color; ctx.globalAlpha = clamp(b.life / b.maxLife, 0, 1);
          ctx.lineWidth = b.w; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke(); ctx.restore();
        });
        run.lightnings.forEach(l => {
          ctx.save(); ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(l.x + rand(-16, 16), l.y - 220); ctx.lineTo(l.x + rand(-12, 12), l.y - 110); ctx.lineTo(l.x, l.y); ctx.stroke(); ctx.restore();
        });

        // 8. Dash Ghost Trail
        run.ghosts.forEach(g => {
          ctx.save(); ctx.globalAlpha = (g.life / g.maxLife) * 0.45;
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath(); ctx.arc(g.x, g.y, 16, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        });

        // 9. Allies & AI Drones
        run.allies.forEach(a => {
          ctx.fillStyle = a.cop ? 'rgba(56,189,248,0.28)' : 'rgba(16,185,129,0.28)';
          ctx.beginPath(); ctx.arc(a.x, a.y, 18, 0, Math.PI * 2); ctx.fill();
          ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(a.cop ? '🚔' : '🛵', a.x, a.y);
        });
        if ((run.items.w_drill || 0) > 0) {
          const lDr = run.items.w_drill;
          const dr = (95 + lDr * 9) * getAreaMult();
          const dx = run.player.x + Math.cos(run.drillAng || 0) * dr, dy = run.player.y + Math.sin(run.drillAng || 0) * dr;
          ctx.save(); ctx.translate(dx, dy); ctx.rotate(run.drillAng || 0);
          ctx.font = '26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('🛠️', 0, 0); ctx.restore();
        }
        if ((run.items.w_grinder || 0) > 0) {
          const lG = run.items.w_grinder;
          const gr = (100 + lG * 8) * getAreaMult();
          ctx.strokeStyle = 'rgba(132,204,22,0.7)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
          for (let k = 0; k < 2; k++) {
            const a = (run.grinderAng || 0) + k * Math.PI;
            ctx.beginPath(); ctx.moveTo(run.player.x, run.player.y); ctx.lineTo(run.player.x + Math.cos(a) * gr, run.player.y + Math.sin(a) * gr); ctx.stroke();
          }
        }
        // Update 5: Riot laser sweep point glow
        if ((run.items.w_riot || 0) > 0) {
          const lr = (130 + run.items.w_riot * 12) * getAreaMult();
          const rx = run.player.x + Math.cos(run.riotAng || 0) * lr, ry = run.player.y + Math.sin(run.riotAng || 0) * lr;
          ctx.fillStyle = 'rgba(239,68,68,0.35)';
          ctx.beginPath(); ctx.arc(rx, ry, 10, 0, Math.PI * 2); ctx.fill();
        }
        run.drones.forEach(d0 => {
          ctx.fillStyle = 'rgba(56,189,248,0.25)';
          ctx.beginPath(); ctx.arc(d0.x, d0.y, 15, 0, Math.PI * 2); ctx.fill();
          ctx.font = '19px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('🤖', d0.x, d0.y);
        });

        // 10. Enemies & Bosses
        run.enemies.forEach(e => {
          ctx.save(); ctx.translate(e.x, e.y);
          // Update 5: ghost thief transparency
          if (e.type === 'ghost_thief' && e.ghostAlpha < 1) ctx.globalAlpha = e.ghostAlpha;
          if (e.type === 'ebike' && e.aiState === 'warn') {
            ctx.strokeStyle = 'rgba(239,68,68,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(e.dx * 180, e.dy * 180); ctx.stroke(); ctx.setLineDash([]);
          }
          if (e.isElite) {
            ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(0, 0, e.radius + 5, 0, Math.PI * 2); ctx.stroke();
          }
          // Update 5: SWAT shield ring
          if (e.type === 'swat' && e.shieldT > 0) {
            ctx.strokeStyle = '#60a5fa'; ctx.fillStyle = 'rgba(96,165,250,0.2)'; ctx.lineWidth = 3.5;
            ctx.beginPath(); ctx.arc(0, 0, e.radius + 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          }
          ctx.fillStyle = e.flash > 0 ? '#ffffff' : e.color;
          ctx.beginPath(); ctx.arc(0, 0, e.radius, 0, Math.PI * 2); ctx.fill();
          ctx.font = `${e.isBoss ? 36 : 20}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(e.icon, 0, 1);

          if (!e.isBoss && e.hp < e.maxHp) {
            const bw = e.radius * 1.8;
            ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(-bw / 2, -e.radius - 9, bw, 4);
            ctx.fillStyle = '#ef4444'; ctx.fillRect(-bw / 2, -e.radius - 9, bw * clamp(e.hp / e.maxHp, 0, 1), 4);
          }
          ctx.restore();
        });

        // 11. Player Bike
        const p = run.player;
        ctx.save(); ctx.translate(p.x, p.y);
        if ((p.ultActive > 0 || run.fever) && !save.settings.perfMode) {
          ctx.strokeStyle = p.ultActive > 0 ? '#fbbf24' : '#f97316';
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(0, 0, p.radius + 11 + Math.sin(run.elapsed * 12) * 3, 0, Math.PI * 2); ctx.stroke();
        }
        if ((run.items.raincoat || 0) > 0 && p.shieldReady) {
          ctx.strokeStyle = '#c084fc'; ctx.fillStyle = 'rgba(168,85,247,0.16)'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(0, 0, p.radius + 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        if (p.invuln > 0 && Math.floor(run.elapsed * 18) % 2 === 0) ctx.globalAlpha = 0.45;
        ctx.fillStyle = run.meta.bike.color;
        ctx.beginPath(); ctx.arc(0, 0, p.radius, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.font = '22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        // Update 9: form icons
        if (p.tankForm > 0) ctx.fillText('🚜', 0, 1);
        else if (p.angelForm > 0) ctx.fillText('👼', 0, 1);
        else if (p.dragonForm > 0) ctx.fillText('🐉', 0, 1);
        else ctx.fillText(run.meta.bike.icon, 0, 1);
        ctx.restore();
        // Form auras
        if (p.angelForm > 0) {
          ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 4; ctx.globalAlpha = 0.5;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.radius + 20 + Math.sin(run.elapsed * 8) * 4, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
        }
        if (p.dragonForm > 0) {
          ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 3; ctx.globalAlpha = 0.4;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.radius + 26, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
        }
        // Update 8: sword & galaxy orb render
        if ((run.items.w_sword || 0) > 0) {
          const sr = (105 + run.items.w_sword * 9) * getAreaMult();
          ctx.font = '24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('⚔️', p.x + Math.cos(run.swordAng || 0) * sr, p.y + Math.sin(run.swordAng || 0) * sr);
        }
        if ((run.items.p_galaxy_orb || 0) > 0) {
          const gr = 120;
          ctx.font = '20px sans-serif'; ctx.fillText('🌌', p.x + Math.cos(run.galAng || 0) * gr, p.y + Math.sin(run.galAng || 0) * gr);
        }

        // 12. Projectiles & Enemy Bullets
        run.projectiles.forEach(pr => {
          ctx.save(); ctx.translate(pr.x, pr.y); if (pr.spin) ctx.rotate(pr.spin);
          ctx.font = '20px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const ico = pr.kind === 'boba' ? '🧋' : pr.kind === 'banhmi' ? '🥖' : pr.kind === 'coffee' ? '☕' : pr.kind === 'slipper' ? '🩴' : pr.kind === 'nail' ? '📌' : pr.kind === 'saw' ? '⚙️' : pr.kind === 'wrench' ? '🔧' : pr.kind === 'bee' ? '🐝' : pr.kind === 'bullet9' ? '🔴' : pr.kind === 'plasma' ? '🔵' : pr.kind === 'rocket' ? '🚀' : pr.kind === 'spear' ? '🔱' : pr.kind === 'boomerang' ? '🪃' : '💣';
          ctx.fillText(ico, 0, 0); ctx.restore();
        });
        run.enemyBullets.forEach(b => {
          ctx.save();
          if (b.kind === 'ring') {
            ctx.strokeStyle = '#4ade80'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke();
          } else {
            ctx.fillStyle = b.kind === 'water' ? '#38bdf8' : b.kind === 'flame' ? '#f97316' : b.kind === 'spot' ? '#facc15' : b.kind === 'snipe' ? '#f43f5e' : '#ef4444';
            ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        });

        // 13. Particles & Floating Damage Numbers
        run.particles.forEach(pt => {
          ctx.save(); ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
          ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        });
        run.texts.forEach(t => {
          ctx.save(); ctx.globalAlpha = clamp(t.life / t.maxLife, 0, 1);
          ctx.font = `800 ${t.size}px Be Vietnam Pro`; ctx.textAlign = 'center';
          ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.strokeText(t.txt, t.x, t.y);
          ctx.fillStyle = t.color; ctx.fillText(t.txt, t.x, t.y); ctx.restore();
        });

        ctx.restore();

        // 14. Screen-space Weather (Rain for Ch.3, Wind streaks for Ch.5, Lightning)
        if (save.settings.animations && !save.settings.perfMode) {
        if (run.ch.hazard === 'rain') {
          ctx.strokeStyle = 'rgba(186,230,253,0.42)'; ctx.lineWidth = 1.5;
          run.rainDrops.forEach(r => {
            r.y = (r.y + 14) % vh; r.x = (r.x - 3 + vw) % vw;
            ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x - 4, r.y + r.l); ctx.stroke();
          });
        }
        if (run.lightningAlpha > 0 && !save.settings.perfMode) {
          ctx.fillStyle = `rgba(255,255,255,${run.lightningAlpha})`;
          ctx.fillRect(0, 0, vw, vh);
        }
        }

        // 15. Offscreen Arrow to Express Delivery
        if (run.delivery) {
          const sxD = run.delivery.x - run.cam.x + vw / 2;
          const syD = run.delivery.y - run.cam.y + vh / 2;
          if (sxD < 30 || sxD > vw - 30 || syD < 30 || syD > vh - 30) {
            const ang = Math.atan2(run.delivery.y - p.y, run.delivery.x - p.x);
            const rr = Math.min(vw, vh) * 0.36;
            ctx.save(); ctx.translate(vw / 2 + Math.cos(ang) * rr, vh / 2 + Math.sin(ang) * rr); ctx.rotate(ang);
            ctx.fillStyle = '#10b981'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(-10, -9); ctx.lineTo(-6, 0); ctx.lineTo(-10, 9); ctx.closePath();
            ctx.fill(); ctx.stroke(); ctx.restore();
          }
        }
      }

      /* =======================================================================
         17. FLOW CONTROLS, INPUTS & BOOTSTRAP
         ======================================================================= */
      function startChapterRun(chId, hardMode = false) {
        sound.init();
        run = createRun(chId);
        run.hardMode = hardMode;
        if (hardMode) {
          // Hard: quái +80% HP, +35% dmg, thưởng vàng x1.8
          run.baseMeta.maxHp = Math.round(run.baseMeta.maxHp * 1.0);
          run.hardHpMult = 1.8;
          run.hardDmgMult = 1.35;
          run.warGoldMult = 1.8;
          showToast('☠️ HARD MODE! Quái x1.8 HP & x1.35 ST — Vàng x1.8!', '#ef4444', 4000);
        } else {
          run.hardHpMult = 1;
          run.hardDmgMult = 1;
          run.warGoldMult = 1;
        }
        appMode = 'playing';

        $('menuHub').classList.add('hidden');
        $('endModal').classList.add('hidden');
        $('pauseModal').classList.add('hidden');
        $('wave50Modal').classList.add('hidden');
        $('levelUpModal').classList.add('hidden');
        $('hud').classList.remove('hidden');

        renderWeaponsHud();
        $('btnHudMute').textContent = save.settings.sfx ? '🔊' : '🔇';
        startWave(1);
        updateHud();
      }

      function returnToHub(saveRunCurrency = false) {
        if (saveRunCurrency && run) {
          save.gold += run.goldEarned;
          save.gems += run.gemsEarned;
          save.stats.totalGold = (save.stats.totalGold || 0) + run.goldEarned;
          save.stats.totalGemsEarned = (save.stats.totalGemsEarned || 0) + run.gemsEarned;
          save.stats.totalRuns = (save.stats.totalRuns || 0) + 1;
          save.stats.dmgDealtAll = (save.stats.dmgDealtAll || 0) + (run.dmgDealt || 0);
          save.stats.dmgTakenAll = (save.stats.dmgTakenAll || 0) + (run.dmgTaken || 0);
          if (run.missionBest) {
            if (!save.missionBest) save.missionBest = {};
            Object.keys(run.missionBest).forEach(k => { save.missionBest[k] = Math.max(save.missionBest[k] || 0, run.missionBest[k]); });
          }
          persistSave();
        }
        appMode = 'menu';
        run = null;
        $('hud').classList.add('hidden');
        $('pauseModal').classList.add('hidden');
        $('endModal').classList.add('hidden');
        $('wave50Modal').classList.add('hidden');
        $('levelUpModal').classList.add('hidden');
        $('menuHub').classList.remove('hidden');
        renderHub();
      }

      // Navigation tabs
      document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          sound.init();
          activeHubTab = btn.dataset.tab;
          renderHub();
        });
      });

      $('btnToggleSfxTop').addEventListener('click', () => {
        save.settings.sfx = !save.settings.sfx; sound.init(); persistSave(); updateTopResources();
      });
      $('btnToggleBgmTop').addEventListener('click', () => {
        save.settings.bgm = !save.settings.bgm; sound.init(); persistSave(); updateTopResources();
      });
      $('btnHudMute').addEventListener('click', () => {
        save.settings.sfx = !save.settings.sfx; sound.init(); persistSave();
        $('btnHudMute').textContent = save.settings.sfx ? '🔊' : '🔇';
      });
      $('btnHudPause').addEventListener('click', () => {
        if (appMode === 'playing') { appMode = 'paused'; $('pauseModal').classList.remove('hidden'); }
        if (run) $('btnSpeedWave').textContent = `⚡ SPEED WAVE: ${run.speedWave || 1}x`;
      });
      $('btnResumeGame').addEventListener('click', () => {
        if (appMode === 'paused') { appMode = 'playing'; $('pauseModal').classList.add('hidden'); }
      });
      $('btnSpeedWave').addEventListener('click', () => {
        // Update 10: Speed Wave cycle 1x → 2x → 5x → 10x
        const cycle = [1, 2, 5, 10];
        const cur = run.speedWave || 1;
        const next = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        run.speedWave = next;
        $('btnSpeedWave').textContent = next === 1 ? '⚡ SPEED WAVE: 1x' : `⚡ SPEED WAVE: ${next}x`;
        if (next === 1) showToast('🐌 Speed Wave: Tốc độ thường (1x).', '#38bdf8');
        else showToast(`⚡ SPEED WAVE ${next}x! Quái spawn nhanh gấp ${next}!`, '#f97316');
      });
      $('btnRestartRun').addEventListener('click', () => { if (run) startChapterRun(run.ch.id); });
      $('btnQuitToHub').addEventListener('click', () => returnToHub(true));
      $('btnEndRetry').addEventListener('click', () => { if (run) startChapterRun(run.ch.id); });
      $('btnEndMenu').addEventListener('click', () => returnToHub(false));
      $('btnContinue100').addEventListener('click', () => {
        $('wave50Modal').classList.add('hidden');
        appMode = 'playing';
        startWave(51);
      });
      $('btnGoNextChapter').addEventListener('click', () => returnToHub(true));

      // Update 9: Collapse top bars (thu gọn để rộng màn hình)
      let topCollapsed = false;
      $('btnCollapseTop').addEventListener('click', () => {
        topCollapsed = !topCollapsed;
        $('topBar1').style.display = topCollapsed ? 'none' : 'flex';
        $('topBar2').style.display = topCollapsed ? 'none' : 'flex';
        $('btnCollapseTop').textContent = topCollapsed ? '⬇️' : '⬆️';
        $('btnCollapseTop').title = topCollapsed ? 'Mở rộng thanh trên' : 'Thu gọn thanh trên';
      });
      $('btnCollapseNav').addEventListener('click', () => {
        const nav = $('topBar2');
        const isHidden = nav.style.display === 'none';
        nav.style.display = isHidden ? 'flex' : 'none';
        $('btnCollapseNav').textContent = isHidden ? '☰' : '✖';
      });

      /* =======================================================================
         UPDATE 9: MINI GAME — ĐUA XE KIẾM TIỀN (ở menu)
         ======================================================================= */
      const mg = { canvas: null, ctx: null, running: false, score: 0, best: 0, x: 300, obstacles: [], coins: [], speed: 3, frame: 0, keysL: false, keysR: false };
      function mgInit() {
        if (mg.canvas) return;
        mg.canvas = $('mgCanvas');
        mg.ctx = mg.canvas.getContext('2d');
        mg.best = Number(localStorage.getItem('fta_mg_best') || 0);
        $('mgBest').textContent = mg.best;
        document.addEventListener('keydown', e => {
          if (e.code === 'ArrowLeft' || e.code === 'KeyA') mg.keysL = true;
          if (e.code === 'ArrowRight' || e.code === 'KeyD') mg.keysR = true;
          if (e.code === 'Space' && $('miniGameModal').classList.contains('hidden') === false) { e.preventDefault(); mgStart(); }
        });
        document.addEventListener('keyup', e => {
          if (e.code === 'ArrowLeft' || e.code === 'KeyA') mg.keysL = false;
          if (e.code === 'ArrowRight' || e.code === 'KeyD') mg.keysR = false;
        });
        mg.canvas.addEventListener('touchstart', e => {
          for (const t of e.changedTouches) {
            if (t.clientX < window.innerWidth / 2) mg.keysL = true; else mg.keysR = true;
          }
        }, { passive: true });
        mg.canvas.addEventListener('touchend', () => { mg.keysL = false; mg.keysR = false; }, { passive: true });
      }
      function mgStart() {
        mgInit();
        mg.running = true; mg.score = 0; mg.x = 300; mg.obstacles = []; mg.coins = []; mg.speed = 3; mg.frame = 0;
        $('btnMgStart').disabled = true; $('btnMgCashOut').disabled = true;
        mgLoop();
      }
      function mgLoop() {
        if (!mg.running) return;
        const c = mg.ctx, w = 640, h = 400;
        mg.frame++;
        mg.speed = 3 + mg.score * 0.02;
        // Move
        if (mg.keysL) mg.x -= 6;
        if (mg.keysR) mg.x += 6;
        mg.x = clamp(mg.x, 24, w - 24);
        // Spawn
        if (mg.frame % Math.max(18, 50 - Math.floor(mg.score / 50)) === 0) mg.obstacles.push({ x: rand(30, w - 30), y: -30, r: 16 });
        if (mg.frame % 24 === 0) mg.coins.push({ x: rand(30, w - 30), y: -20, r: 11 });
        // Update obstacles
        for (let i = mg.obstacles.length - 1; i >= 0; i--) {
          const o = mg.obstacles[i]; o.y += mg.speed;
          if (dist(o.x, o.y, mg.x, h - 60) < o.r + 20) { mgEnd(); return; }
          if (o.y > h + 30) mg.obstacles.splice(i, 1);
        }
        for (let i = mg.coins.length - 1; i >= 0; i--) {
          const cn = mg.coins[i]; cn.y += mg.speed;
          if (dist(cn.x, cn.y, mg.x, h - 60) < cn.r + 20) { mg.score += 5; sound.playCoin(); mg.coins.splice(i, 1); }
          else if (cn.y > h + 20) mg.coins.splice(i, 1);
        }
        // Draw
        c.fillStyle = '#0a1020'; c.fillRect(0, 0, w, h);
        c.strokeStyle = 'rgba(56,189,248,0.25)'; c.lineWidth = 2;
        for (let lane = 1; lane < 4; lane++) {
          c.setLineDash([18, 14]); c.beginPath(); c.moveTo(lane * 160, 0); c.lineTo(lane * 160, h); c.stroke(); c.setLineDash([]);
        }
        mg.obstacles.forEach(o => {
          c.font = '26px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🚧', o.x, o.y);
        });
        mg.coins.forEach(cn => {
          c.font = '22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🪙', cn.x, cn.y);
        });
        c.font = '34px sans-serif'; c.fillText('🛵', mg.x, h - 60);
        c.font = 'bold 20px Chakra Petch'; c.fillStyle = '#fbbf24'; c.textAlign = 'left'; c.fillText('🪙 ' + mg.score, 14, 30);
        $('mgScore').textContent = mg.score;
        requestAnimationFrame(mgLoop);
      }
      function mgEnd() {
        mg.running = false;
        sound.playHit(); addShake(0);
        if (mg.score > mg.best) { mg.best = mg.score; localStorage.setItem('fta_mg_best', mg.best); $('mgBest').textContent = mg.best; }
        $('btnMgStart').disabled = false;
        $('btnMgCashOut').disabled = mg.score <= 0;
        showToast(mg.score > 0 ? `🎮 Đua xong! ${mg.score} điểm — bấm LÃNH THƯỞNG!` : '🎮 Trúng chướng ngại! Chơi lại nhé!', '#fbbf24', 3000);
      }
      function mgCashOut() {
        const gold = mg.score * 2;
        if (gold <= 0) return;
        save.gold += gold;
        save.stats.totalGold = (save.stats.totalGold || 0) + gold;
        persistSave(); updateTopResources();
        sound.playLevelUp();
        showToast(`💰 LÃNH THƯỞNG: +${gold} VÀNG!`, '#fbbf24', 3200);
        $('btnMgCashOut').disabled = true;
        $('miniGameModal').classList.add('hidden');
      }
      $('btnMiniGame').addEventListener('click', () => { mgInit(); $('miniGameModal').classList.remove('hidden'); $('mgBest').textContent = mg.best; });
      $('btnMiniGameClose').addEventListener('click', () => { mg.running = false; $('miniGameModal').classList.add('hidden'); });
      $('btnMgStart').addEventListener('click', mgStart);
      $('btnMgCashOut').addEventListener('click', mgCashOut);

      $('btnFullscreen').addEventListener('click', () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen();
        }
      });
      document.addEventListener('fullscreenchange', () => {
        $('btnFullscreen').textContent = document.fullscreenElement ? '⛶' : '⛶';
        resize();
      });

      $('btnDash').addEventListener('click', triggerDash);
      $('btnUlt').addEventListener('click', triggerUltimate);
      $('btnUlt2').addEventListener('click', castUlt2);
      $('btnShopReroll').addEventListener('click', rerollShop);
      $('btnLuckySpin').addEventListener('click', tryLuckySpin);
      $('btnShopGo').addEventListener('click', closeRunShop);
      $('btnHudStats').addEventListener('click', openStatsPanel);
      $('btnStatsClose').addEventListener('click', () => $('statsModal').classList.add('hidden'));

      // Keyboard controls
      window.addEventListener('keydown', e => {
        keys[e.code] = true;
        if (e.code === 'Escape' || e.code === 'KeyP') {
          if (appMode === 'playing') { appMode = 'paused'; $('pauseModal').classList.remove('hidden'); }
          else if (appMode === 'paused') { appMode = 'playing'; $('pauseModal').classList.add('hidden'); }
        }
        if (appMode === 'playing') {
          if (['Space', 'ShiftLeft', 'ShiftRight', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
          if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') triggerDash();
          if (e.code === 'KeyE') triggerUltimate();
          if (e.code === 'KeyQ') castUlt2();
          if (e.code === 'KeyC') { openStatsPanel(); e.preventDefault(); }
          if (e.code === 'KeyF' && e.shiftKey) { document.documentElement.requestFullscreen().catch(() => {}); }
        }
        if (appMode === 'levelup') {
          if (e.code === 'Digit1' || e.code === 'Numpad1') pickUpgrade(0);
          if (e.code === 'Digit2' || e.code === 'Numpad2') pickUpgrade(1);
          if (e.code === 'Digit3' || e.code === 'Numpad3') pickUpgrade(2);
        }
      });
      window.addEventListener('keyup', e => { keys[e.code] = false; });

      // Touch Joystick
      const isTouchDevice = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      if (isTouchDevice) {
        $('joystickZone').style.display = 'block';
        document.body.classList.add('touch-mode');
        // Touch: tap anywhere on right half = dash (nhanh gọn, không cần nút nhỏ)
        const canvasEl = document.getElementById('gameCanvas');
        let touchDashCd = 0;
        canvasEl.addEventListener('touchstart', e => {
          if (appMode !== 'playing') return;
          for (const t of e.changedTouches) {
            if (t.clientX > window.innerWidth * 0.45 && t.clientY < window.innerHeight * 0.75) {
              const now = performance.now();
              if (now - touchDashCd > 350) { triggerDash(); touchDashCd = now; }
            }
          }
        }, { passive: true });
      }
      function updateJoy(touch) {
        const rect = $('joyBase').getBoundingClientRect();
        const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
        const maxR = rect.width / 2 - 14;
        let dx = touch.clientX - cx, dy = touch.clientY - cy;
        const d = Math.hypot(dx, dy);
        if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
        $('joyKnob').style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
        joy.dx = dx / maxR; joy.dy = dy / maxR;
      }
      $('joystickZone').addEventListener('touchstart', e => {
        e.preventDefault(); const t = e.changedTouches[0]; joy.active = true; joy.id = t.identifier; updateJoy(t);
      }, { passive: false });
      $('joystickZone').addEventListener('touchmove', e => {
        e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === joy.id) updateJoy(t);
      }, { passive: false });
      function endJoy() {
        joy.active = false; joy.dx = 0; joy.dy = 0; joy.id = null;
        $('joyKnob').style.transform = 'translate(-50%, -50%)';
      }
      $('joystickZone').addEventListener('touchend', endJoy);
      $('joystickZone').addEventListener('touchcancel', endJoy);

      function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      window.addEventListener('resize', resize);

      // Main Game Loop
      let lastTs = 0;
      function loop(ts) {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;

        if (appMode === 'menu') {
          renderMenuBackground(dt);
        } else {
          if (appMode === 'playing') updateRun(dt);
          if (run) renderRun();
        }
        requestAnimationFrame(loop);
      }

      window.onload = function () {
        window.__onloadRan = true;
        window.__initState = 'entering';
        resize();
        loadSave();
        if (save.settings.perfMode) document.body.classList.add('perf-mode');
        renderHub();
        requestAnimationFrame(loop);
        // Update 10: nếu đã đăng nhập trước đó, tải save từ cloud
        if (window.FTA_Account && window.FTA_Account.isLoggedIn()) {
          cloudPullIntoGame(true).then(ok => { if (ok) { renderHub(); showToast('☁️ Đã đồng bộ dữ liệu tài khoản!', '#10b981'); } });
        }
        window.__game = { get run() { return run; }, get appMode() { return appMode; }, startWave, openRunShop };
        window.__ws = { wsAdd, renderWeaponStuff, getRun: () => run, setRun: (r) => { run = r; }, clearWave: () => { if (run) { run.enemies = []; run.waveToSpawn = 0; } } };
        window.__initState = 'ready';
      };
    })();

