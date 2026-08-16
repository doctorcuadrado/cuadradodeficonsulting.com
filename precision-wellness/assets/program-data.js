(function () {
  'use strict';

  const content = {
    performance: {
      headline:'Your biology is personal. Your strategy should be too.',
      decision:{
        tension:'Two people can follow the same training plan and experience very different progress, fatigue and recovery.',
        shift:'Precision Performance connects performance-related biology with training demands, nutrition, recovery and your real-world objectives.',
        outcomes:['Prioritize the training questions most relevant to you','Align nutrition and recovery with your performance context','Give you and your trainer a clearer framework for adjustment']
      },
      planModules:['Baseline & Objectives','Anthropometric Context','Strength / Power Profile','Endurance Profile','Body Composition Strategy','Recovery Requirements','Muscle Damage Context','Injury / Connective Tissue Considerations','Performance Nutrition','Caffeine Strategy','Micronutrient & Iron Questions','Training Blueprint','Monitoring Metrics','12-Week Review'],
      deliverables:['Genetic Insight Summary','Nutrition Strategy','Exercise Considerations','Recovery Blueprint','Trainer-Facing Summary','Monitoring Priorities','Follow-Up Consultation']
    },
    woman: {
      headline:'A precision lens for the systems that shape women’s wellness.',
      decision:{
        tension:'Women’s wellness questions often arrive fragmented across energy, nutrition, bone, sleep, metabolism and life-stage context.',
        shift:'Precision Woman brings those connected domains into one clinically integrated, professionally interpreted wellness framework.',
        outcomes:['See which wellness domains deserve attention first','Organize nutrition and lifestyle questions around your current context','Identify appropriate questions for clinical evaluation when relevant']
      },
      planModules:['Current Life-Stage Context','Wellness Goals','Hormone Metabolism Context','Methylation Context','Folate / Choline','Iron Context','Vitamin D / Calcium / Bone','Micronutrient Status','Metabolic Context','Cardiometabolic Context','Sleep','Inflammation / Antioxidant Context','Lifestyle Strategy','Questions for Clinical Evaluation When Relevant','Follow-Up'],
      deliverables:['Contextual Insight Summary','Nutrition & Lifestyle Strategy','Questions for Appropriate Clinical Evaluation','Medication & Supplement Context','Monitoring Priorities','Follow-Up Consultation'],
      clinicalBoundary:'Clinical interpretation integrates life-stage context, health history, available biomarkers and appropriate professional coordination.'
    },
    longevity: {
      headline:'Healthspan is built through connected systems and longitudinal strategy.',
      decision:{
        tension:'Longevity marketing often reduces a complex, lifelong process to one score, one supplement or one dramatic claim.',
        shift:'Precision Longevity focuses on connected, modifiable systems that can be monitored and revisited over time.',
        outcomes:['Build a clear hierarchy of healthspan priorities','Connect lifestyle decisions with measurable follow-up','Replace one-time predictions with a longitudinal strategy']
      },
      prominentStatement:'LONGEVITY IS THE MANAGEMENT OF MULTIPLE MODIFIABLE SYSTEMS OVER TIME.',
      planModules:['Healthspan Baseline','Cardiometabolic Resilience','Lipid Context','Glucose / Insulin Context','Body Composition','Aerobic Capacity Context','Muscle Preservation','Bone','Nutrient Status','Oxidative Stress','Inflammatory Context','Sleep','Lifestyle','Monitoring Dashboard','Longitudinal Review'],
      deliverables:['Healthspan Insight Summary','Modifiable-System Priorities','Nutrition & Lifestyle Strategy','Monitoring Dashboard','Longitudinal Review Plan','Follow-Up Consultation']
    },
    metabolic: {
      headline:'Understand the systems behind energy balance and metabolic response.',
      decision:{
        tension:'Generic plans can make energy balance, appetite, body composition and metabolic response feel like a willpower problem.',
        shift:'Precision Metabolic organizes relevant context into a more individualized nutrition, activity and monitoring strategy.',
        outcomes:['Clarify the factors worth investigating first','Create a more intentional nutrition and activity framework','Define practical signals to monitor and reassess']
      },
      planModules:['Baseline Energy Needs','Body Composition','Energy Balance','Macronutrient Response','Dietary Fat Context','Physical Activity Response','Appetite','Hunger / Eating Behavior','Glucose Context','Insulin Context','Lipid Context','Sleep / Metabolic Context','Monitoring','Reassessment'],
      deliverables:['Metabolic Insight Summary','Nutrition Strategy','Activity Considerations','Eating-Behavior Context','Monitoring Priorities','Reassessment Plan']
    },
    nutrients: {
      headline:'Nutrient genetics creates focused questions for food, biomarkers and clinical prioritization.', prominentStatement:'FROM NUTRIENT SIGNALS TO CLINICAL PRIORITIES',
      decision:{
        tension:'A long supplement list can create cost and complexity without confirming what your body actually needs.',
        shift:'Precision Nutrients turns genetic findings into better food, biomarker and professional-review priorities.',
        outcomes:['Prioritize nutrient questions instead of guessing','Build a food-first strategy around relevant context','Know when biomarkers or professional follow-up are worth discussing']
      },
      planModules:['Nutrient Baseline','Vitamin A','Vitamin B12','Vitamin C','Vitamin D','Vitamin E Context','Folate','Choline','Calcium','Iron','Magnesium','Zinc','Omega Fatty Acids','Starch / Food Context','Biomarkers Worth Discussing','Food-First Strategy','Supplement Questions When Appropriate','Follow-Up'],
      deliverables:['Nutrient Insight Summary','Food-First Strategy','Biomarker Questions','Supplement Questions When Appropriate','Monitoring Priorities','Follow-Up Consultation']
    },
    'sleep-recovery': {
      headline:'Recovery is where training, sleep and context meet.',
      decision:{
        tension:'When sleep, caffeine, training load and recovery are treated separately, the reason you feel under-recovered can remain unclear.',
        shift:'Precision Sleep & Recovery connects those inputs in one framework designed to improve the questions behind your routine.',
        outcomes:['Identify the recovery domains that deserve attention','Make caffeine and training-load decisions more intentionally','Create a practical monitoring and reassessment rhythm']
      },
      planModules:['Sleep Baseline','Circadian Context','Caffeine Timing','Caffeine Sensitivity','Stress / Pain Perception','Training Load','Muscle Damage','Oxidative Stress','Inflammatory Context','Recovery Nutrition','Connective Tissue','Recovery Scheduling','Sleep / Training Monitoring','Reassessment'],
      deliverables:['Sleep & Recovery Insight Summary','Caffeine Timing Questions','Recovery Blueprint','Training-Load Considerations','Monitoring Priorities','Reassessment Plan'],
      clinicalBoundary:'Sleep and recovery findings are integrated with routine, training load, caffeine, stress and relevant professional context.'
    },
    cardiometabolic: {
      headline:'Connect nutrition, activity and biomarkers through one cardiometabolic lens.',
      decision:{
        tension:'Blood pressure, lipids, glucose, activity and nutrition are often discussed as separate numbers instead of one connected system.',
        shift:'Precision Cardiometabolic creates a structured view for nutrition, activity, biomarkers and appropriate clinical coordination.',
        outcomes:['Prioritize the cardiometabolic questions most relevant to you','Connect wellness strategy with available measurements','Prepare clearer topics for professional or clinical follow-up']
      },
      planModules:['Cardiometabolic Baseline','Blood Pressure Context','Sodium Response','Lipid Context','LDL','HDL','Triglycerides','Glucose','Insulin','Omega Fatty Acid Response','Physical Activity','Body Composition','Inflammation','Nitric Oxide Context','Folate / Homocysteine Questions','Sleep','Monitoring / Clinical Coordination','Reassessment'],
      deliverables:['Cardiometabolic Insight Summary','Nutrition & Activity Strategy','Biomarker Questions','Clinical-Coordination Priorities','Monitoring Framework','Reassessment Plan'],
      clinicalBoundary:'Cardiometabolic findings are integrated with available measurements, medication context and appropriate clinical coordination.'
    },
    digestive: {
      headline:'Susceptibility guides precise questions for digestive nutrition and clinical evaluation.', prominentStatement:'CLINICAL CONTEXT CREATES CLARITY.',
      decision:{
        tension:'Food restriction based on symptoms or a single genetic claim can add anxiety without establishing the underlying cause.',
        shift:'Precision Digestive uses susceptibility to guide focused food-pattern review and precise questions for appropriate evaluation.',
        outcomes:['Organize susceptibility within clinical context','Review food patterns with precision','Identify questions that warrant clinical evaluation']
      },
      planModules:['Digestive History','Symptom Context','Lactose Tolerance Context','HLA / Gluten Susceptibility Context','Starch Metabolism','FUT2 / B12 Nutritional Context','Food Pattern Review','Questions Requiring Clinical Evaluation','Nutritional Strategy','Monitoring / Reassessment'],
      deliverables:['Digestive-Nutrition Insight Summary','Food-Pattern Review','Clinical-Evaluation Questions','Nutritional Strategy','Monitoring Priorities','Reassessment Plan'],
      clinicalBoundary:'HLA susceptibility is interpreted with digestive history, food patterns, symptoms and appropriate clinical evaluation.'
    },
    pharmacogenomics: {
      headline:'Medication-specific precision built on validated PGx evidence and PharmD interpretation.',
      decision:{
        tension:'Medication-response intelligence gains clinical value when genotype, the current medication profile and PharmD judgment are interpreted together.',
        shift:'Precision Pharmacogenomics integrates validated PGx data, medication history, clinical evidence and PharmD interpretation.',
        outcomes:['Organize medication genetics through a dedicated clinical lens','Interpret findings with the current medication profile','Support clear professional coordination and medication discussions']
      },
      prominentStatement:'VALIDATED PGx DATA · MEDICATION PROFILE · PHARMD INTERPRETATION',
      planModules:['Validated PGx Genotype','Medication Profile','Evidence Framework','Pharmacist Consultation','Actionable Medication Insight'],
      deliverables:['Validated Medication-Specific PGx Panel','Medication-Profile Review','Evidence-Based Interpretation','PharmD Consultation','Professional Coordination'],
      clinicalBoundary:'Medication decisions are supported through validated PGx evidence, the current medication profile, PharmD consultation and professional coordination.'
    }
  };

  const domainDescriptions = {
    'Performance & Exercise':'Exercise-related traits integrated into training strategy.', 'Strength / Power':'Power, strength and muscle-response considerations.',
    'Endurance':'Aerobic and endurance-response context.', 'Recovery & Muscle Damage':'Recovery, pain and muscle-damage considerations.',
    'Injury / Connective Tissue':'Bone and tendon findings integrated into recovery and training planning.', 'Body Composition':'Energy balance and body-composition response context.',
    'Performance Nutrition':'Nutrition-response factors relevant to performance.', 'Caffeine Response':'Sensitivity and metabolism considerations for caffeine.',
    'Micronutrient Context':'Vitamin and mineral findings prioritized through contextual review.', 'Iron Context':'Iron-related findings connected with nutrition history and available biomarkers.',
    'Hormonal Context':'Pathway context integrated with life stage, history and available clinical information.', 'Hormone Metabolism':'Hormone-metabolism insights interpreted through a clinical wellness lens.',
    'Methylation':'Folate and homocysteine-related context for focused clinical questions.', 'Folate / Choline':'Nutrition-related folate and choline considerations.',
    'Micronutrients':'Vitamin and mineral findings prioritized for evaluation.', 'Bone Health Context':'Calcium, vitamin D and bone-related associations.',
    'Cardiometabolic Health':'Nutrition, lipids, glucose and circulation context.', 'Metabolic Health':'Energy, body-composition and glucose-response context.',
    'Sleep':'Circadian and sleep-duration context.', 'Inflammation / Antioxidant Context':'Inflammatory and antioxidant findings connected with current context and available measurements.',
    'Healthspan':'Multiple modifiable systems reviewed over time.', 'Cardiometabolic Resilience':'Lipid, glucose, insulin and circulation-related context.',
    'Muscle & Aerobic Capacity':'Exercise and aerobic-response considerations.', 'Bone':'Bone mass, calcium and vitamin D context.',
    'Inflammation':'Inflammatory findings integrated with broader clinical context.', 'Antioxidant Capacity':'Oxidative and antioxidant-response context.',
    'Nutrient Status':'Nutrient findings connected with food patterns, supplements and available biomarkers.', 'Lifestyle':'Caffeine, alcohol, nutrition and activity context.',
    'Energy Balance':'Resting metabolism, activity and appetite context.', 'Macronutrient Response':'Fat, carbohydrate and whole-grain response context.',
    'Fat Response':'Dietary-fat and lipid-response considerations.', 'Eating Behavior':'Taste, preference and eating-pattern associations.',
    'Hunger / Appetite':'Hunger and appetite susceptibility context.', 'Glucose Context':'Glucose-related findings integrated with available measurements.',
    'Insulin Context':'Insulin-related findings integrated with available measurements.', 'Lipid Context':'Lipid findings integrated with current biomarkers.',
    'Physical Activity':'Activity-response considerations.', 'Weight Maintenance':'Genetic, behavioral and lifestyle context for long-term maintenance.',
    'Vitamin A':'Beta-carotene conversion context.', 'Vitamin B12':'B12-related nutritional context.', 'Vitamin C':'Vitamin C utilization context.',
    'Vitamin D':'Vitamin D-related predisposition.', 'Vitamin E Context':'Vitamin E response and status context.',
    'Folate':'Folate metabolism context.', 'Choline':'Choline requirement and linked metabolism.', 'Calcium':'Calcium and bone-related nutrition context.',
    'Iron':'Iron-related findings connected with nutrition history and available biomarkers.', 'Magnesium':'Magnesium-related predisposition.', 'Zinc':'Zinc-related predisposition.',
    'Omega Fatty Acids':'Omega-6 and omega-3 response context.', 'Starch Response':'Starch-metabolism context.', 'Food / Nutrient Context':'Tolerance and nutrient questions prioritized for evaluation.',
    'Sleep Duration':'Circadian and sleep-duration findings integrated with routine and recovery context.', 'Circadian Context':'Timing and sleep-duration context.',
    'Caffeine Sensitivity':'Sensitivity and anxiety-related response context.', 'Caffeine Metabolism':'Metabolism and timing context.',
    'Stress / Pain Perception':'Pain and stress-response associations.', 'Muscle Damage':'Exercise-related muscle-damage context.',
    'Oxidative Stress':'Antioxidant and oxidative-response context.', 'Exercise Recovery':'Training adaptation and recovery context.',
    'Connective Tissue':'Tendon, bone and injury-related associations.', 'Recovery Nutrition':'Nutrition integrated when relevant.',
    'Lipids':'Lipid findings integrated with current measurements.', 'LDL Context':'LDL-related findings connected with available lipid measurements.', 'HDL Context':'HDL response and association context.',
    'Triglycerides':'Triglyceride association context.', 'Glucose':'Glucose-related findings connected with available measurements.', 'Insulin':'Insulin-related findings connected with available measurements.',
    'Sodium Response':'Nutrition-related sodium response context.', 'Blood-Pressure-Related Nutrition':'Nutrition and sodium findings connected with available blood-pressure data.',
    'Physical Activity Response':'Activity and lipid-response context.', 'Nitric Oxide':'Nitric-oxide-related trait context.',
    'Homocysteine / Methylation Context':'Questions for biomarker and professional evaluation.', 'Sleep / Metabolic Context':'Sleep and energy-balance associations.',
    'Lactose-Related Tolerance':'Tolerance-related susceptibility integrated with digestive and food-pattern history.', 'HLA / Gluten Susceptibility Context':'Six-marker HLA algorithm interpreted through clinical context.',
    'Starch Metabolism':'Starch-metabolism context.', 'Vitamin B12-Related Nutrition':'B12 nutrition and secretor-related context.',
    'Secretor / Nutritional Context':'FUT2-related nutritional context.', 'Validated PGx Genotype':'Validated medication-specific pharmacogenomic data.',
    'Medication Profile':'Reviewed through an authorized secure workflow.', 'Evidence Framework':'Medication-specific evidence evaluated professionally.',
    'Pharmaceutical Consultation':'Clinical context and appropriate coordination.', 'Actionable Insight':'PharmD-led priorities and coordinated medication discussion.'
  };

  const reportArchitecture = Object.freeze({
    sections:['Cover','Program','Client Baseline','Objectives','Insight Modules','Integrated Findings','Priority Matrix','Personalized Strategy','Monitoring','Professional Notes','Follow-Up Plan','Professional Scope'],
    insightFields:['programDomain','insight','gene','rsMarker','whatItMeans','whyItMatters','referenceContext','sourceMarker','sourceGenotype','sourceClassification','professionalInterpretation','context','profile','attentionLevel','programSpecificConsideration','priority','actionPlan','professionalNotes'],
    publicStorageEnabled:false
  });

  if (!window.PWI_DATA) return;
  window.PWI_DATA.domainDescriptions = domainDescriptions;
  window.PWI_DATA.reportArchitecture = reportArchitecture;
  window.PWI_DATA.programsData.forEach((program) => {
    Object.assign(program, content[program.id] || {});
    program.detailUrl = `/precision-wellness/programs/precision-${program.id}/`;
  });
})();
