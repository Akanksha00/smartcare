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
    stomach_pain: "Stomach pain symptoms vary by cause:\n• Cramping or sharp pain\n• Bloating\n• Nausea or vomiting\n• Diarrhea or constipation\n\nSevere abdominal pain with fever, vomiting blood, or inability to pass stool requires emergency care.",
    acidity: "Acidity (Acid Reflux/Heartburn) symptoms include:\n• Burning sensation in chest (heartburn)\n• Sour taste in mouth\n• Difficulty swallowing\n• Regurgitation of food\n• Bloating and burping\n\nCommon causes:\n• Spicy, oily, or acidic foods\n• Overeating or lying down after meals\n• Stress and anxiety\n• Smoking and alcohol\n\nHome remedies:\n• Drink cold milk or coconut water\n• Chew on fennel seeds (saunf)\n• Drink ginger tea\n• Avoid spicy/oily foods\n• Eat smaller, frequent meals\n• Don't lie down immediately after eating\n\nIf symptoms persist, consult a gastroenterologist.",
    gas: "Gas and bloating symptoms include:\n• Abdominal discomfort\n• Passing gas frequently\n• Bloating\n• Belching\n\nCommon causes:\n• Swallowing air while eating\n• High-fiber foods\n• Carbonated drinks\n• Food intolerances\n\nRelief measures:\n• Eat slowly and chew thoroughly\n• Avoid carbonated drinks\n• Walk after meals\n• Avoid foods that cause gas (beans, cabbage, broccoli)\n• Try ajwain (carom seeds) or ginger tea",
    constipation: "Constipation symptoms include:\n• Fewer than 3 bowel movements per week\n• Hard, dry stools\n• Straining during bowel movements\n• Feeling of incomplete evacuation\n\nCauses:\n• Low fiber diet\n• Inadequate water intake\n• Lack of exercise\n• Certain medications\n\nRemedies:\n• Increase fiber intake (fruits, vegetables, whole grains)\n• Drink plenty of water (8-10 glasses daily)\n• Exercise regularly\n• Don't ignore the urge to go\n• Try warm water with lemon in the morning\n• Consider probiotics",
    diarrhea: "Diarrhea symptoms include:\n• Loose, watery stools\n• Abdominal cramps\n• Bloating\n• Nausea\n\nCauses:\n• Viral or bacterial infection\n• Food poisoning\n• Food intolerances\n• Medications\n\nManagement:\n• Stay hydrated with ORS or electrolyte drinks\n• Eat bland foods (rice, bananas, toast)\n• Avoid dairy, spicy, and fatty foods\n• Rest\n\nSeek medical care if:\n• Diarrhea lasts more than 2 days\n• Severe dehydration occurs\n• Blood in stool\n• High fever"
  },
  
  conditions: {
    diabetes: "Diabetes is a chronic condition that affects how your body processes blood sugar (glucose).\n\nTypes:\n• Type 1: Body doesn't produce insulin\n• Type 2: Body doesn't use insulin properly\n• Gestational: Develops during pregnancy\n\nCommon symptoms:\n• Increased thirst and urination\n• Extreme fatigue\n• Blurred vision\n• Slow wound healing\n\nManagement includes diet, exercise, medication, and regular monitoring. Consult an endocrinologist for proper diagnosis and treatment.",
    hypertension: "Hypertension (high blood pressure) is when blood force against artery walls is too high.\n\nNormal blood pressure: Below 120/80 mmHg\nHigh blood pressure: 130/80 mmHg or higher\n\nRisk factors:\n• Age, family history\n• Obesity, sedentary lifestyle\n• High sodium diet\n• Smoking, alcohol\n\nManagement includes lifestyle changes, medication, and regular monitoring. Consult a cardiologist.",
    asthma: "Asthma is a chronic condition affecting airways, causing breathing difficulties.\n\nSymptoms:\n• Shortness of breath\n• Wheezing\n• Chest tightness\n• Coughing (especially at night)\n\nTriggers include allergens, exercise, cold air, and stress. Treatment involves inhalers, avoiding triggers, and having an action plan. Consult a pulmonologist.",
    arthritis: "Arthritis is inflammation of joints causing pain and stiffness.\n\nTypes:\n• Osteoarthritis: Wear and tear\n• Rheumatoid arthritis: Autoimmune\n• Gout: Uric acid crystals\n\nSymptoms:\n• Joint pain and stiffness\n• Swelling and redness\n• Reduced range of motion\n\nTreatment includes medication, physical therapy, and lifestyle changes. Consult an orthopedic specialist or rheumatologist.",
    dengue: "Dengue is a mosquito-borne viral infection.\n\nSymptoms:\n• High fever (up to 104°F)\n• Severe headache\n• Pain behind eyes\n• Joint and muscle pain\n• Skin rash\n• Nausea and vomiting\n\nWarning signs (seek immediate care):\n• Severe abdominal pain\n• Persistent vomiting\n• Bleeding from gums/nose\n• Difficulty breathing\n\nPrevention:\n• Eliminate standing water\n• Use mosquito repellent\n• Wear protective clothing\n• Use mosquito nets\n\nTreatment: No specific antiviral. Supportive care includes fluids, rest, and pain relievers (avoid aspirin).",
    malaria: "Malaria is a mosquito-borne parasitic disease.\n\nSymptoms:\n• High fever with chills\n• Headache\n• Muscle aches\n• Fatigue\n• Nausea\n• Anemia\n\nPrevention:\n• Use mosquito nets\n• Apply repellent\n• Take prophylactic medication in high-risk areas\n• Eliminate mosquito breeding sites\n\nTreatment: Requires antimalarial medication prescribed by a doctor. Early treatment is crucial.",
    covid: "COVID-19 is a respiratory illness caused by SARS-CoV-2 virus.\n\nCommon symptoms:\n• Fever or chills\n• Cough\n• Shortness of breath\n• Fatigue\n• Body aches\n• Loss of taste or smell\n• Sore throat\n\nSevere symptoms (seek emergency care):\n• Difficulty breathing\n• Persistent chest pain\n• Confusion\n• Inability to wake or stay awake\n\nPrevention:\n• Wear masks in crowded places\n• Maintain social distancing\n• Wash hands frequently\n• Get vaccinated\n• Stay home if sick",
    flu: "Influenza (flu) is a viral respiratory infection.\n\nSymptoms:\n• Sudden onset fever\n• Chills\n• Muscle aches\n• Fatigue\n• Dry cough\n• Sore throat\n• Runny/stuffy nose\n\nDifference from cold: Flu symptoms are more severe and sudden.\n\nPrevention:\n• Annual flu vaccine\n• Wash hands frequently\n• Avoid close contact with sick people\n• Cover coughs and sneezes\n\nTreatment: Rest, fluids, and over-the-counter medications. Antiviral drugs may be prescribed if within 48 hours of symptom onset.",
    typhoid: "Typhoid fever is a bacterial infection caused by Salmonella Typhi.\n\nSymptoms:\n• Sustained high fever\n• Weakness and fatigue\n• Abdominal pain\n• Headache\n• Diarrhea or constipation\n• Rose-colored spots on chest\n\nTransmission: Contaminated food and water\n\nPrevention:\n• Drink boiled or filtered water\n• Avoid street food\n• Wash hands thoroughly\n• Get vaccinated\n\nTreatment: Antibiotics prescribed by a doctor. Complete the full course even if symptoms improve.",
    jaundice: "Jaundice is yellowing of skin and eyes due to high bilirubin.\n\nTypes:\n• Hepatitis A: Viral, food/water borne\n• Hepatitis B: Blood-borne\n• Hepatitis C: Blood-borne\n• Alcoholic: Due to excessive alcohol\n• Obstructive: Blocked bile ducts\n\nSymptoms:\n• Yellow skin/eyes\n• Dark urine\n• Pale stools\n• Fatigue\n• Abdominal pain\n\nPrevention:\n• Vaccination for Hepatitis A & B\n• Safe food and water\n• Avoid excessive alcohol\n• Safe blood transfusions\n\nTreatment depends on cause. Consult a hepatologist."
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
    walking: "Benefits of walking:\n• Low-impact, accessible exercise\n• Improves heart health\n• Helps manage weight\n• Reduces stress\n• Strengthens bones\n\nTips:\n• Aim for 10,000 steps daily\n• Maintain good posture\n• Wear comfortable shoes\n• Vary your route\n• Walk with friends for motivation",
    weight_loss: "Healthy weight loss tips:\n\nDiet:\n• Create a calorie deficit (500-750 calories/day)\n• Eat more protein and fiber\n• Reduce sugar and refined carbs\n• Portion control\n• Stay hydrated\n\nExercise:\n• Mix cardio and strength training\n• Aim for 300+ minutes weekly\n• Include HIIT for efficiency\n\nLifestyle:\n• Get adequate sleep (7-9 hours)\n• Manage stress\n• Be consistent\n• Aim for 0.5-1 kg weight loss per week\n\nAvoid crash diets - they're unsustainable and harmful.",
    cardio: "Cardiovascular exercise benefits:\n• Improves heart health\n• Burns calories\n• Increases stamina\n• Reduces stress\n• Lowers blood pressure\n\nTypes of cardio:\n• Running/Jogging\n• Swimming\n• Cycling\n• Jumping rope\n• Dancing\n• HIIT workouts\n\nStart slow and gradually increase intensity. Always warm up before and cool down after cardio sessions.",
    strength: "Strength training benefits:\n• Builds muscle mass\n• Increases metabolism\n• Strengthens bones\n• Improves posture\n• Reduces injury risk\n\nBeginner tips:\n• Start with bodyweight exercises\n• Focus on form first\n• Train 2-3 times per week\n• Allow rest days between sessions\n• Progress gradually\n\nBasic exercises:\n• Push-ups, squats, lunges\n• Planks, bridges\n• Dumbbell exercises",
    meditation: "Benefits of meditation:\n• Reduces stress and anxiety\n• Improves focus and concentration\n• Lowers blood pressure\n• Enhances self-awareness\n• Promotes emotional health\n\nHow to start:\n• Find a quiet space\n• Sit comfortably\n• Close your eyes\n• Focus on your breath\n• Start with 5-10 minutes daily\n\nPopular techniques:\n• Mindfulness meditation\n• Transcendental meditation\n• Loving-kindness meditation\n• Body scan meditation"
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

  womens_health: {
    periods: "Menstruation (Periods) Information:\n\nNormal cycle: 21-35 days\nDuration: 2-7 days\n\nCommon symptoms:\n• Cramps (dysmenorrhea)\n• Bloating\n• Mood changes\n• Fatigue\n• Breast tenderness\n\nRelief for cramps:\n• Heat pad on lower abdomen\n• Gentle exercise or yoga\n• Stay hydrated\n• Over-the-counter pain relievers\n• Ginger tea\n\nSee a doctor if:\n• Extremely heavy bleeding\n• Severe pain not relieved by medication\n• Irregular periods\n• Missed periods (if not pregnant)",
    pcos: "PCOS (Polycystic Ovary Syndrome):\n\nSymptoms:\n• Irregular periods\n• Excess hair growth\n• Acne\n• Weight gain\n• Difficulty conceiving\n• Ovarian cysts\n\nManagement:\n• Maintain healthy weight\n• Balanced diet (low GI foods)\n• Regular exercise\n• Stress management\n• Medication as prescribed by doctor\n\nConsult a gynecologist for proper diagnosis and treatment plan.",
    pregnancy: "Pregnancy Information:\n\nEarly signs:\n• Missed period\n• Nausea/morning sickness\n• Fatigue\n• Breast tenderness\n• Frequent urination\n\nPrenatal care:\n• Start folic acid supplements\n• Regular check-ups\n• Balanced diet\n• Stay hydrated\n• Avoid alcohol, smoking, certain medications\n• Moderate exercise\n\nTrimesters:\n• First (1-12 weeks): Rapid development\n• Second (13-27 weeks): Growth and movement\n• Third (28-40 weeks): Final growth and preparation\n\nAlways consult an obstetrician/gynecologist for prenatal care.",
    menopause: "Menopause Information:\n\nWhat is it: Natural decline in reproductive hormones, typically around age 45-55.\n\nSymptoms:\n• Hot flashes\n• Night sweats\n• Irregular periods\n• Mood changes\n• Sleep problems\n• Vaginal dryness\n\nManagement:\n• Dress in layers\n• Keep bedroom cool\n• Regular exercise\n• Healthy diet\n• Stress reduction\n• Hormone therapy (consult doctor)\n\nConsult a gynecologist for symptom management."
  },

  skin_health: {
    acne: "Acne Information:\n\nTypes:\n• Whiteheads and blackheads\n• Papules and pustules\n• Nodules and cysts\n\nCauses:\n• Excess oil production\n• Clogged pores\n• Bacteria\n• Hormonal changes\n\nPrevention and treatment:\n• Cleanse face twice daily\n• Avoid touching your face\n• Use non-comedogenic products\n• Don't pop pimples\n• Sun protection\n• Over-the-counter treatments (salicylic acid, benzoyl peroxide)\n\nSee a dermatologist for severe acne.",
    dry_skin: "Dry Skin Care:\n\nCauses:\n• Cold/dry weather\n• Hot showers\n• Harsh soaps\n• Aging\n• Certain medical conditions\n\nTips:\n• Use gentle, fragrance-free cleanser\n• Moisturize while skin is damp\n• Use lukewarm water for showers\n• Use a humidifier\n• Avoid harsh soaps\n• Protect from sun\n\nBest moisturizers contain:\n• Ceramides\n• Hyaluronic acid\n• Glycerin\n• Shea butter",
    oily_skin: "Oily Skin Care:\n\nCauses:\n• Genetics\n• Hormonal changes\n• Humidity\n• Diet\n\nTips:\n• Wash face twice daily\n• Use oil-free, non-comedogenic products\n• Use blotting papers\n• Avoid over-washing (can cause more oil)\n• Clay masks can help absorb excess oil\n• Use lightweight moisturizer\n\nIngredients to look for:\n• Salicylic acid\n• Niacinamide\n• Tea tree oil\n• Witch hazel",
    eczema: "Eczema (Atopic Dermatitis):\n\nSymptoms:\n• Itchy, inflamed skin\n• Red or brownish patches\n• Small raised bumps\n• Cracking and oozing\n\nTriggers:\n• Stress\n• Allergens\n• Hot/cold weather\n• Certain fabrics\n• Harsh soaps\n\nManagement:\n• Moisturize frequently\n• Use gentle, fragrance-free products\n• Avoid triggers\n• Use lukewarm water\n• Take shorter baths\n• Apply moisturizer after bathing\n\nConsult a dermatologist for prescription treatments.",
    psoriasis: "Psoriasis Information:\n\nWhat is it: Autoimmune condition causing rapid skin cell growth.\n\nSymptoms:\n• Red patches with silvery scales\n• Dry, cracked skin\n• Itching/burning\n• Thickened nails\n\nTypes:\n• Plaque psoriasis (most common)\n• Guttate psoriasis\n• Inverse psoriasis\n• Pustular psoriasis\n\nTriggers:\n• Stress\n• Infections\n• Injury to skin\n• Certain medications\n• Cold/dry weather\n\nTreatment: Requires dermatologist care. Options include topical treatments, light therapy, and systemic medications."
  },

  dental_health: {
    toothache: "Toothache Relief:\n\nCommon causes:\n• Tooth decay\n• Abscess\n• Gum disease\n• Tooth fracture\n• Damaged filling\n\nImmediate relief:\n• Rinse with warm salt water\n• Floss to remove food particles\n• Apply clove oil\n• Use over-the-counter pain relievers\n• Cold compress on cheek\n\nPrevention:\n• Brush twice daily\n• Floss daily\n• Regular dental check-ups\n• Limit sugary foods/drinks\n• Use fluoride toothpaste\n\nSee a dentist if pain persists or is severe.",
    bleeding_gums: "Bleeding Gums:\n\nCommon causes:\n• Gingivitis (early gum disease)\n• Improper brushing technique\n• Vitamin deficiency\n• Pregnancy hormonal changes\n• Medications (blood thinners)\n\nPrevention and treatment:\n• Brush gently with soft-bristled toothbrush\n• Floss daily\n• Use antibacterial mouthwash\n• Increase vitamin C intake\n• Quit smoking\n• Regular dental cleanings\n\nIf bleeding persists, see a dentist.",
    bad_breath: "Bad Breath (Halitosis):\n\nCauses:\n• Poor oral hygiene\n• Gum disease\n• Dry mouth\n• Certain foods\n• Smoking\n• Medical conditions\n\nSolutions:\n• Brush and floss regularly\n• Clean tongue with scraper\n• Stay hydrated\n• Chew sugar-free gum\n• Avoid tobacco\n• Regular dental check-ups\n• Address underlying medical issues",
    cavities: "Cavities (Tooth Decay):\n\nCauses:\n• Bacteria in mouth\n• Frequent snacking on sugary foods/drinks\n• Poor oral hygiene\n• Dry mouth\n\nPrevention:\n• Brush with fluoride toothpaste twice daily\n• Floss daily\n• Limit sugary snacks\n• Use dental sealants\n• Drink fluoridated water\n• Regular dental visits\n\nEarly treatment: Small cavities can be filled. Untreated cavities can lead to infection and tooth loss."
  },

  eye_health: {
    eye_strain: "Digital Eye Strain:\n\nSymptoms:\n• Eye fatigue\n• Dry eyes\n• Blurred vision\n• Headaches\n• Neck/shoulder pain\n\nPrevention (20-20-20 rule):\n• Every 20 minutes, look at something 20 feet away for 20 seconds\n• Blink frequently\n• Adjust screen brightness\n• Position screen at arm's length\n• Use proper lighting\n\nTreatment:\n• Artificial tears\n• Rest eyes\n• Adjust workspace ergonomics\n• Computer glasses (if prescribed)",
    dry_eyes: "Dry Eye Syndrome:\n\nSymptoms:\n• Stinging/burning sensation\n• Red eyes\n• Sensitivity to light\n• Blurred vision\n• Eye fatigue\n\nCauses:\n• Aging\n• Environment (wind, dry air)\n• Screen time\n• Certain medications\n• Medical conditions\n\nRelief:\n• Artificial tears\n• Blink more frequently\n• Take screen breaks\n• Use a humidifier\n• Avoid drafts\n• Omega-3 supplements\n\nSee an ophthalmologist if symptoms persist.",
    conjunctivitis: "Conjunctivitis (Pink Eye):\n\nTypes:\n• Viral (most common)\n• Bacterial\n• Allergic\n\nSymptoms:\n• Redness in one or both eyes\n• Itchiness\n• Discharge (watery or thick)\n• Tearing\n\nPrevention:\n• Wash hands frequently\n• Don't touch eyes\n• Don't share towels/pillows\n• Replace eye makeup regularly\n\nTreatment depends on type. Viral resolves on its own, bacterial needs antibiotic drops, allergic needs antihistamines. Consult an eye doctor."
  },

  allergies: {
    dust_allergy: "Dust Allergy:\n\nSymptoms:\n• Sneezing\n• Runny/stuffy nose\n• Itchy eyes, nose, throat\n• Coughing\n• Postnasal drip\n\nPrevention:\n• Use allergen-proof bedding\n• Wash bedding weekly in hot water\n• Use HEPA air filters\n• Dust and vacuum regularly\n• Remove carpets if possible\n• Keep humidity low\n\nTreatment:\n• Antihistamines\n• Nasal corticosteroids\n• Decongestants\n• Allergy shots (immunotherapy)",
    food_allergy: "Food Allergy:\n\nCommon allergens:\n• Peanuts\n• Tree nuts\n• Milk\n• Eggs\n• Soy\n• Wheat\n• Fish/shellfish\n\nSymptoms:\n• Hives\n• Swelling\n• Digestive issues\n• Anaphylaxis (severe reaction)\n\nManagement:\n• Read food labels carefully\n• Avoid cross-contamination\n• Carry epinephrine if prescribed\n• Wear medical alert bracelet\n• Inform restaurants about allergies\n\nSee an allergist for testing and management plan.",
    seasonal_allergy: "Seasonal Allergies (Hay Fever):\n\nTriggers:\n• Tree pollen (spring)\n• Grass pollen (summer)\n• Weed pollen (fall)\n• Mold spores\n\nSymptoms:\n• Sneezing\n• Runny/stuffy nose\n• Itchy eyes/nose/throat\n• Fatigue\n\nPrevention:\n• Check pollen counts\n• Stay indoors on high pollen days\n• Keep windows closed\n• Use air conditioning\n• Change clothes after being outdoors\n• Shower after outdoor activities\n\nTreatment: Antihistamines, nasal sprays, eye drops."
  },

  mental_health: {
    depression: "Depression Information:\n\nSymptoms:\n• Persistent sadness\n• Loss of interest in activities\n• Changes in appetite/weight\n• Sleep disturbances\n• Fatigue\n• Difficulty concentrating\n• Feelings of worthlessness\n\nSelf-care strategies:\n• Stay connected with loved ones\n• Regular physical activity\n• Maintain routine\n• Get adequate sleep\n• Practice mindfulness\n• Limit alcohol\n\nIMPORTANT: If you're having thoughts of self-harm, please:\n• Call a crisis hotline immediately\n• Contact a mental health professional\n• Reach out to someone you trust\n\nDepression is treatable. Professional help is available.",
    anxiety: "Anxiety Information:\n\nSymptoms:\n• Excessive worry\n• Restlessness\n• Difficulty concentrating\n• Muscle tension\n• Sleep problems\n• Physical symptoms (rapid heartbeat, sweating)\n\nCoping strategies:\n• Deep breathing exercises\n• Progressive muscle relaxation\n• Challenge negative thoughts\n• Limit caffeine\n• Regular exercise\n• Mindfulness meditation\n\nWhen to seek help:\n• If anxiety interferes with daily life\n• Physical symptoms are severe\n• Panic attacks occur\n• You avoid situations due to fear\n\nProfessional treatment options include therapy, medication, or both.",
    panic_attack: "Panic Attack Information:\n\nSymptoms:\n• Rapid heartbeat\n• Shortness of breath\n• Chest pain\n• Trembling\n• Sweating\n• Feeling of impending doom\n\nDuring a panic attack:\n• Remind yourself it will pass\n• Practice deep, slow breathing\n• Focus on your surroundings (5-4-3-2-1 technique)\n• Don't fight the feelings\n\nPrevention:\n• Regular exercise\n• Adequate sleep\n• Limit caffeine and alcohol\n• Stress management techniques\n• Therapy/medication if prescribed\n\nIf you're unsure if it's a panic attack or medical emergency, seek medical attention.",
    addiction: "Addiction Recovery Information:\n\nTypes of addiction:\n• Substance (alcohol, drugs, tobacco)\n• Behavioral (gambling, gaming, shopping)\n\nSigns:\n• Loss of control\n• Withdrawal symptoms\n• Neglecting responsibilities\n• Continuing despite negative consequences\n\nRecovery steps:\n• Acknowledge the problem\n• Seek professional help\n• Join support groups\n• Build a support network\n• Develop healthy coping mechanisms\n• Identify and avoid triggers\n\nHelp is available. Contact addiction specialists or support hotlines."
  },

  pain_management: {
    back_pain: "Back Pain Management:\n\nCommon causes:\n• Muscle strain\n• Poor posture\n• Herniated disc\n• Arthritis\n• Sciatica\n\nImmediate relief:\n• Rest (but not too long)\n• Heat or cold therapy\n• Over-the-counter pain relievers\n• Gentle stretching\n\nPrevention:\n• Maintain good posture\n• Regular exercise (especially core strengthening)\n• Proper lifting technique\n• Ergonomic workspace\n• Healthy weight\n\nSee a doctor if:\n• Pain persists beyond a few weeks\n• Radiates down leg\n• Numbness/weakness occurs\n• Accompanied by fever or weight loss",
    neck_pain: "Neck Pain Relief:\n\nCommon causes:\n• Poor posture (tech neck)\n• Muscle strain\n• Sleeping position\n• Stress\n\nRelief strategies:\n• Stretching exercises\n• Heat/cold therapy\n• Massage\n• Improve posture\n• Ergonomic adjustments\n\nPrevention:\n• Position screens at eye level\n• Take frequent breaks from screens\n• Strengthen neck and shoulder muscles\n• Use supportive pillow\n• Avoid carrying heavy bags on one shoulder",
    migraine: "Migraine Information:\n\nSymptoms:\n• Severe headache (often one-sided)\n• Throbbing pain\n• Nausea/vomiting\n• Light/sound sensitivity\n• Aura (visual disturbances) in some cases\n\nTriggers:\n• Stress\n• Certain foods (cheese, chocolate, caffeine)\n• Hormonal changes\n• Sleep changes\n• Weather changes\n\nManagement:\n• Identify and avoid triggers\n• Maintain regular sleep schedule\n• Stay hydrated\n• Regular exercise\n• Prescription medications (consult doctor)\n• Rest in dark, quiet room during attacks"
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
  "How can I maintain a healthy lifestyle?",
  "What causes acidity and how to treat it?",
  "What are the symptoms of dengue?",
  "How can I lose weight effectively?",
  "What should I do for constipation?",
  "What are the symptoms of PCOS?",
  "How can I treat acne?",
  "What causes migraines?",
  "How can I manage anxiety?",
  "What is the difference between cold and flu?"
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
  if (lowerMessage.includes('acidity') || lowerMessage.includes('acid reflux') || lowerMessage.includes('heartburn') || lowerMessage.includes('gerd')) {
    return chatbotResponses.symptoms.acidity;
  }
  if (lowerMessage.includes('gas') || lowerMessage.includes('bloating') || lowerMessage.includes('flatulence')) {
    return chatbotResponses.symptoms.gas;
  }
  if (lowerMessage.includes('constipation') || lowerMessage.includes('constipated')) {
    return chatbotResponses.symptoms.constipation;
  }
  if (lowerMessage.includes('diarrhea') || lowerMessage.includes('loose motion') || lowerMessage.includes('diarrhoea')) {
    return chatbotResponses.symptoms.diarrhea;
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
  if (lowerMessage.includes('dengue')) {
    return chatbotResponses.conditions.dengue;
  }
  if (lowerMessage.includes('malaria')) {
    return chatbotResponses.conditions.malaria;
  }
  if (lowerMessage.includes('covid') || lowerMessage.includes('coronavirus')) {
    return chatbotResponses.conditions.covid;
  }
  if (lowerMessage.includes('flu') && !lowerMessage.includes('influenza')) {
    return chatbotResponses.conditions.flu;
  }
  if (lowerMessage.includes('typhoid')) {
    return chatbotResponses.conditions.typhoid;
  }
  if (lowerMessage.includes('jaundice') || lowerMessage.includes('hepatitis')) {
    return chatbotResponses.conditions.jaundice;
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
  if (lowerMessage.includes('weight loss') || lowerMessage.includes('lose weight') || lowerMessage.includes('diet for weight')) {
    return chatbotResponses.fitness.weight_loss;
  }
  if (lowerMessage.includes('cardio') || lowerMessage.includes('aerobic')) {
    return chatbotResponses.fitness.cardio;
  }
  if (lowerMessage.includes('strength') || lowerMessage.includes('weight training') || lowerMessage.includes('resistance')) {
    return chatbotResponses.fitness.strength;
  }
  if (lowerMessage.includes('meditation') || lowerMessage.includes('mindfulness')) {
    return chatbotResponses.fitness.meditation;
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

  // Check for women's health queries
  if (lowerMessage.includes('period') || lowerMessage.includes('menstruation') || lowerMessage.includes('menstrual') || lowerMessage.includes('menses')) {
    return chatbotResponses.womens_health.periods;
  }
  if (lowerMessage.includes('pcos') || lowerMessage.includes('pcod')) {
    return chatbotResponses.womens_health.pcos;
  }
  if (lowerMessage.includes('pregnant') || lowerMessage.includes('pregnancy')) {
    return chatbotResponses.womens_health.pregnancy;
  }
  if (lowerMessage.includes('menopause')) {
    return chatbotResponses.womens_health.menopause;
  }

  // Check for skin health queries
  if (lowerMessage.includes('acne') || lowerMessage.includes('pimple') || lowerMessage.includes('pimples')) {
    return chatbotResponses.skin_health.acne;
  }
  if (lowerMessage.includes('dry skin') || lowerMessage.includes('skin dry')) {
    return chatbotResponses.skin_health.dry_skin;
  }
  if (lowerMessage.includes('oily skin') || lowerMessage.includes('skin oily')) {
    return chatbotResponses.skin_health.oily_skin;
  }
  if (lowerMessage.includes('eczema')) {
    return chatbotResponses.skin_health.eczema;
  }
  if (lowerMessage.includes('psoriasis')) {
    return chatbotResponses.skin_health.psoriasis;
  }

  // Check for dental health queries
  if (lowerMessage.includes('toothache') || lowerMessage.includes('tooth pain') || lowerMessage.includes('tooth hurt')) {
    return chatbotResponses.dental_health.toothache;
  }
  if (lowerMessage.includes('bleeding gum') || lowerMessage.includes('bleeding gums') || lowerMessage.includes('gum bleed')) {
    return chatbotResponses.dental_health.bleeding_gums;
  }
  if (lowerMessage.includes('bad breath') || lowerMessage.includes('halitosis') || lowerMessage.includes('mouth smell')) {
    return chatbotResponses.dental_health.bad_breath;
  }
  if (lowerMessage.includes('cavity') || lowerMessage.includes('cavities') || lowerMessage.includes('tooth decay')) {
    return chatbotResponses.dental_health.cavities;
  }

  // Check for eye health queries
  if (lowerMessage.includes('eye strain') || lowerMessage.includes('eye pain') || lowerMessage.includes('computer vision')) {
    return chatbotResponses.eye_health.eye_strain;
  }
  if (lowerMessage.includes('dry eye') || lowerMessage.includes('dry eyes')) {
    return chatbotResponses.eye_health.dry_eyes;
  }
  if (lowerMessage.includes('conjunctivitis') || lowerMessage.includes('pink eye')) {
    return chatbotResponses.eye_health.conjunctivitis;
  }

  // Check for allergy queries
  if (lowerMessage.includes('dust allergy') || lowerMessage.includes('allergy to dust')) {
    return chatbotResponses.allergies.dust_allergy;
  }
  if (lowerMessage.includes('food allergy') || lowerMessage.includes('allergic to food')) {
    return chatbotResponses.allergies.food_allergy;
  }
  if (lowerMessage.includes('seasonal allergy') || lowerMessage.includes('hay fever') || lowerMessage.includes('pollen')) {
    return chatbotResponses.allergies.seasonal_allergy;
  }

  // Check for mental health queries
  if (lowerMessage.includes('depression') || lowerMessage.includes('depressed')) {
    return chatbotResponses.mental_health.depression;
  }
  if (lowerMessage.includes('anxiety') || lowerMessage.includes('anxious')) {
    return chatbotResponses.mental_health.anxiety;
  }
  if (lowerMessage.includes('panic attack') || lowerMessage.includes('panic')) {
    return chatbotResponses.mental_health.panic_attack;
  }
  if (lowerMessage.includes('addiction') || lowerMessage.includes('substance abuse')) {
    return chatbotResponses.mental_health.addiction;
  }

  // Check for pain management queries
  if (lowerMessage.includes('back pain') || lowerMessage.includes('backache') || lowerMessage.includes('lower back')) {
    return chatbotResponses.pain_management.back_pain;
  }
  if (lowerMessage.includes('neck pain') || lowerMessage.includes('neck ache') || lowerMessage.includes('cervical')) {
    return chatbotResponses.pain_management.neck_pain;
  }
  if (lowerMessage.includes('migraine') && !lowerMessage.includes('headache')) {
    return chatbotResponses.pain_management.migraine;
  }
  
  // Check for disclaimer request
  if (lowerMessage.includes('disclaimer') || lowerMessage.includes('warning')) {
    return chatbotResponses.disclaimer;
  }
  
  // Default response
  return `I understand you're asking about "${message}". While I'm designed to provide general health information, I may not have specific details on this topic.\n\nHere are some things I can help with:\n\n🩺 Symptoms & Conditions:\n• Fever, cough, cold, acidity, gas, constipation, diarrhea\n• Diabetes, hypertension, asthma, arthritis\n• Dengue, malaria, COVID-19, flu, typhoid, jaundice\n\n🏃 Fitness & Nutrition:\n• Exercise, yoga, walking, weight loss, cardio, strength training\n• Water, vitamins, protein, fiber, diet tips\n\n🧘 Mental Health:\n• Stress management, meditation, anxiety, depression\n\n👩 Women's Health:\n• Periods, PCOS, pregnancy, menopause\n\n🧴 Skin & Hair:\n• Acne, dry skin, oily skin, eczema, psoriasis\n\n🦷 Dental Health:\n• Toothache, bleeding gums, bad breath, cavities\n\n👁️ Eye Health:\n• Eye strain, dry eyes, conjunctivitis\n\n🤧 Allergies:\n• Dust allergy, food allergy, seasonal allergy\n\n💪 Pain Management:\n• Back pain, neck pain, migraines\n\n💤 Sleep & General:\n• Sleep tips, immunity, blood pressure, first aid\n\nFor specific medical advice, diagnosis, or treatment, please consult a qualified healthcare professional.\n\n${chatbotResponses.disclaimer}`;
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
