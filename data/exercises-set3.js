// =========================================================
// Exercise Set 3: ติวสอบประยุกต์ (Chapters 4, 5, 6 & 7 — 80 Questions)
// =========================================================

const EXERCISES_CH4_SET3 = [
  {
    id: 1,
    category: "trans",
    topicLabel: "ศูนย์กลางมวล 2 มิติ (ระยะจากจุดกำเนิด)",
    question: "วางมวล 2 kg ที่ (0, 0), มวล 3 kg ที่ (0, 8) และมวล 1 kg ที่ (18, 0) ในระนาบ XY (หน่วยเมตร) จุดศูนย์กลางมวลของระบบอยู่ห่างจากจุดกำเนิด (0, 0) กี่เมตร",
    answer: 5,
    unit: "m",
    given: "m<sub>1</sub>=2 (0,0), m<sub>2</sub>=3 (0,8), m<sub>3</sub>=1 (18,0)",
    formula: "x<sub>cm</sub> = &Sigma;m<sub>i</sub>x<sub>i</sub>/&Sigma;m, y<sub>cm</sub> = &Sigma;m<sub>i</sub>y<sub>i</sub>/&Sigma;m และ r = &radic;(x<sub>cm</sub><sup>2</sup> + y<sub>cm</sub><sup>2</sup>)",
    steps: [
      "x<sub>cm</sub> = (0 + 0 + 18) / (2 + 3 + 1) = 18 / 6 = 3 m",
      "y<sub>cm</sub> = (0 + 24 + 0) / 6 = 24 / 6 = 4 m",
      "ระยะห่างจากจุดกำเนิด: r = &radic;(3<sup>2</sup> + 4<sup>2</sup>) = 5 m"
    ],
    finalAnswer: "5 เมตร (m)",
    tall: true
  },
  {
    id: 2,
    category: "trans",
    topicLabel: "ศูนย์กลางมวลของท่อนวัตถุต่อกัน",
    question: "นำแท่งโลหะสม่ำเสมอ 2 แท่งมาวางต่อกันตามแนวแกน x โดยแท่ง A มวล 4 kg มีจุดกึ่งกลางที่ x = 2 m และแท่ง B มวล 6 kg มีจุดกึ่งกลางที่ x = 7 m จุดศูนย์กลางมวลรวมอยู่ที่ x กี่เมตร",
    answer: 5,
    unit: "m",
    given: "m<sub>A</sub> = 4 kg (x<sub>A</sub> = 2 m), m<sub>B</sub> = 6 kg (x<sub>B</sub> = 7 m)",
    formula: "x<sub>cm</sub> = (m<sub>A</sub>x<sub>A</sub> + m<sub>B</sub>x<sub>B</sub>) / (m<sub>A</sub> + m<sub>B</sub>)",
    steps: [
      "x<sub>cm</sub> = [(4 &times; 2) + (6 &times; 7)] / (4 + 6) = (8 + 42) / 10 = 5 m"
    ],
    finalAnswer: "5 เมตร (m)"
  },
  {
    id: 3,
    category: "trans",
    topicLabel: "สมดุลระบบรอกและแรงเสียดทาน",
    question: "กล่องมวล 10 kg วางบนโต๊ะราบผูกเชือกเบาพาดผ่านรอกลื่นไปแขวนกับถ่วงมวล 5 kg ในแนวดิ่ง หากทั้งระบบหยุดนิ่งในสมดุล แรงเสียดทานสถิตที่โต๊ะกระทำต่อกล่องบนโต๊ะมีขนาดกี่นิวตัน (g = 10 m/s²)",
    answer: 50,
    unit: "N",
    given: "m<sub>แขวน</sub> = 5 kg, ระบบสมดุล, g = 10 m/s²",
    formula: "T = m<sub>แขวน</sub>g และ f<sub>s</sub> = T",
    steps: [
      "พิจารณาส่วนที่แขวน: T = m<sub>แขวน</sub>g = 5 &times; 10 = 50 N",
      "พิจารณากล่องบนโต๊ะ (&Sigma;F<sub>x</sub> = 0): แรงเสียดทาน f<sub>s</sub> = T = 50 N"
    ],
    finalAnswer: "50 นิวตัน (N)"
  },
  {
    id: 4,
    category: "trans",
    topicLabel: "สมดุลเชือกเอียง + เชือกแนวระดับ",
    question: "แขวนโคมไฟหนัก 60 N ด้วยเชือกเส้นที่ 1 ที่ทำมุม 53° กับเพดาน แล้วใช้เชือกเส้นที่ 2 ดึงรั้งปมเชือกในแนวระดับให้สมดุล จงหาแรงดึงในเชือกแนวระดับเส้นที่ 2 (sin 53° = 0.8, cos 53° = 0.6)",
    answer: 45,
    unit: "N",
    given: "W = 60 N, &theta; = 53° กับเพดาน",
    formula: "T<sub>1</sub> sin 53° = W และ T<sub>2</sub> = T<sub>1</sub> cos 53°",
    steps: [
      "สมดุลแนวดิ่ง: T<sub>1</sub>(0.8) = 60 &rArr; T<sub>1</sub> = 75 N",
      "สมดุลแนวระดับ: T<sub>2</sub> = T<sub>1</sub> cos 53° = 75 &times; 0.6 = 45 N"
    ],
    finalAnswer: "45 นิวตัน (N)"
  },
  {
    id: 5,
    category: "trans",
    topicLabel: "สมดุลบนพื้นเอียงฝืด",
    question: "กล่องมวล 10 kg วางบนพื้นเอียงทำมุม 37° กับแนวระดับ (&mu;<sub>s</sub> = 0.5) จงหาแรงขนานพื้นเอียงทิศขึ้นที่น้อยที่สุดที่ทำให้กล่องเริ่มเคลื่อนที่ขึ้นตามพื้นเอียง (sin 37° = 0.6, cos 37° = 0.8, g = 10 m/s²)",
    answer: 100,
    unit: "N",
    given: "m = 10 kg (mg = 100 N), &theta; = 37°, &mu;<sub>s</sub> = 0.5",
    formula: "F = mg sin 37° + &mu;<sub>s</sub>mg cos 37°",
    steps: [
      "แรงฉุดลงตามพื้นเอียง = mg sin 37° = 100 &times; 0.6 = 60 N",
      "แรงเสียดทานสถิตสูงสุด (ต้านการขึ้น) = &mu;<sub>s</sub>N = 0.5 &times; (100 &times; 0.8) = 40 N",
      "แรงดันขึ้นน้อยที่สุด: F = 60 + 40 = 100 N"
    ],
    finalAnswer: "100 นิวตัน (N)",
    tall: true
  },
  {
    id: 6,
    category: "trans",
    topicLabel: "สมดุลแรง 3 แรง",
    question: "วัตถุหนัก 120 N แขวนด้วยเชือกเอียงทำมุม 30° กับเพดานและถูกดึงด้วยเชือกอีกเส้นในแนวระดับให้สมดุล แรงดึงในเชือกเส้นที่เอียงมีขนาดกี่นิวตัน (sin 30° = 0.5)",
    answer: 240,
    unit: "N",
    given: "W = 120 N, มุมกับเพดาน 30°",
    formula: "T sin 30° = W",
    steps: [
      "สมดุลในแนวดิ่ง: T &times; 0.5 = 120 &rArr; T = 240 N"
    ],
    finalAnswer: "240 นิวตัน (N)"
  },
  {
    id: 7,
    category: "trans",
    topicLabel: "สมดุลระบบมวลบนพื้นเอียงคู่",
    question: "มวล m<sub>1</sub> = 8 kg วางบนพื้นเอียงลื่นทำมุม 30° ผูกเชือกผ่านรอกลื่นยอดเนินกับมวล m<sub>2</sub> บนพื้นเอียงลื่นอีกด้านที่ทำมุม 53° หากระบบหยุดนิ่งในสมดุล มวล m<sub>2</sub> มีค่ากี่กิโลกรัม (sin 30° = 0.5, sin 53° = 0.8)",
    answer: 5,
    unit: "kg",
    given: "m<sub>1</sub> = 8 kg (&theta;<sub>1</sub> = 30°), &theta;<sub>2</sub> = 53°, พื้นเอียงลื่น",
    formula: "m<sub>1</sub>g sin 30° = m<sub>2</sub>g sin 53°",
    steps: [
      "ตัด g ทั้งสองข้าง: 8 &times; 0.5 = m<sub>2</sub> &times; 0.8",
      "4 = 0.8 m<sub>2</sub> &rArr; m<sub>2</sub> = 5 kg"
    ],
    finalAnswer: "5 กิโลกรัม (kg)"
  },
  {
    id: 8,
    category: "rot",
    topicLabel: "โมเมนต์ของแรงทำมุม",
    question: "ออกแรง 50 N ดึงปลายคานที่ยาว 1.2 m ทำมุม 53° กับแนวคาน โมเมนต์ของแรงรอบจุดหมุนอีกปลายมีขนาดกี่นิวตัน·เมตร (sin 53° = 0.8)",
    answer: 48,
    unit: "N·m",
    given: "F = 50 N, r = 1.2 m, &theta; = 53°",
    formula: "M = Fr sin 53°",
    steps: [
      "M = 50 &times; 1.2 &times; 0.8 = 60 &times; 0.8 = 48 N&middot;m"
    ],
    finalAnswer: "48 นิวตัน·เมตร (N·m)"
  },
  {
    id: 9,
    category: "rot",
    topicLabel: "คานสม่ำเสมอจุดหมุนเยื้องศูนย์",
    question: "คานสม่ำเสมอยาว 4 m หนัก 100 N วางบนจุดหมุนที่ห่างจากปลายซ้าย 1 m หากแขวนวัตถุหนัก 30 N ที่ปลายขวา จะต้องแขวนวัตถุหนักกี่นิวตันที่ปลายซ้ายคานจึงสมดุลในแนวระดับ",
    answer: 190,
    unit: "N",
    given: "L = 4 m (C.G. ที่ 2 m คือห่างขวาจุดหมุน 1 m), จุดหมุนที่ 1 m, 30 N ที่ 4 m (ห่างจุดหมุน 3 m)",
    formula: "&Sigma;M<sub>ทวน</sub> = &Sigma;M<sub>ตาม</sub>",
    steps: [
      "โมเมนต์ทวนเข็ม (ปลายซ้าย): W<sub>ซ้าย</sub> &times; 1",
      "โมเมนต์ตามเข็ม (น้ำหนักคาน + ปลายขวา): (100 &times; 1) + (30 &times; 3) = 190 N&middot;m",
      "W<sub>ซ้าย</sub> = 190 N"
    ],
    finalAnswer: "190 นิวตัน (N)"
  },
  {
    id: 10,
    category: "rot",
    topicLabel: "คานยื่นบนเสารับ 2 ต้น",
    question: "สะพานสม่ำเสมอยาว 8 m หนัก 300 N วางบนเสา A ที่ปลายซ้าย (0 m) และเสา B ที่ระยะ 6 m มีคนหนัก 600 N ยืนอยู่ที่ปลายขวาสุด (8 m) แรงปฏิกิริยาที่เสา B มีค่ากี่นิวตัน",
    answer: 1000,
    unit: "N",
    given: "L = 8 m, W<sub>สะพาน</sub> = 300 N (ที่ 4 m), เสา B ที่ 6 m, คน 600 N ที่ 8 m",
    formula: "เทคโมเมนต์รอบเสา A: N<sub>B</sub> &times; 6 = (300 &times; 4) + (600 &times; 8)",
    steps: [
      "N<sub>B</sub> &times; 6 = 1,200 + 4,800 = 6,000",
      "N<sub>B</sub> = 6,000 / 6 = 1,000 N"
    ],
    finalAnswer: "1,000 นิวตัน (N)"
  },
  {
    id: 11,
    category: "rot",
    topicLabel: "คานปั้นจั่นและสายเคเบิล",
    question: "คานสม่ำเสมอยาว 6 m หนัก 200 N ยึดบานพับที่ปลายซ้ายวางตัวในแนวระดับ แขวนน้ำหนัก 400 N ที่ปลายขวา (6 m) และยึดสายเคเบิลที่ระยะ 4 m จากบานพับโดยทำมุม 30° เหนือแนวคาน แรงตึงในสายเคเบิลมีค่ากี่นิวตัน (sin 30° = 0.5)",
    answer: 1500,
    unit: "N",
    given: "L = 6 m, W<sub>คาน</sub> = 200 N (ที่ 3 m), W<sub>ถ่วง</sub> = 400 N (ที่ 6 m), สายเคเบิลที่ 4 m มุม 30°",
    formula: "(T sin 30°) &times; 4 = (200 &times; 3) + (400 &times; 6)",
    steps: [
      "T &times; 0.5 &times; 4 = 600 + 2,400 = 3,000",
      "2T = 3,000 &rArr; T = 1,500 N"
    ],
    finalAnswer: "1,500 นิวตัน (N)",
    tall: true
  },
  {
    id: 12,
    category: "rot",
    topicLabel: "ประยุกต์ (แรงกลิ้งล้อขึ้นขอบฟุตบาท)",
    question: "ล้อกลมสม่ำเสมอรัศมี 0.5 m หนัก 120 N วางชิดขอบขั้นบันไดสูง 0.1 m หากออกแรงดึง F ในแนวระดับที่แกนกลางล้อ ต้องออกแรงอย่างน้อยกี่นิวตันล้อจึงเริ่มปีนขึ้นขอบขั้นบันได",
    answer: 90,
    unit: "N",
    given: "R = 0.5 m, W = 120 N, h = 0.1 m",
    formula: "F(R &minus; h) = W &radic;[R<sup>2</sup> &minus; (R &minus; h)<sup>2</sup>]",
    steps: [
      "ระยะแนวดิ่งจากมุมขั้นบันไดถึงจุดศูนย์กลางล้อ: R &minus; h = 0.5 &minus; 0.1 = 0.4 m",
      "ระยะแนวราบจากมุมขั้นบันไดถึงแนวแรงน้ำหนัก: &radic;(0.5<sup>2</sup> &minus; 0.4<sup>2</sup>) = 0.3 m",
      "สมดุลโมเมนต์รอบมุมขั้นบันได: F &times; 0.4 = 120 &times; 0.3 = 36 &rArr; F = 90 N"
    ],
    finalAnswer: "90 นิวตัน (N)",
    tall: true
  },
  {
    id: 13,
    category: "rot",
    topicLabel: "หาตำแหน่งจุดหมุนของคานเบา",
    question: "คานเบายาว 5 m แขวนน้ำหนัก 40 N ที่ตำแหน่ง 0 m, แขวน 100 N ที่ตำแหน่ง 2 m และแขวน 60 N ที่ตำแหน่ง 5 m ต้องวางจุดหมุนไว้ที่ตำแหน่งใด (วัดจาก 0 m) คานจึงสมดุลในแนวระดับ",
    answer: 2.5,
    unit: "m",
    given: "40 N (0 m), 100 N (2 m), 60 N (5 m)",
    formula: "x<sub>จุดหมุน</sub> = &Sigma;(W<sub>i</sub>x<sub>i</sub>) / &Sigma;W<sub>i</sub>",
    steps: [
      "&Sigma;(W<sub>i</sub>x<sub>i</sub>) = (40 &times; 0) + (100 &times; 2) + (60 &times; 5) = 200 + 300 = 500 N&middot;m",
      "น้ำหนักรวม = 40 + 100 + 60 = 200 N &rArr; x = 500 / 200 = 2.5 m"
    ],
    finalAnswer: "2.5 เมตร (m)",
    tall: true
  },
  {
    id: 14,
    category: "rot",
    topicLabel: "คานยึดผนังด้วยลวดสลิงสามเหลี่ยม 3-4-5",
    question: "คานสม่ำเสมอยาว 4 m หนัก 120 N ยึดบานพับที่ผนังและวางตัวในแนวระดับ โดยมีลวดสลิงดึงจากปลายคานด้านนอกขึ้นไปยึดที่ผนังสูงจากบานพับ 3 m จงหาแรงดึงในลวดสลิง",
    answer: 100,
    unit: "N",
    given: "L = 4 m, W = 120 N (ที่ 2 m), ระยะสูงบนผนัง = 3 m (ความยาวลวด = 5 m, sin &theta; = 3/5 = 0.6)",
    formula: "(T sin &theta;) &middot; 4 = 120 &times; 2",
    steps: [
      "จากสามเหลี่ยม 3-4-5 ได้ sin &theta; = 3/5 = 0.6",
      "เทคโมเมนต์รอบบานพับ: (T &times; 0.6) &times; 4 = 240 &rArr; 2.4T = 240 &rArr; T = 100 N"
    ],
    finalAnswer: "100 นิวตัน (N)"
  },
  {
    id: 15,
    category: "stability",
    topicLabel: "หาแรงคู่ควบ",
    question: "ใช้มือหมุนด้ามจับคู่ขนานที่มีระยะห่างระหว่างแนวแรง 0.6 m จนเกิดโมเมนต์ของแรงคู่ควบ 24 N·m ต้องออกแรงข้างละกี่นิวตัน",
    answer: 40,
    unit: "N",
    given: "d = 0.6 m, M<sub>c</sub> = 24 N&middot;m",
    formula: "F = M<sub>c</sub> / d",
    steps: [
      "F = 24 / 0.6 = 40 N"
    ],
    finalAnswer: "40 นิวตัน (N)"
  },
  {
    id: 16,
    category: "stability",
    topicLabel: "เสถียรภาพ (ความสูงสูงสุดไม่ล้มบนพื้นเอียง)",
    question: "วางกล่องสม่ำเสมอฐานกว้าง 0.6 m บนพื้นเอียงทำมุม 37° กับแนวระดับ (พื้นเอียงฝืดมากไม่ไถล) กล่องจะมีความสูงได้มากที่สุดกี่เมตรจึงจะยังไม่พลิกล้ม (tan 37° = 0.75)",
    answer: 0.8,
    unit: "m",
    given: "b = 0.6 m, &theta; = 37°, tan 37° = 0.75",
    formula: "tan &theta;<sub>crit</sub> = b / h",
    steps: [
      "0.75 = 0.6 / h &rArr; h = 0.6 / 0.75 = 0.8 m"
    ],
    finalAnswer: "0.8 เมตร (m)"
  },
  {
    id: 17,
    category: "stability",
    topicLabel: "ประยุกต์ (ล้มก่อนหรือไถลก่อน)",
    question: "ตู้มวล 15 kg ฐานกว้าง 0.8 m สูง 1.2 m วางบนพื้นที่มี &mu;<sub>s</sub> = 0.4 หากผลักในแนวระดับที่ขอบบนสุด (1.2 m) ตู้จะเริ่มขยับ (ไถลหรือล้ม) เมื่อออกแรงกี่นิวตัน (g = 10 m/s²)",
    answer: 50,
    unit: "N",
    given: "W = N = 150 N, b = 0.8 m, y = 1.2 m, &mu;<sub>s</sub> = 0.4",
    formula: "F<sub>ไถล</sub> = &mu;<sub>s</sub>N เทียบ F<sub>ล้ม</sub> = W(b/2) / y",
    steps: [
      "F<sub>ไถล</sub> = 0.4 &times; 150 = 60 N",
      "F<sub>ล้ม</sub> = (150 &times; 0.4) / 1.2 = 60 / 1.2 = 50 N",
      "เนื่องจาก 50 N &lt; 60 N ตู้จึงพลิกล้มก่อนที่แรง 50 N"
    ],
    finalAnswer: "50 นิวตัน (ล้มก่อนไถล)"
  },
  {
    id: 18,
    category: "stability",
    topicLabel: "บันไดพิงผนังลื่น + คนปีนบันได",
    question: "บันไดสม่ำเสมอยาว 5 m หนัก 160 N พิงผนังลื่นโดยฐานห่างผนัง 3 m (สูง 4 m) มีคนหนัก 200 N ปีนขึ้นไปได้ 3/5 ของความยาวบันได (ห่างผนังตามแนวราบจากโคน 1.8 m) แรงเสียดทานที่พื้นมีค่ากี่นิวตัน",
    answer: 150,
    unit: "N",
    given: "W<sub>บันได</sub> = 160 N (ที่ 1.5 m), W<sub>คน</sub> = 200 N (ที่ 1.8 m), สูง 4 m",
    formula: "N<sub>ผนัง</sub> &times; 4 = (160 &times; 1.5) + (200 &times; 1.8)",
    steps: [
      "4 N<sub>ผนัง</sub> = 240 + 360 = 600 &rArr; N<sub>ผนัง</sub> = 150 N",
      "f<sub>พื้น</sub> = N<sub>ผนัง</sub> = 150 N"
    ],
    finalAnswer: "150 นิวตัน (N)",
    tall: true
  },
  {
    id: 19,
    category: "stability",
    topicLabel: "แผ่นไม้ยื่นขอบโต๊ะ",
    question: "แผ่นไม้สม่ำเสมอยาว 5 m หนัก 200 N วางพาดบนโต๊ะโดยยื่นพ้นขอบโต๊ะ 2 m จะแขวนวัตถุที่ปลายที่ยื่นได้หนักสุดกี่นิวตันโดยไม่พลิกคว่ำ",
    answer: 50,
    unit: "N",
    given: "L = 5 m (C.G. ที่ 2.5 m), ขอบโต๊ะอยู่ที่ 3 m (C.G. ห่างขอบโต๊ะ 0.5 m), ยื่น 2 m",
    formula: "W &times; 2 = 200 &times; 0.5",
    steps: [
      "2W = 100 &rArr; W = 50 N"
    ],
    finalAnswer: "50 นิวตัน (N)",
    tall: true
  },
  {
    id: 20,
    category: "stability",
    topicLabel: "ลูกบาศก์บนพื้นฝืด",
    question: "ลูกบาศก์สม่ำเสมอมวล 10 kg ยาวด้านละ 1.0 m วางบนพื้นที่มี &mu;<sub>s</sub> = 0.6 ออกแรงผลักในแนวระดับที่ขอบบนสุด (สูง 1.0 m) ต้องออกแรงอย่างน้อยกี่นิวตันลูกบาศก์จึงเริ่มขยับ (g = 10 m/s²)",
    answer: 50,
    unit: "N",
    given: "W = N = 100 N, b = 1.0 m, y = 1.0 m, &mu;<sub>s</sub> = 0.6",
    formula: "F<sub>ไถล</sub> = &mu;<sub>s</sub>N เทียบ F<sub>ล้ม</sub> = W(b/2) / y",
    steps: [
      "F<sub>ไถล</sub> = 0.6 &times; 100 = 60 N",
      "F<sub>ล้ม</sub> = (100 &times; 0.5) / 1.0 = 50 N (น้อยกว่า 60 N จึงเริ่มล้มก่อน)"
    ],
    finalAnswer: "50 นิวตัน (ล้มก่อนไถล)"
  }
];

const EXERCISES_CH5_SET3 = [
  {
    id: 1,
    category: "work",
    topicLabel: "งานบนพื้นเอียงลื่น",
    question: "ลากกล่องมวล 20 kg ขึ้นตามพื้นเอียงลื่นทำมุม 30° เป็นระยะทางตามพื้นเอียง 10 m ด้วยความเร็วคงที่ งานที่ใช้ในการลากมีค่ากี่จูล (sin 30° = 0.5, g = 10 m/s²)",
    answer: 1000,
    unit: "J",
    given: "m = 20 kg, s = 10 m, &theta; = 30° &rArr; h = 10 sin 30° = 5 m",
    formula: "W = mgh",
    steps: [
      "W = 20 &times; 10 &times; 5 = 1,000 J"
    ],
    finalAnswer: "1,000 จูล (J)"
  },
  {
    id: 2,
    category: "work",
    topicLabel: "งานลัพธ์ (แรงทำมุม + แรงเสียดทาน)",
    question: "ลากวัตถุด้วยแรง 100 N ทำมุม 53° กับแนวระดับไปตามพื้นราบได้ระยะทาง 15 m หากพื้นมีแรงเสียดทานกระทำ 20 N งานลัพธ์ที่กระทำต่อวัตถุเป็นกี่จูล (cos 53° = 0.6)",
    answer: 600,
    unit: "J",
    given: "F = 100 N, &theta; = 53°, f = 20 N, s = 15 m",
    formula: "W<sub>net</sub> = (F cos 53° &minus; f) &middot; s",
    steps: [
      "แรงดึงแนวระดับ = 100 &times; 0.6 = 60 N",
      "W<sub>net</sub> = (60 &minus; 20) &times; 15 = 40 &times; 15 = 600 J"
    ],
    finalAnswer: "600 จูล (J)"
  },
  {
    id: 3,
    category: "work",
    topicLabel: "งานในการยกลิฟต์มีความเร่ง",
    question: "ลิฟต์มวล 1,000 kg ถูกดึงขึ้นในแนวดิ่งด้วยความเร่งคงที่ 2 m/s² เป็นระยะทาง 10 m จงหางานของแรงดึงสายเคเบิล (g = 10 m/s²)",
    answer: 120000,
    unit: "J",
    given: "m = 1,000 kg, a = 2 m/s², s = 10 m, g = 10 m/s²",
    formula: "T = m(g + a) และ W = T &middot; s",
    steps: [
      "T = 1,000(10 + 2) = 12,000 N",
      "W = 12,000 &times; 10 = 120,000 J"
    ],
    finalAnswer: "120,000 จูล (หรือ 120 kJ)"
  },
  {
    id: 4,
    category: "work",
    topicLabel: "งานจากกราฟ F-s (มีแรงต้านเป็นลบ)",
    question: "จากกราฟ F-s ช่วง s = 0 ถึง 5 m มีแรงคงที่ +40 N และช่วง s = 5 ถึง 8 m มีแรงต้านคงที่ &minus;20 N จงหางานลัพธ์ตลอดระยะทาง 8 เมตร",
    answer: 140,
    unit: "J",
    given: "W<sub>1</sub> = (+40 &times; 5), W<sub>2</sub> = (&minus;20 &times; 3)",
    formula: "W<sub>net</sub> = พื้นที่บวก &minus; พื้นที่ลบ",
    steps: [
      "W<sub>net</sub> = (40 &times; 5) + (&minus;20 &times; 3) = 200 &minus; 60 = 140 J"
    ],
    blankSvg: `
      <div class="svg-wrap" style="margin:0.55rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="300" height="160" aria-label="กราฟ F-s ชุด 3 ข้อ 4">
          <rect x="50" y="30" width="130" height="75" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2" />
          <rect x="180" y="105" width="80" height="38" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="2" />
          <line x1="50" y1="105" x2="290" y2="105" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="15" x2="50" y2="165" stroke="#0f172a" stroke-width="2" />
          <text x="42" y="36" text-anchor="end" font-size="11" font-weight="600">+40</text>
          <text x="42" y="110" text-anchor="end" font-size="11">0</text>
          <text x="42" y="147" text-anchor="end" font-size="11" font-weight="600">−20</text>
          <text x="180" y="120" text-anchor="middle" font-size="11" font-weight="600">5</text>
          <text x="260" y="100" text-anchor="middle" font-size="11" font-weight="600">8</text>
          <text x="294" y="109" font-size="11" font-weight="600">s(m)</text>
          <text x="55" y="19" font-size="11" font-weight="600">F(N)</text>
        </svg>
      </div>
    `,
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="100%" height="160" aria-label="กราฟ F-s เฉลย ชุด 3 ข้อ 4">
          <rect x="50" y="30" width="130" height="75" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2" />
          <rect x="180" y="105" width="80" height="38" fill="rgba(220,38,38,0.16)" stroke="#dc2626" stroke-width="2" />
          <line x1="50" y1="105" x2="290" y2="105" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="15" x2="50" y2="165" stroke="#0f172a" stroke-width="2" />
          <text x="115" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">+200 J</text>
          <text x="220" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">−60 J</text>
        </svg>
      </div>
    `,
    finalAnswer: "140 จูล (J)"
  },
  {
    id: 5,
    category: "work",
    topicLabel: "กำลังของเครื่องสูบน้ำ",
    question: "เครื่องสูบน้ำสูบน้ำมวล 600 kg ขึ้นจากบ่อลึก 10 m ด้วยอัตราเร็วคงที่ภายในเวลา 30 วินาที เครื่องสูบน้ำให้กำลังกี่วัตต์ (g = 10 m/s²)",
    answer: 2000,
    unit: "W",
    given: "m = 600 kg, h = 10 m, t = 30 s",
    formula: "P = mgh / t",
    steps: [
      "P = (600 &times; 10 &times; 10) / 30 = 60,000 / 30 = 2,000 W"
    ],
    finalAnswer: "2,000 วัตต์ (หรือ 2 kW)"
  },
  {
    id: 6,
    category: "work",
    topicLabel: "กำลังเฉลี่ยจากการเร่งความเร็ว",
    question: "รถยนต์มวล 1,000 kg เร่งเครื่องจากหยุดนิ่งจนมีความเร็ว 20 m/s ภายในเวลา 10 วินาที บนถนนลื่น กำลังเฉลี่ยของรถยนต์เป็นกี่วัตต์",
    answer: 20000,
    unit: "W",
    given: "m = 1,000 kg, u = 0, v = 20 m/s, t = 10 s",
    formula: "P<sub>avg</sub> = &Delta;E<sub>k</sub> / t",
    steps: [
      "&Delta;E<sub>k</sub> = &frac12;(1,000)(20)<sup>2</sup> = 200,000 J",
      "P<sub>avg</sub> = 200,000 / 10 = 20,000 W"
    ],
    finalAnswer: "20,000 วัตต์ (หรือ 20 kW)"
  },
  {
    id: 7,
    category: "work",
    topicLabel: "กำลังขับเคลื่อนขึ้นพื้นเอียง",
    question: "รถบรรทุกมวล 2,000 kg วิ่งขึ้นทางลาดชัน 30° ที่ไม่มีแรงเสียดทานด้วยความเร็วคงที่ 10 m/s เครื่องยนต์ต้องส่งกำลังกี่วัตต์ (sin 30° = 0.5, g = 10 m/s²)",
    answer: 100000,
    unit: "W",
    given: "m = 2,000 kg, &theta; = 30°, v = 10 m/s",
    formula: "P = (mg sin 30°) &middot; v",
    steps: [
      "F = 2,000 &times; 10 &times; 0.5 = 10,000 N",
      "P = 10,000 &times; 10 = 100,000 W"
    ],
    finalAnswer: "100,000 วัตต์ (หรือ 100 kW)"
  },
  {
    id: 8,
    category: "work",
    topicLabel: "งานของแรงโน้มถ่วง",
    question: "วัตถุมวล 5 kg ไถลลงตามพื้นเอียงทำมุม 37° ยาว 10 m (ความสูงแนวดิ่ง 6 m) งานเนื่องจากแรงโน้มถ่วงที่กระทำต่อวัตถุมีค่ากี่จูล (g = 10 m/s²)",
    answer: 300,
    unit: "J",
    given: "m = 5 kg, h = 6 m, เคลื่อนที่ลง",
    formula: "W<sub>g</sub> = +mgh",
    steps: [
      "W<sub>g</sub> = 5 &times; 10 &times; 6 = 300 J"
    ],
    finalAnswer: "300 จูล (J)"
  },
  {
    id: 9,
    category: "work",
    topicLabel: "งานของแรงเสียดทานบนพื้นเอียง",
    question: "กล่องมวล 4 kg ไถลลงตามพื้นเอียงทำมุม 37° ที่มีสัมประสิทธิ์ความเสียดทานจลน์ 0.5 เป็นระยะทางตามพื้นเอียง 5 m งานเนื่องจากแรงเสียดทานมีค่ากี่จูล (cos 37° = 0.8, g = 10 m/s²)",
    answer: -80,
    unit: "J",
    given: "m = 4 kg, &theta; = 37°, &mu;<sub>k</sub> = 0.5, s = 5 m",
    formula: "f<sub>k</sub> = &mu;<sub>k</sub>mg cos 37° และ W<sub>f</sub> = &minus;f<sub>k</sub> &middot; s",
    steps: [
      "f<sub>k</sub> = 0.5 &times; 40 &times; 0.8 = 16 N",
      "W<sub>f</sub> = &minus;16 &times; 5 = &minus;80 J"
    ],
    finalAnswer: "-80 จูล (J)"
  },
  {
    id: 10,
    category: "work",
    topicLabel: "ประสิทธิภาพและกำลังไฟฟ้าเข้า",
    question: "มอเตอร์ที่มีประสิทธิภาพ 80% ยกมวล 400 kg ขึ้นสูง 12 m ด้วยอัตราเร็วคงที่ภายในเวลา 10 วินาที ต้องจ่ายกำลังไฟฟ้าเข้ามอเตอร์กี่วัตต์ (g = 10 m/s²)",
    answer: 6000,
    unit: "W",
    given: "Eff = 80%, m = 400 kg, h = 12 m, t = 10 s",
    formula: "P<sub>out</sub> = mgh/t และ P<sub>in</sub> = P<sub>out</sub> / 0.8",
    steps: [
      "P<sub>out</sub> = (400 &times; 10 &times; 12) / 10 = 4,800 W",
      "P<sub>in</sub> = 4,800 / 0.8 = 6,000 W"
    ],
    finalAnswer: "6,000 วัตต์ (หรือ 6 kW)"
  },
  {
    id: 11,
    category: "energy",
    topicLabel: "เปรียบเทียบพลังงานจลน์",
    question: "วัตถุ A มวล 2 kg เคลื่อนที่ด้วยความเร็ว 10 m/s หากวัตถุ B มวล 8 kg มีพลังงานจลน์เท่ากับวัตถุ A พอดี วัตถุ B มีอัตราเร็วเท่าใด",
    answer: 5,
    unit: "m/s",
    given: "m<sub>A</sub> = 2 kg, v<sub>A</sub> = 10 m/s, m<sub>B</sub> = 8 kg, E<sub>kA</sub> = E<sub>kB</sub>",
    formula: "&frac12;m<sub>A</sub>v<sub>A</sub><sup>2</sup> = &frac12;m<sub>B</sub>v<sub>B</sub><sup>2</sup>",
    steps: [
      "2 &times; 10<sup>2</sup> = 8 &times; v<sub>B</sub><sup>2</sup> &rArr; v<sub>B</sub><sup>2</sup> = 200 / 8 = 25 &rArr; v<sub>B</sub> = 5 m/s"
    ],
    finalAnswer: "5 เมตร/วินาที (m/s)"
  },
  {
    id: 12,
    category: "energy",
    topicLabel: "ความสัมพันธ์ E_k กับโมเมนตัม",
    question: "วัตถุมวล 4 kg มีขนาดโมเมนตัม 20 kg·m/s วัตถุนี้มีพลังงานจลน์กี่จูล",
    answer: 50,
    unit: "J",
    given: "m = 4 kg, p = 20 kg&middot;m/s",
    formula: "E<sub>k</sub> = p<sup>2</sup> / (2m)",
    steps: [
      "E<sub>k</sub> = 20<sup>2</sup> / (2 &times; 4) = 400 / 8 = 50 J"
    ],
    finalAnswer: "50 จูล (J)"
  },
  {
    id: 13,
    category: "energy",
    topicLabel: "ลูกตุ้มแกว่งจากแนวระดับ",
    question: "ลูกตุ้มมวล 0.5 kg ผูกเชือกยาว 2 m ดึงให้เชือกกางทำมุม 90° ในแนวระดับแล้วปล่อยลงมา พลังงานจลน์สูงสุดที่จุดต่ำสุดมีค่ากี่จูล (g = 10 m/s²)",
    answer: 10,
    unit: "J",
    given: "m = 0.5 kg, h = L = 2 m, g = 10 m/s²",
    formula: "E<sub>k,max</sub> = mgh",
    steps: [
      "E<sub>k,max</sub> = 0.5 &times; 10 &times; 2 = 10 J"
    ],
    finalAnswer: "10 จูล (J)"
  },
  {
    id: 14,
    category: "energy",
    topicLabel: "งานในการยืดสปริงต่อจากเดิม",
    question: "สปริงค่านิจ 200 N/m เดิมถูกยืดออก 0.1 m หากออกแรงยืดต่อไปจนเป็น 0.3 m ต้องทำงานเพิ่มอีกกี่จูล",
    answer: 8,
    unit: "J",
    given: "k = 200 N/m, x<sub>1</sub> = 0.1 m, x<sub>2</sub> = 0.3 m",
    formula: "W = &frac12;k(x<sub>2</sub><sup>2</sup> &minus; x<sub>1</sub><sup>2</sup>)",
    steps: [
      "W = &frac12;(200)(0.3<sup>2</sup> &minus; 0.1<sup>2</sup>) = 100(0.09 &minus; 0.01) = 8 J"
    ],
    finalAnswer: "8 จูล (J)"
  },
  {
    id: 15,
    category: "energy",
    topicLabel: "พลังงานจลน์ระหว่างตกอิสระ",
    question: "ปล่อยวัตถุมวล 3 kg จากความสูง 10 m เหนือพื้น เมื่อวัตถุตกลงมาจนอยู่ที่ความสูง 4 m เหนือพื้น วัตถุจะมีพลังงานจลน์กี่จูล (g = 10 m/s²)",
    answer: 180,
    unit: "J",
    given: "m = 3 kg, h<sub>1</sub> = 10 m, h<sub>2</sub> = 4 m",
    formula: "E<sub>k2</sub> = mg(h<sub>1</sub> &minus; h<sub>2</sub>)",
    steps: [
      "E<sub>k2</sub> = 3 &times; 10 &times; (10 &minus; 4) = 180 J"
    ],
    finalAnswer: "180 จูล (J)"
  },
  {
    id: 16,
    category: "conservation",
    topicLabel: "รางโค้งลื่น + พื้นราบฝืด",
    question: "ปล่อยกล่องมวล 2 kg จากหยุดนิ่งบนยอดรางโค้งลื่นสูง 5 m ลงสู่พื้นราบที่มีแรงเสียดทานคงที่ 10 N กล่องจะไถลไปบนพื้นราบได้ไกลกี่เมตรก่อนหยุดนิ่ง (g = 10 m/s²)",
    answer: 10,
    unit: "m",
    given: "m = 2 kg, h = 5 m, f = 10 N",
    formula: "mgh = f &middot; s",
    steps: [
      "พลังงานศักย์เริ่มต้นเปลี่ยนเป็นงานต้านแรงเสียดทานทั้งหมด: 2 &times; 10 &times; 5 = 10 &times; s",
      "100 = 10s &rArr; s = 10 m"
    ],
    finalAnswer: "10 เมตร (m)",
    tall: true
  },
  {
    id: 17,
    category: "conservation",
    topicLabel: "รถไฟเหาะบนรางลื่น",
    question: "รถไฟเหาะมวล 500 kg เริ่มเคลื่อนที่จากหยุดนิ่งบนเนินสูง 35 m แล่นลงมาตามรางลื่นแล้วขึ้นเนินถัดไปที่สูง 15 m ณ ยอดเนินที่สูง 15 m รถไฟเหาะมีความเร็วเท่าใด (g = 10 m/s²)",
    answer: 20,
    unit: "m/s",
    given: "h<sub>1</sub> = 35 m, v<sub>1</sub> = 0, h<sub>2</sub> = 15 m",
    formula: "mgh<sub>1</sub> = mgh<sub>2</sub> + &frac12;mv<sub>2</sub><sup>2</sup>",
    steps: [
      "v<sub>2</sub><sup>2</sup> = 2g(h<sub>1</sub> &minus; h<sub>2</sub>) = 2 &times; 10 &times; (35 &minus; 15) = 400 &rArr; v<sub>2</sub> = 20 m/s"
    ],
    finalAnswer: "20 เมตร/วินาที (m/s)",
    tall: true
  },
  {
    id: 18,
    category: "conservation",
    topicLabel: "สปริงดีดวัตถุขึ้นพื้นเอียงลื่น",
    question: "กล่องมวล 2 kg อัดติดสปริงค่านิจ 800 N/m ให้หดตัว 0.5 m บนพื้นลื่นแล้วปล่อยให้ดีดขึ้นตามพื้นเอียงลื่น 30° กล่องจะขึ้นไปได้สูงสุดในแนวดิ่งกี่เมตร (g = 10 m/s²)",
    answer: 5,
    unit: "m",
    given: "m = 2 kg, k = 800 N/m, x = 0.5 m",
    formula: "&frac12;kx<sup>2</sup> = mgh",
    steps: [
      "&frac12;(800)(0.5)<sup>2</sup> = 2 &times; 10 &times; h &rArr; 100 = 20h &rArr; h = 5 m"
    ],
    finalAnswer: "5 เมตร (m)"
  },
  {
    id: 19,
    category: "conservation",
    topicLabel: "พลังงานที่สูญเสียขณะทะลุแผ่นไม้",
    question: "กระสุนมวล 0.02 kg พุ่งด้วยความเร็ว 400 m/s ทะลุผ่านแผ่นไม้หนาแล้วออกมาด้วยความเร็ว 100 m/s กระสุนสูญเสียพลังงานจลน์ให้แผ่นไม้กี่จูล",
    answer: 1500,
    unit: "J",
    given: "m = 0.02 kg, v<sub>1</sub> = 400 m/s, v<sub>2</sub> = 100 m/s",
    formula: "&Delta;E<sub>k,สูญเสีย</sub> = &frac12;mv<sub>1</sub><sup>2</sup> &minus; &frac12;mv<sub>2</sub><sup>2</sup>",
    steps: [
      "E<sub>k,สูญเสีย</sub> = &frac12;(0.02)(400<sup>2</sup> &minus; 100<sup>2</sup>) = 0.01(160,000 &minus; 10,000) = 1,500 J"
    ],
    finalAnswer: "1,500 จูล (J)",
    tall: true
  },
  {
    id: 20,
    category: "conservation",
    topicLabel: "ตกกระแทกสปริงในแนวดิ่ง",
    question: "ปล่อยมวล 4 kg จากหยุดนิ่งที่ระยะสูงเหนือปลายสปริงในแนวดิ่ง 1.8 m เมื่อมวลตกลงมากดสปริงจนหดสั้นสุด 0.2 m แล้วหยุดนิ่งชั่วขณะ จงหาค่านิจของสปริงนี้ (g = 10 m/s²)",
    answer: 4000,
    unit: "N/m",
    given: "m = 4 kg, ระยะตกทั้งหมด = 1.8 + 0.2 = 2.0 m, x = 0.2 m",
    formula: "mg(h + x) = &frac12;kx<sup>2</sup>",
    steps: [
      "4 &times; 10 &times; (1.8 + 0.2) = &frac12; &times; k &times; (0.2)<sup>2</sup>",
      "80 = 0.02k &rArr; k = 80 / 0.02 = 4,000 N/m"
    ],
    finalAnswer: "4,000 นิวตัน/เมตร (N/m)",
    tall: true
  }
];

const EXERCISES_CH6_SET3 = [
  {
    id: 1,
    category: "momentum",
    topicLabel: "หาโมเมนตัมจากพลังงานจลน์",
    question: "วัตถุมวล 4 kg เคลื่อนที่ด้วยพลังงานจลน์ 72 J วัตถุนี้มีขนาดโมเมนตัมกี่ kg·m/s",
    answer: 24,
    unit: "kg·m/s",
    given: "m = 4 kg, E<sub>k</sub> = 72 J",
    formula: "p = &radic;(2mE<sub>k</sub>)",
    steps: [
      "p = &radic;(2 &times; 4 &times; 72) = &radic;576 = 24 kg&middot;m/s"
    ],
    finalAnswer: "24 กิโลกรัม·เมตร/วินาที (kg·m/s)"
  },
  {
    id: 2,
    category: "momentum",
    topicLabel: "การดลเมื่อตกกระทบพื้นและสะท้อนกลับ",
    question: "ปล่อยลูกบอลมวล 0.5 kg ตกจากความสูง 5 m กระทบพื้นราบแล้วกระดอนขึ้นได้สูงสุด 1.25 m จงหาขนาดของการดลที่พื้นกระทำต่อลูกบอล (g = 10 m/s²)",
    answer: 7.5,
    unit: "N·s",
    given: "m = 0.5 kg, h<sub>1</sub> = 5 m, h<sub>2</sub> = 1.25 m, g = 10 m/s²",
    formula: "u = &radic;(2gh<sub>1</sub>), v = &minus;&radic;(2gh<sub>2</sub>), I = m(v &minus; u)",
    steps: [
      "ความเร็วก่อนกระทบพื้น: u = &radic;(2 &times; 10 &times; 5) = 10 m/s (ลง)",
      "ความเร็วหลังสะท้อนขึ้น: v = &radic;(2 &times; 10 &times; 1.25) = 5 m/s (ขึ้น)",
      "ขนาดการดล: |I| = 0.5 &times; (10 + 5) = 7.5 N&middot;s"
    ],
    finalAnswer: "7.5 นิวตัน·วินาที (N·s)",
    tall: true
  },
  {
    id: 3,
    category: "momentum",
    topicLabel: "แรงจากสายน้ำพุ่งชนกำแพง",
    question: "สายน้ำพุ่งออกจากท่อในแนวระดับด้วยอัตราเร็ว 10 m/s โดยมีมวลน้ำไหลผ่าน 2 kg/s เข้าชนกำแพงในแนวตั้งฉากแล้วน้ำตกลงตรงๆ ไม่กระดอนกลับ แรงเฉลี่ยที่น้ำกระทำต่อกำแพงมีขนาดกี่นิวตัน",
    answer: 20,
    unit: "N",
    given: "&Delta;m / &Delta;t = 2 kg/s, u = 10 m/s, v = 0",
    formula: "F = (&Delta;m / &Delta;t) &middot; (u &minus; v)",
    steps: [
      "F = 2 &times; (10 &minus; 0) = 20 N"
    ],
    finalAnswer: "20 นิวตัน (N)"
  },
  {
    id: 4,
    category: "momentum",
    topicLabel: "ลูกบอลชนกำแพงทำมุม 30°",
    question: "ลูกบอลมวล 0.4 kg พุ่งเข้าชนกำแพงด้วยอัตราเร็ว 10 m/s ทำมุม 30° กับแนวกำแพง แล้วสะท้อนกลับด้วยอัตราเร็วเท่าเดิมและมุม 30° เท่าเดิม จงหาขนาดการดลที่กำแพงกระทำต่อลูกบอล (sin 30° = 0.5)",
    answer: 4,
    unit: "N·s",
    given: "m = 0.4 kg, u = v = 10 m/s, มุมกับกำแพง &theta; = 30°",
    formula: "|I| = 2mv sin(&theta;)",
    steps: [
      "คิดเฉพาะองค์ประกอบความเร็วที่ตั้งฉากกับกำแพง (v sin 30°): |I| = 2 &times; 0.4 &times; 10 &times; 0.5 = 4 N&middot;s"
    ],
    finalAnswer: "4 นิวตัน·วินาที (N·s)"
  },
  {
    id: 5,
    category: "momentum",
    topicLabel: "กราฟ F-t (หลายช่วงเวลา)",
    question: "วัตถุมวล 5 kg เดิมอยู่นิ่ง ถูกแรงกระทำตามกราฟ F-t โดยช่วง t = 0 ถึง 1 s แรงเพิ่มสม่ำเสมอจาก 0 เป็น 30 N และช่วง t = 1 ถึง 3 s แรงคงที่ 30 N ความเร็วของวัตถุที่ t = 3 วินาที เป็นเท่าใด",
    answer: 15,
    unit: "m/s",
    given: "m = 5 kg, u = 0, ช่วงแรกสามเหลี่ยม (1 s, 30 N), ช่วงหลังสี่เหลี่ยม (2 s, 30 N)",
    formula: "I = พื้นที่ใต้กราฟ F-t = mv",
    steps: [
      "I = (&frac12; &times; 1 &times; 30) + (2 &times; 30) = 15 + 60 = 75 N&middot;s",
      "75 = 5v &rArr; v = 15 m/s"
    ],
    blankSvg: `
      <div class="svg-wrap" style="margin:0.55rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="300" height="160" aria-label="กราฟ F-t ชุด 3 ข้อ 5">
          <polygon points="50,145 120,42 260,42 260,145" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <line x1="120" y1="42" x2="120" y2="145" stroke="#94a3b8" stroke-dasharray="4,4" />
          <text x="42" y="47" text-anchor="end" font-size="12" font-weight="600">30</text>
          <text x="42" y="150" text-anchor="end" font-size="12">0</text>
          <text x="120" y="163" text-anchor="middle" font-size="12" font-weight="600">1</text>
          <text x="260" y="163" text-anchor="middle" font-size="12" font-weight="600">3</text>
          <text x="294" y="149" font-size="12" font-weight="600">t (s)</text>
          <text x="55" y="19" font-size="12" font-weight="600">F (N)</text>
        </svg>
      </div>
    `,
    extraSvg: `
      <div class="svg-wrap" style="margin:0.75rem 0;max-width:340px;">
        <svg viewBox="0 0 320 185" width="100%" height="160" aria-label="กราฟ F-t เฉลย ชุด 3 ข้อ 5">
          <polygon points="50,145 120,42 260,42 260,145" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2.5" />
          <line x1="50" y1="145" x2="290" y2="145" stroke="#0f172a" stroke-width="2" />
          <line x1="50" y1="145" x2="50" y2="14" stroke="#0f172a" stroke-width="2" />
          <text x="165" y="102" text-anchor="middle" font-size="12" fill="#1e40af" font-weight="700">I = 75 N·s</text>
        </svg>
      </div>
    `,
    finalAnswer: "15 เมตร/วินาที (m/s)"
  },
  {
    id: 6,
    category: "momentum",
    topicLabel: "แรงปฏิกิริยาจากการยิงกระสุนรัว",
    question: "ปืนกลยิงกระสุนมวลนัดละ 0.02 kg ด้วยอัตราเร็ว 500 m/s ในอัตรา 10 นัดต่อวินาที แรงถีบเฉลี่ยที่กระทำต่อปืนกลมีขนาดกี่นิวตัน",
    answer: 100,
    unit: "N",
    given: "n/t = 10 นัด/วินาที, m = 0.02 kg, v = 500 m/s",
    formula: "F = (n/t) &middot; mv",
    steps: [
      "F = 10 &times; 0.02 &times; 500 = 100 N"
    ],
    finalAnswer: "100 นิวตัน (N)"
  },
  {
    id: 7,
    category: "momentum",
    topicLabel: "การเปลี่ยนความเร็วจากแรงดล",
    question: "วัตถุมวล 3 kg เดิมเคลื่อนที่ด้วยความเร็ว 2 m/s ถูกแรงลัพธ์คงที่ 12 N กระทำในทิศเดิมนาน 2 วินาที ความเร็วสุดท้ายเป็นกี่เมตร/วินาที",
    answer: 10,
    unit: "m/s",
    given: "m = 3 kg, u = 2 m/s, F = 12 N, &Delta;t = 2 s",
    formula: "F&Delta;t = m(v &minus; u)",
    steps: [
      "12 &times; 2 = 3(v &minus; 2) &rArr; 8 = v &minus; 2 &rArr; v = 10 m/s"
    ],
    finalAnswer: "10 เมตร/วินาที (m/s)"
  },
  {
    id: 8,
    category: "collision",
    topicLabel: "กระสุนยิงทะลุผ่านแท่งไม้",
    question: "กระสุนมวล 0.02 kg วิ่งด้วยความเร็ว 400 m/s ยิงทะลุผ่านแท่งไม้มวล 2 kg ที่วางอยู่นิ่งบนพื้นลื่น แล้วกระสุนออกมาด้วยความเร็ว 100 m/s แท่งไม้จะเคลื่อนที่ด้วยความเร็วเท่าใด",
    answer: 3,
    unit: "m/s",
    given: "m<sub>1</sub> = 0.02 kg, u<sub>1</sub> = 400 m/s, v<sub>1</sub> = 100 m/s, m<sub>2</sub> = 2 kg",
    formula: "m<sub>1</sub>u<sub>1</sub> = m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub>",
    steps: [
      "0.02(400) = 0.02(100) + 2v<sub>2</sub> &rArr; 8 = 2 + 2v<sub>2</sub> &rArr; v<sub>2</sub> = 3 m/s"
    ],
    finalAnswer: "3 เมตร/วินาที (m/s)"
  },
  {
    id: 9,
    category: "collision",
    topicLabel: "ชนติดกันไป (วิ่งสวนทางกัน)",
    question: "รถทดลอง A มวล 4 kg วิ่งไปทางขวา 6 m/s ชนรถ B มวล 2 kg ที่วิ่งสวนทางมาทางซ้าย 3 m/s แล้วติดกันไป ความเร็วร่วมหลังชนมีค่ากี่เมตร/วินาที",
    answer: 3,
    unit: "m/s",
    given: "m<sub>A</sub> = 4 kg (u<sub>A</sub> = +6), m<sub>B</sub> = 2 kg (u<sub>B</sub> = &minus;3)",
    formula: "m<sub>A</sub>u<sub>A</sub> + m<sub>B</sub>u<sub>B</sub> = (m<sub>A</sub> + m<sub>B</sub>)v",
    steps: [
      "4(6) + 2(&minus;3) = 6v &rArr; 18 = 6v &rArr; v = 3 m/s"
    ],
    finalAnswer: "3 เมตร/วินาที (ไปทางขวา)"
  },
  {
    id: 10,
    category: "collision",
    topicLabel: "การชนแบบยืดหยุ่น (วิ่งสวนทางมวลต่าง)",
    question: "วัตถุมวล 2 kg วิ่งไปทางขวา 8 m/s ชนแบบยืดหยุ่น 1 มิติกับวัตถุมวล 3 kg ที่วิ่งมาทางซ้าย 2 m/s หลังชนวัตถุมวล 3 kg จะมีความเร็วหลังชนกี่เมตร/วินาที",
    answer: 6,
    unit: "m/s",
    given: "m<sub>1</sub> = 2 kg (u<sub>1</sub> = +8), m<sub>2</sub> = 3 kg (u<sub>2</sub> = &minus;2)",
    formula: "2(8) + 3(&minus;2) = 2v<sub>1</sub> + 3v<sub>2</sub> และ 8 + v<sub>1</sub> = &minus;2 + v<sub>2</sub>",
    steps: [
      "2v<sub>1</sub> + 3v<sub>2</sub> = 10 และ v<sub>1</sub> = v<sub>2</sub> &minus; 10",
      "2(v<sub>2</sub> &minus; 10) + 3v<sub>2</sub> = 10 &rArr; 5v<sub>2</sub> = 30 &rArr; v<sub>2</sub> = 6 m/s"
    ],
    finalAnswer: "6 เมตร/วินาที (ไปทางขวา)",
    tall: true
  },
  {
    id: 11,
    category: "collision",
    topicLabel: "ร้อยละพลังงานจลน์ที่สูญเสีย",
    question: "วัตถุมวล m วิ่งเข้าชนวัตถุมวล m เท่ากันที่อยู่นิ่งแล้วติดกันไป การชนนี้สูญเสียพลังงานจลน์คิดเป็นร้อยละเท่าใดของพลังงานจลน์เริ่มต้น",
    answer: 50,
    unit: "%",
    given: "m<sub>1</sub> = m<sub>2</sub> = m, u<sub>2</sub> = 0, ชนติดกันไป",
    formula: "v = u/2 &rArr; E<sub>k,หลัง</sub> = &frac12;(2m)(u/2)<sup>2</sup> = &frac12;E<sub>k,ก่อน</sub>",
    steps: [
      "หลังชนติดกันไปความเร็วลดลงเหลือ u/2 แต่มวลรวมเป็น 2m",
      "E<sub>k,หลัง</sub> / E<sub>k,ก่อน</sub> = 1/2 = 50% จึงสูญเสียไป 50%"
    ],
    finalAnswer: "50%"
  },
  {
    id: 12,
    category: "collision",
    topicLabel: "หามวลจากการชนแบบยืดหยุ่น",
    question: "ลูกเหล็กมวล 1 kg วิ่งด้วยความเร็ว 10 m/s เข้าชนแบบยืดหยุ่น 1 มิติกับเป้าหมายมวล m ที่อยู่นิ่ง หลังชนลูกเหล็ก 1 kg กระดอนถอยหลังด้วยอัตราเร็ว 6 m/s มวล m มีค่ากี่กิโลกรัม",
    answer: 4,
    unit: "kg",
    given: "m<sub>1</sub> = 1 kg, u<sub>1</sub> = +10 m/s, v<sub>1</sub> = &minus;6 m/s, u<sub>2</sub> = 0",
    formula: "u<sub>1</sub> + v<sub>1</sub> = u<sub>2</sub> + v<sub>2</sub> และ m<sub>1</sub>u<sub>1</sub> = m<sub>1</sub>v<sub>1</sub> + m<sub>2</sub>v<sub>2</sub>",
    steps: [
      "หาความเร็วหลังชนของเป้าหมาย: v<sub>2</sub> = 10 + (&minus;6) = 4 m/s",
      "อนุรักษ์โมเมนตัม: 1(10) = 1(&minus;6) + m<sub>2</sub>(4) &rArr; 16 = 4m<sub>2</sub> &rArr; m<sub>2</sub> = 4 kg"
    ],
    finalAnswer: "4 กิโลกรัม (kg)",
    tall: true
  },
  {
    id: 13,
    category: "collision",
    topicLabel: "พลังงานจลน์ที่สูญเสีย (ตู้รถไฟ)",
    question: "ตู้รถไฟมวล 10,000 kg วิ่งด้วยความเร็ว 5 m/s เข้าชนและพ่วงติดกับตู้รถไฟมวล 15,000 kg ที่จอดนิ่ง การชนครั้งนี้สูญเสียพลังงานจลน์ไปกี่จูล",
    answer: 75000,
    unit: "J",
    given: "m<sub>1</sub> = 10,000 kg, u<sub>1</sub> = 5 m/s, m<sub>2</sub> = 15,000 kg",
    formula: "v = m<sub>1</sub>u<sub>1</sub> / (m<sub>1</sub> + m<sub>2</sub>) และ &Delta;E<sub>k</sub> = E<sub>k,ก่อน</sub> &minus; E<sub>k,หลัง</sub>",
    steps: [
      "v = 50,000 / 25,000 = 2 m/s",
      "E<sub>k,ก่อน</sub> = &frac12;(10,000)(5)<sup>2</sup> = 125,000 J, E<sub>k,หลัง</sub> = &frac12;(25,000)(2)<sup>2</sup> = 50,000 J",
      "สูญเสีย = 125,000 &minus; 50,000 = 75,000 J"
    ],
    finalAnswer: "75,000 จูล (หรือ 75 kJ)",
    tall: true
  },
  {
    id: 14,
    category: "collision",
    topicLabel: "พลังงานจลน์หลังชนแบบยืดหยุ่น",
    question: "วัตถุ A มวล 2 kg ความเร็ว 6 m/s ชนแบบยืดหยุ่น 1 มิติกับวัตถุ B มวล 4 kg ที่อยู่นิ่ง หลังการชนวัตถุ B จะได้รับพลังงานจลน์กี่จูล",
    answer: 32,
    unit: "J",
    given: "m<sub>A</sub> = 2 kg, u<sub>A</sub> = 6 m/s, m<sub>B</sub> = 4 kg, u<sub>B</sub> = 0",
    formula: "v<sub>B</sub> = 2m<sub>A</sub>u<sub>A</sub> / (m<sub>A</sub> + m<sub>B</sub>) และ E<sub>kB</sub> = &frac12;m<sub>B</sub>v<sub>B</sub><sup>2</sup>",
    steps: [
      "v<sub>B</sub> = (2 &times; 2 &times; 6) / (2 + 4) = 24 / 6 = 4 m/s",
      "E<sub>kB</sub> = &frac12;(4)(4)<sup>2</sup> = 32 J"
    ],
    finalAnswer: "32 จูล (J)"
  },
  {
    id: 15,
    category: "recoil",
    topicLabel: "การระเบิดแยกเป็น 2 ส่วน (ทราบพลังงานรวม)",
    question: "ระเบิดมวล 5 kg วางอยู่นิ่ง เกิดระเบิดแยกออกเป็น 2 ชิ้นส่วนที่มีมวล 1 kg และ 4 kg โดยมีพลังงานจลน์รวมหลังระเบิดเท่ากับ 250 J ชิ้นส่วนมวล 1 kg จะเคลื่อนที่ด้วยอัตราเร็วเท่าใด",
    answer: 20,
    unit: "m/s",
    given: "m<sub>1</sub> = 1 kg, m<sub>2</sub> = 4 kg, E<sub>k1</sub> + E<sub>k2</sub> = 250 J",
    formula: "E<sub>k1</sub> / E<sub>k2</sub> = m<sub>2</sub> / m<sub>1</sub>",
    steps: [
      "อัตราส่วนพลังงานจลน์: E<sub>k1</sub> : E<sub>k2</sub> = 4 : 1",
      "ดังนั้น E<sub>k1</sub> = (4/5) &times; 250 = 200 J",
      "&frac12;(1)v<sub>1</sub><sup>2</sup> = 200 &rArr; v<sub>1</sub><sup>2</sup> = 400 &rArr; v<sub>1</sub> = 20 m/s"
    ],
    finalAnswer: "20 เมตร/วินาที (m/s)",
    tall: true
  },
  {
    id: 16,
    category: "recoil",
    topicLabel: "คนเดินบนรถเข็น (ความเร็วสัมพัทธ์)",
    question: "คนมวล 60 kg ยืนบนรถเข็นมวล 180 kg ที่จอดนิ่งบนรางลื่น เมื่อคนเดินไปข้างหน้าด้วยความเร็วสัมพัทธ์เทียบกับรถเข็น 4 m/s รถเข็นจะถอยหลังด้วยอัตราเร็วเทียบกับพื้นกี่เมตร/วินาที",
    answer: 1,
    unit: "m/s",
    given: "m = 60 kg, M = 180 kg, v<sub>คน/รถ</sub> = 4 m/s",
    formula: "m(v<sub>รถ</sub> + 4) + Mv<sub>รถ</sub> = 0",
    steps: [
      "60(v<sub>รถ</sub> + 4) + 180 v<sub>รถ</sub> = 0 &rArr; 240 v<sub>รถ</sub> = &minus;240 &rArr; |v<sub>รถ</sub>| = 1 m/s"
    ],
    finalAnswer: "1 เมตร/วินาที (m/s)"
  },
  {
    id: 17,
    category: "recoil",
    topicLabel: "การชน 2 มิติแบบยืดหยุ่น (มวลเท่ากัน)",
    question: "ลูกแก้ว A เคลื่อนที่ด้วยความเร็ว 10 m/s ชนลูกแก้ว B ที่มีมวลเท่ากันและอยู่นิ่งแบบยืดหยุ่นใน 2 มิติ หลังชนลูกแก้ว A เฉียงทำมุม 37° จากแนวเดิม ลูกแก้ว B จะมีความเร็วหลังชนกี่เมตร/วินาที (sin 37° = 0.6)",
    answer: 6,
    unit: "m/s",
    given: "m<sub>A</sub> = m<sub>B</sub>, u<sub>A</sub> = 10 m/s, &theta;<sub>A</sub> = 37°",
    formula: "&theta;<sub>A</sub> + &theta;<sub>B</sub> = 90° (&theta;<sub>B</sub> = 53°) และ v<sub>B</sub> = u<sub>A</sub> sin 37°",
    steps: [
      "มวลเท่ากันชนยืดหยุ่น 2 มิติ จะแยกตั้งฉากกัน (37° + 53° = 90°)",
      "จากเวกเตอร์สามเหลี่ยมมุมฉาก: v<sub>B</sub> = u<sub>A</sub> sin 37° = 10 &times; 0.6 = 6 m/s"
    ],
    finalAnswer: "6 เมตร/วินาที (m/s)"
  },
  {
    id: 18,
    category: "recoil",
    topicLabel: "การชนใน 2 มิติ (มวลต่างกันติดกันไป)",
    question: "วัตถุมวล 3 kg วิ่งไปทางแกน +x ด้วยความเร็ว 8 m/s ชนกับวัตถุมวล 2 kg ที่วิ่งมาทางแกน +y ด้วยความเร็ว 9 m/s แล้วติดกันไป ขนาดความเร็วหลังชนเป็นเท่าใด",
    answer: 6,
    unit: "m/s",
    given: "m<sub>1</sub> = 3 kg (8 m/s +x), m<sub>2</sub> = 2 kg (9 m/s +y)",
    formula: "p = &radic;(p<sub>x</sub><sup>2</sup> + p<sub>y</sub><sup>2</sup>) = (m<sub>1</sub> + m<sub>2</sub>)v",
    steps: [
      "p<sub>x</sub> = 24, p<sub>y</sub> = 18 &rArr; p = &radic;(24<sup>2</sup> + 18<sup>2</sup>) = 30 kg&middot;m/s",
      "v = 30 / (3 + 2) = 6 m/s"
    ],
    finalAnswer: "6 เมตร/วินาที (m/s)",
    tall: true
  },
  {
    id: 19,
    category: "recoil",
    topicLabel: "ประยุกต์ 3 ขั้น (ไถล + ชน + สปริง)",
    question: "มวล A 2 kg ไถลจากหยุดนิ่งลงมาจากรางโค้งลื่นสูง 5 m แล้วเข้าชนมวล B 3 kg ที่อยู่นิ่งติดกันไป จากนั้นเคลื่อนที่เข้าอัดสปริงค่านิจ 320 N/m สปริงจะหดตัวมากที่สุดกี่เมตร (g = 10 m/s²)",
    answer: 0.5,
    unit: "m",
    given: "m<sub>A</sub> = 2 kg, h = 5 m, m<sub>B</sub> = 3 kg, k = 320 N/m",
    formula: "u<sub>A</sub>=&radic;(2gh), v=m<sub>A</sub>u<sub>A</sub>/M, &frac12;Mv<sup>2</sup>=&frac12;kx<sup>2</sup>",
    steps: [
      "ความเร็วก่อนชน: u<sub>A</sub> = &radic;(2 &times; 10 &times; 5) = 10 m/s",
      "ความเร็วหลังชนติดกัน: v = (2 &times; 10) / 5 = 4 m/s",
      "อัดสปริง: 5 &times; 4<sup>2</sup> = 320 x<sup>2</sup> &rArr; x<sup>2</sup> = 80 / 320 = 0.25 &rArr; x = 0.5 m"
    ],
    finalAnswer: "0.5 เมตร (m)",
    tall: true
  },
  {
    id: 20,
    category: "recoil",
    topicLabel: "ประยุกต์ร่วมบทที่ 5 (ฝัง + พื้นฝืด)",
    question: "ยิงกระสุนมวล 0.01 kg ด้วยความเร็ว 500 m/s เข้าฝังในแท่งไม้มวล 0.99 kg ที่วางบนพื้นราบมีสัมประสิทธิ์ความเสียดทานจลน์ 0.25 แท่งไม้ไถลไปได้ไกลกี่เมตรก่อนหยุด (g = 10 m/s²)",
    answer: 5,
    unit: "m",
    given: "m<sub>1</sub> = 0.01 kg, u<sub>1</sub> = 500 m/s, m<sub>2</sub> = 0.99 kg, &mu;<sub>k</sub> = 0.25",
    formula: "m<sub>1</sub>u<sub>1</sub> = Mv และ &mu;<sub>k</sub>gs = &frac12;v<sup>2</sup>",
    steps: [
      "0.01 &times; 500 = 1.00 &times; v &rArr; v = 5 m/s",
      "0.25 &times; 10 &times; s = &frac12;(5)<sup>2</sup> &rArr; 2.5s = 12.5 &rArr; s = 5 m"
    ],
    finalAnswer: "5 เมตร (m)",
    tall: true
  }
];

const EXERCISES_CH7_SET3 = [
  {
    id: 1,
    category: "projectile",
    topicLabel: "โพรเจกไทล์แนวระดับ (หาความเร็วต้น)",
    question: "ยิงลูกบอลในแนวระดับจากยอดตึกสูง 80 m พบว่าลูกบอลตกกระทบพื้นห่างจากฐานตึก 100 m ความเร็วต้นที่ยิงมีค่ากี่เมตร/วินาที (g = 10 m/s²)",
    answer: 25,
    unit: "m/s",
    given: "h = 80 m, s<sub>x</sub> = 100 m, g = 10 m/s²",
    formula: "h = &frac12;gt<sup>2</sup> และ u<sub>x</sub> = s<sub>x</sub> / t",
    steps: [
      "80 = 5t<sup>2</sup> &rArr; t<sup>2</sup> = 16 &rArr; t = 4 s",
      "u<sub>x</sub> = 100 / 4 = 25 m/s"
    ],
    finalAnswer: "25 เมตร/วินาที (m/s)"
  },
  {
    id: 2,
    category: "projectile",
    topicLabel: "หาความสูง ณ เวลาที่กำหนด",
    question: "ยิงลูกบอลจากพื้นด้วยความเร็วต้น 50 m/s ทำมุม 37° กับแนวระดับ ที่เวลา t = 2 วินาที ลูกบอลอยู่สูงจากพื้นกี่เมตร (sin 37° = 0.6, g = 10 m/s²)",
    answer: 40,
    unit: "m",
    given: "u = 50 m/s, &theta; = 37°, t = 2 s",
    formula: "s<sub>y</sub> = u<sub>y</sub>t &minus; &frac12;gt<sup>2</sup>",
    steps: [
      "u<sub>y</sub> = 50 &times; 0.6 = 30 m/s",
      "s<sub>y</sub> = 30(2) &minus; &frac12;(10)(2)<sup>2</sup> = 60 &minus; 20 = 40 m"
    ],
    finalAnswer: "40 เมตร (m)"
  },
  {
    id: 3,
    category: "projectile",
    topicLabel: "ยิงข้ามกำแพง (หาตำแหน่ง y ที่ระยะ x)",
    question: "ยิงลูกบอลจากพื้นด้วยความเร็วต้น 25 m/s ทำมุม 53° กับแนวระดับ มุ่งหน้าเข้าหากำแพงที่อยู่ห่างออกไป 30 m ขณะลูกบอลผ่านเหนือกำแพงจะอยู่สูงจากพื้นกี่เมตร (sin 53° = 0.8, cos 53° = 0.6)",
    answer: 20,
    unit: "m",
    given: "u = 25 m/s, &theta; = 53°, x = 30 m",
    formula: "t = x / u<sub>x</sub> และ y = u<sub>y</sub>t &minus; &frac12;gt<sup>2</sup>",
    steps: [
      "u<sub>x</sub> = 25 &times; 0.6 = 15 m/s, u<sub>y</sub> = 25 &times; 0.8 = 20 m/s",
      "เวลาถึงกำแพง: t = 30 / 15 = 2 s",
      "ความสูง ณ t = 2 s: y = 20(2) &minus; 5(2)<sup>2</sup> = 40 &minus; 20 = 20 m"
    ],
    finalAnswer: "20 เมตร (m)",
    tall: true
  },
  {
    id: 4,
    category: "projectile",
    topicLabel: "ยิงทำมุมจากยอดตึก (หาเวลาตก)",
    question: "ขว้างก้อนหินจากขอบดาดฟ้าสูง 15 m ด้วยความเร็วต้น 20 m/s ทำมุม 30° เหนือแนวระดับ ก้อนหินใช้เวลากี่วินาทีจึงตกถึงพื้นดินด้านล่าง (sin 30° = 0.5, g = 10 m/s²)",
    answer: 3,
    unit: "s",
    given: "h<sub>0</sub> = 15 m (s<sub>y</sub> = &minus;15 m), u = 20 m/s, &theta; = 30°",
    formula: "s<sub>y</sub> = u<sub>y</sub>t &minus; &frac12;gt<sup>2</sup>",
    steps: [
      "u<sub>y</sub> = 20 &times; 0.5 = 10 m/s",
      "&minus;15 = 10t &minus; 5t<sup>2</sup> &rArr; t<sup>2</sup> &minus; 2t &minus; 3 = 0",
      "(t &minus; 3)(t + 1) = 0 &rArr; t = 3 s"
    ],
    finalAnswer: "3 วินาที (s)",
    tall: true
  },
  {
    id: 5,
    category: "projectile",
    topicLabel: "ความสูงสูงสุดเมื่อยิงจากยอดตึก",
    question: "จากข้อที่ 4 (ขว้างจากดาดฟ้าสูง 15 m ด้วยความเร็วต้น 20 m/s ทำมุม 30°) ก้อนหินจะขึ้นไปได้สูงที่สุดจากระดับพื้นดินกี่เมตร",
    answer: 20,
    unit: "m",
    given: "h<sub>0</sub> = 15 m, u<sub>y</sub> = 10 m/s, g = 10 m/s²",
    formula: "H<sub>รวม</sub> = h<sub>0</sub> + u<sub>y</sub><sup>2</sup> / (2g)",
    steps: [
      "H<sub>รวม</sub> = 15 + 10<sup>2</sup> / (2 &times; 10) = 15 + 5 = 20 m"
    ],
    finalAnswer: "20 เมตร (m)"
  },
  {
    id: 6,
    category: "projectile",
    topicLabel: "สมการวิถีโพรเจกไทล์ (ยิงเข้าเป้า)",
    question: "ยิงลูกบอลจากพื้นราบทำมุม 45° เพื่อส่งให้ลงห่วงซึ่งอยู่ห่างออกไปในแนวราบ 40 m และสูงจากพื้น 30 m ต้องยิงด้วยความเร็วต้นกี่เมตร/วินาที (g = 10 m/s²)",
    answer: 40,
    unit: "m/s",
    given: "&theta; = 45°, x = 40 m, y = 30 m, g = 10 m/s²",
    formula: "y = x tan &theta; &minus; gx<sup>2</sup> / (2u<sup>2</sup> cos<sup>2</sup> &theta;)",
    steps: [
      "สำหรับ &theta; = 45° (tan 45° = 1, cos<sup>2</sup> 45° = 0.5): y = x &minus; gx<sup>2</sup> / u<sup>2</sup>",
      "30 = 40 &minus; (10 &times; 40<sup>2</sup>) / u<sup>2</sup> &rArr; 16,000 / u<sup>2</sup> = 10 &rArr; u<sup>2</sup> = 1,600 &rArr; u = 40 m/s"
    ],
    finalAnswer: "40 เมตร/วินาที (m/s)",
    tall: true
  },
  {
    id: 7,
    category: "projectile",
    topicLabel: "มุมคู่เติมเต็ม 30° และ 60°",
    question: "ยิงกระสุน 2 นัดด้วยอัตราเร็วต้นเท่ากัน 20 m/s โดยนัดแรกทำมุม 30° และนัดที่สองทำมุม 60° กับแนวระดับ ผลรวมความสูงสูงสุดของทั้งสองนัดเท่ากับกี่เมตร (g = 10 m/s²)",
    answer: 20,
    unit: "m",
    given: "u = 20 m/s, &theta;<sub>1</sub> = 30°, &theta;<sub>2</sub> = 60°",
    formula: "H<sub>1</sub> + H<sub>2</sub> = u<sup>2</sup>(sin<sup>2</sup> 30° + sin<sup>2</sup> 60°) / (2g) = u<sup>2</sup> / (2g)",
    steps: [
      "sin<sup>2</sup> 30° + sin<sup>2</sup> 60° = sin<sup>2</sup> 30° + cos<sup>2</sup> 30° = 1",
      "H<sub>1</sub> + H<sub>2</sub> = 20<sup>2</sup> / (2 &times; 10) = 20 m"
    ],
    finalAnswer: "20 เมตร (m)"
  },
  {
    id: 8,
    category: "projectile",
    topicLabel: "เครื่องบินทิ้งสัมภาระจากความสูง",
    question: "เครื่องบินกู้ภัยบินในแนวระดับด้วยความเร็ว 50 m/s ที่ความสูง 180 m เหนือพื้นดิน ต้องปล่อยกล่องสัมภาระก่อนถึงเป้าหมายในแนวราบเป็นระยะกี่เมตร (g = 10 m/s²)",
    answer: 300,
    unit: "m",
    given: "u<sub>x</sub> = 50 m/s, h = 180 m, g = 10 m/s²",
    formula: "h = &frac12;gt<sup>2</sup> และ s<sub>x</sub> = u<sub>x</sub>t",
    steps: [
      "180 = 5t<sup>2</sup> &rArr; t<sup>2</sup> = 36 &rArr; t = 6 s",
      "s<sub>x</sub> = 50 &times; 6 = 300 m"
    ],
    finalAnswer: "300 เมตร (m)",
    tall: true
  },
  {
    id: 9,
    category: "circular",
    topicLabel: "ความเร่งสู่ศูนย์กลาง (จาก ω)",
    question: "ล้อหมุนด้วยอัตราเร็วเชิงมุม 10 rad/s จุดที่ขอบล้อห่างจากแกนหมุน 0.4 m มีความเร่งสู่ศูนย์กลางกี่เมตร/วินาที²",
    answer: 40,
    unit: "m/s²",
    given: "&omega; = 10 rad/s, r = 0.4 m",
    formula: "a<sub>c</sub> = &omega;<sup>2</sup>r",
    steps: [
      "a<sub>c</sub> = (10)<sup>2</sup> &times; 0.4 = 40 m/s²"
    ],
    finalAnswer: "40 เมตร/วินาที² (m/s²)"
  },
  {
    id: 10,
    category: "circular",
    topicLabel: "ระบบมู่เล่ย์สายพาน",
    question: "มู่เล่ย์ A รัศมี 0.2 m หมุนด้วยอัตราเร็วเชิงมุม 15 rad/s และคล้องสายพานต่อไปยังมู่เล่ย์ B รัศมี 0.6 m มู่เล่ย์ B จะหมุนด้วยอัตราเร็วเชิงมุมกี่ rad/s",
    answer: 5,
    unit: "rad/s",
    given: "r<sub>A</sub> = 0.2 m, &omega;<sub>A</sub> = 15 rad/s, r<sub>B</sub> = 0.6 m (v<sub>A</sub> = v<sub>B</sub>)",
    formula: "&omega;<sub>A</sub>r<sub>A</sub> = &omega;<sub>B</sub>r<sub>B</sub>",
    steps: [
      "15 &times; 0.2 = &omega;<sub>B</sub> &times; 0.6 &rArr; 3 = 0.6 &omega;<sub>B</sub> &rArr; &omega;<sub>B</sub> = 5 rad/s"
    ],
    finalAnswer: "5 เรเดียน/วินาที (rad/s)"
  },
  {
    id: 11,
    category: "circular",
    topicLabel: "แรงสู่ศูนย์กลางจากพลังงานจลน์",
    question: "วัตถุเคลื่อนที่เป็นวงกลมรัศมี 0.5 m โดยมีพลังงานจลน์คงที่ 16 J แรงสู่ศูนย์กลางที่กระทำต่อวัตถุมีขนาดกี่นิวตัน",
    answer: 64,
    unit: "N",
    given: "r = 0.5 m, E<sub>k</sub> = 16 J",
    formula: "F<sub>c</sub> = mv<sup>2</sup>/r = 2E<sub>k</sub> / r",
    steps: [
      "F<sub>c</sub> = (2 &times; 16) / 0.5 = 32 / 0.5 = 64 N"
    ],
    finalAnswer: "64 นิวตัน (N)"
  },
  {
    id: 12,
    category: "circular",
    topicLabel: "เหรียญบนจานหมุน (หารัศมีสูงสุด)",
    question: "วางเหรียญบนจานเสียงที่หมุนด้วยอัตราเร็วเชิงมุม 2 rad/s หากสัมประสิทธิ์ความเสียดทานสถิตเท่ากับ 0.36 เหรียญจะวางห่างจากจุดศูนย์กลางได้มากที่สุดกี่เมตรโดยไม่ไถลออก (g = 10 m/s²)",
    answer: 0.9,
    unit: "m",
    given: "&omega; = 2 rad/s, &mu;<sub>s</sub> = 0.36, g = 10 m/s²",
    formula: "&mu;<sub>s</sub>mg = m&omega;<sup>2</sup>r<sub>max</sub>",
    steps: [
      "0.36 &times; 10 = (2)<sup>2</sup> &times; r<sub>max</sub> &rArr; 3.6 = 4r<sub>max</sub> &rArr; r<sub>max</sub> = 0.9 m"
    ],
    finalAnswer: "0.9 เมตร (m)"
  },
  {
    id: 13,
    category: "circular",
    topicLabel: "แรงเสียดทานขณะเลี้ยวโค้งราบ",
    question: "รถยนต์มวล 1,000 kg เลี้ยวบนถนนโค้งราบรัศมี 40 m ด้วยอัตราเร็ว 12 m/s แรงเสียดทานสถิตที่พื้นถนนกระทำต่อยางรถในทิศเข้าสู่ศูนย์กลางโค้งมีขนาดกี่นิวตัน",
    answer: 3600,
    unit: "N",
    given: "m = 1,000 kg, r = 40 m, v = 12 m/s",
    formula: "f = F<sub>c</sub> = mv<sup>2</sup> / r",
    steps: [
      "f = (1,000 &times; 12<sup>2</sup>) / 40 = 144,000 / 40 = 3,600 N"
    ],
    finalAnswer: "3,600 นิวตัน (N)"
  },
  {
    id: 14,
    category: "circular",
    topicLabel: "อัตราส่วนแรงสู่ศูนย์กลาง",
    question: "แกว่งหินด้วยเชือกเป็นวงกลมในแนวระดับรัศมีคงที่ เดิมต้องใช้แรงสู่ศูนย์กลาง 8 N หากเพิ่มอัตราเร็วในการแกว่งเป็น 2 เท่าของเดิม ต้องใช้แรงสู่ศูนย์กลางกี่นิวตัน",
    answer: 32,
    unit: "N",
    given: "F<sub>c1</sub> = 8 N, v<sub>2</sub> = 2v<sub>1</sub>, r คงที่",
    formula: "F<sub>c</sub> &prop; v<sup>2</sup>",
    steps: [
      "F<sub>c2</sub> = (2)<sup>2</sup> &times; F<sub>c1</sub> = 4 &times; 8 = 32 N"
    ],
    finalAnswer: "32 นิวตัน (N)"
  },
  {
    id: 15,
    category: "app",
    topicLabel: "หามุมยกโค้งของถนน",
    question: "ออกแบบถนนโค้งรัศมี 90 m เพื่อให้รถวิ่งผ่านได้ด้วยอัตราเร็ว 30 m/s โดยไม่พึ่งแรงเสียดทาน ต้องยกขอบถนนให้เอียงทำมุมกี่องศากับแนวระดับ (g = 10 m/s²)",
    answer: 45,
    unit: "องศา",
    given: "r = 90 m, v = 30 m/s, g = 10 m/s²",
    formula: "tan(&theta;) = v<sup>2</sup> / (rg)",
    steps: [
      "tan(&theta;) = 30<sup>2</sup> / (90 &times; 10) = 900 / 900 = 1 &rArr; &theta; = 45°"
    ],
    finalAnswer: "45 องศา"
  },
  {
    id: 16,
    category: "app",
    topicLabel: "แรงตึงเชือกในลูกตุ้มกรวย",
    question: "ลูกตุ้มกรวยมวล 0.6 kg แกว่งเป็นวงกลมในแนวระดับโดยเชือกกางทำมุม 37° กับแนวดิ่ง แรงตึงในเส้นเชือกมีขนาดกี่นิวตัน (cos 37° = 0.8, g = 10 m/s²)",
    answer: 7.5,
    unit: "N",
    given: "m = 0.6 kg, &theta; = 37°, cos 37° = 0.8",
    formula: "T cos(&theta;) = mg",
    steps: [
      "T &times; 0.8 = 0.6 &times; 10 = 6 &rArr; T = 6 / 0.8 = 7.5 N"
    ],
    finalAnswer: "7.5 นิวตัน (N)"
  },
  {
    id: 17,
    category: "app",
    topicLabel: "วงกลมแนวดิ่ง (แรงตึงที่จุดสูงสุด)",
    question: "แกว่งวัตถุมวล 1 kg ผูกเชือกยาว 2 m เป็นวงกลมในแนวดิ่ง ขณะผ่านจุดสูงสุดมีอัตราเร็ว 6 m/s แรงตึงเชือกขณะนั้นมีขนาดกี่นิวตัน (g = 10 m/s²)",
    answer: 8,
    unit: "N",
    given: "m = 1 kg, r = 2 m, v = 6 m/s, g = 10 m/s²",
    formula: "T<sub>บน</sub> + mg = mv<sup>2</sup> / r",
    steps: [
      "T<sub>บน</sub> = (1 &times; 6<sup>2</sup> / 2) &minus; (1 &times; 10) = 18 &minus; 10 = 8 N"
    ],
    finalAnswer: "8 นิวตัน (N)"
  },
  {
    id: 18,
    category: "app",
    topicLabel: "ประยุกต์บทที่ 5 + 7 (รางตีลังกา)",
    question: "ปล่อยลูกเหล็กจากหยุดนิ่งบนรางลื่นที่ความสูง h เพื่อเข้าตีลังกาในรางวงกลมรัศมี 4 m หากต้องการให้ลูกเหล็กตีลังกาครบรอบโดยไม่หลุดร่วง ต้องปล่อยที่ความสูง h อย่างน้อยที่สุดกี่เมตร",
    answer: 10,
    unit: "m",
    given: "r = 4 m, ที่จุดสูงสุด v<sub>min</sub><sup>2</sup> = gr",
    formula: "mgh = mg(2r) + &frac12;mv<sub>min</sub><sup>2</sup> &rArr; h<sub>min</sub> = 2.5r",
    steps: [
      "ใช้กฎอนุรักษ์พลังงานกลร่วมกับวงกลมแนวดิ่ง: mgh = mg(2r) + &frac12;m(gr) = 2.5mgr",
      "h<sub>min</sub> = 2.5 &times; 4 = 10 m"
    ],
    finalAnswer: "10 เมตร (m)",
    tall: true
  },
  {
    id: 19,
    category: "app",
    topicLabel: "ประยุกต์บทที่ 5 + 7 (ลูกตุ้มแกว่ง 90°)",
    question: "ลูกตุ้มมวล 2 kg ผูกเชือกยาว 1 m ดึงเชือกขึ้นให้อยู่ในแนวระดับ (90°) แล้วปล่อยลงมา ขณะลูกตุ้มผ่านจุดต่ำสุดแรงตึงเชือกมีขนาดกี่นิวตัน (g = 10 m/s²)",
    answer: 60,
    unit: "N",
    given: "m = 2 kg, r = 1 m, ปล่อยจากมุม 90° (h = r)",
    formula: "&frac12;mv<sup>2</sup> = mgr และ T = mg + mv<sup>2</sup>/r",
    steps: [
      "mv<sup>2</sup>/r = 2mg",
      "T = mg + 2mg = 3mg = 3 &times; 2 &times; 10 = 60 N"
    ],
    finalAnswer: "60 นิวตัน (N)",
    tall: true
  },
  {
    id: 20,
    category: "app",
    topicLabel: "อัตราเร็วโคจรของดาวเทียม",
    question: "ดาวเทียม 1 โคจรรอบโลกที่รัศมี r ด้วยอัตราเร็วโคจร 8 กิโลเมตร/วินาที หากดาวเทียม 2 โคจรรอบโลกที่รัศมี 4r จะมีอัตราเร็วโคจรกี่กิโลเมตร/วินาที",
    answer: 4,
    unit: "km/s",
    given: "r<sub>1</sub> = r, v<sub>1</sub> = 8 km/s, r<sub>2</sub> = 4r",
    formula: "v = &radic;(GM / r) &rArr; v<sub>2</sub> / v<sub>1</sub> = &radic;(r<sub>1</sub> / r<sub>2</sub>)",
    steps: [
      "v<sub>2</sub> = 8 &times; &radic;(r / 4r) = 8 &times; &frac12; = 4 km/s"
    ],
    finalAnswer: "4 กิโลเมตร/วินาที (km/s)"
  }
];

