(function(root){
const traits=['Order','Wonder','Nature','Technology','Community','Freedom'];
const categories=['Civic','Mystic','Ecological','Technological','Communal','Frontier'];
// Profiles are editorial fictional preferences, not psychological measurements.
const rows=[
['U-001','The Meridian Concord','Civic','A society of meticulous institutions and peaceful, impeccably timed trains.','Your appointment with destiny is on the calendar.',[5,1,2,3,5,1],'#d0b97e'],
['U-002','The Luminous Archive','Mystic','A library civilization where dreams are catalogued alongside the stars.','Silence is the rarest currency.',[4,5,1,3,2,2],'#b1a0e5'],
['U-003','Verdant Continuum','Ecological','Cities grow from living forests and settlements follow the rhythms of seasons.','Please do not prune the municipal government.',[2,3,5,1,4,3],'#83b996'],
['U-004','The Clockwork Republic','Technological','Precision engineers govern a planet of elaborate automata and mechanical miracles.','All complaints must be submitted in triplicate, preferably by robot.',[5,1,1,5,2,1],'#d8aa7d'],
['U-005','Hearthworld','Communal','Extended communities share resources, festivals, meals and unusually long farewells.','Nobody leaves a potluck hungry.',[3,1,4,1,5,2],'#db9a87'],
['U-006','The Outer Drift','Frontier','Wanderers exchange stories aboard orbital caravans and never quite settle down.','Permanent addresses are considered a rumor.',[1,4,2,3,1,5],'#92bedb'],
['U-007','Symmetry Prime','Civic','Every public square, constitution and philosophical dispute is beautifully symmetrical.','Unbalanced furniture requires a permit.',[5,2,1,4,3,1],'#c7b3a3'],
['U-008','Lucid Aeon','Mystic','Dreamers explore floating cities that reorganize themselves with collective imagination.','Reality is provisionally approved.',[1,5,2,2,3,4],'#bc99dd'],
['U-009','Pelagic Union','Ecological','Amphibious citizens live in floating habitats over a vast, sentient-seeming ocean.','Never schedule meetings at low tide.',[2,3,5,2,4,2],'#65b7c5'],
['U-010','Neon Synapse','Technological','An improvisational network society builds clever inventions at astonishing speed.','The prototype is probably ready.',[1,3,1,5,2,5],'#74b8df'],
['U-011','The Common Table','Communal','A thousand distinct cultures meet in neighborhood assemblies and legendary kitchens.','Diplomacy begins with soup.',[2,2,3,2,5,3],'#edab7e'],
['U-012','Orrery Expanse','Frontier','Independent explorers chart uninhabited systems and publish eccentric travel journals.','A map is a suggestion.',[2,4,1,4,1,5],'#9ea4dc'],
['U-013','The Paperwork Empire','Civic','A remarkably benign empire runs on stamps, ribbons and ceremonial folder tabs.','The application for your application is pending.',[5,2,1,2,4,1],'#c9aa71'],
['U-014','The Astral Monasteries','Mystic','Quiet monasteries drift between luminous nebulae, devoted to contemplation and hospitality.','Existence is a visiting scholar.',[3,5,3,1,3,2],'#aa9cc9'],
['U-015','Mosslight Archipelago','Ecological','Bioluminescent islands support humble villages and an astonishing variety of wildlife.','The streetlights have roots.',[1,4,5,1,4,3],'#89c4a4'],
['U-016','The Singularity Workshop','Technological','Collaborative inventors create tools for public benefit and compete in cheerful engineering contests.','Do not feed the experimental refrigerator.',[3,2,1,5,4,3],'#83b9d1'],
['U-017','Festival Meridian','Communal','Carnivals, collective arts and generous hospitality structure the calendar.','A costume is acceptable formalwear.',[1,4,2,1,5,3],'#e0a0b0'],
['U-018','The Uncharted Provinces','Frontier','A loose association of off-grid settlements encourages radical self-reliance.','You are your own tourism board.',[1,2,4,2,1,5],'#b6b499'],
['U-019','The Quiet Directorate','Civic','A famously calm republic prizes predictable routines, public gardens and libraries.','The national anthem is performed at conversational volume.',[5,1,4,2,3,1],'#c6ca96'],
['U-020','Paradox Gardens','Mystic','Philosophical gardeners cultivate impossible plants and debate alternate histories.','Yesterday may bloom tomorrow.',[2,5,5,1,2,3],'#a4bdad'],
['U-021','The Alpine Sphere','Ecological','Mountain settlements preserve wild places through careful engineering and civic cooperation.','The official speed limit is leisurely.',[4,1,5,2,3,2],'#8bbec1'],
['U-022','Cobalt Horizon','Technological','A sleek orbital society treats scientific research as its primary civic duty.','Your lab coat is your passport.',[4,3,1,5,2,2],'#7a9fda'],
['U-023','The Harbor League','Communal','A federation of port towns welcomes visitors, craftspeople and storytellers.','All ships are friends until proven otherwise.',[3,2,3,3,5,4],'#d8a87c'],
['U-024','Wild Variable','Frontier','Artists, experimental musicians and explorers build transient cities in empty deserts.','Noise permits come with drum solos.',[1,4,2,2,2,5],'#e0a883'],
['U-025','The Equilibrium States','Civic','A highly balanced federation reconciles conservation, scholarship and civic life.','Moderation has its own department.',[5,3,4,2,4,2],'#d2c8a0'],
['U-026','Opaline Observatory','Mystic','Astronomer-poets live under skies that change color with lunar cycles.','Night shift is the national pastime.',[2,5,3,3,1,4],'#cfaddf'],
['U-027','The Green Circuit','Ecological','Ecologists and engineers weave smart technology through thriving ecosystems.','Solar-powered squirrels remain unofficial.',[3,2,5,5,3,2],'#7fc2ad'],
['U-028','The Recursive Commonwealth','Technological','Robotic helpers and human committees maintain a highly automated cooperative society.','The help desk has a help desk.',[4,1,1,5,5,2],'#9ebedb'],
['U-029','The Lantern Commons','Communal','Small towns share rituals, mutual aid and beautiful lantern-lit civic gatherings.','Every window is a welcome sign.',[3,4,4,1,5,1],'#ddbb89'],
['U-030','Zero Meridian','Frontier','Nomadic pilots enjoy self-directed missions and immense, empty horizons.','Return tickets not generally required.',[1,2,1,4,1,5],'#88a9cc'],
['U-031','Silver Tide Sanctuary','Ecological','Coastal communities celebrate quiet, watersports and the sublime persistence of tides.','The morning tide outranks every official.',[2,2,5,2,3,5],'#74bec8'],
['U-032','The Grand Synthesis','Technological','An interdisciplinary civilization joins science, art and cosmic philosophy into joyful experimentation.','Credentials in curiosity are warmly accepted.',[2,5,2,5,3,4],'#b8a0d6']
];
const universes=rows.map(([id,name,category,description,motto,profile,color])=>({id,name,category,description,motto,profile,color}));
const q=(prompt,...options)=>({prompt,options:options.map(([label,a,b])=>({label,weights:[a,b]}))});
const questions=[
q('What would make an ideal home?', ['A quiet, well-organized city',0,4],['A cottage amid wild landscapes',2,5],['A remarkable high-tech habitat',3,0],['A mysterious place filled with art',1,5]),
q('How should society make its most important decisions?', ['Through consistent rules and institutions',0,3],['Through community deliberation',4,0],['Through experiments and evidence',3,5],['Through personal choice',5,1]),
q('You receive an unexpected free day. What next?', ['Hike or swim somewhere beautiful',2,5],['Investigate an old mystery',1,3],['Meet friends or family',4,2],['Travel with no fixed plan',5,1]),
q('Which invention would excite you most?', ['An elegant universal planning tool',0,3],['A machine that restores ecosystems',2,3],['A portal between dimensions',1,3],['A technology that eliminates mundane work',3,5]),
q('What is your greatest civic virtue?', ['Reliability',0,4],['Curiosity',1,3],['Compassion',4,2],['Independence',5,2]),
q('Choose your preferred commute.', ['Perfectly punctual public transit',0,3],['A shaded path through trees',2,4],['A personal spacecraft',3,5],['A stroll through a market of neighbors',4,1]),
q('What should the Bureau preserve for future citizens?', ['All important records',0,3],['Rare species and natural habitats',2,4],['Ancient stories and strange knowledge',1,4],['Open space to explore',5,2]),
q('What is the best kind of festival?', ['A beautifully choreographed ceremony',0,4],['A spectacular experimental art event',1,5],['A celebration of local harvests',2,4],['A futuristic inventions expo',3,1]),
q('How do you react to an unexplained signal from space?', ['Organize a careful investigation',0,3],['Wonder what it could mean',1,5],['Ask the entire neighborhood to help',4,1],['Set out to find its source',5,3]),
q('Which workplace suits you?', ['An orderly office with clear expectations',0,4],['A collaborative workshop',4,3],['A wilderness field station',2,5],['An independent creative studio',5,1]),
q('Pick a guiding motto.', ['Consistency builds trust',0,4],['The unknown deserves wonder',1,3],['Life flourishes through balance',2,4],['Freedom is worth the uncertainty',5,1]),
q('What is your relationship with technology?', ['It should be dependable and regulated',0,3],['It should help people connect',4,3],['It should protect nature',2,3],['It should let me do impossible things',3,5]),
q('You are offered a semester at any academy. Choose:', ['Civic governance',0,4],['Cosmology and metaphysics',1,3],['Ecology and wilderness skills',2,5],['Advanced robotics',3,5]),
q('What would you most like your neighbors to be?', ['Considerate and predictable',0,4],['Curious and open-minded',1,5],['Generous and sociable',4,2],['Independent and respectful of boundaries',5,2]),
q('What does a meaningful life involve?', ['Building something lasting',0,3],['Discovering new possibilities',1,5],['Nurturing people and places',4,2],['Learning how the universe works',3,1]),
q('What should be the primary purpose of a city?', ['Safety and reliable services',0,4],['Ecological harmony',2,3],['Creative exchange',1,4],['A launchpad for personal adventures',5,3]),
q('Choose a keepsake for your journey.', ['A beautifully stamped official passport',0,1],['A living seed from your home world',2,4],['A pocket-size universal computer',3,0],['A blank journal and a compass',5,1]),
q('What do you hope your new universe gives you?', ['Peace and stability',0,2],['A deeper experience of the extraordinary',1,3],['Belonging and shared purpose',4,2],['Room to become whoever I wish',5,3])
];
function match(answers){
 if(!Array.isArray(answers)||answers.length!==questions.length||answers.some((a,i)=>!Number.isInteger(a)||!questions[i].options[a]))throw Error('Incomplete assessment');
 const scores=Array(6).fill(0); answers.forEach((a,i)=>{const [primary,secondary]=questions[i].options[a].weights;scores[primary]+=2;scores[secondary]+=1});
 const sum=scores.reduce((a,b)=>a+b,0);
 const ranked=universes.map(u=>{
 const pSum=u.profile.reduce((a,b)=>a+b,0);const distance=scores.reduce((acc,x,i)=>acc+Math.abs(x/sum-u.profile[i]/pSum),0);
 return {universe:u,affinity:Math.round((1-distance/2)*100),distance};
 }).sort((a,b)=>a.distance-b.distance||a.universe.id.localeCompare(b.universe.id));
 return {scores,ranked};
}
const data={traits,categories,universes,questions,match};
if(typeof module!=='undefined')module.exports=data;else root.MCB=data;
})(typeof globalThis!=='undefined'?globalThis:this);
