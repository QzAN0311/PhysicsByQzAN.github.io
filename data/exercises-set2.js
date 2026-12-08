// =========================================================
// Exercise Set 2: ฝึกเสริมทักษะ (Chapters 4, 5, 6 & 7 — 80 Questions)
// =========================================================

const EXERCISES_CH4_SET2 = [
  {
    id: 1,
    category: "trans",
    topicLabel: "ศูนย์กลางมวล (1 มิติ)",
    question: "วางมวล 3 กิโลกรัม ที่ตำแหน่ง x = 0 เมตร และวางมวล 7 กิโลกรัม ที่ตำแหน่ง x = 10 เมตร จุดศูนย์กลางมวลของระบบนี้อยู่ที่ตำแหน่ง x กี่เมตร",
    answer: 7,
    unit: "m",
    given: "m<sub>1</sub> = 3 kg (x<sub>1</sub> = 0 m), m<sub>2</sub> = 7 kg (x<sub>2</sub> = 10 m)",
    formula: "x<sub>cm</sub> = (m<sub>1</sub>x<sub>1</sub> + m<sub>2</sub>x<sub>2</sub>) / (m<sub>1</sub> + m<sub>2</sub>)",
    steps: [
      "แทนค่าลงในสมการ: x<sub>cm</sub> = [(3 &times; 0) + (7 &times; 10)] / (3 + 7)",
      "x<sub>cm</sub> = 70 / 10 = 7 m"
    ],
    finalAnswer: "7 เมตร (m)"
  },
  {
    id: 2,
    category: "trans",
    topicLabel: "ศูนย์กลางมวล (3 ก้อน)",
    question: "อนุภาค 3 ก้อนมีมวล 2, 3 และ 5 กิโลกรัม วางบนแกน x ที่ตำแหน่ง x = 0, 2 และ 4 เมตร ตามลำดับ จุดศูนย์กลางมวลอยู่ที่ตำแหน่ง x กี่เมตร",
    answer: 2.6,
    unit: "m",
    given: "m<sub>1</sub> = 2 kg (0 m), m<sub>2</sub> = 3 kg (2 m), m<sub>3</sub> = 5 kg (4 m)",
    formula: "x<sub>cm</sub> = &Sigma;(m<sub>i</sub>x<sub>i</sub>) / &Sigma;m<sub>i</sub>",
    steps: [
      "คำนวณผลรวม m<sub>i</sub>x<sub>i</sub> = (2 &times; 0) + (3 &times; 2) + (5 &times; 4) = 0 + 6 + 20 = 26 kg&middot;m",
      "มวลรวม = 2 + 3 + 5 = 10 kg &rArr; x<sub>cm</sub> = 26 / 10 = 2.6 m"
    ],
    finalAnswer: "2.6 เมตร (m)"
  },
  {
    id: 3,
    category: "trans",
    topicLabel: "สมดุลต่อการเลื่อนที่ (แนวดิ่ง)",
    question: "แขวนโคมไฟมวล 12 กิโลกรัม ให้อยู่นิ่งด้วยสายสลิงเส้นเดียวในแนวดิ่ง แรงดึงในสายสลิงมีขนาดกี่นิวตัน (g = 10 m/s²)",
    answer: 120,
    unit: "N",
    given: "m = 12 kg, g = 10 m/s², สมดุลในแนวดิ่ง (&Sigma;F<sub>y</sub> = 0)",
    formula: "T = mg",
    steps: [
      "โคมไฟอยู่นิ่ง แรงดึงสายสลิงเท่ากับน้ำหนัก: T = 12 &times; 10 = 120 N"
    ],
    finalAnswer: "120 นิวตัน (N)"
  },
  {
    id: 4,
    category: "trans",
    topicLabel: "สมดุลเชือก 2 เส้นสมมาตร",
    question: "แขวนป้ายหนัก 120 นิวตัน ด้วยเชือกเบา 2 เส้นที่เหมือนกัน โดยเชือกแต่ละเส้นทำมุม 53 องศากับแนวเพดาน เชือกแต่ละเส้นมีแรงตึงกี่นิวตัน (sin 53° = 0.8)",
    answer: 75,
    unit: "N",
    given: "W = 120 N, &theta; = 53° กับเพดาน, sin 53° = 0.8",
    formula: "2T sin(&theta;) = W",
    steps: [
      "สมดุลในแนวดิ่ง: 2T sin(53°) = 120",
      "2T &times; 0.8 = 120 &rArr; 1.6T = 120 &rArr; T = 75 N"
    ],
    finalAnswer: "75 นิวตัน (N)"
  },
  {
    id: 5,
    category: "trans",
    topicLabel: "สมดุลแรง 3 แรง",
    question: "แขวนลูกตุ้มมวล 8 กิโลกรัม ด้วยเชือกในแนวดิ่ง แล้วดึงด้วยแรง F ในแนวระดับจนเชือกเอียงทำมุม 45 องศากับแนวดิ่งและหยุดนิ่ง จงหาขนาดของแรง F (g = 10 m/s², tan 45° = 1)",
    answer: 80,
    unit: "N",
    given: "m = 8 kg (W = 80 N), &theta; = 45° กับแนวดิ่ง",
    formula: "F = W tan(&theta;)",
    steps: [
      "จากสมดุล 2 แกน: F = T sin 45° และ W = T cos 45° &rArr; F = W tan 45°",
      "แทนค่า: F = 80 &times; 1 = 80 N"
    ],
    finalAnswer: "80 นิวตัน (N)"
  },
  {
    id: 6,
    category: "trans",
    topicLabel: "ทฤษฎีของลามี (เชือกตั้งฉาก)",
    question: "วัตถุหนัก 50 นิวตัน แขวนด้วยเชือก 2 เส้น โดยเชือก T<sub>1</sub> ทำมุม 37 องศากับเพดาน และเชือก T<sub>2</sub> ทำมุม 53 องศากับเพดาน จงหาขนาดแรงตึงเชือก T<sub>1</sub> (cos 53° = 0.6)",
    answer: 30,
    unit: "N",
    given: "W = 50 N, T<sub>1</sub> ทำมุม 37° กับเพดาน, T<sub>2</sub> ทำมุม 53° กับเพดาน (ตั้งฉากกัน)",
    formula: "T<sub>1</sub> / sin(90° + 53°) = W / sin(90°)",
    steps: [
      "มุมระหว่าง T<sub>1</sub> และ T<sub>2</sub> เท่ากับ 180° &minus; (37° + 53°) = 90°",
      "มุมตรงข้าม T<sub>1</sub> คือ 143° (sin 143° = cos 53° = 0.6)",
      "ใช้ทฤษฎีของลามี: T<sub>1</sub> = 50 &times; 0.6 = 30 N"
    ],
    finalAnswer: "30 นิวตัน (N)"
  },
  {
    id: 7,
    category: "trans",
    topicLabel: "สมดุลบนพื้นเอียงลื่น",
    question: "วางกล่องมวล 20 กิโลกรัม บนพื้นเอียงลื่นที่ทำมุม 37 องศากับแนวระดับ โดยมีเชือกดึงรั้งขนานกับพื้นเอียงให้กล่องอยู่นิ่ง จงหาแรงตึงเชือก (sin 37° = 0.6, g = 10 m/s²)",
    answer: 120,
    unit: "N",
    given: "m = 20 kg, &theta; = 37°, พื้นเอียงลื่น, g = 10 m/s²",
    formula: "T = mg sin(&theta;)",
    steps: [
      "แรงตึงเชือกสมดุลกับองค์ประกอบน้ำหนักตามพื้นเอียง: T = 20 &times; 10 &times; 0.6 = 120 N"
    ],
    finalAnswer: "120 นิวตัน (N)"
  },
  {
    id: 8,
    category: "rot",
    topicLabel: "โมเมนต์ของแรง (ตั้งฉาก)",
    question: "ออกแรง 60 นิวตัน ดึงประตูในทิศตั้งฉากกับบานประตูที่ระยะห่างจากบานพับ 0.5 เมตร โมเมนต์ของแรงมีขนาดกี่นิวตัน·เมตร",
    answer: 30,
    unit: "N·m",
    given: "F = 60 N, &ell; = 0.5 m",
    formula: "M = F &middot; &ell;",
    steps: [
      "M = 60 &times; 0.5 = 30 N&middot;m"
    ],
    finalAnswer: "30 นิวตัน·เมตร (N·m)"
  },
  {
    id: 9,
    category: "rot",
    topicLabel: "โมเมนต์ของแรง (ทำมุม)",
    question: "ออกแรง 80 นิวตัน ขันนอตด้วยประแจยาว 0.5 เมตร โดยแนวแรงทำมุม 37 องศากับด้ามประแจ โมเมนต์ของแรงมีขนาดกี่นิวตัน·เมตร (sin 37° = 0.6)",
    answer: 24,
    unit: "N·m",
    given: "r = 0.5 m, F = 80 N, &theta; = 37°",
    formula: "M = F &middot; r &middot; sin(&theta;)",
    steps: [
      "M = 80 &times; 0.5 &times; sin(37°) = 40 &times; 0.6 = 24 N&middot;m"
    ],
    finalAnswer: "24 นิวตัน·เมตร (N·m)"
  },
  {
    id: 10,
    category: "rot",
    topicLabel: "สมดุลต่อการหมุน (คานกระดก)",
    question: "คานเบาสมดุลบนจุดหมุน ด้านซ้ายวางน้ำหนัก 90 นิวตัน ห่างจากจุดหมุน 2 เมตร หากวางน้ำหนัก 60 นิวตัน ทางด้านขวาต้องวางห่างจากจุดหมุนกี่เมตร",
    answer: 3,
    unit: "m",
    given: "F<sub>1</sub> = 90 N, &ell;<sub>1</sub> = 2 m, F<sub>2</sub> = 60 N",
    formula: "F<sub>1</sub>&ell;<sub>1</sub> = F<sub>2</sub>&ell;<sub>2</sub>",
    steps: [
      "90 &times; 2 = 60 &times; &ell;<sub>2</sub> &rArr; 180 = 60 &ell;<sub>2</sub> &rArr; &ell;<sub>2</sub> = 3 m"
    ],
    finalAnswer: "3 เมตร (m)"
  },
  {
    id: 11,
    category: "rot",
    topicLabel: "คานสม่ำเสมอมีน้ำหนัก",
    question: "คานสม่ำเสมอยาว 6 เมตร หนัก 120 นิวตัน มีบานพับที่ปลายซ้าย วางถ่วงน้ำหนัก 100 นิวตัน ห่างปลายซ้าย 4.5 เมตร และผูกเชือกดึงขึ้นในแนวดิ่งที่ปลายขวาให้สมดุลในแนวระดับ แรงดึงเชือกมีค่ากี่นิวตัน",
    answer: 135,
    unit: "N",
    given: "L = 6 m, W<sub>คาน</sub> = 120 N (ที่ 3 m), W<sub>ถ่วง</sub> = 100 N (ที่ 4.5 m), เชือกที่ 6 m",
    formula: "&Sigma;M<sub>ทวน</sub> = &Sigma;M<sub>ตาม</sub> (รอบปลายซ้าย)",
    steps: [
      "T &times; 6 = (120 &times; 3) + (100 &times; 4.5) = 360 + 450 = 810",
      "T = 810 / 6 = 135 N"
    ],
    finalAnswer: "135 นิวตัน (N)"
  },
  {
    id: 12,
    category: "rot",
    topicLabel: "คานบนเสารับ 2 ต้น",
    question: "สะพานสม่ำเสมอยาว 8 เมตร หนัก 600 นิวตัน พาดบนเสา A และ B ที่ปลายทั้งสอง มีรถเข็นหนัก 1,400 นิวตัน จอดอยู่ห่างเสา A 2 เมตร จงหาแรงปฏิกิริยาที่เสา B",
    answer: 650,
    unit: "N",
    given: "L = 8 m, W<sub>สะพาน</sub> = 600 N (ที่ 4 m), W<sub>รถ</sub> = 1,400 N (ที่ 2 m จาก A)",
    formula: "เทคโมเมนต์รอบเสา A: N<sub>B</sub> &middot; L = W<sub>สะพาน</sub>(L/2) + W<sub>รถ</sub>(2)",
    steps: [
      "N<sub>B</sub> &times; 8 = (600 &times; 4) + (1,400 &times; 2) = 2,400 + 2,800 = 5,200",
      "N<sub>B</sub> = 5,200 / 8 = 650 N"
    ],
    finalAnswer: "650 นิวตัน (N)"
  },
  {
    id: 13,
    category: "rot",
    topicLabel: "หาตำแหน่งจุดหมุนของคาน",
    question: "คานสม่ำเสมอยาว 6 เมตร หนัก 200 นิวตัน แขวนน้ำหนัก 100 นิวตัน ไว้ที่ปลายด้านซ้าย ต้องวางจุดหมุนห่างจากปลายด้านซ้ายกี่เมตรจึงจะสมดุลในแนวระดับ",
    answer: 2,
    unit: "m",
    given: "L = 6 m, W<sub>คาน</sub> = 200 N (ที่ 3 m), W<sub>ซ้าย</sub> = 100 N",
    formula: "100x = 200(3 &minus; x)",
    steps: [
      "100x = 600 &minus; 200x &rArr; 300x = 600 &rArr; x = 2 m"
    ],
    finalAnswer: "2 เมตร (m)"
  },
  {
    id: 14,
    category: "rot",
    topicLabel: "คานติดบานพับและสายเคเบิล",
    question: "คานเบายาว 5 เมตร ยึดปลายซ้ายกับผนังด้วยบานพับ แขวนป้ายหนัก 150 นิวตัน ที่ปลายขวา และยึดปลายขวาด้วยสายเคเบิลทำมุม 37 องศาเหนือแนวคาน แรงตึงในสายเคเบิลเท่ากับกี่นิวตัน (sin 37° = 0.6)",
    answer: 250,
    unit: "N",
    given: "L = 5 m, W = 150 N, &theta; = 37°",
    formula: "(T sin 37°) &middot; L = W &middot; L",
    steps: [
      "เทคโมเมนต์รอบบานพับ: T &times; 0.6 &times; 5 = 150 &times; 5",
      "0.6T = 150 &rArr; T = 250 N"
    ],
    finalAnswer: "250 นิวตัน (N)"
  },
  {
    id: 15,
    category: "stability",
    topicLabel: "โมเมนต์ของแรงคู่ควบ",
    question: "หมุนพวงมาลัยที่มีเส้นผ่านศูนย์กลาง 0.5 เมตร ด้วยแรงคู่ควบข้างละ 30 นิวตัน โมเมนต์ของแรงคู่ควบมีค่ากี่นิวตัน·เมตร",
    answer: 15,
    unit: "N·m",
    given: "d = 0.5 m, F = 30 N",
    formula: "M<sub>c</sub> = F &middot; d",
    steps: [
      "M<sub>c</sub> = 30 &times; 0.5 = 15 N&middot;m"
    ],
    finalAnswer: "15 นิวตัน·เมตร (N·m)"
  },
  {
    id: 16,
    category: "stability",
    topicLabel: "หาแรงคู่ควบ",
    question: "พวงมาลัยวาล์วน้ำมีเส้นผ่านศูนย์กลาง 0.2 เมตร หากต้องใช้โมเมนต์แรงคู่ควบ 8 นิวตัน·เมตร เพื่อหมุนเปิดวาล์ว ต้องออกแรงคู่ควบข้างละกี่นิวตัน",
    answer: 40,
    unit: "N",
    given: "d = 0.2 m, M<sub>c</sub> = 8 N&middot;m",
    formula: "F = M<sub>c</sub> / d",
    steps: [
      "F = 8 / 0.2 = 40 N"
    ],
    finalAnswer: "40 นิวตัน (N)"
  },
  {
    id: 17,
    category: "stability",
    topicLabel: "เสถียรภาพ (แรงผลักให้เริ่มล้ม)",
    question: "ตู้สม่ำเสมอหนัก 300 นิวตัน มีฐานกว้าง 0.8 เมตร สูง 1.6 เมตร วางบนพื้นฝืดที่ไม่ไถล หากออกแรงผลักในแนวระดับที่ขอบบนสุดของตู้ ต้องออกแรงอย่างน้อยกี่นิวตันตู้จึงจะเริ่มล้ม",
    answer: 75,
    unit: "N",
    given: "W = 300 N, b = 0.8 m (b/2 = 0.4 m), h = 1.6 m",
    formula: "F &middot; h = W &middot; (b/2)",
    steps: [
      "F &times; 1.6 = 300 &times; 0.4 = 120 &rArr; F = 120 / 1.6 = 75 N"
    ],
    finalAnswer: "75 นิวตัน (N)"
  },
  {
    id: 18,
    category: "stability",
    topicLabel: "ประยุกต์ (ไถลก่อนหรือล้มก่อน)",
    question: "กล่องมวล 20 กิโลกรัม มีฐานกว้าง 0.6 เมตร สูง 1.2 เมตร วางบนพื้นที่มีสัมประสิทธิ์ความเสียดทานสถิต 0.4 เมื่อผลักแนวระดับที่กึ่งกลางความสูง (0.6 m) กล่องจะเริ่มเคลื่อนที่เมื่อออกแรงกี่นิวตัน (g = 10 m/s²)",
    answer: 80,
    unit: "N",
    given: "m = 20 kg (W = N = 200 N), b = 0.6 m, y = 0.6 m, &mu;<sub>s</sub> = 0.4",
    formula: "F<sub>ไถล</sub> = &mu;<sub>s</sub>N และ F<sub>ล้ม</sub> &middot; y = W(b/2)",
    steps: [
      "แรงเริ่มไถล: F<sub>ไถล</sub> = 0.4 &times; 200 = 80 N",
      "แรงเริ่มล้ม: F<sub>ล้ม</sub> &times; 0.6 = 200 &times; 0.3 = 60 &rArr; F<sub>ล้ม</sub> = 100 N",
      "เนื่องจาก 80 N &lt; 100 N กล่องจึงเริ่มไถลก่อนที่แรง 80 N"
    ],
    finalAnswer: "80 นิวตัน (ไถลก่อนล้ม)"
  },
  {
    id: 19,
    category: "stability",
    topicLabel: "สมดุลรวม (บันไดพิงผนังลื่น)",
    question: "บันไดสม่ำเสมอยาว 10 เมตร หนัก 240 นิวตัน พาดพิงผนังแนวดิ่งที่ลื่น โดยโคนบันไดห่างผนัง 6 เมตร และปลายบนสูงจากพื้น 8 เมตร แรงเสียดทานที่พื้นกระทำต่อโคนบันไดมีขนาดกี่นิวตัน",
    answer: 90,
    unit: "N",
    given: "L = 10 m, W = 240 N, x = 6 m, y = 8 m",
    formula: "N<sub>ผนัง</sub> &middot; y = W(x/2) และ f<sub>พื้น</sub> = N<sub>ผนัง</sub>",
    steps: [
      "เทคโมเมนต์รอบโคนบันได: N<sub>ผนัง</sub> &times; 8 = 240 &times; 3 = 720 &rArr; N<sub>ผนัง</sub> = 90 N",
      "สมดุลแนวระดับ (&Sigma;F<sub>x</sub> = 0): f<sub>พื้น</sub> = N<sub>ผนัง</sub> = 90 N"
    ],
    finalAnswer: "90 นิวตัน (N)"
  },
  {
    id: 20,
    category: "stability",
    topicLabel: "เสถียรภาพ (แผ่นไม้ยื่นขอบโต๊ะ)",
    question: "แผ่นไม้สม่ำเสมอยาว 6 เมตร หนัก 120 นิวตัน วางพาดบนโต๊ะโดยยื่นพ้นขอบโต๊ะออกไป 1.5 เมตร จะแขวนน้ำหนักที่ปลายที่ยื่นออกไปได้มากที่สุดกี่นิวตันโดยแผ่นไม้ไม่พลิกคว่ำ",
    answer: 120,
    unit: "N",
    given: "L = 6 m (C.G. ที่ 3 m), ยื่นพ้นขอบโต๊ะ 1.5 m (ขอบโต๊ะอยู่ที่ 4.5 m)",
    formula: "W<sub>แขวน</sub> &middot; d<sub>ยื่น</sub> = W<sub>ไม้</sub> &middot; d<sub>C.G.</sub>",
    steps: [
      "จุด C.G. อยู่ห่างขอบโต๊ะเข้ามา 4.5 &minus; 3 = 1.5 m",
      "สมดุลรอบขอบโต๊ะ: W<sub>แขวน</sub> &times; 1.5 = 120 &times; 1.5 &rArr; W<sub>แขวน</sub> = 120 N"
    ],
    finalAnswer: "120 นิวตัน (N)"
  }
];

const EXERCISES_CH5_SET2 = [
  {
    id: 1,
    category: "work",
    topicLabel: "งาน (Work)",
    question: "ออกแรง 80 นิวตัน ผลักลังไม้ให้เคลื่อนที่ไปบนพื้นราบในทิศเดียวกับแรงเป็นระยะทาง 12 เมตร จงหางานที่ทำได้",
    answer: 960,
    unit: "J",
    given: "F = 80 N, s = 12 m, &theta; = 0°",
    formula: "W = F &middot; s &middot; cos(0°)",
    steps: [
      "W = 80 &times; 12 &times; 1 = 960 J"
    ],
    finalAnswer: "960 จูล (J)"
  },
  {
    id: 2,
    category: "work",
    topicLabel: "งานทำมุมกับแนวระดับ",
    question: "ลากรถเข็นด้วยแรง 150 นิวตัน ทำมุม 37 องศากับแนวระดับ ไปตามพื้นราบได้ระยะทาง 10 เมตร จงหางานที่ทำ (cos 37° = 0.8)",
    answer: 1200,
    unit: "J",
    given: "F = 150 N, s = 10 m, &theta; = 37°, cos 37° = 0.8",
    formula: "W = F &middot; s &middot; cos(&theta;)",
    steps: [
      "W = 150 &times; 10 &times; 0.8 = 1,200 J"
    ],
    finalAnswer: "1,200 จูล (J)"
  },
  {
    id: 3,
    category: "work",
    topicLabel: "งานในการยกวัตถุ",
    question: "มอเตอร์ยกกล่องมวล 200 กิโลกรัม ขึ้นตรงในแนวดิ่งด้วยอัตราเร็วคงที่เป็นระยะทาง 25 เมตร จงหางานที่มอเตอร์ทำ (g = 10 m/s²)",
    answer: 50000,
    unit: "J",
    given: "m = 200 kg, s = 25 m, v คงที่, g = 10 m/s²",
    formula: "W = mgh",
    steps: [
      "แรงยกเท่ากับน้ำหนัก mg = 200 &times; 10 = 2,000 N",
      "W = 2,000 &times; 25 = 50,000 J"
    ],
    finalAnswer: "50,000 จูล (หรือ 50 kJ)"
  },
  {
    id: 4,
    category: "work",
    topicLabel: "งานเป็นลบ (แรงเสียดทาน)",
    question: "วัตถุไถลไปบนพื้นฝืดที่มีแรงเสียดทานคงที่ 35 นิวตัน เป็นระยะทาง 8 เมตร จงหางานเนื่องจากแรงเสียดทาน",
    answer: -280,
    unit: "J",
    given: "f = 35 N, s = 8 m, &theta; = 180°",
    formula: "W<sub>f</sub> = f &middot; s &middot; cos(180°)",
    steps: [
      "W<sub>f</sub> = 35 &times; 8 &times; (&minus;1) = &minus;280 J"
    ],
    finalAnswer: "-280 จูล (J)"
  },
  {
    id: 5,
    category: "work",
    topicLabel: "งานเป็นศูนย์ (แรงตั้งฉาก)",
    question: "บริกรถือถาดอาหารมวล 2 กิโลกรัม เดินไปบนพื้นราบด้วยความเร็วคงที่เป็นระยะทาง 20 เมตร จงหางานที่บริกรทำในการพยุงถาดอาหาร",
    answer: 0,
    unit: "J",
    given: "m = 2 kg, s = 20 m (แนวราบ), แรงพยุงตั้งฉากกับการกระจัด (&theta; = 90°)",
    formula: "W = F &middot; s &middot; cos(90°)",
    steps: [
      "แรงพยุงมีทิศขึ้นตั้งฉากกับการเดินในแนวราบ (cos 90° = 0) ดังนั้น W = 0 J"
    ],
    finalAnswer: "0 จูล (J)"
  },
  {
    id: 6,
    category: "work",
    topicLabel: "หาระยะทางจากงาน",
    question: "ออกแรง 300 นิวตัน ดันวัตถุในทิศเดียวกับการเคลื่อนที่จนเกิดงาน 2,400 จูล วัตถุเคลื่อนที่ได้ระยะทางกี่เมตร",
    answer: 8,
    unit: "m",
    given: "F = 300 N, W = 2,400 J, &theta; = 0°",
    formula: "s = W / F",
    steps: [
      "s = 2,400 / 300 = 8 m"
    ],
    finalAnswer: "8 เมตร (m)"
  },
  {
    id: 7,
    category: "work",
    topicLabel: "หาขนาดของแรงจากงาน",
    question: "ลากท่อนซุงไปตามพื้นราบได้ระยะทาง 18 เมตร ในทิศทางเดียวกับแนวแรง โดยทำงานได้ 3,600 จูล จงหาขนาดของแรงที่ใช้",
    answer: 200,
    unit: "N",
    given: "W = 3,600 J, s = 18 m",
    formula: "F = W / s",
    steps: [
      "F = 3,600 / 18 = 200 N"
    ],
    finalAnswer: "200 นิวตัน (N)"
  },
  {
    id: 8,
    category: "work",
    topicLabel: "กำลัง (P = W/t)",
    question: "ปั้นจั่นยกวัสดุมวล 400 กิโลกรัม ขึ้นสูง 15 เมตร ด้วยความเร็วคงที่ภายในเวลา 10 วินาที ปั้นจั่นใช้กำลังกี่วัตต์ (g = 10 m/s²)",
    answer: 6000,
    unit: "W",
    given: "m = 400 kg, h = 15 m, t = 10 s, g = 10 m/s²",
    formula: "P = W / t = mgh / t",
    steps: [
      "งานที่ใช้ยก: W = 400 &times; 10 &times; 15 = 60,000 J",
      "กำลัง: P = 60,000 / 10 = 6,000 W"
    ],
    finalAnswer: "6,000 วัตต์ (หรือ 6 kW)"
  },
  {
    id: 9,
    category: "work",
    topicLabel: "กำลัง (P = Fv)",
    question: "รถยนต์แล่นด้วยความเร็วคงที่ 20 เมตร/วินาที บนถนนราบที่มีแรงต้านการเคลื่อนที่รวม 600 นิวตัน เครื่องยนต์ต้องส่งกำลังขับเคลื่อนกี่วัตต์",
    answer: 12000,
    unit: "W",
    given: "v = 20 m/s (คงที่ &rArr; F = 600 N)",
    formula: "P = F &middot; v",
    steps: [
      "ความเร็วคงที่แรงขับเคลื่อนเท่ากับแรงต้าน F = 600 N",
      "P = 600 &times; 20 = 12,000 W"
    ],
    finalAnswer: "12,000 วัตต์ (หรือ 12 kW)"
  },
  {
    id: 10,
    category: "work",
    topicLabel: "งานจากกราฟ F-s (คางหมู)",
    question: "แรงที่กระทำต่อวัตถุเปลี่ยนแปลงตามการกระจัดดังกราฟ F-s โดยช่วง 0 ถึง 4 เมตร แรงคงที่ 20 นิวตัน และช่วง 4 ถึง 8 เมตร แรงลดลงสม่ำเสมอจนเหลือ 0 นิวตัน จงหางานทั้งหมดในช่วง 0 ถึง 8 เมตร",
    answer: 120,
    unit: "J",
    given: "กราฟ F-s สี่เหลี่ยมคางหมู: F = 20 N (s = 0..4 m), ลดถึง 0 N (s = 4..8 m)",
    formula: "W = พื้นที่ใต้กราฟ F-s",
    steps: [
      "แบ่งพื้นที่ใต้กราฟ: สี่เหลี่ยมผืนผ้า (20 &times; 4) + สามเหลี่ยม (&frac12; &times; 4 &times; 20)",
      "W = 80 + 40 = 120 J"
    ],
    blankSvg: `
      <div class="svg-wrap" style="margin:0.55rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="300" height="160" aria-label="กราฟ F-s ชุด 2 ข้อ 10">
          <polygon points="50,145 50,42 155,42 260,145" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <line x1="155" y1="42" x2="155" y2="145" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="47" text-anchor="end" font-size="12" font-weight="600">20</text>
          <text x="42" y="150" text-anchor="end" font-size="12">0</text>
          <text x="155" y="163" text-anchor="middle" font-size="12" font-weight="600">4</text>
          <text x="260" y="163" text-anchor="middle" font-size="12" font-weight="600">8</text>
          <text x="294" y="149" font-size="12" font-weight="600">s (m)</text>
          <text x="55" y="19" font-size="12" font-weight="600">F (N)</text>
        </svg>
      </div>
    `,
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:360px;">
        <svg viewBox="0 0 320 185" width="100%" height="165" aria-label="กราฟ F-s เฉลย ชุด 2 ข้อ 10">
          <polygon points="50,145 50,42 155,42 260,145" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <line x1="155" y1="42" x2="155" y2="145" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="47" text-anchor="end" font-size="12" font-weight="600">20</text>
          <text x="42" y="150" text-anchor="end" font-size="12">0</text>
          <text x="155" y="163" text-anchor="middle" font-size="12" font-weight="600">4</text>
          <text x="260" y="163" text-anchor="middle" font-size="12" font-weight="600">8</text>
          <text x="294" y="149" font-size="12" font-weight="600">s (m)</text>
          <text x="55" y="19" font-size="12" font-weight="600">F (N)</text>
          <text x="130" y="108" text-anchor="middle" font-size="12" fill="#1e40af" font-weight="700">พื้นที่ = 120 J</text>
        </svg>
      </div>
    `,
    finalAnswer: "120 จูล (J)"
  },
  {
    id: 11,
    category: "energy",
    topicLabel: "พลังงานจลน์",
    question: "รถยนต์มวล 800 กิโลกรัม เคลื่อนที่ด้วยอัตราเร็ว 15 เมตร/วินาที มีพลังงานจลน์กี่จูล",
    answer: 90000,
    unit: "J",
    given: "m = 800 kg, v = 15 m/s",
    formula: "E<sub>k</sub> = &frac12;mv<sup>2</sup>",
    steps: [
      "E<sub>k</sub> = &frac12; &times; 800 &times; (15)<sup>2</sup> = 400 &times; 225 = 90,000 J"
    ],
    finalAnswer: "90,000 จูล (หรือ 90 kJ)"
  },
  {
    id: 12,
    category: "energy",
    topicLabel: "หาความเร็วจากพลังงานจลน์",
    question: "วัตถุมวล 4 กิโลกรัม มีพลังงานจลน์ 200 จูล วัตถุนี้มีอัตราเร็วเท่าใด",
    answer: 10,
    unit: "m/s",
    given: "m = 4 kg, E<sub>k</sub> = 200 J",
    formula: "E<sub>k</sub> = &frac12;mv<sup>2</sup>",
    steps: [
      "200 = &frac12; &times; 4 &times; v<sup>2</sup> &rArr; 2v<sup>2</sup> = 200 &rArr; v<sup>2</sup> = 100 &rArr; v = 10 m/s"
    ],
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 13,
    category: "energy",
    topicLabel: "พลังงานศักย์โน้มถ่วง",
    question: "วัตถุมวล 8 กิโลกรัม วางอยู่บนหลังคาสูงจากพื้นดิน 6 เมตร มีพลังงานศักย์โน้มถ่วงเทียบกับพื้นดินกี่จูล (g = 10 m/s²)",
    answer: 480,
    unit: "J",
    given: "m = 8 kg, h = 6 m, g = 10 m/s²",
    formula: "E<sub>p</sub> = mgh",
    steps: [
      "E<sub>p</sub> = 8 &times; 10 &times; 6 = 480 J"
    ],
    finalAnswer: "480 จูล (J)"
  },
  {
    id: 14,
    category: "energy",
    topicLabel: "พลังงานศักย์โน้มถ่วงที่เพิ่มขึ้น",
    question: "ยกถังน้ำมวล 6 กิโลกรัม จากความสูง 2 เมตร ขึ้นไปวางที่ความสูง 7 เมตร พลังงานศักย์โน้มถ่วงเพิ่มขึ้นกี่จูล (g = 10 m/s²)",
    answer: 300,
    unit: "J",
    given: "m = 6 kg, h<sub>1</sub> = 2 m, h<sub>2</sub> = 7 m, g = 10 m/s²",
    formula: "&Delta;E<sub>p</sub> = mg(h<sub>2</sub> &minus; h<sub>1</sub>)",
    steps: [
      "&Delta;E<sub>p</sub> = 6 &times; 10 &times; (7 &minus; 2) = 60 &times; 5 = 300 J"
    ],
    finalAnswer: "300 จูล (J)"
  },
  {
    id: 15,
    category: "energy",
    topicLabel: "พลังงานศักย์ยืดหยุ่น",
    question: "สปริงค่านิจ 500 นิวตัน/เมตร ถูกอัดเข้าไปจากสมดุลเป็นระยะ 0.2 เมตร จะสะสมพลังงานศักย์ยืดหยุ่นกี่จูล",
    answer: 10,
    unit: "J",
    given: "k = 500 N/m, x = 0.2 m",
    formula: "E<sub>p</sub> = &frac12;kx<sup>2</sup>",
    steps: [
      "E<sub>p</sub> = &frac12; &times; 500 &times; (0.2)<sup>2</sup> = 250 &times; 0.04 = 10 J"
    ],
    finalAnswer: "10 จูล (J)"
  },
  {
    id: 16,
    category: "conservation",
    topicLabel: "กฎการอนุรักษ์พลังงานกล",
    question: "ปล่อยวัตถุจากหยุดนิ่งที่ความสูง 20 เมตร เหนือพื้นดิน (ไม่คิดแรงต้านอากาศ) ขณะกำลังกระทบพื้นวัตถุมีอัตราเร็วเท่าใด (g = 10 m/s²)",
    answer: 20,
    unit: "m/s",
    given: "h<sub>1</sub> = 20 m, v<sub>1</sub> = 0, h<sub>2</sub> = 0, g = 10 m/s²",
    formula: "mgh<sub>1</sub> = &frac12;mv<sub>2</sub><sup>2</sup>",
    steps: [
      "10 &times; 20 = &frac12;v<sub>2</sub><sup>2</sup> &rArr; v<sub>2</sub><sup>2</sup> = 400 &rArr; v<sub>2</sub> = 20 m/s"
    ],
    finalAnswer: "20 เมตร/วินาที (m/s)"
  },
  {
    id: 17,
    category: "conservation",
    topicLabel: "กฎการอนุรักษ์พลังงานกล",
    question: "ยิงลูกบอลขึ้นในแนวดิ่งจากพื้นด้วยความเร็วต้น 30 เมตร/วินาที ลูกบอลขึ้นไปได้สูงสุดกี่เมตร (g = 10 m/s²)",
    answer: 45,
    unit: "m",
    given: "v<sub>1</sub> = 30 m/s, h<sub>1</sub> = 0, ที่จุดสูงสุด v<sub>2</sub> = 0, g = 10 m/s²",
    formula: "&frac12;mv<sub>1</sub><sup>2</sup> = mgh<sub>2</sub>",
    steps: [
      "&frac12; &times; (30)<sup>2</sup> = 10 &times; h<sub>2</sub> &rArr; 450 = 10 h<sub>2</sub> &rArr; h<sub>2</sub> = 45 m"
    ],
    finalAnswer: "45 เมตร (m)"
  },
  {
    id: 18,
    category: "conservation",
    topicLabel: "อนุรักษ์พลังงาน (พื้นเอียงลื่น)",
    question: "ปล่อยกล่องมวล 3 กิโลกรัม ให้ไถลลงจากยอดพื้นเอียงลื่นที่สูงจากพื้นราบ 1.8 เมตร เมื่อถึงด้านล่างกล่องมีอัตราเร็วเท่าใด",
    answer: 6,
    unit: "m/s",
    given: "h<sub>1</sub> = 1.8 m, v<sub>1</sub> = 0, พื้นเอียงลื่น, g = 10 m/s²",
    formula: "mgh<sub>1</sub> = &frac12;mv<sub>2</sub><sup>2</sup>",
    steps: [
      "10 &times; 1.8 = &frac12;v<sub>2</sub><sup>2</sup> &rArr; v<sub>2</sub><sup>2</sup> = 36 &rArr; v<sub>2</sub> = 6 m/s"
    ],
    finalAnswer: "6 เมตร/วินาที (m/s)"
  },
  {
    id: 19,
    category: "conservation",
    topicLabel: "อนุรักษ์พลังงาน (สปริง)",
    question: "วัตถุมวล 4 กิโลกรัม เคลื่อนที่บนพื้นลื่นด้วยความเร็ว 3 เมตร/วินาที เข้าชนสปริงค่านิจ 900 นิวตัน/เมตร สปริงหดตัวได้มากที่สุดกี่เมตร",
    answer: 0.2,
    unit: "m",
    given: "m = 4 kg, v = 3 m/s, k = 900 N/m",
    formula: "&frac12;mv<sup>2</sup> = &frac12;kx<sup>2</sup>",
    steps: [
      "4 &times; (3)<sup>2</sup> = 900 &times; x<sup>2</sup> &rArr; 36 = 900 x<sup>2</sup>",
      "x<sup>2</sup> = 36 / 900 = 0.04 &rArr; x = 0.2 m"
    ],
    finalAnswer: "0.2 เมตร (m)"
  },
  {
    id: 20,
    category: "conservation",
    topicLabel: "ทฤษฎีบทงานและพลังงานจลน์",
    question: "กล่องมวล 4 กิโลกรัม เคลื่อนที่ด้วยความเร็ว 12 เมตร/วินาที เข้าสู่พื้นฝืดที่มีแรงเสียดทาน 18 นิวตัน กล่องจะไถลไปได้ไกลกี่เมตรก่อนหยุดนิ่ง",
    answer: 16,
    unit: "m",
    given: "m = 4 kg, v<sub>1</sub> = 12 m/s, f = 18 N, v<sub>2</sub> = 0",
    formula: "W<sub>net</sub> = &Delta;E<sub>k</sub> &rArr; &minus;f &middot; s = 0 &minus; &frac12;mv<sub>1</sub><sup>2</sup>",
    steps: [
      "&minus;18 &times; s = &minus;&frac12; &times; 4 &times; (12)<sup>2</sup> = &minus;288",
      "s = 288 / 18 = 16 m"
    ],
    finalAnswer: "16 เมตร (m)"
  }
];

const EXERCISES_CH6_SET2 = [
  {
    id: 1,
    category: "momentum",
    topicLabel: "โมเมนตัม (p = mv)",
    question: "รถบรรทุกมวล 2,500 กิโลกรัม เคลื่อนที่ไปทางทิศเหนือด้วยอัตราเร็ว 12 เมตร/วินาที มีขนาดโมเมนตัมเท่าใด",
    answer: 30000,
    unit: "kg·m/s",
    given: "m = 2,500 kg, v = 12 m/s",
    formula: "p = m &middot; v",
    steps: [
      "p = 2,500 &times; 12 = 30,000 kg&middot;m/s"
    ],
    finalAnswer: "30,000 กิโลกรัม·เมตร/วินาที (kg·m/s)"
  },
  {
    id: 2,
    category: "momentum",
    topicLabel: "หาอัตราเร็วจากโมเมนตัม",
    question: "วัตถุมวล 8 กิโลกรัม มีโมเมนตัมขนาด 72 กิโลกรัม·เมตร/วินาที วัตถุนี้เคลื่อนที่ด้วยอัตราเร็วเท่าใด",
    answer: 9,
    unit: "m/s",
    given: "m = 8 kg, p = 72 kg·m/s",
    formula: "v = p / m",
    steps: [
      "v = 72 / 8 = 9 m/s"
    ],
    finalAnswer: "9 เมตร/วินาที (m/s)"
  },
  {
    id: 3,
    category: "momentum",
    topicLabel: "การเปลี่ยนโมเมนตัม (ทิศเดิม)",
    question: "วัตถุมวล 3 กิโลกรัม เคลื่อนที่ไปทางขวาด้วยความเร็ว 4 เมตร/วินาที ต่อมามีความเร็วเพิ่มขึ้นในทิศเดิมเป็น 14 เมตร/วินาที จงหาขนาดของโมเมนตัมที่เปลี่ยนไป",
    answer: 30,
    unit: "kg·m/s",
    given: "m = 3 kg, u = +4 m/s, v = +14 m/s",
    formula: "&Delta;p = m(v &minus; u)",
    steps: [
      "&Delta;p = 3 &times; (14 &minus; 4) = 30 kg&middot;m/s"
    ],
    finalAnswer: "30 กิโลกรัม·เมตร/วินาที (kg·m/s)"
  },
  {
    id: 4,
    category: "momentum",
    topicLabel: "การดลเมื่อสะท้อนกลับ",
    question: "ลูกเทนนิสมวล 0.4 กิโลกรัม พุ่งชนกำแพงในแนวตั้งฉากด้วยอัตราเร็ว 15 เมตร/วินาที แล้วสะท้อนกลับออกมาในแนวเดิมด้วยอัตราเร็ว 10 เมตร/วินาที จงหาขนาดของการดล",
    answer: 10,
    unit: "N·s",
    given: "m = 0.4 kg, u = +15 m/s, v = &minus;10 m/s",
    formula: "I = m(v &minus; u)",
    steps: [
      "I = 0.4 &times; [(&minus;10) &minus; 15] = 0.4 &times; (&minus;25) = &minus;10 N&middot;s",
      "ขนาดของการดล |I| = 10 N&middot;s"
    ],
    finalAnswer: "10 นิวตัน·วินาที (N·s)"
  },
  {
    id: 5,
    category: "momentum",
    topicLabel: "แรงดลเฉลี่ย (ตีสวนกลับ)",
    question: "ลูกเบสบอลมวล 0.2 กิโลกรัม พุ่งเข้าหาไม้ตีด้วยอัตราเร็ว 15 เมตร/วินาที ถูกตีสวนกลับไปในแนวเดิมด้วยอัตราเร็ว 25 เมตร/วินาที หากไม้กระทบลูกนาน 0.04 วินาที แรงดลเฉลี่ยมีขนาดกี่นิวตัน",
    answer: 200,
    unit: "N",
    given: "m = 0.2 kg, u = &minus;15 m/s, v = +25 m/s, &Delta;t = 0.04 s",
    formula: "F<sub>avg</sub> = m(v &minus; u) / &Delta;t",
    steps: [
      "&Delta;p = 0.2 &times; [25 &minus; (&minus;15)] = 0.2 &times; 40 = 8 N&middot;s",
      "F<sub>avg</sub> = 8 / 0.04 = 200 N"
    ],
    finalAnswer: "200 นิวตัน (N)"
  },
  {
    id: 6,
    category: "momentum",
    topicLabel: "การดลจากกราฟ F-t (สามเหลี่ยม)",
    question: "กราฟแรงดล F กับเวลา t มีลักษณะเป็นรูปสามเหลี่ยม ตั้งแต่ t = 0 ถึง t = 0.6 วินาที และมีแรงสูงสุดเท่ากับ 80 นิวตัน จงหาขนาดของการดลทั้งหมด",
    answer: 24,
    unit: "N·s",
    given: "กราฟ F-t สามเหลี่ยม ฐาน 0.6 s, สูง 80 N",
    formula: "I = &frac12; &times; ฐาน &times; สูง",
    steps: [
      "I = &frac12; &times; 0.6 &times; 80 = 24 N&middot;s"
    ],
    blankSvg: `
      <div class="svg-wrap" style="margin:0.55rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="300" height="160" aria-label="กราฟ F-t ชุด 2 ข้อ 6">
          <polygon points="50,145 155,32 260,145" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="32" x2="155" y2="32" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="37" text-anchor="end" font-size="12" font-weight="600">80</text>
          <text x="42" y="150" text-anchor="end" font-size="12">0</text>
          <text x="155" y="163" text-anchor="middle" font-size="12" fill="#475569">0.3</text>
          <text x="260" y="163" text-anchor="middle" font-size="12" font-weight="600">0.6</text>
          <text x="294" y="149" font-size="12" font-weight="600">t (s)</text>
          <text x="55" y="19" font-size="12" font-weight="600">F (N)</text>
        </svg>
      </div>
    `,
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:360px;">
        <svg viewBox="0 0 320 185" width="100%" height="165" aria-label="กราฟ F-t เฉลย ชุด 2 ข้อ 6">
          <polygon points="50,145 155,32 260,145" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <text x="42" y="37" text-anchor="end" font-size="12" font-weight="600">80</text>
          <text x="260" y="163" text-anchor="middle" font-size="12" font-weight="600">0.6</text>
          <text x="155" y="112" text-anchor="middle" font-size="12" fill="#1e40af" font-weight="700">I = 24 N·s</text>
        </svg>
      </div>
    `,
    finalAnswer: "24 นิวตัน·วินาที (N·s)"
  },
  {
    id: 7,
    category: "momentum",
    topicLabel: "กราฟ F-t (สี่เหลี่ยมผืนผ้า)",
    question: "วัตถุมวล 4 กิโลกรัม กำลังเคลื่อนที่ด้วยความเร็ว 2 เมตร/วินาที ถูกแรงคงที่ 16 นิวตัน กระทำในทิศเดียวกับการเคลื่อนที่เป็นเวลา 2 วินาที (ดังกราฟ F-t) ความเร็วสุดท้ายของวัตถุเป็นเท่าใด",
    answer: 10,
    unit: "m/s",
    given: "m = 4 kg, u = 2 m/s, F = 16 N, &Delta;t = 2 s",
    formula: "I = พื้นที่ใต้กราฟ F-t = m(v &minus; u)",
    steps: [
      "I = 16 &times; 2 = 32 N&middot;s",
      "32 = 4(v &minus; 2) &rArr; 8 = v &minus; 2 &rArr; v = 10 m/s"
    ],
    blankSvg: `
      <div class="svg-wrap" style="margin:0.55rem 0;max-width:340px;">
        <svg viewBox="0 0 320 175" width="300" height="150" aria-label="กราฟ F-t ชุด 2 ข้อ 7">
          <rect x="50" y="45" width="190" height="95" fill="rgba(22,163,74,0.13)" stroke="#16a34a" stroke-width="2.5" />
          <line x1="50" y1="140" x2="290" y2="140" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="140" x2="50" y2="16" stroke="#0f172a" stroke-width="2" />
          <text x="42" y="50" text-anchor="end" font-size="12" font-weight="600">16</text>
          <text x="42" y="145" text-anchor="end" font-size="12">0</text>
          <text x="240" y="158" text-anchor="middle" font-size="12" font-weight="600">2</text>
          <text x="294" y="144" font-size="12" font-weight="600">t (s)</text>
          <text x="55" y="20" font-size="12" font-weight="600">F (N)</text>
        </svg>
      </div>
    `,
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:360px;">
        <svg viewBox="0 0 320 175" width="100%" height="155" aria-label="กราฟ F-t เฉลย ชุด 2 ข้อ 7">
          <rect x="50" y="45" width="190" height="95" fill="rgba(22,163,74,0.16)" stroke="#16a34a" stroke-width="2.5" />
          <line x1="50" y1="140" x2="290" y2="140" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="140" x2="50" y2="16" stroke="#0f172a" stroke-width="2" />
          <text x="42" y="50" text-anchor="end" font-size="12" font-weight="600">16</text>
          <text x="240" y="158" text-anchor="middle" font-size="12" font-weight="600">2</text>
          <text x="145" y="98" text-anchor="middle" font-size="12" fill="#15803d" font-weight="700">I = 32 N·s</text>
        </svg>
      </div>
    `,
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 8,
    category: "collision",
    topicLabel: "ชนติดกันไป (วัตถุที่สองนิ่ง)",
    question: "วัตถุมวล 3 กิโลกรัม วิ่งด้วยความเร็ว 10 เมตร/วินาที เข้าชนวัตถุมวล 2 กิโลกรัม ที่อยู่นิ่งแล้วติดกันไป จงหาความเร็วหลังชน",
    answer: 6,
    unit: "m/s",
    given: "m<sub>1</sub> = 3 kg, u<sub>1</sub> = 10 m/s, m<sub>2</sub> = 2 kg, u<sub>2</sub> = 0",
    formula: "m<sub>1</sub>u<sub>1</sub> = (m<sub>1</sub> + m<sub>2</sub>)v",
    steps: [
      "3 &times; 10 = (3 + 2)v &rArr; 30 = 5v &rArr; v = 6 m/s"
    ],
    finalAnswer: "6 เมตร/วินาที (m/s)"
  },
  {
    id: 9,
    category: "collision",
    topicLabel: "ชนติดกันไป (วิ่งสวนทางกัน)",
    question: "รถ A มวล 4 กิโลกรัม วิ่งไปทางขวาด้วยความเร็ว 5 เมตร/วินาที ชนประสานงากับรถ B มวล 1 กิโลกรัม ที่วิ่งมาทางซ้ายด้วยความเร็ว 10 เมตร/วินาที แล้วติดกันไป ขนาดความเร็วหลังชนเป็นเท่าใด",
    answer: 2,
    unit: "m/s",
    given: "m<sub>A</sub> = 4 kg (u<sub>A</sub> = +5 m/s), m<sub>B</sub> = 1 kg (u<sub>B</sub> = &minus;10 m/s)",
    formula: "m<sub>A</sub>u<sub>A</sub> + m<sub>B</sub>u<sub>B</sub> = (m<sub>A</sub> + m<sub>B</sub>)v",
    steps: [
      "(4 &times; 5) + (1 &times; (&minus;10)) = (4 + 1)v",
      "20 &minus; 10 = 5v &rArr; v = +2 m/s"
    ],
    finalAnswer: "2 เมตร/วินาที (ไปทางขวา)"
  },
  {
    id: 10,
    category: "collision",
    topicLabel: "ชนแล้วแยกจากกัน (1 มิติ)",
    question: "มวล 5 กิโลกรัม วิ่งไปทางขวาด้วยความเร็ว 6 เมตร/วินาที เข้าชนมวล 3 กิโลกรัม ที่อยู่นิ่ง หลังชนมวล 5 กิโลกรัม เคลื่อนที่ไปทางขวาด้วยความเร็ว 3 เมตร/วินาที มวล 3 กิโลกรัม จะมีความเร็วหลังชนเท่าใด",
    answer: 5,
    unit: "m/s",
    given: "m<sub>1</sub> = 5 kg, u<sub>1</sub> = 6 m/s, m<sub>2</sub> = 3 kg, u<sub>2</sub> = 0, v<sub>1</sub> = 3 m/s",
    formula: "m<sub>1</sub>u<sub>1</sub> = m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub>",
    steps: [
      "5 &times; 6 = (5 &times; 3) + 3v<sub>2</sub> &rArr; 30 = 15 + 3v<sub>2</sub> &rArr; v<sub>2</sub> = 5 m/s"
    ],
    finalAnswer: "5 เมตร/วินาที (m/s)"
  },
  {
    id: 11,
    category: "collision",
    topicLabel: "พลังงานจลน์ที่สูญเสียในการชน",
    question: "มวล 3 กิโลกรัม วิ่งด้วยความเร็ว 10 เมตร/วินาที เข้าชนมวล 2 กิโลกรัม ที่อยู่นิ่งแล้วติดกันไป (ความเร็วร่วมหลังชน 6 เมตร/วินาที) การชนครั้งนี้สูญเสียพลังงานจลน์ไปกี่จูล",
    answer: 60,
    unit: "J",
    given: "m<sub>1</sub> = 3 kg, u<sub>1</sub> = 10 m/s, m<sub>2</sub> = 2 kg, v = 6 m/s",
    formula: "&Delta;E<sub>k,สูญเสีย</sub> = E<sub>k,ก่อน</sub> &minus; E<sub>k,หลัง</sub>",
    steps: [
      "E<sub>k,ก่อน</sub> = &frac12;(3)(10)<sup>2</sup> = 150 J",
      "E<sub>k,หลัง</sub> = &frac12;(5)(6)<sup>2</sup> = 90 J",
      "สูญเสีย = 150 &minus; 90 = 60 J"
    ],
    finalAnswer: "60 จูล (J)"
  },
  {
    id: 12,
    category: "collision",
    topicLabel: "การชนแบบยืดหยุ่น (มวลเท่ากัน)",
    question: "ลูกบิลเลียดมวล 0.5 กิโลกรัม วิ่งด้วยความเร็ว 7 เมตร/วินาที ชนตรงแนวแบบยืดหยุ่นกับลูกบิลเลียดมวล 0.5 กิโลกรัม ที่อยู่นิ่ง หลังชนลูกที่สองมีความเร็วเท่าใด",
    answer: 7,
    unit: "m/s",
    given: "m<sub>1</sub> = m<sub>2</sub> = 0.5 kg, u<sub>1</sub> = 7 m/s, u<sub>2</sub> = 0",
    formula: "m<sub>1</sub> = m<sub>2</sub> ชนยืดหยุ่น &rArr; แลกเปลี่ยนความเร็วกัน",
    steps: [
      "เมื่อมวลเท่ากันและชนยืดหยุ่นตรงแนว จะแลกเปลี่ยนความเร็วกัน: v<sub>2</sub> = u<sub>1</sub> = 7 m/s"
    ],
    finalAnswer: "7 เมตร/วินาที (m/s)"
  },
  {
    id: 13,
    category: "collision",
    topicLabel: "การชนแบบยืดหยุ่น (มวลต่างกัน)",
    question: "วัตถุมวล 4 กิโลกรัม ความเร็ว 5 เมตร/วินาที ชนแบบยืดหยุ่นในหนึ่งมิติกับวัตถุมวล 1 กิโลกรัม ที่อยู่นิ่ง หลังชนวัตถุมวล 1 กิโลกรัม มีความเร็วเท่าใด",
    answer: 8,
    unit: "m/s",
    given: "m<sub>1</sub> = 4 kg, u<sub>1</sub> = 5 m/s, m<sub>2</sub> = 1 kg, u<sub>2</sub> = 0",
    formula: "m<sub>1</sub>u<sub>1</sub> = m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub> และ u<sub>1</sub> + v<sub>1</sub> = v<sub>2</sub>",
    steps: [
      "4(5) = 4v<sub>1</sub> + v<sub>2</sub> &rArr; 4v<sub>1</sub> + v<sub>2</sub> = 20 และ v<sub>1</sub> = v<sub>2</sub> &minus; 5",
      "4(v<sub>2</sub> &minus; 5) + v<sub>2</sub> = 20 &rArr; 5v<sub>2</sub> = 40 &rArr; v<sub>2</sub> = 8 m/s"
    ],
    finalAnswer: "8 เมตร/วินาที (m/s)"
  },
  {
    id: 14,
    category: "collision",
    topicLabel: "การชนแบบยืดหยุ่น (วิ่งตามกัน)",
    question: "วัตถุ A มวล 3 กิโลกรัม วิ่งด้วยความเร็ว 9 เมตร/วินาที ชนท้ายวัตถุ B มวล 3 กิโลกรัม ที่กำลังวิ่งไปทางเดียวกันด้วยความเร็ว 4 เมตร/วินาที แบบยืดหยุ่นสมบูรณ์ หลังชนวัตถุ A มีความเร็วเท่าใด",
    answer: 4,
    unit: "m/s",
    given: "m<sub>A</sub> = m<sub>B</sub> = 3 kg, u<sub>A</sub> = 9 m/s, u<sub>B</sub> = 4 m/s",
    formula: "มวลเท่ากันชนยืดหยุ่น 1 มิติ &rArr; v<sub>A</sub> = u<sub>B</sub>",
    steps: [
      "วัตถุแลกเปลี่ยนความเร็วกัน: v<sub>A</sub> = u<sub>B</sub> = 4 m/s"
    ],
    finalAnswer: "4 เมตร/วินาที (m/s)"
  },
  {
    id: 15,
    category: "recoil",
    topicLabel: "การดีดตัวแยกจากกัน (ปืนใหญ่)",
    question: "ปืนใหญ่มวล 800 กิโลกรัม ยิงกระสุนมวล 4 กิโลกรัม ออกไปในแนวระดับด้วยอัตราเร็ว 300 เมตร/วินาที อัตราเร็วถอยหลังของปืนใหญ่เป็นเท่าใด",
    answer: 1.5,
    unit: "m/s",
    given: "m<sub>ปืน</sub> = 800 kg, m<sub>ลูก</sub> = 4 kg, v<sub>ลูก</sub> = 300 m/s",
    formula: "0 = m<sub>ปืน</sub>v<sub>ปืน</sub> + m<sub>ลูก</sub>v<sub>ลูก</sub>",
    steps: [
      "800 v<sub>ปืน</sub> = &minus;(4 &times; 300) = &minus;1,200 &rArr; |v<sub>ปืน</sub>| = 1.5 m/s"
    ],
    finalAnswer: "1.5 เมตร/วินาที (m/s)"
  },
  {
    id: 16,
    category: "recoil",
    topicLabel: "การดีดตัว (นักสเก็ตน้ำแข็ง)",
    question: "นักสเก็ต A มวล 50 กิโลกรัม และ B มวล 75 กิโลกรัม ยืนนิ่งผลักกันบนลานน้ำแข็งลื่น ถ้านักสเก็ต A ถอยหลังด้วยอัตราเร็ว 6 เมตร/วินาที นักสเก็ต B จะเคลื่อนที่ด้วยอัตราเร็วเท่าใด",
    answer: 4,
    unit: "m/s",
    given: "m<sub>A</sub> = 50 kg, m<sub>B</sub> = 75 kg, v<sub>A</sub> = 6 m/s",
    formula: "m<sub>A</sub>v<sub>A</sub> = m<sub>B</sub>v<sub>B</sub>",
    steps: [
      "50 &times; 6 = 75 &times; v<sub>B</sub> &rArr; v<sub>B</sub> = 300 / 75 = 4 m/s"
    ],
    finalAnswer: "4 เมตร/วินาที (m/s)"
  },
  {
    id: 17,
    category: "recoil",
    topicLabel: "การดีดตัว + พลังงานจลน์",
    question: "รถทดลอง A มวล 2 กิโลกรัม และ B มวล 6 กิโลกรัม อัดสปริงเบาแล้วดีดตัวแยกจากกัน หากรถ B เคลื่อนที่ออกไปด้วยอัตราเร็ว 3 เมตร/วินาที รถ A จะมีพลังงานจลน์กี่จูล",
    answer: 81,
    unit: "J",
    given: "m<sub>A</sub> = 2 kg, m<sub>B</sub> = 6 kg, v<sub>B</sub> = 3 m/s",
    formula: "m<sub>A</sub>v<sub>A</sub> = m<sub>B</sub>v<sub>B</sub> และ E<sub>kA</sub> = &frac12;m<sub>A</sub>v<sub>A</sub><sup>2</sup>",
    steps: [
      "2 &times; v<sub>A</sub> = 6 &times; 3 &rArr; v<sub>A</sub> = 9 m/s",
      "E<sub>kA</sub> = &frac12; &times; 2 &times; (9)<sup>2</sup> = 81 J"
    ],
    finalAnswer: "81 จูล (J)"
  },
  {
    id: 18,
    category: "recoil",
    topicLabel: "การชนใน 2 มิติ (มุมฉาก)",
    question: "วัตถุ A มวล 2 กิโลกรัม วิ่งไปทางทิศตะวันออก (+x) ด้วยความเร็ว 6 เมตร/วินาที ชนกับวัตถุ B มวล 2 กิโลกรัม ที่วิ่งมาทางทิศเหนือ (+y) ด้วยความเร็ว 8 เมตร/วินาที แล้วติดกันไป ขนาดความเร็วหลังชนเป็นเท่าใด",
    answer: 5,
    unit: "m/s",
    given: "m<sub>A</sub> = 2 kg (6 m/s +x), m<sub>B</sub> = 2 kg (8 m/s +y)",
    formula: "p<sub>รวม</sub> = &radic;(p<sub>x</sub><sup>2</sup> + p<sub>y</sub><sup>2</sup>) = (m<sub>A</sub> + m<sub>B</sub>)v",
    steps: [
      "p<sub>x</sub> = 2 &times; 6 = 12, p<sub>y</sub> = 2 &times; 8 = 16 &rArr; p<sub>รวม</sub> = &radic;(12<sup>2</sup> + 16<sup>2</sup>) = 20 kg&middot;m/s",
      "v = 20 / (2 + 2) = 5 m/s"
    ],
    finalAnswer: "5 เมตร/วินาที (m/s)"
  },
  {
    id: 19,
    category: "recoil",
    topicLabel: "ประยุกต์ร่วมบทที่ 5 (ลูกตุ้มขีปนาวุธ)",
    question: "กระสุนมวล 0.05 กิโลกรัม วิ่งด้วยความเร็ว 120 เมตร/วินาที เข้าฝังในแท่งไม้มวล 0.95 กิโลกรัม ที่แขวนอยู่นิ่ง แท่งไม้และกระสุนจะแกว่งขึ้นไปได้สูงจากเดิมกี่เมตร (g = 10 m/s²)",
    answer: 1.8,
    unit: "m",
    given: "m<sub>1</sub> = 0.05 kg, u<sub>1</sub> = 120 m/s, m<sub>2</sub> = 0.95 kg, g = 10 m/s²",
    formula: "m<sub>1</sub>u<sub>1</sub> = (m<sub>1</sub> + m<sub>2</sub>)v และ h = v<sup>2</sup> / (2g)",
    steps: [
      "0.05 &times; 120 = 1.00 &times; v &rArr; v = 6 m/s",
      "h = 6<sup>2</sup> / (2 &times; 10) = 36 / 20 = 1.8 m"
    ],
    finalAnswer: "1.8 เมตร (m)"
  },
  {
    id: 20,
    category: "recoil",
    topicLabel: "ประยุกต์ร่วมบทที่ 5 (ชน + พื้นฝืด)",
    question: "มวล A 3 กิโลกรัม วิ่งด้วยความเร็ว 10 เมตร/วินาที ชนมวล B 2 กิโลกรัม ที่อยู่นิ่งแล้วติดกันไป จากนั้นไถลบนพื้นฝืดที่มีแรงเสียดทานรวม 30 นิวตัน วัตถุทั้งสองไถลได้ไกลกี่เมตรจึงหยุดนิ่ง",
    answer: 3,
    unit: "m",
    given: "m<sub>A</sub> = 3 kg, u<sub>A</sub> = 10 m/s, m<sub>B</sub> = 2 kg, f = 30 N",
    formula: "m<sub>A</sub>u<sub>A</sub> = (m<sub>A</sub> + m<sub>B</sub>)v และ &minus;fs = &minus;&frac12;Mv<sup>2</sup>",
    steps: [
      "3 &times; 10 = 5v &rArr; v = 6 m/s",
      "&minus;30s = &minus;&frac12;(5)(6)<sup>2</sup> = &minus;90 &rArr; s = 3 m"
    ],
    finalAnswer: "3 เมตร (m)"
  }
];

const EXERCISES_CH7_SET2 = [
  {
    id: 1,
    category: "projectile",
    topicLabel: "โพรเจกไทล์แนวระดับ (หาเวลาตก)",
    question: "ยิงวัตถุในแนวระดับด้วยความเร็ว 40 เมตร/วินาที จากหน้าผาสูง 45 เมตร วัตถุใช้เวลากี่วินาทีจึงตกถึงพื้นล่าง (g = 10 m/s²)",
    answer: 3,
    unit: "s",
    given: "u<sub>x</sub> = 40 m/s, u<sub>y</sub> = 0, h = 45 m, g = 10 m/s²",
    formula: "h = &frac12;gt<sup>2</sup>",
    steps: [
      "45 = &frac12;(10)t<sup>2</sup> &rArr; 5t<sup>2</sup> = 45 &rArr; t<sup>2</sup> = 9 &rArr; t = 3 s"
    ],
    finalAnswer: "3 วินาที (s)"
  },
  {
    id: 2,
    category: "projectile",
    topicLabel: "โพรเจกไทล์แนวระดับ (หาระยะตก)",
    question: "จากข้อที่ 1 (ยิงแนวระดับ u<sub>x</sub> = 40 m/s จากหน้าผาสูง 45 m ใช้เวลาตก 3 วินาที) วัตถุจะตกห่างจากฐานหน้าผาในแนวราบกี่เมตร",
    answer: 120,
    unit: "m",
    given: "u<sub>x</sub> = 40 m/s, t = 3 s",
    formula: "s<sub>x</sub> = u<sub>x</sub> &middot; t",
    steps: [
      "s<sub>x</sub> = 40 &times; 3 = 120 m"
    ],
    finalAnswer: "120 เมตร (m)"
  },
  {
    id: 3,
    category: "projectile",
    topicLabel: "ความเร็วขณะกระทบพื้น",
    question: "จากข้อที่ 1 (u<sub>x</sub> = 40 m/s, เวลาตก 3 วินาที, g = 10 m/s²) ขณะวัตถุกระทบพื้นมีอัตราเร็วลัพธ์เท่าใด",
    answer: 50,
    unit: "m/s",
    given: "v<sub>x</sub> = 40 m/s, u<sub>y</sub> = 0, t = 3 s",
    formula: "v<sub>y</sub> = gt และ v = &radic;(v<sub>x</sub><sup>2</sup> + v<sub>y</sub><sup>2</sup>)",
    steps: [
      "v<sub>y</sub> = 10 &times; 3 = 30 m/s",
      "v = &radic;(40<sup>2</sup> + 30<sup>2</sup>) = 50 m/s"
    ],
    finalAnswer: "50 เมตร/วินาที (m/s)"
  },
  {
    id: 4,
    category: "projectile",
    topicLabel: "ความเร็วที่จุดสูงสุด",
    question: "เตะลูกบอลขึ้นจากพื้นด้วยความเร็วต้น 40 เมตร/วินาที ทำมุม 37 องศากับแนวระดับ ณ จุดสูงสุดลูกบอลมีความเร็วเท่าใด (cos 37° = 0.8)",
    answer: 32,
    unit: "m/s",
    given: "u = 40 m/s, &theta; = 37°, cos 37° = 0.8",
    formula: "v<sub>สูงสุด</sub> = u cos(&theta;)",
    steps: [
      "v = 40 &times; 0.8 = 32 m/s"
    ],
    finalAnswer: "32 เมตร/วินาที (m/s)"
  },
  {
    id: 5,
    category: "projectile",
    topicLabel: "เวลาทั้งหมดในการเคลื่อนที่",
    question: "ยิงกระสุนจากพื้นราบด้วยความเร็วต้น 50 เมตร/วินาที ทำมุม 37 องศากับแนวระดับ กระสุนลอยอยู่ในอากาศนานกี่วินาที (sin 37° = 0.6, g = 10 m/s²)",
    answer: 6,
    unit: "s",
    given: "u = 50 m/s, &theta; = 37°, sin 37° = 0.6",
    formula: "T = 2u sin(&theta;) / g",
    steps: [
      "T = 2 &times; 50 &times; 0.6 / 10 = 60 / 10 = 6 s"
    ],
    finalAnswer: "6 วินาที (s)"
  },
  {
    id: 6,
    category: "projectile",
    topicLabel: "ความสูงสูงสุดของโพรเจกไทล์",
    question: "ขว้างลูกบอลขึ้นจากพื้นด้วยความเร็วต้น 20 เมตร/วินาที ทำมุม 30 องศากับแนวระดับ ลูกบอลจะขึ้นไปได้สูงสุดกี่เมตร (sin 30° = 0.5, g = 10 m/s²)",
    answer: 5,
    unit: "m",
    given: "u = 20 m/s, &theta; = 30°, sin 30° = 0.5",
    formula: "H<sub>max</sub> = (u sin &theta;)<sup>2</sup> / (2g)",
    steps: [
      "u<sub>y</sub> = 20 &times; 0.5 = 10 m/s",
      "H<sub>max</sub> = 10<sup>2</sup> / (2 &times; 10) = 100 / 20 = 5 m"
    ],
    finalAnswer: "5 เมตร (m)"
  },
  {
    id: 7,
    category: "projectile",
    topicLabel: "พิสัยไกลสุด (มุม 45°)",
    question: "ยิงลูกบอลด้วยความเร็วต้น 30 เมตร/วินาที ทำมุม 45 องศากับแนวระดับ ลูกบอลตกห่างจากจุดยิงบนระดับเดียวกันกี่เมตร (g = 10 m/s²)",
    answer: 90,
    unit: "m",
    given: "u = 30 m/s, &theta; = 45°",
    formula: "R = u<sup>2</sup> sin(2&theta;) / g",
    steps: [
      "R = 30<sup>2</sup> &times; sin 90° / 10 = 900 / 10 = 90 m"
    ],
    finalAnswer: "90 เมตร (m)"
  },
  {
    id: 8,
    category: "projectile",
    topicLabel: "ระยะตกแนวราบ (มุม 53°)",
    question: "ยิงจรวดขวดน้ำด้วยความเร็วต้น 50 เมตร/วินาที ทำมุม 53 องศากับแนวระดับ จรวดจะตกไกลจากจุดยิงกี่เมตร (sin 53° = 0.8, cos 53° = 0.6)",
    answer: 240,
    unit: "m",
    given: "u = 50 m/s, &theta; = 53°, sin 53° = 0.8, cos 53° = 0.6",
    formula: "T = 2u<sub>y</sub>/g และ R = u<sub>x</sub>T",
    steps: [
      "u<sub>x</sub> = 50 &times; 0.6 = 30 m/s, u<sub>y</sub> = 50 &times; 0.8 = 40 m/s",
      "T = 2(40)/10 = 8 s &rArr; R = 30 &times; 8 = 240 m"
    ],
    finalAnswer: "240 เมตร (m)"
  },
  {
    id: 9,
    category: "circular",
    topicLabel: "ความถี่ของการหมุน",
    question: "พัดลมหมุนด้วยอัตราคงที่ 1,200 รอบ ในเวลา 1 นาที พัดลมนี้มีความถี่ของการหมุนกี่เฮิรตซ์ (Hz)",
    answer: 20,
    unit: "Hz",
    given: "N = 1,200 รอบ, t = 1 นาที = 60 s",
    formula: "f = N / t",
    steps: [
      "f = 1,200 / 60 = 20 Hz"
    ],
    finalAnswer: "20 เฮิรตซ์ (Hz)"
  },
  {
    id: 10,
    category: "circular",
    topicLabel: "อัตราเร็วเชิงเส้นและเชิงมุม",
    question: "แผ่นจานหมุนด้วยอัตราเร็วเชิงมุม 6 เรเดียน/วินาที จุดที่อยู่ห่างจากจุดศูนย์กลาง 0.5 เมตร มีอัตราเร็วเชิงเส้นกี่เมตร/วินาที",
    answer: 3,
    unit: "m/s",
    given: "&omega; = 6 rad/s, r = 0.5 m",
    formula: "v = &omega;r",
    steps: [
      "v = 6 &times; 0.5 = 3 m/s"
    ],
    finalAnswer: "3 เมตร/วินาที (m/s)"
  },
  {
    id: 11,
    category: "circular",
    topicLabel: "ความเร่งสู่ศูนย์กลาง",
    question: "วัตถุเคลื่อนที่เป็นวงกลมรัศมี 25 เมตร ด้วยอัตราเร็วคงที่ 15 เมตร/วินาที มีความเร่งสู่ศูนย์กลางกี่เมตร/วินาที²",
    answer: 9,
    unit: "m/s²",
    given: "r = 25 m, v = 15 m/s",
    formula: "a<sub>c</sub> = v<sup>2</sup> / r",
    steps: [
      "a<sub>c</sub> = 15<sup>2</sup> / 25 = 225 / 25 = 9 m/s²"
    ],
    finalAnswer: "9 เมตร/วินาที² (m/s²)"
  },
  {
    id: 12,
    category: "circular",
    topicLabel: "แรงสู่ศูนย์กลาง (จาก v)",
    question: "วัตถุมวล 2 กิโลกรัม เคลื่อนที่เป็นวงกลมรัศมี 4 เมตร ด้วยอัตราเร็วคงที่ 8 เมตร/วินาที แรงสู่ศูนย์กลางที่กระทำมีขนาดกี่นิวตัน",
    answer: 32,
    unit: "N",
    given: "m = 2 kg, r = 4 m, v = 8 m/s",
    formula: "F<sub>c</sub> = mv<sup>2</sup> / r",
    steps: [
      "F<sub>c</sub> = (2 &times; 8<sup>2</sup>) / 4 = 128 / 4 = 32 N"
    ],
    finalAnswer: "32 นิวตัน (N)"
  },
  {
    id: 13,
    category: "circular",
    topicLabel: "แรงสู่ศูนย์กลาง (จาก ω)",
    question: "วางเหรียญมวล 0.4 กิโลกรัม ห่างจากแกนหมุน 0.5 เมตร บนจานหมุนด้วยอัตราเร็วเชิงมุม 10 เรเดียน/วินาที แรงเสียดทานสถิตที่ทำหน้าที่เป็นแรงสู่ศูนย์กลางมีขนาดกี่นิวตัน",
    answer: 20,
    unit: "N",
    given: "m = 0.4 kg, r = 0.5 m, &omega; = 10 rad/s",
    formula: "F<sub>c</sub> = m&omega;<sup>2</sup>r",
    steps: [
      "F<sub>c</sub> = 0.4 &times; (10)<sup>2</sup> &times; 0.5 = 20 N"
    ],
    finalAnswer: "20 นิวตัน (N)"
  },
  {
    id: 14,
    category: "circular",
    topicLabel: "อัตราเร็วสูงสุดก่อนเชือกขาด",
    question: "เชือกยาว 1.6 เมตร ทนแรงตึงสูงสุด 90 นิวตัน ผูกมวล 1 กิโลกรัม เหวี่ยงเป็นวงกลมในแนวระดับ (ไม่คิดน้ำหนัก) จะเหวี่ยงได้ด้วยอัตราเร็วสูงสุดกี่เมตร/วินาที",
    answer: 12,
    unit: "m/s",
    given: "r = 1.6 m, m = 1 kg, T<sub>max</sub> = 90 N",
    formula: "T<sub>max</sub> = mv<sub>max</sub><sup>2</sup> / r",
    steps: [
      "90 = (1 &times; v<sub>max</sub><sup>2</sup>) / 1.6 &rArr; v<sub>max</sub><sup>2</sup> = 144 &rArr; v<sub>max</sub> = 12 m/s"
    ],
    finalAnswer: "12 เมตร/วินาที (m/s)"
  },
  {
    id: 15,
    category: "app",
    topicLabel: "ถนนโค้งราบ",
    question: "ถนนโค้งราบรัศมี 100 เมตร มีสัมประสิทธิ์ความเสียดทานสถิต 0.9 รถยนต์จะเลี้ยวโค้งได้โดยไม่ไถลด้วยอัตราเร็วสูงสุดกี่เมตร/วินาที (g = 10 m/s²)",
    answer: 30,
    unit: "m/s",
    given: "r = 100 m, &mu;<sub>s</sub> = 0.9, g = 10 m/s²",
    formula: "v<sub>max</sub> = &radic;(&mu;<sub>s</sub>gr)",
    steps: [
      "v<sub>max</sub> = &radic;(0.9 &times; 10 &times; 100) = &radic;900 = 30 m/s"
    ],
    finalAnswer: "30 เมตร/วินาที (m/s)"
  },
  {
    id: 16,
    category: "app",
    topicLabel: "ถนนโค้งยกเอียง",
    question: "ถนนโค้งรัศมี 120 เมตร ยกพื้นถนนเอียงทำมุม 37 องศากับแนวระดับ เพื่อให้รถเลี้ยวได้โดยไม่ต้องพึ่งแรงเสียดทาน ต้องกำหนดอัตราเร็วรถเท่าใด (tan 37° = 0.75, g = 10 m/s²)",
    answer: 30,
    unit: "m/s",
    given: "r = 120 m, &theta; = 37°, tan 37° = 0.75, g = 10 m/s²",
    formula: "v = &radic;(rg tan &theta;)",
    steps: [
      "v = &radic;(120 &times; 10 &times; 0.75) = &radic;900 = 30 m/s"
    ],
    finalAnswer: "30 เมตร/วินาที (m/s)"
  },
  {
    id: 17,
    category: "app",
    topicLabel: "ลูกตุ้มกรวย",
    question: "แกว่งลูกตุ้มเป็นวงกลมในแนวระดับรัศมี 1.2 เมตร โดยเส้นเชือกกางทำมุม 53 องศากับแนวดิ่ง จงหาอัตราเร็วของลูกตุ้ม (tan 53° = 4/3, g = 10 m/s²)",
    answer: 4,
    unit: "m/s",
    given: "r = 1.2 m, &theta; = 53°, tan 53° = 4/3, g = 10 m/s²",
    formula: "v = &radic;(rg tan &theta;)",
    steps: [
      "v = &radic;(1.2 &times; 10 &times; 4/3) = &radic;(12 &times; 4/3) = &radic;16 = 4 m/s"
    ],
    finalAnswer: "4 เมตร/วินาที (m/s)"
  },
  {
    id: 18,
    category: "app",
    topicLabel: "วงกลมแนวดิ่ง (จุดต่ำสุด)",
    question: "ผูกมวล 3 กิโลกรัม กับเชือกยาว 2 เมตร แกว่งเป็นวงกลมในแนวดิ่ง ขณะผ่านจุดต่ำสุดมีความเร็ว 6 เมตร/วินาที แรงตึงเชือกขณะนั้นมีค่ากี่นิวตัน (g = 10 m/s²)",
    answer: 84,
    unit: "N",
    given: "m = 3 kg, r = 2 m, v = 6 m/s, g = 10 m/s²",
    formula: "T = mg + mv<sup>2</sup> / r",
    steps: [
      "T = (3 &times; 10) + (3 &times; 6<sup>2</sup> / 2) = 30 + 54 = 84 N"
    ],
    finalAnswer: "84 นิวตัน (N)"
  },
  {
    id: 19,
    category: "app",
    topicLabel: "วงกลมแนวดิ่ง (จุดสูงสุด)",
    question: "หมุนถังน้ำด้วยเชือกเป็นวงกลมในแนวดิ่งรัศมี 2.5 เมตร ณ จุดสูงสุดต้องแกว่งด้วยอัตราเร็วอย่างน้อยที่สุดกี่เมตร/วินาทีน้ำจึงไม่หกลงมา (g = 10 m/s²)",
    answer: 5,
    unit: "m/s",
    given: "r = 2.5 m, g = 10 m/s²",
    formula: "v<sub>min</sub> = &radic;(gr)",
    steps: [
      "v<sub>min</sub> = &radic;(10 &times; 2.5) = &radic;25 = 5 m/s"
    ],
    finalAnswer: "5 เมตร/วินาที (m/s)"
  },
  {
    id: 20,
    category: "app",
    topicLabel: "ดาวเทียม (กฎเคปเลอร์ T² ∝ r³)",
    question: "ดาวเทียม A โคจรรอบดาวเคราะห์ที่รัศมี r ด้วยคาบ 1 ชั่วโมง ดาวเทียม B ที่โคจรรอบดาวเคราะห์ดวงเดียวกันที่รัศมี 9r จะมีคาบการโคจรกี่ชั่วโมง",
    answer: 27,
    unit: "ชั่วโมง",
    given: "r<sub>A</sub> = r, T<sub>A</sub> = 1 ชั่วโมง, r<sub>B</sub> = 9r",
    formula: "(T<sub>B</sub> / T<sub>A</sub>)<sup>2</sup> = (r<sub>B</sub> / r<sub>A</sub>)<sup>3</sup>",
    steps: [
      "(T<sub>B</sub> / 1)<sup>2</sup> = 9<sup>3</sup> = 729 &rArr; T<sub>B</sub> = &radic;729 = 27 ชั่วโมง"
    ],
    finalAnswer: "27 ชั่วโมง"
  }
];

