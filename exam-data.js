/* Python exam content */
export const examFacts = [
 {label:'المادة',value:'Python للأمن السيبراني'}, {label:'المحاضرات',value:'من 1 إلى 4'},
 {label:'عدد الأسئلة',value:'40 سؤال، 10 في كل قسم'}, {label:'الدرجة',value:'40 درجة، درجة لكل سؤال'}, {label:'الزمن المقترح',value:'60 دقيقة'},
];
export const instructions = [
 'الامتحان أربع sections، كل section فيه 10 questions. كل سؤال بدرجة واحدة. المجموع 40 marks والوقت 60 دقيقة.',
 'اختار إجابة واحدة في section 1. اكتب output بالظبط في section 2.',
 'في section 3 اكتب الكود بعد تصحيحه. في section 4 اكتب Python program كامل لكل مهمة.',
];
export const section1 = [
 {n:1,kind:"اختيار من متعدد",prompt:"أيّ واحد من دول يعتبر variable name صالح في Python؟",options:["2username", "user_name", "user-name", "class"]},
 {n:2,kind:"اختيار من متعدد",prompt:"إيه نوع الـ data type للقيمة 15.5؟",options:["int", "str", "float", "bool"]},
 {n:3,kind:"اختيار من متعدد",prompt:"أنهي function بنستخدمها عشان نعرض output في Python؟",options:["input()", "print()", "type()", "len()"]},
 {n:4,kind:"اختيار من متعدد",prompt:"إيه ناتج التعبير ده؟\n10 > 5 and 3 < 1",options:["True", "False", "10", "Error"]},
 {n:5,kind:"اختيار من متعدد",prompt:"أنهي تعبير بنستخدمه عشان نتحقق من أكتر من condition؟",options:["for", "while", "if / elif / else", "break"]},
 {n:6,kind:"اختيار من متعدد",prompt:"أنهي operator بيتحقق إن قيمتين متساويتين؟",options:["=", "==", "!=", ">="]},
 {n:7,kind:"اختيار من متعدد",prompt:"أنهي طريقة صح لإنشاء List؟",options:["numbers = (1, 2, 3)", "numbers = [1, 2, 3]", "numbers = {1, 2, 3}", "numbers = \"1, 2, 3\""]},
 {n:8,kind:"اختيار من متعدد",prompt:"أنهي statement بتنهي الـ loop بالكامل؟",options:["continue", "range", "break", "print"]},
 {n:9,kind:"اختيار من متعدد",prompt:"الـ strip() method بتعمل إيه؟",options:["بتحوّل الـ string لحروف uppercase", "بتشيل whitespace من أول الـ string وآخره", "بتقسّم الـ string لأجزاء", "بتستبدل character"]},
 {n:10,kind:"اختيار من متعدد",prompt:"أنهي method بتحوّل كل حروف الـ string لحروف lowercase؟",options:["upper()", "replace()", "split()", "lower()"]},
];
export const section2 = [
 {n:11,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"x = 10\ny = 5\nprint(x + y)"},
 {n:12,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"name = \"Karim\"\nprint(name.upper())"},
 {n:13,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"x = 10\nif x > 5:\n    print(\"Accepted\")\nelse:\n    print(\"Rejected\")"},
 {n:14,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"numbers = [10, 20, 30, 40]\nprint(numbers[2])"},
 {n:15,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"for i in range(1, 4):\n    print(i)"},
 {n:16,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"x = 5\nx += 3\nprint(x)"},
 {n:17,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"password = \"admin123\"\nprint(len(password))"},
 {n:18,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"text = \"CYBER SECURITY\"\nprint(text.lower())"},
 {n:19,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"for i in range(1, 6):\n    if i == 3:\n        break\n    print(i)"},
 {n:20,kind:"توقّع الناتج",prompt:"اكتب output الكود ده بالظبط:",code:"text = \"Python Programming\"\nprint(text.replace(\"Python\", \"Cyber\"))"},
];
export const section3 = [
 {n:21,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"print(\"Hello World\""},
 {n:22,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"name = input(\"Enter Name: \")\nprint(Name)"},
 {n:23,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"x = 10\nif x = 10:\n    print(\"Correct\")"},
 {n:24,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"age = 20\nif age >= 18\n    print(\"Allowed\")"},
 {n:25,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"numbers = [10, 20, 30]\nprint(numbers[3])"},
 {n:26,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"for i in range(5)\n    print(i)"},
 {n:27,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"text = \"hello\"\nprint(text.upper)"},
 {n:28,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"password = \"12345\"\nif password == \"12345\":\nprint(\"Access Granted\")"},
 {n:29,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"text = \"Cyber Security\"\nprint(text.lower())\nprint(text.upper"},
 {n:30,kind:"صحّح الكود",prompt:"كل code فيه error واحد. اكتب الكود صح.",code:"numbers = [1, 2, 3, 4, 5]\nfor number in numbers:\n    if number == 3:\n    print(number)"},
];
export const section4 = [
 {n:31,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل يطلب اسم المستخدم ويطبع له رسالة ترحيب."},
 {n:32,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل ياخد رقمين من المستخدم ويطبع sum بتاعهم."},
 {n:33,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل ياخد integer من المستخدم ويتحقق إذا كان أكبر من 100."},
 {n:34,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل ياخد password ويتحقق إذا كان طولها 8 characters على الأقل."},
 {n:35,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل يعمل List فيها خمس IP addresses ويطبع الـ List كلها."},
 {n:36,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل يطبع الأرقام من 1 لـ 10 باستخدام for loop."},
 {n:37,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل يطبع الأرقام من 1 لـ 10 باستخدام while loop."},
 {n:38,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل ياخد اسم مستخدم ويحوّل الـ username لحروف صغيرة باستخدام lower() قبل ما يطبعه."},
 {n:39,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل ياخد string ويستخدم split() عشان يفصل الكلمات."},
 {n:40,kind:"اكتب كود بايثون",prompt:"اكتب Python program كامل ياخد string فيه spaces زيادة ويستخدم strip() عشان يشيل الـ spaces من أوله وآخره."},
];
export const sectionLabels = ['القسم الأول · اختيار من متعدد · 10 درجات','القسم الثاني · توقّع الناتج · 10 درجات','القسم الثالث · صحّح الكود · 10 درجات','القسم الرابع · اكتب كود بايثون · 10 درجات'];
