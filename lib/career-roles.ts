const northCentralNigeria = {
  country: "Nigeria",
  region: "North Central Region",
  states: [
    "Benue",
    "Federal Capital Territory (Abuja)",
    "Kogi",
    "Kwara",
    "Nasarawa",
    "Niger",
    "Plateau",
  ],
} as const;

const northEastNigeria = {
  country: "Nigeria",
  region: "North East Region",
  states: ["Adamawa", "Bauchi", "Borno", "Gombe", "Taraba", "Yobe"],
} as const;

const northWestNigeria = {
  country: "Nigeria",
  region: "North West Region",
  states: ["Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Sokoto", "Zamfara"],
} as const;

const southEastNigeria = {
  country: "Nigeria",
  region: "South East Region",
  states: ["Abia", "Anambra", "Ebonyi", "Enugu", "Imo"],
} as const;

const southSouthNigeria = {
  country: "Nigeria",
  region: "South South Region",
  states: ["Akwa Ibom", "Bayelsa", "Cross River", "Delta", "Edo", "Rivers"],
} as const;

const southWestNigeria = {
  country: "Nigeria",
  region: "South West Region",
  states: ["Ekiti", "Lagos", "Ogun", "Ondo", "Osun", "Oyo"],
} as const;

export const nigeriaLocations = [
  northCentralNigeria,
  northEastNigeria,
  northWestNigeria,
  southEastNigeria,
  southSouthNigeria,
  southWestNigeria,
] as const;

const currentRoleLocations = [
  northWestNigeria,
  northEastNigeria,
] as const;

export const careerRoles = [
  {
    slug: "drone-pilot",
    title: "Drone Pilot",
    category: "Pilot operations",
    level: "Experienced role",
    locations: currentRoleLocations,
    summary:
      "Bring sound judgement and disciplined flight operations to the testing of a new approach to delivery.",
    overview:
      "Help turn engineering plans into carefully prepared, well-documented flight tests. As a Drone Pilot, you will bring operational discipline to each stage of a test—from assessing the site and preparing the aircraft to reviewing what the team learned afterward.",
    impact:
      "Your field experience will help the team understand how aircraft, procedures, people, and local conditions come together in real operating environments. Clear observations and thoughtful decisions will help shape safer, more repeatable ways of working.",
    responsibilities: [
      "Review the approved test plan, local conditions, operating limits, and site readiness before each activity; raise concerns early and do not proceed when a safe test cannot be assured.",
      "Prepare the aircraft, batteries, payload equipment, communications, and field area using the applicable checklists and procedures.",
      "Conduct only authorized flights within the scope of the test plan and applicable aviation requirements, maintaining situational awareness throughout the activity.",
      "Coordinate clearly with engineering and ground operations before, during, and after tests so that the team shares an accurate understanding of the plan and any changes.",
      "Complete flight, equipment, and maintenance records promptly, with enough detail for teammates to understand what happened and reproduce relevant test conditions.",
      "Report hazards, unexpected behavior, incidents, and near misses through the established process; help the team identify practical follow-up actions.",
      "Contribute field observations to debriefs and help improve checklists, training materials, and operating procedures.",
    ],
    requirements: [
      "Practical experience operating UAVs or comparable remotely piloted aircraft, with an ability to explain your role and responsibilities in previous operations.",
      "A careful, procedure-led approach to flight preparation, equipment checks, risk awareness, and record keeping.",
      "Sound judgement in changing field conditions, including the confidence to pause or stop an activity when safety is uncertain.",
      "Clear, calm communication and the ability to work constructively with technical and operations teammates.",
      "Willingness to travel to field-test locations in the advertised regions and work outdoors when required.",
      "Any training, licensing, or authorizations required for the duties assigned under applicable aviation rules.",
    ],
    preferred: [
      "Experience supporting aircraft trials, cargo or delivery systems, logistics, or other structured field operations.",
      "Familiarity with mission planning, route assessment, telemetry, or geospatial tools.",
      "Experience contributing to safety reviews, incident learning, or the improvement of operating procedures.",
    ],
    success: [
      "Tests are prepared and carried out within their approved scope, with safety decisions made deliberately and communicated clearly.",
      "Flight and equipment records are accurate enough to support technical review and future planning.",
      "Field observations reach the right teammates and contribute to practical improvements.",
    ],
  },
  {
    slug: "drone-pilot-intern",
    title: "Drone Pilot Intern",
    category: "Pilot operations",
    level: "Internship",
    locations: currentRoleLocations,
    summary:
      "Build practical aviation and drone-operation skills alongside a team preparing for supervised field tests.",
    overview:
      "Learn how thoughtful preparation, careful equipment handling, and clear communication support safe flight testing. Working under the direction of experienced teammates, you will help prepare for test activities, observe how the team follows its procedures, and build practical skills through structured, supervised work.",
    impact:
      "You will contribute by being dependable, curious, and attentive to detail. The notes you keep, questions you ask, and care you take with equipment will help the team work consistently while you develop a foundation in drone operations.",
    responsibilities: [
      "Help organize aircraft, batteries, payload equipment, tools, and field materials before and after test activities.",
      "Support pre-flight and post-flight checks by following the responsible pilot's instructions and the applicable checklist.",
      "Observe supervised test activities and record assigned observations clearly and accurately.",
      "Handle equipment carefully, keep work areas organized, and promptly flag damage, unusual behavior, or missing items.",
      "Assist with maintaining equipment inventories and organizing flight and test records.",
      "Participate in briefings and debriefings, ask questions when instructions are unclear, and apply feedback to future tasks.",
      "Follow site rules and safety instructions; do not operate aircraft or perform restricted tasks unless specifically authorized and supervised.",
    ],
    requirements: [
      "A genuine interest in aviation, drones, robotics, logistics, or hands-on field work.",
      "Reliability, care with equipment, and a willingness to learn through instruction and practice.",
      "The ability to follow procedures, communicate when something is unclear, and keep straightforward records.",
      "Comfort working as part of a team in field settings and adapting to practical tasks.",
      "A safety-first attitude and openness to feedback from experienced teammates.",
    ],
    preferred: [
      "Coursework, personal projects, or club activities in aviation, engineering, robotics, or logistics.",
      "Exposure to remote-control aircraft, drone simulators, equipment setup, or structured practical work.",
      "Examples from study, volunteering, or team projects that show follow-through and attention to detail.",
    ],
    success: [
      "Assigned preparation and documentation tasks are completed carefully and on time.",
      "Safety instructions are followed, and questions or concerns are raised promptly.",
      "Feedback is applied consistently as practical skills and confidence develop.",
    ],
  },
  {
    slug: "drone-engineer",
    title: "Drone Engineer",
    category: "Engineering",
    level: "Experienced role",
    locations: currentRoleLocations,
    summary:
      "Solve practical engineering challenges across the aircraft and systems behind dependable drone delivery.",
    overview:
      "Take engineering work from a defined problem through design, integration, and structured testing. The Drone Engineer will apply depth in at least one technical discipline while collaborating across mechanical, electrical, embedded, software, and operations work to improve the performance and reliability of drone systems.",
    impact:
      "Your work will help connect individual components into systems that can be understood, tested, and improved. By combining sound technical decisions with disciplined verification, you will help the team learn from prototypes and field feedback rather than relying on assumptions.",
    responsibilities: [
      "Translate project needs into clear technical requirements, design options, and testable engineering tasks in your area of expertise.",
      "Design, build, integrate, or configure aircraft and supporting subsystems, which may include structures, propulsion, electronics, embedded systems, controls, software, or telemetry.",
      "Plan and execute appropriate bench tests; define what will be measured, record results, and compare outcomes with the intended behavior.",
      "Investigate failures systematically, use evidence to identify likely causes, and document corrective actions and remaining risks.",
      "Support controlled field testing with pilots and operations teammates, preparing equipment and test procedures appropriate to the approved plan.",
      "Maintain useful technical documentation, including diagrams, configurations, test records, and engineering changes.",
      "Participate in design and test reviews, communicate trade-offs, and incorporate feedback from other disciplines.",
      "Look for opportunities to improve system reliability, maintainability, and safe handling throughout the development process.",
    ],
    requirements: [
      "A relevant engineering or technical qualification, or equivalent practical experience that demonstrates your ability to deliver engineering work.",
      "Hands-on experience in at least one relevant discipline, such as mechanical design, electronics, robotics, embedded systems, controls, or software.",
      "A structured approach to requirements, prototyping, testing, fault-finding, and technical documentation.",
      "The ability to explain technical decisions, weigh trade-offs, and collaborate across disciplines.",
      "Careful working practices and an interest in developing dependable systems for real-world use.",
    ],
    preferred: [
      "Experience with UAVs, robotics, autonomous systems, or other electromechanical products.",
      "Practical skills in tools relevant to your discipline, such as CAD, prototyping, test equipment, embedded development, controls, or telemetry.",
      "Experience taking a prototype or subsystem through repeatable tests and iterative improvement.",
      "An ability to share work through technical notes, diagrams, code, or a portfolio where appropriate.",
    ],
    success: [
      "Engineering decisions are supported by clear requirements, test evidence, and understandable documentation.",
      "Problems are investigated methodically, with findings shared across the team.",
      "Integration and test work helps the team make informed decisions about reliability and next steps.",
    ],
  },
  {
    slug: "drone-engineer-intern",
    title: "Drone Engineer Intern",
    category: "Engineering",
    level: "Internship",
    locations: currentRoleLocations,
    summary:
      "Turn your engineering curiosity into practical experience with prototypes, experiments, and test work.",
    overview:
      "Work with an engineering mentor on appropriately scoped tasks that support prototype development and testing. You will gain experience with the habits behind good engineering—careful setup, clear measurements, useful notes, and learning from results—while contributing to practical team projects.",
    impact:
      "A well-prepared test, a clearly recorded measurement, or a thoughtful question can help the team move forward. This internship is designed for someone who wants to learn by doing and can take responsibility for the details of an assigned task.",
    responsibilities: [
      "Assist with well-scoped prototype tasks such as assembly, wiring, component setup, CAD updates, or software configuration under guidance.",
      "Prepare test equipment and fixtures, follow the test procedure, collect measurements, and record results accurately.",
      "Help investigate straightforward technical issues by gathering observations, checking expected conditions, and sharing findings with your mentor.",
      "Keep assigned technical notes, drawings, code, or other project records organized and easy for teammates to review.",
      "Handle tools and components carefully and follow workshop, lab, and field safety instructions.",
      "Join design discussions and test reviews, explain your work, and use feedback to improve your next iteration.",
      "Ask for clarification when a task, procedure, or safety requirement is unclear.",
    ],
    requirements: [
      "Currently studying or recently trained in engineering, computer science, robotics, or another relevant technical discipline.",
      "Foundational knowledge in at least one area such as electronics, mechanical systems, programming, CAD, or applied science.",
      "Curiosity about how systems work and patience to test ideas rather than rely on guesswork.",
      "Care with equipment, clear communication, and the ability to follow instructions and document work.",
      "A collaborative attitude and willingness to learn from a mentor and teammates.",
    ],
    preferred: [
      "Coursework, personal projects, or club activities involving drones, robotics, electronics, CAD, programming, or product design.",
      "Practical exposure to tools, test equipment, prototyping, version control, or technical documentation.",
      "A class project, personal build, or portfolio you can describe, including what you tried and what you learned.",
    ],
    success: [
      "Assigned tasks are completed carefully, with progress and blockers communicated early.",
      "Test observations and project notes are accurate, organized, and useful to the team.",
      "You build confidence with engineering tools and methods while responding constructively to feedback.",
    ],
  },
] as const;

export type CareerRole = (typeof careerRoles)[number];

export function formatCareerLocation(role: CareerRole) {
  const regions = role.locations.map((location) =>
    location.region.replace(" Region", ""),
  );
  const countries = Array.from(
    new Set(role.locations.map((location) => location.country)),
  );

  return `${regions.join(" and ")} Regions, ${countries.join(", ")}`;
}

export function getCareerRole(slug: string) {
  return careerRoles.find((role) => role.slug === slug);
}
