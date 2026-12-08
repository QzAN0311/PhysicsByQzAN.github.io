// =========================================================
// Exercise Datasets for Chapters 4, 5, 6 & 7 (IPST)
// =========================================================

const EXERCISES_CH7 = [
  {
    id: 1,
    category: "projectile",
    topicLabel: "โพรเจกไทล์แนวระดับ (หาเวลาตก)",
    question: "ยิงลูกบอลออกไปในแนวระดับด้วยความเร็ว 15 เมตร/วินาที จากยอดหน้าผาสูง 20 เมตร ลูกบอลจะใช้เวลากี่วินาทีจึงจะตกถึงพื้นด้านล่าง (กำหนด g = 10 m/s²)",
    answer: 2,
    unit: "s",
    given: "u<sub>x</sub> = 15 m/s, u<sub>y</sub> = 0 (ยิงแนวระดับ), h = 20 m, g = 10 m/s²",
    formula: "s<sub>y</sub> = u<sub>y</sub>t + &frac12;gt<sup>2</sup> &rArr; h = &frac12;gt<sup>2</sup>",
    steps: [
      "แยกพิจารณาการเคลื่อนที่ในแนวดิ่ง ซึ่งความเร็วต้นในแนวดิ่งเป็นศูนย์ (u<sub>y</sub> = 0)",
      "แทนค่าลงในสมการแนวดิ่ง: 20 = &frac12; &times; 10 &times; t<sup>2</sup>",
      "20 = 5t<sup>2</sup> &rArr; t<sup>2</sup> = 4 &rArr; t = 2 s"
    ],
    finalAnswer: "2 วินาที (s)"
  },
  {
    id: 2,
    category: "projectile",
    topicLabel: "โพรเจกไทล์แนวระดับ (หาระยะตก)",
    question: "จากข้อที่ 1 เมื่อยิงลูกบอลในแนวระดับด้วยความเร็ว 15 เมตร/วินาที จากหน้าผาสูง 20 เมตร ลูกบอลจะตกห่างจากฐานหน้าผาในแนวราบกี่เมตร",
    answer: 30,
    unit: "m",
    given: "u<sub>x</sub> = 15 m/s (คงที่ตลอดการเคลื่อนที่), เวลาตกจากข้อ 1 คือ t = 2 s",
    formula: "s<sub>x</sub> = u<sub>x</sub> &middot; t",
    steps: [
      "ในแนวระดับไม่มีแรงกระทำ (ไม่คิดแรงต้านอากาศ) ความเร็วแนวระดับจึงคงที่เท่ากับ 15 m/s",
      "คำนวณระยะตกแนวราบ: s<sub>x</sub> = 15 &times; 2 = 30 m"
    ],
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:360px;">
        <svg viewBox="0 0 320 175" width="100%" height="155" aria-label="แผนภาพโพรเจกไทล์จากหน้าผา ข้อ 2">
          <rect x="20" y="45" width="60" height="105" fill="#cbd5e1" stroke="#334155" stroke-width="2" />
          <line x1="20" y1="150" x2="300" y2="150" stroke="#0f172a" stroke-width="3" />
          <path d="M 80 45 Q 190 45 255 150" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,4" />
          <circle cx="80" cy="45" r="5" fill="#dc2626" />
          <circle cx="255" cy="150" r="5" fill="#16a34a" />
          <text x="50" y="102" text-anchor="middle" font-size="11" font-weight="700">h=20 m</text>
          <text x="140" y="36" font-size="11" font-weight="700" fill="#1d4ed8">uₓ = 15 m/s</text>
          <text x="168" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">sₓ = 30 m (t = 2 s)</text>
        </svg>
      </div>
    `,
    finalAnswer: "30 เมตร (m)"
  },
  {
    id: 3,
    category: "projectile",
    topicLabel: "ความเร็วขณะกระทบพื้น",
    question: "จากสถานการณ์เดียวกัน (ยิงแนวระดับ u<sub>x</sub> = 15 เมตร/วินาที จากหน้าผาสูง 20 เมตร ใช้เวลาตก 2 วินาที) ขณะลูกบอลกระทบพื้นจะมีอัตราเร็วลัพธ์เท่าใด",
    answer: 25,
    unit: "m/s",
    given: "v<sub>x</sub> = u<sub>x</sub> = 15 m/s, u<sub>y</sub> = 0, t = 2 s, g = 10 m/s²",
    formula: "v<sub>y</sub> = u<sub>y</sub> + gt และ v = &radic;(v<sub>x</sub><sup>2</sup> + v<sub>y</sub><sup>2</sup>)",
    steps: [
      "หาความเร็วในแนวดิ่งขณะกระทบพื้น: v<sub>y</sub> = 0 + (10 &times; 2) = 20 m/s",
      "ความเร็วในแนวระดับคงเดิม: v<sub>x</sub> = 15 m/s",
      "รวมความเร็วลัพธ์ (ตั้งฉากกัน): v = &radic;(15<sup>2</sup> + 20<sup>2</sup>) = &radic;(225 + 400) = &radic;625 = 25 m/s"
    ],
    finalAnswer: "25 เมตร/วินาที (m/s)"
  },
  {
    id: 4,
    category: "projectile",
    topicLabel: "ความเร็วที่จุดสูงสุด",
    question: "ขว้างก้อนหินขึ้นจากพื้นด้วยความเร็วต้น 20 เมตร/วินาที ทำมุม 60 องศากับแนวระดับ ณ จุดสูงสุดของการเคลื่อนที่ ก้อนหินจะมีความเร็วเท่าใด (cos 60° = 0.5)",
    answer: 10,
    unit: "m/s",
    given: "u = 20 m/s, &theta; = 60°, ที่จุดสูงสุด v<sub>y</sub> = 0",
    formula: "ณ จุดสูงสุด v = u<sub>x</sub> = u cos(&theta;)",
    steps: [
      "ที่จุดสูงสุด ความเร็วในแนวดิ่งเป็นศูนย์ (v<sub>y</sub> = 0) เหลือเพียงความเร็วในแนวระดับเท่านั้น",
      "คำนวณความเร็วแนวระดับ: v = u cos 60° = 20 &times; 0.5 = 10 m/s"
    ],
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 5,
    category: "projectile",
    topicLabel: "เวลาทั้งหมดในการเคลื่อนที่",
    question: "เตะลูกฟุตบอลจากพื้นด้วยความเร็วต้น 30 เมตร/วินาที ทำมุม 30 องศากับแนวระดับ ลูกฟุตบอลจะลอยอยู่ในอากาศนานกี่วินาทีก่อนตกถึงพื้นระดับเดียวกัน (sin 30° = 0.5)",
    answer: 3,
    unit: "s",
    given: "u = 30 m/s, &theta; = 30°, g = 10 m/s²",
    formula: "T = 2u sin(&theta;) / g",
    steps: [
      "หาองค์ประกอบความเร็วต้นแนวดิ่ง: u<sub>y</sub> = u sin 30° = 30 &times; 0.5 = 15 m/s",
      "เวลาขึ้นถึงจุดสูงสุด t<sub>ขึ้น</sub> = u<sub>y</sub> / g = 15 / 10 = 1.5 s",
      "เวลาทั้งหมดบนอากาศ (ขึ้น + ลง): T = 2 &times; 1.5 = 3 s"
    ],
    finalAnswer: "3 วินาที (s)"
  },
  {
    id: 6,
    category: "projectile",
    topicLabel: "ความสูงสูงสุดของโพรเจกไทล์",
    question: "ยิงปืนใหญ่ขึ้นจากพื้นราบด้วยความเร็วต้น 50 เมตร/วินาที ทำมุม 53 องศากับแนวระดับ กระสุนจะขึ้นไปได้สูงสุดกี่เมตร (sin 53° = 0.8, g = 10 m/s²)",
    answer: 80,
    unit: "m",
    given: "u = 50 m/s, &theta; = 53°, sin 53° = 0.8, g = 10 m/s²",
    formula: "H<sub>max</sub> = (u sin &theta;)<sup>2</sup> / (2g)",
    steps: [
      "หาความเร็วต้นแนวดิ่ง: u<sub>y</sub> = 50 &times; 0.8 = 40 m/s",
      "แทนค่าในสมการความสูงสูงสุด: H<sub>max</sub> = 40<sup>2</sup> / (2 &times; 10) = 1,600 / 20 = 80 m"
    ],
    finalAnswer: "80 เมตร (m)"
  },
  {
    id: 7,
    category: "projectile",
    topicLabel: "พิสัยไกลสุด (มุม 45°)",
    question: "นักกีฬาทุ่มน้ำหนักจากระดับพื้นด้วยความเร็วต้น 20 เมตร/วินาที โดยทำมุม 45 องศากับแนวระดับ เพื่อให้ได้ระยะทางไกลที่สุด วัตถุจะตกไกลกี่เมตร",
    answer: 40,
    unit: "m",
    given: "u = 20 m/s, &theta; = 45°, sin 90° = 1, g = 10 m/s²",
    formula: "R = u<sup>2</sup> sin(2&theta;) / g",
    steps: [
      "มุม 45° ให้ค่า sin(2&theta;) = sin 90° = 1 ซึ่งเป็นพิสัยแนวราบไกลที่สุด",
      "แทนค่า: R = (20)<sup>2</sup> &times; 1 / 10 = 400 / 10 = 40 m"
    ],
    finalAnswer: "40 เมตร (m)"
  },
  {
    id: 8,
    category: "projectile",
    topicLabel: "ระยะตกแนวราบ (มุม 37°)",
    question: "ยิงลูกธนูจากพื้นด้วยความเร็วต้น 25 เมตร/วินาที ทำมุม 37 องศากับแนวระดับ ลูกธนูจะตกห่างจากจุดยิงบนพื้นระดับเดียวกันกี่เมตร (sin 37° = 0.6, cos 37° = 0.8)",
    answer: 60,
    unit: "m",
    given: "u = 25 m/s, &theta; = 37°, sin 37° = 0.6, cos 37° = 0.8",
    formula: "T = 2u<sub>y</sub> / g และ R = u<sub>x</sub> &middot; T",
    steps: [
      "แตกความเร็วต้น: u<sub>x</sub> = 25 &times; 0.8 = 20 m/s และ u<sub>y</sub> = 25 &times; 0.6 = 15 m/s",
      "หาเวลาทั้งหมด: T = 2(15) / 10 = 3 s",
      "หาระยะตกแนวราบ: R = u<sub>x</sub> &middot; T = 20 &times; 3 = 60 m"
    ],
    finalAnswer: "60 เมตร (m)"
  },
  {
    id: 9,
    category: "circular",
    topicLabel: "ความถี่ของการหมุน",
    question: "ใบพัดของมอเตอร์หมุนสม่ำเสมอได้ 300 รอบ ในเวลา 10 วินาที ใบพัดนี้มีความถี่ของการหมุนกี่เฮิรตซ์ (Hz)",
    answer: 30,
    unit: "Hz",
    given: "จำนวนรอบ N = 300 รอบ, เวลา t = 10 s",
    formula: "f = จำนวนรอบ / เวลา",
    steps: [
      "ความถี่คือจำนวนรอบที่หมุนได้ใน 1 วินาที: f = 300 / 10 = 30 รอบ/วินาที (Hz)"
    ],
    finalAnswer: "30 เฮิรตซ์ (Hz)"
  },
  {
    id: 10,
    category: "circular",
    topicLabel: "อัตราเร็วเชิงเส้นและเชิงมุม",
    question: "ล้อจักรยานหมุนด้วยอัตราเร็วเชิงมุม 4 เรเดียน/วินาที จุดที่ขอบล้อซึ่งอยู่ห่างจากแกนหมุน 0.25 เมตร จะมีอัตราเร็วเชิงเส้นกี่เมตร/วินาที",
    answer: 1,
    unit: "m/s",
    given: "&omega; = 4 rad/s, r = 0.25 m",
    formula: "v = &omega; &middot; r",
    steps: [
      "แทนค่าลงในสมการความสัมพันธ์ v = &omega;r: v = 4 &times; 0.25 = 1 m/s"
    ],
    finalAnswer: "1 เมตร/วินาที (m/s)"
  },
  {
    id: 11,
    category: "circular",
    topicLabel: "ความเร่งสู่ศูนย์กลาง",
    question: "รถยนต์เคลื่อนที่เข้าโค้งวงกลมรัศมี 40 เมตร ด้วยอัตราเร็วคงที่ 20 เมตร/วินาที รถยนต์มีความเร่งสู่ศูนย์กลางเท่าใด",
    answer: 10,
    unit: "m/s²",
    given: "r = 40 m, v = 20 m/s",
    formula: "a<sub>c</sub> = v<sup>2</sup> / r",
    steps: [
      "แทนค่าลงในสมการความเร่งสู่ศูนย์กลาง: a<sub>c</sub> = (20)<sup>2</sup> / 40 = 400 / 40 = 10 m/s²"
    ],
    finalAnswer: "10 เมตร/วินาที² (m/s²)"
  },
  {
    id: 12,
    category: "circular",
    topicLabel: "แรงสู่ศูนย์กลาง (จาก v)",
    question: "ผูกจุกยางมวล 0.5 กิโลกรัม กับเชือกยาว 2 เมตร แล้วแกว่งให้เคลื่อนที่เป็นวงกลมในแนวระดับด้วยอัตราเร็วคงที่ 6 เมตร/วินาที ต้องใช้แรงสู่ศูนย์กลางกี่นิวตัน",
    answer: 9,
    unit: "N",
    given: "m = 0.5 kg, r = 2 m, v = 6 m/s",
    formula: "F<sub>c</sub> = mv<sup>2</sup> / r",
    steps: [
      "แทนค่าลงในสมการแรงสู่ศูนย์กลาง: F<sub>c</sub> = (0.5 &times; 6<sup>2</sup>) / 2",
      "F<sub>c</sub> = (0.5 &times; 36) / 2 = 18 / 2 = 9 N"
    ],
    finalAnswer: "9 นิวตัน (N)"
  },
  {
    id: 13,
    category: "circular",
    topicLabel: "แรงสู่ศูนย์กลาง (จาก ω)",
    question: "วางเหรียญมวล 0.2 กิโลกรัม บนแผ่นเสียงที่กำลังหมุนด้วยอัตราเร็วเชิงมุม 5 เรเดียน/วินาที โดยเหรียญอยู่ห่างจากจุดศูนย์กลาง 0.5 เมตร แรงเสียดทานสถิตที่ทำหน้าที่เป็นแรงสู่ศูนย์กลางมีขนาดกี่นิวตัน",
    answer: 2.5,
    unit: "N",
    given: "m = 0.2 kg, &omega; = 5 rad/s, r = 0.5 m",
    formula: "F<sub>c</sub> = m&omega;<sup>2</sup>r",
    steps: [
      "คำนวณแรงสู่ศูนย์กลางในรูปอัตราเร็วเชิงมุม: F<sub>c</sub> = 0.2 &times; (5)<sup>2</sup> &times; 0.5",
      "F<sub>c</sub> = 0.2 &times; 25 &times; 0.5 = 2.5 N"
    ],
    finalAnswer: "2.5 นิวตัน (N)"
  },
  {
    id: 14,
    category: "circular",
    topicLabel: "อัตราเร็วสูงสุดก่อนเชือกขาด",
    question: "เชือกเส้นหนึ่งยาว 2 เมตร ทนแรงดึงได้สูงสุด 100 นิวตัน นำมาผูกวัตถุมวล 2 กิโลกรัม แล้วเหวี่ยงเป็นวงกลมในแนวระดับ (ไม่คิดผลของแรงโน้มถ่วง) จะเหวี่ยงได้ด้วยอัตราเร็วมากที่สุดกี่เมตร/วินาทีโดยเชือกไม่ขาด",
    answer: 10,
    unit: "m/s",
    given: "r = 2 m, m = 2 kg, F<sub>c,max</sub> = T<sub>max</sub> = 100 N",
    formula: "T<sub>max</sub> = mv<sub>max</sub><sup>2</sup> / r",
    steps: [
      "แรงตึงเชือกทำหน้าที่เป็นแรงสู่ศูนย์กลาง: 100 = (2 &times; v<sub>max</sub><sup>2</sup>) / 2",
      "v<sub>max</sub><sup>2</sup> = 100 &rArr; v<sub>max</sub> = 10 m/s"
    ],
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 15,
    category: "app",
    topicLabel: "ถนนโค้งราบ",
    question: "รถยนต์เลี้ยวบนถนนโค้งราบที่มีรัศมีความโค้ง 50 เมตร หากสัมประสิทธิ์ความเสียดทานสถิตระหว่างยางรถกับถนนเท่ากับ 0.8 รถยนต์จะเลี้ยวโค้งได้อย่างปลอดภัยด้วยอัตราเร็วสูงสุดกี่เมตร/วินาที (g = 10 m/s²)",
    answer: 20,
    unit: "m/s",
    given: "r = 50 m, &mu;<sub>s</sub> = 0.8, g = 10 m/s²",
    formula: "v<sub>max</sub> = &radic;(&mu;<sub>s</sub>gr)",
    steps: [
      "แรงเสียดทานสถิตสูงสุดทำหน้าที่เป็นแรงสู่ศูนย์กลาง: &mu;<sub>s</sub>mg = mv<sub>max</sub><sup>2</sup> / r",
      "จะได้ v<sub>max</sub> = &radic;(&mu;<sub>s</sub>gr) = &radic;(0.8 &times; 10 &times; 50) = &radic;400 = 20 m/s"
    ],
    finalAnswer: "20 เมตร/วินาที (m/s)"
  },
  {
    id: 16,
    category: "app",
    topicLabel: "ถนนโค้งยกเอียง",
    question: "ออกแบบถนนโค้งรัศมี 40 เมตร โดยยกขอบถนนด้านนอกให้พื้นถนนเอียงทำมุม 45 องศากับแนวระดับ เพื่อไม่ให้รถต้องอาศัยแรงเสียดทานในการเลี้ยว ควรกำหนดอัตราเร็วที่เหมาะสมกี่เมตร/วินาที (tan 45° = 1, g = 10 m/s²)",
    answer: 20,
    unit: "m/s",
    given: "r = 40 m, &theta; = 45°, tan 45° = 1, g = 10 m/s²",
    formula: "tan(&theta;) = v<sup>2</sup> / (rg) &rArr; v = &radic;(rg tan &theta;)",
    steps: [
      "องค์ประกอบของแรงปฏิกิริยา N sin&theta; ทำหน้าที่เป็นแรงสู่ศูนย์กลาง และ N cos&theta; = mg จึงได้ tan&theta; = v<sup>2</sup> / (rg)",
      "แทนค่า: v = &radic;(40 &times; 10 &times; tan 45°) = &radic;400 = 20 m/s"
    ],
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:350px;">
        <svg viewBox="0 0 300 175" width="100%" height="155" aria-label="ถนนโค้งยกเอียง ข้อ 16">
          <line x1="30" y1="145" x2="270" y2="145" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4" />
          <line x1="30" y1="145" x2="255" y2="55" stroke="#0f172a" stroke-width="4" />
          <rect x="132" y="74" width="42" height="24" rx="4" transform="rotate(-21.8, 153, 86)" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2" />
          <line x1="153" y1="86" x2="128" y2="28" stroke="#16a34a" stroke-width="2.5" />
          <text x="122" y="24" font-size="11" font-weight="700" fill="#15803d">N</text>
          <line x1="153" y1="86" x2="153" y2="132" stroke="#dc2626" stroke-width="2.5" />
          <text x="162" y="130" font-size="11" font-weight="700" fill="#dc2626">mg</text>
          <text x="84" y="138" font-size="11" font-weight="700">θ = 45°</text>
        </svg>
      </div>
    `,
    finalAnswer: "20 เมตร/วินาที (m/s)"
  },
  {
    id: 17,
    category: "app",
    topicLabel: "ลูกตุ้มกรวย (Conical Pendulum)",
    question: "แกว่งลูกตุ้มนาฬิกาให้เคลื่อนที่เป็นวงกลมในแนวระดับ (ลูกตุ้มกรวย) โดยมีรัศมีวงกลม 1.2 เมตร และเส้นเชือกกางทำมุม 37 องศากับแนวดิ่ง จงหาอัตราเร็วของลูกตุ้ม (tan 37° = 3/4, g = 10 m/s²)",
    answer: 3,
    unit: "m/s",
    given: "r = 1.2 m, &theta; = 37°, tan 37° = 0.75, g = 10 m/s²",
    formula: "tan(&theta;) = v<sup>2</sup> / (rg) &rArr; v = &radic;(rg tan &theta;)",
    steps: [
      "จากสมดุลแนวดิ่ง T cos&theta; = mg และแรงสู่ศูนย์กลางแนวระดับ T sin&theta; = mv<sup>2</sup>/r จะได้ tan&theta; = v<sup>2</sup>/(rg)",
      "แทนค่า: v = &radic;(1.2 &times; 10 &times; 0.75) = &radic;(12 &times; 0.75) = &radic;9 = 3 m/s"
    ],
    finalAnswer: "3 เมตร/วินาที (m/s)"
  },
  {
    id: 18,
    category: "app",
    topicLabel: "วงกลมแนวดิ่ง (จุดต่ำสุด)",
    question: "ผูกวัตถุมวล 2 กิโลกรัม กับเชือกยาว 1 เมตร แล้วแกว่งเป็นวงกลมในแนวดิ่ง ขณะที่วัตถุผ่านจุดต่ำสุดมีความเร็ว 4 เมตร/วินาที แรงดึงเชือกในขณะนั้นมีค่ากี่นิวตัน (g = 10 m/s²)",
    answer: 52,
    unit: "N",
    given: "m = 2 kg, r = 1 m, v = 4 m/s, g = 10 m/s²",
    formula: "ณ จุดต่ำสุด: T &minus; mg = mv<sup>2</sup> / r &rArr; T = mg + mv<sup>2</sup> / r",
    steps: [
      "ที่จุดต่ำสุด แรงดึงเชือกชี้ขึ้นเข้าสู่ศูนย์กลาง ส่วนน้ำหนัก mg ชี้ลงออกนอกวงกลม",
      "ตั้งสมการแรงสู่ศูนย์กลาง: T = (2 &times; 10) + (2 &times; 4<sup>2</sup>) / 1 = 20 + 32 = 52 N"
    ],
    finalAnswer: "52 นิวตัน (N)"
  },
  {
    id: 19,
    category: "app",
    topicLabel: "วงกลมแนวดิ่ง (จุดสูงสุด)",
    question: "รถไฟเหาะแล่นตีลังกาเป็นวงกลมในแนวดิ่งที่มีรัศมี 10 เมตร ณ จุดสูงสุดของราง รถไฟต้องมีอัตราเร็วอย่างน้อยที่สุดกี่เมตร/วินาทีจึงจะไม่หลุดร่วงลงมาจากราง (g = 10 m/s²)",
    answer: 10,
    unit: "m/s",
    given: "r = 10 m, g = 10 m/s², ณ อัตราเร็วต่ำสุดที่จุดสูงสุด แรงปฏิกิริยาจากราง N = 0",
    formula: "ณ จุดสูงสุด: mg + N = mv<sup>2</sup>/r &rArr; v<sub>min</sub> = &radic;(gr)",
    steps: [
      "ที่อัตราเร็ววิกฤตต่ำสุด รางไม่กดรถ (N = 0) น้ำหนัก mg ทำหน้าที่เป็นแรงสู่ศูนย์กลางทั้งหมด",
      "mg = mv<sub>min</sub><sup>2</sup> / r &rArr; v<sub>min</sub> = &radic;(gr) = &radic;(10 &times; 10) = 10 m/s"
    ],
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 20,
    category: "app",
    topicLabel: "ดาวเทียม (กฎเคปเลอร์ T² ∝ r³)",
    question: "ดาวเทียม A โคจรเป็นวงกลมรอบโลกที่รัศมีวงโคจร r โดยมีคาบการโคจร 2 ชั่วโมง หากดาวเทียม B โคจรรอบโลกที่รัศมีวงโคจร 4r ดาวเทียม B จะมีคาบการโคจรกี่ชั่วโมง",
    answer: 16,
    unit: "ชั่วโมง",
    given: "r<sub>A</sub> = r, T<sub>A</sub> = 2 ชั่วโมง, r<sub>B</sub> = 4r",
    formula: "(T<sub>B</sub> / T<sub>A</sub>)<sup>2</sup> = (r<sub>B</sub> / r<sub>A</sub>)<sup>3</sup>",
    steps: [
      "จากกฎการโคจรของดาวเทียม T<sup>2</sup> แปรผันตรงกับ r<sup>3</sup>",
      "แทนค่าอัตราส่วน: (T<sub>B</sub> / 2)<sup>2</sup> = (4r / r)<sup>3</sup> = 4<sup>3</sup> = 64",
      "ถอดรากที่สอง: T<sub>B</sub> / 2 = &radic;64 = 8 &rArr; T<sub>B</sub> = 2 &times; 8 = 16 ชั่วโมง"
    ],
    finalAnswer: "16 ชั่วโมง"
  }
];

const EXERCISES_CH4 = [
  {
    id: 1,
    category: "trans",
    topicLabel: "ศูนย์กลางมวล (1 มิติ)",
    question: "มวล 2 กิโลกรัม วางอยู่ที่ตำแหน่ง x = 0 เมตร และมวล 6 กิโลกรัม วางอยู่ที่ตำแหน่ง x = 4 เมตร จงหาตำแหน่งของจุดศูนย์กลางมวล (x_cm) ของระบบนี้",
    answer: 3,
    unit: "m",
    given: "m<sub>1</sub> = 2 kg (x<sub>1</sub> = 0 m), m<sub>2</sub> = 6 kg (x<sub>2</sub> = 4 m)",
    formula: "x<sub>cm</sub> = (m<sub>1</sub>x<sub>1</sub> + m<sub>2</sub>x<sub>2</sub>) / (m<sub>1</sub> + m<sub>2</sub>)",
    steps: [
      "แทนค่าลงในสมการหาตำแหน่งจุดศูนย์กลางมวล: x<sub>cm</sub> = [(2 &times; 0) + (6 &times; 4)] / (2 + 6)",
      "x<sub>cm</sub> = (0 + 24) / 8 = 3 m (อยู่ใกล้ก้อนที่มีมวลมากกว่า)"
    ],
    finalAnswer: "3 เมตร (m)"
  },
  {
    id: 2,
    category: "trans",
    topicLabel: "ศูนย์กลางมวล (3 ก้อน)",
    question: "วัตถุ 3 ก้อนมีมวล 1, 2 และ 2 กิโลกรัม วางเรียงบนแกน x ที่ตำแหน่ง x = 1, 3 และ 6 เมตร ตามลำดับ จุดศูนย์กลางมวลของระบบนี้อยู่ที่ตำแหน่ง x กี่เมตร",
    answer: 3.8,
    unit: "m",
    given: "m<sub>1</sub> = 1 kg (x<sub>1</sub> = 1 m), m<sub>2</sub> = 2 kg (x<sub>2</sub> = 3 m), m<sub>3</sub> = 2 kg (x<sub>3</sub> = 6 m)",
    formula: "x<sub>cm</sub> = &Sigma;(m<sub>i</sub>x<sub>i</sub>) / &Sigma;m<sub>i</sub>",
    steps: [
      "คำนวณผลรวม m<sub>i</sub>x<sub>i</sub> = (1 &times; 1) + (2 &times; 3) + (2 &times; 6) = 1 + 6 + 12 = 19 kg&middot;m",
      "คำนวณมวลรวม &Sigma;m<sub>i</sub> = 1 + 2 + 2 = 5 kg",
      "จะได้ x<sub>cm</sub> = 19 / 5 = 3.8 m"
    ],
    finalAnswer: "3.8 เมตร (m)"
  },
  {
    id: 3,
    category: "trans",
    topicLabel: "สมดุลต่อการเลื่อนที่ (แนวดิ่ง)",
    question: "โคมไฟมวล 4 กิโลกรัม แขวนอยู่นิ่งกับเพดานด้วยสายเคเบิลเส้นเดียวในแนวดิ่ง จงหาขนาดของแรงดึงในสายเคเบิล (กำหนด g = 10 m/s²)",
    answer: 40,
    unit: "N",
    given: "m = 4 kg, g = 10 m/s², โคมไฟอยู่นิ่งในสมดุล (&Sigma;F<sub>y</sub> = 0)",
    formula: "&Sigma;F<sub>y</sub> = 0 &rArr; T = mg",
    steps: [
      "โคมไฟอยู่นิ่ง แรงดึงขึ้น (T) ต้องมีขนาดเท่ากับน้ำหนักที่ดึงลง (mg)",
      "T = 4 &times; 10 = 40 N"
    ],
    finalAnswer: "40 นิวตัน (N)"
  },
  {
    id: 4,
    category: "trans",
    topicLabel: "สมดุลเชือก 2 เส้นสมมาตร",
    question: "แขวนป้ายไฟหนัก 100 นิวตัน ด้วยเชือกเบา 2 เส้นที่เหมือนกัน โดยเชือกแต่ละเส้นทำมุม 30 องศากับแนวระดับของเพดาน เชือกแต่ละเส้นมีความตึงกี่นิวตัน (sin 30° = 0.5)",
    answer: 100,
    unit: "N",
    given: "W = 100 N, มุมกับเพดาน &theta; = 30°, เชือกสมมาตร (T<sub>1</sub> = T<sub>2</sub> = T)",
    formula: "&Sigma;F<sub>y</sub> = 0 &rArr; 2T sin(&theta;) = W",
    steps: [
      "แตกแรงดึงเชือกทั้งสองเส้นเข้าสู่แนวดิ่งได้ T sin 30° ทั้งสองเส้น รวมเป็น 2T sin 30°",
      "สมดุลในแนวดิ่ง: 2T sin(30°) = 100",
      "2T &times; 0.5 = 100 &rArr; T = 100 N"
    ],
    finalAnswer: "100 นิวตัน (N)"
  },
  {
    id: 5,
    category: "trans",
    topicLabel: "สมดุลแรง 3 แรง",
    question: "แขวนวัตถุมวล 6 กิโลกรัม ด้วยเชือกในแนวดิ่ง จากนั้นออกแรง F ดึงวัตถุในแนวระดับจนกระทั่งเชือกเอียงทำมุม 37 องศากับแนวดิ่งและหยุดนิ่ง จงหาขนาดของแรง F (tan 37° = 3/4, g = 10 m/s²)",
    answer: 45,
    unit: "N",
    given: "m = 6 kg (W = 60 N), &theta; = 37° กับแนวดิ่ง, tan 37° = 3/4",
    formula: "&Sigma;F<sub>x</sub> = 0: F = T sin 37° และ &Sigma;F<sub>y</sub> = 0: W = T cos 37° &rArr; F = W tan 37°",
    steps: [
      "ตั้งสมการสมดุล 2 แกน: (1) F = T sin 37° และ (2) W = T cos 37°",
      "นำสมการ (1) หารด้วย (2): F / W = tan 37° &rArr; F = W tan 37°",
      "แทนค่า: F = 60 &times; (3/4) = 45 N"
    ],
    finalAnswer: "45 นิวตัน (N)"
  },
  {
    id: 6,
    category: "trans",
    topicLabel: "ทฤษฎีของลามี (เชือกตั้งฉาก)",
    question: "วัตถุหนัก 100 นิวตัน แขวนด้วยเชือก 2 เส้น โดยเชือก T₁ ทำมุม 53 องศากับเพดาน และเชือก T₂ ทำมุม 37 องศากับเพดาน (ดังรูป ทำให้เชือกทั้งสองตั้งฉากกันพอดี) จงหาขนาดแรงตึงเชือก T₁ (sin 37° = 0.6, cos 37° = 0.8)",
    answer: 80,
    unit: "N",
    given: "W = 100 N, T<sub>1</sub> ทำมุม 53° กับเพดาน, T<sub>2</sub> ทำมุม 37° กับเพดาน",
    formula: "ทฤษฎีของลามี: T<sub>1</sub> / sin(90° + 37°) = W / sin(90°)",
    steps: [
      "มุมระหว่าง T<sub>1</sub> กับ T<sub>2</sub> คือ 180° &minus; (53° + 37°) = 90°",
      "มุมตรงข้ามแรง T<sub>1</sub> (ระหว่าง T<sub>2</sub> กับ W) คือ 90° + 37° = 127° (โดย sin 127° = cos 37° = 0.8)",
      "ใช้ทฤษฎีของลามี: T<sub>1</sub> / sin 127° = 100 / sin 90° &rArr; T<sub>1</sub> = 100 &times; 0.8 = 80 N",
      "(หรือแยกแกน: T<sub>1</sub> cos 53° = T<sub>2</sub> cos 37° และ T<sub>1</sub> sin 53° + T<sub>2</sub> sin 37° = 100 จะได้ T<sub>1</sub> = 80 N เท่ากัน)"
    ],
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:360px;">
        <svg viewBox="0 0 300 185" width="100%" height="165" aria-label="แผนภาพเชือก 2 เส้น ข้อ 6">
          <line x1="30" y1="22" x2="270" y2="22" stroke="#0f172a" stroke-width="4" />
          <line x1="85" y1="22" x2="145" y2="105" stroke="#2563eb" stroke-width="2.5" />
          <line x1="235" y1="22" x2="145" y2="105" stroke="#dc2626" stroke-width="2.5" />
          <line x1="145" y1="105" x2="145" y2="132" stroke="#0f172a" stroke-width="2.5" />
          <rect x="122" y="132" width="46" height="32" rx="4" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2" />
          <text x="145" y="152" text-anchor="middle" font-size="12" font-weight="700">100 N</text>
          <text x="108" y="42" font-size="11" font-weight="600" fill="#1d4ed8">53°</text>
          <text x="195" y="42" font-size="11" font-weight="600" fill="#b91c1c">37°</text>
          <text x="95" y="76" font-size="12" font-weight="700" fill="#1d4ed8">T₁</text>
          <text x="200" y="76" font-size="12" font-weight="700" fill="#b91c1c">T₂</text>
        </svg>
      </div>
    `,
    finalAnswer: "80 นิวตัน (N)"
  },
  {
    id: 7,
    category: "trans",
    topicLabel: "สมดุลบนพื้นเอียงลื่น",
    question: "วางกล่องมวล 10 กิโลกรัม บนพื้นเอียงที่ไม่มีแรงเสียดทานซึ่งทำมุม 30 องศากับแนวระดับ โดยมีเชือกรั้งกล่องขนานกับพื้นเอียงให้หยุดนิ่ง จงหาแรงดึงในเส้นเชือก (g = 10 m/s², sin 30° = 0.5)",
    answer: 50,
    unit: "N",
    given: "m = 10 kg, &theta; = 30°, พื้นเอียงลื่น (f = 0), g = 10 m/s²",
    formula: "&Sigma;F<sub>ขนานพื้นเอียง</sub> = 0 &rArr; T = mg sin(&theta;)",
    steps: [
      "แตกแรงน้ำหนัก mg เข้าสู่แนวขนานกับพื้นเอียงจะได้ mg sin 30° ทิศลงตามพื้นเอียง",
      "เมื่อกล่องสมดุล แรงดึงเชือก T ต้องเท่ากับแรงฉุดลงตามพื้นเอียง: T = mg sin 30°",
      "แทนค่า: T = 10 &times; 10 &times; 0.5 = 50 N"
    ],
    finalAnswer: "50 นิวตัน (N)"
  },
  {
    id: 8,
    category: "rot",
    topicLabel: "โมเมนต์ของแรง (ตั้งฉาก)",
    question: "ออกแรง 40 นิวตัน ผลักบานประตูในทิศตั้งฉากกับบานประตู ณ ตำแหน่งที่อยู่ห่างจากบานพับ 0.75 เมตร จงหาขนาดของโมเมนต์ของแรงที่เกิดขึ้น",
    answer: 30,
    unit: "N·m",
    given: "F = 40 N, ระยะตั้งฉากจากจุดหมุน &ell; = 0.75 m",
    formula: "M = F &middot; &ell;",
    steps: [
      "แนวแรงตั้งฉากกับบานประตูพอดี จึงใช้สูตร M = F &middot; &ell; ได้โดยตรง",
      "แทนค่า: M = 40 &times; 0.75 = 30 N&middot;m"
    ],
    finalAnswer: "30 นิวตัน·เมตร (N·m)"
  },
  {
    id: 9,
    category: "rot",
    topicLabel: "โมเมนต์ของแรง (ทำมุม)",
    question: "ใช้ประแจยาว 0.4 เมตร ขันนอตโดยออกแรง 50 นิวตัน ทำมุม 30 องศากับแนวด้ามประแจ จงหาขนาดของโมเมนต์ที่กระทำต่อนอต (sin 30° = 0.5)",
    answer: 10,
    unit: "N·m",
    given: "r = 0.4 m, F = 50 N, &theta; = 30°",
    formula: "M = F &middot; r &middot; sin(&theta;)",
    steps: [
      "แตกแรงเข้าสู่แนวตั้งฉากกับด้ามประแจ จะได้องค์ประกอบ F sin 30°",
      "คำนวณโมเมนต์: M = 50 &times; 0.4 &times; sin(30°) = 20 &times; 0.5 = 10 N&middot;m"
    ],
    finalAnswer: "10 นิวตัน·เมตร (N·m)"
  },
  {
    id: 10,
    category: "rot",
    topicLabel: "สมดุลต่อการหมุน (คานกระดก)",
    question: "คานเบายาววางพาดบนจุดหมุนตรงกลาง ทางด้านซ้ายวางน้ำหนัก 60 นิวตัน ห่างจากจุดหมุน 2 เมตร จะต้องวางน้ำหนัก 40 นิวตัน ทางด้านขวาห่างจากจุดหมุนกี่เมตรคานจึงจะสมดุลในแนวระดับ",
    answer: 3,
    unit: "m",
    given: "F<sub>1</sub> = 60 N, &ell;<sub>1</sub> = 2 m (ทวนเข็ม), F<sub>2</sub> = 40 N (ตามเข็ม)",
    formula: "&Sigma;M<sub>ทวน</sub> = &Sigma;M<sub>ตาม</sub> &rArr; F<sub>1</sub>&ell;<sub>1</sub> = F<sub>2</sub>&ell;<sub>2</sub>",
    steps: [
      "ตั้งสมการสมดุลต่อการหมุน: 60 &times; 2 = 40 &times; &ell;<sub>2</sub>",
      "120 = 40 &ell;<sub>2</sub> &rArr; &ell;<sub>2</sub> = 120 / 40 = 3 m"
    ],
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:380px;">
        <svg viewBox="0 0 320 150" width="100%" height="135" aria-label="คานกระดก ข้อ 10">
          <line x1="35" y1="75" x2="285" y2="75" stroke="#1e3a8a" stroke-width="6" stroke-linecap="round" />
          <polygon points="150,78 138,108 162,108" fill="#64748b" />
          <line x1="25" y1="108" x2="295" y2="108" stroke="#0f172a" stroke-width="2.5" />
          <rect x="62" y="45" width="36" height="27" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2" />
          <text x="80" y="63" text-anchor="middle" font-size="11" font-weight="700">60 N</text>
          <rect x="232" y="45" width="36" height="27" rx="4" fill="#fca5a5" stroke="#b91c1c" stroke-width="2" />
          <text x="250" y="63" text-anchor="middle" font-size="11" font-weight="700">40 N</text>
          <text x="115" y="95" text-anchor="middle" font-size="11" font-weight="600" fill="#1d4ed8">2 m</text>
          <text x="200" y="95" text-anchor="middle" font-size="11" font-weight="600" fill="#b91c1c">ℓ₂ = ?</text>
        </svg>
      </div>
    `,
    finalAnswer: "3 เมตร (m)"
  },
  {
    id: 11,
    category: "rot",
    topicLabel: "คานสม่ำเสมอมีน้ำหนัก",
    question: "คานสม่ำเสมอยาว 4 เมตร หนัก 80 นิวตัน มีบานพับยึดที่ปลายด้านซ้าย แขวนน้ำหนัก 60 นิวตัน ห่างจากปลายซ้าย 3 เมตร และใช้เชือกดึงขึ้นในแนวดิ่งที่ปลายด้านขวาให้คานวางตัวในแนวระดับ จงหาแรงดึงเชือก",
    answer: 85,
    unit: "N",
    given: "L = 4 m, W<sub>คาน</sub> = 80 N (จุดกึ่งกลาง 2 m), W<sub>ถ่วง</sub> = 60 N (ที่ 3 m), เชือกที่ 4 m",
    formula: "เทคโมเมนต์รอบจุดหมุนปลายซ้าย: &Sigma;M<sub>ทวน</sub> = &Sigma;M<sub>ตาม</sub>",
    steps: [
      "น้ำหนักคาน 80 N กระทำที่กึ่งกลางคาน (ห่างปลายซ้าย 2 m) และน้ำหนักถ่วง 60 N อยู่ที่ 3 m ทั้งคู่สร้างโมเมนต์ตามเข็ม",
      "โมเมนต์ทวนเข็มจากแรงดึงเชือก: T &times; 4",
      "ตั้งสมการ: T &times; 4 = (80 &times; 2) + (60 &times; 3) = 160 + 180 = 340",
      "T = 340 / 4 = 85 N"
    ],
    finalAnswer: "85 นิวตัน (N)"
  },
  {
    id: 12,
    category: "rot",
    topicLabel: "คานบนเสารับ 2 ต้น (สะพาน)",
    question: "สะพานไม้สม่ำเสมอยาว 6 เมตร หนัก 400 นิวตัน วางพาดบนเสารับน้ำหนัก A และ B ที่ปลายทั้งสองข้าง มีคนหนัก 600 นิวตัน ยืนอยู่ห่างจากเสา A เป็นระยะ 2 เมตร จงหาแรงปฏิกิริยาที่เสา B กระทำต่อสะพาน",
    answer: 400,
    unit: "N",
    given: "L = 6 m, W<sub>สะพาน</sub> = 400 N (ที่ 3 m), W<sub>คน</sub> = 600 N (ที่ 2 m จาก A)",
    formula: "เลือกจุดหมุนที่เสา A: &Sigma;M<sub>ทวน</sub> = &Sigma;M<sub>ตาม</sub>",
    steps: [
      "เลือกจุดหมุนที่เสา A เพื่อตัดตัวแปรแรง N<sub>A</sub> ออก",
      "โมเมนต์ทวนเข็มจากเสา B: N<sub>B</sub> &times; 6",
      "โมเมนต์ตามเข็มจากน้ำหนักสะพานและคน: (400 &times; 3) + (600 &times; 2) = 1,200 + 1,200 = 2,400 N&middot;m",
      "ดังนั้น N<sub>B</sub> &times; 6 = 2,400 &rArr; N<sub>B</sub> = 400 N"
    ],
    finalAnswer: "400 นิวตัน (N)"
  },
  {
    id: 13,
    category: "rot",
    topicLabel: "หาตำแหน่งจุดหมุนของคาน",
    question: "คานสม่ำเสมอยาว 5 เมตร หนัก 100 นิวตัน แขวนวัตถุหนัก 150 นิวตัน ไว้ที่ปลายด้านซ้าย จะต้องวางจุดหมุนไว้ห่างจากปลายด้านซ้ายกี่เมตรคานจึงจะสมดุลในแนวระดับ",
    answer: 1,
    unit: "m",
    given: "L = 5 m, W<sub>คาน</sub> = 100 N (จุด C.G. ห่างปลายซ้าย 2.5 m), W<sub>ซ้าย</sub> = 150 N",
    formula: "&Sigma;M<sub>ทวน</sub> = &Sigma;M<sub>ตาม</sub> (รอบจุดหมุนที่ระยะ x จากปลายซ้าย)",
    steps: [
      "ให้จุดหมุนอยู่ห่างจากปลายซ้าย x เมตร ดังนั้นจุด C.G. ของคานจะอยู่ทางขวาของจุดหมุนเป็นระยะ (2.5 &minus; x) เมตร",
      "สมดุลโมเมนต์รอบจุดหมุน: 150 &times; x = 100 &times; (2.5 &minus; x)",
      "150x = 250 &minus; 100x &rArr; 250x = 250 &rArr; x = 1 m"
    ],
    finalAnswer: "1 เมตร (m)"
  },
  {
    id: 14,
    category: "rot",
    topicLabel: "คานติดบานพับและสายเคเบิล",
    question: "คานเบายาว 4 เมตร ยึดปลายซ้ายติดกับผนังด้วยบานพับ และยึดปลายขวาด้วยสายเคเบิลที่ดึงเฉียงขึ้นทำมุม 30 องศากับแนวคาน หากแขวนป้ายหนัก 120 นิวตัน ที่ปลายด้านขวา จงหาแรงดึงในสายเคเบิล (sin 30° = 0.5)",
    answer: 240,
    unit: "N",
    given: "L = 4 m, W = 120 N (ที่ปลายขวา), สายเคเบิลทำมุม &theta; = 30° กับคาน",
    formula: "เทคโมเมนต์รอบบานพับ: (T sin 30°) &middot; L = W &middot; L",
    steps: [
      "แตกแรงดึงสายเคเบิลเข้าสู่แนวตั้งฉากกับคานได้ T sin 30° ณ ระยะห่าง 4 m จากบานพับ",
      "สมดุลต่อการหมุนรอบบานพับ: (T sin 30°) &times; 4 = 120 &times; 4",
      "ตัด 4 ทั้งสองข้าง: T &times; 0.5 = 120 &rArr; T = 240 N"
    ],
    finalAnswer: "240 นิวตัน (N)"
  },
  {
    id: 15,
    category: "stability",
    topicLabel: "โมเมนต์ของแรงคู่ควบ",
    question: "คนขับรถใช้สองมือหมุนพวงมาลัยรถยนต์ที่มีเส้นผ่านศูนย์กลาง 0.4 เมตร โดยออกแรงคู่ควบข้างละ 25 นิวตัน ในทิศขนานกันแต่ตรงข้ามกัน จงหาโมเมนต์ของแรงคู่ควบที่เกิดขึ้น",
    answer: 10,
    unit: "N·m",
    given: "ระยะห่างระหว่างแนวแรง d = 0.4 m, ขนาดแรงแต่ละข้าง F = 25 N",
    formula: "M<sub>c</sub> = F &middot; d",
    steps: [
      "แรงคู่ควบประกอบด้วยแรงขนาดเท่ากัน ทิศตรงข้าม และไม่ผ่านแนวเดียวกัน",
      "คำนวณโมเมนต์แรงคู่ควบ: M<sub>c</sub> = 25 &times; 0.4 = 10 N&middot;m"
    ],
    finalAnswer: "10 นิวตัน·เมตร (N·m)"
  },
  {
    id: 16,
    category: "stability",
    topicLabel: "หาแรงคู่ควบ",
    question: "มือหมุนก๊อกน้ำอันหนึ่งมีแขนหมุนยาวรวม (ระยะห่างระหว่างจุดออกแรงทั้งสองปลาย) 0.08 เมตร หากต้องใช้โมเมนต์ของแรงคู่ควบ 1.2 นิวตัน·เมตร เพื่อเปิดก๊อกน้ำ จะต้องออกแรงคู่ควบข้างละกี่นิวตัน",
    answer: 15,
    unit: "N",
    given: "d = 0.08 m, M<sub>c</sub> = 1.2 N·m",
    formula: "M<sub>c</sub> = F &middot; d &rArr; F = M<sub>c</sub> / d",
    steps: [
      "แทนค่าลงในสมการแรงคู่ควบ: 1.2 = F &times; 0.08",
      "F = 1.2 / 0.08 = 120 / 8 = 15 N"
    ],
    finalAnswer: "15 นิวตัน (N)"
  },
  {
    id: 17,
    category: "stability",
    topicLabel: "เสถียรภาพ (แรงผลักให้เริ่มล้ม)",
    question: "กล่องสม่ำเสมอหนัก 200 นิวตัน มีฐานกว้าง 0.6 เมตร และสูง 1.2 เมตร วางอยู่บนพื้นขรุขระที่ไม่ลื่นไถล หากออกแรงผลักในแนวระดับที่ขอบบนสุดของกล่อง จะต้องออกแรงอย่างน้อยกี่นิวตันกล่องจึงจะเริ่มล้ม",
    answer: 50,
    unit: "N",
    given: "W = 200 N, ฐาน b = 0.6 m (b/2 = 0.3 m), สูง h = 1.2 m",
    formula: "ขณะเริ่มล้มรอบขอบฐาน: F &middot; h = W &middot; (b / 2)",
    steps: [
      "เมื่อกล่องเริ่มพลิกล้ม จุดหมุนจะอยู่ที่ขอบฐานด้านที่ถูกผลักไป และแรงปฏิกิริยาที่ขอบอีกด้านเป็นศูนย์",
      "น้ำหนักกล่อง 200 N กระทำที่จุดกึ่งกลางฐาน (ห่างจุดหมุน b/2 = 0.3 m)",
      "ตั้งสมการโมเมนต์ขณะเริ่มล้ม: F &times; 1.2 = 200 &times; 0.3 = 60",
      "F = 60 / 1.2 = 50 N"
    ],
    finalAnswer: "50 นิวตัน (N)"
  },
  {
    id: 18,
    category: "stability",
    topicLabel: "ประยุกต์ (ไถลก่อนหรือล้มก่อน)",
    question: "ตู้มวล 10 กิโลกรัม มีฐานกว้าง 0.8 เมตร สูง 1.0 เมตร วางบนพื้นที่มีสัมประสิทธิ์ความเสียดทานสถิต 0.5 หากออกแรงผลักในแนวระดับที่ระดับกึ่งกลางความสูงของตู้ (0.5 m) ตู้จะเริ่มเคลื่อนที่ (ไถลหรือล้ม) เมื่อออกแรงกี่นิวตัน (g = 10 m/s²)",
    answer: 50,
    unit: "N",
    given: "m = 10 kg (W = N = 100 N), b = 0.8 m, ความสูงที่ผลัก y = 0.5 m, &mu;<sub>s</sub> = 0.5",
    formula: "แรงเริ่มไถล: F<sub>ไถล</sub> = &mu;<sub>s</sub>N &nbsp;|&nbsp; แรงเริ่มล้ม: F<sub>ล้ม</sub> &middot; y = W &middot; (b/2)",
    steps: [
      "คำนวณแรงที่ทำให้เริ่มไถล: F<sub>ไถล</sub> = &mu;<sub>s</sub>N = 0.5 &times; 100 = 50 N",
      "คำนวณแรงที่ทำให้เริ่มล้ม: F<sub>ล้ม</sub> &times; 0.5 = 100 &times; (0.8 / 2) = 40 &rArr; F<sub>ล้ม</sub> = 80 N",
      "เนื่องจาก 50 N &lt; 80 N ตู้จึงเริ่มไถลก่อนที่จะล้มเมื่อออกแรง 50 N"
    ],
    finalAnswer: "50 นิวตัน (ตู้ไถลก่อนล้ม)"
  },
  {
    id: 19,
    category: "stability",
    topicLabel: "สมดุลรวม (บันไดพิงผนังลื่น)",
    question: "บันไดสม่ำเสมอยาว 5 เมตร หนัก 160 นิวตัน วางพาดพิงกับผนังแนวดิ่งที่ลื่นไม่มีแรงเสียดทาน โดยโคนบันไดอยู่ห่างจากผนัง 3 เมตร (และปลายบันไดสูงจากพื้น 4 เมตร) จงหาขนาดของแรงเสียดทานที่พื้นกระทำต่อโคนบันได",
    answer: 60,
    unit: "N",
    given: "L = 5 m, W = 160 N, ระยะฐานจากผนัง x = 3 m, ความสูงผนัง y = 4 m, ผนังลื่น",
    formula: "เทคโมเมนต์รอบโคนบันได: N<sub>ผนัง</sub> &middot; y = W &middot; (x / 2) และ &Sigma;F<sub>x</sub> = 0: f<sub>พื้น</sub> = N<sub>ผนัง</sub>",
    steps: [
      "เนื่องจากบันไดสม่ำเสมอ น้ำหนัก 160 N ตกที่กึ่งกลางความยาว จึงห่างจากโคนบันไดตามแนวราบ x/2 = 1.5 m",
      "เทคโมเมนต์รอบโคนบันได (เพื่อตัดแรง f<sub>พื้น</sub> และ N<sub>พื้น</sub>): N<sub>ผนัง</sub> &times; 4 = 160 &times; 1.5 = 240",
      "จะได้ N<sub>ผนัง</sub> = 240 / 4 = 60 N",
      "จากสมดุลในแนวระดับ (&Sigma;F<sub>x</sub> = 0): แรงเสียดทานที่พื้น f<sub>พื้น</sub> = N<sub>ผนัง</sub> = 60 N"
    ],
    finalAnswer: "60 นิวตัน (N)"
  },
  {
    id: 20,
    category: "stability",
    topicLabel: "เสถียรภาพ (แผ่นไม้ยื่นขอบโต๊ะ)",
    question: "แผ่นไม้สม่ำเสมอยาว 4 เมตร หนัก 100 นิวตัน วางพาดบนโต๊ะราบโดยปล่อยให้ปลายด้านหนึ่งยื่นพ้นขอบโต๊ะออกไป 1 เมตร จะสามารถนำวัตถุหนักได้มากที่สุดกี่นิวตันมาแขวนที่ปลายที่ยื่นออกไปโดยแผ่นไม้ยังไม่พลิกคว่ำ",
    answer: 100,
    unit: "N",
    given: "L = 4 m, W<sub>ไม้</sub> = 100 N (จุด C.G. อยู่ที่ 2 m จากปลายซ้าย), ยื่นพ้นขอบโต๊ะ 1 m",
    formula: "เทคโมเมนต์รอบขอบโต๊ะ: W<sub>วัตถุ</sub> &middot; d<sub>ยื่น</sub> = W<sub>ไม้</sub> &middot; d<sub>C.G.</sub>",
    steps: [
      "ขอบโต๊ะอยู่ห่างจากปลายขวาที่ยื่นออกไป 1 m (จึงอยู่ที่ระยะ 3 m จากปลายซ้าย)",
      "จุดศูนย์ถ่วงของแผ่นไม้อยู่ตรงกลาง (ระยะ 2 m จากปลายซ้าย) จึงอยู่ห่างขอบโต๊ะเข้ามาด้านใน 3 &minus; 2 = 1 m",
      "ขณะจวนจะพลิกคว่ำ ใช้ขอบโต๊ะเป็นจุดหมุน: W<sub>วัตถุ</sub> &times; 1 = 100 &times; 1 &rArr; W<sub>วัตถุ</sub> = 100 N"
    ],
    finalAnswer: "100 นิวตัน (N)"
  }
];

const EXERCISES_CH6 = [
  {
    id: 1,
    category: "momentum",
    topicLabel: "โมเมนตัม (p = mv)",
    question: "รถยนต์มวล 1,200 กิโลกรัม กำลังเคลื่อนที่ไปทางทิศตะวันออกด้วยอัตราเร็ว 15 เมตร/วินาที รถยนต์คันนี้มีขนาดโมเมนตัมเท่าใด",
    answer: 18000,
    unit: "kg·m/s",
    given: "m = 1,200 kg, v = 15 m/s (ทิศตะวันออก)",
    formula: "p = m &middot; v",
    steps: [
      "โมเมนตัมเป็นปริมาณเวกเตอร์ที่มีทิศทางเดียวกับความเร็ว โดยมีขนาดคำนวณจากสมการ p = mv",
      "แทนค่าลงในสมการ: p = 1,200 &times; 15",
      "p = 18,000 kg&middot;m/s (ทิศตะวันออก)"
    ],
    finalAnswer: "18,000 กิโลกรัม·เมตร/วินาที (kg·m/s)"
  },
  {
    id: 2,
    category: "momentum",
    topicLabel: "หาอัตราเร็วจากโมเมนตัม",
    question: "วัตถุมวล 4 กิโลกรัม เคลื่อนที่ด้วยโมเมนตัมขนาด 36 กิโลกรัม·เมตร/วินาที วัตถุก้อนนี้กำลังเคลื่อนที่ด้วยอัตราเร็วเท่าใด",
    answer: 9,
    unit: "m/s",
    given: "m = 4 kg, p = 36 kg·m/s",
    formula: "p = m &middot; v &rArr; v = p / m",
    steps: [
      "จากสมการโมเมนตัม p = mv ย้ายข้างเพื่อหาขนาดความเร็ว: v = p / m",
      "แทนค่า: v = 36 / 4 = 9 m/s"
    ],
    finalAnswer: "9 เมตร/วินาที (m/s)"
  },
  {
    id: 3,
    category: "momentum",
    topicLabel: "การเปลี่ยนโมเมนตัม (ทิศเดิม)",
    question: "วัตถุมวล 2 กิโลกรัม เดิมเคลื่อนที่ไปทางขวาด้วยความเร็ว 3 เมตร/วินาที ต่อมาถูกแรงกระทำในทิศทางเดิมจนมีความเร็วเพิ่มขึ้นเป็น 11 เมตร/วินาที จงหาขนาดของโมเมนตัมที่เปลี่ยนไป",
    answer: 16,
    unit: "kg·m/s",
    given: "m = 2 kg, u = +3 m/s, v = +11 m/s (กำหนดทิศไปทางขวาเป็นบวก)",
    formula: "&Delta;p = m(v &minus; u)",
    steps: [
      "คำนวณโมเมนตัมก่อนเปลี่ยน: p<sub>1</sub> = m &middot; u = 2 &times; 3 = 6 kg&middot;m/s",
      "คำนวณโมเมนตัมหลังเปลี่ยน: p<sub>2</sub> = m &middot; v = 2 &times; 11 = 22 kg&middot;m/s",
      "โมเมนตัมที่เปลี่ยนไป: &Delta;p = p<sub>2</sub> &minus; p<sub>1</sub> = 22 &minus; 6 = 16 kg&middot;m/s"
    ],
    finalAnswer: "16 กิโลกรัม·เมตร/วินาที (kg·m/s)"
  },
  {
    id: 4,
    category: "momentum",
    topicLabel: "การดลเมื่อสะท้อนกลับ",
    question: "ลูกบอลมวล 0.5 กิโลกรัม เคลื่อนที่เข้าชนกำแพงในแนวตั้งฉากด้วยอัตราเร็ว 12 เมตร/วินาที แล้วสะท้อนกลับออกมาในแนวเดิมด้วยอัตราเร็ว 8 เมตร/วินาที จงหาขนาดของการดลที่กำแพงกระทำต่อลูกบอล",
    answer: 10,
    unit: "N·s",
    given: "m = 0.5 kg, u = +12 m/s (ทิศเข้าหากำแพงเป็นบวก), v = &minus;8 m/s (ทิศสะท้อนกลับเป็นลบ)",
    formula: "I = &Delta;p = m(v &minus; u)",
    steps: [
      "เนื่องจากโมเมนตัมเป็นปริมาณเวกเตอร์ จึงต้องกำหนดเครื่องหมายทิศทาง: ให้ทิศเข้าชนกำแพงเป็นบวก (+) และทิศสะท้อนกลับเป็นลบ (&minus;)",
      "แทนค่าในสมการการดล: I = 0.5 &times; [(&minus;8) &minus; (+12)]",
      "I = 0.5 &times; (&minus;20) = &minus;10 N&middot;s (เครื่องหมายลบบอกว่าแรงดลมีทิศพุ่งออกจากกำแพง)",
      "ดังนั้น ขนาดของการดล |I| = 10 N&middot;s"
    ],
    finalAnswer: "10 นิวตัน·วินาที (N·s)"
  },
  {
    id: 5,
    category: "momentum",
    topicLabel: "แรงดลเฉลี่ย",
    question: "นักฟุตบอลเตะลูกบอลมวล 0.4 กิโลกรัม ที่วางอยู่นิ่งให้พุ่งออกไปด้วยความเร็ว 25 เมตร/วินาที หากเท้าสัมผัสลูกบอลเป็นเวลา 0.05 วินาที จงหาขนาดของแรงดลเฉลี่ยที่เท้ากระทำต่อลูกบอล",
    answer: 200,
    unit: "N",
    given: "m = 0.4 kg, u = 0 m/s, v = 25 m/s, &Delta;t = 0.05 s",
    formula: "F<sub>avg</sub> = &Delta;p / &Delta;t = m(v &minus; u) / &Delta;t",
    steps: [
      "หาการเปลี่ยนแปลงโมเมนตัมของลูกบอล: &Delta;p = 0.4 &times; (25 &minus; 0) = 10 kg&middot;m/s",
      "หาขนาดแรงดลเฉลี่ย: F<sub>avg</sub> = &Delta;p / &Delta;t = 10 / 0.05",
      "F<sub>avg</sub> = 200 N"
    ],
    finalAnswer: "200 นิวตัน (N)"
  },
  {
    id: 6,
    category: "momentum",
    topicLabel: "การดลจากกราฟ F-t (สามเหลี่ยม)",
    question: "กราฟความสัมพันธ์ระหว่างแรงดล (F) กับเวลา (t) ที่กระทำต่อวัตถุชิ้นหนึ่งมีลักษณะเป็นรูปสามเหลี่ยม โดยมีช่วงเวลาที่แรงกระทำตั้งแต่ t = 0 ถึง t = 0.4 วินาที และมีแรงสูงสุดเท่ากับ 60 นิวตัน จงหาขนาดของการดลทั้งหมดที่เกิดขึ้น",
    answer: 12,
    unit: "N·s",
    given: "กราฟ F-t รูปสามเหลี่ยม ฐาน &Delta;t = 0.4 s, สูง F<sub>max</sub> = 60 N",
    formula: "I = พื้นที่ใต้กราฟ F-t = &frac12; &times; ฐาน &times; สูง",
    steps: [
      "การดลสามารถหาได้จาก \"พื้นที่ใต้กราฟ\" ระหว่างแรง (แกน y) และเวลา (แกน x)",
      "พื้นที่ใต้กราฟเป็นรูปสามเหลี่ยมที่มีฐาน = 0.4 s และความสูง = 60 N",
      "คำนวณพื้นที่: I = &frac12; &times; 0.4 &times; 60 = 12 N&middot;s"
    ],
    blankSvg: `
      <div class="svg-wrap" style="margin:0.55rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="300" height="160" aria-label="กราฟ F-t ข้อ 6">
          <polygon points="50,145 155,32 260,145" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="32" x2="155" y2="32" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="37" text-anchor="end" font-size="12" font-weight="600">60</text>
          <text x="42" y="150" text-anchor="end" font-size="12">0</text>
          <text x="155" y="163" text-anchor="middle" font-size="12" fill="#475569">0.2</text>
          <text x="260" y="163" text-anchor="middle" font-size="12" font-weight="600">0.4</text>
          <text x="294" y="149" font-size="12" font-weight="600">t (s)</text>
          <text x="55" y="19" font-size="12" font-weight="600">F (N)</text>
        </svg>
      </div>
    `,
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:380px;">
        <svg viewBox="0 0 320 190" width="100%" height="170" aria-label="กราฟ F-t ข้อ 6">
          <polygon points="50,150 155,35 260,150" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="150" x2="290" y2="150" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="150" x2="50" y2="15" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="35" x2="155" y2="35" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="40" text-anchor="end" font-size="12" font-weight="600">60</text>
          <text x="42" y="155" text-anchor="end" font-size="12">0</text>
          <text x="155" y="168" text-anchor="middle" font-size="12" fill="#475569">0.2</text>
          <text x="260" y="168" text-anchor="middle" font-size="12" font-weight="600">0.4</text>
          <text x="294" y="154" font-size="12" font-weight="600">t (s)</text>
          <text x="55" y="20" font-size="12" font-weight="600">F (N)</text>
          <text x="155" y="118" text-anchor="middle" font-size="12" fill="#1e40af" font-weight="700">พื้นที่ = 12 N·s</text>
        </svg>
      </div>
    `,
    finalAnswer: "12 นิวตัน·วินาที (N·s)"
  },
  {
    id: 7,
    category: "momentum",
    topicLabel: "กราฟ F-t (สี่เหลี่ยมคางหมู)",
    question: "วัตถุมวล 5 กิโลกรัม กำลังเคลื่อนที่ด้วยความเร็ว 4 เมตร/วินาที ต่อมามีแรงกระทำในทิศเดียวกับการเคลื่อนที่ตามกราฟ F-t โดยช่วงเวลา 0 ถึง 1 วินาที แรงคงที่ 20 นิวตัน จากนั้นช่วงเวลา 1 ถึง 2 วินาที แรงลดลงสม่ำเสมอจนเหลือ 0 นิวตัน จงหาความเร็วของวัตถุที่เวลา t = 2 วินาที",
    answer: 10,
    unit: "m/s",
    given: "m = 5 kg, u = 4 m/s, กราฟ F-t สี่เหลี่ยมคางหมู (คู่ขนาน = 1 s และ 2 s, สูง = 20 N)",
    formula: "I = พื้นที่ใต้กราฟ F-t = m(v &minus; u)",
    steps: [
      "หาการดลจากพื้นที่ใต้กราฟ (แบ่งเป็นสี่เหลี่ยมผืนผ้า + สามเหลี่ยม หรือใช้สูตรสี่เหลี่ยมคางหมู):",
      "พื้นที่ = (20 &times; 1) + (&frac12; &times; 1 &times; 20) = 20 + 10 = 30 N&middot;s",
      "ตั้งสมการการดล: I = m(v &minus; u) &rArr; 30 = 5(v &minus; 4)",
      "6 = v &minus; 4 &rArr; v = 10 m/s"
    ],
    blankSvg: `
      <div class="svg-wrap" style="margin:0.55rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="300" height="160" aria-label="กราฟ F-t ข้อ 7">
          <polygon points="50,145 50,42 155,42 260,145" fill="rgba(22,163,74,0.13)" stroke="#16a34a" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <line x1="155" y1="42" x2="155" y2="145" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="47" text-anchor="end" font-size="12" font-weight="600">20</text>
          <text x="42" y="150" text-anchor="end" font-size="12">0</text>
          <text x="155" y="163" text-anchor="middle" font-size="12" font-weight="600">1</text>
          <text x="260" y="163" text-anchor="middle" font-size="12" font-weight="600">2</text>
          <text x="294" y="149" font-size="12" font-weight="600">t (s)</text>
          <text x="55" y="19" font-size="12" font-weight="600">F (N)</text>
        </svg>
      </div>
    `,
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:380px;">
        <svg viewBox="0 0 320 190" width="100%" height="170" aria-label="กราฟ F-t ข้อ 7">
          <polygon points="50,150 50,45 155,45 260,150" fill="rgba(22,163,74,0.16)" stroke="#16a34a" stroke-width="2.5" />
          <line x1="50" y1="150" x2="290" y2="150" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="150" x2="50" y2="15" stroke="#0f172a" stroke-width="2" />
          <line x1="155" y1="45" x2="155" y2="150" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="50" text-anchor="end" font-size="12" font-weight="600">20</text>
          <text x="42" y="155" text-anchor="end" font-size="12">0</text>
          <text x="155" y="168" text-anchor="middle" font-size="12" font-weight="600">1</text>
          <text x="260" y="168" text-anchor="middle" font-size="12" font-weight="600">2</text>
          <text x="294" y="154" font-size="12" font-weight="600">t (s)</text>
          <text x="55" y="20" font-size="12" font-weight="600">F (N)</text>
          <text x="130" y="112" text-anchor="middle" font-size="12" fill="#15803d" font-weight="700">I = 30 N·s</text>
        </svg>
      </div>
    `,
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 8,
    category: "collision",
    topicLabel: "ชนติดกันไป (วัตถุที่สองนิ่ง)",
    question: "รถทดลองมวล 2 กิโลกรัม เคลื่อนที่ด้วยความเร็ว 6 เมตร/วินาที เข้าชนรถทดลองมวล 4 กิโลกรัม ที่จอดอยู่นิ่งบนรางลื่น หลังชนรถทั้งสองติดกันไป จงหาความเร็วหลังชนของรถทั้งสอง",
    answer: 2,
    unit: "m/s",
    given: "m<sub>1</sub> = 2 kg, u<sub>1</sub> = 6 m/s, m<sub>2</sub> = 4 kg, u<sub>2</sub> = 0 m/s (หลังชนติดกันไป)",
    formula: "m<sub>1</sub>u<sub>1</sub> + m<sub>2</sub>u<sub>2</sub> = (m<sub>1</sub> + m<sub>2</sub>)v",
    steps: [
      "ใช้กฎการอนุรักษ์โมเมนตัม: &Sigma;p<sub>ก่อน</sub> = &Sigma;p<sub>หลัง</sub>",
      "แทนค่า: (2 &times; 6) + (4 &times; 0) = (2 + 4)v",
      "12 = 6v &rArr; v = 12 / 6 = 2 m/s (ทิศเดียวกับรถคันแรก)"
    ],
    finalAnswer: "2 เมตร/วินาที (m/s)"
  },
  {
    id: 9,
    category: "collision",
    topicLabel: "ชนติดกันไป (วิ่งสวนทางกัน)",
    question: "วัตถุ A มวล 3 กิโลกรัม เคลื่อนที่ไปทางขวาด้วยความเร็ว 8 เมตร/วินาที เข้าชนวัตถุ B มวล 2 กิโลกรัม ที่เคลื่อนที่สวนทางมาทางซ้ายด้วยความเร็ว 7 เมตร/วินาที หลังชนวัตถุทั้งสองติดกันไป จงหาขนาดความเร็วหลังชน",
    answer: 2,
    unit: "m/s",
    given: "m<sub>A</sub> = 3 kg, u<sub>A</sub> = +8 m/s (ขวาเป็นบวก), m<sub>B</sub> = 2 kg, u<sub>B</sub> = &minus;7 m/s (ซ้ายเป็นลบ)",
    formula: "m<sub>A</sub>u<sub>A</sub> + m<sub>B</sub>u<sub>B</sub> = (m<sub>A</sub> + m<sub>B</sub>)v",
    steps: [
      "กำหนดทิศไปทางขวาเป็นบวก (+) และทิศไปทางซ้ายเป็นลบ (&minus;)",
      "แทนค่าในสมการอนุรักษ์โมเมนตัม: (3 &times; 8) + (2 &times; (&minus;7)) = (3 + 2)v",
      "24 &minus; 14 = 5v &rArr; 10 = 5v &rArr; v = +2 m/s (เคลื่อนที่ไปทางขวา)"
    ],
    finalAnswer: "2 เมตร/วินาที (ไปทางขวา)"
  },
  {
    id: 10,
    category: "collision",
    topicLabel: "ชนแล้วแยกจากกัน (1 มิติ)",
    question: "วัตถุมวล 4 กิโลกรัม เคลื่อนที่ไปทางขวาด้วยความเร็ว 5 เมตร/วินาที เข้าชนวัตถุมวล 2 กิโลกรัม ที่อยู่นิ่ง หลังชนวัตถุมวล 4 กิโลกรัม ยังคงเคลื่อนที่ไปทางขวาด้วยความเร็ว 2 เมตร/วินาที จงหาความเร็วของวัตถุมวล 2 กิโลกรัม หลังชน",
    answer: 6,
    unit: "m/s",
    given: "m<sub>1</sub> = 4 kg, u<sub>1</sub> = 5 m/s, m<sub>2</sub> = 2 kg, u<sub>2</sub> = 0, v<sub>1</sub> = 2 m/s",
    formula: "m<sub>1</sub>u<sub>1</sub> + m<sub>2</sub>u<sub>2</sub> = m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub>",
    steps: [
      "ตั้งสมการกฎการอนุรักษ์โมเมนตัม: (4 &times; 5) + (2 &times; 0) = (4 &times; 2) + 2v<sub>2</sub>",
      "20 = 8 + 2v<sub>2</sub>",
      "2v<sub>2</sub> = 20 &minus; 8 = 12 &rArr; v<sub>2</sub> = 6 m/s (ไปทางขวา)"
    ],
    finalAnswer: "6 เมตร/วินาที (m/s)"
  },
  {
    id: 11,
    category: "collision",
    topicLabel: "พลังงานจลน์ที่สูญเสียในการชน",
    question: "ลูกบอลมวล 2 กิโลกรัม วิ่งด้วยความเร็ว 6 เมตร/วินาที เข้าชนลูกบอลมวล 4 กิโลกรัม ที่อยู่นิ่งแล้วติดกันไป (ความเร็วร่วมหลังชน 2 เมตร/วินาที) การชนครั้งนี้สูญเสียพลังงานจลน์ไปกี่จูล",
    answer: 24,
    unit: "J",
    given: "m<sub>1</sub> = 2 kg, u<sub>1</sub> = 6 m/s, m<sub>2</sub> = 4 kg, u<sub>2</sub> = 0, ความเร็วหลังชน v = 2 m/s",
    formula: "&Delta;E<sub>k,สูญเสีย</sub> = E<sub>k,ก่อน</sub> &minus; E<sub>k,หลัง</sub>",
    steps: [
      "หาพลังงานจลน์รวมก่อนชน: E<sub>k,ก่อน</sub> = &frac12;(2)(6)<sup>2</sup> + 0 = 36 J",
      "หาพลังงานจลน์รวมหลังชน: E<sub>k,หลัง</sub> = &frac12;(2 + 4)(2)<sup>2</sup> = 3 &times; 4 = 12 J",
      "พลังงานจลน์ที่สูญเสียไป: 36 &minus; 12 = 24 J (เปลี่ยนเป็นความร้อนและเสียง)"
    ],
    finalAnswer: "24 จูล (J)"
  },
  {
    id: 12,
    category: "collision",
    topicLabel: "การชนแบบยืดหยุ่น (มวลเท่ากัน)",
    question: "ลูกแก้วมวล 0.2 กิโลกรัม เคลื่อนที่ด้วยความเร็ว 5 เมตร/วินาที เข้าชนแบบยืดหยุ่นตรงแนวกับลูกแก้วอีกใบที่มีมวล 0.2 กิโลกรัมเท่ากันซึ่งวางอยู่นิ่ง หลังการชนลูกแก้วใบที่สองจะเคลื่อนที่ด้วยความเร็วเท่าใด",
    answer: 5,
    unit: "m/s",
    given: "m<sub>1</sub> = m<sub>2</sub> = 0.2 kg, u<sub>1</sub> = 5 m/s, u<sub>2</sub> = 0 m/s, ชนแบบยืดหยุ่น",
    formula: "เมื่อ m<sub>1</sub> = m<sub>2</sub> และชนแบบยืดหยุ่น วัตถุจะแลกเปลี่ยนความเร็วกัน (v<sub>1</sub> = u<sub>2</sub>, v<sub>2</sub> = u<sub>1</sub>)",
    steps: [
      "สมบัติเฉพาะของการชนแบบยืดหยุ่นตรงแนวเมื่อวัตถุมีมวลเท่ากัน (m<sub>1</sub> = m<sub>2</sub>): วัตถุทั้งสองจะแลกเปลี่ยนความเร็วกัน",
      "ดังนั้น ลูกแก้วใบแรกจะหยุดนิ่ง (v<sub>1</sub> = 0 m/s) และลูกแก้วใบที่สองจะรับความเร็วเดิมไปทั้งหมด",
      "จะได้ v<sub>2</sub> = u<sub>1</sub> = 5 m/s"
    ],
    finalAnswer: "5 เมตร/วินาที (m/s)"
  },
  {
    id: 13,
    category: "collision",
    topicLabel: "การชนแบบยืดหยุ่น (มวลต่างกัน)",
    question: "วัตถุมวล 3 กิโลกรัม เคลื่อนที่ด้วยความเร็ว 6 เมตร/วินาที เข้าชนแบบยืดหยุ่นในหนึ่งมิติกับวัตถุมวล 1 กิโลกรัม ที่อยู่นิ่ง จงหาความเร็วของวัตถุมวล 1 กิโลกรัม หลังการชน",
    answer: 9,
    unit: "m/s",
    given: "m<sub>1</sub> = 3 kg, u<sub>1</sub> = 6 m/s, m<sub>2</sub> = 1 kg, u<sub>2</sub> = 0 m/s, ชนแบบยืดหยุ่น",
    formula: "m<sub>1</sub>u<sub>1</sub> + m<sub>2</sub>u<sub>2</sub> = m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub> และ u<sub>1</sub> + v<sub>1</sub> = u<sub>2</sub> + v<sub>2</sub>",
    steps: [
      "จากกฎการอนุรักษ์โมเมนตัม: 3(6) + 0 = 3v<sub>1</sub> + 1v<sub>2</sub> &rArr; 3v<sub>1</sub> + v<sub>2</sub> = 18  ...(1)",
      "จากการชนแบบยืดหยุ่น 1 มิติ (อนุรักษ์พลังงานจลน์): u<sub>1</sub> + v<sub>1</sub> = u<sub>2</sub> + v<sub>2</sub> &rArr; 6 + v<sub>1</sub> = v<sub>2</sub> &rArr; v<sub>1</sub> = v<sub>2</sub> &minus; 6  ...(2)",
      "แทน (2) ลงใน (1): 3(v<sub>2</sub> &minus; 6) + v<sub>2</sub> = 18 &rArr; 4v<sub>2</sub> &minus; 18 = 18",
      "4v<sub>2</sub> = 36 &rArr; v<sub>2</sub> = 9 m/s (และ v<sub>1</sub> = 3 m/s)"
    ],
    finalAnswer: "9 เมตร/วินาที (m/s)"
  },
  {
    id: 14,
    category: "collision",
    topicLabel: "การชนแบบยืดหยุ่น (เคลื่อนที่ตามกัน)",
    question: "รถทดลอง A มวล 2 กิโลกรัม วิ่งด้วยความเร็ว 8 เมตร/วินาที เข้าชนท้ายรถทดลอง B มวล 2 กิโลกรัม ที่กำลังวิ่งไปทางเดียวกันด้วยความเร็ว 3 เมตร/วินาที แบบยืดหยุ่นสมบูรณ์ หลังชนรถ A จะมีความเร็วเท่าใด",
    answer: 3,
    unit: "m/s",
    given: "m<sub>A</sub> = m<sub>B</sub> = 2 kg, u<sub>A</sub> = 8 m/s, u<sub>B</sub> = 3 m/s, ชนแบบยืดหยุ่น",
    formula: "m<sub>A</sub> = m<sub>B</sub> ชนแบบยืดหยุ่น &rArr; v<sub>A</sub> = u<sub>B</sub> และ v<sub>B</sub> = u<sub>A</sub>",
    steps: [
      "เนื่องจากรถทั้งสองมีมวลเท่ากันและเป็นการชนแบบยืดหยุ่นในหนึ่งมิติ จะเกิดการแลกเปลี่ยนความเร็วกัน",
      "ความเร็วหลังชนของรถ A จะเท่ากับความเร็วก่อนชนของรถ B: v<sub>A</sub> = u<sub>B</sub> = 3 m/s",
      "(สามารถตรวจคำตอบได้: &Sigma;p = 2(8)+2(3) = 22 และหลังชน 2(3)+2(8) = 22 เท่ากัน)"
    ],
    finalAnswer: "3 เมตร/วินาที (m/s)"
  },
  {
    id: 15,
    category: "recoil",
    topicLabel: "การดีดตัวแยกจากกัน (ปืนใหญ่)",
    question: "ปืนใหญ่กระบอกหนึ่งมีมวล 500 กิโลกรัม ยิงกระสุนมวล 5 กิโลกรัม ออกไปในแนวระดับด้วยความเร็ว 200 เมตร/วินาที จงหาอัตราเร็วการถอยหลังของปืนใหญ่ขณะยิง",
    answer: 2,
    unit: "m/s",
    given: "m<sub>ปืน</sub> = 500 kg, m<sub>ลูก</sub> = 5 kg, v<sub>ลูก</sub> = +200 m/s, ก่อนยิงทั้งคู่หยุดนิ่ง",
    formula: "0 = m<sub>ปืน</sub>v<sub>ปืน</sub> + m<sub>ลูก</sub>v<sub>ลูก</sub>",
    steps: [
      "ก่อนยิงระบบอยู่นิ่ง โมเมนตัมรวมเริ่มต้นจึงเป็นศูนย์ (&Sigma;p<sub>ก่อน</sub> = 0)",
      "หลังยิงโมเมนตัมรวมต้องเป็นศูนย์เช่นเดิม: 0 = 500 v<sub>ปืน</sub> + (5 &times; 200)",
      "500 v<sub>ปืน</sub> = &minus;1,000 &rArr; v<sub>ปืน</sub> = &minus;2 m/s",
      "ดังนั้น ปืนใหญ่จะถอยหลังด้วยอัตราเร็ว 2 m/s"
    ],
    finalAnswer: "2 เมตร/วินาที (m/s)"
  },
  {
    id: 16,
    category: "recoil",
    topicLabel: "การดีดตัว (นักสเก็ตน้ำแข็ง)",
    question: "นักสเก็ตน้ำแข็ง A มวล 60 กิโลกรัม และ B มวล 40 กิโลกรัม ยืนนิ่งหันหน้าเข้าหากันบนลานน้ำแข็งลื่น เมื่อทั้งสองใช้มือผลักกัน ทำให้นักสเก็ต B เคลื่อนที่ถอยหลังไปทางขวาด้วยอัตราเร็ว 3 เมตร/วินาที นักสเก็ต A จะเคลื่อนที่ไปทางซ้ายด้วยอัตราเร็วเท่าใด",
    answer: 2,
    unit: "m/s",
    given: "m<sub>A</sub> = 60 kg, m<sub>B</sub> = 40 kg, v<sub>B</sub> = +3 m/s, ก่อนผลักหยุดนิ่ง",
    formula: "m<sub>A</sub>v<sub>A</sub> + m<sub>B</sub>v<sub>B</sub> = 0",
    steps: [
      "ตั้งสมการอนุรักษ์โมเมนตัมของการดีดตัว: 0 = 60 v<sub>A</sub> + 40(3)",
      "60 v<sub>A</sub> = &minus;120 &rArr; v<sub>A</sub> = &minus;2 m/s",
      "เครื่องหมายลบแสดงว่าเคลื่อนที่ไปทางซ้าย ด้วยอัตราเร็ว 2 m/s"
    ],
    finalAnswer: "2 เมตร/วินาที (m/s)"
  },
  {
    id: 17,
    category: "recoil",
    topicLabel: "การดีดตัว + พลังงานจลน์",
    question: "วัตถุ A มวล 1 กิโลกรัม และวัตถุ B มวล 3 กิโลกรัม วางอัดติดกับสปริงเบาแล้วปล่อยให้ดีดตัวแยกออกจากกันบนพื้นราบไร้แรงเสียดทาน หากวัตถุ B เคลื่อนที่ออกไปด้วยอัตราเร็ว 2 เมตร/วินาที วัตถุ A จะมีพลังงานจลน์กี่จูล",
    answer: 18,
    unit: "J",
    given: "m<sub>A</sub> = 1 kg, m<sub>B</sub> = 3 kg, v<sub>B</sub> = 2 m/s",
    formula: "m<sub>A</sub>v<sub>A</sub> = m<sub>B</sub>v<sub>B</sub> และ E<sub>kA</sub> = &frac12;m<sub>A</sub>v<sub>A</sub><sup>2</sup>",
    steps: [
      "จากกฎการอนุรักษ์โมเมนตัมขนาดเท่ากันทิศตรงข้าม: m<sub>A</sub>v<sub>A</sub> = m<sub>B</sub>v<sub>B</sub>",
      "แทนค่าหาอัตราเร็วของ A: 1 &times; v<sub>A</sub> = 3 &times; 2 &rArr; v<sub>A</sub> = 6 m/s",
      "คำนวณพลังงานจลน์ของวัตถุ A: E<sub>kA</sub> = &frac12; &times; 1 &times; (6)<sup>2</sup> = 18 J"
    ],
    finalAnswer: "18 จูล (J)"
  },
  {
    id: 18,
    category: "recoil",
    topicLabel: "การชนใน 2 มิติ (มุมฉาก)",
    question: "รถยนต์ A มวล 1,000 กิโลกรัม แล่นไปทางทิศตะวันออก (แกน +x) ด้วยความเร็ว 8 เมตร/วินาที ชนประสานงากับรถยนต์ B มวล 1,000 กิโลกรัม ที่แล่นมาทางทิศเหนือ (แกน +y) ด้วยความเร็ว 6 เมตร/วินาที ณ ทางแยกแล้วไถลติดกันไป จงหาขนาดความเร็วของซากรถทั้งสองหลังชน",
    answer: 5,
    unit: "m/s",
    given: "m<sub>A</sub> = 1,000 kg (u<sub>Ax</sub> = 8 m/s), m<sub>B</sub> = 1,000 kg (u<sub>By</sub> = 6 m/s)",
    formula: "p<sub>รวม</sub> = &radic;(p<sub>x</sub><sup>2</sup> + p<sub>y</sub><sup>2</sup>) = (m<sub>A</sub> + m<sub>B</sub>)v",
    steps: [
      "หาโมเมนตัมรวมในแต่ละแกน: p<sub>x</sub> = 1,000 &times; 8 = 8,000 kg&middot;m/s และ p<sub>y</sub> = 1,000 &times; 6 = 6,000 kg&middot;m/s",
      "รวมโมเมนตัมเวกเตอร์ที่ตั้งฉากกันด้วยพีทาโغรัส: p<sub>รวม</sub> = &radic;(8,000<sup>2</sup> + 6,000<sup>2</sup>) = 10,000 kg&middot;m/s",
      "หลังชนติดกันไป (มวลรวม = 2,000 kg): v = p<sub>รวม</sub> / (m<sub>A</sub> + m<sub>B</sub>) = 10,000 / 2,000 = 5 m/s"
    ],
    finalAnswer: "5 เมตร/วินาที (m/s)"
  },
  {
    id: 19,
    category: "recoil",
    topicLabel: "ประยุกต์ร่วมบทที่ 5 (ลูกตุ้มขีปนาวุธ)",
    question: "ยิงลูกปืนมวล 0.02 กิโลกรัม ด้วยความเร็ว 200 เมตร/วินาที เข้าฝังในแท่งไม้มวล 0.98 กิโลกรัม ที่แขวนห้อยอยู่นิ่งด้วยเชือกเบา (g = 10 m/s²) หลังกระสุนฝังในแท่งไม้แล้ว แท่งไม้และลูกปืนจะแกว่งขึ้นไปได้สูงจากระดับเดิมกี่เมตร",
    answer: 0.8,
    unit: "m",
    given: "m<sub>1</sub> = 0.02 kg, u<sub>1</sub> = 200 m/s, m<sub>2</sub> = 0.98 kg, u<sub>2</sub> = 0, g = 10 m/s²",
    formula: "ช่วงชน: m<sub>1</sub>u<sub>1</sub> = (m<sub>1</sub> + m<sub>2</sub>)v &nbsp;|&nbsp; ช่วงแกว่งขึ้น (บทที่ 5): &frac12;Mv<sup>2</sup> = Mgh",
    steps: [
      "ขั้นตอนที่ 1 (กฎการอนุรักษ์โมเมนตัมขณะชนฝัง): 0.02 &times; 200 = (0.02 + 0.98)v",
      "4 = 1.00 &times; v &rArr; ความเร็วร่วมหลังฝังทันทีคือ v = 4 m/s",
      "ขั้นตอนที่ 2 (กฎการอนุรักษ์พลังงานกลจากบทที่ 5 ขณะแกว่งขึ้น): &frac12;Mv<sup>2</sup> = Mgh &rArr; h = v<sup>2</sup> / (2g)",
      "แทนค่า: h = 4<sup>2</sup> / (2 &times; 10) = 16 / 20 = 0.8 m"
    ],
    finalAnswer: "0.8 เมตร (m)"
  },
  {
    id: 20,
    category: "recoil",
    topicLabel: "ประยุกต์ร่วมบทที่ 5 (ชน + พื้นฝืด)",
    question: "วัตถุ A มวล 2 กิโลกรัม เคลื่อนที่ด้วยความเร็ว 10 เมตร/วินาที เข้าชนวัตถุ B มวล 3 กิโลกรัม ที่อยู่นิ่งแล้วติดกันไป จากนั้นไถลเข้าสู่บริเวณพื้นฝืดที่มีแรงเสียดทานรวมกระทำ 20 นิวตัน วัตถุทั้งสองจะไถลไปบนพื้นฝืดได้ไกลกี่เมตรก่อนหยุดนิ่ง",
    answer: 2,
    unit: "m",
    given: "m<sub>A</sub> = 2 kg, u<sub>A</sub> = 10 m/s, m<sub>B</sub> = 3 kg, f = 20 N, สุดท้ายหยุดนิ่ง (v<sub>สุดท้าย</sub> = 0)",
    formula: "ช่วงชน: m<sub>A</sub>u<sub>A</sub> = (m<sub>A</sub> + m<sub>B</sub>)v &nbsp;|&nbsp; ช่วงไถล (บทที่ 5): W<sub>f</sub> = &Delta;E<sub>k</sub>",
    steps: [
      "ขั้นตอนที่ 1 (อนุรักษ์โมเมนตัมขณะชน): 2 &times; 10 = (2 + 3)v &rArr; 20 = 5v &rArr; v = 4 m/s",
      "ขั้นตอนที่ 2 (ทฤษฎีบทงานและพลังงานจลน์จากบทที่ 5): &minus;f &middot; s = 0 &minus; &frac12;Mv<sup>2</sup>",
      "แทนค่า (M = 5 kg): &minus;20 &times; s = &minus;&frac12; &times; 5 &times; (4)<sup>2</sup> = &minus;40",
      "s = 40 / 20 = 2 m"
    ],
    finalAnswer: "2 เมตร (m)"
  }
];

const EXERCISES_CH5 = [
  {
    id: 1,
    category: "work",
    topicLabel: "งาน (Work)",
    question: "ออกแรง 50 N ผลักกล่องใบหนึ่งให้เคลื่อนที่ไปตามพื้นราบในทิศทางเดียวกับแนวแรงได้ระยะทาง 10 m จงหางานที่ทำในการผลักกล่อง",
    answer: 500,
    unit: "J",
    given: "F = 50 N, s = 10 m, แรงและการกระจัดมีทิศทางเดียวกัน (&theta; = 0°)",
    formula: "W = F &middot; s &middot; cos(&theta;)",
    steps: [
      "เนื่องจากแรงผลักมีทิศเดียวกับการเคลื่อนที่ของกล่อง จะได้มุมระหว่างแรงและการกระจัด &theta; = 0° (cos 0° = 1)",
      "แทนค่าลงในสมการ: W = 50 &times; 10 &times; cos(0°)",
      "W = 50 &times; 10 &times; 1 = 500 J"
    ],
    finalAnswer: "500 จูล (J)"
  },
  {
    id: 2,
    category: "work",
    topicLabel: "งานทำมุมกับแนวระดับ",
    question: "ชายคนหนึ่งลากกระเป๋าด้วยแรง 100 N โดยแนวแรงทำมุม 60 องศากับแนวระดับ หากกระเป๋าเคลื่อนที่ไปตามพื้นราบได้ระยะทาง 20 m จงหางานที่ชายคนนี้ทำ (กำหนด cos 60° = 0.5)",
    answer: 1000,
    unit: "J",
    given: "F = 100 N, s = 20 m, &theta; = 60°, cos 60° = 0.5",
    formula: "W = F &middot; s &middot; cos(&theta;)",
    steps: [
      "แตกแรงเข้าสู่แนวระดับ (แนวเดียวกับการกระจัด) จะได้องค์ประกอบของแรงคือ F cos 60°",
      "แทนค่าลงในสมการ: W = 100 &times; 20 &times; cos(60°)",
      "W = 100 &times; 20 &times; 0.5 = 1,000 J"
    ],
    finalAnswer: "1,000 จูล (J)"
  },
  {
    id: 3,
    category: "work",
    topicLabel: "งานในการยกวัตถุ",
    question: "ปั้นจั่นยกวัสดุก่อสร้างมวล 500 kg ขึ้นไปในแนวดิ่งด้วยความเร็วคงที่เป็นระยะทาง 15 m จงหางานที่ปั้นจั่นทำ (กำหนด g = 10 m/s²)",
    answer: 75000,
    unit: "J",
    given: "m = 500 kg, s = 15 m, ความเร็วคงที่ (a = 0), g = 10 m/s²",
    formula: "F = mg และ W = F &middot; s &middot; cos(&theta;)",
    steps: [
      "วัตถุเคลื่อนที่ขึ้นด้วยความเร็วคงที่ แสดงว่าแรงลัพธ์เป็นศูนย์ (&Sigma;F = 0) ดังนั้นขนาดแรงดึงของปั้นจั่นจะเท่ากับน้ำหนักของวัตถุ: F = mg = 500 &times; 10 = 5,000 N",
      "แรงดึงมีทิศชี้ขึ้น ซึ่งเป็นทิศเดียวกับการกระจัด (&theta; = 0°, cos 0° = 1)",
      "คำนวณหางาน: W = 5,000 &times; 15 &times; 1 = 75,000 J (หรือ 75 kJ)"
    ],
    finalAnswer: "75,000 จูล (หรือ 75 กิโลจูล)"
  },
  {
    id: 4,
    category: "work",
    topicLabel: "งานเป็นลบ (แรงเสียดทาน)",
    question: "กล่องใบหนึ่งไถลไปบนพื้นที่มีความฝืด โดยมีแรงเสียดทานกระทำต่อกล่อง 20 N กล่องไถลไปได้ระยะทาง 5 m จงหางานเนื่องจากแรงเสียดทาน",
    answer: -100,
    unit: "J",
    given: "แรงเสียดทาน f = 20 N, ระยะทาง s = 5 m, ทิศทางต้านการเคลื่อนที่ (&theta; = 180°)",
    formula: "W<sub>f</sub> = f &middot; s &middot; cos(180°)",
    steps: [
      "แรงเสียดทานมีทิศตรงข้ามกับการกระจัดของกล่องเสมอ ดังนั้น &theta; = 180° (cos 180° = &minus;1)",
      "แทนค่าลงในสมการ: W<sub>f</sub> = 20 &times; 5 &times; (&minus;1)",
      "W<sub>f</sub> = &minus;100 J (เครื่องหมายลบแสดงว่าเป็นงานที่ต้านการเคลื่อนที่)"
    ],
    finalAnswer: "-100 จูล (J)"
  },
  {
    id: 5,
    category: "work",
    topicLabel: "งานเป็นศูนย์ (แรงตั้งฉาก)",
    question: "นักเรียนคนหนึ่งแบกกระเป๋ามวล 5 kg เดินไปตามแนวระดับด้วยความเร็วคงที่เป็นระยะทาง 50 m จงหางานที่นักเรียนทำในการแบกกระเป๋า",
    answer: 0,
    unit: "J",
    given: "m = 5 kg, s = 50 m (ในแนวระดับ), แรงพยุงกระเป๋ามีทิศชี้ขึ้นในแนวดิ่ง",
    formula: "W = F &middot; s &middot; cos(&theta;)",
    steps: [
      "แรงที่นักเรียนใช้แบกกระเป๋ามีทิศชี้ขึ้นในแนวดิ่ง (F = mg = 5 &times; 10 = 50 N)",
      "แต่นักเรียนเดินไปตามแนวระดับ ทำให้ทิศของแรงตั้งฉากกับทิศของการกระจัด (&theta; = 90°)",
      "เนื่องจาก cos 90° = 0 จะได้ W = 50 &times; 50 &times; cos(90°) = 0 J"
    ],
    finalAnswer: "0 จูล (J)"
  },
  {
    id: 6,
    category: "work",
    topicLabel: "หางาน/ระยะทาง",
    question: "หากออกแรง 200 N ดันรถเข็นให้เคลื่อนที่ไปในทิศทางเดียวกับแรง และพบว่างานที่เกิดขึ้นมีค่าเท่ากับ 1,000 J รถเข็นคันนี้เคลื่อนที่ไปได้ระยะทางเท่าใด",
    answer: 5,
    unit: "m",
    given: "F = 200 N, W = 1,000 J, ทิศทางเดียวกับแรง (&theta; = 0°)",
    formula: "W = F &middot; s &middot; cos(0°) &rArr; s = W / F",
    steps: [
      "แทนค่าในสมการงาน: 1,000 = 200 &times; s &times; cos(0°)",
      "1,000 = 200 &times; s &times; 1",
      "ย้ายข้างเพื่อหาค่า s: s = 1,000 / 200 = 5 m"
    ],
    finalAnswer: "5 เมตร (m)"
  },
  {
    id: 7,
    category: "work",
    topicLabel: "หางาน/ขนาดของแรง",
    question: "เครื่องจักรกลทำงานได้ 4,500 J ในการดึงวัตถุให้เคลื่อนที่ไปตามแนวระดับเป็นระยะทาง 15 m ในทิศทางเดียวกับแรง จงหาขนาดของแรงที่เครื่องจักรนี้ใช้",
    answer: 300,
    unit: "N",
    given: "W = 4,500 J, s = 15 m, ทิศทางเดียวกับแรง (&theta; = 0°)",
    formula: "W = F &middot; s &middot; cos(0°) &rArr; F = W / s",
    steps: [
      "แทนค่าลงในสมการ: 4,500 = F &times; 15 &times; 1",
      "ย้ายข้างเพื่อหาค่า F: F = 4,500 / 15 = 300 N"
    ],
    finalAnswer: "300 นิวตัน (N)"
  },
  {
    id: 8,
    category: "work",
    topicLabel: "งานบนพื้นเอียง",
    question: "ออกแรงดันวัตถุมวล 10 kg ขึ้นไปตามพื้นเอียงที่ไม่มีแรงเสียดทาน ด้วยความเร็วคงที่ จนวัตถุไปถึงจุดสูงสุดซึ่งอยู่ห่างจากพื้นดินในแนวดิ่ง 3 m จงหางานที่ใช้ในการดันวัตถุ (กำหนด g = 10 m/s²)",
    answer: 300,
    unit: "J",
    given: "m = 10 kg, h = 3 m, พื้นเอียงลื่น (ไม่มีแรงเสียดทาน), ความเร็วคงที่, g = 10 m/s²",
    formula: "W = mgh (งานเปลี่ยนเป็นพลังงานศักย์โน้มถ่วงทั้งหมด)",
    steps: [
      "เนื่องจากพื้นเอียงไม่มีแรงเสียดทานและเคลื่อนที่ด้วยความเร็วคงที่ (&Delta;E<sub>k</sub> = 0) งานที่ใช้ดันวัตถุทั้งหมดจะเปลี่ยนไปเป็นพลังงานศักย์โน้มถ่วงที่เพิ่มขึ้น",
      "(หรือคิดจากแรงดัน F = mg sin&alpha; และระยะทางตามพื้นเอียง s = h / sin&alpha; จะได้ W = F &middot; s = mg sin&alpha; &times; (h / sin&alpha;) = mgh)",
      "แทนค่า: W = 10 &times; 10 &times; 3 = 300 J"
    ],
    finalAnswer: "300 จูล (J)"
  },
  {
    id: 9,
    category: "work",
    topicLabel: "งานลัพธ์",
    question: "ออกแรง 80 N ดันตู้ไปข้างหน้าบนพื้นราบที่มีแรงเสียดทาน 30 N หากตู้เคลื่อนที่ไปได้ระยะทาง 4 m จงหางานลัพธ์ที่กระทำต่อตู้",
    answer: 200,
    unit: "J",
    given: "แรงดัน F = 80 N, แรงเสียดทาน f = 30 N, ระยะทาง s = 4 m",
    formula: "W<sub>net</sub> = F<sub>net</sub> &middot; s = (F &minus; f) &middot; s",
    steps: [
      "วิธีที่ 1 (หาแรงลัพธ์ก่อน): F<sub>net</sub> = 80 &minus; 30 = 50 N (ทิศไปข้างหน้า)",
      "หางานลัพธ์: W<sub>net</sub> = 50 &times; 4 = 200 J",
      "วิธีที่ 2 (คิดงานแยกแล้วรวม): W<sub>ดัน</sub> = 80 &times; 4 = 320 J และ W<sub>เสียดทาน</sub> = &minus;30 &times; 4 = &minus;120 J รวมเป็น W<sub>net</sub> = 320 + (&minus;120) = 200 J"
    ],
    finalAnswer: "200 จูล (J)"
  },
  {
    id: 10,
    category: "work",
    topicLabel: "งานจากกราฟ F-s",
    question: "กราฟความสัมพันธ์ระหว่างแรงที่กระทำต่อวัตถุในแนวแกน y และการกระจัดในแนวแกน x มีลักษณะเป็นเส้นตรงที่เริ่มจากแรง 0 N เพิ่มขึ้นอย่างสม่ำเสมอจนถึง 40 N เมื่อการกระจัดเป็น 10 m จงหางานทั้งหมดที่กระทำต่อวัตถุนี้",
    answer: 200,
    unit: "J",
    given: "กราฟ F-s เป็นเส้นตรงจาก (0, 0) ถึง (10 m, 40 N)",
    formula: "W = พื้นที่ใต้กราฟ F-s = &frac12; &times; ฐาน &times; สูง",
    steps: [
      "งานที่เกิดจากแรงไม่คงที่สามารถหาได้จาก \"พื้นที่ใต้กราฟ\" ระหว่างแรง (แกน y) และการกระจัด (แกน x)",
      "พื้นที่ใต้กราฟมีลักษณะเป็นรูปสามเหลี่ยมมุมฉาก ที่มีฐานยาว = 10 m และความสูง = 40 N",
      "คำนวณพื้นที่: W = &frac12; &times; 10 &times; 40 = 200 J"
    ],
    blankSvg: `
      <div class="svg-wrap" style="margin:0.55rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="300" height="160" aria-label="กราฟ F-s ข้อ 10">
          <polygon points="50,145 260,145 260,32" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="32" x2="260" y2="32" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="37" text-anchor="end" font-size="12" font-weight="600">40</text>
          <text x="42" y="150" text-anchor="end" font-size="12">0</text>
          <text x="260" y="163" text-anchor="middle" font-size="12" font-weight="600">10</text>
          <text x="295" y="149" font-size="12" font-weight="600">s (m)</text>
          <text x="55" y="19" font-size="12" font-weight="600">F (N)</text>
        </svg>
      </div>
    `,
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:380px;">
        <svg viewBox="0 0 320 190" width="100%" height="170" aria-label="กราฟ F-s ข้อ 10">
          <polygon points="50,150 260,150 260,35" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="150" x2="290" y2="150" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="150" x2="50" y2="15" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="35" x2="260" y2="35" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="40" text-anchor="end" font-size="12" font-weight="600">40</text>
          <text x="42" y="155" text-anchor="end" font-size="12">0</text>
          <text x="260" y="168" text-anchor="middle" font-size="12" font-weight="600">10</text>
          <text x="295" y="154" font-size="12" font-weight="600">s (m)</text>
          <text x="55" y="20" font-size="12" font-weight="600">F (N)</text>
          <text x="190" y="118" text-anchor="middle" font-size="12" fill="#1e40af" font-weight="700">พื้นที่ = 200 J</text>
        </svg>
      </div>
    `,
    finalAnswer: "200 จูล (J)"
  },
  {
    id: 11,
    category: "energy",
    topicLabel: "พลังงานจลน์",
    question: "รถยนต์มวล 1,200 กิโลกรัม กำลังแล่นด้วยความเร็ว 20 เมตร/วินาที รถยนต์คันนี้มีพลังงานจลน์เท่าใด",
    answer: 240000,
    unit: "J",
    given: "m = 1,200 kg, v = 20 m/s",
    formula: "E<sub>k</sub> = &frac12; &middot; m &middot; v<sup>2</sup>",
    steps: [
      "แทนค่าลงในสมการพลังงานจลน์: E<sub>k</sub> = &frac12; &times; 1,200 &times; (20)<sup>2</sup>",
      "E<sub>k</sub> = 600 &times; 400 = 240,000 J (หรือ 240 kJ)"
    ],
    finalAnswer: "240,000 จูล (หรือ 240 กิโลจูล)"
  },
  {
    id: 12,
    category: "energy",
    topicLabel: "พลังงานจลน์ (หาความเร็ว)",
    question: "วัตถุมวล 2 กิโลกรัม มีพลังงานจลน์ 100 จูล วัตถุก้อนนี้กำลังเคลื่อนที่ด้วยความเร็วเท่าใด",
    answer: 10,
    unit: "m/s",
    given: "m = 2 kg, E<sub>k</sub> = 100 J",
    formula: "E<sub>k</sub> = &frac12; &middot; m &middot; v<sup>2</sup>",
    steps: [
      "แทนค่าลงในสมการ: 100 = &frac12; &times; 2 &times; v<sup>2</sup>",
      "100 = 1 &times; v<sup>2</sup> &rArr; v<sup>2</sup> = 100",
      "ถอดรากที่สอง (ขนาดความเร็วเป็นบวก): v = &radic;100 = 10 m/s"
    ],
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 13,
    category: "energy",
    topicLabel: "พลังงานศักย์โน้มถ่วง",
    question: "กระถางต้นไม้มวล 5 กิโลกรัม วางอยู่บนระเบียงชั้น 2 ซึ่งอยู่สูงจากพื้นดิน 4 เมตร กระถางใบนี้มีพลังงานศักย์โน้มถ่วงเทียบกับพื้นดินเท่าใด",
    answer: 200,
    unit: "J",
    given: "m = 5 kg, h = 4 m, g = 10 m/s²",
    formula: "E<sub>p</sub> = mgh",
    steps: [
      "แทนค่าลงในสมการพลังงานศักย์โน้มถ่วง: E<sub>p</sub> = 5 &times; 10 &times; 4",
      "E<sub>p</sub> = 200 J"
    ],
    finalAnswer: "200 จูล (J)"
  },
  {
    id: 14,
    category: "energy",
    topicLabel: "พลังงานศักย์โน้มถ่วงที่เพิ่มขึ้น",
    question: "นักเรียนยกกล่องมวล 10 กิโลกรัม จากพื้นโต๊ะที่สูง 1 เมตร ไปวางบนชั้นวางของที่สูงจากพื้น 3 เมตร พลังงานศักย์โน้มถ่วงของกล่องใบนี้เพิ่มขึ้นเท่าใด",
    answer: 200,
    unit: "J",
    given: "m = 10 kg, h<sub>1</sub> = 1 m, h<sub>2</sub> = 3 m, g = 10 m/s²",
    formula: "&Delta;E<sub>p</sub> = mg(h<sub>2</sub> &minus; h<sub>1</sub>)",
    steps: [
      "หาความสูงที่เปลี่ยนแปลง: &Delta;h = 3 &minus; 1 = 2 m",
      "คำนวณพลังงานศักย์ที่เพิ่มขึ้น: &Delta;E<sub>p</sub> = 10 &times; 10 &times; 2 = 200 J",
      "(หรือคิดแยก: E<sub>p1</sub> = 10 &times; 10 &times; 1 = 100 J และ E<sub>p2</sub> = 10 &times; 10 &times; 3 = 300 J ดังนั้นเพิ่มขึ้น 300 &minus; 100 = 200 J)"
    ],
    finalAnswer: "200 จูล (J)"
  },
  {
    id: 15,
    category: "energy",
    topicLabel: "พลังงานศักย์ยืดหยุ่น",
    question: "สปริงตัวหนึ่งมีค่านิจสปริง 400 นิวตัน/เมตร เมื่อออกแรงดึงให้สปริงยืดออกจากตำแหน่งสมดุล 0.1 เมตร จะมีพลังงานศักย์ยืดหยุ่นสะสมอยู่ในสปริงเท่าใด",
    answer: 2,
    unit: "J",
    given: "k = 400 N/m, x = 0.1 m",
    formula: "E<sub>p</sub> = &frac12; &middot; k &middot; x<sup>2</sup>",
    steps: [
      "แทนค่าลงในสมการพลังงานศักย์ยืดหยุ่น: E<sub>p</sub> = &frac12; &times; 400 &times; (0.1)<sup>2</sup>",
      "E<sub>p</sub> = 200 &times; 0.01 = 2 J"
    ],
    finalAnswer: "2 จูล (J)"
  },
  {
    id: 16,
    category: "conservation",
    topicLabel: "กฎการอนุรักษ์พลังงานกล",
    question: "ปล่อยลูกบอลจากหน้าต่างที่อยู่สูงจากพื้น 5 เมตร (กำหนดให้ไม่มีแรงต้านอากาศ) ขณะที่ลูกบอลกำลังจะกระทบพื้นดิน ลูกบอลจะมีความเร็วเท่าใด",
    answer: 10,
    unit: "m/s",
    given: "h<sub>1</sub> = 5 m, ปล่อยจากหยุดนิ่ง (v<sub>1</sub> = 0), พื้นดิน (h<sub>2</sub> = 0), g = 10 m/s²",
    formula: "E<sub>1</sub> = E<sub>2</sub> &rArr; mgh<sub>1</sub> = &frac12;mv<sub>2</sub><sup>2</sup>",
    steps: [
      "ไม่มีแรงต้านอากาศ พลังงานกลรวมจึงคงที่: E<sub>p1</sub> + E<sub>k1</sub> = E<sub>p2</sub> + E<sub>k2</sub>",
      "ที่จุดปล่อย v<sub>1</sub> = 0 (E<sub>k1</sub> = 0) และที่พื้น h<sub>2</sub> = 0 (E<sub>p2</sub> = 0) จะได้ mgh<sub>1</sub> = &frac12;mv<sub>2</sub><sup>2</sup>",
      "ตัดมวล m ทั้งสองข้าง: gh<sub>1</sub> = &frac12;v<sub>2</sub><sup>2</sup>",
      "แทนค่า: 10 &times; 5 = &frac12;v<sub>2</sub><sup>2</sup> &rArr; 50 = &frac12;v<sub>2</sub><sup>2</sup> &rArr; v<sub>2</sub><sup>2</sup> = 100",
      "จะได้ v<sub>2</sub> = &radic;100 = 10 m/s"
    ],
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 17,
    category: "conservation",
    topicLabel: "กฎการอนุรักษ์พลังงานกล",
    question: "โยนก้อนหินมวล 0.5 กิโลกรัม ขึ้นไปในแนวดิ่งด้วยความเร็วต้น 20 เมตร/วินาที ก้อนหินจะขึ้นไปได้สูงสุดกี่เมตรนับจากจุดที่โยน",
    answer: 20,
    unit: "m",
    given: "m = 0.5 kg, v<sub>1</sub> = 20 m/s (ที่จุดโยน h<sub>1</sub> = 0), ที่จุดสูงสุด v<sub>2</sub> = 0, g = 10 m/s²",
    formula: "E<sub>1</sub> = E<sub>2</sub> &rArr; &frac12;mv<sub>1</sub><sup>2</sup> = mgh<sub>2</sub>",
    steps: [
      "ที่จุดโยนมีเฉพาะพลังงานจลน์ (h<sub>1</sub> = 0) และที่จุดสูงสุดความเร็วเป็นศูนย์ (v<sub>2</sub> = 0) จึงมีเฉพาะพลังงานศักย์โน้มถ่วง",
      "ตั้งสมการอนุรักษ์พลังงาน: &frac12;mv<sub>1</sub><sup>2</sup> = mgh<sub>2</sub> (ตัด m ทั้งสองข้าง)",
      "แทนค่า: &frac12; &times; (20)<sup>2</sup> = 10 &times; h<sub>2</sub>",
      "&frac12; &times; 400 = 10 h<sub>2</sub> &rArr; 200 = 10 h<sub>2</sub> &rArr; h<sub>2</sub> = 20 m"
    ],
    finalAnswer: "20 เมตร (m)"
  },
  {
    id: 18,
    category: "conservation",
    topicLabel: "กฎการอนุรักษ์พลังงานกล",
    question: "กล่องใบหนึ่งไถลลงมาจากจุดสูงสุดของพื้นเอียงที่ไม่มีความฝืด ซึ่งอยู่สูงจากระดับพื้นดิน 3.2 เมตร เมื่อกล่องไถลมาถึงปลายสุดของพื้นเอียงด้านล่าง จะมีความเร็วเท่าใด",
    answer: 8,
    unit: "m/s",
    given: "h<sub>1</sub> = 3.2 m, v<sub>1</sub> = 0 (เริ่มไถลจากจุดสูงสุด), พื้นล่าง h<sub>2</sub> = 0, g = 10 m/s²",
    formula: "E<sub>1</sub> = E<sub>2</sub> &rArr; mgh<sub>1</sub> = &frac12;mv<sub>2</sub><sup>2</sup>",
    steps: [
      "พื้นเอียงไม่มีความฝืด จึงใช้กฎการอนุรักษ์พลังงานกลได้โดยตรง",
      "mgh<sub>1</sub> = &frac12;mv<sub>2</sub><sup>2</sup> (ตัดมวล m ทั้งสองข้าง)",
      "แทนค่า: 10 &times; 3.2 = &frac12;v<sub>2</sub><sup>2</sup> &rArr; 32 = &frac12;v<sub>2</sub><sup>2</sup>",
      "v<sub>2</sub><sup>2</sup> = 64 &rArr; v<sub>2</sub> = &radic;64 = 8 m/s"
    ],
    finalAnswer: "8 เมตร/วินาที (m/s)"
  },
  {
    id: 19,
    category: "conservation",
    topicLabel: "อนุรักษ์พลังงาน (สปริง)",
    question: "วัตถุมวล 2 กิโลกรัม เคลื่อนที่บนพื้นราบที่ไม่มีความฝืดด้วยความเร็ว 4 เมตร/วินาที เข้าชนสปริงในแนวระดับซึ่งมีค่านิจสปริง 800 นิวตัน/เมตร สปริงจะหดตัวเข้าไปได้มากที่สุดกี่เมตร",
    answer: 0.2,
    unit: "m",
    given: "m = 2 kg, v = 4 m/s, k = 800 N/m, เมื่อหดตัวมากที่สุด v<sub>2</sub> = 0",
    formula: "E<sub>k1</sub> = E<sub>p2</sub> &rArr; &frac12;mv<sup>2</sup> = &frac12;kx<sup>2</sup>",
    steps: [
      "เมื่อสปริงหดตัวมากที่สุด วัตถุจะหยุดนิ่งชั่วขณะ พลังงานจลน์ทั้งหมดจึงเปลี่ยนเป็นพลังงานศักย์ยืดหยุ่นของสปริง",
      "&frac12;mv<sup>2</sup> = &frac12;kx<sup>2</sup> (ตัด &frac12; ทั้งสองข้าง จะได้ mv<sup>2</sup> = kx<sup>2</sup>)",
      "แทนค่า: 2 &times; (4)<sup>2</sup> = 800 &times; x<sup>2</sup>",
      "32 = 800 x<sup>2</sup> &rArr; x<sup>2</sup> = 32 / 800 = 4 / 100 = 0.04",
      "ถอดรากที่สอง: x = &radic;0.04 = 0.2 m"
    ],
    finalAnswer: "0.2 เมตร (m)"
  },
  {
    id: 20,
    category: "conservation",
    topicLabel: "ทฤษฎีบทงานและพลังงานจลน์",
    question: "กล่องมวล 5 กิโลกรัม เคลื่อนที่ไปบนพื้นราบด้วยความเร็ว 10 เมตร/วินาที ไถลไปบนพื้นที่มีความฝืด หากพื้นมีแรงเสียดทานกระทำต่อกล่อง 25 นิวตัน กล่องจะไถลไปได้ไกลกี่เมตรก่อนจะหยุดนิ่ง",
    answer: 10,
    unit: "m",
    given: "m = 5 kg, v<sub>1</sub> = 10 m/s, f = 25 N, หยุดนิ่ง (v<sub>2</sub> = 0)",
    formula: "W<sub>net</sub> = &Delta;E<sub>k</sub> = E<sub>k2</sub> &minus; E<sub>k1</sub>",
    steps: [
      "แรงลัพธ์ที่กระทำในแนวการเคลื่อนที่มีเพียงแรงเสียดทาน (ทิศตรงข้ามการเคลื่อนที่) ดังนั้น W<sub>net</sub> = &minus;f &middot; s",
      "ตั้งสมการทฤษฎีบทงานและพลังงานจลน์: &minus;f &middot; s = &frac12;mv<sub>2</sub><sup>2</sup> &minus; &frac12;mv<sub>1</sub><sup>2</sup>",
      "แทนค่า (โดย v<sub>2</sub> = 0): &minus;25 &times; s = 0 &minus; (&frac12; &times; 5 &times; 10<sup>2</sup>)",
      "&minus;25s = &minus;250 &rArr; s = 250 / 25 = 10 m"
    ],
    finalAnswer: "10 เมตร (m)"
  }
];
