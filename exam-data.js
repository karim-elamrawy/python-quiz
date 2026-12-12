/* أسئلة الامتحان فقط، من غير إجابات أو شروحات. */
const ltr = (value) => `\u2066${value}\u2069`;
export const examFacts = [
 {label:'المادة',value:'Python للأمن السيبراني'}, {label:'المحاضرات',value:'من 1 إلى 4'},
 {label:'عدد الأسئلة',value:'40 سؤال'}, {label:'الدرجة',value:'40 درجة، درجة لكل سؤال'}, {label:'الزمن المقترح',value:'60 دقيقة'},
];
export const instructions = [
 'الامتحان أربع أقسام، وكل قسم 10 أسئلة. كل سؤال بدرجة واحدة.',
 'اختار إجابة واحدة في القسم الأول. اكتب الناتج في القسم الثاني.',
 'صحّح الكود في القسم الثالث، واكتب كودك في القسم الرابع.',
];
const mc = (n,prompt,opts) => ({n,kind:'اختيار من متعدد',prompt,options:opts.map((x,i)=>`${'أبجد'[i]} · ${ltr(x)}`)});
export const section1 = [
 mc(1,`لو كتبت ${ltr('failed_attempts = 0')}، إيه اسم المتغير هنا؟`,['failed_attempts','failed','0','attempts']),
const q2 = (n,code) => ({n,kind:'توقّع الناتج',prompt:'إيه اللي هيظهر على الشاشة؟',code});
export const section2 = [
 q2(11,'name = "Ali"\nprint(name)'), q2(12,'print(4 + 3)'), q2(13,'print(9 - 2)'), q2(14,'print("py".upper())'),
 q2(15,'word = "admin"\nprint(word[0])'), q2(16,'ports = [22, 80]\nprint(ports[1])'),
 q2(17,'line = "user=Ali"\nprint(line.split("=")[1])'), q2(18,'name = " Ali "\nprint(name.strip())'),
 q2(19,'word = "banana"\nprint(word.replace("a", "o"))'), q2(20,'port = 443\nprint(port == 443)'),
];
const q3 = (n,prompt,code) => ({n,kind:'صحّح الكود',prompt,code});
export const section3 = [
 q3(21,'أضف علامتي الاقتباس حول الاسم.',`user = ${ltr('admin')}`),
 q3(22,'استخدم == للمقارنة.',`if port = ${ltr('22')}:`),
 q3(23,'أضف النقطتين في نهاية السطر.',`if port == ${ltr('80')}`),
 q3(24,'صحّح المسافة البادئة.',`if port == ${ltr('443')}:\nprint(${ltr('"HTTPS"')})`),
 q3(25,'استخدم علامة الجمع لجمع الرقمين.',`print(${ltr('2')} - ${ltr('3')})`),
 q3(26,'استخدم الفهرس الصحيح لآخر عنصر.',`ports = ${ltr('[22, 80]')}\nprint(ports[${ltr('2')}])`),
 q3(27,'أضف القوس الناقص.',`print(${ltr('"Hello"')}`),
 q3(28,'استخدم اسم المتغير الصحيح.',`user = ${ltr('"Ali"')}\nprint(username)`),
 q3(29,'صحّح اسم الدالة لتصغير الحروف.',`print(${ltr('"ADMIN".lowercase()')})`),
 q3(30,'أضف علامتي الاقتباس حول النص.',`print(${ltr('admin')})`),
];
const q4 = (n,prompt) => ({n,kind:'اكتب الكود',prompt});
export const section4 = [
 q4(31,`من السطر ده استخرج اسم المستخدم واطبعه لوحده: ${ltr('LOGIN_FAIL user=admin ip=10.0.0.5')}`),
 q4(32,`ابحث بـ${ltr('for')} عن البورت ${ltr('443')} في ${ltr('[22, 80, 443]')}. لو لقيته اطبع ${ltr('Found')} واخرج بـ${ltr('break')}.`),
 q4(33,`اطلب رقم بورت، واطبع اسم الخدمة: ${ltr('22')} يطبع ${ltr('SSH')}، و${ltr('80')} يطبع ${ltr('HTTP')}، و${ltr('443')} يطبع ${ltr('HTTPS')}، وغيره يطبع ${ltr('Unknown')}.`),
 q4(34,`خد أول كلمة من ${ltr('"blue sky"')} واطبعها.`),
 q4(35,`حوّل ${ltr('"hello"')} لحروف كبيرة واطبعها.`),
 q4(36,`شيل المسافات من ${ltr('" admin "')} واطبع النص.`),
 q4(37,`اطبع أول عنصر في القائمة ${ltr('[5, 8, 9]')}.`),
 q4(38,`اطبع ${ltr('Open')} لو ${ltr('port == 80')}.`),
 q4(39,`استخدم ${ltr('for')} لطباعة كل عنصر في ${ltr('[1, 2, 3]')}.`),
 q4(40,`اطلب اسم مستخدم، وشيل المسافات، ثم اطبعه.`),
];
export const sectionLabels = [
 'القسم الأول · اختيار من متعدد · 10 درجات', 'القسم الثاني · توقّع الناتج · 10 درجات',
 'القسم الثالث · صحّح الكود · 10 درجات', 'القسم الرابع · اكتب الكود · 10 درجات',
];
