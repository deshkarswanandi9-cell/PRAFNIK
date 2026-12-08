/**
 * Verified Product Catalog for Prafnik Pharmaceuticals.
 * All product names, compositions, dosage forms, packaging, ingredients,
 * indications, and advantages are transcribed directly from Prafnik's
 * official product brochures (product1.jpeg - product7.jpeg).
 */
(function (global) {
  var THERAPEUTIC_CATEGORIES = [
    {
      id: 'all',
      name: 'All Therapeutic Areas',
      shortName: 'All',
      description: 'Complete specialty pharmaceutical portfolio across all therapeutic segments.',
      icon: 'grid'
    },
    {
      id: 'gastroenterology',
      name: 'Gastroenterology',
      shortName: 'Gastroenterology',
      description: 'Acid-peptic disorder, GERD, gastritis, and upper GI motility formulations.',
      icon: 'stomach'
    },
    {
      id: 'pain-orthopaedic',
      name: 'Pain & Orthopaedic Care',
      shortName: 'Pain & Orthopaedic',
      description: 'Analgesic, anti-inflammatory, antipyretic, and anti-edematous therapies for musculoskeletal pain.',
      icon: 'bone'
    },
    {
      id: 'bone-nutrition',
      name: 'Bone & Nutritional Support',
      shortName: 'Bone & Nutrition',
      description: 'Calcium, Vitamin D3, Magnesium, and Zinc supplementation for bone density and immunity.',
      icon: 'shield'
    },
    {
      id: 'hematinic-maternal',
      name: 'Hematinic & Maternal Care',
      shortName: 'Hematinic Care',
      description: 'Bioavailable iron, folic acid, and zinc support for haemoglobin levels and maternal health.',
      icon: 'drop'
    },
    {
      id: 'respiratory-allergy',
      name: 'Respiratory & Allergy Care',
      shortName: 'Allergy Care',
      description: 'Dual-action antihistamine and leukotriene receptor antagonist relief for allergic conditions.',
      icon: 'lungs'
    }
  ];

  var DOSAGE_FORMS = [
    {
      id: 'all',
      name: 'All Formulations',
      description: 'View all dosage forms in the Prafnik portfolio.'
    },
    {
      id: 'tablets',
      name: 'Tablets',
      description: 'Oral solid tablet formulations including gastro-resistant, combination analgesic, hematinic, anti-allergic, and bone nutrition tablets.'
    },
    {
      id: 'capsules',
      name: 'Capsules',
      description: 'Enteric-coated and sustained-release dual-action capsule formulation for gastric protection and motility.'
    }
  ];

  var PRODUCTS = [
    {
      id: 'pantomera-40',
      slug: 'pantomera-40',
      name: 'Pantomera\u2122-40',
      genericTitle: 'Pantoprazole Gastro-resistant Tablets IP 40 mg',
      composition: 'Each gastro-resistant tablet contains: Pantoprazole Sodium Sesquihydrate IP eq. to Pantoprazole 40 mg; Excipients q.s.; Colour: Yellow Oxide of Iron & Titanium Dioxide IP.',
      shortComposition: 'Pantoprazole Gastro-resistant Tablets IP 40 mg',
      dosageForm: 'Tablets',
      dosageFormId: 'tablets',
      category: 'Gastroenterology',
      categoryId: 'gastroenterology',
      packaging: '10x10 Tablets',
      rxStatus: 'Rx',
      positioning: 'Effective Acid Control | Lasting Relief',
      tagline: 'Care for a Healthier Tomorrow',
      cardImageWebp: '../assets/images/cards/pantomera-40.webp',
      cardImageJpeg: '../assets/images/cards/pantomera-40.jpeg',
      brochureImageWebp: '../assets/images/products/pantomera-40.webp',
      brochureImageJpeg: '../assets/images/products/pantomera-40.jpeg',
      highlights: [
        'Reduces Gastric Acid Secretion',
        'Helps in Healing Gastric Mucosa',
        'Relieves Acidity, Heartburn & GERD Symptoms',
        'Well Tolerated with Favorable Safety Profile'
      ],
      ingredients: [
        {
          name: 'Pantoprazole 40 mg',
          points: [
            'Pantoprazole is a proton pump inhibitor (PPI).',
            'Works by specifically blocking the gastric proton pump (H+/K+ ATPase) in the stomach lining.',
            'Leads to a significant and long-lasting reduction in gastric acid secretion.',
            'Helps in healing and maintains a healthy gastric environment.'
          ]
        }
      ],
      indications: [
        'Gastroesophageal Reflux Disease (GERD)',
        'Acid Peptic Disorders',
        'Gastric & Duodenal Ulcers',
        'Erosive Esophagitis',
        'As part of H. pylori Eradication Therapy (As per guidelines)'
      ],
      advantages: [
        'Powerful and sustained acid suppression',
        'Effective relief from acidity and heartburn',
        'Helps in healing erosive lesions',
        'Suitable for short and long-term therapy as per medical advice',
        'Well tolerated with a favorable safety profile'
      ]
    },
    {
      id: 'pantomera-d',
      slug: 'pantomera-d',
      name: 'Pantomera\u2122-D',
      genericTitle: 'Pantoprazole 40 mg (EC) & Domperidone 30 mg (SR) Capsules IP',
      composition: 'Pantoprazole 40 mg (Enteric Coated) & Domperidone 30 mg (Sustained Release) Capsules IP.',
      shortComposition: 'Pantoprazole 40 mg (EC) & Domperidone 30 mg (SR) Capsules IP',
      dosageForm: 'Capsules',
      dosageFormId: 'capsules',
      category: 'Gastroenterology',
      categoryId: 'gastroenterology',
      packaging: '10x10 Capsules',
      rxStatus: 'Rx',
      positioning: 'Powerful Relief | Better Motility | Lasting Comfort',
      tagline: 'Complete Care for Gastric Comfort',
      cardImageWebp: '../assets/images/cards/pantomera-d.webp',
      cardImageJpeg: '../assets/images/cards/pantomera-d.jpeg',
      brochureImageWebp: '../assets/images/products/pantomera-d.webp',
      brochureImageJpeg: '../assets/images/products/pantomera-d.jpeg',
      highlights: [
        'Reduces Excess Acid',
        'Controls Nausea & Vomiting',
        'Improves Gastric Motility',
        'Provides Long-term Gastric Protection'
      ],
      ingredients: [
        {
          name: 'Pantoprazole 40 mg (EC)',
          points: [
            'A proton pump inhibitor (PPI) that reduces gastric acid secretion by specifically blocking the H+/K+ ATPase enzyme.',
            'Provides effective and sustained control of acid-related disorders.',
            'Helps in healing and maintenance of gastric mucosa.',
            'Enteric coated formulation ensures targeted release in the intestine.'
          ]
        },
        {
          name: 'Domperidone 30 mg (SR)',
          points: [
            'A prokinetic and antiemetic agent.',
            'Enhances upper gastrointestinal motility and gastric emptying.',
            'Helps control nausea, vomiting, fullness and bloating.',
            'Sustained release formulation provides prolonged action and better symptom control.'
          ]
        }
      ],
      indications: [
        'GERD (Acid Reflux)',
        'Gastritis',
        'Peptic Ulcers',
        'Nausea & Vomiting',
        'Dyspepsia (Bloating & Fullness)'
      ],
      advantages: [
        'Dual action \u2013 Acid suppression + Prokinetic effect',
        'Effective relief from acidity, nausea and vomiting',
        'Improves gastric emptying and reduces gastric discomfort',
        'Sustained and longer duration of action with SR formulation',
        'Well tolerated with a favorable safety profile as per medical advice'
      ]
    },
    {
      id: 'acefnik-p',
      slug: 'acefnik-p',
      name: 'Acefnik\u2122-P',
      genericTitle: 'Aceclofenac 100 mg + Paracetamol 325 mg Tablets',
      composition: 'Aceclofenac 100 mg + Paracetamol 325 mg Tablets.',
      shortComposition: 'Aceclofenac 100 mg + Paracetamol 325 mg Tablets',
      dosageForm: 'Tablets',
      dosageFormId: 'tablets',
      category: 'Pain & Orthopaedic Care',
      categoryId: 'pain-orthopaedic',
      packaging: '10x10 Tablets',
      rxStatus: 'Rx',
      positioning: 'Analgesic | Anti-inflammatory | Antipyretic',
      tagline: 'Freedom from Pain for a Better Tomorrow',
      cardImageWebp: '../assets/images/cards/acefnik-p.webp',
      cardImageJpeg: '../assets/images/cards/acefnik-p.jpeg',
      brochureImageWebp: '../assets/images/products/acefnik-p.webp',
      brochureImageJpeg: '../assets/images/products/acefnik-p.jpeg',
      highlights: [
        'Reduces Inflammation',
        'Relieves Pain Effectively',
        'Helps in Fever Management'
      ],
      ingredients: [
        {
          name: 'Aceclofenac 100 mg',
          points: [
            'A non-steroidal anti-inflammatory drug (NSAID) with potent analgesic and anti-inflammatory activity.',
            'Inhibits cyclo-oxygenase (COX) and reduces prostaglandin synthesis, helping to relieve pain, inflammation and stiffness.',
            'Well tolerated with a favorable safety profile.'
          ]
        },
        {
          name: 'Paracetamol 325 mg',
          points: [
            'A trusted analgesic and antipyretic agent.',
            'Provides effective relief from mild to moderate pain.',
            'Helps reduce fever and enhances overall analgesic effect in combination with Aceclofenac.'
          ]
        }
      ],
      indications: [
        'Osteoarthritis',
        'Low Back Pain',
        'Muscular Pain',
        'Rheumatic Conditions',
        'Sports Injuries'
      ],
      advantages: [
        'Dual action for effective pain relief and inflammation control',
        'Helps improve mobility and quality of life',
        'Useful in acute and chronic painful conditions',
        'Well tolerated and suitable for long-term use as per medical advice'
      ]
    },
    {
      id: 'acefnik-sp',
      slug: 'acefnik-sp',
      name: 'Acefnik\u2122-SP',
      genericTitle: 'Aceclofenac 100 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg Tablets',
      composition: 'Aceclofenac 100 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg Tablets.',
      shortComposition: 'Aceclofenac 100 mg + Paracetamol 325 mg + Serratiopeptidase 15 mg Tablets',
      dosageForm: 'Tablets',
      dosageFormId: 'tablets',
      category: 'Pain & Orthopaedic Care',
      categoryId: 'pain-orthopaedic',
      packaging: '10x10 Tablets',
      rxStatus: 'Rx',
      positioning: 'Analgesic | Anti-inflammatory | Anti-edematous',
      tagline: 'Triple Relief for Active Living',
      cardImageWebp: '../assets/images/cards/acefnik-sp.webp',
      cardImageJpeg: '../assets/images/cards/acefnik-sp.jpeg',
      brochureImageWebp: '../assets/images/products/acefnik-sp.webp',
      brochureImageJpeg: '../assets/images/products/acefnik-sp.jpeg',
      highlights: [
        'Reduces Inflammation & Swelling',
        'Relieves Pain Effectively',
        'Improves Mobility & Comfort'
      ],
      ingredients: [
        {
          name: 'Aceclofenac 100 mg',
          points: [
            'A non-steroidal anti-inflammatory drug (NSAID) with potent analgesic and anti-inflammatory activity.',
            'Inhibits cyclo-oxygenase (COX) and reduces prostaglandin synthesis, helping to relieve pain, inflammation and stiffness.',
            'Well tolerated with a favorable safety profile.'
          ]
        },
        {
          name: 'Paracetamol 325 mg',
          points: [
            'A trusted analgesic and antipyretic agent.',
            'Provides effective relief from mild to moderate pain.',
            'Helps reduce fever and enhances overall analgesic effect in combination with Aceclofenac.'
          ]
        },
        {
          name: 'Serratiopeptidase 15 mg',
          points: [
            'A proteolytic enzyme with anti-inflammatory and anti-edematous properties.',
            'Helps in faster resolution of swelling and inflammation.',
            'Supports better tissue healing and improved functional recovery.'
          ]
        }
      ],
      indications: [
        'Osteoarthritis',
        'Low Back Pain',
        'Muscular Pain',
        'Rheumatic Conditions',
        'Sports Injuries'
      ],
      advantages: [
        'Triple action for comprehensive pain relief',
        'Effectively reduces pain, inflammation and swelling',
        'Helps improve mobility and quality of life',
        'Useful in acute and chronic painful conditions',
        'Well tolerated and suitable for long-term use as per medical advice'
      ]
    },
    {
      id: 'prafovit-cb',
      slug: 'prafovit-cb',
      name: 'Prafovit\u2122-CB',
      genericTitle: 'Calcium Citrate Malate, Vitamin D3, Magnesium & Zinc Sulphate Tablets',
      composition: 'Calcium Citrate Malate, Vitamin D3, Magnesium & Zinc Sulphate Tablets.',
      shortComposition: 'Calcium Citrate Malate, Vitamin D3, Magnesium & Zinc Sulphate Tablets',
      dosageForm: 'Tablets',
      dosageFormId: 'tablets',
      category: 'Bone & Nutritional Support',
      categoryId: 'bone-nutrition',
      packaging: '10x10 Tablets',
      rxStatus: null,
      positioning: 'Strength for Bones | Energy for Life | Immunity Support',
      tagline: 'Complete Nutrition Support for a Healthier Tomorrow',
      cardImageWebp: '../assets/images/cards/prafovit-cb.webp',
      cardImageJpeg: '../assets/images/cards/prafovit-cb.jpeg',
      brochureImageWebp: '../assets/images/products/prafovit-cb.webp',
      brochureImageJpeg: '../assets/images/products/prafovit-cb.jpeg',
      highlights: [
        'Supports Strong Bones & Teeth',
        'Improves Energy & Stamina',
        'Boosts Immunity',
        'Helps in Muscle Function',
        'Supports Nerve & Body Function'
      ],
      ingredients: [
        {
          name: 'Calcium Citrate Malate',
          points: [
            'Helps in development and maintenance of strong bones and teeth.',
            'Supports bone mineralization and bone density.',
            'Useful during calcium deficiency and increased calcium requirement.'
          ]
        },
        {
          name: 'Vitamin D3',
          points: [
            'Enhances absorption of calcium and phosphorus.',
            'Helps in building and maintaining healthy bones.',
            'Supports muscle strength and immune function.'
          ]
        },
        {
          name: 'Magnesium',
          points: [
            'Supports bone health and muscle function.',
            'Helps in energy production and reduces fatigue.',
            'Maintains normal nerve and muscle function.'
          ]
        },
        {
          name: 'Zinc Sulphate',
          points: [
            'Supports immune system and overall health.',
            'Helps in cell growth, tissue repair and enzyme function.',
            'Useful for better wound healing and antioxidant support.'
          ]
        }
      ],
      indications: [
        'Calcium Deficiency',
        'Osteopenia & Osteoporosis (As adjuvant)',
        'Growing Age, Pregnancy & Lactation (As per medical advice)',
        'Increased Physiological Demand (Active Lifestyle)',
        'Bone & Muscular Weakness'
      ],
      advantages: [
        'Complete combination for bone, muscle and immune health',
        'Helps maintain calcium levels and bone density',
        'Useful in calcium & vitamin D3 deficiency states',
        'Supports active lifestyle and overall well-being',
        'Well tolerated with a favorable safety profile'
      ]
    },
    {
      id: 'ferofnik-z',
      slug: 'ferofnik-z',
      name: 'Ferofnik\u2122-Z',
      genericTitle: 'Ferrous Ascorbate, Folic Acid & Zinc Sulphate Tablets',
      composition: 'Ferrous Ascorbate, Folic Acid & Zinc Sulphate Tablets.',
      shortComposition: 'Ferrous Ascorbate, Folic Acid & Zinc Sulphate Tablets',
      dosageForm: 'Tablets',
      dosageFormId: 'tablets',
      category: 'Hematinic & Maternal Care',
      categoryId: 'hematinic-maternal',
      packaging: '10x10 Tablets',
      rxStatus: null,
      positioning: 'Complete Hematinic Support',
      tagline: 'Rebuild Replenish Revitalize',
      cardImageWebp: '../assets/images/cards/ferofnik-z.webp',
      cardImageJpeg: '../assets/images/cards/ferofnik-z.jpeg',
      brochureImageWebp: '../assets/images/products/ferofnik-z.webp',
      brochureImageJpeg: '../assets/images/products/ferofnik-z.jpeg',
      highlights: [
        'Helps in Formation of Healthy Red Blood Cells',
        'Fights Fatigue & Weakness',
        'Boosts Immunity',
        'Supports Women\u2019s Health During Pregnancy & Lactation',
        'Improves Overall Well-being'
      ],
      ingredients: [
        {
          name: 'Ferrous Ascorbate',
          points: [
            'A gentle and highly bioavailable form of iron.',
            'Helps in the formation of haemoglobin and red blood cells.',
            'Helps to prevent iron deficiency and associated anemia.'
          ]
        },
        {
          name: 'Folic Acid',
          points: [
            'Essential for red blood cell formation.',
            'Supports healthy cell growth and development.',
            'Important during pregnancy and lactation.'
          ]
        },
        {
          name: 'Zinc Sulphate',
          points: [
            'Helps in immune system function.',
            'Supports wound healing and tissue repair.',
            'Contributes to overall growth and well-being.'
          ]
        }
      ],
      indications: [
        'Iron Deficiency Anaemia',
        'Weakness & Fatigue',
        'During Pregnancy & Lactation',
        'General Debility',
        'Low Immunity'
      ],
      advantages: [
        'Triple action for better haematinic support',
        'Helps restore and maintain normal haemoglobin levels',
        'Reduces fatigue and improves energy levels',
        'Supports immunity and overall health',
        'Well tolerated with a favorable safety profile'
      ]
    },
    {
      id: 'montipraf-l',
      slug: 'montipraf-l',
      name: 'Montipraf\u2122-L',
      genericTitle: 'Levocetirizine HCl 5 mg & Montelukast 10 mg Tablets',
      composition: 'Levocetirizine HCl 5 mg & Montelukast 10 mg Tablets IP.',
      shortComposition: 'Levocetirizine HCl 5 mg & Montelukast 10 mg Tablets',
      dosageForm: 'Tablets',
      dosageFormId: 'tablets',
      category: 'Respiratory & Allergy Care',
      categoryId: 'respiratory-allergy',
      packaging: '10x10 Tablets',
      rxStatus: 'Rx',
      positioning: 'Dual Action | Complete Allergy Relief',
      tagline: 'Breathe Easy Live Allergy Free',
      cardImageWebp: '../assets/images/cards/montipraf-l.webp',
      cardImageJpeg: '../assets/images/cards/montipraf-l.jpeg',
      brochureImageWebp: '../assets/images/products/montipraf-l.webp',
      brochureImageJpeg: '../assets/images/products/montipraf-l.jpeg',
      highlights: [
        'Relieves Allergic Symptoms',
        'Helps in Breathing Comfort',
        'Controls Seasonal & Perennial Allergies',
        'Reduces Sneezing, Runny Nose & Itchy Eyes',
        'Supports Better Quality of Life'
      ],
      ingredients: [
        {
          name: 'Levocetirizine HCl 5 mg',
          points: [
            'A selective and long-acting H1-antihistamine.',
            'Helps relieve allergy symptoms such as sneezing, runny nose, itchy and watery eyes.',
            'Provides effective and sustained relief.',
            'Well tolerated with a favorable safety profile.'
          ]
        },
        {
          name: 'Montelukast 10 mg',
          points: [
            'A leukotriene receptor antagonist (LTRA).',
            'Helps block the action of leukotrienes, which are responsible for allergy and airway inflammation.',
            'Supports better breathing and reduces allergy-related symptoms.',
            'Useful in seasonal and perennial allergic conditions.'
          ]
        }
      ],
      indications: [
        'Allergic Rhinitis (Sneezing, Runny Nose)',
        'Allergic Conjunctivitis (Itchy, Watery Eyes)',
        'Seasonal Allergies',
        'Allergic Cough',
        'Dust, Pollen & Environmental Allergies'
      ],
      advantages: [
        'Dual action for complete allergy relief',
        'Relieves nasal, ocular and respiratory symptoms',
        'Helps in better breathing and reduces allergy-related inflammation',
        'Useful in seasonal and perennial allergic conditions',
        'Well tolerated and suitable for long-term use as per medical advice'
      ]
    }
  ];

  global.PrafnikCatalog = {
    THERAPEUTIC_CATEGORIES: THERAPEUTIC_CATEGORIES,
    DOSAGE_FORMS: DOSAGE_FORMS,
    PRODUCTS: PRODUCTS
  };
})(window);
