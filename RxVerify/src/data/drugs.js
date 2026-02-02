export const DRUGS_DB = {
  "paracetamol": {
    name: "Paracetamol",
    genericName: "Acetaminophen",
    registered: true,
    uses: "Pain relief and fever reduction",
    sideEffects: ["Nausea", "Rash", "Liver damage (overdose)"],
    interactions: ["Alcohol", "Warfarin"],
    dosage: "500mg-1000mg every 4-6 hours, max 4000mg/day",
    warnings: "Do not exceed recommended dose. Avoid alcohol."
  },
  "ibuprofen": {
    name: "Ibuprofen",
    genericName: "Ibuprofen",
    registered: true,
    uses: "Anti-inflammatory, pain relief, fever reduction",
    sideEffects: ["Stomach upset", "Heartburn", "Dizziness", "Ulcers"],
    interactions: ["Aspirin", "Blood thinners", "ACE inhibitors"],
    dosage: "200mg-400mg every 4-6 hours, max 1200mg/day OTC",
    warnings: "Take with food. May increase risk of heart attack or stroke."
  },
  "aspirin": {
    name: "Aspirin",
    genericName: "Acetylsalicylic Acid",
    registered: true,
    uses: "Pain relief, fever reduction, blood thinner",
    sideEffects: ["Stomach bleeding", "Heartburn", "Nausea"],
    interactions: ["Ibuprofen", "Warfarin", "Alcohol"],
    dosage: "325mg-650mg every 4 hours for pain",
    warnings: "Not for children under 16 due to Reye's syndrome risk."
  },
  "amoxicillin": {
    name: "Amoxicillin",
    genericName: "Amoxicillin",
    registered: true,
    uses: "Bacterial infections treatment",
    sideEffects: ["Diarrhea", "Nausea", "Rash", "Allergic reactions"],
    interactions: ["Birth control pills", "Methotrexate"],
    dosage: "250mg-500mg every 8 hours",
    warnings: "Complete full course. Inform doctor of penicillin allergies."
  },
  "metformin": {
    name: "Metformin",
    genericName: "Metformin Hydrochloride",
    registered: true,
    uses: "Type 2 diabetes management",
    sideEffects: ["Diarrhea", "Nausea", "Vitamin B12 deficiency"],
    interactions: ["Alcohol", "Contrast dyes", "Diuretics"],
    dosage: "500mg-2000mg daily with meals",
    warnings: "Monitor kidney function. Stop before surgery or scans."
  },
  "lisinopril": {
    name: "Lisinopril",
    genericName: "Lisinopril",
    registered: true,
    uses: "High blood pressure, heart failure",
    sideEffects: ["Dry cough", "Dizziness", "Headache"],
    interactions: ["Potassium supplements", "NSAIDs", "Diuretics"],
    dosage: "10mg-40mg once daily",
    warnings: "May cause dizziness. Do not use during pregnancy."
  },
  "atorvastatin": {
    name: "Atorvastatin",
    genericName: "Atorvastatin Calcium",
    registered: true,
    uses: "Cholesterol reduction",
    sideEffects: ["Muscle pain", "Liver problems", "Digestive issues"],
    interactions: ["Grapefruit juice", "Gemfibrozil", "Cyclosporine"],
    dosage: "10mg-80mg once daily",
    warnings: "Avoid grapefruit. Report muscle pain immediately."
  },
  "omeprazole": {
    name: "Omeprazole",
    genericName: "Omeprazole",
    registered: true,
    uses: "Acid reflux, GERD, ulcers",
    sideEffects: ["Headache", "Nausea", "Vitamin B12 deficiency"],
    interactions: ["Clopidogrel", "Methotrexate", "Digoxin"],
    dosage: "20mg-40mg once daily before meal",
    warnings: "Long-term use may affect bone health."
  },
  "levothyroxine": {
    name: "Levothyroxine",
    genericName: "Levothyroxine Sodium",
    registered: true,
    uses: "Hypothyroidism treatment",
    sideEffects: ["Weight loss", "Tremors", "Palpitations (if overdosed)"],
    interactions: ["Calcium", "Iron supplements", "Antacids"],
    dosage: "25mcg-200mcg once daily on empty stomach",
    warnings: "Take on empty stomach. Wait 30-60 min before eating."
  },
  "sertraline": {
    name: "Sertraline",
    genericName: "Sertraline Hydrochloride",
    registered: true,
    uses: "Depression, anxiety, OCD, PTSD",
    sideEffects: ["Nausea", "Insomnia", "Sexual dysfunction", "Dry mouth"],
    interactions: ["MAOIs", "Blood thinners", "NSAIDs", "Other antidepressants"],
    dosage: "50mg-200mg once daily",
    warnings: "May take 4-6 weeks to work. Do not stop suddenly."
  }
};