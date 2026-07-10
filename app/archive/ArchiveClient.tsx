'use client';

import * as React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { 
  Search, BookOpen, Clock, AlertTriangle, ShieldCheck, Zap, 
  RotateCcw, Compass, HelpCircle, History, Orbit, Layers, 
  Bookmark, ArrowLeft, ChevronRight, Hash, Sparkles
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import Link from 'next/link';
import AmbientBackground from '@/components/AmbientBackground';
import SafeImage from '@/components/SafeImage';
import ZpeLogo from '@/components/ZpeLogo';

export interface Article {
  id: number;
  title: string;
  category: 'Foundations' | 'History' | 'Propulsion' | 'Myths' | 'Experiments';
  summary: string;
  content: string;
  equations?: string;
  isPseudoscience?: boolean;
  realityCheck?: string;
}

export const MASTER_ARTICLES: Article[] = [
  // FOUNDATIONS (1 - 20)
  {
    id: 1,
    category: 'Foundations',
    title: "Planck's Constant (h)",
    summary: "The fundamental physical constant marking the scale of quantum action.",
    equations: "E = hν = ℏω",
    content: "Planck's constant (denoted h, or ℏ when divided by 2π) is the fundamental milestone of quantum mechanics. It defines the relationship between a photon's energy and its electromagnetic frequency. Crucially, h dictates the minimum size of energy steps (quanta) in physical systems. Without Planck's constant, energy distribution would be continuous, resulting in the classical 'ultraviolet catastrophe' where empty boxes would contain infinite thermal energy. In zero-point energy equations, ℏ sets the baseline coefficient for all vacuum fluctuation amplitudes."
  },
  {
    id: 2,
    category: 'Foundations',
    title: "Quantum Harmonic Oscillator",
    summary: "The model system proving that ground-state energy can never equal absolute zero.",
    equations: "E_n = (n + 1/2)ℏω",
    content: "In classical mechanics, a pendulum or spring can rest completely still, possessing zero kinetic and potential energy. However, in quantum mechanics, the localized particle is governed by the Quantum Harmonic Oscillator. Because of the wave-particle duality and the uncertainty principle, the ground state (n = 0) still retains a non-zero minimum energy equal to E_0 = (1/2)ℏω. This minimum, baseline vibration is the mathematical cornerstone of zero-point energy, proving that no physical system can ever be fully drained of dynamic oscillation."
  },
  {
    id: 3,
    category: 'Foundations',
    title: "Heisenberg Uncertainty Principle",
    summary: "The law forbidding any quantum field from settling into absolute stillness.",
    equations: "Δx · Δp ≥ ℏ/2",
    content: "Formulated by Werner Heisenberg, this principle states that you cannot simultaneously measure the absolute position (x) and momentum (p) of a particle with perfect precision. If you restrict a particle to a perfect rest point, its momentum variance becomes infinite. When applied to fields (like radiation or electromagnetic fields), this means the field's electrical and magnetic vector components cannot simultaneously be zero. The continuous trading of momentum and position forces fields to maintain a perpetual minimum fluctuation state—the zero-point energy of the vacuum."
  },
  {
    id: 4,
    category: 'Foundations',
    title: "The Vacuum State",
    summary: "The lowest possible energy state of a modern quantum field system.",
    equations: "|0⟩ (Bra-Ket notation)",
    content: "In quantum field theory, the 'vacuum state' does not denote simple classical emptiness. Instead, it is defined as the ground state of the quantum field Hamiltonian—the state containing zero physical real particles (|0⟩). Despite having zero particles, the state is not a void. It possesses active expectation values for quantum fields, meaning the mathematical field still experiences zero-point energy fluctuations, which yield real physical consequences like Casimir forces and atomic level shifts."
  },
  {
    id: 5,
    category: 'Foundations',
    title: "Zero-Point Energy of EM Fields",
    summary: "The mathematical summation of half-quanta waves across all frequency modes of empty space.",
    equations: "E_vac = ∑ (1/2)ℏω",
    content: "Every electromagnetic field mode behaves like an independent quantum harmonic oscillator. By summing the baseline zero-point energy E = (1/2)ℏω across all conceivable modes in empty space, we get the total virtual vacuum energy density. When calculated up to the Planck cutoff frequency, this value is mathematically astronomically high, causing a theoretical crisis in cosmology (often called the cosmological constant problem, where calculations diverge from observed astronomical density by up to 120 orders of magnitude)."
  },
  {
    id: 6,
    category: 'Foundations',
    title: "London Dispersion Forces",
    summary: "Intermolecular forces driven by instantaneous vacuum fluctuations inside electron shells.",
    content: "London dispersion forces represent a weakly attractive force between non-polar atoms or molecules. Despite having no static dipole moment, temporary asymmetrical electron locations trigger spontaneous electric field shifts. These shifts are fundamentally mediated by the quantum vacuum ground-state fluctuations. London forces are the primary explanation for why inert gases can condense into liquids at ultra-cold temperatures, showing dark vacuum fluctuations playing a continuous role in structural chemistry."
  },
  {
    id: 7,
    category: 'Foundations',
    title: "Ground State vs. Vacuum State",
    summary: "Understanding the difference between atomic chemical baselines and universal vacuum baselines.",
    content: "The term 'ground state' normally refers to the lowest possible energy configurations of localized bound systems, such as an electron bound within a hydrogen atom. The 'vacuum state', meanwhile, refers to the lowest energy state of the unbounded field equations throughout the universe. Both represent states from which no further energy can be extracted using thermodynamic processes, establishing why ZPE-harnessing claims violate quantum baselines."
  },
  {
    id: 8,
    category: 'Foundations',
    title: "Quantum Field Theory (QFT)",
    summary: "The unification framework of quantum mechanics and special relativity.",
    content: "QFT treats particles not as solid tiny spheres, but as localized excitations (or ripples) in universal underlying fields (e.g., the electron field, electromagnetic field, Higgs field). Because these fields are continuous across the cosmos, even the empty background is fully characterized by active field equations. The ground status of these master field equations naturally implies the existence of zero-point vibrations everywhere in the universe."
  },
  {
    id: 9,
    category: 'Foundations',
    title: "Virtual Particles",
    summary: "Mathematical representation of field fluctuations that pop in and out of temporary existence.",
    equations: "ΔE · Δt ≈ ℏ",
    content: "Virtual particles are mathematical tools in perturbation theory representing transient fluctuations of quantum fields. According to the time-energy uncertainty principle, a massive amount of energy (ΔE) can spontaneously manifest as a particle-antiparticle pair, provided they recombine and self-annihilate within an incredibly small window of time (Δt). While virtual and cannot be directly observed on their own, their collective exchange forces are completely real and drive all fundamental interactions."
  },
  {
    id: 10,
    category: 'Foundations',
    title: "Perturbation Theory",
    summary: "The core mathematical framework used to approximate quantum vacuum dynamics.",
    content: "Because full quantum field equations are incredibly complex, physicists use Perturbation Theory to calculate behaviors by starting with free, non-interacting fields and adding small interaction forces step-by-step. In this system, zero-point interactions and vacuum polarization are visualized using Feynman Diagrams, where lines represent virtual particles exchanging momentum in the vacuum."
  },
  {
    id: 11,
    category: 'Foundations',
    title: "Vacuum Polarization",
    summary: "The quantum phenomenon where the dark vacuum screens electric charge.",
    content: "In QED, a real electron does not sit in simple isolation. Its electric charge perturbs the surrounding virtual ground state, causing virtual positron-electron pairs in the vacuum to align. Positrons drift slightly toward the physical electron, and virtual electrons push away. This effect, called 'vacuum polarization', partially screens or dampens the observed atomic charge of the electron at far distances, a vital factor calculated in precision atomic clocks."
  },
  {
    id: 12,
    category: 'Foundations',
    title: "Renormalization",
    summary: "The mathematical process of subtracting infinite ZPE calculations to find realistic values.",
    content: "When summing vacuum parameters like self-energy, calculations in QFT often result in mathematical infinities (divergences). Renormalization is a rigorous mathematical framework that allows physicists to redefine parameters (like bare charge and bare mass) by subtracting the infinite vacuum values, leaving behind the finite, ultra-precise physical numbers observed in real-world laboratories."
  },
  {
    id: 13,
    category: 'Foundations',
    title: "The Lamb Shift",
    summary: "The slight energy difference in hydrogen levels caused by interaction with virtual vacuum waves.",
    content: "In classical quantum theory (Dirac equation), the 2S_1/2 and 2P_1/2 energy states of the hydrogen atom should have identical energy. In 1947, Willis Lamb measured a tiny shift between them. This shift is caused by the hydrogen electron interacting continuously with the surrounding zero-point electromagnetic field fluctuations. This landmark proof earned Lamb the Nobel Prize and catalyzed the birth of modern Quantum Electrodynamics (QED)."
  },
  {
    id: 14,
    category: 'Foundations',
    title: "Spontaneous Emission",
    summary: "Why excited atoms jump down, triggered by zero-point electromagnetic vibrations.",
    content: "When an electron is in an excited state, there is no classical reason why it should spontaneously decay to a lower orbital if left undisturbed. However, the surrounding vacuum state possesses restless ZPE fluctuations. These fluctuations 'tickle' the excited atom, providing the electromagnetic trigger that causes the electron to jump down and emit a real photon. Spontaneous emission is essentially stimulated emission triggered by the quantum vacuum."
  },
  {
    id: 15,
    category: 'Foundations',
    title: "Fine Structure Constant (α)",
    summary: "The coupling constant indicating the strength of charge-vacuum interactions.",
    equations: "α ≈ 1/137.036",
    content: "The fine-structure constant (alpha) determines how strongly charged particles interact with electromagnetic fields and the vacuum. It defines the probability of an electron absorbing or emitting a virtual photon. Its precise value is deeply bound to precision quantum vacuum measurements, representing one of the major mysteries of cosmological constants."
  },
  {
    id: 16,
    category: 'Foundations',
    title: "Feynman Diagrams",
    summary: "Visual formulas representing tracking of virtual particle exchanges in spacetime.",
    content: "Invented by Richard Feynman, these diagrams allow physicists to visually organize complex quantum field integrals. Vacuum loops within these diagrams represent continuous fluctuations of virtual particles that carry momentum and charge. They are the standard scientific language used to predict Casimir forces and self-energy interactions."
  },
  {
    id: 17,
    category: 'Foundations',
    title: "Casimir-Polder Forces",
    summary: "The vacuum-mediated attractive force acting between a single atom and a flat surface.",
    content: "While the classical Casimir effect operates between two macroscopic material plates, the Casimir-Polder force operates between a single neutral atom and a conducting cavity wall. Instantaneous dipole fluctuations in the atom coordinate with the vacuum fluctuations near the wall, establishing a real attractive physical drop-off force. This is heavily calculated when trapping neutral cold atoms near chip interfaces."
  },
  {
    id: 18,
    category: 'Foundations',
    title: "The Unruh Effect",
    summary: "How accelerating through empty space makes the cold vacuum appear hot.",
    equations: "T = ℏa / (2π k_B c)",
    content: "According to quantum field theory, an observer at rest sees a completely cold vacuum with zero thermodynamic temperature and zero particles. However, an observer accelerating rapidly at rate (a) will observe the vacuum as a warm gas of real particles at temperature (T), proportional to the acceleration. This proves that what counts as a 'vacuum' vs 'real particles' is relative to the observer's physical state of motion."
  },
  {
    id: 19,
    category: 'Foundations',
    title: "Unruh-Davies Temperature",
    summary: "The direct temperature value experienced due to extreme relativistic acceleration.",
    content: "This temperature defines the scale of the Unruh radiation. To observe even a temperature of 1 Kelvin, a physical instrument would need to accelerate at roughly 10^20 m/s^2—a strength only achieved near black hole event horizons or extreme particle accelerators, proving the subtle interplay between spacetime acceleration and vacuum zero-point states."
  },
  {
    id: 20,
    category: 'Foundations',
    title: "The Dirac Sea",
    summary: "The histortical precursor concept representing the vacuum as an infinite ocean of negative electrons.",
    content: "Before modern Quantum Field Theory, Paul Dirac modeled the vacuum as an infinite sea filled entirely with negative energy electrons. If you hit an empty spot in this sea with a gamma photon, you pop an electron out, leaving behind a 'hole' in the sea. This hole behaves like a positive particle—the positron (antiparticle). While replaced by QFT, it was the first concept highlighting that the vacuum is full of active potential."
  },

  // HISTORY (21 - 40)
  {
    id: 21,
    category: 'History',
    title: "Max Planck (1911 Second Theory)",
    summary: "The absolute mathematical origin of the half-quantum zero-point term.",
    equations: "U = hν / [e^(hν/kT) - 1] + (1/2)hν",
    content: "In 1911, Max Planck revised his original 1900 blackbody radiation formulation to introduce his 'Second Theory'. He hypothesized that emission of light is discrete (quanta), but absorption is fully continuous. In doing so, he mathematically derived that the oscillator must possess a baseline energy of (1/2)hν even at absolute zero temperature (T=0). This was the very first physical introduction of Zero-Point Energy in physics history."
  },
  {
    id: 22,
    category: 'History',
    title: "Einstein & Stern (1913 Nullpunktsenergie)",
    summary: "The coined term 'Nullpunktsenergie' and early rotational molecule checks.",
    content: "In 1913, Albert Einstein and Otto Stern published a paper investigating the specific heat of hydrogen gas. They calculated that if they assumed Planck's zero-point energy term (which they coined 'Nullpunktsenergie' in German, meaning Zero-Point Energy), the resulting curve matched experimental thermodynamics perfectly. While they later remained cautious, this work popularized ZPE as a serious physical hypothesis."
  },
  {
    id: 23,
    category: 'History',
    title: "Walther Nernst (1916 Space Density)",
    summary: "The early proposal of the vacuum as an energetic physical medium.",
    content: "German physical chemist Walther Nernst proposed in 1916 that the universal vacuum was filled entirely with a massive background of zero-point cosmic radiation. He calculated that this background value must contain huge energy density, and was indeed the first to point out that this massive energy density should theoretically gravitate, posing early questions that would later lead to modern cosmological dark energy concepts."
  },
  {
    id: 24,
    category: 'History',
    title: "Hendrik Casimir (1948)",
    summary: "The prediction of plate-force attraction due to vacuum modes exclusion.",
    equations: "F/A = -π²ℏc / 240d⁴",
    content: "While working at Philips Research Laboratories on colloidal suspensions, Dutch physicist Hendrik Casimir collaborated with Theo Overbeek. They noticed classical Van der Waals forces failed to align at far distances. In 1948, Casimir calculated that if you place two neutral, parallel conducting plates together, the bounded gap restricts the allowed wavelengths of electromagnetic zero-point waves. Because there are more modes outside than inside, the plates are pushed together by an attractive force. This was the most concrete experimental prediction of ZPE."
  },
  {
    id: 25,
    category: 'History',
    title: "Marcus Sparnaay (1958 Experiments)",
    summary: "The first mechanical attempt to measure the elusive Casimir force.",
    content: "Following Hendrik Casimir's 1948 paper, Marcus Sparnaay constructed an experimental apparatus in 1958 to measure the force between conducting plates. While his results suffered from massive experimental error due to electrostatic charging and plate misalignment, they did confirm the presence of an attractive force at micro-scale gaps, providing the first raw physical evidence."
  },
  {
    id: 26,
    category: 'History',
    title: "Steve Lamoreaux (1997 Precision proof)",
    summary: "The definitive high-precision laboratory proof using modern torsion balancers.",
    content: "For nearly 50 years, the Casimir force remained incredibly difficult to measure precisely. In 1997, Steve Lamoreaux (then at Los Alamos National Labs) used a torsion pendulum to measure the force between a gold-coated flat plate and a spherical plate. This brilliant geometry eliminated misalignment issues. His experiment measured the Casimir force with 5% precision, matching Hendrik Casimir's predictions and establishing ZPE as a fully proven laboratory fact."
  },
  {
    id: 27,
    category: 'History',
    title: "Willis Lamb (1947 Hydrogen shift)",
    summary: "The spectral anomaly that forced the development of QED calculations.",
    content: "Using military radar equipment developed during World War II, Willis Lamb measured the microwave spectrum of atomic hydrogen. The unexpected shift of energy levels (the Lamb Shift) proved that the theoretical models of the time were incomplete. It was physical proof that an electron interacts with the vacuum ground state fluctuations, helping secure Lamb the Nobel Prize in Physics."
  },
  {
    id: 28,
    category: 'History',
    title: "Hans Bethe (1947 QED Calculation)",
    summary: "A brilliant train ride calculation that mathematically solved the Lamb Shift.",
    content: "Returning on a train from the Shelter Island Conference in 1947, physicist Hans Bethe solved the mathematical puzzle of the Lamb Shift. Using a clever non-relativistic approximation, he calculated the first finite shift value by subtracting the mathematically infinite vacuum self-energy terms. His highly accurate derivation proved that renormalized quantum electrodynamics was the correct physical theory."
  },
  {
    id: 29,
    category: 'History',
    title: "Richard Feynman's Infinite Estimate",
    summary: "The comment on the astronomical energy density contained in a single teacup.",
    content: "In discussions regarding quantum field theory, Richard Feynman noted that if one sums the zero-point electromagnetic energy density up to any reasonable high-frequency cutoff, the density of empty space is so vast that 'there is enough energy in a single teacup of empty space to boil all the oceans on Earth.' While a mathematical consequence of unbounded coordinates, it highlights the 'Cosmological Constant Problem' where gravity seems completely unaffected by this calculated mass."
  },
  {
    id: 30,
    category: 'History',
    title: "John Archibald Wheeler (Planck Foam)",
    summary: "The theory of the vacuum as a boiling storm at the physical sub-atomic scale.",
    content: "John Archibald Wheeler proposed that at the Planck length scale (1.6 x 10^-35 meters), spacetime is not smooth. Instead, zero-point energy and quantum vacuum fluctuations are so violent that they warp space itself. At this scale, spacetime behaves like a violent, turbulent, boiling foam of evaporating microscopic black holes and wormholes ('Quantum Foam')."
  },
  {
    id: 31,
    category: 'History',
    title: "Robert L. Forward (ZPE Extraction Essay)",
    summary: "The first scientific paper considering extracting microscopic work from vacuum fields.",
    content: "In 1984, physicist Robert L. Forward published a paper titled 'Extracting electrical energy from the vacuum by cohesion of charged foliated conductors.' He designed a thought experiment showing that because the Casimir force draws plates together, you could theoretically extract microscopic electrical work as the plates snap shut. However, he correctly pointed out that you must perform more work to pry them open again, meaning it acts as a one-off electrostatic battery, not a perpetual fuel."
  },
  {
    id: 32,
    category: 'History',
    title: "Arthur Eddington & Early Constants",
    summary: "Historical attempts to link cosmological gravity to fundamental quantum constants.",
    content: "Sir Arthur Eddington attempted to construct a comprehensive mathematical synthesis of cosmology and quantum theory in the 1930s. His work investigated connecting the total number of protons in the observable universe to the vacuum constants, highlighting the earliest academic drives to reconcile gravity with ground energy states."
  },
  {
    id: 33,
    category: 'History',
    title: "Fritz London & Molecular Forces",
    summary: "The quantum master who traced weak attractive dipoles to the raw vacuum.",
    content: "Fritz London published key works in the 1930s showing that weak intermolecular non-polar bonds are fundamentally created by zero-point motion of atomic charge distributions. This proved that zero-point energy is not just an abstract relativistic concept, but actively shapes thermodynamic material values and chemical properties."
  },
  {
    id: 34,
    category: 'History',
    title: "Robert Millikan (Spectral Lines Debate)",
    summary: "The early experimental debate over the existence of actual zero-temperature energy.",
    content: "In the 1920s, American experimentalist Robert Millikan remained highly skeptical of Planck's zero-point energy claims. He conducted spectral tests to see if absolute zero temperature truly halted atomic kinetic vibrations. Over time, further spectral line width analysis and cold-state helium experiments decisively proved that a non-zero kinetic baseline is always maintained."
  },
  {
    id: 35,
    category: 'History',
    title: "Julian Schwinger & Source Theory",
    summary: "An alternative description of quantum fields without using virtual states.",
    content: "Julian Schwinger, who shared the Nobel Prize with Feynman and Tomonaga, developed 'Source Theory' as an alternative formulation of quantum processes. He sought to perform precision vacuum calculations without explicitly utilizing virtual particle terminology, asserting that real observable fields are the only valid physical measurements of science."
  },
  {
    id: 36,
    category: 'History',
    title: "Sin-Itiro Tomonaga (Vacuum Relativistics)",
    summary: "The Japanese physicist who independently developed covariant renormalization.",
    content: "Working in isolation in Japan during World War II, Tomonaga developed the covariant formulation of quantum electrodynamics. This framework preserved consistent time coordinates across relativistic reference frames, allowing scientists to perform calculations of vacuum polarization forces with perfect compatibility with Special Relativity."
  },
  {
    id: 37,
    category: 'History',
    title: "The Shelter Island Conference (1947)",
    summary: "The iconic meeting of quantum minds that birthed modern QED calculations.",
    content: "Held immediately after World War II, this intimate conference brought together Einstein, Feynman, Schwinger, Oppenheimer, Lamb, and Bethe. The presentation of the Lamb Shift and the magnetic moment anomaly of the electron forced the physicists to abandon classical models and construct modern vacuum-renormalized quantum physics."
  },
  {
    id: 38,
    category: 'History',
    title: "The Lamb-Retherford Experiments",
    summary: "The exact microwave resonance apparatus used to detect vacuum level shifts.",
    content: "Conducted by Willis Lamb and Robert Retherford, this experiment used a beam of thermally excited hydrogen atoms. By shooting the beam through a microwave cavity, they determined exactly where resonance occurred. The tiny discrepant energy offset of 1057 Megahertz proved that electrons are constantly bumped by surrounding zero-point electromagnetic waves."
  },
  {
    id: 39,
    category: 'History',
    title: "Willis Lamb's Nobel Speech (1955)",
    summary: "The speech where Lamb laid bare the reality of a living, physical vacuum.",
    content: "In his 1955 Nobel acceptance speech, Willis Lamb declared that 'the vacuum of quantum mechanics is not empty.' He explained how his experiments proved that the background fields are constantly energetic, altering the mass and electromagnetic structures of every atom in the universe."
  },
  {
    id: 40,
    category: 'History',
    title: "Hendrik Casimir's Colloidal Clues",
    summary: "How milk, paint, and colloid science led to the realization of quantum vacuum force.",
    content: "Hendrik Casimir was actually investigating why solutions of paint and colloidal particle suspensions became unstable at large distances. His calculations with Theo Overbeek suggested that electromagnetic retardation was affecting the forces. To simplify the math, Casimir removed the atoms entirely, leaving behind just the conducting boundaries, which led directly to his plate-attraction equation."
  },

  // PROPULSION & THRUSTERS (41 - 60)
  {
    id: 41,
    category: 'Propulsion',
    title: "Quantum Vacuum Thruster",
    summary: "The hypothetical spacecraft drive using the vacuum as reaction mass.",
    content: "A Quantum Vacuum Thruster (or 'Q-thruster') is a hypothetical electric propulsion device meant to generate engine thrust by interacting with and pushing off the virtual particles of the quantum vacuum. In standard rocket science, an engine must eject a high-velocity propellant (exhaust) to conserve momentum. Q-thrusters propose that the quantum ocean can act as the static medium, but mainstream physicists note that virtual particles cannot transfer net momentum without violating basic conservation of momentum laws."
  },
  {
    id: 42,
    category: 'Propulsion',
    title: "Alcubierre Warp Drive",
    summary: "The spacetime warp requiring massive negative vacuum energy density.",
    equations: "ds² = -c²dt² + [dx - v_s(t)f(r_s)dt]² + dy² + dz²",
    content: "In 1994, Miguel Alcubierre discovered a mathematical solution to Einstein's field equations that allows superluminal travel by contracting space in front of a ship and expanding space behind it. However, to construct and stabilize this 'warp bubble,' the system requires a massive ring of negative energy density. The only known physical source of negative energy density is localized Casimir-like vacuum configurations, but the sheer scale of negative mass needed exceeds classical cosmological parameters."
  },
  {
    id: 43,
    category: 'Propulsion',
    title: "The Woodward Effect",
    summary: "Mach effect thrusters proposing transient mass shifts in piezoelectric stacks.",
    content: "Proposed by James Woodward in 1990, the Woodward Effect asserts that during transient acceleration of an object experiencing electrical power shifts, its internal mass experiencing inertia fluctuates. He proposes that piezoelectric capacitors can be cycled in a coordinated frequency to generate directional thrust. While experimental test devices exist, independent peer-reviewed tests suggest that measured micro-newton forces are thermal or electromagnetic noise from wiring."
  },
  {
    id: 44,
    category: 'Propulsion',
    title: "EmDrive (RF Cavity Thruster)",
    summary: "An asymmetric microwave cavity that claimed propellantless thrust.",
    realityCheck: "The EmDrive violates conservation of momentum. High-precision vacuum tests conducted by Germany's Dresden University of Technology in 2021 proved that the measured thrust was actually magnetic interference from thermal expansion bending the cables.",
    content: "Invented by Roger Shawyer, the EmDrive is a closed, tapered, asymmetric copper cone. He claimed that bouncing microwaves inside the cone generates unbalanced radiation pressure on the end plates, yielding real thrust without emitting propellant. This overthrew classical physics, prompting tests by NASA's Eagleworks. However, precise replication studies in 2021 proved the 'thrust' disappears when magnetic fields and thermal expansion are insulated."
  },
  {
    id: 45,
    category: 'Propulsion',
    title: "Casimir Cavity Propulsion",
    summary: "Hypothetical engineering of negative pressure fields within micro-plates.",
    content: "This concept proposes stacking billions of micro-sized lithographed Casimir plates to exclude ZPE modes asymmetrical along a spaceship's axis, hoping to translate the differential pressure into directional thrust. While highly creative, actual physical Casimir forces act purely internally inside the plates; they cannot pull or push the vehicle's collective center of mass externally without violating basic Newtonian equations."
  },
  {
    id: 46,
    category: 'Propulsion',
    title: "Dynamic Casimir Effect Photons",
    summary: "The real generation of physical photons from vaccum by rapidly moving mirrors.",
    content: "If you accelerate a mirror through the electromagnetic vacuum at a speed close to the speed of light, virtual photons in the vacuum split, leaving behind real, measurable physical photons. This was successfully demonstrated in a laboratory in 2011 using superconducting circuits (SQUIDs) to simulate ultra-rapid plate motion, proving that static vacuum energy can be converted into real radiating light if external mechanical energy is provided."
  },
  {
    id: 47,
    category: 'Propulsion',
    title: "Hawking Radiation",
    summary: "Vacuum fluctuations at the event horizon of a black hole.",
    equations: "T_H = ℏc³ / (8π G M k_B)",
    content: "First proposed by Stephen Hawking, this effect occurs at the event horizon of a black hole. When virtual particle-antiparticle pairs are spawned near the horizon, one particle falls into the black hole while the other escapes as real Hawking radiation. This steals a tiny fraction of the black hole's mass, eventually causing the black hole to evaporate and establishing a profound link between gravitational thermodynamics and quantum zero-point fields."
  },
  {
    id: 48,
    category: 'Propulsion',
    title: "Dark Energy & Cosmological Constant",
    summary: "The vacuum energy driving the accelerated expansion of the entire universe.",
    equations: "G_μν + Λg_μν = 8πG/c⁴ · T_μν",
    content: "Observation of distant supernovae proves that the expansion of our universe is accelerating. The mysterious force driving this is called Dark Energy, which is mathematically represented in Einstein's equations as the Cosmological Constant (Lambda). The prime physical candidate for Dark Energy is the zero-point energy of the universal vacuum, though estimating its exact density remains the most unresolved math problem in physics."
  },
  {
    id: 49,
    category: 'Propulsion',
    title: "Quintessence",
    summary: "The alternative hypothesis of a dynamic, evolving cosmic field.",
    content: "While the Cosmological Constant represents a completely flat, static vacuum energy density, Quintessence is a hypothetical fourth state of matter modeled as a dynamic scalar field that evolves over cosmological epochs. It represents an alternative explanation for dark vacuum expansion."
  },
  {
    id: 50,
    category: 'Propulsion',
    title: "Polarizable Vacuum by Hal Puthoff",
    summary: "An alternative view of general relativity using vacuum dielectric constants.",
    content: "Harold Puthoff proposed the Polarizable Vacuum (PV) framework as an engineering representation of general relativity. He active-models gravitational fields as changes in the permittivity (ε) and permeability (μ) of the local quantum vacuum. Under this view, warp drives and gravity control are framed as polarizability adjustments, though mainstream astrophysics relies on Einstein's spacetime geometry instead."
  },
  {
    id: 51,
    category: 'Propulsion',
    title: "Quantum Pressure Engines",
    summary: "The limits of extracting physical mechanical leverage from Casimir states.",
    content: "A Casimir engine attempts to create a piston cycle where the gap between micro-plates is adjusted dynamically. While the force is incredibly real, the energy required to pull the plates apart is identical to or slightly greater than the work generated as they snap shut (due to stiction and friction), ensuring it complies with the First Law of Thermodynamics."
  },
  {
    id: 52,
    category: 'Propulsion',
    title: "Bussard Interstellar Ramjet",
    summary: "A starship that scoops cosmic hydrogen to fuel its reactor.",
    content: "While a classical Ramjet gathers real interplanetary atomic hydrogen, some speculative physics writers have explored if a 'vacuum scoop' could harvest virtual particles. However, because virtual particles are short-lived fluctuations that immediately self-annihilate, they cannot be scooped or harvested as thermonuclear propellants."
  },
  {
    id: 53,
    category: 'Propulsion',
    title: "Mach-Lorentz Thrusters",
    summary: "Electro-gravitational propulsion relying on accelerating capacitive charge.",
    content: "Speculative electric thrusters that attempt to couple electromagnetic stresses to the vacuum's local space density. This research investigated if accelerating electric vectors could induce micro-gravity distortions, though modern research has failed to establish any such translation under standard quantum field conditions."
  },
  {
    id: 54,
    category: 'Propulsion',
    title: "Zero-Point Sails",
    summary: "speculative spaceships reflecting quantum waves to coast over cosmic distances.",
    content: "Just as a solar sail uses radiation pressure from sunlight, a ZPE sail proposes to reflect the background zero-point spectrum. However, because the zero-point field is completely isotropic (meaning it pushes equally from all directions) and cannot be reflected by any standard physical mirror without absorbing energy, a passive zero-point sail experiences a net force of zero."
  },
  {
    id: 55,
    category: 'Propulsion',
    title: "Quantum Entangled Propulsion",
    summary: "Speculative communication and thrust using entangled states.",
    content: "This concept models using quantum entanglement to transmit force or information across cosmic distances without delay. However, quantum entanglement does not allow the transfer of actual information or mechanical work without a classical, sub-light subchannel, preventing any propellantless engine designs."
  },
  {
    id: 56,
    category: 'Propulsion',
    title: "Vacuum Drag Coefficient",
    summary: "The subtle dissipative friction felt by objects moving through relativistic fields.",
    content: "A rotating nanoparticle or plate moving at extreme velocities through empty space will experience a slight, dissipative physical drag caused by interaction with zero-point electromagnetic waves. This is a real, high-interest research topic in nanophotonics."
  },
  {
    id: 57,
    category: 'Propulsion',
    title: "Metric Engineering",
    summary: "The concept of manipulating local physical constants around a vehicle.",
    content: "Popularized in science fiction and speculative research, Metric Engineering refers to modifying the local gravity vector, permittivity, or speed of light by perturbing the quantum vacuum. Current field theories suggest this requires mass densities matching neutron stars to perform."
  },
  {
    id: 58,
    category: 'Propulsion',
    title: "Casimir Force Levitation",
    summary: "Using specific plate geometries and fluids to create repulsive levitation.",
    content: "While Casimir forces are typically attractive, placing conducting plates around specific liquid dielectrics (like Teflon and gold separated by ethanol) can reverse the mode cancellation, generating a real, repulsive Casimir force. This has been successfully engineered in nanotech to levitate microscopic components, preventing sticking."
  },
  {
    id: 59,
    category: 'Propulsion',
    title: "Space-Time Metric Warping",
    summary: "How background zero-point states interact with global gravitational vectors.",
    content: "This research checks if local vacuum configurations contribute to general gravitational warp fields. Because any energy contains mass-equivalence under General Relativity (E=mc²), the localized vacuum states contribute to the stress-energy tensor, though in quantities far too small to influence interstellar travel."
  },
  {
    id: 60,
    category: 'Propulsion',
    title: "The EmDrive Eagleworks Replication",
    summary: "NASA's multi-year replication and the resulting diagnostic errors.",
    content: "NASA's Eagleworks laboratory ran multiple tests on asymmetric RF thruster cones. Early trials showed a tentative micro-force, causing a media sensation. However, later diagnostic tests with highly shielded vacuum chambers tracked the force to a residual magnetic interaction between the copper thruster stack and Earth's orbit."
  },

  // MYTHS & PSEUDOSCIENCE (61 - 80)
  {
    id: 61,
    category: 'Myths',
    title: "Zero-Point Energy Wands",
    summary: "The notorious Amega Wand and scalar energy pendants sold to consumers.",
    isPseudoscience: true,
    realityCheck: "ZPE wands contain simple volcanic ash, quartz, or cheap magnets. They have zero interaction with quantum states and are classified as pure consumer health scams.",
    content: "In the late 2000s, companies like Amega Global began selling metal cylinders called 'ZPE Wands'. Marketers claimed these wands were 'vacuum-ionized' in liquid nitrogen for months, enabling them to capture zero-point energy to heal pain and energize water. Lab testing proved these cylinders are simply hollow steel pipes filled with ground minerals, emitting mild, completely non-quantum infrared heat or, in some dangerous cases, low-grade radioactive thorium particles."
  },
  {
    id: 62,
    category: 'Myths',
    title: "Overunity Generators",
    summary: "speculative machines claiming to export more electrical work than they consume.",
    isPseudoscience: true,
    realityCheck: "The First Law of Thermodynamics strictly states energy cannot be created or destroyed. Overunity machines always have hidden batteries, external wiring, or measurement errors.",
    content: "Overunity generators are devices designed to produce more energy than they take in, often claiming to tap into the quantum vacuum as their fuel. These claims rely on faulty measurements of electrical phase shifts (misinterpreting reactive power as real power). Tapping the vacuum for free work is thermodynamically impossible; since the vacuum is the universal ground state, there is no lower energy sink to drop the energy into."
  },
  {
    id: 63,
    category: 'Myths',
    title: "Motionless Electromagnetic Generator",
    summary: "The MEG patent claiming to harness vacuum flux via magnetic cores.",
    isPseudoscience: true,
    realityCheck: "The MEG claims to tap ZPE using magnetic fields, but standard engineering analysis proves the device is simply a transformer with high leakage inductance.",
    content: "Patented by Tom Bearden, the Motionless Electromagnetic Generator (MEG) claims to generate power by cycling magnetic flux in a nanocrystalline core without moving parts, purportedly pulling energy directly from the vacuum. Upon independent test replication, the MEG behaves exactly like a standard passive transformer, suffering from high heat loss and requiring external grid input to operate at all."
  },
  {
    id: 64,
    category: 'Myths',
    title: "Orgone Accumulators",
    summary: "Wilhelm Reich's boxes claiming to harvest a structural life energy.",
    isPseudoscience: true,
    realityCheck: "Orgone energy is a completely discredited biological theory. Wilhelm Reich was prosecuted by the FDA in 1954 for selling fraudulent medical boxes.",
    content: "In the 1930s, psychoanalyst Wilhelm Reich claimed to discover a primordial cosmic life energy called 'Orgone.' He built wood and sheet-metal cabins he claimed could accumulate this background energy, which modern online blogs often equate with Zero-Point Energy. Multiple scientific studies proved the boxes are simple thermal insulators, and the FDA ordered the destruction of his materials for health fraud."
  },
  {
    id: 65,
    category: 'Myths',
    title: "Tesla's Wardenclyffe Power Myths",
    summary: "The claim that Nikola Tesla tapped the vacuum at his famous Long Island tower.",
    isPseudoscience: true,
    realityCheck: "Tesla was trying to transmit real generator power wirelessly through the ionosphere; he never claimed to tap zero-point energy or generate power from empty space.",
    content: "Speculative internet articles claim Nikola Tesla tapped unlimited zero-point energy at his massive Wardenclyffe Tower in Shoreham, New York. In reality, Tesla's schematics show he was constructing a wireless telegraphy and high-voltage power transmitter meant to pump electrical energy from steam boilers directly into the earth and ionosphere. While a visionary electrical engineer, he was fully bound by classical thermodynamics."
  },
  {
    id: 66,
    category: 'Myths',
    title: "Viktor Schauberger Water Vortices",
    summary: "The implosion engine and water vortex levitation claims.",
    isPseudoscience: true,
    realityCheck: "Schauberger's designs are interesting fluid dynamic experiments, but do not challenge the laws of thermodynamics or tap quantum forces.",
    content: "Austrian forester Viktor Schauberger proposed that swirling vortex flows of water ('implosion') could create suction forces capable of levitation and propulsion. Speculators claim his levitating copper plates tapped vacuum parameters. Modern hydrodynamic equations show his ideas, while creative in biological aesthetics, obey standard fluid viscosity and air movement limitations."
  },
  {
    id: 67,
    category: 'Myths',
    title: "LENR / Cold Fusion",
    summary: "Low-Energy Nuclear Reactions claiming clean room-temperature energy.",
    isPseudoscience: true,
    realityCheck: "Despite years of investigation, cold fusion has failed to produce repeatable anomalous heat under independent scientific control conditions.",
    content: "In 1989, Martin Fleischmann and Stanley Pons announced they had achieved nuclear fusion at room temperature using a simple palladium electrode cell. Multiple laboratories tried and failed to replicate their results. While proponents still search for a vacuum-mediated lattice mechanism, mainstream academic consensus labels LENR as a classic failure of experimental controls and signal noise."
  },
  {
    id: 68,
    category: 'Myths',
    title: "Perpetual Motion of the Second Kind",
    summary: "Extracting work from a single thermal reservoir violating entropy.",
    isPseudoscience: true,
    realityCheck: "Any cycle attempting to convert 100% of heat into work without a cold reservoir violates the Second Law of Thermodynamics.",
    content: "This classic class of perpetual motion machine attempts to convert heat continuously from a single thermal reservoir into work, with no cooler body. Many ZPE fuel cell claims are fundamentally Perpetual Motion machines of the Second Kind, as they try to extract work from a system already in absolute thermal equilibrium."
  },
  {
    id: 69,
    category: 'Myths',
    title: "Bedini SG Motors",
    summary: "The pulsed magnetic motor wheel claiming overunity radiant battery charging.",
    isPseudoscience: true,
    realityCheck: "The Bedini wheel utilizes high-voltage back-EMF spikes from inductive coils to charge a battery. The total energy output is always less than the battery input.",
    content: "Created by John Bedini, this motor features a bicycle wheel with magnets spinning past electro-magnetic coils. He claimed that the 'radiant energy' spike captured during primary circuit shutoff pulls energy from the surrounding vacuum space, charging a secondary battery with overunity efficiency. In reality, the back-EMF is fully accounted for by classical electromagnetism; the battery charging represents high-efficiency dissipation, not vacuum extraction."
  },
  {
    id: 70,
    category: 'Myths',
    title: "Searl Effect Generator (SEG)",
    summary: "A concentric ring generator claiming gravity shielding and free power.",
    isPseudoscience: true,
    realityCheck: "No working SEG has ever been demonstrated, independent testing has shown zero magnetic anomalies, and the mathematical claims violate conservation of mass.",
    content: "John Searl claimed that a series of magnet-spinning segmented rollers rotating around nested copper rings would trigger runaway high-voltage ionization, leading to a self-sustaining electric power source that generates localized gravity shields. Despite decades of fundraising, Searl failed to demonstrate any working device in a controlled scientific laboratory."
  },
  {
    id: 71,
    category: 'Myths',
    title: "Papp Noble Gas Engine",
    summary: "An explosive piston engine claiming to run purely on inert gases.",
    isPseudoscience: true,
    realityCheck: "Josef Papp's engine used hidden explosive chemicals to drive the pistons, which was discovered during a fatal demonstration in 1968.",
    content: "Invented by Josef Papp in the 1960s, this engine featured a sealed chamber filled with noble gases (helium, neon, argon) that exploded under spark ignition to drive pistons. He claimed the spark ignited a 'nuclear-vacuum expansion reaction'. During a public trial, the container exploded, killing an observer; subsequent forensic analysis revealed hidden chemical propellants in the piston housing."
  },
  {
    id: 72,
    category: 'Myths',
    title: "Steorn Orbo Machine",
    summary: "An Irish engineering firm that claimed magnetic field overunity.",
    isPseudoscience: true,
    realityCheck: "The London Royal Institution tested the Orbo in 2008 and found that the machine quickly ground to a halt due to friction. It was declared a standard mechanical failure.",
    content: "In 2006, Irish company Steorn published a full-page advertisement in The Economist, claiming to have built a magnetic motor called the 'Orbo' that produces continuous mechanical power with no external fuel. They promised a public jury test, which repeatedly failed due to axis friction. The company went bankrupt in 2016 after releasing a useless 'O-Cube' charger."
  },
  {
    id: 73,
    category: 'Myths',
    title: "Dennis Lee Magnetic Generators",
    summary: "A famous financial scam involving magnetic overunity home power packs.",
    isPseudoscience: true,
    realityCheck: "Dennis Lee was repeatedly arrested for wire fraud and consumer deception. He was banned from selling alternative energy appliances in multiple US states.",
    content: "In the 1990s, promoter Dennis Lee toured the United States holding energetic public seminars claiming he had developed magnetic engines that could unplug a home completely. He sold high-priced dealerships to thousands of consumers. In reality, his machines were rudimentary low-efficiency induction rotors constructed to deceive non-technical investors."
  },
  {
    id: 74,
    category: 'Myths',
    title: "Tom Bearden's Scalar Electromagnetics",
    summary: "A sprawling pseudoscience theory claiming secret Soviet vacuum weapons.",
    isPseudoscience: true,
    realityCheck: "Scalar electromagnetics is based on amateur misinterpretations of Maxwell's equations and has zero standing in modern field theory.",
    content: "Tom Bearden wrote extensively that conventional electromagnetic equations were altered by the early scientific community to hide secret 'scalar waves.' He claimed these scalar waves could extract infinite zero-point energy and create long-range tectonic weapon grids. Modern physicists dismiss his writings as a complex array of scientific buzzwords with no mathematical coherence."
  },
  {
    id: 75,
    category: 'Myths',
    title: "Bruce DePalma N-Machine",
    summary: "A rotating magnetized copper gyroscope claiming anomalous voltage.",
    isPseudoscience: true,
    realityCheck: "The N-Machine's voltage is fully explained by Faraday's law of homopolar induction. The drag scales perfectly with the electric load, preventing any overunity.",
    content: "The N-Machine was a homopolar generator featuring a heavy magnet-spinning copper disc. DePalma claimed that rotating the magnet with the disc bypassed standard back-torque reactions, extracting zero-point energy directly from spacetime. Tests conducted by third-party electrical engineers proved that homopolar induction is a fully classical physical phenomenon that obeys conservation of momentum."
  },
  {
    id: 76,
    category: 'Myths',
    title: "Keely Motor Company",
    summary: "The 19th-century grandfather of all vacuum-energy investment scams.",
    isPseudoscience: true,
    realityCheck: "After John Keely's death in 1898, investigators discovered secret compressed air pipes hidden inside his laboratory floors and walls.",
    content: "John Keely claimed to have built a 'Vibratory Field engine' that used acoustic vibrations of tuning forks to disintegrate water molecules, tapping an 'inter-etheric cosmic force.' He raised millions of dollars from wealthy Philadelphia investors. Upon his death, a search of his lab revealed a massive three-ton steel compressed-air tank hidden in the basement, used to feed the engine through hollow structural floorboards."
  },
  {
    id: 77,
    category: 'Myths',
    title: "Scalar Energy Pendants",
    summary: "Cheap ceramic necklaces claiming to emit quantum shielding fields.",
    isPseudoscience: true,
    realityCheck: "Nuclear safety agencies have issued warnings on scalar pendants, as they contain radioactive thorium and uranium, which emit hazardous ionizing radiation.",
    content: "Marketed to protect against 5G and EMF radiation, 'Scalar Energy Pendants' claim to emit a static quantum resonance field. Extensive laboratory tests show no shielding effects. Alarmingly, radioactive assays show their manufacturers mix volcanic thorium ash into the ceramic clay to generate measurable readings on Geiger counters, exposing consumers to chronic radiation hazards."
  },
  {
    id: 78,
    category: 'Myths',
    title: "Tachyon Energy Chambers",
    summary: "speculative clinics claiming to heal DNA using faster-than-light particles.",
    isPseudoscience: true,
    realityCheck: "Tachyons are purely hypothetical mathematical artifacts of relativistic equations; they have never been observed to exist in nature.",
    content: "speculative wellness websites sell access to 'Tachyon Chambers,' claiming they are aligned with zero-point fields to capture faster-than-light particles that heal chronic disease. Because tachyons have never been proven to exist, and empty space contains no anomalous medical particles, these centers are categorized as pure medical scams."
  },
  {
    id: 79,
    category: 'Myths',
    title: "Stanley Meyer's Water Fuel Cell",
    summary: "The water-powered buggy and the claim of cracking molecules for free.",
    isPseudoscience: true,
    realityCheck: "An Ohio court found Stanley Meyer guilty of gross securities fraud in 1996. His cell was a standard steam-generating electrolysis cell.",
    content: "Stanley Meyer claimed he could run a dune buggy using water as fuel. He asserted that a resonant circuit tap cracked water into hydrogen and oxygen with far less energy than conventional electrolysis, citing ZPE triggers. Independent testing demonstrated his buggy was standard low-efficiency gas combustion, and a court ordered him to return funds to investors."
  },
  {
    id: 80,
    category: 'Myths',
    title: "Magnet-Only Motor Scams",
    summary: "Machines claiming perpetuity by placing permanent magnets in static rings.",
    isPseudoscience: true,
    realityCheck: "Permanent magnets have static conservative force fields. You cannot extract continuous rotational work from a static conservative field.",
    content: "Many internet videos demonstrate 'overunity magnetic motors' featuring permanent magnets positioned in a ring to rotate a central axle without power. In these videos, creators use hidden batteries below the table or blow air on the rotor. Static magnetic fields act like simple mechanical springs; they can store energy briefly, but cannot create continuous energy."
  },

  // EXPERIMENTS (81 - 100)
  {
    id: 81,
    category: 'Experiments',
    title: "Euler-Heisenberg Lagrangian",
    summary: "The mathematical prediction that photons can bounce off other photons.",
    equations: "L = L_Maxwell + L_EH",
    content: "Derived in 1936 by Werner Heisenberg and Hans Heinrich Euler, this formula describes non-linear electrodynamics in the vacuum. It predicts that light can interact with light through the exchange of virtual electron-positron loops in the vacuum. This is a crucial foundation for predicting high-energy laser scattering experiments."
  },
  {
    id: 82,
    category: 'Experiments',
    title: "The Schwinger Limit",
    summary: "The extreme electric field strength that tears the virtual vacuum apart.",
    equations: "E_s = m_e² c³ / (e ℏ)",
    content: "This limit defines the critical electric field strength (approximately 1.3 x 10^18 Volts/meter) at which the vacuum ceases to be linear. At this strength, the electrical field will spontaneously tear virtual electron-positron pairs out of the vacuum, converting deep vacuum energy directly into physical matter and antimatter."
  },
  {
    id: 83,
    category: 'Experiments',
    title: "Atomic Force Microscopy",
    summary: "How atomic tips must calculate vacuum forces to scan surfaces.",
    content: "Atomic Force Microscopes (AFM) map surfaces at the sub-nanometer scale. As the ultrasharp silicon tip approaches a material, it experiences attractive Van der Waals and Casimir forces. Engineers must carefully program the feedback systems to prevent this vacuum attraction from snapping the tip onto the surface ('stiction')."
  },
  {
    id: 84,
    category: 'Experiments',
    title: "Quantum Electro-Dynamics",
    summary: "The most precise and verified theory in human science history.",
    content: "QED describes how light and matter interact relativistic-quantumly. It includes vacuum effects with pristine accuracy. Calculated properties (such as the magnetic anomaly of the electron) match experimental measurements to 12 decimal places, proving that the calculated vacuum corrections are absolutely correct."
  },
  {
    id: 85,
    category: 'Experiments',
    title: "Non-Linear Optics in Vacuum",
    summary: "Investigating how laser beams refract through energized fields.",
    content: "Modern experiments use high-power lasers and optical fibers to check if light beams experience tiny phase shifts when aligning. This research confirms that intense electromagnetic streams distort the surrounding vacuum's dielectric indices, verifying the core mathematical claims of QED."
  },
  {
    id: 86,
    category: 'Experiments',
    title: "Optical Traps and Tweezers",
    summary: "Using focused lasers and vacuum parameters to levitate nanoparticles.",
    content: "Arthur Ashkin received the Nobel Prize for inventing Optical Tweezers. By utilizing the radiation pressure gradient of a focused laser, scientists trap and manipulate tiny spheres. These traps are used in physics laboratories to isolate and measure micro-Casimir forces with incredible accuracy."
  },
  {
    id: 87,
    category: 'Experiments',
    title: "Polarizability Tensor",
    summary: "The mathematical formula mapping how an atom responds to vacuum fluctuations.",
    content: "The polarizability tensor determines how easily an atom's electron shell distorts in response to external electric vectors. It is a vital calculation in Casimir physics, showing how atoms couple with the zero-point electromagnetic modes in micro-cavities."
  },
  {
    id: 88,
    category: 'Experiments',
    title: "Surface Plasmon Polaritons",
    summary: "How surface electron waves enhance localized Casimir draw.",
    content: "These are electromagnetic waves propagating along the interface of a metal and a dielectric. In nanotech, engineering the plasmonic resonance of gold and silver plates allows researchers to dynamically alter the Casimir force at specific wavelengths, opening up avenues for micro-machinery."
  },
  {
    id: 89,
    category: 'Experiments',
    title: "MEMS Stiction",
    summary: "The engineering crisis where micro-gears fuse together due to ZPE forces.",
    content: "In Micro-Electromechanical Systems (MEMS), such as airbag sensors and digital mirror chips, structural silicon components are manufactured with tiny sub-micron gaps. At these scales, the Casimir and Van der Waals forces become so strong they pull the moving components together, fusing them permanently. This 'stiction' is the primary physical bottleneck preventing the fabrication of smaller micro-machineries."
  },
  {
    id: 90,
    category: 'Experiments',
    title: "Nano-Fluidics",
    summary: "How fluids flow through channels shaped by vacuum boundaries.",
    content: "When fluids are pumped through channels only a few nanometers wide, their viscosity and shear rates are altered. These boundaries isolate distinct vacuum modes, altering the interaction forces between fluid molecules and channel walls. This is used in ultra-filtration and desalination chip research."
  },
  {
    id: 91,
    category: 'Experiments',
    title: "Van der Waals Dispersion Force",
    summary: "The atomic attractive forces acting as precursors to Casimir equations.",
    content: "These are attractive, short-range electrostatic forces between neutral atoms. Within sub-nanometer parameters, Van der Waals interactions dominate. As the distance scales up past 10 nanometers, electromagnetic propagation delay causes them to transition into retardation-limited Casimir forces."
  },
  {
    id: 92,
    category: 'Experiments',
    title: "Casimir Torque",
    summary: "The twisting force generated by aligning birefringent crystal plates.",
    content: "If two parallel plates are made from anisotropic materials (which refract light differently along different directions), the excluded zero-point modes vary as the plates are rotated. This generates a minute twisting force (Casimir Torque) that attempts to align the crystal axes of the plates, demonstrated experimentally in 2018."
  },
  {
    id: 93,
    category: 'Experiments',
    title: "Repulsive Casimir Metamaterials",
    summary: "Altering materials to push micro-components apart instead of drawing them.",
    content: "By fabricating advanced surface patterns with negative refractive index materials, physicists predict they can make empty vacuum space generate a repulsive Casimir force without requiring intermediate fluids. This represents a holy grail for building frictionless nanomachinery."
  },
  {
    id: 94,
    category: 'Experiments',
    title: "Negative Refractive Index Materials",
    summary: "Engineering light to bend backward inside synthetic grids.",
    content: "These metamaterials are engineered to have negative permittivity and negative permeability at specific frequencies. Bending light backward allows scientists to construct perfect flat lenses, and is actively studied to reverse the electrostatic attractive forces of the Casimir vacuum."
  },
  {
    id: 95,
    category: 'Experiments',
    title: "High-Q Microcavities",
    summary: "Confinement systems designed to restrict allowed vacuum wavelengths.",
    content: "These are high-reflectivity cavity structures that trap light for thousands of bounces. By restricting the boundary conditions, they exclude specific vacuum modes, permitting researchers to observe enhanced light-matter interactions and spontaneous decay suppression."
  },
  {
    id: 96,
    category: 'Experiments',
    title: "Casimir Friction",
    summary: "The subtle sliding friction felt when two clean surfaces slide without touching.",
    content: "When two perfectly flat, neutral plates are positioned nanometers apart and slid past each other in a vacuum without touching, they experience a minute sliding resistance. This occurs because virtual dipoles in the plates couple and lag, creating a non-contact drag force."
  },
  {
    id: 97,
    category: 'Experiments',
    title: "Superconductors as Casimir plates",
    summary: "Checking if zero-resistance states screen zero-point energy fields.",
    content: "This research field tests if transitioning a plate into a superconducting state alters the Casimir force. Because cooper-pair states screen electric fields differently, cooling superconductors down can lead to tiny adjustments in observed plate-attraction."
  },
  {
    id: 98,
    category: 'Experiments',
    title: "Liquid Helium Thin Films",
    summary: "Using liquid helium to observe macroscopic quantum thinning effects.",
    content: "Liquid Helium at 2 Kelvin climbs the walls of its container, forming a thin film. The exact thickness of this film is determined by the balance of gravity and the Casimir-force of the underlying solid wall, which pushes the liquid helium molecules, letting scientists observe quantum effects with the naked eye."
  },
  {
    id: 99,
    category: 'Experiments',
    title: "Squeezed States of Light",
    summary: "Manipulating photons to push vacuum noise into unneeded vectors.",
    content: "Scientists cannot eliminate the baseline zero-point noise of light due to Heisenberg's principle. However, they can use non-linear crystals to 'squeeze' the noise. This compresses the uncertainty in phase while expanding it in amplitude, allowing instruments like LIGO to detect faint gravitational waves."
  },
  {
    id: 100,
    category: 'Experiments',
    title: "Graphene Electromagnetic Shielding",
    summary: "Checking if single-atom carbon sheets can isolate quantum vacuum waves.",
    content: "This final experimental frontier checks if graphene sheets can screen out zero-point fluctuations. A single layer of graphene is highly transparent to light but incredibly conductive to charges. Tuning graphene allows researchers to block some vacuum mode configurations, opening up options for adjustable Casimir valves."
  }
];

const CATEGORY_IMAGE_MAP: Record<string, { url: string; q: string }> = {
  Foundations: {
    url: 'https://picsum.photos/seed/quantum-foundations/800/450',
    q: 'Abstract conceptualization of quantum vacuum energy particles and wave fluctuations.'
  },
  History: {
    url: 'https://picsum.photos/seed/physics-history/800/450',
    q: 'Historical experimental physics apparatus used to measure thermodynamic variables.'
  },
  Propulsion: {
    url: 'https://picsum.photos/seed/space-warp-propulsion/800/450',
    q: 'Speculative conceptual model of deep-space propellantless warp propulsion mechanics.'
  },
  Myths: {
    url: 'https://picsum.photos/seed/energy-pseudoscience-debunk/800/450',
    q: 'Deconstructive whiteboard detailing the mathematical boundaries of thermodynamic laws.'
  },
  Experiments: {
    url: 'https://picsum.photos/seed/laboratory-casimir-experiment/800/450',
    q: 'Precision laser calibration bench inside a vacuum electrodynamics chamber.'
  }
};

export default function ScienceArchive() {
  const { theme, themeClass, accentClass, isMounted } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  // Navigation / Search state
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState<'All' | 'Foundations' | 'History' | 'Propulsion' | 'Myths' | 'Experiments'>('All');
  const [selectedArticleId, setSelectedArticleId] = React.useState<number>(1);
  const [bookmarkedIds, setBookmarkedIds] = React.useState<number[]>([]);

  // Filter & Search processing
  const filteredArticles = React.useMemo(() => {
    return MASTER_ARTICLES.filter((art) => {
      const matchesCategory = activeCategory === 'All' || art.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  // Read current active article
  const currentArticle = React.useMemo(() => {
    const found = MASTER_ARTICLES.find(a => a.id === selectedArticleId);
    if (found && filteredArticles.some(a => a.id === selectedArticleId)) {
      return found;
    }
    return filteredArticles[0] || MASTER_ARTICLES[0];
  }, [selectedArticleId, filteredArticles]);

  // Toggle bookmark / saved status
  const handleToggleBookmark = (id: number) => {
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(bId => bId !== id) : [...prev, id]
    );
  };

  const activeAccentColor = isMounted ? accentClass.primary : '#4FD1C5';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': 'https://izpe.com/',
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': 'Quantum Field Archive',
        'item': 'https://izpe.com/archive',
      },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `https://izpe.com/archive#chapter-${currentArticle?.id || 1}`,
    'headline': `Chapter ${currentArticle?.id || 1}: ${currentArticle?.title || ''}`,
    'description': currentArticle?.summary || '',
    'articleBody': currentArticle?.content || '',
    'category': currentArticle?.category || 'Foundations',
    'publisher': {
      '@type': 'Organization',
      'name': 'IZPE Science Outreach'
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div 
        id="science-archive-container" 
        className={`relative w-full min-h-screen transition-colors duration-300 ${
          isMounted ? themeClass.bg : 'bg-[#FAF7F2]'
        } ${isMounted ? themeClass.textPrimary : 'text-[#1C1613]'}`}
      >
      <AmbientBackground seed="quantum-archive" opacityDark={0.08} opacityLight={0.03} />
      {/* Background Starfield and blur effects */}
      <div id="starfield-overlay" className="absolute inset-0 pointer-events-none z-0">
        <div 
          className="absolute inset-0 transition-opacity duration-300 opacity-[0.1]"
          style={{
            backgroundImage: theme === 'light' 
              ? 'radial-gradient(ellipse at center, #0F172A 1.2px, transparent 1.2px)'
              : 'radial-gradient(ellipse at center, #ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div 
          className="absolute top-1/4 right-1/4 w-[280px] h-[280px] rounded-full blur-[110px] opacity-10 transition-all duration-500" 
          style={{ backgroundColor: activeAccentColor }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 z-10 flex flex-col gap-8">
        
        {/* Page Title Header block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-6 border-slate-200 dark:border-white/[0.06]">
          <div>
            <Link 
              href="/"
              className={`inline-flex items-center gap-1 text-xs font-mono mb-2 uppercase tracking-wide opacity-70 hover:opacity-100 transition-opacity ${
                isMounted ? themeClass.textMuted : 'text-[#504A45]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to home</span>
            </Link>
            <h1 className={`text-3xl sm:text-4xl font-sans font-bold tracking-tight mb-1 flex items-center gap-2.5 ${
              isMounted ? themeClass.textPrimary : 'text-[#1C1613]'
            }`}>
              <div className="w-8 h-8 text-[#4FD1C5] shrink-0">
                <ZpeLogo className="w-full h-full" />
              </div>
              <span>Quantum Field Archive</span>
            </h1>
            <p className={`text-xs sm:text-sm mt-1 max-w-2xl font-sans leading-relaxed ${
              isMounted ? themeClass.textMuted : 'text-slate-500'
            }`}>
              Explore our master library of exactly <span className={`font-semibold ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>100 educational chapters</span> tracking the historical timeline, fundamental science, speculative propulsion claims, and clinical pseudoscience debunks surrounding Zero-Point Energy.
            </p>
          </div>

          {/* Saved bookmarks tracking indicator */}
          {bookmarkedIds.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-dashed border-red-400/30 bg-red-500/5 text-red-500 text-xs font-mono">
              <Bookmark className="w-3.5 h-3.5 fill-current" />
              <span>{bookmarkedIds.length} CHAPTER{bookmarkedIds.length > 1 ? 'S' : ''} SAVED</span>
              <button 
                onClick={() => setBookmarkedIds([])}
                className="underline pl-1 opacity-80 hover:opacity-100 cursor-pointer"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Dashboard Frame Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT INDEX PANE (Spans 5 on large screens): Search, filters, listing */}
          <div className="lg:col-span-5 flex flex-col gap-4 w-full">
            
            {/* Search inputs */}
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
              <input
                type="text"
                placeholder="Search across 100 quantum topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border focus:outline-none focus:ring-1 transition-all bg-black/5 dark:bg-white/[0.02] border-slate-300 dark:border-white/[0.08]"
                style={{
                  borderColor: searchQuery ? activeAccentColor : undefined,
                }}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono opacity-50 hover:opacity-100 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Category Chips */}
            <div className="flex flex-wrap gap-1.5 border-b pb-4 border-slate-200 dark:border-white/[0.04]">
              {['All', 'Foundations', 'History', 'Propulsion', 'Myths', 'Experiments'].map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat as any)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      isActive 
                        ? (theme === 'light' ? 'bg-slate-900 text-white' : 'bg-[#1a253e] text-[#4FD1C5] border border-white/5')
                        : 'bg-black/5 dark:bg-white/[0.03] text-slate-500 dark:text-[#E8EAF0]/50 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Listed Articles Column Viewport */}
            <div 
              className="flex flex-col gap-2 max-h-[500px] lg:max-h-[700px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-300"
              id="archive-articles-list"
            >
              {filteredArticles.length === 0 ? (
                <div className="text-center py-12 border border-dashed rounded-2xl border-slate-200 dark:border-white/[0.05]">
                  <AlertTriangle className="w-8 h-8 mx-auto stroke-amber-500 opacity-60 mb-3" />
                  <span className="text-xs font-mono uppercase tracking-wide opacity-60 block">No matching documents found</span>
                  <p className="text-xs text-slate-500 mt-1">Try resetting the search terms or change filters.</p>
                  <button
                    onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                    className="mt-4 px-4 py-1.5 text-xs font-mono bg-slate-100 dark:bg-white/[0.04] rounded-lg cursor-pointer"
                  >
                    Reset state
                  </button>
                </div>
              ) : (
                filteredArticles.map((art) => {
                  const isSelected = selectedArticleId === art.id;
                  const isSaved = bookmarkedIds.includes(art.id);
                  return (
                    <button
                      key={art.id}
                      onClick={() => setSelectedArticleId(art.id)}
                      className={`text-left p-4 rounded-xl border transition-all relative flex flex-col gap-1 cursor-pointer group ${
                        isSelected 
                          ? (theme === 'light' ? 'bg-[#EBF0FA] border-indigo-400' : 'bg-[#151D30]/90 border-indigo-400/40 shadow-inner')
                          : (theme === 'light' ? 'bg-white hover:bg-slate-50 border-slate-200' : 'bg-[#0A0D16]/60 hover:bg-white/[0.02] border-white/[0.05]')
                      }`}
                    >
                      {/* Top tag details */}
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-[#E8EAF0]/40">
                        <span className="flex items-center gap-1">
                          <Hash className="w-3 h-3 text-[#4FD1C5]" />
                          <span>{String(art.id).padStart(3, '0')}</span>
                          <span>•</span>
                          <span className="uppercase font-bold tracking-wider">{art.category}</span>
                        </span>
                        
                        {/* Saved star flag */}
                        {isSaved && (
                          <span className="text-red-400">
                            <Bookmark className="w-3 h-3 fill-current" />
                          </span>
                        )}
                      </div>

                      {/* Heading */}
                      <h3 className={`text-sm font-sans font-bold group-hover:text-indigo-400 transition-colors ${
                        isSelected ? 'text-indigo-500 dark:text-[#B794F6]' : ''
                      }`}>
                        {art.title}
                      </h3>

                      {/* Summary */}
                      <p className="text-xs opacity-65 leading-relaxed font-sans line-clamp-1">
                        {art.summary}
                      </p>

                      {/* Right direct arrow when hovering list */}
                      <span className="absolute right-3.5 bottom-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <ChevronRight className="w-4 h-4 text-[#4FD1C5]" />
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* List footer count details */}
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
              <span>ACTIVE INDEX SIZE: {filteredArticles.length} / 100</span>
              <button 
                onClick={() => setSelectedArticleId(Math.floor(Math.random() * 100) + 1)}
                className="hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Compass className="w-3 h-3" />
                <span>Jump to random</span>
              </button>
            </div>

          </div>

          {/* RIGHT DETAILED READING PANE (Spans 7 on large screens) */}
          <div className="lg:col-span-7 flex flex-col gap-6 w-full">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentArticle.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className={`rounded-2xl border p-6 sm:p-8 flex flex-col gap-6 ${
                  theme === 'light' ? 'bg-white border-slate-200 shadow-xl' : 'bg-[#0B101D]/70 border-white/[0.06] shadow-2xl'
                }`}
              >
                {/* Article Header block */}
                <div className="flex flex-col gap-3 border-b pb-4 border-slate-200 dark:border-white/[0.06]">
                  
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#B794F6]">
                      Chapter {String(currentArticle.id).padStart(3, '0')}
                    </span>
                    
                    {/* Bookmark actions */}
                    <button
                      onClick={() => handleToggleBookmark(currentArticle.id)}
                      type="button"
                      className={`px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                        bookmarkedIds.includes(currentArticle.id)
                          ? 'bg-red-500/10 border-red-500/20 text-red-500'
                          : theme === 'light' ? 'bg-slate-100 hover:bg-slate-200 border-slate-300' : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.04]'
                      }`}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${bookmarkedIds.includes(currentArticle.id) ? 'fill-current' : ''}`} />
                      <span>{bookmarkedIds.includes(currentArticle.id) ? 'SAVED' : 'SAVE CHAPTER'}</span>
                    </button>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-sans font-bold leading-tight">
                    {currentArticle.title}
                  </h2>

                  {/* Core summary wrapper */}
                  <p className="text-sm font-sans italic opacity-75 leading-relaxed bg-slate-50 dark:bg-white/[0.02] p-3 rounded-lg border border-slate-200/50 dark:border-white/[0.02]">
                    &ldquo;{currentArticle.summary}&rdquo;
                  </p>
                </div>

                {/* Mathematical Equation Callout box (if active) */}
                {currentArticle.equations && (
                  <div className="bg-[#4FD1C5]/5 border border-[#4FD1C5]/20 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-[#4FD1C5]" />
                      <span className="text-xs font-mono uppercase tracking-wide opacity-65">Mathematical Vector:</span>
                    </div>
                    <span className="text-lg font-mono tracking-wide text-[#4FD1C5] font-semibold text-center sm:text-right">
                      {currentArticle.equations}
                    </span>
                  </div>
                )}

                {/* Dynamic Image with Invisible Metadata Schema */}
                {(() => {
                  const media = CATEGORY_IMAGE_MAP[currentArticle.category] || CATEGORY_IMAGE_MAP.Foundations;
                  
                  // Map categories to beautiful technical schematics
                  const typeMap: Record<string, 'thermodynamics' | 'casimir' | 'nanotech' | 'metrology' | 'cosmology' | 'faq' | 'peer-review' | 'dictionary' | 'archive'> = {
                    Foundations: 'archive',
                    History: 'metrology',
                    Propulsion: 'cosmology',
                    Myths: 'thermodynamics',
                    Experiments: 'casimir'
                  };
                  const selectedType = typeMap[currentArticle.category] || 'archive';

                  return (
                    <div 
                      id="archive-chapter-visual"
                      itemScope 
                      itemType="https://schema.org/ImageObject"
                      className="rounded-xl overflow-hidden border border-slate-300/[0.12] dark:border-white/[0.04] h-48 sm:h-56 relative bg-black/15 shadow-inner"
                    >
                      <SafeImage 
                        src={media.url} 
                        alt={currentArticle.title} 
                        type={selectedType}
                        itemProp="contentUrl"
                        className="w-full h-full object-cover"
                      />
                      <meta itemProp="name" content={currentArticle.title} />
                      <meta itemProp="description" content={media.q + " Representing Chapter " + currentArticle.id + " - " + currentArticle.category + "."} />
                      <meta itemProp="width" content="800" />
                      <meta itemProp="height" content="450" />
                    </div>
                  );
                })()}

                {/* Main article content block */}
                <div role="document" className="text-sm leading-relaxed space-y-4 font-sans opacity-95">
                  <p className="text-slate-700 dark:text-neutral-300 whitespace-pre-line">
                    {currentArticle.content}
                  </p>
                </div>

                {/* Pseudoscience Scams Warnings & Reality indicators */}
                {currentArticle.isPseudoscience ? (
                  <div className="border border-red-500/30 bg-red-500/5 rounded-xl p-5 space-y-2 mt-4">
                    <h4 className="text-xs font-mono font-bold uppercase text-red-500 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-red-500 inline" />
                      <span>Thermodynamic Assessment (Discredited Sham)</span>
                    </h4>
                    <p className="text-xs leading-relaxed text-red-600/90 dark:text-red-400 font-sans italic">
                      {currentArticle.realityCheck}
                    </p>
                    <p className="text-[11px] leading-relaxed text-slate-500 font-sans">
                      * Science Warning: Zero point states are the global system ground state, meaning there are no lower physical fields available to extract mechanical work. These items represent consumer frauds.
                    </p>
                  </div>
                ) : (
                  currentArticle.category === 'Propulsion' && (
                    <div className="border border-[#B794F6]/30 bg-[#B794F6]/5 rounded-xl p-5 space-y-2 mt-4">
                      <h4 className="text-xs font-mono font-bold uppercase text-[#B794F6] flex items-center gap-1.5">
                        <Compass className="w-4 h-4 inline" />
                        <span>Aeronautical Theoretical Status</span>
                      </h4>
                      {currentArticle.realityCheck ? (
                        <p className="text-xs leading-relaxed text-[#B794F6]/90 font-sans italic">
                          {currentArticle.realityCheck}
                        </p>
                      ) : (
                        <p className="text-xs leading-relaxed text-slate-500 font-sans">
                          Status: Hypothetical research subject. Propellantless thrust parameters violate classical conservation of momentum unless there are local asymmetric wave boundaries, such as the static localized Casimir force. Use coordinates carefully.
                        </p>
                      )}
                    </div>
                  )
                )}

                {/* Standard verified seal footer */}
                <div className="border-t pt-4 border-slate-200 dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="flex items-center gap-1 text-[#4FD1C5]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>VERIFIED SCIENTIFIC ARCHIVE</span>
                  </span>
                  <span>IZPE PROJECT v1.0</span>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Quick reading pagination aids */}
            <div className="flex justify-between gap-4 mt-2">
              <button
                type="button"
                onClick={() => setSelectedArticleId(p => Math.max(1, p - 1))}
                disabled={selectedArticleId === 1}
                className="px-4 py-2 text-xs font-mono font-semibold rounded-lg border flex items-center gap-1.5 cursor-pointer disabled:opacity-40 bg-black/5 dark:bg-white/[0.02]"
              >
                <span>« Prev Chapter</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedArticleId(p => Math.min(100, p + 1))}
                disabled={selectedArticleId === 100}
                className="px-4 py-2 text-xs font-mono font-semibold rounded-lg border flex items-center gap-1.5 cursor-pointer disabled:opacity-40 bg-[#4FD1C5]/10 text-[#4FD1C5]"
              >
                <span>Next Chapter »</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  </>
);
}
