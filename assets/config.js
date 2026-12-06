// Edit this file to change the example institutions, tools and study resources.
// After adding a new URL, run python build.py from the repository root.
window.DEMO = {
  tools: {
    'orbital-elements': {name:'Orbital Elements', description:'Explore the geometry and orientation of an orbit.', art:'orbit'},
    'reference-frames': {name:'Reference Frames', description:'Visualize coordinate axes and reference frames.', art:'frames'},
    'ground-tracks': {name:'Ground Tracks', description:'Explore the relationship between orbital motion and Earth’s surface.', art:'tracks'},
    'orbital-maneuvers': {name:'Orbital Maneuvers', description:'Visualize changes between orbital trajectories.', art:'transfer'},
    'relative-motion': {name:'Relative Motion', description:'Examine motion in a relative reference frame.', art:'relative'},
    'orbit-propagation': {name:'Orbit Propagation', description:'Explore how orbital position changes over time.', art:'orbit'}
  },
  organizations: [
    {id:'schoolhouse',name:'Schoolhouse',description:'Astrodynamics education',type:'Training environment',tools:['orbital-elements','reference-frames','ground-tracks','orbital-maneuvers','relative-motion','orbit-propagation'],tests:[{id:'test-1',name:'Test 1'},{id:'test-2',name:'Test 2'}]},
    {id:'unit-a',name:'Unit A',description:'Tailored space education',type:'Unit training',tools:['orbital-elements','ground-tracks','orbit-propagation','orbital-maneuvers'],tests:[{id:'test-1',name:'Test 1'},{id:'test-2',name:'Test 2'},{id:'test-3',name:'Test 3'}]},
    {id:'unit-b',name:'Unit B',description:'Tailored technical instruction',type:'Unit training',tools:['reference-frames','orbital-elements','orbit-propagation'],tests:[{id:'block-1',name:'Block 1'},{id:'block-2',name:'Block 2'}]},
    {id:'usafa',name:'USAFA',description:'Astronautical engineering',type:'Academic environment',tools:['orbital-elements','reference-frames','orbital-maneuvers','orbit-propagation','ground-tracks','relative-motion'],tests:[{id:'midterm',name:'Midterm'},{id:'final-exam',name:'Final Exam'}]}
  ],
  // These are original, generic samples, not actual institutional exam materials.
  questions:[
    {type:'Conceptual',question:'What is the eccentricity of a perfectly circular orbit?',answer:'Zero. A circular orbit has a constant distance from its central body.'},
    {type:'Computational',question:'An elliptical orbit has a perigee radius of 7,000 km and an apogee radius of 9,000 km. What is its semimajor axis?',answer:'a = (rₚ + rₐ)/2 = (7,000 + 9,000)/2 = 8,000 km.'},
    {type:'Conceptual',question:'In an unperturbed elliptical orbit, where is orbital speed greatest?',answer:'At periapsis, the point closest to the central body.'}
  ]
};
