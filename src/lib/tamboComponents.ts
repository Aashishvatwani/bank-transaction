import { z } from 'zod';
import { defineTool } from '@tambo-ai/react';
import PeriodicGallery from '@/components/PeriodicGallery';
import EquationBalancer from '@/components/EquationBalancer';
import MoleculeBuilder from '@/components/MoleculeBuilder';
import ReactionLab from '@/components/ReactionLab';
import BatteryLab from '@/components/BatteryLab';
import BiochemistryLab from '@/components/BiochemistryLab';

// ============================================
// TAMBO COMPONENT DEFINITIONS
// These tell the AI which components it can use
// 
// IMPORTANT: This is a CHEMISTRY-FOCUSED APPLICATION.
// All responses should be strictly related to chemistry, periodic elements,
// molecular structures, chemical reactions, and lab safety.
// Do not answer questions outside the chemistry domain.
// ============================================

export const tamboComponents = [
    {
        name: 'PeriodicGallery',
        component: PeriodicGallery,
        description: `Interactive 3D periodic table gallery.
    USE WHEN: Starting a chemistry topic, exploring elements, or finding atomic details.
    GAME MODE: Set mode='game' to start the "Element Hunt" where the user must find a specific element.
    SEQUENCING HINT: Good starting component. Can lead into MoleculeBuilder by selecting an element.
    visuals: 3D glass cards, atomic data.`,
        propsSchema: z.object({
            mode: z.enum(['explore', 'game']).optional().describe('Set to "game" to start the Element Hunt quiz.'),
            targetElementId: z.number().optional().describe('Atomic number of the element to find (for game mode). If omitted, random.'),
        }),
    },
    {
        name: 'EquationBalancer',
        component: EquationBalancer,
        description: `Step-by-step 3D equation balancer.
    USE WHEN: Explaining conservation of mass, stoichiometry, or balancing reactions.
    SEQUENCING HINT: Best used *before* MoleculeBuilder to establish the math, then show the structure.
    visuals: Animated scales, coefficient sliders.`,
        propsSchema: z.object({
            initialEquation: z.string().optional().describe('The equation to pre-fill, e.g., "H2 + O2 -> H2O"'),
            balancedData: z.object({
                reactants: z.array(z.string()),
                products: z.array(z.string()),
                coefficients: z.array(z.number())
            }).optional().describe('If the equation is NOT in the presets (H2+O2, Fe+O2, etc.), you MUST calculate and provide the balanced coefficients, reactants, and products here.'),
        }),
    },
    {
        name: 'MoleculeBuilder',
        component: MoleculeBuilder,
        description: `3D drag-and-drop molecule construction set.
    USE WHEN: Visualizing molecular geometry, bonding, or specific compounds (H2O, CH4, etc.).
    SEQUENCING HINT: Great follow-up to EquationBalancer. "Now let's see what these molecules look like."
    visuals: 3D ball-and-stick models, physics-based interactions.`,
        propsSchema: z.object({
            preset: z.enum(['water', 'methane', 'co2', 'ammonia']).optional()
                .describe('Preset molecule to auto-load: water, methane, co2, or ammonia'),
        }),
    },
    {
        name: 'ReactionLab',
        component: ReactionLab,
        description: `Virtual test tube mixing laboratory.
    USE WHEN: Showing general chemical reactions, color changes, explosions, or mixing states.
    SEQUENCING HINT: Use for "excitement" or general experimentation. Good for ending a session with a bang.
    visuals: Fluids, bubbles, smoke, fire particles.`,
        propsSchema: z.object({}),
    },
    {
        name: 'BatteryLab',
        component: BatteryLab,
        description: `Interactive galvanic cell and battery visualization.
    USE WHEN: Explaining electron flow, redox reactions, voltage, or energy storage.
    SEQUENCING HINT: specialized for electrochemistry topics.
    visuals: Electron flow animations, lighted circuits.`,
        propsSchema: z.object({}),
    },
    {
        name: 'BiochemistryLab',
        component: BiochemistryLab,
        description: `biomolecule visualization: DNA and Proteins.
    USE WHEN: discussing life sciences, genetics, amino acids, or protein folding.
    SEQUENCING HINT: specialized for biology/biochem topics.
    visuals: Rotating DNA helix, folding protein chains.`,
        propsSchema: z.object({}),
    },
];

// ============================================
// TAMBO TOOLS
// Functions the AI can call to get information
// ============================================

// Element data for the lookup tool
const ELEMENT_DATABASE: Record<string, {
    name: string;
    atomicNumber: number;
    atomicMass: number;
    category: string;
    electronConfig: string;
    description: string;
}> = {
    H: { name: 'Hydrogen', atomicNumber: 1, atomicMass: 1.008, category: 'Nonmetal', electronConfig: '1s¹', description: 'The lightest and most abundant element in the universe.' },
    He: { name: 'Helium', atomicNumber: 2, atomicMass: 4.003, category: 'Noble gas', electronConfig: '1s²', description: 'Inert gas used in balloons and cryogenics.' },
    Li: { name: 'Lithium', atomicNumber: 3, atomicMass: 6.94, category: 'Alkali metal', electronConfig: '[He] 2s¹', description: 'Lightest metal, used in batteries.' },
    C: { name: 'Carbon', atomicNumber: 6, atomicMass: 12.011, category: 'Nonmetal', electronConfig: '[He] 2s² 2p²', description: 'Basis of organic chemistry and all known life.' },
    N: { name: 'Nitrogen', atomicNumber: 7, atomicMass: 14.007, category: 'Nonmetal', electronConfig: '[He] 2s² 2p³', description: 'Makes up 78% of Earth\'s atmosphere.' },
    O: { name: 'Oxygen', atomicNumber: 8, atomicMass: 15.999, category: 'Nonmetal', electronConfig: '[He] 2s² 2p⁴', description: 'Essential for respiration and combustion.' },
    Na: { name: 'Sodium', atomicNumber: 11, atomicMass: 22.99, category: 'Alkali metal', electronConfig: '[Ne] 3s¹', description: 'Highly reactive metal, found in table salt (NaCl).' },
    Cl: { name: 'Chlorine', atomicNumber: 17, atomicMass: 35.45, category: 'Halogen', electronConfig: '[Ne] 3s² 3p⁵', description: 'Yellow-green gas used in disinfection.' },
    Fe: { name: 'Iron', atomicNumber: 26, atomicMass: 55.845, category: 'Transition metal', electronConfig: '[Ar] 3d⁶ 4s²', description: 'Most common element on Earth by mass.' },
    Cu: { name: 'Copper', atomicNumber: 29, atomicMass: 63.546, category: 'Transition metal', electronConfig: '[Ar] 3d¹⁰ 4s¹', description: 'Excellent conductor, used in wiring.' },
    Au: { name: 'Gold', atomicNumber: 79, atomicMass: 196.97, category: 'Transition metal', electronConfig: '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', description: 'Precious metal, resistant to corrosion.' },
};

// Molecular weight data
const MOLECULAR_WEIGHTS: Record<string, { formula: string; weight: number; name: string }> = {
    'H2O': { formula: 'H₂O', weight: 18.015, name: 'Water' },
    'CO2': { formula: 'CO₂', weight: 44.01, name: 'Carbon Dioxide' },
    'CH4': { formula: 'CH₄', weight: 16.04, name: 'Methane' },
    'NH3': { formula: 'NH₃', weight: 17.03, name: 'Ammonia' },
    'NaCl': { formula: 'NaCl', weight: 58.44, name: 'Sodium Chloride (Table Salt)' },
    'H2SO4': { formula: 'H₂SO₄', weight: 98.079, name: 'Sulfuric Acid' },
    'C6H12O6': { formula: 'C₆H₁₂O₆', weight: 180.16, name: 'Glucose' },
    'C2H5OH': { formula: 'C₂H₅OH', weight: 46.07, name: 'Ethanol' },
};

export const tamboTools = [
    defineTool({
        name: 'getElementInfo',
        description: 'Get detailed information about a chemical element by its symbol. Returns atomic number, mass, category, electron configuration, and description.',
        inputSchema: z.object({
            symbol: z.string().describe('Element symbol (e.g., H, He, C, O, Fe, Au)'),
        }),
        outputSchema: z.object({
            name: z.string(),
            atomicNumber: z.number(),
            atomicMass: z.number(),
            category: z.string(),
            electronConfig: z.string(),
            description: z.string(),
        }).or(z.object({ error: z.string() })),
        tool: ({ symbol }: { symbol: string }) => {
            const element = ELEMENT_DATABASE[symbol.toUpperCase()] || ELEMENT_DATABASE[symbol];
            if (!element) {
                return { error: `Element "${symbol}" not found. Try: H, He, Li, C, N, O, Na, Cl, Fe, Cu, Au` };
            }
            return element;
        },
    }),
    defineTool({
        name: 'calculateMolecularWeight',
        description: 'Calculate the molecular weight of a compound. Supports common molecules like H2O, CO2, CH4, NH3, NaCl, H2SO4, C6H12O6, C2H5OH.',
        inputSchema: z.object({
            formula: z.string().describe('Molecular formula (e.g., H2O, CO2, CH4, NaCl)'),
        }),
        outputSchema: z.object({
            formula: z.string(),
            weight: z.number(),
            name: z.string(),
            unit: z.string(),
            explanation: z.string(),
        }).or(z.object({ error: z.string(), available: z.string() })),
        tool: ({ formula }: { formula: string }) => {
            const normalized = formula.toUpperCase().replace(/\s/g, '');
            const data = MOLECULAR_WEIGHTS[normalized];
            if (!data) {
                return {
                    error: `Formula "${formula}" not in database.`,
                    available: Object.keys(MOLECULAR_WEIGHTS).join(', ')
                };
            }
            return {
                ...data,
                unit: 'g/mol',
                explanation: `The molecular weight of ${data.name} (${data.formula}) is ${data.weight} g/mol.`
            };
        },
    }),
    defineTool({
        name: 'explainReactionType',
        description: 'Explain a type of chemical reaction with examples.',
        inputSchema: z.object({
            reactionType: z.enum(['synthesis', 'decomposition', 'combustion', 'single-replacement', 'double-replacement', 'acid-base', 'redox']).describe('Type of reaction to explain'),
        }),
        outputSchema: z.object({
            definition: z.string(),
            example: z.string(),
            equation: z.string(),
        }).or(z.object({ error: z.string() })),
        tool: ({ reactionType }: { reactionType: string }) => {
            const explanations: Record<string, { definition: string; example: string; equation: string }> = {
                'synthesis': {
                    definition: 'Two or more simple substances combine to form a more complex substance.',
                    example: 'Formation of water from hydrogen and oxygen',
                    equation: '2H₂ + O₂ → 2H₂O'
                },
                'decomposition': {
                    definition: 'A complex substance breaks down into simpler substances.',
                    example: 'Electrolysis of water',
                    equation: '2H₂O → 2H₂ + O₂'
                },
                'combustion': {
                    definition: 'A substance reacts rapidly with oxygen, releasing heat and light.',
                    example: 'Burning methane (natural gas)',
                    equation: 'CH₄ + 2O₂ → CO₂ + 2H₂O'
                },
                'single-replacement': {
                    definition: 'One element replaces another in a compound.',
                    example: 'Zinc displacing copper from copper sulfate',
                    equation: 'Zn + CuSO₄ → ZnSO₄ + Cu'
                },
                'double-replacement': {
                    definition: 'Two compounds exchange ions to form two new compounds.',
                    example: 'Neutralization of hydrochloric acid with sodium hydroxide',
                    equation: 'HCl + NaOH → NaCl + H₂O'
                },
                'acid-base': {
                    definition: 'An acid reacts with a base to produce salt and water (neutralization).',
                    example: 'Antacid reaction in the stomach',
                    equation: 'HCl + NaOH → NaCl + H₂O'
                },
                'redox': {
                    definition: 'Oxidation-reduction reaction where electrons are transferred between species.',
                    example: 'Rusting of iron',
                    equation: '4Fe + 3O₂ → 2Fe₂O₃'
                }
            };
            return explanations[reactionType] || { error: 'Unknown reaction type' };
        },
    }),
    defineTool({
        name: 'getChemistryFact',
        description: 'Get an interesting chemistry fact for educational engagement.',
        inputSchema: z.object({
            topic: z.enum(['elements', 'molecules', 'reactions', 'history', 'random']).optional().describe('Topic for the fact'),
        }),
        outputSchema: z.object({
            fact: z.string(),
        }),
        tool: ({ topic = 'random' }: { topic?: string }) => {
            const facts: Record<string, string[]> = {
                elements: [
                    '⚡ Francium is the rarest naturally occurring element on Earth - only about 30 grams exist at any time!',
                    '💎 Carbon can exist as diamond (hardest) or graphite (soft) - same atoms, different arrangement!',
                    '🌡️ Mercury is the only metal that is liquid at room temperature.',
                ],
                molecules: [
                    '💧 A single drop of water contains about 1.5 sextillion (1.5×10²¹) water molecules!',
                    '🧬 DNA is the longest known molecule - if uncoiled, it would stretch 6 feet!',
                    '🍯 Honey is the only food that includes all substances necessary to sustain life.',
                ],
                reactions: [
                    '🔥 The flame color depends on the metal: sodium=yellow, copper=green, potassium=purple!',
                    '⚡ Your body performs about 37 thousand billion billion chemical reactions per second!',
                    '🎆 Fireworks colors come from metal salts burning at different wavelengths.',
                ],
                history: [
                    '⚗️ The word "chemistry" comes from the ancient Egyptian word "kēme" meaning black soil.',
                    '👩‍🔬 Marie Curie discovered two elements: polonium and radium, winning two Nobel Prizes!',
                    '🔬 Dmitri Mendeleev predicted undiscovered elements using gaps in his periodic table.',
                ],
                random: [
                    '🌊 If you could fold a piece of paper 42 times, it would reach the Moon!',
                    '⚛️ Atoms are 99.9999999% empty space - you are mostly nothing!',
                    '🧊 Hot water freezes faster than cold water (Mpemba effect) - still not fully explained!',
                ]
            };
            const topicFacts = facts[topic] || facts.random;
            return { fact: topicFacts[Math.floor(Math.random() * topicFacts.length)] };
        },
    }),
];

