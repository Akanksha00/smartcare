/**
 * MediBot - AI Health Assistant Service
 * DEMO MODE: This service provides predefined responses for demonstration purposes.
 * 
 * IMPORTANT: This is a demo implementation with predefined responses.
 * For production, integrate with ChatGPT API, Claude API, or Gemini API
 * through a secure backend service to protect API keys.
 * 
 * Healthcare Safety Notice:
 * - This chatbot provides educational information only
 * - It does not diagnose diseases or prescribe medications
 * - It is not a substitute for professional medical advice
 * - Emergency symptoms should be directed to emergency services
 */

const chatbotResponses = {
  greetings: [
    "Hello! I'm MediBot, your smart health assistant. How can I help you today?",
    "Hi there! I'm here to help with your health-related questions. What would you like to know?",
    "Welcome to SmartCare! I'm MediBot, your AI health assistant. Ask me anything about health and wellness."
  ],
  
  symptoms: {
    fever: "Common symptoms of fever include:\n• High body temperature (above 100.4°F or 38°C)\n• Chills and shivering\n• Sweating\n• Headache\n• Muscle aches\n• Loss of appetite\n• Fatigue\n\nIf your fever is very high (above 103°F) or lasts more than 3 days, please consult a doctor immediately.",
    headache: "Common headache symptoms include:\n• Pain or pressure in the head\n• Throbbing or pulsing sensation\n• Sensitivity to light and sound\n• Nausea\n\nFor severe headaches with vision changes, confusion, or neck stiffness, seek emergency care.",
    cough: "Common cough symptoms include:\n• Dry or productive cough\n• Chest tightness\n• Sore throat\n• Runny or stuffy nose\n\nIf you have difficulty breathing, chest pain, or cough up blood, seek immediate medical attention.",
    cold: "Common cold symptoms include:\n• Runny or stuffy nose\n• Sore throat\n• Cough\n• Congestion\n• Mild body aches\n• Sneezing\n\nMost colds resolve within 7-10 days. Seek medical care if symptoms worsen or you have high fever.",
    stomach_pain: "Stomach pain symptoms vary by cause:\n• Cramping or sharp pain\n• Bloating\n• Nausea or vomiting\n• Diarrhea or constipation\n\nSevere abdominal pain with fever, vomiting blood, or inability to pass stool requires emergency care."
  },
  
  conditions: {
    diabetes: "Diabetes is a chronic condition that affects how your body processes blood sugar (glucose).\n\nTypes:\n• Type 1: Body doesn't produce insulin\n• Type 2: Body doesn't use insulin properly\n• Gestational: Develops during pregnancy\n\nCommon symptoms:\n• Increased thirst and urination\n• Extreme fatigue\n• Blurred vision\n• Slow wound healing\n\nManagement includes diet, exercise, medication, and regular monitoring. Consult an endocrinologist for proper diagnosis and treatment.",
    hypertension: "Hypertension (high blood pressure) is when blood force against artery walls is too high.\n\nNormal blood pressure: Below 120/80 mmHg\nHigh blood pressure: 130/80 mmHg or higher\n\nRisk factors:\n• Age, family history\n• Obesity, sedentary lifestyle\n• High sodium diet\n• Smoking, alcohol\n\nManagement includes lifestyle changes, medication, and regular monitoring. Consult a cardiologist.",
    asthma: "Asthma is a chronic condition affecting airways, causing breathing difficulties.\n\nSymptoms:\n• Shortness of breath\n• Wheezing\n• Chest tightness\n• Coughing (especially at night)\n\nTriggers include allergens, exercise, cold air, and stress. Treatment involves inhalers, avoiding triggers, and having an action plan. Consult a pulmonologist.",
    arthritis: "Arthritis is inflammation of joints causing pain and stiffness.\n\nTypes:\n• Osteoarthritis: Wear and tear\n• Rheumatoid arthritis: Autoimmune\n• Gout: Uric acid crystals\n\nSymptoms:\n• Joint pain and stiffness\n• Swelling and redness\n• Reduced range of motion\n\nTreatment includes medication, physical therapy, and lifestyle changes. Consult an orthopedic specialist or rheumatologist."
  },
  
  tests: {
    cbc: "Complete Blood Count (CBC) is a common blood test that measures:\n• Red blood cells (carry oxygen)\n• White blood cells (fight infection)\n• Hemoglobin (oxygen-carrying protein)\n• Platelets (blood clotting)\n\nIt helps diagnose conditions like anemia, infections, and leukemia. Fasting is usually not required. Results are typically available within 24 hours.",
    lipid_profile: "Lipid Profile measures cholesterol levels:\n• Total cholesterol\n• LDL (bad cholesterol)\n• HDL (good cholesterol)\n• Triglycerides\n\nIt assesses heart disease risk. Fasting for 9-12 hours is usually required. Normal LDL is below 100 mg/dL, HDL above 40 mg/dL for men and 50 mg/dL for women.",
    thyroid: "Thyroid Function Test measures:\n• TSH (Thyroid Stimulating Hormone)\n• T3 (Triiodothyronine)\n• T4 (Thyroxine)\n\nIt diagnoses hypothyroidism (underactive) and hyperthyroidism (overactive). Symptoms include fatigue, weight changes, and mood swings. No fasting required typically.",
    hba1c: "HbA1c test measures average blood sugar over 2-3 months.\n\nNormal: Below 5.7%\nPrediabetes: 5.7% - 6.4%\nDiabetes: 6.5% or higher\n\nNo fasting required. It's used for diabetes diagnosis and monitoring. Consult an endocrinologist for interpretation."
  },
  
  specialists: {
    skin: "For skin problems, you should consult a:\n• Dermatologist - Specializes in skin, hair, and nail conditions\n\nCommon conditions treated:\n• Acne, eczema, psoriasis\n• Skin infections\n• Allergic reactions\n• Skin cancer screening\n• Cosmetic procedures",
    heart: "For heart problems, you should consult a:\n• Cardiologist - Specializes in heart and blood vessel conditions\n\nCommon conditions treated:\n• Heart disease, arrhythmias\n• High blood pressure\n• Heart failure\n• Congenital heart defects\n• Preventive cardiology",
    brain: "For brain/nervous system problems, you should consult a:\n• Neurologist - Specializes in brain, spine, and nervous system\n\nCommon conditions treated:\n• Stroke, epilepsy\n• Migraines, headaches\n• Parkinson's disease\n• Multiple sclerosis\n• Memory disorders",
    bones: "For bone and joint problems, you should consult a:\n• Orthopedic Surgeon - Specializes in musculoskeletal system\n\nCommon conditions treated:\n• Fractures, sprains\n• Arthritis\n• Sports injuries\n• Joint replacement\n• Back pain",
    children: "For children's health, you should consult a:\n• Pediatrician - Specializes in infant, child, and adolescent health\n\nServices include:\n• Well-child checkups\n• Vaccinations\n• Developmental assessments\n• Childhood illnesses\n• Growth monitoring",
    mental: "For mental health concerns, you should consult a:\n• Psychiatrist - Medical doctor specializing in mental health\n• Psychologist - Provides therapy and counseling\n\nCommon conditions treated:\n• Depression, anxiety\n• Bipolar disorder\n• PTSD\n• Addiction\n• Eating disorders"
  },
  
  nutrition: {
    water: "Benefits of drinking enough water:\n• Maintains body temperature\n• Lubricates joints\n• Protects spinal cord and tissues\n• Helps eliminate waste\n• Improves skin health\n• Boosts brain function\n\nRecommendation: 8 glasses (2 liters) daily. More if active or in hot weather. Signs of dehydration include thirst, dark urine, and fatigue.",
    vitamins: "Essential vitamins and their sources:\n\nVitamin A: Carrots, sweet potatoes, leafy greens\nVitamin B: Whole grains, meat, eggs\nVitamin C: Citrus fruits, bell peppers\nVitamin D: Sunlight, fatty fish, fortified foods\nVitamin E: Nuts, seeds, vegetable oils\nVitamin K: Leafy greens, broccoli\n\nDeficiency can cause various health issues. Consult a nutritionist for personalized advice.",
    protein: "Importance of protein:\n• Builds and repairs tissues\n• Makes enzymes and hormones\n• Supports immune function\n• Provides energy\n\nGood sources:\n• Lean meats, fish, eggs\n• Legumes, nuts, seeds\n• Dairy products\n• Quinoa, tofu\n\nAdults need about 0.8g per kg body weight daily.",
    fiber: "Benefits of dietary fiber:\n• Promotes digestive health\n• Helps maintain healthy weight\n• Lowers cholesterol\n• Regulates blood sugar\n\nGood sources:\n• Whole grains\n• Fruits and vegetables\n• Legumes, nuts, seeds\n\nRecommendation: 25-30g daily for adults. Increase gradually with plenty of water."
  },
  
  fitness: {
    exercise: "Benefits of regular exercise:\n• Improves cardiovascular health\n• Strengthens muscles and bones\n• Helps maintain healthy weight\n• Reduces stress and anxiety\n• Improves sleep quality\n• Boosts energy levels\n\nRecommendation: 150 minutes moderate or 75 minutes vigorous activity weekly. Include strength training twice weekly.",
    yoga: "Benefits of yoga:\n• Improves flexibility and balance\n• Reduces stress and anxiety\n• Enhances muscle strength\n• Promotes relaxation\n• Improves respiratory function\n\nPopular types:\n• Hatha - Gentle, basic\n• Vinyasa - Flowing sequences\n• Iyengar - Precise alignment\n• Bikram - Hot yoga\n\nAlways practice with a qualified instructor, especially if you have health conditions.",
    walking: "Benefits of walking:\n• Low-impact, accessible exercise\n• Improves heart health\n• Helps manage weight\n• Reduces stress\n• Strengthens bones\n\nTips:\n• Aim for 10,000 steps daily\n• Maintain good posture\n• Wear comfortable shoes\n• Vary your route\n• Walk with friends for motivation"
  },
  
  sleep: {
    importance: "Importance of quality sleep:\n• Allows body to repair and rejuvenate\n• Supports brain function and memory\n• Strengthens immune system\n• Helps maintain healthy weight\n• Reduces risk of chronic diseases\n• Improves mood and mental health\n\nAdults need 7-9 hours nightly. Poor sleep is linked to diabetes, heart disease, and depression.",
    tips: "Tips for better sleep:\n• Maintain consistent sleep schedule\n• Create a relaxing bedtime routine\n• Keep bedroom cool, dark, and quiet\n• Avoid screens 1 hour before bed\n• Limit caffeine and alcohol\n• Exercise regularly (but not before bed)\n• Consider white noise or earplugs\n\nIf sleep problems persist, consult a sleep specialist.",
    disorders: "Common sleep disorders:\n\nInsomnia: Difficulty falling or staying asleep\n• Causes: Stress, anxiety, medications\n• Treatment: Sleep hygiene, therapy, medication\n\nSleep Apnea: Breathing pauses during sleep\n• Symptoms: Snoring, gasping, daytime fatigue\n• Treatment: CPAP, lifestyle changes\n\nRestless Leg Syndrome: Urge to move legs\n• Treatment: Lifestyle changes, medication\n\nConsult a sleep specialist for diagnosis and treatment."
  },
  
  general: {
    first_aid: "Basic First Aid Tips:\n\nCuts and Scrapes:\n• Clean with water\n• Apply antibiotic ointment\n• Cover with bandage\n\nBurns:\n• Cool with running water\n• Don't apply ice directly\n• Cover loosely with sterile bandage\n\nSprains:\n• RICE method: Rest, Ice, Compression, Elevation\n• Don't apply heat initially\n\nFor severe injuries, seek emergency care immediately.",
    blood_pressure: "Blood pressure measures force of blood against artery walls.\n\nSystolic (top number): Pressure when heart beats\nDiastolic (bottom number): Pressure when heart rests\n\nCategories:\n• Normal: Below 120/80\n• Elevated: 120-129/<80\n• High Stage 1: 130-139/80-89\n• High Stage 2: 140+/90+\n\nHigh blood pressure can lead to heart disease, stroke, kidney damage. Regular monitoring is essential.",
    immunity: "Ways to boost immunity:\n• Eat a balanced diet rich in fruits and vegetables\n• Exercise regularly\n• Get adequate sleep (7-9 hours)\n• Manage stress through meditation or yoga\n• Stay hydrated\n• Avoid smoking and limit alcohol\n• Maintain healthy weight\n• Get recommended vaccinations\n• Practice good hygiene\n\nNo single food or supplement can prevent illness. A healthy lifestyle is key.",
    stress: "Stress management techniques:\n\nMindfulness:\n• Meditation (5-10 minutes daily)\n• Deep breathing exercises\n• Progressive muscle relaxation\n\nPhysical:\n• Regular exercise\n• Yoga or tai chi\n• Nature walks\n\nLifestyle:\n• Prioritize tasks\n• Set boundaries\n• Connect with loved ones\n• Get adequate sleep\n• Limit caffeine\n\nIf stress becomes overwhelming, consider speaking with a mental health professional."
  },
  
  emergency: {
    warning: "⚠️ EMERGENCY WARNING ⚠️\n\nIf you or someone else is experiencing:\n• Chest pain or pressure\n• Difficulty breathing\n• Severe bleeding\n• Loss of consciousness\n• Sudden severe headache\n• Slurred speech or paralysis\n• Severe allergic reaction\n\nCALL EMERGENCY SERVICES IMMEDIATELY:\n• India: 112\n• Ambulance: 102\n\nThis chatbot cannot handle emergencies. Please seek immediate medical attention."
  },
  
  disclaimer: "⚠️ IMPORTANT MEDICAL DISCLAIMER ⚠️\n\nThe information provided by MediBot is for educational purposes only and is not intended as:\n• Medical advice\n• Diagnosis of any condition\n• Prescription of medications\n• Substitute for professional medical care\n\nAlways consult a qualified healthcare provider for:\n• Medical diagnosis\n• Treatment decisions\n• Prescription medications\n• Emergency medical situations\n\nYour health is important - don't rely solely on AI for medical decisions."
};

const suggestedQuestions = [
  "What are common symptoms of fever?",
  "What is diabetes?",
  "What is a CBC test?",
  "How can I improve my sleep?",
  "Which doctor should I consult for skin problems?",
  "What are the benefits of drinking water?",
  "What is blood pressure?",
  "How can I maintain a healthy lifestyle?"
];

/**
 * Get bot response based on user message
 * @param {string} message - User's message
 * @returns {string} - Bot's response
 */
export const getBotResponse = (message) => {
  const lowerMessage = message.toLowerCase().trim();
  
  // Check for emergency keywords
  const emergencyKeywords = ['emergency', 'chest pain', 'heart attack', 'can\'t breathe', 'unconscious', 'severe bleeding', 'stroke'];
  if (emergencyKeywords.some(keyword => lowerMessage.includes(keyword))) {
    return chatbotResponses.emergency.warning;
  }
  
  // Check for greetings
  const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];
  if (greetings.some(greeting => lowerMessage.startsWith(greeting))) {
    return chatbotResponses.greetings[Math.floor(Math.random() * chatbotResponses.greetings.length)];
  }
  
  // Check for symptom-related queries
  if (lowerMessage.includes('fever') || lowerMessage.includes('temperature')) {
    return chatbotResponses.symptoms.fever;
  }
  if (lowerMessage.includes('headache') || lowerMessage.includes('migraine')) {
    return chatbotResponses.symptoms.headache;
  }
  if (lowerMessage.includes('cough')) {
    return chatbotResponses.symptoms.cough;
  }
  if (lowerMessage.includes('cold') || lowerMessage.includes('flu')) {
    return chatbotResponses.symptoms.cold;
  }
  if (lowerMessage.includes('stomach') || lowerMessage.includes('abdominal') || lowerMessage.includes('belly')) {
    return chatbotResponses.symptoms.stomach_pain;
  }
  
  // Check for condition-related queries
  if (lowerMessage.includes('diabetes') || lowerMessage.includes('sugar')) {
    return chatbotResponses.conditions.diabetes;
  }
  if (lowerMessage.includes('blood pressure') || lowerMessage.includes('hypertension') || lowerMessage.includes('bp')) {
    return chatbotResponses.conditions.hypertension;
  }
  if (lowerMessage.includes('asthma') || lowerMessage.includes('breathing')) {
    return chatbotResponses.conditions.asthma;
  }
  if (lowerMessage.includes('arthritis') || lowerMessage.includes('joint pain')) {
    return chatbotResponses.conditions.arthritis;
  }
  
  // Check for test-related queries
  if (lowerMessage.includes('cbc') || lowerMessage.includes('blood count')) {
    return chatbotResponses.tests.cbc;
  }
  if (lowerMessage.includes('lipid') || lowerMessage.includes('cholesterol')) {
    return chatbotResponses.tests.lipid_profile;
  }
  if (lowerMessage.includes('thyroid') || lowerMessage.includes('tsh')) {
    return chatbotResponses.tests.thyroid;
  }
  if (lowerMessage.includes('hba1c') || lowerMessage.includes('a1c')) {
    return chatbotResponses.tests.hba1c;
  }
  
  // Check for specialist queries
  if (lowerMessage.includes('skin') || lowerMessage.includes('dermat')) {
    return chatbotResponses.specialists.skin;
  }
  if (lowerMessage.includes('heart') || lowerMessage.includes('cardio')) {
    return chatbotResponses.specialists.heart;
  }
  if (lowerMessage.includes('brain') || lowerMessage.includes('neuro') || lowerMessage.includes('head')) {
    return chatbotResponses.specialists.brain;
  }
  if (lowerMessage.includes('bone') || lowerMessage.includes('joint') || lowerMessage.includes('ortho')) {
    return chatbotResponses.specialists.bones;
  }
  if (lowerMessage.includes('child') || lowerMessage.includes('kid') || lowerMessage.includes('pediatric')) {
    return chatbotResponses.specialists.children;
  }
  if (lowerMessage.includes('mental') || lowerMessage.includes('depression') || lowerMessage.includes('anxiety') || lowerMessage.includes('psych')) {
    return chatbotResponses.specialists.mental;
  }
  
  // Check for nutrition queries
  if (lowerMessage.includes('water') || lowerMessage.includes('hydration') || lowerMessage.includes('drink')) {
    return chatbotResponses.nutrition.water;
  }
  if (lowerMessage.includes('vitamin')) {
    return chatbotResponses.nutrition.vitamins;
  }
  if (lowerMessage.includes('protein')) {
    return chatbotResponses.nutrition.protein;
  }
  if (lowerMessage.includes('fiber')) {
    return chatbotResponses.nutrition.fiber;
  }
  
  // Check for fitness queries
  if (lowerMessage.includes('exercise') || lowerMessage.includes('workout') || lowerMessage.includes('fitness')) {
    return chatbotResponses.fitness.exercise;
  }
  if (lowerMessage.includes('yoga')) {
    return chatbotResponses.fitness.yoga;
  }
  if (lowerMessage.includes('walk')) {
    return chatbotResponses.fitness.walking;
  }
  
  // Check for sleep queries
  if (lowerMessage.includes('sleep') && !lowerMessage.includes('disorder')) {
    return chatbotResponses.sleep.importance;
  }
  if (lowerMessage.includes('sleep') && (lowerMessage.includes('tip') || lowerMessage.includes('better') || lowerMessage.includes('improve'))) {
    return chatbotResponses.sleep.tips;
  }
  if (lowerMessage.includes('sleep disorder') || lowerMessage.includes('insomnia') || lowerMessage.includes('apnea')) {
    return chatbotResponses.sleep.disorders;
  }
  
  // Check for general health queries
  if (lowerMessage.includes('first aid') || lowerMessage.includes('emergency') && !lowerMessage.includes('call')) {
    return chatbotResponses.general.first_aid;
  }
  if (lowerMessage.includes('blood pressure') && !lowerMessage.includes('high')) {
    return chatbotResponses.general.blood_pressure;
  }
  if (lowerMessage.includes('immunity') || lowerMessage.includes('immune')) {
    return chatbotResponses.general.immunity;
  }
  if (lowerMessage.includes('stress')) {
    return chatbotResponses.general.stress;
  }
  
  // Check for disclaimer request
  if (lowerMessage.includes('disclaimer') || lowerMessage.includes('warning')) {
    return chatbotResponses.disclaimer;
  }
  
  // Default response
  return `I understand you're asking about "${message}". While I'm designed to provide general health information, I may not have specific details on this topic.\n\nHere are some things I can help with:\n• Common symptoms and conditions\n• Medical test information\n• Nutrition and fitness guidance\n• Sleep and stress management\n• Finding the right specialist\n\nFor specific medical advice, please consult a healthcare professional.\n\n${chatbotResponses.disclaimer}`;
};

/**
 * Get suggested questions
 * @returns {string[]} - Array of suggested questions
 */
export const getSuggestedQuestions = () => {
  return suggestedQuestions;
};

/**
 * Check if message contains emergency keywords
 * @param {string} message - User's message
 * @returns {boolean} - True if emergency detected
 */
export const isEmergency = (message) => {
  const lowerMessage = message.toLowerCase();
  const emergencyKeywords = ['emergency', 'chest pain', 'heart attack', 'can\'t breathe', 'unconscious', 'severe bleeding', 'stroke', 'suicide'];
  return emergencyKeywords.some(keyword => lowerMessage.includes(keyword));
};

/**
 * Simulate typing delay for realistic chat experience
 * @param {number} min - Minimum delay in ms
 * @param {number} max - Maximum delay in ms
 * @returns {Promise} - Promise that resolves after delay
 */
export const simulateTyping = (min = 1000, max = 2000) => {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
};

/**
 * Get welcome message
 * @returns {string} - Welcome message
 */
export const getWelcomeMessage = () => {
  return chatbotResponses.greetings[0];
};
