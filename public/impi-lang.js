// IMPI Induction Portal: Hindi and Arabic for the home page and the induction page.
// Each entry is  "English text": ["Hindi", "Arabic"].  To correct a translation,
// change only the Hindi or Arabic part. The English part must stay EXACTLY the
// same as the text on the page (or in Admin > Induction Content), otherwise that
// text is shown in English.
(function () {
'use strict';
var D = {
 "Verify Certificate": [
  "प्रमाणपत्र जाँचें",
  "التحقق من الشهادة"
 ],
 "OHSA & POPIA Compliant · Verified Certificates": [
  "OHSA और POPIA के अनुरूप · सत्यापित प्रमाणपत्र",
  "متوافق مع OHSA وPOPIA · شهادات موثقة"
 ],
 "IMPI Safety": [
  "IMPI सुरक्षा",
  "بوابة IMPI"
 ],
 "Induction Portal": [
  "इंडक्शन पोर्टल",
  "للتعريف بالسلامة"
 ],
 "Complete your mandatory safety induction and receive your verifiable certificate instantly.": [
  "अपना अनिवार्य सुरक्षा इंडक्शन पूरा करें और तुरंत अपना सत्यापित प्रमाणपत्र पाएँ।",
  "أكملوا التعريف الإلزامي بالسلامة واحصلوا على شهادتكم الموثقة فورًا."
 ],
 "Complete your safety induction before accessing the event.": [
  "इवेंट में प्रवेश से पहले अपना सुरक्षा इंडक्शन पूरा करें।",
  "أكملوا التعريف بالسلامة قبل دخول الفعالية."
 ],
 "Start Induction": [
  "इंडक्शन शुरू करें",
  "ابدأ التعريف"
 ],
 "Scroll": [
  "नीचे जाएँ",
  "مرّر للأسفل"
 ],
 "Duration": [
  "समय",
  "المدة"
 ],
 "10 – 15 min": [
  "10 – 15 मिनट",
  "10 – 15 دقيقة"
 ],
 "To complete": [
  "पूरा करने में",
  "للإكمال"
 ],
 "Topics": [
  "विषय",
  "المواضيع"
 ],
 "13 Safety Topics": [
  "13 सुरक्षा विषय",
  "13 موضوعًا للسلامة"
 ],
 "Safety & compliance": [
  "सुरक्षा और अनुपालन",
  "السلامة والامتثال"
 ],
 "Required": [
  "ज़रूरी",
  "المطلوب"
 ],
 "ID Number": [
  "पहचान संख्या",
  "رقم الهوية"
 ],
 "+ Company & email": [
  "+ कंपनी और ईमेल",
  "+ الشركة والبريد الإلكتروني"
 ],
 "You Receive": [
  "आपको मिलेगा",
  "ستحصل على"
 ],
 "Certificate": [
  "प्रमाणपत्र",
  "شهادة"
 ],
 "Instant download": [
  "तुरंत डाउनलोड",
  "تنزيل فوري"
 ],
 "Available Events": [
  "उपलब्ध इवेंट",
  "الفعاليات المتاحة"
 ],
 "Select Your Event": [
  "अपना इवेंट चुनें",
  "اختر فعاليتك"
 ],
 "Choose the event you are attending to begin your safety induction.": [
  "इंडक्शन शुरू करने के लिए वह इवेंट चुनें जिसमें आप शामिल हो रहे हैं।",
  "اختر الفعالية التي ستحضرها لبدء التعريف بالسلامة."
 ],
 "Safety Programme": [
  "सुरक्षा कार्यक्रम",
  "برنامج السلامة"
 ],
 "What You'll Learn": [
  "आप क्या सीखेंगे",
  "ماذا ستتعلم"
 ],
 "The induction covers 13 essential safety topics required for all contractors, exhibitors and suppliers on site.": [
  "इंडक्शन में 13 ज़रूरी सुरक्षा विषय हैं, जो साइट पर सभी ठेकेदारों, प्रदर्शकों और सप्लायरों के लिए अनिवार्य हैं।",
  "يغطي التعريف 13 موضوعًا أساسيًا للسلامة مطلوبًا من جميع المقاولين والعارضين والموردين في الموقع."
 ],
 "Safety Files & Documentation": [
  "सुरक्षा फाइलें और दस्तावेज़",
  "ملفات السلامة والوثائق"
 ],
 "Site Access & Accreditation": [
  "साइट प्रवेश और पहचान पत्र",
  "دخول الموقع والتصاريح"
 ],
 "Emergency Evacuation & Procedures": [
  "आपातकालीन निकासी और प्रक्रियाएँ",
  "الإخلاء وإجراءات الطوارئ"
 ],
 "Personal Protective Equipment (PPE)": [
  "व्यक्तिगत सुरक्षा उपकरण (PPE)",
  "معدات الوقاية الشخصية (PPE)"
 ],
 "Fire Safety": [
  "अग्नि सुरक्षा",
  "السلامة من الحرائق"
 ],
 "Working at Heights": [
  "ऊँचाई पर काम",
  "العمل على ارتفاعات"
 ],
 "Hazard Identification & Reporting": [
  "खतरे पहचानना और सूचना देना",
  "تحديد المخاطر والإبلاغ عنها"
 ],
 "Manual Handling & Ergonomics": [
  "हाथ से सामान उठाना और सही मुद्रा",
  "المناولة اليدوية ووضعية الجسم"
 ],
 "First Aid & Medical Emergencies": [
  "प्राथमिक चिकित्सा और मेडिकल इमरजेंसी",
  "الإسعافات الأولية والطوارئ الطبية"
 ],
 "Electrical Safety": [
  "बिजली सुरक्षा",
  "السلامة الكهربائية"
 ],
 "Housekeeping & Waste Management": [
  "साफ-सफाई और कचरा प्रबंधन",
  "النظافة وإدارة النفايات"
 ],
 "Hot Works & Cutting": [
  "हॉट वर्क और कटिंग",
  "الأعمال الساخنة والقطع"
 ],
 "Ladder Safety & Use": [
  "सीढ़ी का सुरक्षित इस्तेमाल",
  "سلامة السلالم واستخدامها"
 ],
 "© 2026 IMPI Safety Services International. All rights reserved.": [
  "© 2026 IMPI Safety Services International. सर्वाधिकार सुरक्षित।",
  "© 2026 IMPI Safety Services International. جميع الحقوق محفوظة."
 ],
 "Draft": [
  "ड्राफ्ट",
  "مسودة"
 ],
 "Active": [
  "चालू",
  "نشط"
 ],
 "Closed": [
  "बंद",
  "مغلق"
 ],
 "Download Manual": [
  "मैनुअल डाउनलोड करें",
  "تنزيل الدليل"
 ],
 "No active events at this time. Check back soon.": [
  "इस समय कोई इवेंट चालू नहीं है। कृपया बाद में देखें।",
  "لا توجد فعاليات نشطة حاليًا. يرجى المحاولة لاحقًا."
 ],
 "Events could not be loaded. Please refresh the page.": [
  "इवेंट लोड नहीं हो सके। कृपया पेज को रिफ्रेश करें।",
  "تعذر تحميل الفعاليات. يرجى تحديث الصفحة."
 ],
 "Forum IKTVA 2027": [
  "फोरम IKTVA 2027",
  "منتدى اكتفاء 2027"
 ],
 "Gala Dinner IKTVA 2027": [
  "गाला डिनर IKTVA 2027",
  "حفل عشاء اكتفاء 2027"
 ],
 "Dhahran Expo, Dammam": [
  "दहरान एक्सपो, दम्माम",
  "معارض الظهران، الدمام"
 ],
 "Ithra, Dhahran": [
  "इथरा, दहरान",
  "إثراء، الظهران"
 ],
 "Richard Attias and Associates Saudi Arabia (RA&A)": [
  "रिचर्ड एटियास एंड एसोसिएट्स सऊदी अरब (RA&A)",
  "ريتشارد أتياس وشركاؤه السعودية (RA&A)"
 ],
 "Safety Induction": [
  "सुरक्षा इंडक्शन",
  "التعريف بالسلامة"
 ],
 "Safety Induction Questionnaire": [
  "सुरक्षा इंडक्शन प्रश्नावली",
  "استبيان التعريف بالسلامة"
 ],
 "Change Event": [
  "इवेंट बदलें",
  "تغيير الفعالية"
 ],
 "EVENT": [
  "इवेंट",
  "الفعالية"
 ],
 "Venue": [
  "स्थल",
  "الموقع"
 ],
 "Event Dates": [
  "इवेंट की तारीखें",
  "تواريخ الفعالية"
 ],
 "Organiser": [
  "आयोजक",
  "المنظم"
 ],
 "No event selected": [
  "कोई इवेंट नहीं चुना गया",
  "لم يتم اختيار فعالية"
 ],
 "Back": [
  "वापस",
  "رجوع"
 ],
 "Home": [
  "होम",
  "الرئيسية"
 ],
 "Next": [
  "आगे",
  "التالي"
 ],
 "Choose Induction Type": [
  "इंडक्शन का प्रकार चुनें",
  "اختر نوع التعريف"
 ],
 "Are you completing this induction individually or on behalf of a team?": [
  "क्या आप यह इंडक्शन अकेले कर रहे हैं या किसी टीम की ओर से?",
  "هل تكمل هذا التعريف بمفردك أم نيابة عن فريق؟"
 ],
 "Individual": [
  "व्यक्तिगत",
  "فردي"
 ],
 "I am completing this for myself only": [
  "मैं यह केवल अपने लिए कर रहा/रही हूँ",
  "أكمله لنفسي فقط"
 ],
 "Group": [
  "समूह",
  "مجموعة"
 ],
 "I am completing on behalf of a team": [
  "मैं यह टीम की ओर से कर रहा/रही हूँ",
  "أكمله نيابة عن فريق"
 ],
 "Number of additional team members (not including yourself)": [
  "टीम के अन्य सदस्यों की संख्या (आपके अलावा)",
  "عدد أعضاء الفريق الإضافيين (من دونك)"
 ],
 "— Select size —": [
  "— संख्या चुनें —",
  "— اختر العدد —"
 ],
 "Personal Information": [
  "व्यक्तिगत जानकारी",
  "المعلومات الشخصية"
 ],
 "Please enter your details.": [
  "कृपया अपनी जानकारी भरें।",
  "يرجى إدخال بياناتك."
 ],
 "Privacy Notice": [
  "गोपनीयता सूचना",
  "إشعار الخصوصية"
 ],
 "Your personal information is collected for safety compliance purposes only. Your photo is used only to confirm your identity at the event, appears on your certificate, and is kept only for as long as needed for event safety and access control.": [
  "आपकी व्यक्तिगत जानकारी केवल सुरक्षा अनुपालन के लिए ली जाती है। आपकी फोटो केवल इवेंट में आपकी पहचान की पुष्टि के लिए इस्तेमाल होती है, आपके प्रमाणपत्र पर दिखती है, और केवल तब तक रखी जाती है जब तक इवेंट की सुरक्षा और प्रवेश नियंत्रण के लिए ज़रूरी हो।",
  "تُجمع معلوماتك الشخصية لأغراض الامتثال للسلامة فقط. تُستخدم صورتك فقط لتأكيد هويتك في الفعالية، وتظهر على شهادتك، ولا يُحتفظ بها إلا للمدة اللازمة لسلامة الفعالية والتحكم في الدخول."
 ],
 "Email Address": [
  "ईमेल पता",
  "البريد الإلكتروني"
 ],
 "Role at Event": [
  "इवेंट में भूमिका",
  "الدور في الفعالية"
 ],
 "Select your role...": [
  "अपनी भूमिका चुनें...",
  "اختر دورك..."
 ],
 "Worker": [
  "कर्मचारी",
  "عامل"
 ],
 "Contractor": [
  "ठेकेदार",
  "مقاول"
 ],
 "Visitor": [
  "आगंतुक",
  "زائر"
 ],
 "Supplier": [
  "सप्लायर",
  "مورد"
 ],
 "Artist / Performer": [
  "कलाकार",
  "فنان / مؤدٍّ"
 ],
 "Artist/Performer": [
  "कलाकार",
  "فنان / مؤدٍّ"
 ],
 "Official": [
  "अधिकारी",
  "مسؤول رسمي"
 ],
 "Media": [
  "मीडिया",
  "إعلام"
 ],
 "Other": [
  "अन्य",
  "أخرى"
 ],
 "First Name": [
  "पहला नाम",
  "الاسم الأول"
 ],
 "Surname": [
  "उपनाम",
  "اسم العائلة"
 ],
 "Your first name": [
  "आपका पहला नाम",
  "اسمك الأول"
 ],
 "Your surname": [
  "आपका उपनाम",
  "اسم عائلتك"
 ],
 "First name": [
  "पहला नाम",
  "الاسم الأول"
 ],
 "ID Type": [
  "पहचान पत्र का प्रकार",
  "نوع الهوية"
 ],
 "Select type...": [
  "प्रकार चुनें...",
  "اختر النوع..."
 ],
 "SA ID Number": [
  "दक्षिण अफ्रीकी ID नंबर",
  "رقم هوية جنوب أفريقيا"
 ],
 "SA ID": [
  "दक्षिण अफ्रीकी ID",
  "هوية جنوب أفريقيا"
 ],
 "Passport Number": [
  "पासपोर्ट नंबर",
  "رقم جواز السفر"
 ],
 "Passport": [
  "पासपोर्ट",
  "جواز سفر"
 ],
 "NIN (Nigeria)": [
  "NIN (नाइजीरिया)",
  "NIN (نيجيريا)"
 ],
 "National ID (Kenya)": [
  "राष्ट्रीय ID (केन्या)",
  "هوية وطنية (كينيا)"
 ],
 "Employee Number": [
  "कर्मचारी नंबर",
  "رقم الموظف"
 ],
 "Employee No": [
  "कर्मचारी नंबर",
  "رقم الموظف"
 ],
 "Enter your ID number": [
  "अपनी पहचान संख्या लिखें",
  "أدخل رقم هويتك"
 ],
 "ID number": [
  "पहचान संख्या",
  "رقم الهوية"
 ],
 "Phone Number": [
  "फोन नंबर",
  "رقم الهاتف"
 ],
 "e.g. 083 000 0000": [
  "जैसे 083 000 0000",
  "مثال: 083 000 0000"
 ],
 "Company Name": [
  "कंपनी का नाम",
  "اسم الشركة"
 ],
 "Your company": [
  "आपकी कंपनी",
  "شركتك"
 ],
 "Trade / Occupation": [
  "काम / पेशा",
  "المهنة"
 ],
 "Trade / occupation": [
  "काम / पेशा",
  "المهنة"
 ],
 "Trade": [
  "काम",
  "المهنة"
 ],
 "Role": [
  "भूमिका",
  "الدور"
 ],
 "Company": [
  "कंपनी",
  "الشركة"
 ],
 "e.g. Electrician": [
  "जैसे इलेक्ट्रीशियन",
  "مثال: كهربائي"
 ],
 "Photo of yourself (face clearly visible)": [
  "आपकी फोटो (चेहरा साफ दिखे)",
  "صورتك الشخصية (الوجه واضح)"
 ],
 "Take photo": [
  "फोटो लें",
  "التقاط صورة"
 ],
 "Retake photo": [
  "फिर से फोटो लें",
  "إعادة التقاط الصورة"
 ],
 "This photo appears on your certificate so marshals can confirm it is you.": [
  "यह फोटो आपके प्रमाणपत्र पर दिखेगी ताकि मार्शल आपकी पहचान कर सकें।",
  "تظهر هذه الصورة على شهادتك حتى يتمكن المشرفون من التأكد من هويتك."
 ],
 "Please take a photo of yourself": [
  "कृपया अपनी फोटो लें",
  "يرجى التقاط صورة لنفسك"
 ],
 "Could not use that photo. Please try again.": [
  "वह फोटो इस्तेमाल नहीं हो सकी। कृपया फिर कोशिश करें।",
  "تعذر استخدام هذه الصورة. يرجى المحاولة مرة أخرى."
 ],
 "Safety Induction Video": [
  "सुरक्षा इंडक्शन वीडियो",
  "فيديو التعريف بالسلامة"
 ],
 "Please watch the full video before continuing. The Next button unlocks when the video ends.": [
  "आगे बढ़ने से पहले पूरा वीडियो देखें। वीडियो खत्म होने पर \"आगे\" बटन चालू होगा।",
  "يرجى مشاهدة الفيديو كاملًا قبل المتابعة. يُفتح زر \"التالي\" عند انتهاء الفيديو."
 ],
 "The video could not be loaded. Please check your connection and try again.": [
  "वीडियो लोड नहीं हो सका। कृपया अपना इंटरनेट जाँचें और फिर कोशिश करें।",
  "تعذر تحميل الفيديو. يرجى التحقق من اتصالك والمحاولة مرة أخرى."
 ],
 "Try Again": [
  "फिर कोशिश करें",
  "حاول مرة أخرى"
 ],
 "Loading event details…": [
  "इवेंट की जानकारी लोड हो रही है…",
  "جارٍ تحميل تفاصيل الفعالية…"
 ],
 "Loading...": [
  "लोड हो रहा है...",
  "جارٍ التحميل..."
 ],
 "Info": [
  "शुरुआत",
  "البداية"
 ],
 "Details": [
  "जानकारी",
  "البيانات"
 ],
 "Legal": [
  "सहमति",
  "الإقرار"
 ],
 "Cert": [
  "प्रमाणपत्र",
  "الشهادة"
 ],
 "Legal Agreement": [
  "कानूनी सहमति",
  "الإقرار القانوني"
 ],
 "Please read and confirm each statement before generating your certificate.": [
  "प्रमाणपत्र बनाने से पहले हर कथन पढ़ें और पुष्टि करें।",
  "يرجى قراءة كل عبارة وتأكيدها قبل إصدار شهادتك."
 ],
 "I confirm all provided information is accurate and truthful.": [
  "मैं पुष्टि करता/करती हूँ कि दी गई सारी जानकारी सही और सच है।",
  "أؤكد أن جميع المعلومات المقدمة دقيقة وصحيحة."
 ],
 "I agree to comply with all safety rules and regulations at this event.": [
  "मैं इस इवेंट के सभी सुरक्षा नियमों का पालन करने के लिए सहमत हूँ।",
  "أوافق على الالتزام بجميع قواعد ولوائح السلامة في هذه الفعالية."
 ],
 "I understand that non-compliance may result in removal from the premises.": [
  "मैं समझता/समझती हूँ कि नियम न मानने पर मुझे परिसर से बाहर किया जा सकता है।",
  "أفهم أن عدم الالتزام قد يؤدي إلى إخراجي من الموقع."
 ],
 "I have read and understood all safety topics covered in this induction.": [
  "मैंने इस इंडक्शन के सभी सुरक्षा विषय पढ़ और समझ लिए हैं।",
  "لقد قرأت وفهمت جميع مواضيع السلامة الواردة في هذا التعريف."
 ],
 "I acknowledge that my certificate will be verified at the venue entrance.": [
  "मैं स्वीकार करता/करती हूँ कि प्रवेश द्वार पर मेरे प्रमाणपत्र की जाँच होगी।",
  "أقر بأنه سيتم التحقق من شهادتي عند مدخل الموقع."
 ],
 "Emergency Contacts": [
  "आपातकालीन संपर्क",
  "جهات اتصال الطوارئ"
 ],
 "Safety Manager": [
  "सेफ्टी मैनेजर",
  "مدير السلامة"
 ],
 "Security Manager": [
  "सिक्योरिटी मैनेजर",
  "مدير الأمن"
 ],
 "Ambulance / Emergency": [
  "एम्बुलेंस / आपातकाल",
  "الإسعاف / الطوارئ"
 ],
 "Contact the Safety Manager on site.": [
  "साइट पर सेफ्टी मैनेजर से संपर्क करें।",
  "تواصل مع مدير السلامة في الموقع."
 ],
 "Generate Certificate": [
  "प्रमाणपत्र बनाएँ",
  "إصدار الشهادة"
 ],
 "Generating certificate...": [
  "प्रमाणपत्र बन रहा है...",
  "جارٍ إصدار الشهادة..."
 ],
 "Starting...": [
  "शुरू हो रहा है...",
  "جارٍ البدء..."
 ],
 "Please keep this screen open and unlocked until every certificate has been generated.": [
  "जब तक सभी प्रमाणपत्र न बन जाएँ, कृपया यह स्क्रीन खुली रखें और फोन लॉक न करें।",
  "يرجى إبقاء هذه الشاشة مفتوحة وغير مقفلة حتى يتم إصدار جميع الشهادات."
 ],
 "Your Certificate": [
  "आपका प्रमाणपत्र",
  "شهادتك"
 ],
 "Present this at the venue entrance.": [
  "इसे प्रवेश द्वार पर दिखाएँ।",
  "أبرزها عند مدخل الموقع."
 ],
 "Official Document": [
  "आधिकारिक दस्तावेज़",
  "وثيقة رسمية"
 ],
 "Safety Induction Certificate": [
  "सुरक्षा इंडक्शन प्रमाणपत्र",
  "شهادة التعريف بالسلامة"
 ],
 "This certifies that": [
  "यह प्रमाणित करता है कि",
  "تشهد هذه الوثيقة بأن"
 ],
 "Has successfully completed the safety induction for": [
  "ने इस इवेंट का सुरक्षा इंडक्शन सफलतापूर्वक पूरा किया है",
  "قد أكمل بنجاح التعريف بالسلامة الخاص بـ"
 ],
 "Completed on": [
  "पूरा करने की तारीख",
  "تاريخ الإكمال"
 ],
 "Organised by": [
  "आयोजक",
  "تنظيم"
 ],
 "Verified & Active": [
  "सत्यापित और मान्य",
  "موثقة وسارية"
 ],
 "Certificate Code": [
  "प्रमाणपत्र कोड",
  "رمز الشهادة"
 ],
 "Issued by IMPI Safety Services International": [
  "IMPI Safety Services International द्वारा जारी",
  "صادرة عن IMPI Safety Services International"
 ],
 "Scan to Verify": [
  "जाँच के लिए स्कैन करें",
  "امسح للتحقق"
 ],
 "Copy Code": [
  "कोड कॉपी करें",
  "نسخ الرمز"
 ],
 "Share": [
  "साझा करें",
  "مشاركة"
 ],
 "Download Certificate": [
  "प्रमाणपत्र डाउनलोड करें",
  "تنزيل الشهادة"
 ],
 "Print": [
  "प्रिंट करें",
  "طباعة"
 ],
 "Print All": [
  "सभी प्रिंट करें",
  "طباعة الكل"
 ],
 "Download Pocket Card": [
  "पॉकेट कार्ड डाउनलोड करें",
  "تنزيل بطاقة الجيب"
 ],
 "Download All Certificates": [
  "सभी प्रमाणपत्र डाउनलोड करें",
  "تنزيل جميع الشهادات"
 ],
 "Download All Pocket Cards": [
  "सभी पॉकेट कार्ड डाउनलोड करें",
  "تنزيل جميع بطاقات الجيب"
 ],
 "Team Leader": [
  "टीम लीडर",
  "قائد الفريق"
 ],
 "Team Leader —": [
  "टीम लीडर —",
  "قائد الفريق —"
 ],
 "Duplicate Detected": [
  "पहले से दर्ज है",
  "تم اكتشاف تكرار"
 ],
 "Already Completed — Existing Code Below": [
  "पहले ही पूरा हो चुका है — कोड नीचे है",
  "مكتمل مسبقًا — الرمز الحالي أدناه"
 ],
 "Duplicate Registration Detected": [
  "यह रजिस्ट्रेशन पहले से मौजूद है",
  "تم اكتشاف تسجيل مكرر"
 ],
 "Notice": [
  "सूचना",
  "إشعار"
 ],
 "OK": [
  "ठीक है",
  "حسنًا"
 ],
 "Please select an induction type": [
  "कृपया इंडक्शन का प्रकार चुनें",
  "يرجى اختيار نوع التعريف"
 ],
 "Please select group size": [
  "कृपया समूह की संख्या चुनें",
  "يرجى اختيار عدد المجموعة"
 ],
 "Please select your Role": [
  "कृपया अपनी भूमिका चुनें",
  "يرجى اختيار دورك"
 ],
 "Please select your ID Type": [
  "कृपया पहचान पत्र का प्रकार चुनें",
  "يرجى اختيار نوع الهوية"
 ],
 "Copy failed": [
  "कॉपी नहीं हो सका",
  "فشل النسخ"
 ],
 "No certificate found": [
  "कोई प्रमाणपत्र नहीं मिला",
  "لم يتم العثور على شهادة"
 ],
 "No certificates found": [
  "कोई प्रमाणपत्र नहीं मिला",
  "لم يتم العثور على شهادات"
 ],
 "Preparing pocket card...": [
  "पॉकेट कार्ड तैयार हो रहा है...",
  "جارٍ تجهيز بطاقة الجيب..."
 ],
 "Preparing pocket cards...": [
  "पॉकेट कार्ड तैयार हो रहे हैं...",
  "جارٍ تجهيز بطاقات الجيب..."
 ],
 "Preparing download...": [
  "डाउनलोड तैयार हो रहा है...",
  "جارٍ تجهيز التنزيل..."
 ],
 "Correct answer": [
  "सही उत्तर",
  "الإجابة الصحيحة"
 ],
 "Incorrect answer": [
  "गलत उत्तर",
  "الإجابة الخاطئة"
 ],
 "IMPI Safety Induction Questionnaire": [
  "IMPI सुरक्षा इंडक्शन प्रश्नावली",
  "استبيان IMPI للتعريف بالسلامة"
 ],
 "IMPI Safety Induction Portal": [
  "IMPI सुरक्षा इंडक्शन पोर्टल",
  "بوابة IMPI للتعريف بالسلامة"
 ],
 "IKTVA 2027 Forum & Gala Dinner": [
  "IKTVA 2027 फोरम और गाला डिनर",
  "منتدى وحفل عشاء اكتفاء 2027"
 ],
 "Dhahran Expo & Ithra": [
  "दहरान एक्सपो और इथरा",
  "معارض الظهران وإثراء"
 ],
 "Dhahran Expo, Dammam & Ithra, Dhahran": [
  "दहरान एक्सपो, दम्माम और इथरा, दहरान",
  "معارض الظهران، الدمام وإثراء، الظهران"
 ],
 "Safety File & Accreditation": [
  "सेफ्टी फाइल और मान्यता",
  "ملف السلامة والاعتماد"
 ],
 "All contractors and service providers must have a valid safety file on site. Health & Safety representatives must be clearly identified and accessible at all times.": [
  "सभी ठेकेदारों और सेवा देने वालों के पास साइट पर मान्य सेफ्टी फाइल होनी चाहिए। स्वास्थ्य और सुरक्षा प्रतिनिधियों की पहचान साफ होनी चाहिए और उनसे हर समय संपर्क हो सके।",
  "يجب أن يكون لدى جميع المقاولين ومقدمي الخدمات ملف سلامة ساري المفعول في الموقع. يجب أن يكون ممثلو الصحة والسلامة معروفين بوضوح ويمكن الوصول إليهم في جميع الأوقات."
 ],
 "I understand and will ensure my safety file is on site.": [
  "मैं समझता/समझती हूँ और यह पक्का करूँगा/करूँगी कि मेरी सेफ्टी फाइल साइट पर हो।",
  "أفهم ذلك وسأتأكد من وجود ملف السلامة الخاص بي في الموقع."
 ],
 "I do not need a safety file for this event.": [
  "इस इवेंट के लिए मुझे सेफ्टी फाइल की ज़रूरत नहीं है।",
  "لا أحتاج إلى ملف سلامة لهذه الفعالية."
 ],
 "Appropriate PPE must be worn at all times in designated areas. Hard hats, reflective vests, safety boots and gloves are required in build-up and breakdown zones.": [
  "तय जगहों पर हर समय सही PPE पहनना ज़रूरी है। सेटअप और हटाने वाले क्षेत्रों में हार्ड हैट, चमकीली वेस्ट, सेफ्टी बूट और दस्ताने ज़रूरी हैं।",
  "يجب ارتداء معدات الوقاية الشخصية المناسبة في جميع الأوقات في المناطق المحددة. الخوذة والسترة العاكسة وحذاء السلامة والقفازات مطلوبة في مناطق التركيب والتفكيك."
 ],
 "I will wear the required PPE in all designated areas.": [
  "मैं सभी तय जगहों पर ज़रूरी PPE पहनूँगा/पहनूँगी।",
  "سأرتدي معدات الوقاية المطلوبة في جميع المناطق المحددة."
 ],
 "PPE is optional and only worn when I feel it is necessary.": [
  "PPE पहनना मेरी मर्ज़ी है, मैं इसे तभी पहनता/पहनती हूँ जब मुझे ज़रूरी लगे।",
  "معدات الوقاية اختيارية، وأرتديها فقط عندما أشعر أنها ضرورية."
 ],
 "Emergency Procedures & Exits": [
  "आपातकालीन प्रक्रिया और निकास द्वार",
  "إجراءات الطوارئ والمخارج"
 ],
 "Familiarise yourself with all emergency exits, assembly points and evacuation routes. In an emergency: stay calm, do not run, follow marshals' instructions and proceed to the nearest assembly point.": [
  "सभी आपातकालीन द्वार, असेंबली पॉइंट और निकलने के रास्ते जान लें। आपातकाल में: शांत रहें, दौड़ें नहीं, मार्शल के निर्देश मानें और सबसे नज़दीकी असेंबली पॉइंट पर जाएँ।",
  "تعرفوا على جميع مخارج الطوارئ ونقاط التجمع ومسارات الإخلاء. في حالة الطوارئ: حافظوا على هدوئكم، ولا تركضوا، واتبعوا تعليمات المشرفين، وتوجهوا إلى أقرب نقطة تجمع."
 ],
 "I know the emergency exits and will follow evacuation procedures.": [
  "मुझे आपातकालीन द्वार पता हैं और मैं बाहर निकलने की प्रक्रिया का पालन करूँगा/करूँगी।",
  "أعرف مخارج الطوارئ وسأتبع إجراءات الإخلاء."
 ],
 "I will decide my own exit route during an emergency.": [
  "आपातकाल में मैं अपना रास्ता खुद तय करूँगा/करूँगी।",
  "سأختار طريق خروجي بنفسي أثناء حالة الطوارئ."
 ],
 "No open flames or unauthorised heat sources are permitted. Know the location of fire extinguishers. Do not obstruct fire hose reels, extinguishers or fire exits at any time.": [
  "खुली आग या बिना अनुमति के गर्मी पैदा करने वाले उपकरण मना हैं। अग्निशामक यंत्रों की जगह जान लें। होज़ रील, अग्निशामक यंत्र या फायर एग्ज़िट कभी न रोकें।",
  "يُمنع اللهب المكشوف ومصادر الحرارة غير المصرح بها. اعرفوا أماكن طفايات الحريق. لا تسدوا بكرات خراطيم الحريق أو الطفايات أو مخارج الحريق في أي وقت."
 ],
 "I will not obstruct fire safety equipment and will follow fire procedures.": [
  "मैं आग बुझाने के उपकरण नहीं रोकूँगा/रोकूँगी और आग से जुड़ी प्रक्रिया का पालन करूँगा/करूँगी।",
  "لن أسد معدات السلامة من الحرائق وسأتبع إجراءات الحريق."
 ],
 "Fire safety equipment can be moved if it is in my way.": [
  "अगर आग बुझाने का उपकरण मेरे रास्ते में हो, तो उसे हटाया जा सकता है।",
  "يمكن نقل معدات السلامة من الحرائق إذا كانت تعيق طريقي."
 ],
 "Any work above 1.5 metres requires appropriate fall protection. Scaffolding and elevated platforms must be inspected before use. Never work at heights without an approved harness and anchor point.": [
  "1.5 मीटर से ऊपर के हर काम के लिए गिरने से बचाव के सही साधन ज़रूरी हैं। मचान और ऊँचे प्लेटफॉर्म की इस्तेमाल से पहले जाँच होनी चाहिए। स्वीकृत हार्नेस और एंकर पॉइंट के बिना कभी ऊँचाई पर काम न करें।",
  "أي عمل على ارتفاع يزيد على 1.5 متر يتطلب حماية مناسبة من السقوط. يجب فحص السقالات والمنصات المرتفعة قبل استخدامها. لا تعملوا أبدًا على ارتفاع دون حزام أمان معتمد ونقطة تثبيت."
 ],
 "I will use approved fall protection for any work above 1.5 metres.": [
  "1.5 मीटर से ऊपर के हर काम के लिए मैं गिरने से बचाव के स्वीकृत साधन इस्तेमाल करूँगा/करूँगी।",
  "سأستخدم وسائل حماية معتمدة من السقوط في أي عمل يزيد ارتفاعه على 1.5 متر."
 ],
 "I can use any available structure as a working platform.": [
  "मैं किसी भी उपलब्ध ढाँचे को काम करने के प्लेटफॉर्म की तरह इस्तेमाल कर सकता/सकती हूँ।",
  "يمكنني استخدام أي هيكل متاح كمنصة عمل."
 ],
 "Only qualified electricians may work on electrical installations. Do not overload power circuits. Report exposed wiring, damaged equipment or sparking immediately to the safety officer.": [
  "बिजली का काम केवल योग्य इलेक्ट्रीशियन ही कर सकते हैं। बिजली के सर्किट पर ज़्यादा लोड न डालें। खुले तार, खराब उपकरण या चिंगारी की सूचना तुरंत सेफ्टी ऑफिसर को दें।",
  "لا يجوز العمل على التركيبات الكهربائية إلا للكهربائيين المؤهلين. لا تحمّلوا الدوائر الكهربائية فوق طاقتها. أبلغوا مسؤول السلامة فورًا عن الأسلاك المكشوفة أو المعدات التالفة أو الشرر."
 ],
 "I will report any electrical hazards immediately and not attempt repairs myself.": [
  "मैं बिजली के हर खतरे की तुरंत सूचना दूँगा/दूँगी और खुद ठीक करने की कोशिश नहीं करूँगा/करूँगी।",
  "سأبلغ عن أي خطر كهربائي فورًا ولن أحاول إصلاحه بنفسي."
 ],
 "Minor electrical issues can be fixed by anyone on site.": [
  "बिजली की छोटी समस्याएँ साइट पर कोई भी ठीक कर सकता है।",
  "يمكن لأي شخص في الموقع إصلاح المشكلات الكهربائية البسيطة."
 ],
 "Maintain a clean and tidy workspace at all times. All waste must be correctly sorted and disposed of in designated areas. Passageways and emergency routes must remain clear at all times.": [
  "अपने काम की जगह हर समय साफ रखें। सारे कचरे को सही तरह से अलग करके तय जगहों पर डालें। गलियारे और आपातकालीन रास्ते हर समय खाली रहने चाहिए।",
  "حافظوا على نظافة مكان العمل وترتيبه في جميع الأوقات. يجب فرز جميع النفايات بشكل صحيح والتخلص منها في الأماكن المخصصة. يجب أن تبقى الممرات ومسارات الطوارئ خالية في جميع الأوقات."
 ],
 "I will keep my workspace clean and dispose of waste correctly.": [
  "मैं अपने काम की जगह साफ रखूँगा/रखूँगी और कचरा सही जगह डालूँगा/डालूँगी।",
  "سأحافظ على نظافة مكان عملي وأتخلص من النفايات بشكل صحيح."
 ],
 "Waste can be left on site for others to clear.": [
  "कचरा साइट पर छोड़ा जा सकता है ताकि दूसरे उसे साफ करें।",
  "يمكن ترك النفايات في الموقع ليزيلها الآخرون."
 ],
 "Use correct lifting techniques at all times. Bend your knees, keep your back straight and avoid twisting. Request assistance or use mechanical aids for loads exceeding 25kg.": [
  "सामान हमेशा सही तरीके से उठाएँ। घुटने मोड़ें, पीठ सीधी रखें और शरीर को न मरोड़ें। 25 किलो से ज़्यादा वज़न के लिए मदद माँगें या मशीनी साधन का इस्तेमाल करें।",
  "استخدموا طرق الرفع الصحيحة في جميع الأوقات. اثنوا الركبتين، وحافظوا على استقامة الظهر، وتجنبوا الالتفاف. اطلبوا المساعدة أو استخدموا وسائل ميكانيكية للأحمال التي تزيد على 25 كغ."
 ],
 "I will use correct lifting techniques and request help for heavy loads.": [
  "मैं सही तरीके से सामान उठाऊँगा/उठाऊँगी और भारी सामान के लिए मदद माँगूँगा/माँगूँगी।",
  "سأستخدم طرق الرفع الصحيحة وأطلب المساعدة في رفع الأحمال الثقيلة."
 ],
 "I can lift any load on my own regardless of weight.": [
  "मैं कितना भी भारी सामान अकेले उठा सकता/सकती हूँ।",
  "يمكنني رفع أي حمل بمفردي مهما كان وزنه."
 ],
 "All hazards must be reported immediately to the safety officer. Do not attempt to resolve a hazard yourself unless trained to do so. Use the hazard reporting system provided on site.": [
  "हर खतरे की सूचना तुरंत सेफ्टी ऑफिसर को दें। जब तक आप प्रशिक्षित न हों, तब तक खतरे को खुद ठीक करने की कोशिश न करें। साइट पर दी गई सूचना देने की व्यवस्था का इस्तेमाल करें।",
  "يجب إبلاغ مسؤول السلامة فورًا عن جميع المخاطر. لا تحاولوا إزالة الخطر بأنفسكم إلا إذا كنتم مدربين على ذلك. استخدموا نظام الإبلاغ عن المخاطر المتوفر في الموقع."
 ],
 "I will report all hazards immediately to the safety officer.": [
  "मैं हर खतरे की सूचना तुरंत सेफ्टी ऑफिसर को दूँगा/दूँगी।",
  "سأبلغ مسؤول السلامة فورًا عن جميع المخاطر."
 ],
 "I will only report hazards that I think are serious.": [
  "मैं केवल उन्हीं खतरों की सूचना दूँगा/दूँगी जो मुझे गंभीर लगें।",
  "سأبلغ فقط عن المخاطر التي أعتقد أنها خطيرة."
 ],
 "First aid kits and trained first aiders are located throughout the venue. In a medical emergency call the on-site medical team immediately. Do not move an injured person unless they are in immediate danger.": [
  "पूरे आयोजन स्थल पर फर्स्ट एड किट और प्रशिक्षित प्राथमिक चिकित्सा कर्मी मौजूद हैं। मेडिकल इमरजेंसी में तुरंत साइट की मेडिकल टीम को बुलाएँ। घायल व्यक्ति को न हिलाएँ, जब तक वह तत्काल खतरे में न हो।",
  "تتوفر حقائب الإسعافات الأولية والمسعفون المدربون في جميع أنحاء الموقع. في حالة الطوارئ الطبية، اتصلوا بالفريق الطبي في الموقع فورًا. لا تحركوا الشخص المصاب إلا إذا كان في خطر مباشر."
 ],
 "I know where the first aid stations are and will call for help in an emergency.": [
  "मुझे पता है कि प्राथमिक चिकित्सा केंद्र कहाँ हैं और आपातकाल में मैं मदद बुलाऊँगा/बुलाऊँगी।",
  "أعرف أماكن نقاط الإسعافات الأولية وسأطلب المساعدة في حالة الطوارئ."
 ],
 "I will handle medical emergencies myself without calling for help.": [
  "मैं मदद बुलाए बिना मेडिकल इमरजेंसी खुद संभालूँगा/संभालूँगी।",
  "سأتعامل مع الحالات الطبية الطارئة بنفسي دون طلب المساعدة."
 ],
 "All personnel must wear their accreditation badge visibly at all times. Access to restricted areas is permitted only with the correct accreditation. Tailgating through access points is strictly prohibited.": [
  "सभी कर्मचारियों को अपना पहचान बैज हमेशा ऐसे पहनना चाहिए कि दिखाई दे। प्रतिबंधित क्षेत्रों में केवल सही पहचान बैज के साथ ही जा सकते हैं। प्रवेश द्वार पर किसी के पीछे-पीछे अंदर जाना सख्त मना है।",
  "يجب على جميع العاملين ارتداء بطاقة التصريح في مكان ظاهر في جميع الأوقات. لا يُسمح بدخول المناطق المحظورة إلا بالتصريح الصحيح. يُمنع منعًا باتًا الدخول خلف شخص آخر عبر نقاط الدخول."
 ],
 "I will wear my accreditation badge visibly and only access permitted areas.": [
  "मैं अपना पहचान बैज दिखाई देने वाली जगह पर पहनूँगा/पहनूँगी और केवल अनुमति वाली जगहों पर जाऊँगा/जाऊँगी।",
  "سأرتدي بطاقة التصريح في مكان ظاهر ولن أدخل إلا المناطق المسموح بها."
 ],
 "I can access any area on site if I am with someone who has access.": [
  "अगर मैं किसी ऐसे व्यक्ति के साथ हूँ जिसे अनुमति है, तो मैं साइट पर कहीं भी जा सकता/सकती हूँ।",
  "يمكنني دخول أي منطقة في الموقع إذا كنت مع شخص لديه تصريح."
 ],
 "Hot works must take place in the designated hot works area outside the halls. Hot works are only permitted inside the halls where a Hot Work Permit has been obtained from the Safety Manager in advance. Wherever hot work is authorised inside a hall, a trained fire watcher must be stationed in the area for the full duration of the work and for a minimum of 30 minutes after completion, and all flammable materials must be removed or shielded from the area first.": [
  "हॉट वर्क हॉल के बाहर तय की गई हॉट वर्क की जगह पर ही होना चाहिए। हॉल के अंदर हॉट वर्क की अनुमति तभी है जब सेफ्टी मैनेजर से पहले से हॉट वर्क परमिट लिया गया हो। जहाँ भी हॉल के अंदर हॉट वर्क की अनुमति हो, वहाँ पूरे काम के दौरान और काम खत्म होने के बाद कम से कम 30 मिनट तक एक प्रशिक्षित फायर वॉचर मौजूद रहना चाहिए, और आग पकड़ने वाली सारी चीज़ें पहले हटा दी जाएँ या ढक दी जाएँ।",
  "يجب تنفيذ الأعمال الساخنة في المنطقة المخصصة لها خارج القاعات. لا يُسمح بالأعمال الساخنة داخل القاعات إلا بعد الحصول مسبقًا على تصريح أعمال ساخنة من مدير السلامة. عند التصريح بأعمال ساخنة داخل القاعة، يجب أن يوجد مراقب حريق مدرب في المنطقة طوال مدة العمل ولمدة 30 دقيقة على الأقل بعد انتهائه، ويجب أولًا إزالة جميع المواد القابلة للاشتعال من المنطقة أو تغطيتها."
 ],
 "I will obtain a hot works permit and maintain a fire watch during all hot works.": [
  "मैं हॉट वर्क परमिट लूँगा/लूँगी और पूरे हॉट वर्क के दौरान आग की निगरानी रखूँगा/रखूँगी।",
  "سأحصل على تصريح أعمال ساخنة وأوفر مراقبة للحريق أثناء جميع الأعمال الساخنة."
 ],
 "Hot works can be carried out without a permit if done quickly.": [
  "अगर जल्दी किया जाए, तो हॉट वर्क बिना परमिट के किया जा सकता है।",
  "يمكن تنفيذ الأعمال الساخنة دون تصريح إذا تمت بسرعة."
 ],
 "Only use ladders that are in good condition and rated for the load. Ladders must be secured at the top or held at the base by a second person. Never overreach — move the ladder instead.": [
  "केवल वही सीढ़ी इस्तेमाल करें जो अच्छी हालत में हो और उतना वज़न सह सके। सीढ़ी ऊपर से बँधी हो या कोई दूसरा व्यक्ति उसे नीचे से पकड़े। कभी हद से ज़्यादा न झुकें, इसके बजाय सीढ़ी को खिसकाएँ।",
  "استخدموا فقط السلالم التي بحالة جيدة والمناسبة للحمل. يجب تثبيت السلم من الأعلى أو أن يمسكه شخص آخر من الأسفل. لا تمدوا أجسامكم أبدًا أكثر من اللازم، بل حركوا السلم."
 ],
 "I will inspect ladders before use and ensure they are secured at all times.": [
  "मैं इस्तेमाल से पहले सीढ़ी की जाँच करूँगा/करूँगी और पक्का करूँगा/करूँगी कि वह हर समय सुरक्षित रूप से टिकी हो।",
  "سأفحص السلالم قبل استخدامها وأتأكد من تثبيتها في جميع الأوقات."
 ],
 "I can use any ladder on site without inspecting it first.": [
  "मैं साइट पर कोई भी सीढ़ी बिना जाँचे इस्तेमाल कर सकता/सकती हूँ।",
  "يمكنني استخدام أي سلم في الموقع دون فحصه أولًا."
 ],
 "Welcome and Your Role": [
  "स्वागत और आपकी भूमिका",
  "الترحيب ودوركم"
 ],
 "This Emergency Protocol Induction prepares you to act correctly in an emergency at Forum IKTVA 2027 (Dhahran Expo) and the IKTVA Gala Dinner (Ithra). Emergency decisions are made by Aramco event command (Gold Command) and the Saudi authorities, not by RA&A staff. Your part is simple: know the alerts, know your exits and assembly point, follow instructions, look after your buddy and report concerns. IMPI RMS disaster management specialists are on site to support the response.": [
  "यह आपातकालीन प्रोटोकॉल इंडक्शन आपको फोरम IKTVA 2027 (दहरान एक्सपो) और IKTVA गाला डिनर (इथरा) में आपातकाल के समय सही कदम उठाने के लिए तैयार करता है। आपातकालीन फैसले अरामको इवेंट कमांड (गोल्ड कमांड) और सऊदी अधिकारी लेते हैं, RA&A स्टाफ नहीं। आपका काम सरल है: अलर्ट जानें, अपने निकास द्वार और असेंबली पॉइंट जानें, निर्देशों का पालन करें, अपने साथी का ध्यान रखें और चिंता की बात की सूचना दें। IMPI RMS के आपदा प्रबंधन विशेषज्ञ सहायता के लिए साइट पर मौजूद हैं।",
  "يعدّكم هذا التعريف ببروتوكول الطوارئ للتصرف الصحيح في حالات الطوارئ في منتدى اكتفاء 2027 (معارض الظهران) وحفل عشاء اكتفاء (إثراء). تتخذ قرارات الطوارئ قيادة الفعالية في أرامكو (القيادة الذهبية) والسلطات السعودية، وليس موظفو RA&A. دوركم بسيط: اعرفوا التنبيهات، واعرفوا المخارج ونقطة التجمع، واتبعوا التعليمات، واهتموا بزميلكم المرافق، وأبلغوا عما يثير قلقكم. يوجد متخصصو إدارة الكوارث من IMPI RMS في الموقع لدعم الاستجابة."
 ],
 "I will follow the instructions of event command, security staff and wardens, and I understand that I must complete this induction before I start work.": [
  "मैं इवेंट कमांड, सुरक्षा कर्मचारियों और वार्डन के निर्देशों का पालन करूँगा/करूँगी, और मैं समझता/समझती हूँ कि काम शुरू करने से पहले मुझे यह इंडक्शन पूरा करना ज़रूरी है।",
  "سأتبع تعليمات قيادة الفعالية وموظفي الأمن ومشرفي السلامة، وأفهم أنه يجب عليّ إكمال هذا التعريف قبل بدء العمل."
 ],
 "I can decide for myself when to evacuate or when to go back in, because I know the site better than the safety staff.": [
  "मैं खुद तय कर सकता/सकती हूँ कि कब बाहर निकलना है या कब वापस अंदर जाना है, क्योंकि मैं साइट को सुरक्षा स्टाफ से बेहतर जानता/जानती हूँ।",
  "يمكنني أن أقرر بنفسي متى أخلي المكان أو متى أعود إليه، لأنني أعرف الموقع أفضل من موظفي السلامة."
 ],
 "Know Your Venue": [
  "अपने आयोजन स्थल को जानें",
  "اعرفوا الموقع"
 ],
 "Forum IKTVA 2027 is at Dhahran Expo, Dammam: Halls H1 to H6, the Industrial Core tent, the warehouses and workshop, and the technical compound. The Gala Dinner is at Ithra, Dhahran, which is a separate venue with its own alarm signals, exits and assembly points. On your first day, find your nearest two exits and your assembly point. At Ithra, follow the directions of the Ithra venue operator and Aramco event command.": [
  "फोरम IKTVA 2027 दहरान एक्सपो, दम्माम में है: हॉल H1 से H6, इंडस्ट्रियल कोर टेंट, गोदाम और वर्कशॉप, और टेक्निकल कंपाउंड। गाला डिनर इथरा, दहरान में है, जो एक अलग स्थल है और जिसके अपने अलार्म संकेत, निकास द्वार और असेंबली पॉइंट हैं। पहले दिन अपने दो सबसे नज़दीकी निकास द्वार और अपना असेंबली पॉइंट ढूँढें। इथरा में, इथरा के संचालक और अरामको इवेंट कमांड के निर्देशों का पालन करें।",
  "يقام منتدى اكتفاء 2027 في معارض الظهران بالدمام: القاعات من H1 إلى H6، وخيمة إندستريال كور، والمستودعات والورشة، والمجمع الفني. ويقام حفل العشاء في إثراء بالظهران، وهو موقع منفصل له إشارات إنذار ومخارج ونقاط تجمع خاصة به. في يومكم الأول، حددوا أقرب مخرجين إليكم ونقطة التجمع الخاصة بكم. في إثراء، اتبعوا تعليمات مشغل موقع إثراء وقيادة الفعالية في أرامكو."
 ],
 "On my first day I will find my nearest two exits and my assembly point, and at Ithra I will follow the venue operator's directions.": [
  "पहले दिन मैं अपने दो सबसे नज़दीकी निकास द्वार और अपना असेंबली पॉइंट ढूँढूँगा/ढूँढूँगी, और इथरा में वहाँ के संचालक के निर्देशों का पालन करूँगा/करूँगी।",
  "في يومي الأول سأحدد أقرب مخرجين إليّ ونقطة التجمع الخاصة بي، وفي إثراء سأتبع تعليمات مشغل الموقع."
 ],
 "Ithra works exactly like Dhahran Expo, so I do not need to learn its exits or assembly points.": [
  "इथरा बिल्कुल दहरान एक्सपो जैसा ही है, इसलिए मुझे उसके निकास द्वार या असेंबली पॉइंट जानने की ज़रूरत नहीं है।",
  "إثراء مثل معارض الظهران تمامًا، لذلك لا أحتاج إلى معرفة مخارجه أو نقاط التجمع فيه."
 ],
 "Alert Levels": [
  "अलर्ट के स्तर",
  "مستويات التنبيه"
 ],
 "The event uses colour alert levels declared by Gold Command: 1 GREEN (no credible threat), 2 BLUE (heightened awareness), 3 YELLOW (credible warning), 4 ORANGE (imminent threat, prepare protective action), 5 RED (ongoing incident, immediate life-safety action). GREY means status unknown. RA&A staff alerts use four levels: L1 Information, L2 Caution, L3 Action, L4 Emergency. If Gold declares 4 ORANGE with protective action, or 5 RED, RA&A issues L4 at once. Important: Alerts always state the level in words. Colour is never the only signal.": [
  "इवेंट में गोल्ड कमांड द्वारा घोषित रंगों वाले अलर्ट स्तर इस्तेमाल होते हैं: 1 हरा (कोई विश्वसनीय खतरा नहीं), 2 नीला (अधिक सतर्कता), 3 पीला (विश्वसनीय चेतावनी), 4 नारंगी (खतरा बहुत निकट, सुरक्षा कार्रवाई की तैयारी करें), 5 लाल (घटना जारी है, जान बचाने की तुरंत कार्रवाई)। ग्रे का मतलब है कि स्थिति अज्ञात है। RA&A स्टाफ अलर्ट के चार स्तर हैं: L1 सूचना, L2 सावधानी, L3 कार्रवाई, L4 आपातकाल। अगर गोल्ड कमांड सुरक्षा कार्रवाई के साथ 4 नारंगी, या 5 लाल घोषित करे, तो RA&A तुरंत L4 जारी करता है। महत्वपूर्ण: अलर्ट में स्तर हमेशा शब्दों में बताया जाता है। केवल रंग ही संकेत नहीं होता।",
  "تستخدم الفعالية مستويات تنبيه بالألوان تعلنها القيادة الذهبية: 1 أخضر (لا يوجد تهديد موثوق)، 2 أزرق (يقظة أعلى)، 3 أصفر (تحذير موثوق)، 4 برتقالي (تهديد وشيك، استعدوا للإجراء الوقائي)، 5 أحمر (حادث جارٍ، إجراء فوري لإنقاذ الأرواح). الرمادي يعني أن الوضع غير معروف. تنبيهات موظفي RA&A لها أربعة مستويات: L1 معلومات، L2 حذر، L3 تحرك، L4 طوارئ. إذا أعلنت القيادة الذهبية المستوى 4 برتقالي مع إجراء وقائي، أو المستوى 5 أحمر، تصدر RA&A تنبيه L4 فورًا. مهم: تذكر التنبيهات المستوى بالكلمات دائمًا. اللون ليس الإشارة الوحيدة أبدًا."
 ],
 "L4 means follow the authorised emergency directions immediately. I do not wait for anything else to be confirmed.": [
  "L4 का मतलब है कि अधिकृत आपातकालीन निर्देशों का तुरंत पालन करना है। मैं किसी और पुष्टि का इंतज़ार नहीं करूँगा/करूँगी।",
  "تنبيه L4 يعني اتباع توجيهات الطوارئ المعتمدة فورًا. لا أنتظر تأكيد أي شيء آخر."
 ],
 "I should wait until my supervisor confirms an L4 alert before I act on a shelter or evacuation instruction.": [
  "शरण लेने या बाहर निकलने के निर्देश पर अमल करने से पहले मुझे इंतज़ार करना चाहिए कि मेरा सुपरवाइज़र L4 अलर्ट की पुष्टि करे।",
  "يجب أن أنتظر حتى يؤكد مشرفي تنبيه L4 قبل أن أنفذ تعليمات الاحتماء أو الإخلاء."
 ],
 "When You Hear the Alarm: Shelter or Evacuate?": [
  "जब आप अलार्म सुनें: अंदर शरण लें या बाहर निकलें?",
  "عند سماع الإنذار: احتماء أم إخلاء؟"
 ],
 "Any emergency announcement will tell you whether to SHELTER or to EVACUATE. Do exactly what it says. Whatever the announcement: stay calm, do not stop to collect belongings, follow wardens, ushers and security, and wait for the \"All Clear\". For a missile, drone, air attack or external attack, the default is SHELTER IN PLACE, not going outside, unless Gold Command, Civil Defence or the Ministry of Interior instruct otherwise. Important: Going into open areas during an aerial threat can be more dangerous than staying inside a solid building.": [
  "हर आपातकालीन घोषणा में बताया जाएगा कि अंदर शरण लेनी है या बाहर निकलना है। ठीक वही करें जो कहा जाए। घोषणा कोई भी हो: शांत रहें, सामान लेने के लिए न रुकें, वार्डन, अशर और सुरक्षा कर्मचारियों के निर्देश मानें, और खतरा टलने की आधिकारिक घोषणा का इंतज़ार करें। मिसाइल, ड्रोन, हवाई हमले या बाहरी हमले में नियम है अंदर शरण लेना, बाहर जाना नहीं, जब तक गोल्ड कमांड, सिविल डिफेंस या गृह मंत्रालय कुछ और निर्देश न दें। महत्वपूर्ण: हवाई खतरे के समय खुली जगह में जाना, पक्की इमारत के अंदर रहने से ज़्यादा खतरनाक हो सकता है।",
  "سيخبركم أي إعلان طوارئ هل يجب الاحتماء في الداخل أم الإخلاء إلى الخارج. افعلوا ما يقوله تمامًا. مهما كان الإعلان: حافظوا على هدوئكم، ولا تتوقفوا لأخذ أغراضكم، واتبعوا مشرفي السلامة والمرشدين والأمن، وانتظروا الإعلان الرسمي عن زوال الخطر. عند وقوع هجوم صاروخي أو جوي أو بطائرة مسيرة أو هجوم خارجي، القاعدة هي الاحتماء في الداخل وعدم الخروج، ما لم تصدر القيادة الذهبية أو الدفاع المدني أو وزارة الداخلية تعليمات أخرى. مهم: الخروج إلى المناطق المفتوحة أثناء تهديد جوي قد يكون أخطر من البقاء داخل مبنى صلب."
 ],
 "I listen to the announcement, stay calm, leave my belongings and do exactly what it says, whether that is shelter or evacuate.": [
  "मैं घोषणा सुनता/सुनती हूँ, शांत रहता/रहती हूँ, अपना सामान छोड़ देता/देती हूँ और ठीक वही करता/करती हूँ जो कहा जाए, चाहे अंदर शरण लेना हो या बाहर निकलना।",
  "أستمع إلى الإعلان، وأحافظ على هدوئي، وأترك أغراضي، وأفعل ما يقوله تمامًا، سواء كان احتماءً أو إخلاءً."
 ],
 "I always run outside to the assembly point as soon as I hear any alarm.": [
  "कोई भी अलार्म सुनते ही मैं हमेशा दौड़कर बाहर असेंबली पॉइंट पर चला जाता/चली जाती हूँ।",
  "أركض دائمًا إلى الخارج نحو نقطة التجمع فور سماع أي إنذار."
 ],
 "Shelter in Place": [
  "अंदर शरण लें",
  "الاحتماء في الداخل"
 ],
 "Move at once to the nearest protected internal area, away from windows, glazed lobbies, atria, courtyards and roofs. Close doors. Support colleagues who need help and stay quiet and listen for instructions. Remain inside until Gold Command or the authorities give the All Clear. The Industrial Core tent is NOT a shelter: move into H3 or H5 through the tunnels, or the nearest solid hall. Glazed lobbies: move into H4 or H6. Outdoor areas: move into the nearest solid hall. Important: Do not leave the building until the all clear is given.": [
  "तुरंत सबसे नज़दीकी सुरक्षित अंदरूनी जगह पर जाएँ, जो खिड़कियों, काँच की लॉबी, खुले आँगन और छतों से दूर हो। दरवाज़े बंद करें। जिन साथियों को मदद चाहिए उनकी मदद करें, शांत रहें और निर्देश सुनें। जब तक गोल्ड कमांड या अधिकारी खतरा टलने की घोषणा न करें, तब तक अंदर रहें। इंडस्ट्रियल कोर टेंट शरण लेने की जगह नहीं है: सुरंगनुमा रास्तों से H3 या H5 में जाएँ, या सबसे नज़दीकी पक्के हॉल में जाएँ। काँच की लॉबी से: H4 या H6 में जाएँ। बाहर की जगहों से: सबसे नज़दीकी पक्के हॉल में जाएँ। महत्वपूर्ण: खतरा टलने की घोषणा होने तक इमारत से बाहर न जाएँ।",
  "انتقلوا فورًا إلى أقرب منطقة داخلية محمية، بعيدًا عن النوافذ والردهات الزجاجية والساحات المفتوحة والأسطح. أغلقوا الأبواب. ساعدوا الزملاء الذين يحتاجون إلى المساعدة، والتزموا الهدوء واستمعوا إلى التعليمات. ابقوا في الداخل حتى تعلن القيادة الذهبية أو السلطات زوال الخطر. خيمة إندستريال كور ليست ملجأ: انتقلوا إلى القاعة H3 أو H5 عبر الأنفاق، أو إلى أقرب قاعة صلبة البناء. من الردهات الزجاجية: انتقلوا إلى H4 أو H6. من المناطق الخارجية: انتقلوا إلى أقرب قاعة صلبة البناء. مهم: لا تغادروا المبنى حتى يُعلن زوال الخطر."
 ],
 "I move immediately into a protected internal area away from glass and stay there until the all clear.": [
  "मैं तुरंत काँच से दूर किसी सुरक्षित अंदरूनी जगह पर जाता/जाती हूँ और खतरा टलने की घोषणा होने तक वहीं रहता/रहती हूँ।",
  "أنتقل فورًا إلى منطقة داخلية محمية بعيدًا عن الزجاج وأبقى فيها حتى يُعلن زوال الخطر."
 ],
 "I step outside to see what is happening, or to film it, before I decide what to do.": [
  "क्या करना है यह तय करने से पहले मैं बाहर जाकर देखता/देखती हूँ कि क्या हो रहा है, या उसका वीडियो बनाता/बनाती हूँ।",
  "أخرج لأرى ما يحدث، أو لأصوره، قبل أن أقرر ماذا أفعل."
 ],
 "Evacuation": [
  "बाहर निकलना",
  "الإخلاء"
 ],
 "If the announcement is to evacuate: use the nearest safe, marked exit and follow ushers and security. Do not use lifts. Do not collect belongings. Do not run. Go to your assigned assembly point, not to your car. Do not go through or beside the technical compound with the generators and fuel tanks. Keep the technical (emergency) road clear for emergency vehicles. Do not re-enter until the All Clear is given.": [
  "अगर घोषणा बाहर निकलने की है: सबसे नज़दीकी सुरक्षित और चिह्नित निकास द्वार से निकलें और अशर व सुरक्षा कर्मचारियों के निर्देश मानें। लिफ्ट का इस्तेमाल न करें। सामान लेने न जाएँ। दौड़ें नहीं। अपने तय असेंबली पॉइंट पर जाएँ, अपनी गाड़ी के पास नहीं। जनरेटर और ईंधन टैंक वाले टेक्निकल कंपाउंड के अंदर से या उसके पास से न जाएँ। आपातकालीन वाहनों के लिए टेक्निकल (आपातकालीन) रोड खाली रखें। खतरा टलने की घोषणा होने तक वापस अंदर न जाएँ।",
  "إذا كان الإعلان هو الإخلاء: استخدموا أقرب مخرج آمن عليه علامة، واتبعوا المرشدين والأمن. لا تستخدموا المصاعد. لا تأخذوا أغراضكم. لا تركضوا. اذهبوا إلى نقطة التجمع المخصصة لكم، وليس إلى سيارتكم. لا تمروا عبر المجمع الفني الذي يضم المولدات وخزانات الوقود أو بجانبه. أبقوا الطريق الفني (طريق الطوارئ) خاليًا لمركبات الطوارئ. لا تعودوا إلى الداخل حتى يُعلن زوال الخطر."
 ],
 "I leave my belongings, use the nearest safe marked exit away from the technical compound, go to my assembly point and wait for the all clear.": [
  "मैं अपना सामान छोड़ता/छोड़ती हूँ, टेक्निकल कंपाउंड से दूर सबसे नज़दीकी सुरक्षित चिह्नित निकास द्वार से निकलता/निकलती हूँ, अपने असेंबली पॉइंट पर जाता/जाती हूँ और खतरा टलने की घोषणा का इंतज़ार करता/करती हूँ।",
  "أترك أغراضي، وأستخدم أقرب مخرج آمن عليه علامة بعيدًا عن المجمع الفني، وأذهب إلى نقطة التجمع وأنتظر إعلان زوال الخطر."
 ],
 "I go back for my phone and laptop first, then leave by the exit closest to my stand, even if it leads past the generators.": [
  "मैं पहले अपना फोन और लैपटॉप लेने वापस जाता/जाती हूँ, फिर अपने स्टैंड के सबसे पास वाले द्वार से निकलता/निकलती हूँ, चाहे वह जनरेटर के पास से ही क्यों न जाता हो।",
  "أعود أولًا لأخذ هاتفي وحاسوبي المحمول، ثم أخرج من المخرج الأقرب إلى جناحي، حتى لو كان يمر بجانب المولدات."
 ],
 "Fire and Smoke": [
  "आग और धुआँ",
  "الحريق والدخان"
 ],
 "If you see fire or smoke: raise the alarm at once by activating the nearest break-glass point or alerting a marshal, and tell the Event Control Centre (ECC). Move away from danger and close doors behind you where it is safe. Only use an extinguisher if you are trained, the fire is small and your escape route is clear. The Industrial Core tent has a high fire load: leave quickly. No smoking and no open flames. Never block exits, extinguishers or escape routes. Do not re-enter until Civil Defence and Gold Command clear the area.": [
  "अगर आपको आग या धुआँ दिखे: सबसे नज़दीकी ब्रेक ग्लास अलार्म दबाकर या किसी मार्शल को बताकर तुरंत अलार्म दें, और इवेंट कंट्रोल सेंटर (ECC) को बताएँ। खतरे से दूर जाएँ और जहाँ सुरक्षित हो वहाँ अपने पीछे दरवाज़े बंद करें। अग्निशामक यंत्र का इस्तेमाल केवल तभी करें जब आप प्रशिक्षित हों, आग छोटी हो और आपके निकलने का रास्ता साफ हो। इंडस्ट्रियल कोर टेंट में आग तेज़ी से फैल सकती है: वहाँ से जल्दी निकलें। धूम्रपान और खुली आग मना है। निकास द्वार, अग्निशामक यंत्र या निकलने के रास्ते कभी न रोकें। जब तक सिविल डिफेंस और गोल्ड कमांड जगह को सुरक्षित न कहें, तब तक वापस अंदर न जाएँ।",
  "إذا رأيتم حريقًا أو دخانًا: أطلقوا الإنذار فورًا باستخدام أقرب جهاز إنذار بكسر الزجاج أو بإبلاغ أحد المشرفين، وأخبروا مركز التحكم في الفعالية (ECC). ابتعدوا عن الخطر وأغلقوا الأبواب خلفكم حيث يكون ذلك آمنًا. لا تستخدموا طفاية الحريق إلا إذا كنتم مدربين، وكان الحريق صغيرًا، وكان طريق خروجكم خاليًا. قد تحترق خيمة إندستريال كور بسرعة: غادروها بسرعة. يمنع التدخين واللهب المكشوف. لا تسدوا أبدًا المخارج أو طفايات الحريق أو مسارات الهروب. لا تعودوا إلى الداخل حتى يعلن الدفاع المدني والقيادة الذهبية أن المنطقة آمنة."
 ],
 "I raise the alarm immediately, warn others, and only use an extinguisher if I am trained, the fire is small and my escape route is clear.": [
  "मैं तुरंत अलार्म देता/देती हूँ, दूसरों को सावधान करता/करती हूँ, और अग्निशामक यंत्र का इस्तेमाल केवल तभी करता/करती हूँ जब मैं प्रशिक्षित हूँ, आग छोटी हो और मेरे निकलने का रास्ता साफ हो।",
  "أطلق الإنذار فورًا، وأحذر الآخرين، ولا أستخدم طفاية الحريق إلا إذا كنت مدربًا، وكان الحريق صغيرًا، وكان طريق خروجي خاليًا."
 ],
 "I try to put the fire out myself first and raise the alarm afterwards, because acting quickly is the most important thing.": [
  "मैं पहले खुद आग बुझाने की कोशिश करता/करती हूँ और अलार्म बाद में देता/देती हूँ, क्योंकि जल्दी कदम उठाना सबसे ज़रूरी है।",
  "أحاول إطفاء الحريق بنفسي أولًا ثم أطلق الإنذار بعد ذلك، لأن التصرف السريع هو الأهم."
 ],
 "Suspicious Items and Bomb Threats": [
  "संदिग्ध वस्तु और बम की धमकी",
  "الأجسام المشبوهة والتهديد بالقنابل"
 ],
 "If you see an unattended bag, package or item that does not belong: do NOT touch it, move it or open it. Move away, warn people quietly, keep others back and report it to security or the ECC at once, giving the exact location. Do not use radios or phones close to the item. If you receive a bomb threat call: stay calm, keep the caller talking, write down their exact words, voice, background noise and the time, and notify the ECC immediately. Follow the instructions of security and command. Only Gold Command can activate the reserve assembly point. Important: Never touch, move or open a suspicious item.": [
  "अगर आपको कोई लावारिस बैग, पैकेट या ऐसी वस्तु दिखे जो वहाँ की नहीं है: उसे न छुएँ, न हिलाएँ और न खोलें। वहाँ से दूर जाएँ, लोगों को शांति से सावधान करें, दूसरों को दूर रखें और तुरंत सुरक्षा कर्मचारियों या ECC को सही जगह बताते हुए सूचना दें। उस वस्तु के पास रेडियो या फोन का इस्तेमाल न करें। अगर आपको बम की धमकी का फोन आए: शांत रहें, फोन करने वाले को बातों में लगाए रखें, उसके ठीक वही शब्द, उसकी आवाज़, पीछे की आवाज़ें और समय लिखें, और तुरंत ECC को सूचना दें। सुरक्षा कर्मचारियों और कमांड के निर्देशों का पालन करें। रिज़र्व असेंबली पॉइंट केवल गोल्ड कमांड ही शुरू कर सकती है। महत्वपूर्ण: संदिग्ध वस्तु को कभी न छुएँ, न हिलाएँ और न खोलें।",
  "إذا رأيتم حقيبة أو طردًا أو أي شيء متروك وليس في مكانه الطبيعي: لا تلمسوه ولا تحركوه ولا تفتحوه. ابتعدوا، وحذروا الناس بهدوء، وأبعدوا الآخرين، وأبلغوا الأمن أو مركز التحكم (ECC) فورًا مع تحديد المكان بالضبط. لا تستخدموا أجهزة اللاسلكي أو الهواتف بالقرب من هذا الشيء. إذا تلقيتم مكالمة تهديد بقنبلة: حافظوا على هدوئكم، واجعلوا المتصل يستمر في الكلام، واكتبوا كلماته بالضبط وصفات صوته والأصوات في الخلفية والوقت، وأبلغوا مركز التحكم فورًا. اتبعوا تعليمات الأمن والقيادة. القيادة الذهبية وحدها يمكنها تفعيل نقطة التجمع الاحتياطية. مهم: لا تلمسوا أبدًا جسمًا مشبوهًا ولا تحركوه ولا تفتحوه."
 ],
 "I do not touch it, I move away, keep others back and report the exact location to security or the ECC straight away.": [
  "मैं उसे नहीं छूता/छूती, वहाँ से दूर जाता/जाती हूँ, दूसरों को दूर रखता/रखती हूँ और तुरंत सुरक्षा कर्मचारियों या ECC को सही जगह की सूचना देता/देती हूँ।",
  "لا ألمسه، وأبتعد، وأبعد الآخرين، وأبلغ الأمن أو مركز التحكم (ECC) فورًا بالمكان بالضبط."
 ],
 "I pick up the unattended bag and carry it to the lost property desk so that it is out of the way.": [
  "मैं लावारिस बैग उठाकर खोए सामान वाले काउंटर पर ले जाता/जाती हूँ ताकि वह रास्ते में न रहे।",
  "أحمل الحقيبة المتروكة إلى مكتب المفقودات حتى لا تعيق الطريق."
 ],
 "Active Attacker: Run, Hide, Tell": [
  "हमलावर: भागें, छिपें, बताएँ",
  "المهاجم المسلح: اهربوا، اختبئوا، أبلغوا"
 ],
 "If there is an armed or violent attack: RUN if there is a safe route, leave quickly and help others if you can. If you cannot get away, HIDE: secure the room or space, switch phones to silent, and stay out of view and quiet. TELL: once it is safe, report to security, the ECC or the emergency services. When armed police arrive, follow their instructions and keep your hands visible. Do not film, do not post on social media.": [
  "अगर हथियारबंद या हिंसक हमला हो: सुरक्षित रास्ता हो तो भागें, जल्दी निकलें और हो सके तो दूसरों की मदद करें। अगर आप निकल नहीं सकते, तो छिपें: कमरे या जगह को अंदर से बंद करें, फोन साइलेंट करें, नज़रों से दूर और चुप रहें। बताएँ: सुरक्षित होने पर सुरक्षा कर्मचारियों, ECC या आपातकालीन सेवाओं को सूचना दें। जब हथियारबंद पुलिस आए, तो उनके निर्देश मानें और अपने हाथ दिखाई देने दें। वीडियो न बनाएँ, सोशल मीडिया पर पोस्ट न करें।",
  "إذا وقع هجوم مسلح أو عنيف: اهربوا إذا كان هناك طريق آمن، وغادروا بسرعة، وساعدوا الآخرين إن استطعتم. إذا لم تتمكنوا من الهرب، فاختبئوا: أغلقوا الغرفة أو المكان بإحكام، وضعوا هواتفكم على الوضع الصامت، وابقوا بعيدًا عن الأنظار وفي هدوء. أبلغوا: عندما يصبح الوضع آمنًا، أبلغوا الأمن أو مركز التحكم (ECC) أو خدمات الطوارئ. عند وصول الشرطة المسلحة، اتبعوا تعليماتها وأبقوا أيديكم ظاهرة. لا تصوروا، ولا تنشروا على وسائل التواصل الاجتماعي."
 ],
 "I run if there is a safe route. If not, I hide, secure the space, silence my phone and stay out of view, and I follow police instructions.": [
  "सुरक्षित रास्ता हो तो मैं भागता/भागती हूँ। अगर नहीं, तो मैं छिपता/छिपती हूँ, जगह को अंदर से बंद करता/करती हूँ, फोन साइलेंट करता/करती हूँ, नज़रों से दूर रहता/रहती हूँ, और पुलिस के निर्देश मानता/मानती हूँ।",
  "أهرب إذا كان هناك طريق آمن. وإلا فأختبئ، وأغلق المكان بإحكام، وأجعل هاتفي صامتًا، وأبقى بعيدًا عن الأنظار، وأتبع تعليمات الشرطة."
 ],
 "I stay where I am in the open and post what is happening on social media so that others are warned.": [
  "मैं खुली जगह में वहीं रुकता/रुकती हूँ और जो हो रहा है उसे सोशल मीडिया पर पोस्ट करता/करती हूँ ताकि दूसरे सावधान हो जाएँ।",
  "أبقى في مكاني المكشوف وأنشر ما يحدث على وسائل التواصل الاجتماعي حتى يتنبه الآخرون."
 ],
 "Medical Emergencies and First Aid": [
  "मेडिकल इमरजेंसी और प्राथमिक चिकित्सा",
  "الطوارئ الطبية والإسعافات الأولية"
 ],
 "If someone is injured or ill: call for the on-site first aider or medical control straight away and keep the area clear. Do not move the casualty unless they are in immediate danger. Give first aid only within your competence. Report every injury, however small, to your supervisor and the RA&A Safety & Security Officer. Heat is a real risk: drink water regularly, take rests in the shade, and report dizziness or heat illness early. Know where the first-aid post and the casualty clearing point are: [INSERT FIRST-AID POST AND CLEARING POINT LOCATIONS].": [
  "अगर किसी को चोट लगी हो या तबीयत खराब हो: तुरंत साइट के प्राथमिक चिकित्सा कर्मी या मेडिकल कंट्रोल को बुलाएँ और जगह खाली रखें। घायल को न हिलाएँ, जब तक वह तत्काल खतरे में न हो। केवल उतनी ही प्राथमिक चिकित्सा दें जितनी आप जानते हैं। हर चोट की, चाहे छोटी ही हो, अपने सुपरवाइज़र और RA&A सेफ्टी एंड सिक्योरिटी ऑफिसर को सूचना दें। गर्मी एक असली खतरा है: नियमित पानी पिएँ, छाया में आराम करें, और चक्कर या गर्मी से तबीयत बिगड़ने की सूचना जल्दी दें। जानें कि प्राथमिक चिकित्सा केंद्र और घायलों को लाने की जगह कहाँ है: पहले दिन अपने सुपरवाइज़र से पूछें।",
  "إذا أصيب شخص أو مرض: اتصلوا فورًا بالمسعف الموجود في الموقع أو بالتحكم الطبي، وأبقوا المنطقة خالية. لا تحركوا المصاب إلا إذا كان في خطر مباشر. قدموا الإسعافات الأولية في حدود معرفتكم فقط. أبلغوا مشرفكم ومسؤول السلامة والأمن في RA&A عن كل إصابة مهما كانت بسيطة. الحرارة خطر حقيقي: اشربوا الماء بانتظام، واستريحوا في الظل، وأبلغوا مبكرًا عن الدوار أو الإجهاد الحراري. اعرفوا مكان نقطة الإسعافات الأولية ونقطة تجميع المصابين: اسألوا مشرفكم في يومكم الأول."
 ],
 "I call the first aider or medical control, keep the casualty still unless there is immediate danger, and report the incident the same day.": [
  "मैं प्राथमिक चिकित्सा कर्मी या मेडिकल कंट्रोल को बुलाता/बुलाती हूँ, तत्काल खतरा न हो तो घायल को नहीं हिलाता/हिलाती, और उसी दिन घटना की सूचना देता/देती हूँ।",
  "أتصل بالمسعف أو بالتحكم الطبي، ولا أحرك المصاب ما لم يكن هناك خطر مباشر، وأبلغ عن الحادث في اليوم نفسه."
 ],
 "I move the casualty to the car park myself so that they get fresh air, and I do not report it because it was only a small injury.": [
  "मैं खुद घायल को ताज़ी हवा के लिए पार्किंग तक ले जाता/जाती हूँ, और सूचना नहीं देता/देती क्योंकि चोट छोटी थी।",
  "أنقل المصاب بنفسي إلى موقف السيارات ليستنشق هواءً نقيًا، ولا أبلغ عن الأمر لأن الإصابة كانت بسيطة."
 ],
 "Your Buddy and Accountability": [
  "आपका साथी और हाज़िरी",
  "الزميل المرافق والتحقق من الحضور"
 ],
 "Everyone has a buddy: the next induction number up from yours (and you are the buddy of the number below). Know your buddy's name and keep track of each other during the day. In any shelter or evacuation, stay together, then tell your supervisor you are both present. Supervisors check everyone against the roster and report anyone missing to event command through the ECC. NEVER go back inside to look for someone: tell your supervisor and wait for the emergency services. The RA&A Safety & Security Officer oversees the system but is not part of a pair.": [
  "हर व्यक्ति का एक साथी है: वह जिसका इंडक्शन नंबर आपके ठीक बाद आता है (और आप उस व्यक्ति के साथी हैं जिसका नंबर आपसे ठीक पहले है)। अपने साथी का नाम जानें और दिन भर एक-दूसरे का ध्यान रखें। शरण लेते या बाहर निकलते समय साथ रहें, फिर सुपरवाइज़र को बताएँ कि आप दोनों मौजूद हैं। सुपरवाइज़र सूची से सबकी हाज़िरी मिलाते हैं और जो न मिले उसकी सूचना ECC के ज़रिए इवेंट कमांड को देते हैं। किसी को ढूँढने कभी वापस अंदर न जाएँ: अपने सुपरवाइज़र को बताएँ और आपातकालीन सेवाओं का इंतज़ार करें। RA&A सेफ्टी एंड सिक्योरिटी ऑफिसर इस व्यवस्था की देखरेख करता है, लेकिन किसी जोड़ी का हिस्सा नहीं है।",
  "لكل شخص زميل مرافق: صاحب رقم التعريف الذي يأتي بعد رقمكم مباشرة (وأنتم الزميل المرافق لصاحب الرقم الذي قبلكم). اعرفوا اسم زميلكم المرافق وتابعوا بعضكم خلال اليوم. في أي احتماء أو إخلاء، ابقوا معًا، ثم أخبروا مشرفكم أنكما موجودان. يتحقق المشرفون من الجميع حسب القائمة ويبلغون قيادة الفعالية عن أي مفقود عبر مركز التحكم (ECC). لا تعودوا أبدًا إلى الداخل للبحث عن أي شخص: أخبروا مشرفكم وانتظروا خدمات الطوارئ. يشرف مسؤول السلامة والأمن في RA&A على هذا النظام، لكنه ليس جزءًا من أي ثنائي."
 ],
 "I stay with my buddy, tell my supervisor we are both present, and if someone is missing I report it and never go back in.": [
  "मैं अपने साथी के साथ रहता/रहती हूँ, सुपरवाइज़र को बताता/बताती हूँ कि हम दोनों मौजूद हैं, और अगर कोई न मिले तो सूचना देता/देती हूँ और कभी वापस अंदर नहीं जाता/जाती।",
  "أبقى مع زميلي المرافق، وأخبر مشرفي أننا موجودان، وإذا كان هناك شخص مفقود أبلغ عنه ولا أعود إلى الداخل أبدًا."
 ],
 "If my buddy is missing I go back inside to find them before I tell anyone.": [
  "अगर मेरा साथी न मिले, तो किसी को बताने से पहले मैं उसे ढूँढने वापस अंदर जाता/जाती हूँ।",
  "إذا كان زميلي المرافق مفقودًا، أعود إلى الداخل للبحث عنه قبل أن أخبر أي شخص."
 ],
 "Reporting, Communication and Rumours": [
  "सूचना देना, संपर्क और अफवाहें",
  "الإبلاغ والتواصل والشائعات"
 ],
 "Report any hazard, near miss, injury or security concern at once to your supervisor and the RA&A Safety & Security Officer. If life is in danger, go directly to the ECC or the emergency services without waiting for the chain. Any worker may stop their own unsafe activity. Official alerts come through the approved RA&A alert channel, PA, radio and supervisors. Acknowledge alerts when asked. Do not share unverified information, photos, videos, floor plans or security details in WhatsApp groups or social media. Important: Floor plans and security details are for authorised people only.": [
  "किसी भी खतरे, बाल-बाल बची दुर्घटना, चोट या सुरक्षा की चिंता की सूचना तुरंत अपने सुपरवाइज़र और RA&A सेफ्टी एंड सिक्योरिटी ऑफिसर को दें। अगर जान खतरे में हो, तो ऊपर से आदेश का इंतज़ार किए बिना सीधे ECC या आपातकालीन सेवाओं से संपर्क करें। कोई भी कर्मचारी अपना असुरक्षित काम रोक सकता है। आधिकारिक अलर्ट स्वीकृत RA&A अलर्ट चैनल, लाउडस्पीकर, रेडियो और सुपरवाइज़र के ज़रिए आते हैं। कहे जाने पर अलर्ट मिलने की पुष्टि करें। बिना पुष्टि की जानकारी, फोटो, वीडियो, फ्लोर प्लान या सुरक्षा की जानकारी व्हाट्सऐप ग्रुप या सोशल मीडिया पर साझा न करें। महत्वपूर्ण: फ्लोर प्लान और सुरक्षा की जानकारी केवल अधिकृत लोगों के लिए है।",
  "أبلغوا مشرفكم ومسؤول السلامة والأمن في RA&A فورًا عن أي خطر أو حادث وشيك أو إصابة أو مشكلة أمنية. إذا كانت هناك حياة في خطر، فاتصلوا مباشرة بمركز التحكم (ECC) أو بخدمات الطوارئ دون انتظار التسلسل الإداري. يمكن لأي عامل أن يوقف عمله إذا كان غير آمن. تصل التنبيهات الرسمية عبر قناة تنبيهات RA&A المعتمدة ومكبرات الصوت وأجهزة اللاسلكي والمشرفين. أكدوا استلام التنبيهات عندما يُطلب منكم ذلك. لا تشاركوا معلومات غير مؤكدة أو صورًا أو مقاطع فيديو أو مخططات أو تفاصيل أمنية في مجموعات واتساب أو على وسائل التواصل الاجتماعي. مهم: المخططات والتفاصيل الأمنية مخصصة للأشخاص المصرح لهم فقط."
 ],
 "I report concerns immediately through my supervisor, go directly to the ECC if life is at risk, and only share official, verified information.": [
  "मैं चिंता की बात की सूचना तुरंत सुपरवाइज़र को देता/देती हूँ, जान खतरे में हो तो सीधे ECC से संपर्क करता/करती हूँ, और केवल आधिकारिक, पुष्टि की हुई जानकारी साझा करता/करती हूँ।",
  "أبلغ مشرفي فورًا عما يثير القلق، وأتصل مباشرة بمركز التحكم (ECC) إذا كانت هناك حياة في خطر، ولا أشارك إلا المعلومات الرسمية المؤكدة."
 ],
 "I forward the floor plan and what I heard about the incident to my WhatsApp groups so that everyone knows.": [
  "मैं फ्लोर प्लान और घटना के बारे में सुनी हुई बातें अपने व्हाट्सऐप ग्रुप में भेजता/भेजती हूँ ताकि सबको पता चल जाए।",
  "أرسل مخطط الموقع وما سمعته عن الحادث إلى مجموعات واتساب الخاصة بي حتى يعرف الجميع."
 ],
 "Site Security and Vehicles": [
  "साइट सुरक्षा और वाहन",
  "أمن الموقع والمركبات"
 ],
 "Wear your accreditation visibly at all times [and your daily colour band, if issued]. Never let anyone follow you through an access point without scanning their own credential. Report people who are in areas they should not be, or who ask unusual questions about security or the plans. The technical compound (generators, fuel and plant) is for authorised personnel only. Never park on or block the technical / emergency road: vehicles left there will be removed. Keep exits, aisles and routes clear of stock, packaging and equipment.": [
  "अपना पहचान पत्र हमेशा ऐसे पहनें कि दिखाई दे, और अगर दिया गया हो तो दिन के रंग का बैंड भी पहनें। किसी को भी अपना पास स्कैन किए बिना अपने पीछे प्रवेश द्वार से अंदर न आने दें। उन लोगों की सूचना दें जो ऐसी जगह हों जहाँ उन्हें नहीं होना चाहिए, या जो सुरक्षा या नक्शों के बारे में अजीब सवाल पूछें। टेक्निकल कंपाउंड (जनरेटर, ईंधन और मशीनें) केवल अधिकृत कर्मचारियों के लिए है। टेक्निकल / आपातकालीन रोड पर कभी गाड़ी पार्क न करें और उसे न रोकें: वहाँ छोड़ी गई गाड़ियाँ हटा दी जाएँगी। निकास द्वार, गलियारे और रास्ते सामान, पैकिंग और उपकरणों से खाली रखें।",
  "ارتدوا بطاقة التصريح في مكان ظاهر في جميع الأوقات، وكذلك سوار اللون اليومي إذا تم توزيعه. لا تسمحوا لأي شخص بالدخول خلفكم من نقطة الدخول دون مسح تصريحه الخاص. أبلغوا عن الأشخاص الموجودين في أماكن لا ينبغي أن يكونوا فيها، أو الذين يطرحون أسئلة غير عادية عن الأمن أو المخططات. المجمع الفني (المولدات والوقود والمعدات) مخصص للموظفين المصرح لهم فقط. لا توقفوا مركباتكم أبدًا على الطريق الفني / طريق الطوارئ ولا تسدوه: ستتم إزالة المركبات المتروكة هناك. أبقوا المخارج والممرات والطرق خالية من البضائع ومواد التغليف والمعدات."
 ],
 "I wear my accreditation visibly, report anyone in a restricted area, keep exits and the emergency road clear, and stay out of the technical compound.": [
  "मैं अपना पहचान पत्र दिखाई देने वाली जगह पर पहनता/पहनती हूँ, प्रतिबंधित क्षेत्र में किसी के होने की सूचना देता/देती हूँ, निकास द्वार और आपातकालीन रोड खाली रखता/रखती हूँ, और टेक्निकल कंपाउंड से दूर रहता/रहती हूँ।",
  "أرتدي بطاقة التصريح في مكان ظاهر، وأبلغ عن أي شخص في منطقة محظورة، وأبقي المخارج وطريق الطوارئ خالية، وأبتعد عن المجمع الفني."
 ],
 "I park my van on the technical road for a few minutes to unload, and I let my colleague walk in behind me without a badge because I know him.": [
  "मैं सामान उतारने के लिए कुछ मिनट टेक्निकल रोड पर अपनी वैन खड़ी करता/करती हूँ, और अपने सहकर्मी को बिना बैज के अपने पीछे अंदर आने देता/देती हूँ क्योंकि मैं उसे जानता/जानती हूँ।",
  "أوقف شاحنتي الصغيرة على الطريق الفني لبضع دقائق للتفريغ، وأسمح لزميلي بالدخول خلفي دون بطاقة لأنني أعرفه."
 ],
 "All Clear and Re-entry": [
  "खतरा टलना और वापस अंदर जाना",
  "زوال الخطر والعودة إلى الداخل"
 ],
 "Stay at your assembly point or shelter until you are told the emergency is over. The All Clear is given only by authorised command. Re-entry is controlled by Security and ushers, group by group. No one may go back in until the emergency services or technical authority declare the area safe and Gold Command authorises it. Report any hazard or missing person to the nearest security staff. After an incident you will be debriefed, and welfare support is available. Important: Do not re-enter until the all clear.": [
  "जब तक आपको यह न बताया जाए कि आपातकाल खत्म हो गया है, तब तक अपने असेंबली पॉइंट या शरण की जगह पर रहें। खतरा टलने की घोषणा केवल अधिकृत कमांड करती है। वापस अंदर जाने का नियंत्रण सुरक्षा कर्मचारी और अशर करते हैं, एक-एक समूह करके। जब तक आपातकालीन सेवाएँ या तकनीकी अधिकारी जगह को सुरक्षित घोषित न करें और गोल्ड कमांड अनुमति न दे, तब तक कोई भी वापस अंदर नहीं जा सकता। किसी भी खतरे या न मिल रहे व्यक्ति की सूचना नज़दीकी सुरक्षा कर्मचारी को दें। घटना के बाद आपके साथ चर्चा होगी, और सहायता उपलब्ध है। महत्वपूर्ण: खतरा टलने की घोषणा होने तक वापस अंदर न जाएँ।",
  "ابقوا في نقطة التجمع أو مكان الاحتماء حتى يتم إخباركم بانتهاء حالة الطوارئ. القيادة المخولة وحدها تعلن زوال الخطر. يتحكم الأمن والمرشدون في العودة إلى الداخل، مجموعة بعد مجموعة. لا يجوز لأحد العودة حتى تعلن خدمات الطوارئ أو الجهة الفنية أن المنطقة آمنة وتأذن القيادة الذهبية بذلك. أبلغوا أقرب موظف أمن عن أي خطر أو شخص مفقود. بعد الحادث ستُعقد معكم جلسة مراجعة، والدعم متوفر. مهم: لا تعودوا إلى الداخل حتى يُعلن زوال الخطر."
 ],
 "I wait for the official all clear, re-enter only when security calls my group, and report any hazard or missing person.": [
  "मैं खतरा टलने की आधिकारिक घोषणा का इंतज़ार करता/करती हूँ, सुरक्षा कर्मचारी मेरे समूह को बुलाएँ तभी अंदर जाता/जाती हूँ, और किसी भी खतरे या न मिल रहे व्यक्ति की सूचना देता/देती हूँ।",
  "أنتظر الإعلان الرسمي عن زوال الخطر، ولا أعود إلا عندما يستدعي الأمن مجموعتي، وأبلغ عن أي خطر أو شخص مفقود."
 ],
 "As soon as things look calm, I walk back in to collect my equipment before everyone else does.": [
  "जैसे ही सब शांत लगे, मैं सबसे पहले अपना सामान लेने वापस अंदर चला जाता/चली जाती हूँ।",
  "بمجرد أن يبدو الوضع هادئًا، أعود إلى الداخل لأخذ معداتي قبل الجميع."
 ]
};

var M = {
  HI: ['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'],
  AR: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر']
};
var EN_M = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];

// Texts that contain a name or a number: [pattern, Hindi, Arabic]. $1 is copied, @1 is translated.
var P = [
  [/^Topic (\d+)$/, 'विषय $1', 'الموضوع $1'],
  [/^Team Member (\d+)$/, 'टीम सदस्य $1', 'عضو الفريق $1'],
  [/^Team Member (\d+) needs an? (.+)$/, 'टीम सदस्य $1: @2 भरें', 'عضو الفريق $1: يرجى إدخال @2'],
  [/^Please enter (.+)$/, 'कृपया भरें: @1', 'يرجى إدخال: @1'],
  [/^Generating certificate (\d+) of (\d+)\.\.\.$/, 'प्रमाणपत्र बन रहा है: $1 / $2', 'جارٍ إصدار الشهادة $1 من $2'],
  [/^Code copied: (.+)$/, 'कोड कॉपी हो गया: $1', 'تم نسخ الرمز: $1'],
  [/^(Safety Manager|Security Manager): (.+)$/, '@1: $2', '@1: $2'],
  [/^Could not generate (?:pocket cards?|PDF): (.+)$/, 'फ़ाइल नहीं बन सकी: $1', 'تعذر إنشاء الملف: $1'],
  [/^A record for (.+) already exists with a different ID\. Please verify identity or contact the Safety Manager\.$/,
    '$1 के नाम से अलग पहचान संख्या वाला रिकॉर्ड पहले से मौजूद है। कृपया पहचान जाँचें या सेफ्टी मैनेजर से संपर्क करें।',
    'يوجد سجل باسم $1 برقم هوية مختلف. يرجى التحقق من الهوية أو التواصل مع مدير السلامة.'],
  [/^Failed to save certificate for (.+) after multiple attempts\..*$/,
    '$1 का प्रमाणपत्र कई कोशिशों के बाद भी सेव नहीं हो सका। ऊपर बन चुके प्रमाणपत्र सुरक्षित हैं। बाकी समूह के लिए फिर कोशिश करें या सहायता से संपर्क करें।',
    'تعذر حفظ شهادة $1 بعد عدة محاولات. الشهادات الصادرة أعلاه محفوظة. يرجى المحاولة مرة أخرى لإكمال بقية المجموعة أو التواصل مع الدعم.'],
  [/^(.+) — already completed with a different ID\. Certificate not generated\.$/,
    '$1 — अलग पहचान संख्या से पहले ही पूरा हो चुका है। प्रमाणपत्र नहीं बना।',
    '$1 — مكتمل مسبقًا برقم هوية مختلف. لم يتم إصدار الشهادة.']
];
P[2][3] = { 'Photo': ['फोटो', 'الصورة'] };

// Names, codes and what the person typed are never translated.
var SKIP = '.cert-name,.cert-id-line,.cert-code,.cert-event-title,.cert-venue,.cert-org-name,#cTrade,#cCompany,#langBtn,.lang-option,[data-no-tr],script,style,noscript';

var lang = 'EN', nodes = new WeakMap(), attrs = new WeakMap(), missing = {};
function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

// Tidies unfinished placeholders in the English topics so visitors never see them.
function tidy(s) {
  return s.replace(/ are: \[INSERT FIRST-AID POST AND CLEARING POINT LOCATIONS\]\./, ' are: ask your supervisor on your first day.')
          .replace(/ \[and your daily colour band, if issued\]/, ', and your daily colour band, if issued');
}
function look(s) {
  var i = lang === 'HI' ? 0 : 1;
  if (Object.prototype.hasOwnProperty.call(D, s)) return D[s][i];
  for (var k = 0; k < P.length; k++) {
    var m = P[k][0].exec(s);
    if (m) return P[k][1 + i].replace(/([$@])(\d)/g, function (_, c, n) {
      var v = m[+n];
      if (c === '$') return v;
      if (P[k][3] && P[k][3][v]) return P[k][3][v][i];
      return look(v) || v;
    });
  }
  var d = s.replace(/(\d{1,2}) ([A-Za-z]{3,9})\.? (\d{4})/g, function (all, a, b, c) {
    var n = EN_M.indexOf(b.slice(0, 3).toLowerCase());
    return n < 0 ? all : a + ' ' + M[lang][n] + ' ' + c;
  });
  return d !== s ? d : null;
}
function tr(raw) {
  if (lang === 'EN') return tidy(raw);
  var s = norm(raw);
  if (!s || !/[A-Za-z]/.test(s)) return raw;
  var lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
  var out = look(s);
  if (out === null) {                      // icon in front or * behind: translate the words between
    var m = /^([^A-Za-z0-9+(\u2014\u00a9]*)(.*?)( \*)?$/.exec(s);
    var r = m && (m[1] || m[3]) ? look(m[2]) : null;
    if (r !== null) out = (lang === 'AR' ? m[1].replace('←', '→') : m[1]) + r + (m[3] || '');
  }
  if (out === null) { missing[s] = 1; return tidy(raw); }
  return lead + out + tail;
}
function skip(el) { return !el || (el.closest && el.closest(SKIP)); }
function doText(n) {
  if (skip(n.parentElement)) return;
  var rec = nodes.get(n);
  if (!rec || n.data !== rec.out) { rec = { src: n.data, out: n.data }; nodes.set(n, rec); }
  var o = tr(rec.src);
  if (o !== n.data) { rec.out = o; n.data = o; }
}
function doAttr(el) {
  if (!el.hasAttribute || !el.hasAttribute('placeholder')) return;
  var cur = el.getAttribute('placeholder'), rec = attrs.get(el);
  if (!rec || cur !== rec.out) { rec = { src: cur, out: cur }; attrs.set(el, rec); }
  var o = tr(rec.src);
  if (o !== cur) { rec.out = o; el.setAttribute('placeholder', o); }
}
function walk(root) {
  if (root.nodeType === 3) { doText(root); return; }
  if (root.nodeType !== 1 && root.nodeType !== 9) return;
  if (root.nodeType === 1) doAttr(root);
  var w = document.createTreeWalker(root, 5), n;
  while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttr(n); }
}
function look2() {
  var h = document.documentElement;
  h.lang = lang === 'HI' ? 'hi' : lang === 'AR' ? 'ar' : 'en';
  h.dir = lang === 'AR' ? 'rtl' : 'ltr';
  if (lang !== 'EN' && !document.getElementById('impi-font-' + lang)) {
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'impi-font-' + lang;
    l.href = 'https://fonts.googleapis.com/css2?family=' + (lang === 'AR' ? 'Cairo' : 'Poppins') + ':wght@400;500;600;700;800&display=swap';
    document.head.appendChild(l);
  }
}
function set(code) {
  code = (code === 'HI' || code === 'AR') ? code : 'EN';
  if (code !== lang) { lang = code; look2(); walk(document.documentElement); }
}
var css = document.createElement('style');
css.textContent =
  'html[lang=hi]{--fh:"Montserrat","Poppins",sans-serif;--fb:"Inter","Poppins",sans-serif}' +
  'html[lang=ar]{--fh:"Cairo",sans-serif;--fb:"Cairo",sans-serif}' +
  'html[lang=ar] body,html[lang=ar] body *{letter-spacing:0!important}' +
  'html[lang=hi] body :not(.cert-code){letter-spacing:normal!important}' +
  'html[lang=ar] input[type=email],html[lang=ar] input[type=tel],html[lang=ar] .ec-phone,html[lang=ar] .cert-code{direction:ltr;text-align:right;unicode-bidi:isolate}' +
  'html[lang=ar] .toast,html[lang=hi] .toast{white-space:normal;width:max-content;max-width:90vw;text-align:center}' +
  'html[lang=hi] #heroTitle,html[lang=ar] #heroTitle{line-height:1.45}' +
  'html[lang=hi] #heroTitle span,html[lang=ar] #heroTitle span{line-height:1.45;padding:.08em 0;overflow:visible}' +
  'html[lang=ar] .nav-right{margin-left:0;margin-right:auto}' +
  'html[lang=ar] .lang-dropdown{right:auto;left:0}';
document.head.appendChild(css);
new MutationObserver(function (list) {
  list.forEach(function (m) {
    if (m.type === 'characterData') doText(m.target);
    else if (m.type === 'attributes') doAttr(m.target);
    else m.addedNodes.forEach(walk);
  });
}).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });

function saved() {
  var q = (new URLSearchParams(location.search).get('lang') || '').toUpperCase();
  if (/^[A-Z]{2}$/.test(q)) { save(q); return q; }
  try { return sessionStorage.getItem('impi_lang') || ''; } catch (e) { return ''; }
}
function save(c) { try { sessionStorage.setItem('impi_lang', c); } catch (e) {} }
window.ImpiI18n = { set: set, save: save, saved: saved, missing: missing, get lang() { return lang; } };
set(saved());
})();
