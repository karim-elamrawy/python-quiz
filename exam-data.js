/* Questions and answer prompts for the exam. */
export const examFacts = [
 {label:'المادة',value:'Python للأمن السيبراني'}, {label:'المحاضرات',value:'من 1 إلى 4'},
 {label:'عدد الأسئلة',value:'40 سؤال، 10 في كل قسم'}, {label:'الدرجة',value:'40 درجة، درجة لكل سؤال'}, {label:'الزمن المقترح',value:'60 دقيقة'},
];
export const instructions = [
 'الامتحان أربع أقسام، وكل قسم فيه 10 أسئلة. كل سؤال بدرجة واحدة.',
 'اختار إجابة واحدة في القسم الأول. اكتب الناتج في القسم الثاني.',
 'اكتب الكود بعد تصحيحه في القسم الثالث، واكتب الكود المطلوب في القسم الرابع.',
];
export const section1 = [
 {n:1,kind:"اختيار من متعدد",prompt:"أي اسم من دول ينفع اسم متغير في Python؟",options:["2username", "user_name", "user-name", "class"]},
 {n:2,kind:"اختيار من متعدد",prompt:"إيه نوع البيانات للقيمة 15.5؟",options:["int", "str", "float", "bool"]},
 {n:3,kind:"اختيار من متعدد",prompt:"إيه الدالة اللي بنستخدمها عشان نعرض ناتج في Python؟",options:["input()", "print()", "type()", "len()"]},
 {n:4,kind:"اختيار من متعدد",prompt:"إيه ناتج الشرط ده؟",options:["True", "False", "10", "Error"],code:"10 > 5 and 3 < 1"},
 {n:5,kind:"اختيار من متعدد",prompt:"أنهي تعبير بنستخدمه عشان نتحقق من أكتر من شرط؟",options:["for", "while", "if / elif / else", "break"]},
 {n:6,kind:"اختيار من متعدد",prompt:"أنهي عامل بيتحقق إن قيمتين متساويتين؟",options:["=", "==", "!=", ">="]},
 {n:7,kind:"اختيار من متعدد",prompt:"أنهي طريقة صح لإنشاء List؟",options:["numbers = (1, 2, 3)", "numbers = [1, 2, 3]", "numbers = {1, 2, 3}", "numbers = \"1, 2, 3\""]},
 {n:8,kind:"اختيار من متعدد",prompt:"أنهي تعليمة بتنهي اللوب بالكامل؟",options:["continue", "range", "break", "print"]},
 {n:9,kind:"اختيار من متعدد",prompt:"الدالة strip() بتعمل إيه؟",options:["تحوّل النص لحروف كبيرة", "تشيل المسافات من أول النص وآخره", "تقسّم النص لأجزاء", "تستبدل حرفًا بحرف"]},
 {n:10,kind:"اختيار من متعدد",prompt:"أنهي method بتحوّل كل حروف النص لحروف صغيرة؟",options:["upper()", "replace()", "split()", "lower()"]},
];
export const section2 = [
 {n:11,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"print(2 + 3)"},
 {n:12,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"name = \"Mona\"\nprint(name)"},
 {n:13,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"print(10 > 5 and 3 < 1)"},
 {n:14,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"numbers = [4, 8, 12]\nprint(numbers[1])"},
 {n:15,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"line = \"user=admin\"\nprint(line.split(\"=\")[1])"},
 {n:16,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"text = \" hello \"\nprint(text.strip())"},
 {n:17,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"print(\"py\".upper())"},
 {n:18,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"for number in [1, 2, 3]:\n    print(number)"},
 {n:19,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"port = 80\nif port == 80:\n    print(\"Open\")"},
 {n:20,kind:"توقّع الناتج",prompt:"اكتب اللي هيظهر على الشاشة:",code:"print(len(\"Python\"))"},
];
export const section3 = [
 {n:21,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"user-name = \"Ali\""},
 {n:22,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"if port = 80:\n    print(\"Open\")"},
 {n:23,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"if port == 443\n    print(\"HTTPS\")"},
 {n:24,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"if port == 443:\nprint(\"HTTPS\")"},
 {n:25,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"print(2 - 3)"},
 {n:26,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"ports = [22, 80]\nprint(ports[2])"},
 {n:27,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"print(\"Hello\""},
 {n:28,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"user = \"Ali\"\nprint(username)"},
 {n:29,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"print(\"ADMIN\".lowercase())"},
 {n:30,kind:"صحّح الكود",prompt:"في الكود ده خطأ واحد. اكتبه صح:",code:"print(admin)"},
];
export const section4 = [
 {n:31,kind:"اكتب الكود",prompt:"اكتب كود يستخرج اسم المستخدم من السطر ده ويطبعه لوحده:",code:"LOGIN_FAIL user=admin ip=10.0.0.5"},
 {n:32,kind:"اكتب الكود",prompt:"اكتب كود يطبع Found لو لقى 443 في القائمة دي:",code:"[22, 80, 443]"},
 {n:33,kind:"اكتب الكود",prompt:"اكتب كود يطبع اسم الخدمة المطابق لرقم البورت ده:",code:"22 → SSH\n80 → HTTP\n443 → HTTPS\nأي رقم تاني → Unknown"},
 {n:34,kind:"اكتب الكود",prompt:"اكتب كود يطبع أول كلمة من النص ده:",code:"blue sky"},
 {n:35,kind:"اكتب الكود",prompt:"اكتب كود يطبع النص ده بحروف كبيرة:",code:"hello"},
 {n:36,kind:"اكتب الكود",prompt:"اكتب كود يشيل المسافات من أول النص وآخره ويطبع النص بعد كده:",code:" admin "},
 {n:37,kind:"اكتب الكود",prompt:"اكتب كود يطبع أول عنصر في القائمة دي:",code:"[5, 8, 9]"},
 {n:38,kind:"اكتب الكود",prompt:"اكتب كود يطبع Open لما رقم البورت يكون 80:",code:"port = 80"},
 {n:39,kind:"اكتب الكود",prompt:"اكتب كود يطبع كل رقم في القائمة دي:",code:"[1, 2, 3]"},
 {n:40,kind:"اكتب الكود",prompt:"اكتب كود يطلب اسم المستخدم، يشيل المسافات من أوله وآخره، وبعدين يطبعه:",code:"input()"},
];
export const sectionLabels = ['القسم الأول · اختيار من متعدد · 10 درجات','القسم الثاني · توقّع الناتج · 10 درجات','القسم الثالث · صحّح الكود · 10 درجات','القسم الرابع · اكتب الكود · 10 درجات'];
