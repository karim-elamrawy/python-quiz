/* Exam questions only: no answers, no reasons, no fixed code in this file. */
/* عزل الاتجاه: بيحط الكود اللاتيني جوه النص العربي في مقطع لوحده من الشمال لليمين. */
const ltr = (value) => `\u2066${value}\u2069`;

export const examFacts = [
    { label: 'المادة', value: 'Python للأمن السيبراني' },
    { label: 'المحاضرات', value: 'من 1 إلى 4' },
    { label: 'عدد الأسئلة', value: '40 سؤال' },
    { label: 'الدرجة', value: '40 درجة، درجة لكل سؤال' },
    { label: 'الزمن المقترح', value: '60 دقيقة' },
];

export const instructions = [
    'الامتحان أربع أقسام، وكل قسم 10 أسئلة بـ10 درجات.',
    'القسم الأول اختيار من متعدد: اختار إجابة واحدة بس من أربع.',
    'القسم الثاني توقّع الناتج: اكتب اللي هيطلع على الشاشة بالظبط، حرف بحرف.',
    'القسم الثالث تصحيح كود: كل كود فيه خطأ واحد، واكتب النسخة الصح.',
    'القسم الرابع كتابة كود: اكتب البرنامج كامل من الأول.',
];

export const section1 = [
    {
        n: 1,
        kind: 'اختيار من متعدد',
        prompt: 'أي اسم متغير صالح في Python؟',
        options: [`أ · ${ltr('2failed')}`, `ب · ${ltr('failed-attempts')}`, `ج · ${ltr('failed_attempts')}`, `د · ${ltr('class')}`],
    },
    {
        n: 2,
        kind: 'اختيار من متعدد',
        prompt: `إيه نوع البيانات اللي بترجعه ${ltr('input()')} دايمًا؟`,
        options: [`أ · ${ltr('int')}`, `ب · ${ltr('str')}`, `ج · ${ltr('float')}`, 'د · حسب اللي المستخدم كتبه'],
    },
    {
        n: 3,
        kind: 'اختيار من متعدد',
        prompt: `إيه اللي هيطبعه ${ltr('print(type(7 / 2))')}؟`,
        options: [`أ · ${ltr("<class 'int'>")}`, `ب · ${ltr("<class 'float'>")}`, `ج · ${ltr('3.5')}`, `د · ${ltr("<class 'str'>")}`],
    },
    {
        n: 4,
        kind: 'اختيار من متعدد',
        prompt: 'المستخدم كتب 25 في الخانة، وعايز تجمع عليه 5 كرقم. أي سطر صح؟',
        options: [`أ · ${ltr('total = input() + 5')}`, `ب · ${ltr('total = int(input()) + 5')}`, `ج · ${ltr('total = str(input()) + 5')}`, `د · ${ltr('total = input() + "5"')}`],
    },
    {
        n: 5,
        kind: 'اختيار من متعدد',
        prompt: `أي جملة تطبع بالظبط ${ltr('IP: 10.0.0.5')}؟`,
        options: [`أ · ${ltr('print("IP:" "10.0.0.5")')}`, `ب · ${ltr('print("IP: " + 10.0.0.5)')}`, `ج · ${ltr('print("IP: " 10.0.0.5)')}`, `د · ${ltr('print("IP:", "10.0.0.5")')}`],
    },
    {
        n: 6,
        kind: 'اختيار من متعدد',
        prompt: 'أي جملة صح في مقارنة نص؟',
        options: [`أ · ${ltr('if status = "locked":')}`, `ب · ${ltr('if status == "locked":')}`, `ج · ${ltr('if status === "locked":')}`, `د · ${ltr('if (status == "locked")')}`],
    },
    {
        n: 7,
        kind: 'اختيار من متعدد',
        prompt: `إيه ناتج ${ltr('print(17 // 5, 17 % 5)')}؟`,
        options: [`أ · ${ltr('3 2')}`, `ب · ${ltr('3.4 2')}`, `ج · ${ltr('3 3')}`, `د · ${ltr('2 3')}`],
    },
    {
        n: 8,
        kind: 'اختيار من متعدد',
        prompt: `إيه ناتج ${ltr('print(not (4 > 2) or 1 == 2)')}؟`,
        options: [`أ · ${ltr('True')}`, `ب · ${ltr('False')}`, `ج · ${ltr('1')}`, 'د · خطأ في الصياغة'],
    },
    {
        n: 9,
        kind: 'اختيار من متعدد',
        prompt: `عندك ${ltr('ports = [21, 22, 80, 443]')}. أي تعبير يجيب آخر عنصر؟`,
        options: [`أ · ${ltr('ports[4]')}`, `ب · ${ltr('ports[-1]')}`, `ج · ${ltr('ports[last]')}`, `د · ${ltr('ports[len(ports)]')}`],
    },
    {
        n: 10,
        kind: 'اختيار من متعدد',
        prompt: `إيه ناتج ${ltr('"ADMIN".lower()')}؟`,
        options: [`أ · ${ltr('ADMIN')}`, `ب · ${ltr('admin')}`, `ج · ${ltr('Admin')}`, 'د · خطأ'],
    },
];

export const section2 = [
    {
        n: 11,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'attempts = 3\nattempts = attempts + 2\nprint(attempts)',
    },
    {
        n: 12,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'log = "2026-12-12 LOGIN_FAIL"\nprint(log.replace("LOGIN_FAIL", "LOGIN_OK"))',
    },
    {
        n: 13,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'score = 7\nprint(score > 5 and score < 10)',
    },
    {
        n: 14,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'user = "guest"\nif user == "admin":\n    print("full access")\nelif user == "guest":\n    print("limited access")\nelse:\n    print("denied")',
    },
    {
        n: 15,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'ports = [22, 80, 443]\nprint(ports[1], ports[-1])',
    },
    {
        n: 16,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'for i in range(3):\n    print(i, end=" ")',
    },
    {
        n: 17,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'for port in [21, 22, 23]:\n    if port == 22:\n        continue\n    print(port)',
    },
    {
        n: 18,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'for port in [21, 22, 23]:\n    if port == 22:\n        break\n    print(port)',
    },
    {
        n: 19,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'ip = "192.168.1.25"\nprint(ip[0:3])',
    },
    {
        n: 20,
        kind: 'توقّع الناتج',
        prompt: 'إيه اللي هيطلع على الشاشة؟',
        code: 'line = "  admin : 10.0.0.5  "\nline = line.strip()\nparts = line.split(":")\nprint(parts[1].strip())',
    },
];

export const section3 = [
    {
        n: 21,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيدي خطأ. صلّحه.',
        code: 'username = input("Username: ")\nif username == admin:\n    print("Welcome")',
    },
    {
        n: 22,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيدي خطأ. صلّحه.',
        code: 'attempts = input("Attempts: ")\nif attempts >= 3:\n    print("Locked")',
    },
    {
        n: 23,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيدي خطأ. صلّحه.',
        code: 'failed = 5\nif failed >= 5\n    print("Account locked")',
    },
    {
        n: 24,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيدي خطأ. صلّحه.',
        code: 'port = 22\nif port = 22:\n    print("SSH open")',
    },
    {
        n: 25,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيشتغل، بس بيدي نتيجة غلط في حالات كتير. صلّح المنطق.',
        code: 'age = 70\nif age >= 18 or age <= 60:\n    print("Allowed")\nelse:\n    print("Denied")',
    },
    {
        n: 26,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيلف للأبد. صلّحه.',
        code: 'i = 0\nwhile i < 3:\n    print("try", i)',
    },
    {
        n: 27,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيدي خطأ. صلّحه.',
        code: 'for ip in ["10.0.0.1", "10.0.0.2"]:\nprint("Scanning", ip)',
    },
    {
        n: 28,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيشتغل، بس بيقبل مستخدمين المفروض يرفضهم. صلّحه.',
        code: 'user = input("User: ")\nuser.strip()\nif user == "admin":\n    print("ok")',
    },
    {
        n: 29,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيشتغل، بس بيرفض إجابة صح. صلّحه.',
        code: 'answer = input("Type YES to continue: ")\nif answer == "yes":\n    print("ok")',
    },
    {
        n: 30,
        kind: 'صحّح الكود',
        prompt: 'الكود ده بيدي خطأ. صلّحه.',
        code: 'line = "user=admin ip=10.0.0.5"\nparts = line.split(" ")\nprint(parts[2])',
    },
];

export const section4 = [
    {
        n: 31,
        kind: 'اكتب الكود',
        prompt: `اطلب من المستخدم اسم المستخدم واطبع ترحيب بالشكل ده: ${ltr('Welcome, kareem')}`,
    },
    {
        n: 32,
        kind: 'اكتب الكود',
        prompt: 'اطلب عدد المحاولات الفاشلة، واطبع كام محاولة فاضلة قبل ما الحساب يتقفل عند 5.',
    },
    {
        n: 33,
        kind: 'اكتب الكود',
        prompt: 'اطلب باسورد، واطبع Strong لو طوله 8 حروف أو أكتر، وWeak غير كده.',
    },
    {
        n: 34,
        kind: 'اكتب الكود',
        prompt: 'اطلب رقم بورت واطبع اسم الخدمة: 22 يطبع SSH، و80 يطبع HTTP، و443 يطبع HTTPS، وأي رقم تاني يطبع Unknown.',
    },
    {
        n: 35,
        kind: 'اكتب الكود',
        prompt: `اطلب اسم المستخدم والباسورد. لو المستخدم ${ltr('admin')} والباسورد ${ltr('1234')} اطبع ${ltr('Access granted')}، غير كده ${ltr('Access denied')}.`,
    },
    {
        n: 36,
        kind: 'اكتب الكود',
        prompt: `عندك قائمة عناوين، احسب كام مرة اتكرر العنوان ${ltr('10.0.0.5')} واطبع العدد.`,
    },
    {
        n: 37,
        kind: 'اكتب الكود',
        prompt: `اطبع الأرقام من 1 لـ5 باستخدام ${ltr('while')}.`,
    },
    {
        n: 38,
        kind: 'اكتب الكود',
        prompt: 'دوّر على البورت 443 جوه قائمة بورتات، ولو لقيته اطبع Found واقفل اللوب.',
    },
    {
        n: 39,
        kind: 'اكتب الكود',
        prompt: `من السطر ده استخرج اسم المستخدم واطبعه لوحده: ${ltr('LOGIN_FAIL user=admin ip=10.0.0.5')}`,
    },
    {
        n: 40,
        kind: 'اكتب الكود',
        prompt: `اطلب اسم مستخدم، شيل المسافات الزايدة ووحّد الحروف صغيرة، وبعدين قارنه بـ${ltr('admin')}.`,
    },
];

export const sectionLabels = [
    'القسم الأول · اختيار من متعدد · 10 درجات',
    'القسم الثاني · توقّع الناتج · 10 درجات',
    'القسم الثالث · صحّح الكود · 10 درجات',
    'القسم الرابع · اكتب الكود · 10 درجات',
];
