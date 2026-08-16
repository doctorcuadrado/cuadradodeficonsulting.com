(function () {
  const markerContexts = (category, traits) => {
    const text = `${category} ${traits.join(' ')}`.toLowerCase();
    const contexts = new Set(['contextual']);
    if (/nutrient|vitamin|mineral|folate|choline|calcium|iron|magnesium|zinc|omega|starch|food|lactose|gluten/.test(text)) contexts.add('nutrition');
    if (/iron/.test(text)) contexts.add('iron');
    if (/caffeine/.test(text)) contexts.add('caffeine');
    if (/weight|body composition|energy balance|glucose|insulin|hunger|eating|sugar|fat taste|adiponectin/.test(text)) contexts.add('metabolic');
    if (/cardiometabolic|cholesterol|lipid|hdl|ldl|triglyceride|blood-pressure|sodium|nitric oxide|homocysteine/.test(text)) contexts.add('cardiometabolic');
    if (/exercise|fitness|power|strength|endurance|aerobic|motivation|physical activity/.test(text)) contexts.add('performance');
    if (/recovery|muscle.damage|pain|injury|tendon|rotator cuff|oxidative|inflamm|sleep|circadian/.test(text)) contexts.add('recovery');
    if (/sleep|circadian/.test(text)) contexts.add('sleep');
    if (/hormone|estrogen|androgen|aromatase|dht/.test(text)) contexts.add('hormone');
    if (/methylation|mthfr|mtrr|homocysteine/.test(text)) contexts.add('methylation');
    return [...contexts];
  };

  const evidenceClass = (gene, category, evidenceType) => {
    if (category === 'Hormone Metabolism') return 'HORMONE CONTEXT';
    if (category === 'Methylation') return 'METHYLATION CONTEXT';
    if (gene === 'HLA') return 'CLINICAL CONTEXT';
    if (evidenceType.includes('/')) return 'MULTI-CONTEXT';
    if (evidenceType === 'A' || evidenceType === 'B') return 'RESPONSE MARKER';
    return 'CONTEXTUAL INSIGHT';
  };

  const marker = (gene, canonicalGene, displayGene, snp, category, trait, evidenceType, isAdditionalInsight, limitations) => {
    const traits = Array.isArray(trait) ? trait : [trait];
    return {
      id: (canonicalGene || 'intergenic').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + snp,
      gene,
      canonicalGene,
      displayGene,
      snp,
      insight: traits[0],
      category,
      sourceCategory: category,
      traits,
      contexts: markerContexts(category, traits),
      programs: [],
      evidenceType,
      evidenceClass: evidenceClass(gene, category, evidenceType),
      recommendationType: evidenceType === 'A' ? 'Actionable nutrigenetic context' : evidenceType === 'B' ? 'Fitness and exercise context' : evidenceType === 'C' ? 'Health and wellness association' : 'Additional insight only',
      sourceSection: category,
      isAdditionalInsight,
      limitations
    };
  };

  const statusLimit = 'A genetic predisposition does not establish current nutrient or biomarker status.';
  const associationLimit = 'An association identifies an area to interpret; it is not a diagnosis or a deterministic prediction.';
  const hormoneLimit = 'Additional pathway insight only. It does not measure hormone levels or diagnose hormonal abnormalities.';
  const methylationLimit = 'Additional methylation insight only. It does not establish current folate or homocysteine status.';

  const geneticMarkersData = [
    marker('BCMO1','BCMO1','BCMO1','rs11645428','Nutrient Metabolism','Vitamin A / beta-carotene conversion','A',false,statusLimit),
    marker('FUT2','FUT2','FUT2','rs601338','Nutrient Metabolism','Vitamin B12-related status','A',false,statusLimit),
    marker('GSTT1','GSTT1','GSTT1','rs2266633','Nutrient Metabolism',['Vitamin C utilization','Estrogen clearance-related insight'],'A/D',true,statusLimit + ' Hormone-related use is an additional insight.'),
    marker('CYP2R1','CYP2R1','CYP2R1','rs10741657','Nutrient Metabolism','Vitamin D-related status','A',false,statusLimit),
    marker('GC','GC','GC','rs2282679','Nutrient Metabolism','Vitamin D-related status','A',false,statusLimit),
    marker('COMT','COMT','COMT','rs4680','Nutrient Metabolism',['Vitamin E supplementation-related response','Pain tolerance','Catecholamine/hormone metabolism-related insight'],'A/B/D',true,associationLimit + ' Hormone-related use is an additional insight.'),
    marker('MTHFR','MTHFR','MTHFR','rs1801133','Nutrient Metabolism',['Folate metabolism','C677T methylation context'],'A/D',true,statusLimit),
    marker('MTHFD1','MTHFD1','MTHFD1','rs2236225','Nutrient Metabolism','Choline / folate-linked metabolism','A',false,statusLimit),
    marker('PEMT','PEMT','PEMT','rs12325817','Nutrient Metabolism','Choline requirement','A',false,statusLimit),
    marker('GC','GC','GC','rs7041','Nutrient Metabolism','Calcium/bone-related nutritional response','A',false,statusLimit),
    marker('GC','GC','GC','rs4588','Nutrient Metabolism','Calcium/bone-related nutritional response','A',false,statusLimit),
    marker('SLC17A1','SLC17A1','SLC17A1','rs17342717','Nutrient Metabolism','Iron overload-related risk','A',false,statusLimit),
    marker('HFE','HFE','HFE','rs1800562','Nutrient Metabolism','Iron overload-related risk','A',false,statusLimit),
    marker('HFE','HFE','HFE','rs1799945','Nutrient Metabolism','Iron overload-related risk','A',false,statusLimit),
    marker('TMPRSS6','TMPRSS6','TMPRSS6','rs4820268','Nutrient Metabolism','Low iron status','A',false,statusLimit),
    marker('TFR2','TFR2','TFR2','rs7385804','Nutrient Metabolism','Low iron status','A',false,statusLimit),
    marker('TF','TF','TF','rs3811647','Nutrient Metabolism','Low iron status','A',false,statusLimit),
    marker('MCM6','MCM6','MCM6','rs4988235','Food Tolerance / Caffeine','Lactose intolerance-related risk','A',false,'Susceptibility does not establish a clinical diagnosis.'),
    marker('HLA','HLA multi-marker algorithm','HLA algorithm','rs2395182','Food Tolerance / Caffeine','Gluten/celiac susceptibility algorithm','A',false,'One component of a six-marker HLA susceptibility algorithm; not diagnostic and not a basis to eliminate gluten by itself.'),
    marker('HLA','HLA multi-marker algorithm','HLA algorithm','rs7775228','Food Tolerance / Caffeine','Gluten/celiac susceptibility algorithm','A',false,'One component of a six-marker HLA susceptibility algorithm; not diagnostic and not a basis to eliminate gluten by itself.'),
    marker('HLA','HLA multi-marker algorithm','HLA algorithm','rs2187668','Food Tolerance / Caffeine','Gluten/celiac susceptibility algorithm','A',false,'One component of a six-marker HLA susceptibility algorithm; not diagnostic and not a basis to eliminate gluten by itself.'),
    marker('HLA','HLA multi-marker algorithm','HLA algorithm','rs4639334','Food Tolerance / Caffeine','Gluten/celiac susceptibility algorithm','A',false,'One component of a six-marker HLA susceptibility algorithm; not diagnostic and not a basis to eliminate gluten by itself.'),
    marker('HLA','HLA multi-marker algorithm','HLA algorithm','rs7454108','Food Tolerance / Caffeine','Gluten/celiac susceptibility algorithm','A',false,'One component of a six-marker HLA susceptibility algorithm; not diagnostic and not a basis to eliminate gluten by itself.'),
    marker('HLA','HLA multi-marker algorithm','HLA algorithm','rs4713586','Food Tolerance / Caffeine','Gluten/celiac susceptibility algorithm','A',false,'One component of a six-marker HLA susceptibility algorithm; not diagnostic and not a basis to eliminate gluten by itself.'),
    marker('ADORA2A','ADORA2A','ADORA2A','rs5751876','Food Tolerance / Caffeine','Caffeine sensitivity / anxiety-related response','A',false,associationLimit),
    marker('CYP1A2','CYP1A2','CYP1A2','rs2472300','Food Tolerance / Caffeine','Caffeine metabolism / cardiometabolic response','A',false,'Nutrigenetic use only; this marker is not presented as a pharmacogenomic medication-response predictor.'),
    marker('TCF7L2','TCF7L2','TCF7L2','rs12255372','Cardiometabolic Nutrigenetics','Whole-grain-related response','A',false,associationLimit),
    marker('ACE','ACE','ACE','rs4343','Cardiometabolic Nutrigenetics','Sodium / blood-pressure-related response','A',false,associationLimit),
    marker('FADS1','FADS1','FADS1','rs174547','Cardiometabolic Nutrigenetics','Omega-6 / omega-3-related response','A',false,statusLimit),
    marker('LIPC','LIPC','LIPC','rs1800588','Cardiometabolic Nutrigenetics','HDL response to physical activity','A',false,associationLimit),
    marker('FTO','FTO','FTO','rs9939609','Weight Management / Body Composition','Physical activity, protein and fat-related weight response','A',false,'Does not guarantee weight gain or loss.'),
    marker('ADRB2','ADRB2','ADRB2','rs1042713','Weight Management / Body Composition','Fat-loss response to physical activity','A',false,'Does not guarantee weight-loss response.'),
    marker('UCP1','UCP1','UCP1','rs1800592','Weight Management / Body Composition','Resting metabolic rate / energy balance','A',false,associationLimit),
    marker('TCF7L2','TCF7L2','TCF7L2','rs7903146','Weight Management / Body Composition','Total-fat-related body composition response','A',false,associationLimit),
    marker('APOA2','APOA2','APOA2','rs5082','Weight Management / Body Composition','Saturated-fat-related response','A',false,associationLimit),
    marker('PPARγ2 / PPARG','PPARG','PPARγ2','rs1801282','Weight Management / Body Composition','Monounsaturated-fat-related body composition response','A',false,associationLimit),
    marker('CD36','CD36','CD36','rs1761667','Eating Behavior','Fat taste perception','A',false,associationLimit),
    marker('GLUT2 / SLC2A2','SLC2A2','GLUT2','rs5400','Eating Behavior','Sugar preference','A',false,associationLimit),
    marker('MC4R','MC4R','MC4R','rs17782313','Eating Behavior','Eating between meals','A',false,associationLimit),
    marker('BDNF','BDNF','BDNF','rs6265','Exercise Physiology','Exercise motivation','B',false,associationLimit),
    marker('CYP19A1','CYP19A1','CYP19A1','rs2470158','Exercise Physiology','Exercise behavior','B',false,'Exercise association only; not a hormone-level or medication-response predictor.'),
    marker('LEPR','LEPR','LEPR','rs12405556','Exercise Physiology','Exercise behavior / energy regulation','B',false,associationLimit),
    marker('ACTN3','ACTN3','ACTN3','rs1815739','Exercise Physiology','Power/strength and muscle-damage response','B',false,associationLimit),
    marker('NFIA-AS2','NFIA-AS2','NFIA-AS2','rs1572312','Exercise Physiology','Endurance','B',false,associationLimit),
    marker('ADRB3','ADRB3','ADRB3','rs4994','Exercise Physiology','Endurance','B',false,associationLimit),
    marker('NRF2 / NFE2L2','NFE2L2','NRF2','rs12594956','Exercise Physiology','Endurance / mitochondrial adaptation','B',false,associationLimit),
    marker('GSTP1','GSTP1','GSTP1','rs1695','Exercise Physiology',['Endurance / VO2 response','Estrogen clearance-related insight'],'B/D',true,associationLimit + ' Hormone-related use is an additional insight.'),
    marker('PGC1α / PPARGC1A','PPARGC1A','PGC1α','rs8192678','Exercise Physiology','Aerobic adaptation','B',false,associationLimit),
    marker('WNT16','WNT16','WNT16','rs2707466','Exercise Physiology','Bone mass','B',false,associationLimit),
    marker('COL5A1','COL5A1','COL5A1','rs12722','Exercise Physiology','Achilles tendon injury','B',false,'Association does not predict that an injury will occur.'),
    marker('ADIPOQ','ADIPOQ','ADIPOQ','rs17300539','Additional Health & Wellness Insights','Long-term weight-loss maintenance','C',false,'Does not guarantee long-term weight loss or maintenance.'),
    marker('CLOCK','CLOCK','CLOCK','rs1801260','Additional Health & Wellness Insights','Short sleep duration','C',false,'Does not diagnose insomnia or another sleep disorder.'),
    marker('ALDH2','ALDH2','ALDH2','rs671','Additional Health & Wellness Insights','Alcohol sensitivity','C',false,associationLimit),
    marker('APOA5','APOA5','APOA5','rs662799','Additional Health & Wellness Insights','Total cholesterol','C',false,'Genetic association does not establish a current lipid value.'),
    marker('ABCG8','ABCG8','ABCG8','rs6544713','Additional Health & Wellness Insights','LDL cholesterol','C',false,'Genetic association does not establish a current lipid value.'),
    marker('ABCA1','ABCA1','ABCA1','rs1883025','Additional Health & Wellness Insights','HDL cholesterol','C',false,'Genetic association does not establish a current lipid value.'),
    marker('ANGPTL3','ANGPTL3','ANGPTL3','rs10889353','Additional Health & Wellness Insights','Triglycerides','C',false,'Genetic association does not establish a current lipid value.'),
    marker('ADCY5','ADCY5','ADCY5','rs11708067','Additional Health & Wellness Insights','Fasting glucose','C',false,'Genetic association does not establish a current glucose value.'),
    marker('IRS1','IRS1','IRS1','rs2943641','Additional Health & Wellness Insights','Insulin','C',false,'Genetic association does not establish a current insulin value.'),
    marker('MMP1','MMP1','MMP1','rs1799750','Additional Health & Wellness Insights','Rotator cuff injury','C',false,'Association does not predict that an injury will occur.'),
    marker('MMP3','MMP3','MMP3','rs3025058','Additional Health & Wellness Insights','Rotator cuff injury','C',false,'Association does not predict that an injury will occur.'),
    marker('TRPM6','TRPM6','TRPM6','rs11144134','Additional Health & Wellness Insights','Magnesium','C',false,statusLimit),
    marker('SLC30A3','SLC30A3','SLC30A3','rs11126936','Additional Health & Wellness Insights','Zinc','C',false,statusLimit),
    marker('AMY1','AMY1','AMY1','rs4244372','Additional Health & Wellness Insights','Starch metabolism','C',false,associationLimit),
    marker('Intergenic marker','', 'Intergenic marker','rs12272004','Additional Health & Wellness Insights','Vitamin E-related status','C',false,'This marker is intergenic; no gene is assigned. Predisposition does not establish current vitamin E status.'),
    marker('ADIPOQ','ADIPOQ','ADIPOQ','rs17366568','Additional Health & Wellness Insights','Adiponectin / inflammatory context','C',false,'Does not establish current inflammation or adiponectin status.'),
    marker('IL6','IL6','IL6','rs1800795','Additional Health & Wellness Insights','IL-6 / inflammatory context','C',false,'Does not establish current inflammation or IL-6 status.'),
    marker('SOD2','SOD2','SOD2','rs4880','Additional Health & Wellness Insights',['Antioxidant capacity','Oxidative damage-related insight'],'C/D',true,associationLimit + ' Hormone-related use is an additional insight.'),
    marker('NOS3','NOS3','NOS3','rs1799983','Additional Health & Wellness Insights','Nitric oxide-related trait','C',false,associationLimit),
    marker('NMB','NMB','NMB','rs1051168','Additional Health & Wellness Insights','Hunger susceptibility','C',false,associationLimit),
    marker('CYP17A1','CYP17A1','CYP17A1','rs743572','Hormone Metabolism','Estrogen-related hormone metabolism insight','D',true,hormoneLimit),
    marker('CYP19A1','CYP19A1','CYP19A1','rs10046','Hormone Metabolism','Aromatase / estrogen-androgen ratio insight','D',true,hormoneLimit),
    marker('CYP1B1','CYP1B1','CYP1B1','rs1056836','Hormone Metabolism','Estrogen by-product metabolism insight','D',true,hormoneLimit),
    marker('UGT2B15','UGT2B15','UGT2B15','rs1902023','Hormone Metabolism','DHT metabolism insight','D',true,hormoneLimit),
    marker('MTR','MTR','MTR','rs1805087','Methylation','Homocysteine / circulating folate-related insight','D',true,methylationLimit),
    marker('MTRR','MTRR','MTRR','rs1801394','Methylation','Homocysteine / circulating folate-related insight','D',true,methylationLimit),
    marker('MTHFR','MTHFR','MTHFR','rs1801131','Methylation','A1298C','D',true,methylationLimit)
  ];

  const ids = (...snps) => snps.map((snp) => {
    const item = geneticMarkersData.find((candidate) => candidate.snp === snp);
    if (!item) throw new Error(`Unknown marker in program configuration: ${snp}`);
    return item.id;
  });
  const programsData = [
    {
      id:'performance', number:'01', name:'Precision Performance™', status:'active', featured:true, expectedCount:44,
      positioning:'Genetic intelligence for performance, recovery and physical potential.',
      audience:'Athletes, active adults, coaches and clients seeking a more individualized approach to training, recovery and performance nutrition.',
      promise:'Translate relevant genetic insights, goals and professional context into a clearer performance strategy.',
      domains:['Performance & Exercise','Strength / Power','Endurance','Recovery & Muscle Damage','Injury / Connective Tissue','Body Composition','Performance Nutrition','Caffeine Response','Micronutrient Context','Iron Context'],
      markerIds:ids('rs11645428','rs601338','rs2266633','rs10741657','rs2282679','rs4680','rs1801133','rs2236225','rs12325817','rs7041','rs4588','rs17342717','rs1800562','rs1799945','rs4820268','rs7385804','rs3811647','rs5751876','rs2472300','rs12255372','rs4343','rs174547','rs1800588','rs9939609','rs1042713','rs1800592','rs7903146','rs5082','rs1801282','rs1761667','rs5400','rs17782313','rs6265','rs2470158','rs12405556','rs1815739','rs1572312','rs4994','rs12594956','rs1695','rs8192678','rs2707466','rs12722','rs11144134'),
      examples:ids('rs1815739','rs12594956','rs1695','rs8192678','rs9939609','rs2472300','rs1801260','rs174547'),
      deliverables:['Contextual intake and goals assessment','Relevant marker interpretation','Precision Performance Blueprint™','Private 1-hour professional consultation','Personalized next-step strategy'],
      limitations:'Performance findings are prioritized through training history, recovery context, individual goals and professional interpretation.',
      href:'../precision-performance/'
    },
    {
      id:'woman', number:'02', name:'Precision Woman™', status:'planned', featured:true, expectedCount:52,
      positioning:'Personalized wellness through every stage of adult life.',
      audience:'Adult women seeking a contextual view of nutrition, body composition, healthy aging, lifestyle and pathways involved in hormone metabolism.',
      promise:'Interpret wellness-related genetic insights alongside symptoms, medications, lifestyle and appropriate clinical evaluation.',
      domains:['Hormonal Context','Hormone Metabolism','Methylation','Folate / Choline','Micronutrients','Iron Context','Bone Health Context','Cardiometabolic Health','Metabolic Health','Sleep','Inflammation / Antioxidant Context'],
      markerIds:ids('rs11645428','rs601338','rs2266633','rs10741657','rs2282679','rs4680','rs1801133','rs2236225','rs12325817','rs7041','rs4588','rs17342717','rs1800562','rs1799945','rs4820268','rs7385804','rs3811647','rs2472300','rs12255372','rs4343','rs174547','rs1800588','rs9939609','rs1042713','rs1800592','rs7903146','rs5082','rs1801282','rs1761667','rs5400','rs17782313','rs1695','rs2707466','rs17300539','rs1801260','rs11708067','rs2943641','rs11144134','rs11126936','rs12272004','rs17366568','rs1800795','rs4880','rs1799983','rs1051168','rs743572','rs10046','rs1056836','rs1902023','rs1805087','rs1801394','rs1801131'),
      examples:ids('rs743572','rs10046','rs1801133','rs12325817','rs2282679','rs4820268','rs2707466','rs9939609'),
      deliverables:['Adult wellness intake','Domain-specific genetic interpretation','Medication and supplement context','Personalized nutrition and lifestyle priorities','Professional consultation and appropriate referrals'],
      limitations:'Women’s health findings are integrated with life stage, symptoms, relevant biomarkers and appropriate professional coordination.'
    },
    {
      id:'longevity', number:'03', name:'Precision Longevity™', status:'planned', featured:true, expectedCount:51,
      positioning:'Optimize the years you live well.',
      audience:'Adults focused on healthspan, preserving function, metabolic resilience and long-term wellness.',
      promise:'Connect cardiometabolic, muscle, bone, nutrient, sleep and oxidative-context insights into a long-term wellness strategy.',
      domains:['Healthspan','Cardiometabolic Resilience','Metabolic Health','Muscle & Aerobic Capacity','Bone','Inflammation','Antioxidant Capacity','Nutrient Status','Sleep','Lifestyle'],
      markerIds:ids('rs11645428','rs601338','rs2266633','rs10741657','rs2282679','rs4680','rs1801133','rs2236225','rs12325817','rs7041','rs4588','rs17342717','rs1800562','rs1799945','rs4820268','rs7385804','rs3811647','rs2472300','rs12255372','rs4343','rs174547','rs1800588','rs9939609','rs1042713','rs1800592','rs7903146','rs5082','rs1801282','rs1572312','rs1695','rs8192678','rs2707466','rs17300539','rs1801260','rs671','rs662799','rs6544713','rs1883025','rs10889353','rs11708067','rs2943641','rs11144134','rs11126936','rs4244372','rs12272004','rs17366568','rs1800795','rs4880','rs1799983','rs1051168','rs1801131'),
      examples:ids('rs662799','rs11708067','rs4343','rs4880','rs1815739','rs2707466','rs2282679','rs1801260'),
      deliverables:['Healthspan-focused assessment','Relevant genetic and available biomarker context','Lifestyle and nutrition priorities','Medication and supplement review where appropriate','Long-term wellness roadmap'],
      limitations:'Longevity findings support a healthspan strategy centered on function, resilience, modifiable factors and longitudinal follow-through.'
    },
    {
      id:'metabolic', number:'04', name:'Precision Metabolic™', status:'planned', featured:false, expectedCount:27,
      positioning:'Understand how your biology may influence your response to nutrition, activity and energy balance.',
      audience:'Adults seeking a more individualized framework for body composition, nutrition, eating behavior, metabolic wellness and activity.',
      promise:'Organize relevant biology and behavior into a practical strategy without promising genetically guaranteed weight loss.',
      domains:['Energy Balance','Body Composition','Macronutrient Response','Fat Response','Eating Behavior','Hunger / Appetite','Glucose Context','Insulin Context','Lipid Context','Physical Activity','Weight Maintenance'],
      markerIds:ids('rs2472300','rs12255372','rs4343','rs174547','rs1800588','rs9939609','rs1042713','rs1800592','rs7903146','rs5082','rs1801282','rs1761667','rs5400','rs17782313','rs17300539','rs1801260','rs662799','rs6544713','rs1883025','rs10889353','rs11708067','rs2943641','rs11144134','rs4244372','rs17366568','rs1800795','rs1051168'),
      examples:ids('rs9939609','rs1042713','rs1800592','rs7903146','rs17782313','rs5400','rs11708067','rs1801260'),
      deliverables:['Metabolic goals assessment','Relevant marker interpretation','Nutrition and activity considerations','Medication and supplement context','Personalized strategy and evaluation priorities'],
      limitations:'Metabolic findings are integrated with available measurements, nutrition, activity, medications and individualized clinical priorities.'
    },
    {
      id:'nutrients', number:'05', name:'Precision Nutrients™', status:'planned', featured:false, expectedCount:24,
      positioning:'Personalized nutrition starts with understanding where individual differences may matter.',
      audience:'Adults seeking a focused view of nutrient-related genetic insights and areas worth evaluating.',
      promise:'Identify nutrient-related predispositions and questions that may merit dietary, laboratory or professional evaluation.',
      domains:['Vitamin A','Vitamin B12','Vitamin C','Vitamin D','Vitamin E Context','Folate','Choline','Calcium','Iron','Magnesium','Zinc','Omega Fatty Acids','Starch Response','Food / Nutrient Context'],
      markerIds:ids('rs11645428','rs601338','rs2266633','rs10741657','rs2282679','rs4680','rs1801133','rs2236225','rs12325817','rs7041','rs4588','rs17342717','rs1800562','rs1799945','rs4820268','rs7385804','rs3811647','rs4988235','rs12255372','rs174547','rs11144134','rs11126936','rs4244372','rs12272004'),
      examples:ids('rs11645428','rs601338','rs10741657','rs1801133','rs12325817','rs1800562','rs4820268','rs174547'),
      deliverables:['Nutrition-focused intake','Nutrient-related genetic interpretation','Areas worth evaluating','Medication, OTC and supplement review','Personalized food and lifestyle considerations'],
      limitations:'Nutrient findings are interpreted with dietary history, supplement use, medications and available biomarkers to guide personalized priorities.'
    },
    {
      id:'sleep-recovery', number:'06', name:'Precision Sleep & Recovery™', status:'planned', featured:false, expectedCount:16,
      positioning:'A personalized lens on sleep, caffeine, recovery and physical resilience.',
      audience:'Active adults and athletes seeking clearer context around sleep habits, stimulant use, recovery and injury-related traits.',
      promise:'Integrate sleep, caffeine, exercise and recovery-related insights into practical lifestyle considerations.',
      domains:['Sleep Duration','Circadian Context','Caffeine Sensitivity','Caffeine Metabolism','Stress / Pain Perception','Muscle Damage','Oxidative Stress','Inflammation','Exercise Recovery','Connective Tissue','Recovery Nutrition'],
      markerIds:ids('rs4680','rs5751876','rs2472300','rs174547','rs6265','rs1815739','rs12594956','rs1695','rs8192678','rs2707466','rs12722','rs1801260','rs1799750','rs3025058','rs1800795','rs4880'),
      examples:ids('rs1801260','rs2472300','rs5751876','rs1815739','rs4680','rs4880','rs12722','rs11144134'),
      deliverables:['Sleep and recovery intake','Relevant genetic interpretation','Caffeine and stimulant review','Recovery nutrition and lifestyle considerations','Personalized recovery strategy'],
      limitations:'Sleep and recovery findings are integrated with routines, training load, caffeine, stress and the appropriate clinical pathway.'
    },
    {
      id:'cardiometabolic', number:'07', name:'Precision Cardiometabolic™', status:'planned', featured:false, expectedCount:26,
      positioning:'Nutrition, activity and metabolic context for long-term cardiometabolic wellness.',
      audience:'Adults seeking a personalized wellness discussion around lipids, glucose, insulin, blood-pressure-related nutrition and activity.',
      promise:'Interpret relevant predispositions alongside available biomarkers and professional context.',
      domains:['Lipids','LDL Context','HDL Context','Triglycerides','Glucose','Insulin','Sodium Response','Blood-Pressure-Related Nutrition','Omega Fatty Acids','Physical Activity Response','Inflammation','Nitric Oxide','Homocysteine / Methylation Context','Sleep / Metabolic Context'],
      markerIds:ids('rs1801133','rs2472300','rs12255372','rs4343','rs174547','rs1800588','rs9939609','rs1042713','rs1800592','rs7903146','rs5082','rs1801282','rs17300539','rs1801260','rs662799','rs6544713','rs1883025','rs10889353','rs11708067','rs2943641','rs17366568','rs1800795','rs4880','rs1799983','rs1805087','rs1801394'),
      examples:ids('rs662799','rs6544713','rs11708067','rs4343','rs174547','rs17366568','rs4880','rs1801133'),
      deliverables:['Cardiometabolic goals and history','Relevant genetic interpretation','Available biomarker integration','Medication and supplement context','Nutrition, activity and referral priorities'],
      limitations:'Cardiometabolic findings are integrated with current measurements, medication context, lifestyle and professional coordination.'
    },
    {
      id:'digestive', number:'08', name:'Precision Digestive™', status:'planned', featured:false, expectedCount:9,
      positioning:'Food tolerance and digestive nutrition through a personalized lens.',
      audience:'Adults seeking context around lactose-related tolerance, gluten/celiac susceptibility, starch metabolism and B12-related nutrition.',
      promise:'Use a limited, evidence-conscious genetic lens to identify digestive-nutrition questions worth evaluating.',
      domains:['Lactose-Related Tolerance','HLA / Gluten Susceptibility Context','Starch Metabolism','Vitamin B12-Related Nutrition','Secretor / Nutritional Context'],
      markerIds:ids('rs601338','rs4988235','rs2395182','rs7775228','rs2187668','rs4639334','rs7454108','rs4713586','rs4244372'),
      examples:ids('rs4988235','rs2395182','rs7775228','rs2187668','rs601338','rs4244372'),
      deliverables:['Digestive-nutrition intake','Multi-marker HLA context where applicable','Food tolerance and nutrient-related interpretation','Medication, OTC and supplement context','Appropriate evaluation and referral questions'],
      limitations:'Digestive findings are interpreted with food patterns, symptoms, tolerance history and the appropriate clinical evaluation.'
    },
    {
      id:'pharmacogenomics', number:'09', name:'Precision Pharmacogenomics™', status:'coming-soon', featured:false, expectedCount:0, requiresSeparatePanel:true,
      positioning:'Medication-specific insight through a validated PGx framework and PharmD interpretation.',
      audience:'A future professional service for clients whose medication questions are appropriate for a validated PGx assay and evidence framework.',
      promise:'Genotype + medication profile + validated PGx evidence + pharmaceutical consultation + actionable medication insight.',
      domains:['Validated PGx Genotype','Medication Profile','Evidence Framework','Pharmaceutical Consultation','Actionable Insight'],
      markerIds:[], examples:[],
      deliverables:['Validated medication-specific PGx panel','Medication history assessment','Evidence-based PGx interpretation','PharmD consultation','Actionable medication discussion and professional coordination'],
      limitations:'Coming soon. The medication-specific PGx pathway combines validated evidence, the current medication profile and PharmD clinical judgment.'
    }
  ];

  programsData.forEach((program) => program.markerIds.forEach((id) => {
    const item = geneticMarkersData.find((candidate) => candidate.id === id);
    if (item && !item.programs.includes(program.id)) item.programs.push(program.id);
  }));

  window.PWI_DATA = {
    geneticMarkersData,
    programsData,
    traitsData: [...new Set(geneticMarkersData.flatMap((item) => item.traits))],
    evidenceHierarchy: {
      A:'Nutrigenetic interaction with actionable report recommendation',
      B:'Fitness/exercise response marker with report recommendation',
      C:'Additional health/wellness association',
      D:'Hormone/methylation contextual insight for professional integration'
    },
    advancedModules:[{
      id:'hormone-methylation',
      name:'Hormone & Methylation Insights™',
      type:'Advanced interpretation module',
      programs:['woman','longevity'],
      markerIds:ids('rs743572','rs10046','rs1056836','rs1902023','rs4880','rs4680','rs1695','rs2266633','rs1805087','rs1801394','rs1801131','rs1801133'),
      limitation:'These pathway insights are integrated with life stage, symptoms, relevant biomarkers and PharmD clinical interpretation.'
    }]
  };
})();
