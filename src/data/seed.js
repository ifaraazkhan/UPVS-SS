// Seed data for the Yachika Tracking System MVP (React-only demo).
// On first load these populate localStorage. Master lists are static for the MVP.

// ---- Districts (जनपद) — representative UP districts -------------------------
export const districts = [
  { id: 'd1', name: 'रायबरेली' },
  { id: 'd2', name: 'लखनऊ' },
  { id: 'd3', name: 'कानपुर नगर' },
  { id: 'd4', name: 'प्रयागराज' },
  { id: 'd5', name: 'वाराणसी' },
  { id: 'd6', name: 'गोरखपुर' },
  { id: 'd7', name: 'मेरठ' },
  { id: 'd8', name: 'आगरा' },
  { id: 'd9', name: 'बरेली' },
  { id: 'd10', name: 'अलीगढ़' },
  { id: 'd11', name: 'मुरादाबाद' },
  { id: 'd12', name: 'झांसी' },
  { id: 'd13', name: 'सहारनपुर' },
  { id: 'd14', name: 'अयोध्या' },
  { id: 'd15', name: 'सुल्तानपुर' },
  { id: 'd16', name: 'बाराबंकी' },
  { id: 'd17', name: 'उन्नाव' },
  { id: 'd18', name: 'सीतापुर' }
]

// ---- Departments (विभाग) — name + code -------------------------------------
export const departments = [
  { id: 'dep1', name: 'लोक निर्माण विभाग', code: 'PWD' },
  { id: 'dep2', name: 'गृह विभाग', code: 'HOME' },
  { id: 'dep3', name: 'राजस्व विभाग', code: 'REV' },
  { id: 'dep4', name: 'चिकित्सा एवं स्वास्थ्य विभाग', code: 'HEALTH' },
  { id: 'dep5', name: 'बेसिक शिक्षा विभाग', code: 'EDU' },
  { id: 'dep6', name: 'ऊर्जा विभाग', code: 'ENERGY' },
  { id: 'dep7', name: 'नगर विकास विभाग', code: 'URBAN' },
  { id: 'dep8', name: 'पंचायती राज विभाग', code: 'PANCH' },
  { id: 'dep9', name: 'सिंचाई एवं जल संसाधन विभाग', code: 'IRR' },
  { id: 'dep10', name: 'कृषि विभाग', code: 'AGRI' },
  { id: 'dep11', name: 'समाज कल्याण विभाग', code: 'SOCIAL' },
  { id: 'dep12', name: 'परिवहन विभाग', code: 'TRANS' },
  { id: 'dep13', name: 'ग्राम्य विकास विभाग', code: 'RURAL' },
  { id: 'dep14', name: 'वन विभाग', code: 'FOREST' },
  { id: 'dep15', name: 'खाद्य एवं रसद विभाग', code: 'FOOD' },
  { id: 'dep16', name: 'जल शक्ति विभाग', code: 'JALSH' }
]

// ---- Members / MLAs (विधायक) — name + constituency + district --------------
// Selecting a member auto-fills constituency + district.
export const members = [
  { id: 'm1', name: 'आशीष तिवारी', constituency: 'ऊँचाहार', district: 'रायबरेली' },
  { id: 'm2', name: 'राकेश सिंह', constituency: 'सरेनी', district: 'रायबरेली' },
  { id: 'm3', name: 'सुनील वर्मा', constituency: 'सरोजनीनगर', district: 'लखनऊ' },
  { id: 'm4', name: 'अनुराग मिश्रा', constituency: 'लखनऊ पूर्व', district: 'लखनऊ' },
  { id: 'm5', name: 'प्रमोद यादव', constituency: 'गोविन्द नगर', district: 'कानपुर नगर' },
  { id: 'm6', name: 'विजय गुप्ता', constituency: 'आर्यनगर', district: 'कानपुर नगर' },
  { id: 'm7', name: 'संजय पांडेय', constituency: 'इलाहाबाद पश्चिम', district: 'प्रयागराज' },
  { id: 'm8', name: 'दीपक शुक्ला', constituency: 'फूलपुर', district: 'प्रयागराज' },
  { id: 'm9', name: 'मनोज सिंह', constituency: 'वाराणसी उत्तर', district: 'वाराणसी' },
  { id: 'm10', name: 'राजेश दुबे', constituency: 'गोरखपुर शहर', district: 'गोरखपुर' },
  { id: 'm11', name: 'अमित चौधरी', constituency: 'मेरठ शहर', district: 'मेरठ' },
  { id: 'm12', name: 'सुरेश शर्मा', constituency: 'आगरा छावनी', district: 'आगरा' },
  { id: 'm13', name: 'नीरज सक्सेना', constituency: 'बरेली शहर', district: 'बरेली' },
  { id: 'm14', name: 'प्रवीण अग्रवाल', constituency: 'कोल', district: 'अलीगढ़' },
  { id: 'm15', name: 'हरीश राठौर', constituency: 'अयोध्या', district: 'अयोध्या' },
  { id: 'm16', name: 'कमलेश पटेल', constituency: 'सुल्तानपुर', district: 'सुल्तानपुर' },
  { id: 'm17', name: 'रमेश यादव', constituency: 'बाराबंकी', district: 'बाराबंकी' },
  { id: 'm18', name: 'दिनेश सिंह', constituency: 'उन्नाव', district: 'उन्नाव' }
]

// ---- Sub-committees (उप समिति) — small fixed list --------------------------
export const subCommittees = [
  'उप समिति - 1',
  'उप समिति - 2',
  'उप समिति - 3'
]

// ---- Status enums ----------------------------------------------------------
export const STATUS = ['ग्राह्य', 'अग्राह्य', 'विचाराधीन'] // याचिका की स्थिति
export const OVERALL_STATUS = ['लंबित', 'निस्तारित'] // स्थिति

// ---- Demo users (cosmetic login for this React-only MVP) --------------------
// NOTE: This is a browser-only demo, so passwords are stored in plaintext here.
// The real spec calls for a Node backend with bcrypt hashing.
export const users = [
  { id: 'u1', username: 'admin', password: 'admin123', displayName: 'मुख्य सचिव कार्यालय' },
  { id: 'u2', username: 'clerk', password: 'clerk123', displayName: 'समिति लिपिक' },
  { id: 'u3', username: 'operator', password: 'operator123', displayName: 'डेटा ऑपरेटर' }
]

// ---- Helper to build a meetingDates array with the first N slots filled -----
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
function meetingSlots(filled = []) {
  return ROMAN.map((label, i) => ({
    label,
    date: filled[i]?.date || '',
    note: filled[i]?.note || ''
  }))
}

// ---- Seed petitions (~18 records, modeled on the real Excel register) -------
// The image showed serials 1–8, year 2014, status लंबित. We extend with a mix
// of years / departments / statuses so search has something to demonstrate.
export const petitions = [
  {
    serialNo: 1, petitionNo: '46', year: 2014, fileNo: '817',
    subject: 'ऊँचाहार में बस स्टेशन की स्थापना कराये जाने के संबंध में याचिका। बड़ी संख्या में यात्रियों के आवागमन हेतु अतिशीघ्र बस स्टेशन बनवाये जाने की मांग।',
    memberName: 'आशीष तिवारी', constituency: 'ऊँचाहार', district: 'रायबरेली',
    status: 'ग्राह्य', admissionDate: '2014-06-12', presentedDate: '2014-08-06',
    department: 'परिवहन विभाग', departmentCode: 'TRANS', forwardedDate: '2014-07-21',
    actionTakenReport: 'परिवहन विभाग को संदर्भित। आख्या अपेक्षित।',
    meetingDates: meetingSlots([{ date: '2014-12-04', note: 'प्रथम बैठक में विचार' }]),
    overallStatus: 'लंबित', subCommittee: 'उप समिति - 1', remarks: ''
  },
  {
    serialNo: 2, petitionNo: '56', year: 2014, fileNo: '70',
    subject: 'जनपद देवरिया के विधान सभा क्षेत्र में सड़क निर्माण कराये जाने तथा पुराने मार्ग की मरम्मत कराये जाने हेतु याचिका।',
    memberName: 'राजेश दुबे', constituency: 'गोरखपुर शहर', district: 'गोरखपुर',
    status: 'ग्राह्य', admissionDate: '2014-06-24', presentedDate: '2014-06-08',
    department: 'लोक निर्माण विभाग', departmentCode: 'PWD', forwardedDate: '2014-06-08',
    actionTakenReport: 'लोक निर्माण विभाग को प्रेषित। आख्या प्रतीक्षित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 1', remarks: ''
  },
  {
    serialNo: 3, petitionNo: '59', year: 2014, fileNo: '',
    subject: 'ग्राम पंचायत में पेयजल आपूर्ति की समुचित व्यवस्था एवं हैंडपम्प स्थापना कराये जाने के संबंध में।',
    memberName: 'कमलेश पटेल', constituency: 'सुल्तानपुर', district: 'सुल्तानपुर',
    status: 'ग्राह्य', admissionDate: '2014-06-23', presentedDate: '2014-08-27',
    department: 'जल शक्ति विभाग', departmentCode: 'JALSH', forwardedDate: '2014-06-26',
    actionTakenReport: 'जल शक्ति विभाग द्वारा स्थलीय निरीक्षण कराया जा रहा है।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 2', remarks: ''
  },
  {
    serialNo: 4, petitionNo: '66', year: 2014, fileNo: '',
    subject: 'जनपद बस्ती के विकास खण्ड के अन्तर्गत राजकीय नलकूप की मरम्मत एवं विद्युत संयोजन कराये जाने हेतु याचिका।',
    memberName: 'दीपक शुक्ला', constituency: 'फूलपुर', district: 'प्रयागराज',
    status: 'ग्राह्य', admissionDate: '2014-06-26', presentedDate: '2014-08-28',
    department: 'सिंचाई एवं जल संसाधन विभाग', departmentCode: 'IRR', forwardedDate: '2014-06-26',
    actionTakenReport: 'सिंचाई विभाग को संदर्भित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 2', remarks: ''
  },
  {
    serialNo: 5, petitionNo: '67', year: 2014, fileNo: '69',
    subject: 'प्राथमिक विद्यालय भवन के जीर्णोद्धार एवं अतिरिक्त कक्षों के निर्माण कराये जाने के संबंध में याचिका।',
    memberName: 'हरीश राठौर', constituency: 'अयोध्या', district: 'अयोध्या',
    status: 'ग्राह्य', admissionDate: '2014-06-25', presentedDate: '2014-08-27',
    department: 'बेसिक शिक्षा विभाग', departmentCode: 'EDU', forwardedDate: '2014-06-25',
    actionTakenReport: 'बेसिक शिक्षा विभाग को प्रेषित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 3', remarks: ''
  },
  {
    serialNo: 6, petitionNo: '69', year: 2014, fileNo: '',
    subject: 'जनपद में विद्युत आपूर्ति की अनियमितता एवं नये ट्रांसफार्मर लगाये जाने के संबंध में याचिका।',
    memberName: 'अमित चौधरी', constituency: 'मेरठ शहर', district: 'मेरठ',
    status: 'ग्राह्य', admissionDate: '2014-06-26', presentedDate: '2014-08-28',
    department: 'ऊर्जा विभाग', departmentCode: 'ENERGY', forwardedDate: '2014-06-26',
    actionTakenReport: 'ऊर्जा विभाग द्वारा कार्यवाही प्रचलित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 1', remarks: ''
  },
  {
    serialNo: 7, petitionNo: '70', year: 2014, fileNo: '71',
    subject: 'सामुदायिक स्वास्थ्य केन्द्र पर चिकित्सकों एवं आवश्यक दवाओं की उपलब्धता सुनिश्चित कराये जाने हेतु याचिका।',
    memberName: 'सुरेश शर्मा', constituency: 'आगरा छावनी', district: 'आगरा',
    status: 'ग्राह्य', admissionDate: '2014-06-26', presentedDate: '2014-08-28',
    department: 'चिकित्सा एवं स्वास्थ्य विभाग', departmentCode: 'HEALTH', forwardedDate: '2014-06-26',
    actionTakenReport: 'स्वास्थ्य विभाग को संदर्भित। आख्या अपेक्षित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 2', remarks: ''
  },
  {
    serialNo: 8, petitionNo: '71', year: 2014, fileNo: '',
    subject: 'ग्राम सभा की चकमार्ग/खड़ंजा निर्माण एवं अवैध अतिक्रमण हटाये जाने के संबंध में याचिका।',
    memberName: 'रमेश यादव', constituency: 'बाराबंकी', district: 'बाराबंकी',
    status: 'ग्राह्य', admissionDate: '2014-06-28', presentedDate: '2014-08-28',
    department: 'राजस्व विभाग', departmentCode: 'REV', forwardedDate: '2014-06-28',
    actionTakenReport: 'राजस्व विभाग/जिलाधिकारी को संदर्भित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 3', remarks: ''
  },
  {
    serialNo: 9, petitionNo: '12', year: 2018, fileNo: '102',
    subject: 'सड़क दुर्घटना रोकने हेतु राष्ट्रीय राजमार्ग पर अंडरपास एवं गति अवरोधक बनवाये जाने के संबंध में।',
    memberName: 'प्रमोद यादव', constituency: 'गोविन्द नगर', district: 'कानपुर नगर',
    status: 'ग्राह्य', admissionDate: '2018-03-15', presentedDate: '2018-03-20',
    department: 'लोक निर्माण विभाग', departmentCode: 'PWD', forwardedDate: '2018-03-22',
    actionTakenReport: 'लोक निर्माण विभाग द्वारा प्रस्ताव तैयार कर लिया गया है। निस्तारित।',
    meetingDates: meetingSlots([
      { date: '2018-05-10', note: 'विभागीय आख्या प्राप्त' },
      { date: '2018-07-18', note: 'संतोषजनक उत्तर' }
    ]),
    overallStatus: 'निस्तारित', subCommittee: 'उप समिति - 1', remarks: 'याची को सूचित किया गया।'
  },
  {
    serialNo: 10, petitionNo: '18', year: 2018, fileNo: '',
    subject: 'जनपद में आंगनबाड़ी केन्द्रों के संचालन एवं पोषाहार वितरण में अनियमितता की जांच कराये जाने हेतु याचिका।',
    memberName: 'दिनेश सिंह', constituency: 'उन्नाव', district: 'उन्नाव',
    status: 'विचाराधीन', admissionDate: '', presentedDate: '2018-04-02',
    department: 'समाज कल्याण विभाग', departmentCode: 'SOCIAL', forwardedDate: '',
    actionTakenReport: 'याचिका की ग्राह्यता पर समिति द्वारा विचार किया जाना है।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: '', remarks: ''
  },
  {
    serialNo: 11, petitionNo: '23', year: 2019, fileNo: '210',
    subject: 'ग्रामीण क्षेत्र में प्रधानमंत्री आवास योजना के पात्र लाभार्थियों के चयन में अनियमितता की शिकायत।',
    memberName: 'संजय पांडेय', constituency: 'इलाहाबाद पश्चिम', district: 'प्रयागराज',
    status: 'ग्राह्य', admissionDate: '2019-02-11', presentedDate: '2019-02-15',
    department: 'ग्राम्य विकास विभाग', departmentCode: 'RURAL', forwardedDate: '2019-02-18',
    actionTakenReport: 'ग्राम्य विकास विभाग द्वारा जांच गठित।',
    meetingDates: meetingSlots([{ date: '2019-05-20', note: 'जांच आख्या अपेक्षित' }]),
    overallStatus: 'लंबित', subCommittee: 'उप समिति - 2', remarks: ''
  },
  {
    serialNo: 12, petitionNo: '31', year: 2019, fileNo: '',
    subject: 'नगर पालिका क्षेत्र में नाली एवं सीवर निर्माण तथा जलभराव की समस्या के निराकरण हेतु याचिका।',
    memberName: 'अनुराग मिश्रा', constituency: 'लखनऊ पूर्व', district: 'लखनऊ',
    status: 'ग्राह्य', admissionDate: '2019-07-09', presentedDate: '2019-07-12',
    department: 'नगर विकास विभाग', departmentCode: 'URBAN', forwardedDate: '2019-07-15',
    actionTakenReport: 'नगर विकास विभाग को प्रेषित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 1', remarks: ''
  },
  {
    serialNo: 13, petitionNo: '07', year: 2020, fileNo: '305',
    subject: 'किसानों को नहर के अंतिम छोर तक सिंचाई हेतु जल उपलब्ध कराये जाने एवं नहर की सफाई के संबंध में।',
    memberName: 'राकेश सिंह', constituency: 'सरेनी', district: 'रायबरेली',
    status: 'ग्राह्य', admissionDate: '2020-01-20', presentedDate: '2020-01-25',
    department: 'सिंचाई एवं जल संसाधन विभाग', departmentCode: 'IRR', forwardedDate: '2020-01-28',
    actionTakenReport: 'सिंचाई विभाग द्वारा नहर सफाई कार्य प्रारम्भ। निस्तारित।',
    meetingDates: meetingSlots([{ date: '2020-03-12', note: 'कार्य पूर्ण आख्या' }]),
    overallStatus: 'निस्तारित', subCommittee: 'उप समिति - 3', remarks: 'याची संतुष्ट।'
  },
  {
    serialNo: 14, petitionNo: '15', year: 2020, fileNo: '',
    subject: 'जनपद में खाद्यान्न वितरण प्रणाली (राशन) में अनियमितता एवं कोटेदार के विरुद्ध कार्यवाही हेतु याचिका।',
    memberName: 'मनोज सिंह', constituency: 'वाराणसी उत्तर', district: 'वाराणसी',
    status: 'अग्राह्य', admissionDate: '', presentedDate: '2020-08-05',
    department: 'खाद्य एवं रसद विभाग', departmentCode: 'FOOD', forwardedDate: '',
    actionTakenReport: 'प्रकरण न्यायालय में विचाराधीन होने के कारण याचिका अग्राह्य।',
    meetingDates: meetingSlots(), overallStatus: 'निस्तारित', subCommittee: '', remarks: 'अग्राह्य — याची को सूचित।'
  },
  {
    serialNo: 15, petitionNo: '28', year: 2021, fileNo: '412',
    subject: 'वन क्षेत्र में अवैध कटान रोकने एवं वृक्षारोपण कराये जाने के संबंध में याचिका।',
    memberName: 'नीरज सक्सेना', constituency: 'बरेली शहर', district: 'बरेली',
    status: 'ग्राह्य', admissionDate: '2021-03-08', presentedDate: '2021-03-12',
    department: 'वन विभाग', departmentCode: 'FOREST', forwardedDate: '2021-03-15',
    actionTakenReport: 'वन विभाग द्वारा क्षेत्रीय आख्या मांगी गई।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 2', remarks: ''
  },
  {
    serialNo: 16, petitionNo: '34', year: 2021, fileNo: '',
    subject: 'कृषि उपज मंडी में किसानों को उचित मूल्य एवं भुगतान समय से कराये जाने हेतु याचिका।',
    memberName: 'प्रवीण अग्रवाल', constituency: 'कोल', district: 'अलीगढ़',
    status: 'विचाराधीन', admissionDate: '', presentedDate: '2021-09-01',
    department: 'कृषि विभाग', departmentCode: 'AGRI', forwardedDate: '',
    actionTakenReport: 'ग्राह्यता पर समिति की बैठक में विचार प्रस्तावित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: '', remarks: ''
  },
  {
    serialNo: 17, petitionNo: '09', year: 2022, fileNo: '501',
    subject: 'थाना क्षेत्र में बढ़ती आपराधिक घटनाओं की रोकथाम एवं पुलिस गश्त बढ़ाये जाने के संबंध में याचिका।',
    memberName: 'विजय गुप्ता', constituency: 'आर्यनगर', district: 'कानपुर नगर',
    status: 'ग्राह्य', admissionDate: '2022-02-14', presentedDate: '2022-02-18',
    department: 'गृह विभाग', departmentCode: 'HOME', forwardedDate: '2022-02-20',
    actionTakenReport: 'गृह विभाग द्वारा पुलिस अधीक्षक से आख्या मांगी गई।',
    meetingDates: meetingSlots([{ date: '2022-05-30', note: 'गश्त बढ़ाई गई' }]),
    overallStatus: 'लंबित', subCommittee: 'उप समिति - 1', remarks: ''
  },
  {
    serialNo: 18, petitionNo: '17', year: 2022, fileNo: '',
    subject: 'ग्राम पंचायत निधि के दुरुपयोग एवं विकास कार्यों में अनियमितता की जांच कराये जाने हेतु याचिका।',
    memberName: 'सुनील वर्मा', constituency: 'सरोजनीनगर', district: 'लखनऊ',
    status: 'ग्राह्य', admissionDate: '2022-08-10', presentedDate: '2022-08-14',
    department: 'पंचायती राज विभाग', departmentCode: 'PANCH', forwardedDate: '2022-08-16',
    actionTakenReport: 'पंचायती राज विभाग द्वारा जांच प्रचलित।',
    meetingDates: meetingSlots(), overallStatus: 'लंबित', subCommittee: 'उप समिति - 3', remarks: ''
  }
]
