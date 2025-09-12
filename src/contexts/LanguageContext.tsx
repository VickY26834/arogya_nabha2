import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface Language {
  code: string;
  name: string;
  flag: string;
}

interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

const languages: Language[] = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" },
  { code: "pa", name: "ਪੰਜਾਬੀ", flag: "🇮🇳" },
  { code: "bn", name: "বাংলা", flag: "🇮🇳" },
  { code: "te", name: "తెలుగు", flag: "🇮🇳" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
  { code: "gu", name: "ગુજરાતી", flag: "🇮🇳" },
  { code: "mr", name: "मराठी", flag: "🇮🇳" },
];

const translations: Translations = {
  en: {
    // Common
    arogya_nabha: "Arogya Nabha",
    integrated_rural_health_platform: "Integrated Rural Health Platform",
    patient_portal: "Patient Portal",
    doctor_portal: "Doctor Portal",
    pharmacy_portal: "Pharmacy Portal",
    hospital_administration: "Hospital Administration",
    logout: "Logout",
    login: "Login",
    get_started: "Get Started",
    learn_more: "Learn More",
    view_demo: "View Demo",
    language: "Language",

    // Patient Dashboard
    symptom_checker: "Symptom Checker",
    ai_symptom_checker: "AI Symptom Checker",
    describe_symptoms: "Describe your symptoms",
    start_voice: "Start Voice",
    stop_checking: "Stop Checking",
    talking_with_ai_doctor: "Talking with AI doctor...",
    recommended_doctors: "Recommended Doctors",
    book_consultation: "Book Consultation",
    video_call: "Video Call",
    voice_call: "Voice Call",
    chat: "Chat",
    medicine_finder: "Medicine Finder",
    upload_prescription: "Upload Prescription",
    search_medicines: "Search Medicines",
    health_records: "Health Records",
    consultation_history: "Consultation History",
    prescriptions: "Prescriptions",
    available_doctors_patient: "Available Doctors",
    network_status: "Network Status",
    good_network: "Good Network",
    poor_network: "Poor Network",

    // Landing Page
    bridging_healthcare_gaps:
      "Bridging healthcare gaps in rural areas with AI-powered consultations, offline health records, and smart medicine finder technology.",
    quick_stats: "Quick Stats",
    active_doctors: "Active Doctors",
    patients_served: "Patients Served",
    consultations_today: "Consultations Today",
    features: "Features",
    ai_powered_consultations: "AI-Powered Consultations",
    ai_consultations_desc:
      "Get instant medical advice from AI doctors available 24/7",
    offline_health_records: "Offline Health Records",
    offline_records_desc:
      "Access your health data even without internet connection",
    smart_medicine_finder: "Smart Medicine Finder",
    medicine_finder_desc:
      "Find medicines and check availability at nearby pharmacies",
    abha_integration: "ABHA Integration",
    abha_desc:
      "Seamlessly integrated with India's Ayushman Bharat Digital Mission",
    technology: "Technology",
    built_with_modern_tech:
      "Built with modern technology for reliability and performance",
    call_to_action: "Ready to Transform Rural Healthcare?",
    cta_desc:
      "Join thousands of healthcare providers and patients already using Arogya Nabha",
    get_started_now: "Get Started Now",
    view_demo_landing: "View Demo",

    // Login Page
    select_role: "Select Role",
    patient: "Patient",
    doctor: "Doctor",
    pharmacy: "Pharmacy",
    admin: "Admin",
    abha_id_or_email: "ABHA ID or Email",
    password: "Password",
    sign_in: "Sign In",
    dont_have_abha: "Don't have an ABHA ID?",
    create_new_abha: "Create New ABHA ID (Official Site)",

    // Patient Dashboard Tabs
    consultation_tab: "Consultation",
    medicine_finder_tab: "Medicine Finder",
    health_records_tab: "Health Records",

    // Doctor Dashboard
    consultation_requests: "Consultation Requests",
    active_consultations: "Active Consultations",
    completed_consultations: "Completed Consultations",
    pending_requests: "Pending Requests",
    accept: "Accept",
    decline: "Decline",
    create_prescription: "Create Prescription",
    diagnosis: "Diagnosis",
    medicines: "Medicines",
    advice: "Advice",
    save_prescription: "Save Prescription",
    cancel: "Cancel",

    // Pharmacy Dashboard
    inventory_tab: "Inventory",
    alerts_tab: "Alerts",
    analytics_tab: "Analytics",
    total_medicines: "Total Medicines",
    in_stock: "In Stock",
    low_stock: "Low Stock",
    out_of_stock: "Out of Stock",
    refresh: "Refresh",
    search_medicine: "Search Medicine",
    add_stock: "Add Stock",
    restock: "Restock",

    // Admin Dashboard
    overview_tab: "Overview",
    doctors_tab: "Doctors",
    inventory_tab_admin: "Inventory",
    reports_tab: "Reports",
    available_doctors: "Available Doctors",
    todays_consultations: "Today's Consultations",
    hospital_medicines: "Hospital Medicines",
    stock_alerts: "Stock Alerts",
    recent_consultations: "Recent Consultations",
    quick_actions: "Quick Actions",
    add_doctor: "Add Doctor",
    update_stock: "Update Stock",
    schedule: "Schedule",
    refresh_data: "Refresh Data",

    // Additional missing translations
    recent_activity: "Recent Activity",
    latest_consultations: "Latest consultations and system activities",
    doctor_management: "Doctor Management",
    monitor_availability: "Monitor doctor availability and specializations",
    search_doctors: "Search doctors by name or specialization...",
    years_experience: "years experience",
    rating: "rating",
    available: "Available",
    busy: "Busy",
    view_profile: "View Profile",
    hospital_pharmacy_inventory: "Hospital Pharmacy Inventory",
    monitor_medicine_stock:
      "Monitor medicine stock levels at the hospital pharmacy",
    critical: "Critical",
    medicines_out_of_stock: "medicines out of stock",
    warning: "Warning",
    medicines_low_stock: "medicines low in stock",
    last_updated: "Last updated",
    units: "units",
    out_of_stock_status: "Out of stock",
    low_stock_status: "Low stock",
    in_stock_status: "In stock",
    consultation_reports: "Consultation Reports",
    total_requests: "Total Requests",
    completed: "Completed",
    pending: "Pending",
    system_health: "System Health",
    doctor_availability: "Doctor Availability",
    stock_health: "Stock Health",
    system_status: "System Status",
    operational: "Operational",
    all_systems_functioning: "All systems are functioning normally.",
    prescriptions_issued_today: "prescriptions issued today.",
    commonly_performed_tasks: "Commonly performed administrative tasks",
    feature_coming_soon: "Feature Coming Soon",
    feature_available_next_update:
      "This feature will be available in the next update",
    refresh_button: "Refresh",
    doctor_status_updated: "Doctor Status Updated",
    is_now: "is now",
    choose_your_role: "Choose your role",
    profile: "Profile",

    // Landing Page Additional Translations
    available_24_7: "Available",
    specialties: "Specialties",
    digital: "Digital",
    comprehensive_healthcare_solutions: "Comprehensive Healthcare Solutions",
    platform_provides_integrated:
      "Our platform provides integrated healthcare services designed specifically for rural communities, ensuring accessible and quality medical care.",
    for_patients: "For Patients",
    for_doctors: "For Doctors",
    for_pharmacies: "For Pharmacies",
    for_administrators: "For Administrators",
    ai_powered_consultations_landing: "AI-Powered Consultations",
    connect_with_doctors_instantly:
      "Connect with doctors instantly through video or chat consultations",
    abha_id_integration_landing: "ABHA ID Integration",
    offline_health_records_landing: "Offline Health Records",
    smart_medicine_finder_landing: "Smart Medicine Finder",
    digital_consultation_hub: "Digital Consultation Hub",
    manage_patient_consultations:
      "Manage patient consultations and prescriptions digitally",
    patient_request_management: "Patient Request Management",
    digital_prescriptions: "Digital Prescriptions",
    abha_record_integration: "ABHA Record Integration",
    smart_inventory: "Smart Inventory",
    real_time_stock_management:
      "Real-time stock management and medicine availability",
    live_stock_updates: "Live Stock Updates",
    low_stock_alerts: "Low Stock Alerts",
    network_integration: "Network Integration",
    hospital_management: "Hospital Management",
    comprehensive_oversight:
      "Comprehensive oversight of hospital operations and staff",
    doctor_management_landing: "Doctor Management",
    inventory_oversight: "Inventory Oversight",
    analytics_dashboard: "Analytics Dashboard",
    built_for_rural_healthcare: "Built for Rural Healthcare",
    advanced_technology_designed:
      "Advanced technology designed to work in challenging rural environments with limited connectivity and infrastructure.",
    offline_first_design: "Offline-First Design",
    access_health_records:
      "Access health records and essential features even without internet connectivity",
    low_bandwidth_optimization: "Low-Bandwidth Optimization",
    adaptive_consultation_modes:
      "Adaptive consultation modes that work efficiently on slow connections",
    abha_integration_landing: "ABHA Integration",
    seamless_integration:
      "Seamless integration with India's Ayushman Bharat Health Account system",
    ready_to_transform: "Ready to Transform Rural Healthcare?",
    join_arogya_nabha:
      "Join the Arogya Nabha platform today and experience the future of accessible healthcare in rural communities.",
    get_started_today: "Get Started Today",
    view_demo_cta: "View Demo",
    transforming_rural_healthcare:
      "© 2024 Arogya Nabha. Transforming rural healthcare through technology.",
    built_with_love: "Built with ❤️ for rural communities in India",
  },
  hi: {
    // Common
    arogya_nabha: "आरोग्य नभा",
    integrated_rural_health_platform: "एकीकृत ग्रामीण स्वास्थ्य प्लेटफॉर्म",
    patient_portal: "रोगी पोर्टल",
    doctor_portal: "डॉक्टर पोर्टल",
    pharmacy_portal: "फार्मेसी पोर्टल",
    hospital_administration: "अस्पताल प्रशासन",
    logout: "लॉग आउट",
    login: "लॉग इन",
    get_started: "शुरू करें",
    learn_more: "और जानें",
    view_demo: "डेमो देखें",
    language: "भाषा",

    // Patient Dashboard
    symptom_checker: "लक्षण जांचकर्ता",
    ai_symptom_checker: "AI लक्षण जांचकर्ता",
    describe_symptoms: "अपने लक्षणों का वर्णन करें",
    start_voice: "आवाज शुरू करें",
    stop_checking: "जांच बंद करें",
    talking_with_ai_doctor: "AI डॉक्टर से बात कर रहे हैं...",
    recommended_doctors: "सुझाए गए डॉक्टर",
    book_consultation: "परामर्श बुक करें",
    video_call: "वीडियो कॉल",
    voice_call: "आवाज कॉल",
    chat: "चैट",
    medicine_finder: "दवा खोजक",
    upload_prescription: "पर्चे अपलोड करें",
    search_medicines: "दवाएं खोजें",
    health_records: "स्वास्थ्य रिकॉर्ड",
    consultation_history: "परामर्श इतिहास",
    prescriptions: "पर्चे",
    available_doctors_patient: "उपलब्ध डॉक्टर",
    network_status: "नेटवर्क स्थिति",
    good_network: "अच्छा नेटवर्क",
    poor_network: "खराब नेटवर्क",

    // Landing Page
    bridging_healthcare_gaps:
      "AI-संचालित परामर्श, ऑफलाइन स्वास्थ्य रिकॉर्ड और स्मार्ट दवा खोजक तकनीक के साथ ग्रामीण क्षेत्रों में स्वास्थ्य सेवा के अंतराल को पाटना।",
    quick_stats: "त्वरित आंकड़े",
    active_doctors: "सक्रिय डॉक्टर",
    patients_served: "रोगियों की सेवा",
    consultations_today: "आज के परामर्श",
    features: "विशेषताएं",
    ai_powered_consultations: "AI-संचालित परामर्श",
    ai_consultations_desc:
      "24/7 उपलब्ध AI डॉक्टरों से तत्काल चिकित्सा सलाह प्राप्त करें",
    offline_health_records: "ऑफलाइन स्वास्थ्य रिकॉर्ड",
    offline_records_desc:
      "इंटरनेट कनेक्शन के बिना भी अपने स्वास्थ्य डेटा तक पहुंचें",
    smart_medicine_finder: "स्मार्ट दवा खोजक",
    medicine_finder_desc:
      "दवाएं खोजें और पास की फार्मेसियों में उपलब्धता जांचें",
    abha_integration: "ABHA एकीकरण",
    abha_desc: "भारत के आयुष्मान भारत डिजिटल मिशन के साथ निर्बाध रूप से एकीकृत",
    technology: "तकनीक",
    built_with_modern_tech:
      "विश्वसनीयता और प्रदर्शन के लिए आधुनिक तकनीक के साथ निर्मित",
    call_to_action: "ग्रामीण स्वास्थ्य सेवा को बदलने के लिए तैयार हैं?",
    cta_desc:
      "हजारों स्वास्थ्य सेवा प्रदाताओं और रोगियों के साथ जुड़ें जो पहले से ही आरोग्य नभा का उपयोग कर रहे हैं",
    get_started_now: "अभी शुरू करें",
    view_demo_landing: "डेमो देखें",

    // Login Page
    select_role: "भूमिका चुनें",
    patient: "रोगी",
    doctor: "डॉक्टर",
    pharmacy: "फार्मेसी",
    admin: "एडमिन",
    abha_id_or_email: "ABHA ID या ईमेल",
    password: "पासवर्ड",
    sign_in: "साइन इन",
    dont_have_abha: "ABHA ID नहीं है?",
    create_new_abha: "नया ABHA ID बनाएं (आधिकारिक साइट)",

    // Patient Dashboard Tabs
    consultation_tab: "परामर्श",
    medicine_finder_tab: "दवा खोजक",
    health_records_tab: "स्वास्थ्य रिकॉर्ड",

    // Doctor Dashboard
    consultation_requests: "परामर्श अनुरोध",
    active_consultations: "सक्रिय परामर्श",
    completed_consultations: "पूर्ण परामर्श",
    pending_requests: "लंबित अनुरोध",
    accept: "स्वीकार करें",
    decline: "अस्वीकार करें",
    create_prescription: "पर्चा बनाएं",
    diagnosis: "निदान",
    medicines: "दवाएं",
    advice: "सलाह",
    save_prescription: "पर्चा सहेजें",
    cancel: "रद्द करें",

    // Pharmacy Dashboard
    inventory_tab: "इन्वेंटरी",
    alerts_tab: "अलर्ट",
    analytics_tab: "विश्लेषण",
    total_medicines: "कुल दवाएं",
    in_stock: "स्टॉक में",
    low_stock: "कम स्टॉक",
    out_of_stock: "स्टॉक खत्म",
    refresh: "रिफ्रेश करें",
    search_medicine: "दवा खोजें",
    add_stock: "स्टॉक जोड़ें",
    restock: "पुनः स्टॉक करें",

    // Admin Dashboard
    overview_tab: "अवलोकन",
    doctors_tab: "डॉक्टर",
    inventory_tab_admin: "इन्वेंटरी",
    reports_tab: "रिपोर्ट",
    available_doctors: "उपलब्ध डॉक्टर",
    todays_consultations: "आज के परामर्श",
    hospital_medicines: "अस्पताल की दवाएं",
    stock_alerts: "स्टॉक अलर्ट",
    recent_consultations: "हाल के परामर्श",
    quick_actions: "त्वरित क्रियाएं",
    add_doctor: "डॉक्टर जोड़ें",
    update_stock: "स्टॉक अपडेट करें",
    schedule: "शेड्यूल",
    refresh_data: "डेटा रिफ्रेश करें",

    // Additional missing translations
    recent_activity: "हाल की गतिविधि",
    latest_consultations: "नवीनतम परामर्श और सिस्टम गतिविधियां",
    doctor_management: "डॉक्टर प्रबंधन",
    monitor_availability: "डॉक्टर उपलब्धता और विशेषज्ञता की निगरानी करें",
    search_doctors: "नाम या विशेषज्ञता से डॉक्टर खोजें...",
    years_experience: "वर्षों का अनुभव",
    rating: "रेटिंग",
    available: "उपलब्ध",
    busy: "व्यस्त",
    view_profile: "प्रोफाइल देखें",
    hospital_pharmacy_inventory: "अस्पताल फार्मेसी इन्वेंटरी",
    monitor_medicine_stock:
      "अस्पताल फार्मेसी में दवा स्टॉक स्तर की निगरानी करें",
    critical: "गंभीर",
    medicines_out_of_stock: "दवाएं स्टॉक से बाहर",
    warning: "चेतावनी",
    medicines_low_stock: "दवाएं कम स्टॉक में",
    last_updated: "अंतिम अपडेट",
    units: "इकाइयां",
    out_of_stock_status: "स्टॉक खत्म",
    low_stock_status: "कम स्टॉक",
    in_stock_status: "स्टॉक में",
    consultation_reports: "परामर्श रिपोर्ट",
    total_requests: "कुल अनुरोध",
    completed: "पूर्ण",
    pending: "लंबित",
    system_health: "सिस्टम स्वास्थ्य",
    doctor_availability: "डॉक्टर उपलब्धता",
    stock_health: "स्टॉक स्वास्थ्य",
    system_status: "सिस्टम स्थिति",
    operational: "संचालनात्मक",
    all_systems_functioning: "सभी सिस्टम सामान्य रूप से कार्य कर रहे हैं।",
    prescriptions_issued_today: "आज जारी किए गए पर्चे।",
    commonly_performed_tasks: "सामान्य रूप से किए जाने वाले प्रशासनिक कार्य",
    feature_coming_soon: "फीचर जल्द आ रहा है",
    feature_available_next_update: "यह फीचर अगले अपडेट में उपलब्ध होगा",
    refresh_button: "रिफ्रेश करें",
    doctor_status_updated: "डॉक्टर स्थिति अपडेट की गई",
    is_now: "अब है",
    choose_your_role: "अपनी भूमिका चुनें",
    profile: "प्रोफाइल",

    // Landing Page Additional Translations
    available_24_7: "उपलब्ध",
    specialties: "विशेषज्ञताएं",
    digital: "डिजिटल",
    comprehensive_healthcare_solutions: "व्यापक स्वास्थ्य सेवा समाधान",
    platform_provides_integrated:
      "हमारा प्लेटफॉर्म ग्रामीण समुदायों के लिए विशेष रूप से डिज़ाइन किए गए एकीकृत स्वास्थ्य सेवाएं प्रदान करता है, सुलभ और गुणवत्तापूर्ण चिकित्सा देखभाल सुनिश्चित करता है।",
    for_patients: "रोगियों के लिए",
    for_doctors: "डॉक्टरों के लिए",
    for_pharmacies: "फार्मेसियों के लिए",
    for_administrators: "प्रशासकों के लिए",
    ai_powered_consultations_landing: "AI-संचालित परामर्श",
    connect_with_doctors_instantly:
      "वीडियो या चैट परामर्श के माध्यम से डॉक्टरों से तुरंत जुड़ें",
    abha_id_integration_landing: "ABHA ID एकीकरण",
    offline_health_records_landing: "ऑफलाइन स्वास्थ्य रिकॉर्ड",
    smart_medicine_finder_landing: "स्मार्ट दवा खोजक",
    digital_consultation_hub: "डिजिटल परामर्श केंद्र",
    manage_patient_consultations:
      "रोगी परामर्श और पर्चे को डिजिटल रूप से प्रबंधित करें",
    patient_request_management: "रोगी अनुरोध प्रबंधन",
    digital_prescriptions: "डिजिटल पर्चे",
    abha_record_integration: "ABHA रिकॉर्ड एकीकरण",
    smart_inventory: "स्मार्ट इन्वेंटरी",
    real_time_stock_management: "रियल-टाइम स्टॉक प्रबंधन और दवा उपलब्धता",
    live_stock_updates: "लाइव स्टॉक अपडेट",
    low_stock_alerts: "कम स्टॉक अलर्ट",
    network_integration: "नेटवर्क एकीकरण",
    hospital_management: "अस्पताल प्रबंधन",
    comprehensive_oversight:
      "अस्पताल संचालन और कर्मचारियों का व्यापक पर्यवेक्षण",
    doctor_management_landing: "डॉक्टर प्रबंधन",
    inventory_oversight: "इन्वेंटरी पर्यवेक्षण",
    analytics_dashboard: "विश्लेषण डैशबोर्ड",
    built_for_rural_healthcare: "ग्रामीण स्वास्थ्य सेवा के लिए निर्मित",
    advanced_technology_designed:
      "सीमित कनेक्टिविटी और बुनियादी ढांचे के साथ चुनौतीपूर्ण ग्रामीण वातावरण में काम करने के लिए डिज़ाइन की गई उन्नत तकनीक।",
    offline_first_design: "ऑफलाइन-फर्स्ट डिज़ाइन",
    access_health_records:
      "इंटरनेट कनेक्टिविटी के बिना भी स्वास्थ्य रिकॉर्ड और आवश्यक सुविधाओं तक पहुंचें",
    low_bandwidth_optimization: "कम-बैंडविड्थ अनुकूलन",
    adaptive_consultation_modes:
      "धीमे कनेक्शन पर कुशलता से काम करने वाले अनुकूली परामर्श मोड",
    abha_integration_landing: "ABHA एकीकरण",
    seamless_integration:
      "भारत के आयुष्मान भारत स्वास्थ्य खाता प्रणाली के साथ निर्बाध एकीकरण",
    ready_to_transform: "ग्रामीण स्वास्थ्य सेवा को बदलने के लिए तैयार हैं?",
    join_arogya_nabha:
      "आज ही आरोग्य नभा प्लेटफॉर्म से जुड़ें और ग्रामीण समुदायों में सुलभ स्वास्थ्य सेवा के भविष्य का अनुभव करें।",
    get_started_today: "आज ही शुरू करें",
    view_demo_cta: "डेमो देखें",
    transforming_rural_healthcare:
      "© 2024 आरोग्य नभा। तकनीक के माध्यम से ग्रामीण स्वास्थ्य सेवा को बदलना।",
    built_with_love: "भारत के ग्रामीण समुदायों के लिए ❤️ के साथ निर्मित",
  },
  pa: {
    // Common
    arogya_nabha: "ਆਰੋਗਿਆ ਨਭਾ",
    integrated_rural_health_platform: "ਇਕੀਕ੍ਰਿਤ ਪੇਂਡੂ ਸਿਹਤ ਪਲੇਟਫਾਰਮ",
    patient_portal: "ਮਰੀਜ਼ ਪੋਰਟਲ",
    doctor_portal: "ਡਾਕਟਰ ਪੋਰਟਲ",
    pharmacy_portal: "ਫਾਰਮੇਸੀ ਪੋਰਟਲ",
    hospital_administration: "ਹਸਪਤਾਲ ਪ੍ਰਸ਼ਾਸਨ",
    logout: "ਲੌਗ ਆਉਟ",
    login: "ਲੌਗ ਇਨ",
    get_started: "ਸ਼ੁਰੂ ਕਰੋ",
    learn_more: "ਹੋਰ ਜਾਣੋ",
    view_demo: "ਡੈਮੋ ਦੇਖੋ",
    language: "ਭਾਸ਼ਾ",

    // Patient Dashboard
    symptom_checker: "ਲੱਛਣ ਜਾਂਚਕ",
    ai_symptom_checker: "AI ਲੱਛਣ ਜਾਂਚਕ",
    describe_symptoms: "ਆਪਣੇ ਲੱਛਣਾਂ ਦਾ ਵਰਣਨ ਕਰੋ",
    start_voice: "ਆਵਾਜ਼ ਸ਼ੁਰੂ ਕਰੋ",
    stop_checking: "ਜਾਂਚ ਬੰਦ ਕਰੋ",
    talking_with_ai_doctor: "AI ਡਾਕਟਰ ਨਾਲ ਗੱਲ ਕਰ ਰਹੇ ਹਨ...",
    recommended_doctors: "ਸੁਝਾਏ ਗਏ ਡਾਕਟਰ",
    book_consultation: "ਸਲਾਹ ਬੁੱਕ ਕਰੋ",
    video_call: "ਵੀਡੀਓ ਕਾਲ",
    voice_call: "ਆਵਾਜ਼ ਕਾਲ",
    chat: "ਚੈਟ",
    medicine_finder: "ਦਵਾਈ ਖੋਜਕ",
    upload_prescription: "ਪ੍ਰਿਸਕ੍ਰਿਪਸ਼ਨ ਅਪਲੋਡ ਕਰੋ",
    search_medicines: "ਦਵਾਈਆਂ ਖੋਜੋ",
    health_records: "ਸਿਹਤ ਰਿਕਾਰਡ",
    consultation_history: "ਸਲਾਹ ਇਤਿਹਾਸ",
    prescriptions: "ਪ੍ਰਿਸਕ੍ਰਿਪਸ਼ਨ",
    available_doctors: "ਉਪਲਬਧ ਡਾਕਟਰ",
    network_status: "ਨੈੱਟਵਰਕ ਸਥਿਤੀ",
    good_network: "ਚੰਗਾ ਨੈੱਟਵਰਕ",
    poor_network: "ਖਰਾਬ ਨੈੱਟਵਰਕ",
  },
};

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  languages: Language[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>(
    languages[0]
  );

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem("selectedLanguage");
    if (savedLanguage) {
      const lang = languages.find((l) => l.code === savedLanguage);
      if (lang) {
        setCurrentLanguage(lang);
      }
    }
  }, []);

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem("selectedLanguage", language.code);
  };

  const t = (key: string): string => {
    return (
      translations[currentLanguage.code]?.[key] ||
      translations["en"][key] ||
      key
    );
  };

  return (
    <LanguageContext.Provider
      value={{ currentLanguage, setLanguage, t, languages }}
    >
      {children}
    </LanguageContext.Provider>
  );
};
