// SVG Sư tử Simba thiết kế hình học (Geometric/PIX style) theo Brand Guidelines
// Hỗ trợ 4 trạng thái cảm xúc: normal, thinking, happy, sad

const commonStyle = `width: 100%; height: 100%; max-width: 180px; display: block; margin: 0 auto; filter: drop-shadow(0 8px 16px rgba(0,0,0,0.1)); transition: all 0.3s ease;`;

export const SimbaSVGs = {
  normal: `
    <svg viewBox="0 0 200 200" style="${commonStyle}" xmlns="http://www.w3.org/2000/svg">
      <!-- Nền cam tròn -->
      <circle cx="100" cy="100" r="90" fill="#FF6B00" />
      
      <!-- Bờm sư tử hình học (Các tam giác góc cạnh) -->
      <polygon points="100,15 125,45 75,45" fill="#E65100" />
      <polygon points="185,100 155,75 155,125" fill="#E65100" />
      <polygon points="100,185 75,155 125,155" fill="#E65100" />
      <polygon points="15,100 45,125 45,75" fill="#E65100" />
      
      <polygon points="160,39 135,60 155,80" fill="#D84315" />
      <polygon points="160,161 155,120 135,140" fill="#D84315" />
      <polygon points="40,161 65,140 45,120" fill="#D84315" />
      <polygon points="40,39 45,80 65,60" fill="#D84315" />
      
      <!-- Khuôn mặt hình học (Ngũ giác/Lục giác cách điệu) -->
      <polygon points="100,45 155,75 155,135 100,170 45,135 45,75" fill="#FFE0B2" />
      
      <!-- Đôi tai hình học -->
      <polygon points="55,50 35,30 65,30" fill="#FFB74D" />
      <polygon points="145,50 135,30 165,30" fill="#FFB74D" />
      
      <!-- Trán/Họa tiết trên mặt -->
      <polygon points="100,45 115,70 85,70" fill="#FFB74D" />
      
      <!-- Mắt hình tròn đen logic -->
      <circle cx="75" cy="95" r="7" fill="#1E293B" />
      <circle cx="125" cy="95" r="7" fill="#1E293B" />
      
      <!-- Đốm sáng mắt -->
      <circle cx="77" cy="93" r="2.5" fill="#FFFFFF" />
      <circle cx="127" cy="93" r="2.5" fill="#FFFFFF" />
      
      <!-- Má hồng nhẹ thương hiệu -->
      <circle cx="62" cy="112" r="8" fill="#FFAB91" opacity="0.6" />
      <circle cx="138" cy="112" r="8" fill="#FFAB91" opacity="0.6" />
      
      <!-- Mũi tam giác ngược -->
      <polygon points="100,120 90,105 110,105" fill="#334155" />
      
      <!-- Miệng cười mỉm nhẹ -->
      <path d="M90,130 Q100,138 110,130" stroke="#334155" stroke-width="4" stroke-linecap="round" fill="none" />
    </svg>
  `,

  thinking: `
    <svg viewBox="0 0 200 200" style="${commonStyle}" xmlns="http://www.w3.org/2000/svg">
      <!-- Nền cam tròn -->
      <circle cx="100" cy="100" r="90" fill="#FF6B00" />
      
      <!-- Bờm sư tử hình học -->
      <polygon points="100,15 125,45 75,45" fill="#E65100" />
      <polygon points="185,100 155,75 155,125" fill="#E65100" />
      <polygon points="100,185 75,155 125,155" fill="#E65100" />
      <polygon points="15,100 45,125 45,75" fill="#E65100" />
      <polygon points="160,39 135,60 155,80" fill="#D84315" />
      <polygon points="160,161 155,120 135,140" fill="#D84315" />
      <polygon points="40,161 65,140 45,120" fill="#D84315" />
      <polygon points="40,39 45,80 65,60" fill="#D84315" />
      
      <!-- Khuôn mặt hơi nghiêng nhẹ -->
      <polygon points="98,47 152,73 154,133 102,170 48,137 46,77" fill="#FFE0B2" />
      
      <!-- Đôi tai -->
      <polygon points="53,52 31,34 61,32" fill="#FFB74D" />
      <polygon points="143,48 131,28 161,30" fill="#FFB74D" />
      
      <!-- Mắt suy nghĩ (Bên to bên nhỏ, lông mày nhíu) -->
      <!-- Lông mày -->
      <line x1="65" y1="83" x2="83" y2="87" stroke="#1E293B" stroke-width="4" stroke-linecap="round" />
      <line x1="117" y1="83" x2="135" y2="78" stroke="#1E293B" stroke-width="4" stroke-linecap="round" />
      
      <circle cx="75" cy="95" r="7" fill="#1E293B" />
      <!-- Mắt phải hơi nheo -->
      <path d="M117,98 Q125,90 133,98" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none" />
      
      <!-- Mũi -->
      <polygon points="100,120 90,105 110,105" fill="#334155" />
      
      <!-- Miệng hơi lệch suy nghĩ -->
      <path d="M92,133 Q102,127 108,135" stroke="#334155" stroke-width="4" stroke-linecap="round" fill="none" />
      
      <!-- Bóng đèn ý tưởng nhỏ bên cạnh tai -->
      <g transform="translate(145, 45) scale(0.75)">
        <path d="M10,20 Q10,10 20,10 Q30,10 30,20 Q30,26 25,29 L25,35 L15,35 L15,29 Q10,26 10,20 Z" fill="#FFEB3B" stroke="#1E293B" stroke-width="2" />
        <rect x="17" y="35" width="6" height="3" fill="#B0BEC5" stroke="#1E293B" stroke-width="1.5" />
        <line x1="20" y1="5" x2="20" y2="1" stroke="#FFEB3B" stroke-width="2" stroke-linecap="round" />
        <line x1="7" y1="12" x2="3" y2="10" stroke="#FFEB3B" stroke-width="2" stroke-linecap="round" />
        <line x1="33" y1="12" x2="37" y2="10" stroke="#FFEB3B" stroke-width="2" stroke-linecap="round" />
      </g>
    </svg>
  `,

  happy: `
    <svg viewBox="0 0 200 200" style="${commonStyle}" xmlns="http://www.w3.org/2000/svg">
      <!-- Nền cam tròn -->
      <circle cx="100" cy="100" r="90" fill="#FF6B00" />
      
      <!-- Bờm sư tử hình học -->
      <polygon points="100,15 125,45 75,45" fill="#E65100" />
      <polygon points="185,100 155,75 155,125" fill="#E65100" />
      <polygon points="100,185 75,155 125,155" fill="#E65100" />
      <polygon points="15,100 45,125 45,75" fill="#E65100" />
      <polygon points="160,39 135,60 155,80" fill="#D84315" />
      <polygon points="160,161 155,120 135,140" fill="#D84315" />
      <polygon points="40,161 65,140 45,120" fill="#D84315" />
      <polygon points="40,39 45,80 65,60" fill="#D84315" />
      
      <!-- Khuôn mặt -->
      <polygon points="100,45 155,75 155,135 100,170 45,135 45,75" fill="#FFE0B2" />
      
      <!-- Tai -->
      <polygon points="55,50 35,30 65,30" fill="#FFB74D" />
      <polygon points="145,50 135,30 165,30" fill="#FFB74D" />
      
      <!-- Mắt cười híp hình cung (^^) -->
      <path d="M63,98 Q73,88 83,98" stroke="#1E293B" stroke-width="5" stroke-linecap="round" fill="none" />
      <path d="M117,98 Q127,88 137,98" stroke="#1E293B" stroke-width="5" stroke-linecap="round" fill="none" />
      
      <!-- Má hồng siêu đậm hạnh phúc -->
      <circle cx="60" cy="115" r="10" fill="#FF7043" opacity="0.8" />
      <circle cx="140" cy="115" r="10" fill="#FF7043" opacity="0.8" />
      
      <!-- Mũi -->
      <polygon points="100,120 90,105 110,105" fill="#334155" />
      
      <!-- Miệng cười lớn, lưỡi hồng -->
      <path d="M85,128 Q100,150 115,128 Z" fill="#D84315" stroke="#334155" stroke-width="3" />
      <path d="M90,138 Q100,148 110,138" stroke="#FF8A80" stroke-width="6" stroke-linecap="round" fill="none" />
      
      <!-- Pháo hoa/Ngôi sao lấp lánh xung quanh -->
      <polygon points="30,50 33,55 38,55 34,58 36,63 30,60 24,63 26,58 22,55 27,55" fill="#FFD54F" />
      <polygon points="170,60 173,65 178,65 174,68 176,73 170,70 164,73 166,68 162,65 167,65" fill="#FFD54F" />
    </svg>
  `,

  sad: `
    <svg viewBox="0 0 200 200" style="${commonStyle}" xmlns="http://www.w3.org/2000/svg">
      <!-- Nền cam tròn -->
      <circle cx="100" cy="100" r="90" fill="#FF6B00" />
      
      <!-- Bờm sư tử hình học -->
      <polygon points="100,15 125,45 75,45" fill="#E65100" />
      <polygon points="185,100 155,75 155,125" fill="#E65100" />
      <polygon points="100,185 75,155 125,155" fill="#E65100" />
      <polygon points="15,100 45,125 45,75" fill="#E65100" />
      <polygon points="160,39 135,60 155,80" fill="#D84315" />
      <polygon points="160,161 155,120 135,140" fill="#D84315" />
      <polygon points="40,161 65,140 45,120" fill="#D84315" />
      <polygon points="40,39 45,80 65,60" fill="#D84315" />
      
      <!-- Khuôn mặt -->
      <polygon points="100,45 155,75 155,135 100,170 45,135 45,75" fill="#FFE0B2" />
      
      <!-- Tai -->
      <polygon points="55,50 35,30 65,30" fill="#FFB74D" />
      <polygon points="145,50 135,30 165,30" fill="#FFB74D" />
      
      <!-- Mắt cụp buồn bã thương cảm -->
      <path d="M63,90 Q73,100 83,90" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" fill="none" />
      <path d="M117,90 Q127,100 137,90" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" fill="none" />
      
      <!-- Má hồng nhẹ -->
      <circle cx="62" cy="112" r="8" fill="#FFAB91" opacity="0.4" />
      <circle cx="138" cy="112" r="8" fill="#FFAB91" opacity="0.4" />
      
      <!-- Mũi -->
      <polygon points="100,120 90,105 110,105" fill="#334155" />
      
      <!-- Miệng méo buồn bã (đường cong úp) -->
      <path d="M88,135 Q100,127 112,135" stroke="#334155" stroke-width="4" stroke-linecap="round" fill="none" />
      
      <!-- Giọt nước mắt nhỏ động viên -->
      <path d="M78,102 Q78,110 75,110 Q72,110 72,102 Q72,97 75,94 Q78,97 78,102 Z" fill="#29B6F6" opacity="0.8" />
    </svg>
  `
};
