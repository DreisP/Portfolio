import { motion } from 'framer-motion';

const projects = [
    { title: 'IoT – Automatisch rolgordijn', status: 'In ontwikkeling (Schoolproject)', icon: 'iot', description: 'Een eigen systeem om een Velux-rolgordijn automatisch te bedienen. Een servomotor drukt op de bestaande afstandsbediening. Het ontwerp voorziet dagelijkse tijdschema’s, lichtdrempels, opslag in een databank en beveiligde bediening via een smartphone.', tags: ['Raspberry Pi', 'Arduino / ESP32', 'MQTT', 'TLS'] },
    { title: 'AI – Herkenning van fitnesstoestellen', url: 'https://gitlab.com/dries.pattyn/fitness_app', icon: 'ai', description: 'Een beeldherkenningsmodel dat verschillende fitnesstoestellen kan classificeren. Het model is geïntegreerd in een applicatie die aan de gebruiker toont welk toestel op een afbeelding wordt herkend.', tags: ['Machine learning', 'Computer vision', 'Image classification'] },
    { title: '3D-motion capture vanuit video', status: 'Groepsproject', icon: 'pose', description: 'Een webapplicatie waarin gebruikers een video kunnen uploaden. Met MediaPipe worden lichaamshoudingen uit de video verwerkt naar een 3D-rig in Blender.', tags: ['MediaPipe', 'Blender', 'Computer vision'] },
    { title: 'WPF-puzzelspel', status: 'Schoolproject', icon: 'game', description: 'Een desktopspel waarin je blokken verschuift om de finish te bereiken. Ik ontwikkelde drie algoritmen om levels automatisch op te lossen en twee algoritmen om nieuwe levels met verschillende moeilijkheidsgraden te genereren.', tags: ['C#', 'WPF', 'Zoekalgoritmen', 'Levelgeneratie'] },
    { title: 'Image & Video to ASCII', url: 'https://gitlab.com/dries.pattyn/image-or-video-to-ascii', icon: 'ascii', description: 'Een klein persoonlijk project dat afbeeldingen en video’s omzet naar ASCII-tekens en het resultaat opnieuw weergeeft. Het doel was om zelfstandig een oplossing te ontwikkelen zonder AI-hulp en met zo weinig mogelijk externe bronnen, om mijn probleemoplossend vermogen te oefenen.', tags: ['ASCII', 'Beeldverwerking', 'Logisch denken'] },
];

function ProjectIllustration({ type }) {
    return <svg viewBox="0 0 320 160" className="w-full h-48 bg-blue-50 text-blue-600" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {type === 'iot' && <g><rect x="90" y="25" width="105" height="110" rx="5"/><path d="M100 35h85v55h-85z M100 47h85 M100 59h85 M100 71h85 M100 83h85 M142 96v28"/><rect x="211" y="62" width="32" height="65" rx="6"/><path d="M220 77h14m-7-7v14m-7 13h14 M209 45q18-17 36 0 M215 52q12-10 24 0"/></g>}
        {type === 'ai' && <g><path d="M85 43v-15h25m100 0h25v15m0 73v15h-25m-100 0H85v-15"/><path d="M120 115V52h65v63 M120 90h65 M130 52v-9h45v9 M153 52v27 M143 79h20 M135 115h65"/><circle cx="215" cy="95" r="18" fill="#dbeafe"/><path d="m207 95 6 6 10-12"/></g>}
        {type === 'pose' && <g><rect x="55" y="43" width="85" height="74" rx="6"/><path d="m87 65 23 15-23 15z M151 80h28m-8-8 8 8-8 8"/><circle cx="218" cy="35" r="10"/><path d="M218 45v45m-26-33 26-5 27 5m-53 0-13 25m66-25 13 25m-40 8-20 24-7 20m27-44 20 24 7 20"/>{[[218,52],[218,90],[192,57],[245,57],[198,114],[238,114]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#2563eb"/>)}</g>}
        {type === 'game' && <g><rect x="101" y="20" width="120" height="120" rx="4"/><path d="M131 20v120m30-120v120m30-120v120M101 50h120m-120 30h120m-120 30h120" opacity=".25"/><rect x="133" y="52" width="26" height="26" rx="3" fill="#93c5fd"/><rect x="163" y="82" width="26" height="26" rx="3" fill="#93c5fd"/><path d="M116 95V65h13m-7-6 7 6-7 6 M176 35h30v30" strokeDasharray="5 5"/><path d="M198 118v-20l15 5-15 5"/></g>}
        {type === 'ascii' && <g><rect x="30" y="39" width="108" height="82" rx="5"/><circle cx="59" cy="61" r="8"/><path d="m37 110 30-28 20 17 20-30 24 41 M147 80h25m-8-8 8 8-8 8"/><rect x="182" y="39" width="108" height="82" rx="5"/><g fill="currentColor" stroke="none" fontFamily="monospace" fontSize="12"><text x="193" y="59">..::--++@@</text><text x="193" y="75">..::++####</text><text x="193" y="91">--++##@@##</text><text x="193" y="107">##@@##++--</text></g></g>}
    </svg>;
}

export default function Experience() {
    return <section className="py-16 overflow-hidden" id="projects">
        <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 underline">Projecten</h2>
            <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7 }}>
                {projects.map(project => <article key={project.title} className="flex flex-col rounded-3xl overflow-hidden shadow-lg bg-white border border-blue-100">
                    <ProjectIllustration type={project.icon}/>
                    <div className="flex flex-col flex-grow px-6 py-5">
                        <h3 className="font-bold text-xl mb-2">{project.title}</h3>
                        {project.status && <p className="text-sm font-medium text-blue-700 mb-3">{project.status}</p>}
                        <p className="text-gray-700 leading-relaxed mb-5">{project.description}</p>
                        <div className="mt-auto flex flex-wrap gap-2">
                        {project.tags.map(tag => (
                            <span
                                key={tag}
                                className="bg-gray-100 rounded-full px-3 py-1 text-sm font-semibold text-gray-700"
                            >
                                {tag}
                            </span>
                        ))}
                        </div>

                        {project.url && (
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-4 px-4 py-2
                                bg-blue-600 text-white rounded-lg w-fit
                                hover:bg-blue-700 transition-colors"
                            >
                        Bekijk broncode ↗
                        </a>
                        )}
                    </div>
                </article>)}
            </motion.div>
        </div>
    </section>;
}
