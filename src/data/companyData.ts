import { ServiceItem, BeforeAfterProject, Testimonial, TownCoverage, BlogPost } from '../types';

export const COMPANY_INFO = {
  name: 'Oakley Trees & Green',
  owner: 'Tom',
  phone: '07804 773550',
  formattedPhone: '07804 773550',
  phoneHref: 'tel:07804773550',
  whatsappHref: 'https://wa.me/447804773550?text=Hi%20Tom,%20I%20would%20like%20a%20free%20quote%20for%20tree%20or%20garden%20services.',
  email: 'oakleytreesandgreen@gmail.com',
  tagline: 'Certified Arborist & Garden Specialist',
  primaryLocation: 'West Midlands',
  openingHours: 'Mon - Sat: 7:00 AM - 7:00 PM',
  qualifications: 'NPTC & City & Guilds Certified Arborists',
  trustBadges: [
    'NPTC Certified Arborist',
    '100% Green Waste Recycled',
    'Friendly Local Service',
    'Free No-Obligation Quotes'
  ]
};

// Generated & Curated high quality imagery
import heroArboristImg from '../assets/images/hero_arborist_work_1786023736238.jpg';
import emergencyImg from '../assets/images/emergency_tree_removal_1786023751888.jpg';
import gardenPristineImg from '../assets/images/garden_landscape_pristine_1786023766450.jpg';

export const IMAGES = {
  hero: heroArboristImg,
  emergency: emergencyImg,
  gardenPristine: gardenPristineImg,
  treeSurgery: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200',
  treeRemoval: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=1200',
  crownReduction: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=1200',
  hedgeTrimming: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1200',
  gardenClearance: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80&w=1200',
  grassCutting: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb12765?auto=format&fit=crop&q=80&w=1200',
  stumpGrinding: 'https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&q=80&w=1200',
  commercial: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
  teamTom: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
  equipment: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200'
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'tree-surgery',
    slug: 'tree-surgery',
    title: 'Tree Surgery',
    shortDescription: 'Comprehensive surgical care for trees of all species to maintain health, structure, and aesthetic balance.',
    fullDescription: 'Our certified tree surgery services combine arboricultural science with precision craftsmanship. Whether your trees require structural pruning, disease management, or health diagnostic care, Tom and our team ensure your trees thrive safely and beautifully.',
    category: 'Tree Surgery',
    heroImage: IMAGES.treeSurgery,
    galleryImages: [IMAGES.hero, IMAGES.treeSurgery, IMAGES.crownReduction],
    isPopular: true,
    benefits: [
      'Promotes long-term tree health and structural stability',
      'Prevents hazardous limb drops during storms',
      'Enhances natural light entry to surrounding garden areas',
      'Executed by NPTC qualified climbing arborists',
      'Full removal and 100% recycling of wood chippings'
    ],
    whatsIncluded: [
      'Comprehensive tree risk inspection prior to work',
      'Precision branch removal using rigging equipment',
      'Sterilized cutting tools to prevent fungal transmission',
      'Site protection setup for lawns, fences, and glasshouses',
      'Complete ground cleanup and wood chip clearance'
    ],
    processSteps: [
      { step: 1, title: 'Initial Assessment', description: 'Tom inspects the tree health, species, surroundings, and structural soundness.' },
      { step: 2, title: 'Risk & Safety Plan', description: 'Rigging plan established, drop zones marked, and safety barriers set up.' },
      { step: 3, title: 'Surgical Pruning', description: 'Expert climbers execute target pruning using sharp, clean professional saws.' },
      { step: 4, title: 'Debris Processing', description: 'Limb wood processed through wood chipper; logs neatly stacked or removed.' },
      { step: 5, title: 'Final Inspection', description: 'Thorough ground sweep and customer sign-off to ensure complete satisfaction.' }
    ],
    faqs: [
      { question: 'When is the best time of year for tree surgery?', answer: 'For most species, late autumn through late winter during dormant phases is ideal, though emergency or safety pruning can be performed year-round.' },
      { question: 'Do you check for Tree Preservation Orders (TPO)?', answer: 'Yes! We conduct full checks with local council planning authorities prior to starting work in protected or conservation zones.' }
    ],
    priceGuide: 'From £180 per tree depending on size and access'
  },
  {
    id: 'tree-removal',
    slug: 'tree-removal',
    title: 'Tree Removal & Sectional Felling',
    shortDescription: 'Safe, controlled removal of dangerous, diseased, or unwanted trees in tight or open spaces.',
    fullDescription: 'When a tree is dead, severely diseased, structurally compromised, or outgrowing its location, complete removal becomes necessary. We specialize in sectional dismantling using advanced rigging ropes and cranes in confined gardens, guaranteeing zero damage to property.',
    category: 'Tree Surgery',
    heroImage: IMAGES.treeRemoval,
    galleryImages: [IMAGES.treeRemoval, IMAGES.emergency, IMAGES.hero],
    isPopular: true,
    benefits: [
      'Eliminates safety risks to roofs, driveways, and power lines',
      'Frees up garden space for extensions or landscaping',
      'Stops spread of contagious tree fungi and pests',
      'Controlled sectional lowering prevents ground impact',
      'Careful site protection for absolute peace of mind'
    ],
    whatsIncluded: [
      'Site risk assessment and aerial rigging setup',
      'Dismantling branch by branch in controlled sections',
      'Lowering heavy timber using friction brakes and lowering ropes',
      'Low-stump flush finish cut',
      'Complete disposal or optional log stacking for firewood'
    ],
    processSteps: [
      { step: 1, title: 'Survey & Rigging Strategy', description: 'Determine anchor points and friction lowering setup.' },
      { step: 2, title: 'Sectional Dismantling', description: 'Crown dismantled from top down with rope control.' },
      { step: 3, title: 'Trunk Felling / Sectioning', description: 'Main trunk sectioned down safely to ground level.' },
      { step: 4, title: 'Waste Management', description: 'Branches chipped; logs chipped or split for timber.' }
    ],
    faqs: [
      { question: 'Can you remove a tree close to a house or conservatory?', answer: 'Absolutely. We specialize in sectional dismantling where every piece is lowered using specialized ropes and lowering devices, ensuring nothing hits your house.' },
      { question: 'Do you remove the stump as well?', answer: 'We can cut the stump down to a low, flush finish at ground level as part of the removal. Full below-ground stump grinding is not currently something we offer.' }
    ],
    priceGuide: 'From £250 depending on tree height & location'
  },
  {
    id: 'tree-reduction',
    slug: 'tree-reduction',
    title: 'Tree Reduction & Reshaping',
    shortDescription: 'Reducing the overall height and spread of a tree canopy while preserving its natural form.',
    fullDescription: 'Tree reduction involves reducing the height and branch spread of a tree by pruning back to suitable lateral growth points. This reduces wind resistance, alleviates structural stress, and restores sunlight to your home without destroying the graceful outline of the tree.',
    category: 'Tree Surgery',
    heroImage: IMAGES.crownReduction,
    galleryImages: [IMAGES.crownReduction, IMAGES.treeSurgery, IMAGES.gardenPristine],
    isPopular: true,
    benefits: [
      'Reduces wind loading during winter storms',
      'Allows significantly more light into house windows and gardens',
      'Maintains natural species shape without harsh topping',
      'Keeps tree roots under control near house foundations'
    ],
    whatsIncluded: [
      'Proportional percentage reduction (e.g., 20% to 30%)',
      'Selective target pruning at natural branch collar points',
      'Crown balance adjustment for aesthetic symmetry',
      'Full cleanup of all prunings'
    ],
    processSteps: [
      { step: 1, title: 'Spec Agreement', description: 'Define exact percentage reduction agreed with client.' },
      { step: 2, title: 'Crown Climbing', description: 'Arborist climbs into outer canopy using soft climbing ropes.' },
      { step: 3, title: 'Precision Drop Pruning', description: 'Tips and main leaders pruned to live lateral stems.' },
      { step: 4, title: 'Cleanup', description: 'All brushwood raked and chipped.' }
    ],
    faqs: [
      { question: 'How much of a tree can be reduced in one session?', answer: 'We generally recommend a maximum of 20% - 30% crown reduction per season to avoid shocking the tree and triggering reactive water shoots.' }
    ],
    priceGuide: 'From £220'
  },
  {
    id: 'crown-reduction',
    slug: 'crown-reduction',
    title: 'Crown Reduction',
    shortDescription: 'Precision top and lateral canopy reduction to reduce shade and mechanical stress.',
    fullDescription: 'A formal crown reduction scales down the entire canopy profile of mature trees. Essential for managing mature oaks, maples, sycamores, and birches that are growing too close to buildings or shading solar panels.',
    category: 'Tree Surgery',
    heroImage: IMAGES.crownReduction,
    galleryImages: [IMAGES.crownReduction, IMAGES.hero],
    benefits: ['Reduces wind sail effect', 'Restores light', 'Keeps canopy within boundaries'],
    whatsIncluded: ['3D canopy reduction', 'Branch collar pruning', 'Ground raking'],
    processSteps: [
      { step: 1, title: 'Canopy Inspection', description: 'Identify target reduction unions.' },
      { step: 2, title: 'Selective Pruning', description: 'Reduce leaders systematically.' }
    ],
    faqs: [{ question: 'Will my tree regrow?', answer: 'Yes, healthy trees will steadily regenerate, making maintenance recommended every 3-5 years.' }]
  },
  {
    id: 'crown-lifting',
    slug: 'crown-lifting',
    title: 'Crown Lifting',
    shortDescription: 'Removal of lowest branches to increase clearance for pedestrians, vehicles, and buildings.',
    fullDescription: 'Crown lifting increases the vertical clearance between the ground and the lowest branches of a tree canopy. Perfect for trees overhanging driveways, footpaths, roads, or lawn mowing areas.',
    category: 'Tree Surgery',
    heroImage: IMAGES.treeSurgery,
    galleryImages: [IMAGES.treeSurgery, IMAGES.gardenPristine],
    benefits: ['Allows vehicles and pedestrians clear passage', 'Improves sightlines', 'Increases ground light'],
    whatsIncluded: ['Removal of lower limbs back to trunk collar', 'Clearance height check', 'Disposal'],
    processSteps: [
      { step: 1, title: 'Height Measurement', description: 'Determine required statutory road or footpath clearance (e.g. 5.2m road).' },
      { step: 2, title: 'Clean Flush Cuts', description: 'Prune branches back cleanly to preserve bark integrity.' }
    ],
    faqs: [{ question: 'What height is standard for road clearance?', answer: 'UK highways require 5.2m (17ft) clearance over public roads and 2.5m over footpaths.' }]
  },
  {
    id: 'crown-thinning',
    slug: 'crown-thinning',
    title: 'Crown Thinning',
    shortDescription: 'Selective removal of inner branches to allow light and wind penetration without altering tree size.',
    fullDescription: 'Crown thinning involves systematically removing smaller secondary branches throughout the inner canopy. The overall height and spread remain unchanged, but light penetration and air movement are dramatically improved, reducing storm blow-down risks.',
    category: 'Tree Surgery',
    heroImage: IMAGES.hero,
    galleryImages: [IMAGES.hero, IMAGES.crownReduction],
    benefits: ['Increases light through canopy', 'Reduces wind resistance', 'Maintains original tree shape'],
    whatsIncluded: ['10-20% internal branch removal', 'Dead and crossing branch clearance', 'Chipping'],
    processSteps: [
      { step: 1, title: 'Select Weak Stems', description: 'Identify crossing, rubbing, or diseased inner twigs.' },
      { step: 2, title: 'Uniform Pruning', description: 'Even distribution of light gaps created across canopy.' }
    ],
    faqs: [{ question: 'Does crown thinning change the outline of the tree?', answer: 'No, crown thinning maintains the overall silhouette while opening up internal light density.' }]
  },
  {
    id: 'deadwood-removal',
    slug: 'deadwood-removal',
    title: 'Deadwood Removal',
    shortDescription: 'Extracting hazardous dead, dying, or diseased branches to protect family and property.',
    fullDescription: 'Dead branches can fall without warning in high winds or dry weather. Deadwood removal is a crucial safety service that removes failing limbs before they cause injury, car damage, or building damage.',
    category: 'Tree Surgery',
    heroImage: IMAGES.emergency,
    galleryImages: [IMAGES.emergency, IMAGES.hero],
    benefits: ['Eliminates danger of falling branches', 'Prevents decay spread to healthy wood', 'Gives tree a clean, cared-for appearance'],
    whatsIncluded: ['Aerial inspection of dead/decayed limbs', 'Precision removal of all hazardous deadwood', 'Ground disposal'],
    processSteps: [
      { step: 1, title: 'Aerial Hazard Identification', description: 'Climber identifies brittle or fungal infected branches.' },
      { step: 2, title: 'Safe Dismantling', description: 'Limbs removed back to sound live tissue.' }
    ],
    faqs: [{ question: 'Is deadwood removal necessary for all trees?', answer: 'Yes, particularly trees situated over parking spaces, footpaths, patios, or play areas.' }]
  },
  {
    id: 'hedge-trimming',
    slug: 'hedge-trimming',
    title: 'Hedge Trimming & Shaping',
    shortDescription: 'Expert trimming and reshaping for Leylandii, Laurel, Yew, Beech, Box, and Privet hedges.',
    fullDescription: 'From crisp, geometric formal hedge slicing to annual maintenance trims, Oakley Trees & Green delivers razor-sharp results for all hedge species. We use high-reach professional hedge trimmers and ladders to keep your boundaries looking immaculate.',
    category: 'Hedge Care',
    heroImage: IMAGES.hedgeTrimming,
    galleryImages: [IMAGES.hedgeTrimming, IMAGES.gardenPristine],
    isPopular: true,
    benefits: [
      'Creates dense, healthy foliage and clean border lines',
      'Keeps hedges within legal boundary height restrictions',
      'Prevents woody lower dieback',
      'Complete pickup of all leaf clippings using heavy tarps'
    ],
    whatsIncluded: [
      'Top and side precision trimming',
      'Laser-straight sightline setting',
      'Leaf litter sweeping and vacuuming',
      'Green waste removal'
    ],
    processSteps: [
      { step: 1, title: 'Sightline Setup', description: 'Establish guide lines for straight horizontal top level.' },
      { step: 2, title: 'Precision Trimming', description: 'Sides trimmed with vertical taper to allow bottom light.' },
      { step: 3, title: 'Tarpaulin Cleanup', description: 'All clippings collected from beds and lawns.' }
    ],
    faqs: [
      { question: 'How often should hedges be trimmed?', answer: 'Conifer/Leylandii hedges need 2 trims per year (Spring and Autumn), while slow growing hedges like Beech or Yew need 1 trim annually.' },
      { question: 'Do you work during bird nesting season?', answer: 'We strictly inspect all hedges for active bird nests before trimming between March and August in line with the Wildlife & Countryside Act.' }
    ],
    priceGuide: 'From £90'
  },
  {
    id: 'hedge-reductions',
    slug: 'hedge-reductions',
    title: 'Hedge Reductions & Height Scaling',
    shortDescription: 'Heavy hard reduction for overgrown or runaway hedge rows to restore manageable size.',
    fullDescription: 'If your boundary hedge has grown out of reach or block light from neighbors, our hedge reduction service hard-prunes height and width back into manageable proportions.',
    category: 'Hedge Care',
    heroImage: IMAGES.hedgeTrimming,
    galleryImages: [IMAGES.hedgeTrimming, IMAGES.gardenClearance],
    benefits: ['Restores sunlight to gardens and windows', 'Hard cuts back overgrown Leylandii or Beech', 'Eases annual maintenance costs'],
    whatsIncluded: ['Height cutback by several feet', 'Main trunk saw reduction', 'Full waste haulage'],
    processSteps: [
      { step: 1, title: 'Measure & Mark', description: 'Mark required target height.' },
      { step: 2, title: 'Chainsaw & Strimmer Cut', description: 'Cut through thick hardwood stems.' }
    ],
    faqs: [{ question: 'Will a Leylandii grow back if cut into brown wood?', answer: 'Leylandii conifer hedges will not regenerate from bare brown wood, so we advise precise height reduction while keeping green foliage on side faces.' }]
  },
  {
    id: 'hedge-removal',
    slug: 'hedge-removal',
    title: 'Hedge Removal & Root Excavation',
    shortDescription: 'Complete removal of unwanted hedge rows including stump and root extraction for new fences.',
    fullDescription: 'Whether replacing an old hedge with modern lap fencing or clearing boundary space, we dig out and remove entire hedge lines down to root level quickly and cleanly.',
    category: 'Hedge Care',
    heroImage: IMAGES.gardenClearance,
    galleryImages: [IMAGES.gardenClearance, IMAGES.stumpGrinding],
    benefits: ['Clears space for new fencing or walls', 'Completely removes invasive root systems', 'Leaves level ground ready for replanting'],
    whatsIncluded: ['Branch cutting', 'Stump digging / winch extraction', 'Soil leveling'],
    processSteps: [{ step: 1, title: 'Dismantle Canopy', description: 'Cut down top wood.' }, { step: 2, title: 'Root Pull', description: 'Excavate and extract main root ball.' }]
  },
  {
    id: 'garden-clearances',
    slug: 'garden-clearances',
    title: 'Garden Clearances & Jungle Taming',
    shortDescription: 'Transforming wild, overgrown, or neglected gardens into clean, usable outdoor spaces.',
    fullDescription: 'Overwhelmed by rampant brambles, self-seeded saplings, thick ivy, and chaotic weeds? Our garden clearance crew tackles extreme garden reclamation, hauling away tons of green waste in a single day.',
    category: 'Garden Care',
    heroImage: IMAGES.gardenClearance,
    galleryImages: [IMAGES.gardenClearance, IMAGES.gardenPristine],
    isPopular: true,
    benefits: [
      'Reclaims unusable overgrown square footage',
      'Prepares property for sale, letting, or new landscaping',
      'Removes deep bramble roots, ivy, and dangerous debris',
      'All waste responsibly licensed and 100% recycled'
    ],
    whatsIncluded: [
      'Bramble and brush clearing using heavy-duty brushcutters',
      'Self-seeded sapling and weed tree removal',
      'Ivy stripping from fences and house walls',
      'Full rake down and waste clearance'
    ],
    processSteps: [
      { step: 1, title: 'Brush Cutting', description: 'Clear top layer of brambles and nettles.' },
      { step: 2, title: 'Root Grubbing', description: 'Dig out stubborn briar and ivy roots.' },
      { step: 3, title: 'Waste Loading', description: 'Pack into tipper van for green recycling facility.' }
    ],
    faqs: [{ question: 'How long does a garden clearance take?', answer: 'Most residential garden clearances are fully completed in 1 full day by our 2 to 3-man crew.' }]
  },
  {
    id: 'garden-maintenance',
    slug: 'garden-maintenance',
    title: 'Garden Maintenance & Seasonal Care',
    shortDescription: 'Regular or seasonal garden care visits including pruning, bed weeding, and shrub care.',
    fullDescription: 'Keep your property looking pristine year-round. We provide flexible weekly, fortnightly, or monthly garden maintenance packages tailored to your property’s plants, borders, and lawn care needs.',
    category: 'Garden Care',
    heroImage: IMAGES.gardenPristine,
    galleryImages: [IMAGES.gardenPristine, IMAGES.hedgeTrimming],
    benefits: ['Keeps garden healthy in every season', 'Frees up your weekends', 'Tailored schedule and fixed monthly plans'],
    whatsIncluded: ['Flowerbed weeding and hoeing', 'Shrub pruning and deadheading', 'Seasonal leaf clearing', 'Lawn care'],
    processSteps: [{ step: 1, title: 'Tailored Plan', description: 'Select regular visit frequency with Tom.' }]
  },
  {
    id: 'grass-cutting',
    slug: 'grass-cutting',
    title: 'Grass Cutting & Lawn Care',
    shortDescription: 'Precision lawn mowing, striping, edging, and weed/feed lawn care services.',
    fullDescription: 'From domestic lawns to sprawling estate grounds, we provide professional cylinder and rotary mowing with crisp strimmed border edges and optional lawn aeration.',
    category: 'Garden Care',
    heroImage: IMAGES.grassCutting,
    galleryImages: [IMAGES.grassCutting, IMAGES.gardenPristine],
    benefits: ['Immaculate striped lawn finish', 'Neat strimmed border edges', 'Fortnightly schedule available'],
    whatsIncluded: ['Mowing and clippings bag collection', 'Border strimming and hard surface blowing', 'Feeds & weed treatment'],
    processSteps: [{ step: 1, title: 'Mow & Edge', description: 'Precision height cut with lawn roller striping.' }]
  },
  {
    id: 'domestic-tree-services',
    slug: 'domestic-tree-services',
    title: 'Domestic Tree & Garden Services',
    shortDescription: 'Friendly, local, residential tree care and garden services tailored for private homeowners.',
    fullDescription: 'From single ornamental fruit tree pruning in cottage gardens to full perimeter tree management in large residential grounds, Oakley Trees & Green treats every garden with the utmost care, respect, and cleanliness.',
    category: 'Tree Surgery',
    heroImage: IMAGES.gardenPristine,
    galleryImages: [IMAGES.gardenPristine, IMAGES.hero],
    benefits: ['Friendly local service directly led by Tom', 'Clean and tidy garden guarantee', 'Competitive homeowner pricing'],
    whatsIncluded: ['Free home quote visit', 'Protective lawn matting', 'Complete green waste cleanup'],
    processSteps: [{ step: 1, title: 'Free Home Visit', description: 'Tom visits your home for a friendly quote discussion.' }]
  },
  {
    id: 'seasonal-garden-maintenance',
    slug: 'seasonal-garden-maintenance',
    title: 'Seasonal Garden Maintenance',
    shortDescription: 'Spring wake-up, autumn leaf clearance, and winter tree pruning packages.',
    fullDescription: 'Prepare your outdoor space for every changing season. Autumn leaf clearing, winter fruit tree pruning, spring bed dressing, and summer hedge trimming keep your garden thriving all year.',
    category: 'Garden Care',
    heroImage: IMAGES.gardenPristine,
    galleryImages: [IMAGES.gardenPristine, IMAGES.hedgeTrimming],
    benefits: ['Keeps garden healthy year-round', 'Prevents winter storm damage', 'Seasonal plant fertilizing'],
    whatsIncluded: ['Leaf vacuuming', 'Winter wash pruning', 'Soil mulching'],
    processSteps: [{ step: 1, title: 'Seasonal Schedule', description: 'Quarterly specialized visits.' }]
  }
];

export const BEFORE_AFTER_PROJECTS: BeforeAfterProject[] = [
  {
    id: 'proj-1',
    title: 'Overgrown Oak Tree Crown Reduction',
    serviceCategory: 'Tree Surgery',
    location: 'Birmingham, West Midlands',
    beforeImage: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    description: 'A 60ft mature Oak tree shading a residential rear garden and dropping heavy deadwood onto a patio. Executed a 25% crown reduction and complete deadwood removal.',
    duration: '1 Day',
    details: ['25% Crown Reduction', 'Deadwood extraction', '100% waste chipped on site']
  },
  {
    id: 'proj-2',
    title: 'Tight Access Leylandii Hedge Reduction',
    serviceCategory: 'Hedge Care',
    location: 'Dudley, West Midlands',
    beforeImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800',
    afterImage: IMAGES.gardenPristine,
    description: 'An overgrown 20ft Leylandii hedge blocking light from a neighbor’s property. Scaled height down by 8ft and precision-trimmed the face.',
    duration: '1 Day',
    details: ['8ft Height Cutback', 'Face trim with laser sightlines', 'Full cleanup']
  },
  {
    id: 'proj-3',
    title: 'Neglected Jungle Garden Clearance',
    serviceCategory: 'Garden Care',
    location: 'Solihull, West Midlands',
    beforeImage: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80&w=800',
    afterImage: IMAGES.gardenPristine,
    description: 'Complete clearance of a 150m² jungle garden choked with brambles, self-seeded saplings, and wild ivy. Prepared ground for new turf installation.',
    duration: '2 Days',
    details: ['Bramble root extraction', 'Ivy removal from walls', '3 tonnes green waste removed']
  },
  {
    id: 'proj-4',
    title: 'Hazardous Sycamore Dismantling',
    serviceCategory: 'Tree Removal',
    location: 'West Bromwich, West Midlands',
    beforeImage: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&q=80&w=800',
    description: 'Sectional dismantling of a diseased 50ft Sycamore tree leaning dangerously over a glass conservatory. Roped lowering used throughout.',
    duration: '1 Day',
    details: ['Zero property impact rigging', 'Low-stump flush finish cut', 'Logs split for homeowner']
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'rev-1',
    author: 'David & Sarah M.',
    location: 'Birmingham',
    rating: 5,
    date: '2 weeks ago',
    serviceType: 'Tree Surgery & Crown Reduction',
    content: 'Tom and the Oakley team were outstanding! They reduced our massive Oak tree safely and left the garden cleaner than when they arrived. Polite, professional, and highly skilled. Will recommend to all neighbors!',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Robert Jenkins',
    location: 'Dudley',
    rating: 5,
    date: '1 month ago',
    serviceType: 'Storm Damage Tree Removal',
    content: 'A large bough snapped in bad weather and landed on our driveway, blocking our cars. Called Tom and he came out promptly to clear it. Quick, safe, and reasonably priced. True life saver.',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Clara Harrison',
    location: 'Solihull',
    rating: 5,
    date: '1 month ago',
    serviceType: 'Hedge Trimming & Garden Clearance',
    content: 'Our conifer hedge was completely out of control. Tom trimmed it straight as a die and cleared away all the overgrown brambles in a single afternoon. Fantastic work!',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Marcus Vance',
    location: 'Sutton Coldfield',
    rating: 5,
    date: '2 months ago',
    serviceType: 'Garden Maintenance',
    content: 'We use Oakley Trees & Green for our regular garden upkeep in Sutton Coldfield. Tom is always punctual, works safely, and delivers 5-star results consistently.',
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Helen & Peter Croft',
    location: 'West Bromwich',
    rating: 5,
    date: '3 months ago',
    serviceType: 'Garden Clearance',
    content: 'Our overgrown back garden was a jungle of brambles and self-seeded saplings. Tom cleared the lot in a single day and left it raked level and ready for us to replant. Excellent!',
    verified: true
  }
];

export const TOWNS_COVERAGE: TownCoverage[] = [
  {
    slug: 'birmingham',
    name: 'Birmingham',
    postcode: 'B1, B2, B3, B4',
    distanceFromBase: 'Local Priority Zone (10 mins)',
    description: 'Providing expert tree surgery, tree removal, and garden services throughout Birmingham, Edgbaston, Moseley, Harborne, and surrounding areas.',
    popularServices: ['Tree Surgery', 'Crown Reduction', 'Hedge Trimming', 'Garden Clearance'],
    highlights: ['Free in-person site quotes in Birmingham', 'Rapid response across the city', 'TPO planning assistance with Birmingham City Council']
  },
  {
    slug: 'solihull',
    name: 'Solihull',
    postcode: 'B90, B91, B92',
    distanceFromBase: 'Local Priority Zone (15 mins)',
    description: 'Expert tree surgery and garden specialists serving Solihull, Dorridge, Shirley, and Knowle.',
    popularServices: ['Tree Removal', 'Hedge Reductions', 'Garden Clearance', 'Grass Cutting'],
    highlights: ['Fast response times across Solihull', 'Friendly, reliable local service', 'Free no-obligation quotes']
  },
  {
    slug: 'dudley',
    name: 'Dudley',
    postcode: 'DY1, DY2, DY3',
    distanceFromBase: 'Local Priority Zone (15 mins)',
    description: 'Professional arborist services for Dudley, Sedgley, Kingswinford, and Netherton. Specialists in mature tree management across the Black Country.',
    popularServices: ['Crown Lifting', 'Deadwood Removal', 'Tree Surgery', 'Garden Clearance'],
    highlights: ['High density woodland & garden care', 'NPTC certified climbing arborists', '100% green waste recycling']
  },
  {
    slug: 'west-bromwich',
    name: 'West Bromwich',
    postcode: 'B70, B71',
    distanceFromBase: 'Local Priority Zone (15 mins)',
    description: 'Comprehensive tree and hedge care in West Bromwich, Great Barr, and Oldbury.',
    popularServices: ['Hedge Trimming', 'Tree Removal', 'Garden Clearances', 'Grass Cutting'],
    highlights: ['Narrow access equipment for tight gates', 'Free no-obligation quotes', 'Friendly local service led by Tom']
  },
  {
    slug: 'sutton-coldfield',
    name: 'Sutton Coldfield',
    postcode: 'B72, B73, B74',
    distanceFromBase: 'Coverage Area (20 mins)',
    description: 'Expert tree surgery and garden specialists serving Sutton Coldfield, Four Oaks, Mere Green, and the surrounding Royal Town.',
    popularServices: ['Tree Surgery', 'Crown Reduction', 'Estate Maintenance', 'Seasonal Care'],
    highlights: ['Experienced with large residential estates', 'Conservation area specialist', 'Growing 5-star customer ratings']
  },
  {
    slug: 'halesowen',
    name: 'Halesowen',
    postcode: 'B62, B63',
    distanceFromBase: 'Local Priority Zone (20 mins)',
    description: 'Reliable tree surgeons serving Halesowen, Quarry Bank, Cradley Heath, and the surrounding Black Country.',
    popularServices: ['Tree Pruning', 'Hedge Reductions', 'Hedge Removal', 'Garden Clearance'],
    highlights: ['Local woodland care', 'Eco-friendly recycling', 'Prompt communication']
  },
  {
    slug: 'wolverhampton',
    name: 'Wolverhampton',
    postcode: 'WV1, WV2, WV3, WV4',
    distanceFromBase: 'Coverage Area (25 mins)',
    description: 'Quality arborist and landscaping services across Wolverhampton, Tettenhall, Penn, and Wednesfield.',
    popularServices: ['Tree Surgery', 'Hedge Trimming', 'Garden Maintenance', 'Grass Cutting'],
    highlights: ['Friendly, reliable local service', 'Clean job completion guarantee', 'Free quotes']
  },
  {
    slug: 'walsall',
    name: 'Walsall',
    postcode: 'WS1, WS2, WS3',
    distanceFromBase: 'Coverage Area (25 mins)',
    description: 'Premium tree care and garden services in Walsall, Bloxwich, Aldridge, and Willenhall.',
    popularServices: ['Crown Reduction', 'Tree Removal', 'Hedge Trimming', 'Garden Clearances'],
    highlights: ['Wide residential coverage', 'Discreet, tidy service', 'Precision hedge sculpting']
  },
  {
    slug: 'coventry',
    name: 'Coventry',
    postcode: 'CV1, CV2, CV3',
    distanceFromBase: 'Coverage Area (35 mins)',
    description: 'Professional tree felling, hedge pruning, and site clearances in Coventry, Earlsdon, Styvechale, and Allesley.',
    popularServices: ['Tree Removal', 'Crown Reduction', 'Garden Clearance', 'Hedge Shaping'],
    highlights: ['Quick response for storm-damaged trees', 'Affordable rates', 'Free quotes']
  },
  {
    slug: 'stourbridge',
    name: 'Stourbridge',
    postcode: 'DY8, DY9',
    distanceFromBase: 'Coverage Area (25 mins)',
    description: 'Dedicated tree surgery and garden services in Stourbridge, Wollaston, and Amblecote.',
    popularServices: ['Tree Pruning', 'Hedge Trimming', 'Crown Lifting', 'Grass Cutting'],
    highlights: ['Local Black Country arborist', 'Friendly expert team', 'Competitive quotes']
  },
  {
    slug: 'kidderminster',
    name: 'Kidderminster & Bewdley',
    postcode: 'DY10, DY11',
    distanceFromBase: 'Coverage Area (35 mins)',
    description: 'Tree surgery and rural garden services across Kidderminster, Bewdley, and the Wyre Forest.',
    popularServices: ['Tree Surgery', 'Hedge Removal', 'Garden Clearance', 'Seasonal Care'],
    highlights: ['Rural Worcestershire coverage', 'Agricultural & domestic tree care', 'Free site visits']
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'signs-your-tree-needs-removing',
    title: '5 Warning Signs Your Tree Needs Professional Removal',
    category: 'Tree Care Advice',
    readTime: '4 min read',
    date: 'August 2, 2026',
    author: 'Tom (Lead Arborist)',
    heroImage: IMAGES.treeRemoval,
    excerpt: 'Is your garden tree unsafe? Learn how to spot internal decay, root severance, structural cracks, and fungal brackets before heavy storm winds hit.',
    content: `Trees add immense beauty, shade, and value to your property, but when a tree becomes compromised structurally or pathologically, it poses a severe threat to your home and family. Here are 5 critical warning signs that mean your tree requires immediate evaluation by a certified arborist:

1. **Fungal Brackets at the Base (Honey Fungus / Bracket Fungi)**
If you spot shelf-like mushroom growths or fungal brackets clinging to the base of the trunk or root flare, this indicates advanced internal wood decay. The structural strength of the heartwood may already be hollowed out.

2. **Cracks or Deep Cavities in Main Trunk Unions**
A vertical seam, split, or deep cavity running down the trunk or main branch fork (V-shaped codominant stems) is a major structural weakness. During high winds, wind leverage can split the tree in two.

3. **Sudden Lean or Soil Heaving Around Roots**
A tree that has grown at an angle for decades is usually stable, but if a tree suddenly starts leaning or you notice soil uplifting/cracking on the opposite side of the roots, the root anchor system has failed. Contact an emergency arborist immediately.

4. **Dieback in the Upper Canopy (Stag-headedness)**
When the top canopy branches die back into bare, brittle wood ("stag-headedness"), the root system is failing to transport water and nutrients.

5. **Exposed Cavities and Hollow Trunk Shells**
While hollow trees can survive, if the outer sound wood shell thickness drops below 30% of the total trunk diameter, failure risk skyrockets.

**Need a Tree Safety Check in the West Midlands?**
Tom and the team at Oakley Trees & Green offer free hazard inspections and expert advice. Call us today on 07804 773550 for peace of mind.`,
    tags: ['Tree Safety', 'Tree Removal', 'Arboriculture', 'Storm Preparedness']
  },
  {
    id: 'blog-2',
    slug: 'best-time-to-trim-hedges',
    title: 'When is the Best Time to Trim Hedges in the UK?',
    category: 'Hedge Care',
    readTime: '3 min read',
    date: 'July 18, 2026',
    author: 'Tom (Lead Arborist)',
    heroImage: IMAGES.hedgeTrimming,
    excerpt: 'Timing is everything when pruning hedges. Discover when to cut Leylandii, Yew, Beech, and Privet while respecting wildlife laws.',
    content: `Trimming hedges at the right time of year keeps them dense, neatly shaped, and healthy without scorching foliage or disturbing nesting birds.

**Wildlife Protection Laws (Wildlife & Countryside Act 1981)**
In the UK, it is an offence to intentionally damage or destroy the nest of any wild bird while it is in use or being built. The main bird nesting season runs from **1st March to 31st August**. Professional arborists inspect all hedges carefully for active nests prior to cutting.

**Species Pruning Calendar:**
- **Leylandii & Conifers:** Trim 2 to 3 times between late April and September. Avoid cutting into old brown wood as conifers will not regenerate.
- **Beech & Hornbeam:** A single hard trim in late August retains attractive winter copper leaves throughout the cold months.
- **Yew (Taxus baccata):** Trim once in August or early September for razor-sharp geometric hedges.
- **Privet & Laurel:** Fast growers requiring 2 to 3 trims per season (May, July, September).

**Get a Precision Hedge Trim Quote Today**
Call Oakley Trees & Green on 07804 773550 or request a free quote online!`,
    tags: ['Hedge Trimming', 'Garden Tips', 'Leylandii', 'Wildlife Safety']
  },
  {
    id: 'blog-3',
    slug: 'tree-preservation-orders-explained',
    title: 'Tree Preservation Orders (TPO) & Conservation Areas Explained',
    category: 'Legal & Planning',
    readTime: '5 min read',
    date: 'June 28, 2026',
    author: 'Tom (Lead Arborist)',
    heroImage: IMAGES.treeSurgery,
    excerpt: 'Planning work on a protected tree? Here is what you need to know about council TPO applications, penalties, and exceptions.',
    content: `Before cutting down, pruning, or removing any mature tree, you must check whether the tree is protected by a **Tree Preservation Order (TPO)** or located within a designated **Conservation Area**.

**What is a Tree Preservation Order?**
A TPO is an order made by a local planning authority (e.g. Birmingham City Council, Dudley MBC, or Wolverhampton City Council) to protect specific trees or woodlands in the interest of public amenity.

**Working in Conservation Areas**
If your property is in a Conservation Area, you must give the council 6 weeks written notice (a Section 211 Notice) before carrying out any work on trees with a trunk diameter greater than 75mm (measured 1.5m above ground).

**Penalties for Illegal Work**
Carrying out unauthorized work on a TPO tree can result in unlimited fines in Crown Court and a criminal record!

**How Oakley Trees & Green Helps You**
We handle all TPO checks and submit formal council applications on your behalf completely FREE of charge as part of our tree surgery service.`,
    tags: ['TPO', 'Conservation Area', 'Council Approval', 'Tree Surgery']
  },
  {
    id: 'blog-4',
    slug: 'how-much-does-tree-surgery-cost',
    title: 'How Much Does Tree Surgery Cost in the West Midlands (2026 Price Guide)',
    category: 'Pricing Guide',
    readTime: '4 min read',
    date: 'May 14, 2026',
    author: 'Tom (Lead Arborist)',
    heroImage: IMAGES.hero,
    excerpt: 'An honest breakdown of tree surgery costs including tree size, access, machinery, and waste removal factors.',
    content: `Understanding tree surgery pricing helps homeowners budget effectively. While every tree job is unique, key factors dictate the overall cost:

**Key Cost Factors:**
1. **Tree Size & Height:** A 20ft birch takes far less time and rigging than a 70ft oak over hanging a glass roof.
2. **Site Access:** Can our wood chipper and vehicles park next to the tree, or must wood be carried through a narrow house extension?
3. **Proximity to Hazards:** Power lines, conservatories, glasshouses, and busy roads require specialized lowering ropes and safety marshals.

**Average UK / West Midlands Price Guide:**
- Small Tree Pruning / Crown Lifting: £150 - £250
- Medium Tree Crown Reduction: £220 - £450
- Large Tree Dismantling / Removal: £400 - £900+
- Hedge Trimming (Standard boundary): £90 - £250

**Get a Free Written Quote**
At Oakley Trees & Green, we provide clear, itemized written quotes with no hidden surprises. Call Tom on 07804 773550 today.`,
    tags: ['Tree Surgery Cost', 'Free Quotes', 'West Midlands Landscaping', 'Budgeting']
  }
];

export const FAQS_LIST = [
  {
    category: 'General & Pricing',
    question: 'Do you offer free quotes?',
    answer: 'Yes! We provide 100% free, no-obligation written quotes. Tom can visit your property in person to assess the job, discuss your requirements, and provide a clear quote with no hidden extras.'
  },
  {
    category: 'Qualifications',
    question: 'Are you a qualified tree surgeon?',
    answer: 'Yes, Tom and the team are NPTC & City & Guilds certified arborists trained in climbing, chainsaw operation, and rigging safety. Proof of qualifications is readily provided upon request.'
  },
  {
    category: 'Safety',
    question: 'Can you remove dangerous trees near houses or conservatories?',
    answer: 'Yes, safe sectional dismantling is our specialty. We use advanced lowering ropes, friction brakes, and rigging pulleys to lower every branch down individually without touching nearby buildings or flowerbeds.'
  },
  {
    category: 'Waste & Environment',
    question: 'Do you dispose of all tree and garden waste?',
    answer: 'Yes! We leave every job site immaculate. 100% of our green waste, brushwood, and timber is chipped and recycled into biofuel, organic garden mulch, or split logs for firewood.'
  },
  {
    category: 'General & Pricing',
    question: 'How much does tree surgery or hedge trimming cost?',
    answer: 'Costs depend on tree species, height, site access, and work required. Small pruning starts from £150, hedge trimming from £90, and tree removals from £250. Contact us for a precise free quote.'
  }
];
