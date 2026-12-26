# Mechanical Technical Notes — Core
## Exam-Focused Mechanical Notes
_Format rule followed: each point has a technical definition, 2–4 exam-focused facts, and formula explanation in one technical line where applicable._

---

# 1. Engineering Mechanics

## 1.1 Force system
**Technical definition:** A force system is a set of two or more forces acting simultaneously on a body.

**Exam-focused facts:**
- Force systems are classified as coplanar, non-coplanar, concurrent, parallel, and general systems.
- A concurrent force system has all lines of action intersecting at one point.
- Like parallel forces act in the same direction; unlike parallel forces act in opposite directions.
- Resultant is the single force equivalent of the entire force system.

**Formula:**
- $R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}$: $R$ resultant force, $\Sigma F_x$ sum of horizontal components, $\Sigma F_y$ sum of vertical components.

## 1.2 Resolution of forces
**Technical definition:** Resolution of force is the process of splitting one force into components along selected directions.

**Exam-focused facts:**
- Rectangular resolution is most common in mechanics problems.
- Component along x-axis is adjacent to angle; component along y-axis is opposite to angle.
- Resultant of mutually perpendicular components is found by vector addition.
- Sign convention of components is critical in equilibrium questions.

**Formula:**
- $F_x = F\cos\theta,\ F_y = F\sin\theta$: $F$ applied force, $\theta$ angle with x-axis, $F_x$ horizontal component, $F_y$ vertical component.

## 1.3 Equilibrium of bodies
**Technical definition:** A body is in equilibrium when the net force and net moment acting on it are zero.

**Exam-focused facts:**
- Static equilibrium requires translational and rotational equilibrium together.
- For coplanar systems, three equations of equilibrium are used.
- A body may have zero force but non-zero moment, so moment balance must be checked separately.
- Free body diagram is the first step in equilibrium problems.

**Formula:**
- $\Sigma F_x = 0,\ \Sigma F_y = 0,\ \Sigma M = 0$: algebraic sum of horizontal force, vertical force, and moment must each be zero.

## 1.4 Moments and couples
**Technical definition:** Moment is the turning effect of a force about a point, while a couple is formed by two equal and opposite parallel forces separated by a distance.

**Exam-focused facts:**
- Moment depends on force magnitude and perpendicular distance from pivot.
- A couple produces rotation only and no resultant force.
- Moment of a couple is independent of reference point.
- Clockwise and anticlockwise moments are assigned opposite signs.

**Formula:**
- $M = F\times d$: $M$ moment, $F$ force, $d$ perpendicular distance from point to line of action of force.

## 1.5 Friction
**Technical definition:** Friction is the resisting force that opposes relative motion or tendency of motion between contacting surfaces.

**Exam-focused facts:**
- Limiting friction acts when motion is just about to start.
- Static friction is self-adjusting up to limiting value.
- Kinetic friction is lower than limiting friction in most dry contacts.
- Angle of friction equals angle whose tangent is coefficient of friction.

**Formula:**
- $F = \mu N$: $F$ friction force, $\mu$ coefficient of friction, $N$ normal reaction.
- $\tan\phi = \mu$: $\phi$ angle of friction, $\mu$ coefficient of friction.

## 1.6 Centroid and center of gravity
**Technical definition:** Centroid is the geometric center of an area, while center of gravity is the point through which the resultant weight of a body acts.

**Exam-focused facts:**
- For uniform density bodies in uniform gravity, centroid and center of gravity coincide.
- Centroid depends on area geometry, not mass.
- Symmetric bodies have centroid on the axis of symmetry.
- Composite area method is frequently used in exam problems.

**Formula:**
- $\bar{x} = \frac{\Sigma a_i x_i}{\Sigma a_i},\ \bar{y} = \frac{\Sigma a_i y_i}{\Sigma a_i}$: $a_i$ component area, $x_i,y_i$ centroid coordinates of component areas.

## 1.7 Moment of inertia
**Technical definition:** Moment of inertia is the resistance offered by an area or body against angular acceleration or bending about an axis.

**Exam-focused facts:**
- Area moment of inertia is used in bending and deflection.
- Mass moment of inertia is used in rotational dynamics.
- Parallel axis theorem and perpendicular axis theorem are standard exam concepts.
- Larger distance of area from axis increases moment of inertia.

**Formula:**
- $I = \int y^2\,dA$: $I$ area moment of inertia, $y$ distance of elemental area from axis, $dA$ elemental area.
- $I = I_G + Ad^2$: $I$ moment about new axis, $I_G$ moment about centroidal axis, $A$ area, $d$ axis distance.

## 1.8 Work, power, energy
**Technical definition:** Work is force acting through displacement, power is rate of doing work, and energy is capacity to do work.

**Exam-focused facts:**
- Work is zero when displacement is zero or force is perpendicular to displacement.
- Power unit is watt, equal to joule per second.
- Kinetic energy depends on velocity square.
- Potential energy in gravity field depends on height.

**Formula:**
- $W = F\cdot s$: $W$ work, $F$ force in direction of motion, $s$ displacement.
- $P = \frac{W}{t}$: $P$ power, $W$ work done, $t$ time.
- $KE = \frac{1}{2}mv^2$: $m$ mass, $v$ velocity, $KE$ kinetic energy.
- $PE = mgh$: $m$ mass, $g$ gravitational acceleration, $h$ height, $PE$ potential energy.

## 1.9 Simple lifting machines
**Technical definition:** A simple lifting machine is a mechanism used to raise or lower loads with mechanical advantage.

**Exam-focused facts:**
- Mechanical advantage is load divided by effort.
- Velocity ratio is distance moved by effort divided by distance moved by load.
- Efficiency is mechanical advantage divided by velocity ratio.
- Machine reversibility depends on efficiency and friction.

**Formula:**
- $MA = \frac{W}{P}$: $MA$ mechanical advantage, $W$ load, $P$ effort.
- $VR = \frac{\text{distance by effort}}{\text{distance by load}}$: $VR$ velocity ratio.
- $\eta = \frac{MA}{VR}$: $\eta$ efficiency, $MA$ mechanical advantage, $VR$ velocity ratio.

## 1.10 Laws of motion
**Technical definition:** Newton’s laws of motion describe the relation between force, mass, inertia, and acceleration of a body.

**Exam-focused facts:**
- First law defines inertia.
- Second law gives quantitative relation between force and acceleration.
- Third law states action and reaction are equal and opposite.
- SI unit of force is newton.

**Formula:**
- $F = ma$: $F$ net force, $m$ mass, $a$ acceleration.

---

# 2. Strength of Materials

## 2.1 Stress and strain
**Technical definition:** Stress is internal resisting force per unit area, and strain is deformation per unit original dimension.

**Exam-focused facts:**
- Stress may be tensile, compressive, or shear.
- Strain is dimensionless.
- Within elastic limit, stress is proportional to strain.
- True stress differs from engineering stress due to actual area change.

**Formula:**
- $\sigma = \frac{P}{A}$: $\sigma$ normal stress, $P$ axial load, $A$ cross-sectional area.
- $\epsilon = \frac{\Delta L}{L}$: $\epsilon$ strain, $\Delta L$ change in length, $L$ original length.

## 2.2 Elastic constants
**Technical definition:** Elastic constants are material parameters defining stress–strain behavior within elastic range.

**Exam-focused facts:**
- Main elastic constants are Young’s modulus, shear modulus, bulk modulus, and Poisson’s ratio.
- For isotropic materials, elastic constants are interrelated.
- Higher modulus means greater stiffness.
- Poisson’s ratio for most metals lies between 0.25 and 0.35.

**Formula:**
- $E = 2G(1+\mu)$: $E$ Young’s modulus, $G$ shear modulus, $\mu$ Poisson’s ratio.
- $E = 3K(1-2\mu)$: $K$ bulk modulus, $E$ Young’s modulus, $\mu$ Poisson’s ratio.

## 2.3 Hooke’s law
**Technical definition:** Hooke’s law states that stress is directly proportional to strain within the elastic limit.

**Exam-focused facts:**
- Valid only up to proportional limit.
- Slope of linear stress–strain curve equals modulus of elasticity.
- Departure from Hooke’s law indicates nonlinearity or plastic behavior.
- It is fundamental in spring and axial deformation problems.

**Formula:**
- $\sigma \propto \epsilon$ or $\sigma = E\epsilon$: $\sigma$ stress, $E$ Young’s modulus, $\epsilon$ strain.

## 2.4 Shear force and bending moment
**Technical definition:** Shear force is algebraic sum of vertical forces on one side of a section, and bending moment is algebraic sum of moments about that section.

**Exam-focused facts:**
- Relation between load, shear, and moment is a standard diagram question.
- Point load causes sudden jump in shear force diagram.
- Uniformly distributed load causes linear change in shear and parabolic change in moment.
- Maximum bending moment occurs where shear force is zero.

**Formula:**
- $\frac{dM}{dx} = V$: $M$ bending moment, $x$ beam length coordinate, $V$ shear force.
- $\frac{dV}{dx} = -w$: $V$ shear force, $w$ load intensity per unit length.

## 2.5 Bending stress
**Technical definition:** Bending stress is the normal stress induced in a beam section due to bending moment.

**Exam-focused facts:**
- Stress varies linearly from neutral axis to extreme fiber.
- Neutral axis passes through centroid for homogeneous sections.
- Maximum bending stress occurs at extreme fiber.
- Sagging and hogging moments produce opposite stress patterns.

**Formula:**
- $\frac{M}{I} = \frac{\sigma}{y} = \frac{E}{R}$: $M$ bending moment, $I$ moment of inertia, $\sigma$ bending stress, $y$ distance from neutral axis, $E$ Young’s modulus, $R$ radius of curvature.

## 2.6 Torsion of shafts
**Technical definition:** Torsion is twisting of a shaft due to applied torque causing shear stress and angle of twist.

**Exam-focused facts:**
- Torsion formula is mainly used for circular shafts.
- Shear stress is zero at center and maximum at outer radius.
- Hollow shafts are stronger per unit weight than solid shafts.
- Power transmission in shafts is torque dependent.

**Formula:**
- $\frac{T}{J} = \frac{\tau}{R} = \frac{G\theta}{L}$: $T$ torque, $J$ polar moment of inertia, $\tau$ shear stress, $R$ shaft radius, $G$ modulus of rigidity, $\theta$ angle of twist, $L$ shaft length.

## 2.7 Thin cylinders
**Technical definition:** A thin cylinder is a pressure vessel whose wall thickness is small compared with diameter.

**Exam-focused facts:**
- Thin cylinder assumption generally applies when diameter is much greater than thickness.
- Circumferential stress is twice longitudinal stress.
- Radial stress is small and usually neglected.
- Common examples are boiler shells and storage tanks.

**Formula:**
- $\sigma_h = \frac{pd}{2t}$: $\sigma_h$ hoop stress, $p$ internal pressure, $d$ cylinder diameter, $t$ wall thickness.
- $\sigma_l = \frac{pd}{4t}$: $\sigma_l$ longitudinal stress, $p$ internal pressure, $d$ cylinder diameter, $t$ wall thickness.

## 2.8 Columns and struts
**Technical definition:** A column or strut is a compression member subjected to axial compressive load.

**Exam-focused facts:**
- Long columns fail by buckling, short columns by crushing.
- Effective length depends on end conditions.
- Slenderness ratio is a key design parameter.
- Euler formula applies to long elastic columns.

**Formula:**
- $P_{cr} = \frac{\pi^2 E I}{L_e^2}$: $P_{cr}$ critical buckling load, $E$ Young’s modulus, $I$ least moment of inertia, $L_e$ effective length.

## 2.9 Springs
**Technical definition:** A spring is an elastic machine element used to store and release mechanical energy.

**Exam-focused facts:**
- Spring stiffness is load required per unit deflection.
- Springs are used for shock absorption and force control.
- Series combination reduces equivalent stiffness.
- Parallel combination increases equivalent stiffness.

**Formula:**
- $k = \frac{W}{\delta}$: $k$ spring stiffness, $W$ applied load, $\delta$ deflection.
- $U = \frac{1}{2}W\delta$: $U$ strain energy, $W$ load, $\delta$ deflection.

## 2.10 Principal stresses and strains
**Technical definition:** Principal stresses are the maximum and minimum normal stresses acting on planes where shear stress is zero.

**Exam-focused facts:**
- Principal planes carry zero shear stress.
- Maximum shear stress equals half the difference of principal stresses.
- Mohr’s circle is used for graphical solution.
- Plane stress condition is common in exam numericals.

**Formula:**
- $\sigma_{1,2} = \frac{\sigma_x+\sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2 + \tau_{xy}^2}$: $\sigma_1,\sigma_2$ principal stresses, $\sigma_x,\sigma_y$ normal stresses, $\tau_{xy}$ shear stress.
- $\tau_{max} = \frac{\sigma_1 - \sigma_2}{2}$: $\tau_{max}$ maximum shear stress.

---

# 3. Theory of Machines

## 3.1 Kinematic pairs
**Technical definition:** A kinematic pair is a joint between two links that permits definite relative motion.

**Exam-focused facts:**
- Lower pair has surface contact; higher pair has line or point contact.
- Sliding, turning, rolling, screw, and spherical pairs are common types.
- Constrained motion is essential for machine operation.
- Kinematic pair classification is a frequent theory question.

## 3.2 Mechanisms
**Technical definition:** A mechanism is a combination of links arranged to transmit or transform motion.

**Exam-focused facts:**
- A kinematic chain becomes a mechanism when one link is fixed.
- Mechanism deals with motion, not force analysis primarily.
- Four-bar chain and slider-crank chain are standard examples.
- Degree of freedom determines mobility.

## 3.3 Inversions
**Technical definition:** Inversion is the process of obtaining different mechanisms by fixing different links of the same kinematic chain.

**Exam-focused facts:**
- Different inversions perform different motion functions.
- Slider-crank inversions include reciprocating engine mechanism and quick return mechanism.
- Double crank mechanism is obtained from four-bar chain under suitable fixation.
- Number of links remains unchanged in inversion.

## 3.4 Belt drives
**Technical definition:** A belt drive is a flexible friction drive used to transmit power between rotating shafts.

**Exam-focused facts:**
- Open belt drive gives same direction rotation; crossed belt gives opposite direction.
- Slip and creep reduce actual velocity ratio.
- Initial tension is necessary for frictional grip.
- V-belts transmit more power than flat belts for same space.

**Formula:**
- $\frac{N_1}{N_2} = \frac{D_2}{D_1}$: $N_1,N_2$ speeds of driver and driven pulleys, $D_1,D_2$ diameters of driver and driven pulleys.

## 3.5 Chain drives
**Technical definition:** A chain drive transmits power positively between shafts using a chain and sprockets.

**Exam-focused facts:**
- Chain drive has no slip, so velocity ratio is exact.
- It is suitable for moderate center distances.
- Lubrication is essential for long chain life.
- Polygonal action causes speed fluctuation.

**Formula:**
- $\frac{N_1}{N_2} = \frac{T_2}{T_1}$: $N_1,N_2$ speeds of driving and driven sprockets, $T_1,T_2$ teeth on driving and driven sprockets.

## 3.6 Gear trains
**Technical definition:** A gear train is an arrangement of meshing gears used to transmit motion and torque with a fixed velocity ratio.

**Exam-focused facts:**
- Simple, compound, reverted, and epicyclic are main gear train types.
- Gear drives provide exact velocity ratio without slip.
- Idler gear changes direction but not magnitude of velocity ratio.
- Speed ratio depends on number of teeth.

**Formula:**
- $\frac{N_1}{N_2} = \frac{T_2}{T_1}$: $N_1,N_2$ angular speeds of driving and driven gears, $T_1,T_2$ teeth numbers.

## 3.7 Flywheel
**Technical definition:** A flywheel is a rotating energy storage element used to reduce fluctuation of speed.

**Exam-focused facts:**
- It stores excess energy when input exceeds output and releases it when input falls short.
- Flywheel regulates cyclic speed fluctuation, not mean speed.
- Governor and flywheel functions are different.
- Rim contributes major portion of flywheel inertia.

**Formula:**
- $E = \frac{1}{2}I\omega^2$: $E$ stored kinetic energy, $I$ mass moment of inertia, $\omega$ angular velocity.

## 3.8 Governor
**Technical definition:** A governor is a speed regulating device that controls mean speed of an engine under varying load.

**Exam-focused facts:**
- Governor controls fuel or working fluid supply.
- It regulates mean speed, whereas flywheel smooths cyclic fluctuation.
- Centrifugal governors are common in theory questions.
- Sensitiveness increases with larger sleeve movement for small speed change.

## 3.9 Cams and followers
**Technical definition:** A cam is a rotating or sliding driver that gives a prescribed motion to a follower by direct contact.

**Exam-focused facts:**
- Knife-edge, roller, flat-faced, and spherical followers are common types.
- Follower motion may be SHM, uniform velocity, or cycloidal.
- Pressure angle affects side thrust and smoothness.
- Dwell is the period during which follower remains at rest.

## 3.10 Balancing
**Technical definition:** Balancing is the process of eliminating unbalanced forces and moments in rotating or reciprocating masses.

**Exam-focused facts:**
- Static balancing requires resultant centrifugal force zero.
- Dynamic balancing requires resultant force and resultant couple both zero.
- Unbalance causes vibration and bearing load.
- Balancing of multi-cylinder engines is an important theory area.

## 3.11 Simple vibrations
**Technical definition:** Simple vibration is oscillatory motion of a body about its equilibrium position.

**Exam-focused facts:**
- Free vibration occurs without external periodic force.
- Damping reduces amplitude with time.
- Resonance occurs when forcing frequency equals natural frequency.
- Natural frequency depends on stiffness and mass.

**Formula:**
- $\omega_n = \sqrt{\frac{k}{m}}$: $\omega_n$ natural angular frequency, $k$ stiffness, $m$ mass.
- $f_n = \frac{1}{2\pi}\sqrt{\frac{k}{m}}$: $f_n$ natural frequency in hertz.

---

# 4. Machine Design

## 4.1 Factor of safety
**Technical definition:** Factor of safety is the ratio of failure strength to allowable working stress.

**Exam-focused facts:**
- It accounts for uncertainty in load, material, and service condition.
- Static and fluctuating loads may require different design basis.
- Ductile materials often use yield stress; brittle materials use ultimate stress.
- Very high factor of safety increases cost and weight.

**Formula:**
- $FOS = \frac{\text{failure stress}}{\text{working stress}}$: $FOS$ factor of safety, failure stress may be yield or ultimate stress, working stress is allowable design stress.

## 4.2 Shafts
**Technical definition:** A shaft is a rotating machine element used to transmit torque and motion.

**Exam-focused facts:**
- Shafts are designed for strength and rigidity.
- Torsional shear stress and angle of twist are major design criteria.
- Solid shafts are stronger in absolute value, but hollow shafts are stronger per unit weight.
- Keyways reduce shaft strength.

**Formula:**
- $T = \frac{P\cdot 60}{2\pi N}$: $T$ torque, $P$ power, $N$ rotational speed.

## 4.3 Keys and couplings
**Technical definition:** A key is a machine element used to prevent relative rotation between shaft and hub, while a coupling joins two shafts.

**Exam-focused facts:**
- Sunk key is the most common type in exam problems.
- Keys are checked for shear and crushing failure.
- Couplings may be rigid or flexible.
- Muff, flange, and bushed-pin couplings are standard examples.

## 4.4 Riveted joints
**Technical definition:** A riveted joint is a permanent mechanical joint formed by plastically deforming a rivet after insertion.

**Exam-focused facts:**
- Riveted joints may be lap or butt type.
- Pitch, margin, and diagonal pitch are important dimensions.
- Rivet may fail in shear, crushing, or tearing of plate.
- Efficiency of joint compares joint strength with solid plate strength.

## 4.5 Welded joints
**Technical definition:** A welded joint is a permanent joint produced by fusion or pressure with or without filler metal.

**Exam-focused facts:**
- Fillet weld and butt weld are most common in design.
- Welded joints are lighter than riveted joints.
- Heat affected zone changes material properties near weld.
- Weld size is measured by leg length or throat thickness.

## 4.6 Screw jack
**Technical definition:** A screw jack is a lifting device converting rotational effort into linear motion through screw threads.

**Exam-focused facts:**
- It works on the principle of inclined plane wrapped around a cylinder.
- Self-locking occurs when friction angle is greater than helix angle.
- Efficiency increases as friction decreases.
- Square threads are preferred for power transmission.

**Formula:**
- $\eta = \frac{\tan\alpha}{\tan(\alpha+\phi)}$: $\eta$ efficiency, $\alpha$ helix angle, $\phi$ friction angle.

## 4.7 Bearings
**Technical definition:** A bearing is a machine element that supports relative motion and reduces friction between moving parts.

**Exam-focused facts:**
- Bearings are classified as sliding contact and rolling contact.
- Journal bearings support radial load.
- Ball bearings are suitable for lower load and higher speed than roller bearings.
- Bearing life is a common objective question area.

## 4.8 Springs
**Technical definition:** A spring is an elastic member that deflects under load and recovers its shape after unloading.

**Exam-focused facts:**
- Helical springs store strain energy mainly in torsion.
- Leaf springs are common in vehicle suspension.
- Closely coiled helical spring is a frequent numerical topic.
- Spring rate is force per unit deflection.

**Formula:**
- $k = \frac{W}{\delta}$: $k$ spring stiffness, $W$ load, $\delta$ deflection.

## 4.9 Brakes
**Technical definition:** A brake is a device used to absorb kinetic energy and slow or stop motion by friction.

**Exam-focused facts:**
- Brakes convert mechanical energy into heat.
- Drum and disc brakes are common types.
- Braking torque depends on friction force and effective radius.
- Brake fading occurs due to temperature rise.

## 4.10 Clutches
**Technical definition:** A clutch is a device used to engage or disengage power transmission between shafts.

**Exam-focused facts:**
- Friction clutch transmits torque by friction between contact surfaces.
- Single plate clutch is common in automobiles.
- Cone clutch gives higher torque for same axial force.
- Uniform pressure and uniform wear theories are important in design.

---

# 5. Engineering Materials and Metallurgy

## 5.1 Ferrous materials
**Technical definition:** Ferrous materials are iron-based materials containing iron as the principal constituent.

**Exam-focused facts:**
- Steels and cast irons are major ferrous materials.
- Ferrous materials are generally magnetic except some stainless grades.
- Carbon content strongly affects strength and ductility.
- Ferrous materials dominate structural and machine applications.

## 5.2 Non-ferrous materials
**Technical definition:** Non-ferrous materials are metals and alloys in which iron is not the base metal.

**Exam-focused facts:**
- Aluminium, copper, zinc, lead, and magnesium are common non-ferrous metals.
- They generally offer better corrosion resistance than plain carbon steel.
- Copper alloys have high conductivity and good corrosion resistance.
- Non-ferrous materials are widely used where low weight or special properties are needed.

## 5.3 Cast iron
**Technical definition:** Cast iron is an iron–carbon alloy containing carbon generally above steel range and suited for casting.

**Exam-focused facts:**
- Gray cast iron contains graphite flakes and has good machinability.
- White cast iron is hard and wear resistant due to cementite structure.
- Cast iron has high compressive strength but low tensile strength.
- It has good damping capacity and is used for machine beds.

## 5.4 Steel
**Technical definition:** Steel is an iron–carbon alloy with carbon content generally up to about 2 percent and suitable for mechanical working.

**Exam-focused facts:**
- Mild steel has low carbon and high ductility.
- Medium carbon steel offers balance of strength and toughness.
- High carbon steel is hard and wear resistant.
- Alloy steels contain elements like chromium, nickel, and molybdenum for special properties.

## 5.5 Alloys
**Technical definition:** An alloy is a metallic material formed by combining two or more elements to improve properties.

**Exam-focused facts:**
- Brass is copper-zinc and bronze is copper-tin.
- Stainless steel resists corrosion due to chromium.
- Duralumin is a light aluminium alloy.
- Alloying may improve hardenability, strength, toughness, or corrosion resistance.

## 5.6 Heat treatment
**Technical definition:** Heat treatment is controlled heating and cooling of metals to modify microstructure and properties.

**Exam-focused facts:**
- Annealing softens material and improves ductility.
- Normalizing refines grain structure.
- Hardening increases hardness by rapid cooling.
- Tempering reduces brittleness after hardening.

## 5.7 Iron-carbon diagram basics
**Technical definition:** The iron-carbon equilibrium diagram shows phases and transformations of iron-carbon alloys under slow cooling.

**Exam-focused facts:**
- Eutectoid composition is approximately 0.8 percent carbon.
- Eutectoid reaction produces pearlite from austenite.
- Hypoeutectoid steel has carbon less than eutectoid value.
- Cast iron region lies above steel carbon range.

## 5.8 Corrosion
**Technical definition:** Corrosion is gradual deterioration of material due to chemical or electrochemical reaction with environment.

**Exam-focused facts:**
- Rusting of iron is electrochemical corrosion.
- Galvanic corrosion occurs when dissimilar metals are in electrical contact.
- Painting, plating, and cathodic protection are common prevention methods.
- Corrosion resistance is a major material selection criterion.

## 5.9 Material properties and applications
**Technical definition:** Material properties are measurable characteristics used to select a material for a given application.

**Exam-focused facts:**
- Hardness indicates resistance to indentation or wear.
- Toughness is energy absorbed before fracture.
- Ductility is ability to deform plastically in tension.
- Selection must match service load, temperature, corrosion, and manufacturing need.

---

# 6. Manufacturing / Production Engineering

## 6.1 Casting
**Technical definition:** Casting is a manufacturing process in which molten metal is poured into a mold cavity and allowed to solidify.

**Exam-focused facts:**
- It is suitable for complex shapes and large components.
- Pattern allowances are a frequent exam topic.
- Sand casting is widely used due to low cost and flexibility.
- Shrinkage, blowholes, and cold shut are common defects.

## 6.2 Forming
**Technical definition:** Forming is shaping of material by plastic deformation without material removal.

**Exam-focused facts:**
- It improves grain flow and often improves strength.
- Hot working reduces flow stress and increases ductility.
- Cold working improves surface finish and dimensional accuracy.
- Rolling, forging, extrusion, and drawing are major forming processes.

## 6.3 Forging
**Technical definition:** Forging is a compressive forming process in which metal is plastically deformed by hammering or pressing.

**Exam-focused facts:**
- Forged parts have better strength due to favorable grain flow.
- Smith forging and drop forging are common types.
- Flash formation is a typical feature in impression-die forging.
- Forging defects include laps, cracks, and unfilled sections.

## 6.4 Rolling
**Technical definition:** Rolling is a metal working process in which material thickness is reduced by passing it between rotating rolls.

**Exam-focused facts:**
- It may be hot rolling or cold rolling.
- Draft is the reduction in thickness in one pass.
- Rolling is used for plates, sheets, rails, and structural sections.
- Friction is necessary for biting action.

## 6.5 Extrusion
**Technical definition:** Extrusion is a process in which metal is forced through a die opening to produce long products of constant cross-section.

**Exam-focused facts:**
- Direct and indirect extrusion are common types.
- It is suitable for aluminium sections and tubes.
- Hydrostatic extrusion reduces friction effects.
- Extruded products have good surface finish and dimensional control.

## 6.6 Drawing
**Technical definition:** Drawing is a tensile deformation process used to reduce cross-section and increase length of rods, wires, or tubes.

**Exam-focused facts:**
- Wire drawing uses pull force through a die.
- Bar drawing and deep drawing are different processes.
- Lubrication is essential to reduce die wear.
- Excessive reduction may cause fracture.

## 6.7 Welding
**Technical definition:** Welding is a joining process in which materials are coalesced by heat, pressure, or both.

**Exam-focused facts:**
- Arc welding and gas welding are basic exam topics.
- Welding may produce residual stress and distortion.
- Flux protects molten metal from atmosphere.
- Weldability depends on composition and cooling rate.

## 6.8 Machining
**Technical definition:** Machining is a material removal process in which excess material is cut away to obtain desired size and finish.

**Exam-focused facts:**
- Turning, drilling, milling, and grinding are major machining processes.
- Single-point tool is used in turning and shaping.
- Surface finish and dimensional accuracy are key performance criteria.
- Cutting fluid improves tool life and finish.

## 6.9 Lathe
**Technical definition:** A lathe is a machine tool in which the workpiece rotates and the cutting tool is fed to remove material.

**Exam-focused facts:**
- It is mainly used for turning, facing, threading, and knurling.
- Speed, feed, and depth of cut determine material removal rate.
- Lathe is called the mother of machine tools.
- Tool geometry strongly affects cutting performance.

**Formula:**
- $V = \frac{\pi D N}{1000}$: $V$ cutting speed in m/min, $D$ work diameter in mm, $N$ spindle speed in rpm.

## 6.10 Drilling
**Technical definition:** Drilling is a machining operation used to produce circular holes by a rotating multi-point cutting tool.

**Exam-focused facts:**
- Twist drill is the most common drill type.
- Lip angle and helix angle are important drill geometry parameters.
- Reaming improves size and finish of drilled holes.
- Peck drilling helps chip removal in deep holes.

## 6.11 Boring
**Technical definition:** Boring is an internal machining process used to enlarge and finish an existing hole.

**Exam-focused facts:**
- It improves hole accuracy and concentricity.
- It is performed after drilling or casting of hole.
- Boring tool is usually a single-point tool.
- Boring can correct alignment error of initial hole.

## 6.12 Milling
**Technical definition:** Milling is a machining process in which a rotating multi-point cutter removes material from a workpiece.

**Exam-focused facts:**
- Slab milling and face milling are major types.
- Up milling and down milling differ by feed direction relative to cutter motion.
- Milling is suitable for slots, flats, and complex surfaces.
- Cutter has multiple teeth, so material removal is intermittent.

## 6.13 Shaping
**Technical definition:** Shaping is a reciprocating machining process in which a single-point tool removes material in a straight line path.

**Exam-focused facts:**
- Cutting occurs in forward stroke in standard shaper.
- It is used for flat surfaces, slots, and keyways.
- Return stroke is idle and reduces productivity.
- Quick return mechanism is commonly used.

## 6.14 Grinding
**Technical definition:** Grinding is an abrasive machining process used for finishing and precision sizing.

**Exam-focused facts:**
- Abrasive wheel acts as a multi-point cutting tool.
- It provides high surface finish and close tolerances.
- Dressing and truing maintain wheel condition.
- Grinding is often used for hardened materials.

## 6.15 Jigs and fixtures
**Technical definition:** A jig locates and guides the tool, while a fixture locates and holds the workpiece only.

**Exam-focused facts:**
- Both improve productivity and interchangeability.
- Jig is common in drilling operations.
- Fixture is common in milling and welding operations.
- They reduce inspection time and operator skill requirement.

## 6.16 Cutting tools
**Technical definition:** A cutting tool is a wedge-shaped harder material used to shear off material from a workpiece.

**Exam-focused facts:**
- Tool material must possess hot hardness and wear resistance.
- HSS, carbide, ceramic, and CBN are common tool materials.
- Rake angle affects chip flow and cutting force.
- Tool signature is a standard objective question area.

## 6.17 Tool wear
**Technical definition:** Tool wear is gradual loss of tool material during cutting due to friction, temperature, and chemical action.

**Exam-focused facts:**
- Flank wear and crater wear are principal wear types.
- Excessive wear increases cutting force and poor finish.
- Wear rate increases with speed and temperature.
- Built-up edge may alter tool geometry.

## 6.18 Tool life
**Technical definition:** Tool life is the useful cutting time from a fresh tool to a defined wear limit.

**Exam-focused facts:**
- Taylor’s equation relates cutting speed and tool life.
- Higher cutting speed generally reduces tool life.
- Tool life criterion may be flank wear, force, or surface finish.
- Tool material and cooling strongly affect tool life.

**Formula:**
- $VT^n = C$: $V$ cutting speed, $T$ tool life, $n$ tool life exponent, $C$ constant for tool-work combination.

## 6.19 CNC basics
**Technical definition:** CNC is automatic machine tool control by a stored computer program.

**Exam-focused facts:**
- CNC improves repeatability, accuracy, and productivity.
- Point-to-point and contouring are major control modes.
- G-codes define preparatory functions and M-codes define miscellaneous functions.
- Servo system and feedback are key parts of CNC.

---

# 7. Metrology and Inspection

## 7.1 Measurement systems
**Technical definition:** A measurement system is an arrangement of devices used to determine magnitude of a physical quantity.

**Exam-focused facts:**
- Accuracy indicates closeness to true value.
- Precision indicates repeatability of measurement.
- Sensitivity is change in output per unit change in input.
- Errors may be systematic, random, or gross.

## 7.2 Least count
**Technical definition:** Least count is the smallest value that can be measured directly by an instrument.

**Exam-focused facts:**
- Lower least count gives better resolution.
- It depends on instrument graduation system.
- Vernier and micrometer reduce least count by scale subdivision.
- Least count is a standard one-mark theory question.

**Formula:**
- $LC = 1\,MSD - 1\,VSD$: $LC$ least count of vernier, $MSD$ one main scale division, $VSD$ one vernier scale division.

## 7.3 Vernier caliper
**Technical definition:** A vernier caliper is a precision instrument used to measure external, internal, and depth dimensions.

**Exam-focused facts:**
- It has main scale, vernier scale, jaws, and depth rod.
- Positive and negative zero error correction is important.
- Common least counts are 0.1 mm, 0.02 mm, and 0.05 mm.
- Reading equals main scale reading plus vernier coincidence reading.

## 7.4 Micrometer
**Technical definition:** A micrometer is a precision screw-based measuring instrument used for very small linear dimensions.

**Exam-focused facts:**
- It works on screw and nut principle.
- Main parts are frame, anvil, spindle, sleeve, thimble, and ratchet.
- It gives higher accuracy than common vernier caliper.
- Pitch and thimble divisions decide least count.

**Formula:**
- $LC = \frac{\text{pitch}}{\text{number of thimble divisions}}$: $LC$ least count, pitch is spindle movement per revolution.

## 7.5 Slip gauges
**Technical definition:** Slip gauges are precision end standards used to build exact lengths by wringing together blocks.

**Exam-focused facts:**
- They are made of wear-resistant material with high dimensional stability.
- Wringing occurs due to molecular attraction and surface film action.
- They are used for calibration and setting instruments.
- Gauge blocks are supplied in standard sets.

## 7.6 Comparators
**Technical definition:** A comparator is an instrument used to compare a dimension with a standard rather than measure absolute value directly.

**Exam-focused facts:**
- Mechanical, electrical, pneumatic, and optical comparators are common types.
- They amplify small dimensional deviations.
- High sensitivity is their main advantage.
- They are useful in mass production inspection.

## 7.7 Gauges
**Technical definition:** A gauge is a fixed inspection tool used to check whether a part lies within specified dimensional limits.

**Exam-focused facts:**
- Plug gauges check holes and snap gauges check shafts.
- Limit gauges follow Taylor’s principle.
- GO gauge checks maximum material condition.
- NO-GO gauge checks minimum material condition.

## 7.8 Limits, fits, tolerances
**Technical definition:** Tolerance is permitted variation in dimension, limits are extreme sizes, and fit is relation between mating parts.

**Exam-focused facts:**
- Clearance fit always has positive clearance.
- Interference fit always has negative clearance.
- Transition fit may result in small clearance or interference.
- Basic size is the nominal size from which limits are assigned.

## 7.9 Surface finish
**Technical definition:** Surface finish is the degree of smoothness or texture present on a manufactured surface.

**Exam-focused facts:**
- Roughness, waviness, and lay are surface texture components.
- Surface finish affects friction, wear, and fatigue strength.
- Grinding usually gives better finish than turning.
- Surface roughness is often specified by Ra value.

---

# 8. Fluid Mechanics

## 8.1 Fluid properties
**Technical definition:** Fluid properties are characteristics such as density, viscosity, pressure, and surface tension that define fluid behavior.

**Exam-focused facts:**
- A fluid deforms continuously under shear stress.
- Density is mass per unit volume.
- Dynamic viscosity measures internal resistance to flow.
- Specific gravity is ratio of fluid density to water density.

**Formula:**
- $\rho = \frac{m}{V}$: $\rho$ density, $m$ mass, $V$ volume.

## 8.2 Pressure measurement
**Technical definition:** Pressure measurement determines normal force exerted by a fluid per unit area.

**Exam-focused facts:**
- Pressure in a static fluid acts equally in all directions.
- Atmospheric, gauge, and absolute pressures are distinct.
- Manometers are used for pressure difference measurement.
- Pressure increases with depth in a liquid.

**Formula:**
- $P = \frac{F}{A}$: $P$ pressure, $F$ normal force, $A$ area.
- $P = \rho gh$: $\rho$ fluid density, $g$ gravity, $h$ depth of fluid column.

## 8.3 Buoyancy
**Technical definition:** Buoyancy is the upward force exerted by a fluid on a body immersed in it.

**Exam-focused facts:**
- It equals weight of displaced fluid by Archimedes principle.
- A body floats when buoyant force equals body weight.
- Metacenter concept is important in floating body stability.
- Specific gravity determines floating behavior.

**Formula:**
- $F_B = \rho g V$: $F_B$ buoyant force, $\rho$ fluid density, $g$ gravity, $V$ displaced fluid volume.

## 8.4 Continuity equation
**Technical definition:** Continuity equation expresses conservation of mass in fluid flow.

**Exam-focused facts:**
- For incompressible steady flow, discharge remains constant.
- Area reduction increases velocity in a pipe.
- It is applied between any two sections of a streamline for incompressible flow.
- Continuity and Bernoulli are often used together.

**Formula:**
- $A_1V_1 = A_2V_2$: $A_1,A_2$ flow areas, $V_1,V_2$ velocities at two sections.

## 8.5 Bernoulli equation
**Technical definition:** Bernoulli equation states that total mechanical energy per unit weight remains constant along a streamline for ideal flow.

**Exam-focused facts:**
- It assumes steady, incompressible, non-viscous flow.
- Pressure head, velocity head, and datum head are the three energy terms.
- In real flow, losses must be added separately.
- Venturimeter operation is based on Bernoulli principle.

**Formula:**
- $\frac{P}{\rho g} + \frac{V^2}{2g} + z = \text{constant}$: $P/\rho g$ pressure head, $V^2/2g$ velocity head, $z$ datum head.

## 8.6 Reynolds number
**Technical definition:** Reynolds number is a dimensionless parameter expressing ratio of inertial force to viscous force.

**Exam-focused facts:**
- It predicts flow regime as laminar or turbulent.
- In pipe flow, low Reynolds number indicates laminar flow.
- It is used in dynamic similarity and model testing.
- It depends on velocity, diameter, density, and viscosity.

**Formula:**
- $Re = \frac{\rho V D}{\mu}$: $Re$ Reynolds number, $\rho$ density, $V$ velocity, $D$ characteristic length or pipe diameter, $\mu$ dynamic viscosity.

## 8.7 Laminar and turbulent flow
**Technical definition:** Laminar flow occurs in smooth fluid layers, while turbulent flow contains random velocity fluctuations and mixing.

**Exam-focused facts:**
- Laminar flow has lower energy loss than turbulent flow.
- Turbulent flow increases mixing and heat transfer.
- Transition zone exists between laminar and turbulent regimes.
- Velocity profile is parabolic in laminar pipe flow.

## 8.8 Flow through pipes
**Technical definition:** Pipe flow is internal fluid motion through a closed conduit driven by pressure difference or head.

**Exam-focused facts:**
- Head loss occurs due to friction and fittings.
- Hydraulic gradient line and total energy line are important concepts.
- Flow rate equals area multiplied by mean velocity.
- Larger diameter reduces friction loss for same discharge.

**Formula:**
- $Q = AV$: $Q$ discharge, $A$ cross-sectional area, $V$ mean velocity.

## 8.9 Major and minor losses
**Technical definition:** Major loss is friction loss along pipe length, and minor losses arise from fittings, bends, valves, and entry-exit effects.

**Exam-focused facts:**
- Major loss is calculated by Darcy-Weisbach equation.
- Minor losses are proportional to velocity head.
- For long pipelines, major loss usually dominates.
- Equivalent length concept converts minor losses into pipe length.

**Formula:**
- $h_f = f\frac{L}{D}\frac{V^2}{2g}$: $h_f$ friction head loss, $f$ friction factor, $L$ pipe length, $D$ diameter, $V$ velocity.
- $h_m = K\frac{V^2}{2g}$: $h_m$ minor head loss, $K$ loss coefficient, $V$ velocity.

---

# 9. Hydraulic Machines / Pumps / Turbines

## 9.1 Centrifugal pump
**Technical definition:** A centrifugal pump is a rotodynamic machine that converts mechanical energy into pressure energy by centrifugal action.

**Exam-focused facts:**
- Priming is necessary before starting in normal suction installation.
- Impeller, casing, and suction pipe are main parts.
- It is suitable for large discharge and low to moderate head.
- Cavitation reduces performance and damages impeller.

## 9.2 Reciprocating pump
**Technical definition:** A reciprocating pump is a positive displacement pump in which a piston or plunger moves to and fro inside a cylinder.

**Exam-focused facts:**
- It is suitable for low discharge and high head.
- Air vessels smoothen discharge fluctuation.
- Slip may be positive or negative.
- Priming is generally not required in the same way as centrifugal pump.

## 9.3 Priming
**Technical definition:** Priming is the process of filling the suction pipe and pump casing with liquid before starting a centrifugal pump.

**Exam-focused facts:**
- It removes air pockets from suction line.
- Without priming, centrifugal pump cannot develop proper suction.
- Foot valve helps retain liquid in suction pipe.
- Self-priming pumps are specially designed to handle entrapped air.

## 9.4 Cavitation
**Technical definition:** Cavitation is formation and collapse of vapor bubbles in a flowing liquid due to local pressure falling below vapor pressure.

**Exam-focused facts:**
- It causes noise, vibration, pitting, and efficiency loss.
- It commonly occurs at pump impeller inlet.
- Proper NPSH prevents cavitation.
- Lower liquid temperature and reduced suction lift help avoid it.

## 9.5 NPSH basics
**Technical definition:** Net positive suction head is the margin by which pressure at pump suction exceeds liquid vapor pressure.

**Exam-focused facts:**
- Available NPSH must exceed required NPSH for safe operation.
- It is critical in cavitation prevention.
- High suction lift reduces available NPSH.
- Pipe friction in suction line also reduces available NPSH.

## 9.6 Hydraulic turbines
**Technical definition:** A hydraulic turbine is a prime mover that converts hydraulic energy of water into mechanical rotational energy.

**Exam-focused facts:**
- Turbines are impulse or reaction type.
- Head and discharge determine suitable turbine selection.
- Hydraulic efficiency is runner power divided by water power.
- Draft tube is used in reaction turbines.

## 9.7 Pelton, Francis, Kaplan turbines
**Technical definition:** Pelton is an impulse turbine, Francis is a mixed-flow reaction turbine, and Kaplan is an axial-flow reaction turbine.

**Exam-focused facts:**
- Pelton is used for high head and low discharge.
- Francis is used for medium head.
- Kaplan is used for low head and high discharge.
- Specific speed increases from Pelton to Francis to Kaplan.

## 9.8 Specific speed
**Technical definition:** Specific speed is the speed of a geometrically similar machine that would develop unit power or discharge under unit head.

**Exam-focused facts:**
- It is used for classification and selection of pumps and turbines.
- It does not represent actual speed directly.
- Machines with same specific speed have similar flow characteristics.
- High specific speed indicates high flow and low head tendency.

## 9.9 Efficiencies
**Technical definition:** Efficiency is the ratio of useful output to supplied input in a machine.

**Exam-focused facts:**
- Hydraulic, mechanical, volumetric, and overall efficiencies are common machine efficiencies.
- Overall efficiency is the product of component efficiencies where applicable.
- Efficiency is always less than 100 percent in real machines.
- Loss analysis often identifies performance improvement scope.

**Formula:**
- $P = \rho gQH$: $P$ hydraulic power, $\rho$ fluid density, $g$ gravity, $Q$ discharge, $H$ head.
- $\eta = \frac{\text{output}}{\text{input}}$: $\eta$ efficiency, output is useful power, input is supplied power.

---

# 10. Thermodynamics

## 10.1 System, property, process
**Technical definition:** A system is a defined quantity of matter or region in space, property is a measurable characteristic, and process is change of state.

**Exam-focused facts:**
- Systems may be closed, open, or isolated.
- Properties are intensive or extensive.
- State is fixed by independent properties.
- A cycle returns the system to initial state.

## 10.2 Zeroth law
**Technical definition:** Zeroth law states that if two bodies are each in thermal equilibrium with a third body, they are in thermal equilibrium with each other.

**Exam-focused facts:**
- It provides the basis for temperature measurement.
- Thermal equilibrium means no heat flow due to temperature difference.
- It establishes temperature as a property.
- Thermometers work on this law.

## 10.3 First law
**Technical definition:** First law of thermodynamics is the law of conservation of energy applied to thermodynamic systems.

**Exam-focused facts:**
- Heat and work are modes of energy transfer.
- For a cycle, net heat equals net work.
- Internal energy is a property.
- Sign convention is important in thermodynamic calculations.

**Formula:**
- $\delta Q = dU + \delta W$: $\delta Q$ heat supplied, $dU$ change in internal energy, $\delta W$ work done by system.

## 10.4 Second law
**Technical definition:** Second law states the natural direction of heat flow and the limitation on conversion of heat into work.

**Exam-focused facts:**
- Heat cannot spontaneously flow from cold body to hot body.
- No heat engine can be 100 percent efficient.
- Entropy is a property associated with second law.
- Kelvin-Planck and Clausius statements are equivalent.

## 10.5 Gas laws
**Technical definition:** Gas laws relate pressure, volume, and temperature of gases under specified conditions.

**Exam-focused facts:**
- Boyle’s law applies at constant temperature.
- Charles law applies at constant pressure.
- Gay-Lussac law applies at constant volume.
- Ideal gas equation combines the simple gas laws.

**Formula:**
- $PV = mRT$: $P$ pressure, $V$ volume, $m$ mass, $R$ gas constant, $T$ absolute temperature.

## 10.6 Thermodynamic processes
**Technical definition:** A thermodynamic process is a path followed by a system during change of state.

**Exam-focused facts:**
- Isothermal has constant temperature.
- Adiabatic has no heat transfer.
- Isobaric has constant pressure.
- Isochoric has constant volume.

## 10.7 Entropy
**Technical definition:** Entropy is a thermodynamic property representing energy dispersal and irreversibility.

**Exam-focused facts:**
- Entropy of an isolated system increases for irreversible processes.
- For a reversible process, heat transfer divided by absolute temperature gives entropy change.
- Entropy remains constant in ideal reversible adiabatic process.
- It is measured in kJ/K.

**Formula:**
- $dS = \frac{\delta Q_{rev}}{T}$: $dS$ entropy change, $\delta Q_{rev}$ reversible heat transfer, $T$ absolute temperature.

## 10.8 Air-standard cycles
**Technical definition:** Air-standard cycles are idealized engine cycles analyzed by assuming air as the working fluid.

**Exam-focused facts:**
- Compression and expansion are treated as internally reversible.
- They are used to compare engines theoretically.
- Otto, Diesel, and Dual cycles are key air-standard cycles.
- Specific heats may be assumed constant in basic analysis.

## 10.9 Otto cycle
**Technical definition:** Otto cycle is the ideal air-standard cycle for spark ignition engines.

**Exam-focused facts:**
- Heat addition occurs at constant volume.
- Efficiency depends on compression ratio only in ideal analysis.
- It consists of two isentropic and two constant-volume processes.
- Higher compression ratio increases efficiency.

**Formula:**
- $\eta_{Otto} = 1 - \frac{1}{r^{\gamma-1}}$: $\eta_{Otto}$ cycle efficiency, $r$ compression ratio, $\gamma$ specific heat ratio.

## 10.10 Diesel cycle
**Technical definition:** Diesel cycle is the ideal air-standard cycle for compression ignition engines.

**Exam-focused facts:**
- Heat addition occurs at constant pressure.
- It has compression ratio and cut-off ratio as key parameters.
- For same compression ratio, Otto cycle is more efficient ideally.
- It consists of two isentropic, one constant-pressure, and one constant-volume process.

## 10.11 Dual cycle
**Technical definition:** Dual cycle is an ideal engine cycle in which heat addition occurs partly at constant volume and partly at constant pressure.

**Exam-focused facts:**
- It better approximates actual CI engine than pure Diesel cycle.
- Efficiency lies between Otto and Diesel under comparable conditions.
- Three ratios are important: compression, cut-off, and pressure ratio.
- It combines features of Otto and Diesel cycles.

## 10.12 Steam basics
**Technical definition:** Steam is water vapor used as a working fluid in boilers, turbines, and heating systems.

**Exam-focused facts:**
- Dryness fraction defines quality of wet steam.
- Saturated steam exists in equilibrium with water at given pressure.
- Superheated steam has temperature above saturation temperature at same pressure.
- Steam tables are essential in numerical problems.

## 10.13 Polytropic work
**Technical definition:** Polytropic work is the boundary work in a process following relation $PV^n = C$.

**Exam-focused facts:**
- Value of $n$ determines the process type.
- When $n=1$, the process becomes isothermal.
- For ideal gas, work expression changes if $n=1$.
- It is common in compressor and expansion calculations.

**Formula:**
- $W = \frac{P_1V_1 - P_2V_2}{n-1}$: $W$ work, $P_1V_1$ initial pressure-volume product, $P_2V_2$ final pressure-volume product, $n$ polytropic index.

## 10.14 Carnot efficiency
**Technical definition:** Carnot efficiency is the maximum possible thermal efficiency between two thermal reservoirs.

**Exam-focused facts:**
- It depends only on source and sink temperatures.
- Temperatures must be in absolute scale.
- No real engine can exceed Carnot efficiency.
- It is the ideal benchmark for heat engines.

**Formula:**
- $\eta = 1 - \frac{T_2}{T_1}$: $\eta$ Carnot efficiency, $T_1$ source absolute temperature, $T_2$ sink absolute temperature.

---

# 11. Heat Transfer

## 11.1 Conduction
**Technical definition:** Conduction is heat transfer through a stationary medium due to temperature gradient.

**Exam-focused facts:**
- It occurs mainly in solids.
- Higher thermal conductivity gives higher heat transfer rate.
- Heat flows from high temperature to low temperature.
- Composite wall analysis uses thermal resistance concept.

**Formula:**
- $Q = -kA\frac{dT}{dx}$: $Q$ heat transfer rate, $k$ thermal conductivity, $A$ area, $dT/dx$ temperature gradient, minus sign indicates heat flows toward decreasing temperature.

## 11.2 Convection
**Technical definition:** Convection is heat transfer between a surface and a moving fluid due to combined conduction and fluid motion.

**Exam-focused facts:**
- It may be natural or forced convection.
- Heat transfer coefficient depends on flow condition and fluid properties.
- Boundary layer concept is central in convection.
- Turbulent flow generally gives higher convection coefficient.

**Formula:**
- $Q = hA(T_s - T_\infty)$: $Q$ heat transfer rate, $h$ convection coefficient, $A$ area, $T_s$ surface temperature, $T_\infty$ fluid temperature away from surface.

## 11.3 Radiation
**Technical definition:** Radiation is heat transfer by electromagnetic waves without requiring a material medium.

**Exam-focused facts:**
- All bodies above absolute zero emit radiation.
- Black body is an ideal radiator and absorber.
- Radiation varies with fourth power of absolute temperature.
- Emissivity is less than 1 for real surfaces.

**Formula:**
- $Q = \sigma AT^4$: $Q$ radiative emission rate for ideal black body, $\sigma$ Stefan-Boltzmann constant, $A$ area, $T$ absolute temperature.

## 11.4 Composite walls
**Technical definition:** A composite wall consists of multiple layers of different materials through which heat flows in series.

**Exam-focused facts:**
- Total thermal resistance is sum of individual resistances in series.
- Temperature drop across a layer depends on its thermal resistance.
- Lower conductivity layer offers larger resistance.
- Used in insulation and furnace wall calculations.

## 11.5 Fins basics
**Technical definition:** A fin is an extended surface used to increase heat transfer area and improve convection rate.

**Exam-focused facts:**
- Fins are useful when convection coefficient is low.
- Fin efficiency is less than 1.
- High conductivity materials are preferred for fins.
- Common profiles are rectangular, triangular, and pin fins.

## 11.6 Heat exchangers
**Technical definition:** A heat exchanger is a device in which heat is transferred between two fluids at different temperatures.

**Exam-focused facts:**
- Parallel flow and counter flow are common arrangements.
- Counter flow gives higher mean temperature difference than parallel flow.
- Effectiveness and LMTD are common design concepts.
- Shell-and-tube is widely used in industry.

## 11.7 LMTD
**Technical definition:** Log mean temperature difference is the effective average temperature difference used in heat exchanger analysis.

**Exam-focused facts:**
- It is used when temperature difference varies along exchanger length.
- Counter-flow generally gives higher LMTD than parallel-flow.
- It is valid for steady heat exchangers with no phase complexity in basic use.
- Sign and order of temperature differences must be handled carefully.

**Formula:**
- $\Delta T_m = \frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1/\Delta T_2)}$: $\Delta T_m$ log mean temperature difference, $\Delta T_1$ temperature difference at one end, $\Delta T_2$ temperature difference at the other end.

## 11.8 Insulation
**Technical definition:** Insulation is a material or arrangement used to reduce heat transfer.

**Exam-focused facts:**
- Good insulation has low thermal conductivity.
- Critical radius concept applies to cylinders and spheres.
- Insulation reduces heat loss and improves energy efficiency.
- Thickness selection depends on economics and operating condition.

---

# 12. IC Engines

## 12.1 SI engine
**Technical definition:** A spark ignition engine is an internal combustion engine in which the air-fuel mixture is ignited by a spark.

**Exam-focused facts:**
- It generally uses petrol or gaseous fuel.
- Mixture is prepared before or during entry into cylinder.
- Compression ratio is lower than CI engine due to knocking limit.
- Ideal cycle is Otto cycle.

## 12.2 CI engine
**Technical definition:** A compression ignition engine is an internal combustion engine in which fuel ignites due to high temperature of compressed air.

**Exam-focused facts:**
- It generally uses diesel fuel.
- Only air is compressed during compression stroke.
- Compression ratio is higher than SI engine.
- Ideal cycle is Diesel cycle.

## 12.3 2-stroke and 4-stroke engines
**Technical definition:** A 2-stroke engine completes a cycle in two strokes, while a 4-stroke engine completes it in four strokes.

**Exam-focused facts:**
- 2-stroke gives one power stroke per revolution.
- 4-stroke gives one power stroke per two revolutions.
- 4-stroke engines are more fuel efficient and cleaner.
- 2-stroke engines have simpler construction and higher specific power.

## 12.4 Fuel supply systems
**Technical definition:** Fuel supply system stores, meters, and delivers fuel to the engine in required quantity and condition.

**Exam-focused facts:**
- Carburetor is used in conventional SI engines.
- Fuel injection is used in CI engines and modern SI engines.
- Injection timing affects performance and emissions.
- Air-fuel ratio is a key engine parameter.

## 12.5 Ignition systems
**Technical definition:** Ignition system produces and delivers spark at the correct time in an SI engine.

**Exam-focused facts:**
- Battery ignition and magneto ignition are common types.
- Spark timing significantly affects efficiency and knocking.
- Spark plug gap influences ignition quality.
- CI engine does not require spark ignition.

## 12.6 Cooling systems
**Technical definition:** Cooling system removes excess heat from engine parts to maintain safe operating temperature.

**Exam-focused facts:**
- Air cooling and water cooling are two main methods.
- Proper cooling prevents seizure and thermal damage.
- Excessive cooling reduces thermal efficiency.
- Radiator and water pump are parts of water cooling system.

## 12.7 Lubrication systems
**Technical definition:** Lubrication system supplies oil to moving engine components to reduce friction and wear.

**Exam-focused facts:**
- Splash and pressure lubrication are common methods.
- Lubrication also helps cooling and sealing.
- Oil viscosity affects lubrication performance.
- Insufficient lubrication causes rapid wear and failure.

## 12.8 Combustion basics
**Technical definition:** Combustion is rapid chemical reaction of fuel with oxygen releasing heat inside the engine cylinder.

**Exam-focused facts:**
- Complete combustion gives maximum energy release.
- Combustion characteristics influence efficiency and emissions.
- Flame propagation is important in SI engines.
- Delay period is important in CI engine combustion.

## 12.9 Knocking
**Technical definition:** Knocking is abnormal combustion producing pressure waves and metallic sound inside the engine.

**Exam-focused facts:**
- In SI engines it occurs due to auto-ignition of end gas.
- In CI engines it is related to delay period and rapid pressure rise.
- High octane number resists SI knocking.
- High cetane number improves CI ignition quality.

## 12.10 Supercharging
**Technical definition:** Supercharging is supplying air to the engine cylinder at pressure above atmospheric to increase mass flow.

**Exam-focused facts:**
- It increases power output for a given engine size.
- Mechanical supercharger consumes shaft power.
- Turbocharging uses exhaust gas energy.
- It can improve volumetric efficiency.

## 12.11 Performance of engines
**Technical definition:** Engine performance is the evaluation of power, efficiency, fuel consumption, and operating characteristics.

**Exam-focused facts:**
- Indicated power is power developed inside cylinder.
- Brake power is useful output at crankshaft.
- Friction power is difference between indicated and brake power.
- Mean effective pressure indicates engine capacity independent of size details.

**Formula:**
- $FP = IP - BP$: $FP$ friction power, $IP$ indicated power, $BP$ brake power.
- $\eta_m = \frac{BP}{IP}$: $\eta_m$ mechanical efficiency, $BP$ brake power, $IP$ indicated power.

---

# 13. Boilers, Steam Turbines, Gas Turbines, Compressors

## 13.1 Boiler classification
**Technical definition:** Boiler classification groups boilers according to flow arrangement, axis, furnace location, pressure, and mobility.

**Exam-focused facts:**
- Fire tube and water tube are main classifications.
- Water tube boilers are preferred for high pressure.
- Vertical and horizontal are based on shell axis.
- Stationary and locomotive are based on mobility.

## 13.2 Boiler mountings
**Technical definition:** Boiler mountings are essential fittings provided on a boiler for safe operation.

**Exam-focused facts:**
- Safety valve prevents excessive pressure.
- Water level indicator shows water level inside boiler.
- Pressure gauge indicates boiler pressure.
- Fusible plug protects against low water condition.

## 13.3 Boiler accessories
**Technical definition:** Boiler accessories are auxiliary devices fitted to improve boiler efficiency and performance.

**Exam-focused facts:**
- Economizer preheats feed water using flue gas heat.
- Superheater increases steam temperature above saturation.
- Air preheater heats incoming combustion air.
- Feed pump delivers water to boiler under pressure.

## 13.4 Steam generation basics
**Technical definition:** Steam generation is the process of converting water into steam by heat supplied in a boiler.

**Exam-focused facts:**
- Sensible heating raises water temperature to saturation.
- Latent heat converts saturated water into saturated steam.
- Superheating raises steam temperature above saturation value.
- Boiler efficiency compares useful heat in steam with fuel heat input.

## 13.5 Steam turbines
**Technical definition:** A steam turbine is a rotary prime mover that converts steam energy into mechanical energy.

**Exam-focused facts:**
- It operates continuously and smoothly at high speed.
- Turbine stages may be impulse or reaction.
- It is widely used in thermal power plants.
- Compounding reduces rotor speed or losses.

## 13.6 Impulse and reaction turbines
**Technical definition:** In an impulse turbine pressure drop occurs only in nozzles, while in a reaction turbine pressure drop occurs in both fixed and moving blades.

**Exam-focused facts:**
- De Laval turbine is an impulse turbine.
- Parsons turbine is a reaction turbine.
- Blade design differs due to pressure drop pattern.
- Degree of reaction is zero for pure impulse stage.

## 13.7 Air compressors
**Technical definition:** An air compressor is a machine that increases air pressure by reducing its volume.

**Exam-focused facts:**
- Positive displacement and dynamic compressors are two broad classes.
- Reciprocating compressor is common for high pressure, low flow.
- Compression work depends on process path.
- Intercooling reduces work in multistage compression.

## 13.8 Reciprocating compressors
**Technical definition:** A reciprocating compressor is a positive displacement compressor using piston motion to compress air.

**Exam-focused facts:**
- Clearance volume affects volumetric efficiency.
- Single-stage and multistage arrangements are used.
- Suction and delivery valves operate automatically.
- Indicator diagram is a frequent exam topic.

## 13.9 Multistage compression
**Technical definition:** Multistage compression compresses air in two or more stages with intercooling between stages.

**Exam-focused facts:**
- It reduces power consumption compared with single-stage compression.
- It improves volumetric efficiency.
- Perfect intercooling returns air to initial suction temperature.
- Equal pressure ratio per stage gives minimum work under ideal condition.

## 13.10 Gas turbine basics
**Technical definition:** A gas turbine is a continuous flow engine in which compressed air is heated and expanded through a turbine to produce work.

**Exam-focused facts:**
- Major components are compressor, combustor, and turbine.
- Brayton cycle is the ideal cycle.
- It has high power-to-weight ratio.
- Regeneration, intercooling, and reheating improve performance.

---

# 14. Refrigeration and Air Conditioning

## 14.1 Refrigeration principles
**Technical definition:** Refrigeration is the process of removing heat from a low-temperature region and rejecting it to a high-temperature region.

**Exam-focused facts:**
- It requires external work input in practical cycles.
- Refrigeration effect is the heat removed from the cold space.
- Second law governs refrigeration operation.
- Reverse Carnot cycle is the ideal reference cycle.

## 14.2 COP
**Technical definition:** Coefficient of performance is the ratio of desired refrigerating effect to work input.

**Exam-focused facts:**
- COP of refrigerator is higher than thermal efficiency values numerically.
- Higher COP means better performance.
- COP decreases as temperature difference between source and sink increases.
- Heat pump COP is greater than refrigerator COP for same temperatures.

**Formula:**
- $COP = \frac{\text{Refrigerating effect}}{\text{Work input}}$: $COP$ coefficient of performance, refrigerating effect is heat removed from cold space, work input is compressor work.

## 14.3 Ton of refrigeration
**Technical definition:** Ton of refrigeration is a unit of refrigeration capacity representing the rate of heat removal.

**Exam-focused facts:**
- It is based on freezing one ton of water into ice in 24 hours.
- It is a rate, not an amount of heat.
- It is widely used in AC and refrigeration practice.
- Exam questions often require conversion into kW.

**Formula:**
- $1\,TR \approx 3.5\,kW$: $TR$ ton of refrigeration, $kW$ refrigeration capacity in kilowatts.

## 14.4 VCRS
**Technical definition:** Vapor compression refrigeration system is a refrigeration cycle using compressor, condenser, expansion device, and evaporator.

**Exam-focused facts:**
- It is the most common commercial refrigeration cycle.
- Refrigerant evaporates in evaporator and absorbs heat.
- Compressor raises refrigerant pressure and temperature.
- Throttling in expansion valve is approximately constant enthalpy.

## 14.5 Refrigerants
**Technical definition:** A refrigerant is the working fluid used to absorb and reject heat in a refrigeration cycle.

**Exam-focused facts:**
- Good refrigerant should have suitable boiling point, latent heat, and chemical stability.
- ODP and GWP are important environmental criteria.
- Ammonia has high latent heat but is toxic.
- CO2 and hydrocarbons are natural refrigerant options.

## 14.6 Psychrometry
**Technical definition:** Psychrometry is the study of thermodynamic properties of moist air.

**Exam-focused facts:**
- Dry bulb, wet bulb, and dew point temperatures are basic parameters.
- Relative humidity is ratio of actual vapor content to saturation value.
- Sensible heating changes dry bulb temperature.
- Cooling and dehumidification are common psychrometric processes.

## 14.7 Comfort air conditioning
**Technical definition:** Comfort air conditioning controls temperature, humidity, cleanliness, and air motion for human comfort.

**Exam-focused facts:**
- Human comfort depends mainly on temperature, humidity, air velocity, and purity.
- Summer AC usually cools and dehumidifies air.
- Winter AC may heat and humidify air.
- Fresh air ventilation is necessary for indoor air quality.

## 14.8 Heat removed
**Technical definition:** Heat removed is the thermal energy extracted from a substance during cooling.

**Exam-focused facts:**
- It depends on mass, specific heat, and temperature drop for sensible cooling.
- Latent cooling additionally includes phase change energy.
- Unit consistency is important in exam numericals.
- It is often used in AC load calculations.

**Formula:**
- $Q = mc_p\Delta T$: $Q$ heat removed, $m$ mass, $c_p$ specific heat at constant pressure, $\Delta T$ temperature change.

---

# 15. Industrial Engineering

## 15.1 Production planning and control
**Technical definition:** Production planning and control is the systematic management of manufacturing activities to meet quantity, quality, and delivery targets.

**Exam-focused facts:**
- Planning decides what, when, and how much to produce.
- Routing, scheduling, dispatching, and follow-up are major functions.
- PPC reduces idle time and improves resource utilization.
- It links demand with shop-floor execution.

## 15.2 Inventory control
**Technical definition:** Inventory control is the regulation of stock level to meet demand with minimum total cost.

**Exam-focused facts:**
- Inventory includes raw material, WIP, and finished goods.
- Excess inventory increases carrying cost.
- Low inventory increases stock-out risk.
- ABC analysis is a common selective inventory control method.

## 15.3 EOQ
**Technical definition:** Economic order quantity is the order size that minimizes total ordering and carrying cost.

**Exam-focused facts:**
- It assumes constant demand and instantaneous replenishment in basic model.
- Ordering cost and holding cost are the two main variables.
- EOQ is independent of purchase cost if unit price is constant.
- Reorder level is a separate concept from EOQ.

**Formula:**
- $EOQ = \sqrt{\frac{2DS}{H}}$: $D$ annual demand, $S$ ordering cost per order, $H$ annual holding cost per unit.

## 15.4 Break-even analysis
**Technical definition:** Break-even analysis determines the production or sales level at which total revenue equals total cost.

**Exam-focused facts:**
- At break-even point, profit is zero.
- Contribution equals selling price minus variable cost.
- Higher fixed cost shifts break-even point upward.
- It is useful for capacity and pricing decisions.

**Formula:**
- $BEP = \frac{\text{Fixed Cost}}{\text{Selling Price per unit} - \text{Variable Cost per unit}}$: $BEP$ break-even quantity in units.

## 15.5 Work study
**Technical definition:** Work study is the systematic examination of methods and time to improve productivity.

**Exam-focused facts:**
- It includes method study and work measurement.
- It aims at best use of men, machines, and materials.
- It eliminates unnecessary motions and delays.
- It is widely used in cost reduction.

## 15.6 Time study
**Technical definition:** Time study is a work measurement technique used to establish standard time for a task by direct timing.

**Exam-focused facts:**
- Stopwatch study is a classic time study method.
- Rating factor converts observed time into normal time.
- Allowances are added to obtain standard time.
- Repetitive jobs are ideal for time study.

## 15.7 Method study
**Technical definition:** Method study is the systematic recording and critical examination of existing and proposed ways of doing work.

**Exam-focused facts:**
- It aims to simplify operations and reduce waste.
- Process charts and flow diagrams are used.
- Motion economy principles are applied in method improvement.
- It precedes time study in many improvement programs.

## 15.8 Quality control
**Technical definition:** Quality control is the operational technique used to ensure products conform to specified requirements.

**Exam-focused facts:**
- Control charts distinguish random and assignable variation.
- Inspection alone does not create quality.
- Process capability compares natural variation with tolerance.
- Acceptance sampling is used when 100 percent inspection is not economical.

## 15.9 PERT / CPM basics
**Technical definition:** PERT and CPM are network techniques for planning, scheduling, and controlling projects.

**Exam-focused facts:**
- Critical path is the longest duration path in the network.
- Zero float activities lie on the critical path.
- PERT uses probabilistic time estimates.
- CPM commonly uses deterministic time estimates and time-cost trade-off.

## 15.10 Productivity
**Technical definition:** Productivity is the ratio of useful output to the resources used to produce it.

**Exam-focused facts:**
- It may be labor, machine, material, or total productivity.
- Higher productivity reduces unit cost.
- Productivity improvement does not always mean increasing production only.
- Method improvement and waste reduction improve productivity.

**Formula:**
- $\text{Productivity} = \frac{\text{Output}}{\text{Input}}$: output is goods or services produced, input is labor, time, material, or total resources.

---

# 16. Maintenance Engineering

## 16.1 Preventive maintenance
**Technical definition:** Preventive maintenance is planned maintenance carried out at scheduled intervals to reduce breakdown probability.

**Exam-focused facts:**
- It is based on time or usage intervals.
- It improves equipment availability.
- It reduces unexpected failure and secondary damage.
- Lubrication and scheduled replacement are common preventive tasks.

## 16.2 Predictive maintenance
**Technical definition:** Predictive maintenance is condition-based maintenance performed using monitored equipment data to predict failure.

**Exam-focused facts:**
- It uses vibration, temperature, oil, or ultrasonic monitoring.
- Maintenance is done only when indicators show deterioration.
- It reduces unnecessary scheduled maintenance.
- It is suitable for critical rotating equipment.

## 16.3 Breakdown maintenance
**Technical definition:** Breakdown maintenance is maintenance performed only after equipment has failed.

**Exam-focused facts:**
- It is simple but may cause high downtime.
- It is suitable for non-critical or low-cost equipment.
- It can increase production loss and emergency repair cost.
- It is also called corrective or run-to-failure maintenance in many contexts.

## 16.4 Lubrication
**Technical definition:** Lubrication is the introduction of a lubricant between surfaces to reduce friction, wear, and heat generation.

**Exam-focused facts:**
- Lubrication regimes include boundary, mixed, and hydrodynamic.
- Viscosity is the most important lubricant property.
- Proper lubrication increases life of bearings and gears.
- Over-lubrication can also be harmful in some systems.

## 16.5 Wear
**Technical definition:** Wear is progressive loss of material from contacting surfaces in relative motion.

**Exam-focused facts:**
- Abrasive, adhesive, corrosive, and fatigue wear are major types.
- Wear increases clearance and degrades performance.
- Surface hardness and lubrication affect wear rate.
- Early detection prevents secondary failure.

## 16.6 Bearings
**Technical definition:** Bearings support relative motion and carry radial or axial loads with minimum friction.

**Exam-focused facts:**
- Rolling element bearings have low starting friction.
- Journal bearings operate on fluid film principle.
- Bearing failure may occur due to fatigue, contamination, or poor lubrication.
- Correct fit and alignment are essential for life.

## 16.7 Seals and gaskets
**Technical definition:** Seals and gaskets are elements used to prevent leakage of fluid between mating surfaces or moving interfaces.

**Exam-focused facts:**
- Gaskets are used mainly in static joints.
- Seals are used in static and dynamic joints.
- Material selection depends on pressure, temperature, and chemical compatibility.
- Leakage control is important in maintenance reliability.

## 16.8 Condition monitoring basics
**Technical definition:** Condition monitoring is continuous or periodic assessment of machine health using measurable indicators.

**Exam-focused facts:**
- Vibration analysis is widely used for rotating machines.
- Thermography identifies abnormal heating.
- Oil analysis detects wear particles and contamination.
- Trend analysis is more useful than a single reading.

---

# 17. Workshop / Machine Elements / Fasteners

## 17.1 Fasteners
**Technical definition:** Fasteners are mechanical elements used to join two or more parts together.

**Exam-focused facts:**
- Temporary fasteners include bolts, nuts, and screws.
- Permanent fasteners include rivets in conventional classification.
- Thread profile and pitch are common objective topics.
- Preload in bolted joints improves resistance to separation.

## 17.2 Keys
**Technical definition:** A key is a removable element inserted between shaft and hub to prevent relative angular motion.

**Exam-focused facts:**
- Saddle key is not sunk into shaft.
- Feather key allows axial movement of hub.
- Gib-head key aids removal.
- Keys are designed mainly against shear and crushing.

## 17.3 Cotters
**Technical definition:** A cotter is a flat wedge-shaped element used to connect co-axial rods carrying axial load.

**Exam-focused facts:**
- Cotter joint is used in piston rod and valve rod connections.
- It permits easy assembly and disassembly.
- It carries axial load, not torque.
- Spigot and socket joint is a common cotter joint type.

## 17.4 Couplings
**Technical definition:** A coupling is a device used to connect two shafts for torque transmission.

**Exam-focused facts:**
- Rigid couplings are used when shafts are properly aligned.
- Flexible couplings accommodate small misalignment and shock.
- Muff coupling is the simplest rigid coupling.
- Couplings may fail due to key, bolt, or flange weakness.

## 17.5 Bearings
**Technical definition:** A bearing supports rotating or sliding members and reduces friction.

**Exam-focused facts:**
- Bearings may carry radial load, thrust load, or both.
- Ball bearings suit higher speed and lower load.
- Roller bearings suit higher load.
- Lubrication and sealing are essential for bearing life.

## 17.6 Springs
**Technical definition:** A spring is an elastic element that deflects under load and returns to original shape on unloading.

**Exam-focused facts:**
- Springs store mechanical energy.
- Helical compression spring resists axial compression.
- Torsion spring resists twisting.
- Stiffness is load per unit deflection.

**Formula:**
- $k = \frac{W}{\delta}$: $k$ spring stiffness, $W$ load, $\delta$ deflection.

## 17.7 Brakes
**Technical definition:** A brake is a frictional device used to retard or stop motion.

**Exam-focused facts:**
- External shoe, band, disc, and drum are common types.
- Braking converts motion energy into heat.
- Coefficient of friction affects braking torque.
- Heat dissipation is an important design factor.

## 17.8 Clutches
**Technical definition:** A clutch is a power transmission element used to connect or disconnect the driving and driven shafts.

**Exam-focused facts:**
- Positive clutch gives no slip.
- Friction clutch permits smooth engagement.
- Single-plate clutch is widely used in vehicles.
- Clutch lining material should have high friction and wear resistance.

## 17.9 Belt drives
**Technical definition:** A belt drive is a flexible power transmission system using friction between belt and pulley.

**Exam-focused facts:**
- Open and crossed belts differ in direction of rotation.
- Velocity ratio is affected by slip and creep.
- V-belts provide wedge action and higher power capacity.
- Belt tension ratio depends on coefficient of friction and arc of contact.

## 17.10 Chain drives
**Technical definition:** A chain drive is a positive drive transmitting motion by engagement of chain links with sprocket teeth.

**Exam-focused facts:**
- It has no slip and nearly constant velocity ratio.
- It is suitable where exact timing is needed.
- Lubrication reduces wear at pin-joint surfaces.
- It is noisier than belt drive at high speed.

## 17.11 Gear drives
**Technical definition:** A gear drive transmits power between shafts by direct meshing of toothed wheels.

**Exam-focused facts:**
- Spur gears are used for parallel shafts.
- Bevel gears are used for intersecting shafts.
- Worm gears are used for non-parallel, non-intersecting shafts.
- Gear drive gives exact velocity ratio.

## 17.12 Common tools and workshop practice
**Technical definition:** Workshop practice covers standard hand tools, measuring tools, safety practices, and common fitting operations.

**Exam-focused facts:**
- Files, hacksaws, chisels, and hammers are basic fitting tools.
- Marking and measuring accuracy determine fitting quality.
- Safety goggles and proper clamping are essential.
- Proper tool selection prevents damage and injury.

## 17.13 Torque-power-speed relation
**Technical definition:** Torque-power-speed relation links transmitted torque with shaft power and rotational speed.

**Exam-focused facts:**
- Used in shafts, couplings, and power transmission problems.
- For fixed power, torque decreases as speed increases.
- Unit consistency is critical in numerical problems.
- It is one of the most repeated exam formulas.

**Formula:**
- $P = \frac{2\pi NT}{60}$: $P$ power, $N$ speed in rpm, $T$ torque.

---

# 18. Piping, Valves, Fittings, Utility Topics

## 18.1 Pipe types
**Technical definition:** Pipe types are classifications of pipes based on material, manufacturing method, and service application.

**Exam-focused facts:**
- Steel, cast iron, copper, PVC, and HDPE pipes are common types.
- Seamless pipes are preferred for high pressure service.
- Pipe selection depends on pressure, temperature, corrosion, and cost.
- Nominal pipe size differs from exact internal diameter.

## 18.2 Pipe joints
**Technical definition:** Pipe joints are methods used to connect pipe lengths and components into a leak-proof piping system.

**Exam-focused facts:**
- Threaded, flanged, welded, and socket joints are common types.
- Welded joints are strong and suitable for high pressure lines.
- Flanged joints allow easy dismantling for maintenance.
- Joint selection depends on service condition and accessibility.

## 18.3 Pipe fittings
**Technical definition:** Pipe fittings are standard components used to change direction, branch flow, or alter pipe size.

**Exam-focused facts:**
- Elbow changes direction, tee creates branch, reducer changes size.
- Union provides easy disconnection.
- Fittings contribute to minor head loss.
- Material compatibility with pipe and fluid is essential.

## 18.4 Valves
**Technical definition:** A valve is a device used to start, stop, regulate, or direct fluid flow in a piping system.

**Exam-focused facts:**
- Gate valve is mainly for isolation, not throttling.
- Globe valve is better for flow regulation.
- Check valve prevents reverse flow.
- Safety valve protects equipment from overpressure.

## 18.5 Suction and delivery systems
**Technical definition:** Suction and delivery systems are piping arrangements used to draw fluid into and discharge fluid from pumps.

**Exam-focused facts:**
- Suction line should minimize friction and air leakage.
- Foot valve and strainer are common on suction side.
- Delivery line carries fluid from pump to required point.
- Air leakage in suction line reduces pump performance.

## 18.6 Utility and field mechanical systems
**Technical definition:** Utility and field mechanical systems include service systems such as water, air, steam, fuel, and cooling distribution.

**Exam-focused facts:**
- Reliability and maintainability are key in utility systems.
- Proper isolation valves help maintenance without full shutdown.
- Pressure drop and flow balancing are major design concerns.
- Safety devices are essential in steam and compressed air lines.

## 18.7 Pump-pipe-valve application basics
**Technical definition:** Pump-pipe-valve application is the integrated use of pumping, conveying, and flow control elements in fluid systems.

**Exam-focused facts:**
- Pump operating point is determined by pump curve and system curve intersection.
- Valve throttling changes system resistance.
- Improper sizing causes energy loss and unstable operation.
- Cavitation risk increases when suction conditions are poor.

## 18.8 Flow rate
**Technical definition:** Flow rate is the quantity of fluid passing through a cross-section per unit time.

**Exam-focused facts:**
- It may be expressed as volumetric or mass flow rate.
- In incompressible steady flow, volumetric flow is constant in a closed streamtube.
- Pipe diameter and velocity determine discharge.
- It is a base variable in pump and pipe calculations.

**Formula:**
- $Q = AV$: $Q$ volumetric flow rate, $A$ flow area, $V$ mean velocity.

## 18.9 Head loss basics
**Technical definition:** Head loss is reduction of fluid mechanical energy due to friction and disturbances during flow.

**Exam-focused facts:**
- Head loss reduces available pressure at downstream points.
- It increases with velocity.
- Long, rough, and small diameter pipes have higher head loss.
- Both major and minor losses contribute to total head loss.

## 18.10 Pressure-flow relation basics
**Technical definition:** Pressure-flow relation expresses how pressure difference drives fluid flow through a piping system against resistance.

**Exam-focused facts:**
- Higher resistance requires greater pressure drop for same flow.
- Valve throttling increases pressure drop.
- Pumps add energy to overcome system losses.
- Bernoulli equation with loss terms explains pressure-flow behavior.

---

# 19. Engineering Drawing / Units / Measurements

## 19.1 Engineering drawing basics
**Technical definition:** Engineering drawing is the standardized graphical representation of an object for design, manufacturing, and inspection.

**Exam-focused facts:**
- It uses standard lines, symbols, scales, and projections.
- Orthographic and isometric views are basic forms.
- Dimensioning must be clear, complete, and unambiguous.
- BIS/ISO conventions are often tested.

## 19.2 Orthographic concepts
**Technical definition:** Orthographic projection represents a 3D object by 2D views on mutually perpendicular planes.

**Exam-focused facts:**
- Front view, top view, and side view are principal views.
- First-angle and third-angle projections are standard systems.
- View selection should reveal maximum details.
- Projection symbol identifies the system used.

## 19.3 Sections
**Technical definition:** Sectional view shows internal details of an object by imagining it cut with a cutting plane.

**Exam-focused facts:**
- Hatching indicates cut surfaces.
- Full section and half section are common types.
- Hidden lines are often omitted in sectional views.
- Cutting plane line indicates location and direction of sight.

## 19.4 Conventional representation
**Technical definition:** Conventional representation is the use of standardized simplified symbols and notations in engineering drawing.

**Exam-focused facts:**
- Threads, springs, breaks, and materials are often shown conventionally.
- It saves drawing time and improves readability.
- Standard conventions must be followed uniformly.
- Recognition of symbols is a common objective question topic.

## 19.5 Units and dimensions
**Technical definition:** Units are standard magnitudes for measurement, and dimensions express the dependence of a quantity on fundamental physical quantities.

**Exam-focused facts:**
- SI system is standard in engineering calculations.
- Fundamental dimensions include mass, length, time, and temperature.
- Dimensional homogeneity is required in physical equations.
- Unit conversion errors are common in exams.

## 19.6 Measurement standards
**Technical definition:** Measurement standards are reference values or artifacts used to ensure uniform and accurate measurement.

**Exam-focused facts:**
- Standards may be international, primary, secondary, and working.
- Calibration links working instruments to higher standards.
- Traceability ensures measurement reliability.
- Standardization is essential for interchangeability.

## 19.7 Unit conversions
**Technical definition:** Unit conversion is the systematic change of a measured value from one unit system to another without altering its physical magnitude.

**Exam-focused facts:**
- Prefix handling such as kilo, mega, milli, and micro is essential.
- Area and volume conversions require squaring and cubing of length factors.
- Temperature conversion formulas are different from multiplication-only conversions.
- Wrong unit conversion is a major source of numerical error.

## 19.8 Dimensional consistency checks
**Technical definition:** Dimensional consistency check is verification that all terms in an equation have the same dimensions.

**Exam-focused facts:**
- It helps detect algebraic and formula errors.
- A dimensionally correct equation may still be physically incomplete.
- Dimensionless numbers have no net dimensions.
- It is widely used to verify derived relations.

---

# Important Formula Revision List

- $R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}$: resultant from rectangular components.
- $F_x = F\cos\theta,\ F_y = F\sin\theta$: force components.
- $\Sigma F_x = 0,\ \Sigma F_y = 0,\ \Sigma M = 0$: equilibrium conditions.
- $M = Fd$: moment of a force.
- $F = \mu N$: friction law.
- $W = F s$: mechanical work.
- $P = \frac{W}{t}$: power as work per time.
- $KE = \frac{1}{2}mv^2$: kinetic energy.
- $PE = mgh$: potential energy.
- $F = ma$: Newton’s second law.
- $\sigma = \frac{P}{A}$: normal stress.
- $\epsilon = \frac{\Delta L}{L}$: linear strain.
- $E = \frac{\sigma}{\epsilon}$: Young’s modulus.
- $\frac{M}{I} = \frac{\sigma}{y} = \frac{E}{R}$: bending equation.
- $\frac{T}{J} = \frac{\tau}{R} = \frac{G\theta}{L}$: torsion equation.
- $P_{cr} = \frac{\pi^2EI}{L_e^2}$: Euler critical load.
- $\omega = \frac{2\pi N}{60}$: angular speed.
- $P = \frac{2\pi NT}{60}$: shaft power.
- $V = \frac{\pi DN}{1000}$: cutting speed.
- $VT^n = C$: Taylor tool life law.
- $LC = 1MSD - 1VSD$: vernier least count.
- $\rho = \frac{m}{V}$: density.
- $P = \frac{F}{A}$: pressure.
- $Q = AV$: discharge.
- $A_1V_1 = A_2V_2$: continuity equation.
- $\frac{P}{\rho g} + \frac{V^2}{2g} + z = constant$: Bernoulli equation.
- $Re = \frac{\rho VD}{\mu}$: Reynolds number.
- $P = \rho gQH$: hydraulic power.
- $PV = mRT$: ideal gas equation.
- $\delta Q = dU + \delta W$: first law.
- $\eta = 1 - \frac{T_2}{T_1}$: Carnot efficiency.
- $Q = -kA\frac{dT}{dx}$: Fourier law.
- $Q = hA(T_s - T_\infty)$: Newton cooling law.
- $Q = \sigma AT^4$: Stefan-Boltzmann law.
- $\Delta T_m = \frac{\Delta T_1-\Delta T_2}{\ln(\Delta T_1/\Delta T_2)}$: LMTD.
- $FP = IP - BP$: friction power.
- $\eta_m = \frac{BP}{IP}$: mechanical efficiency.
- $COP = \frac{\text{Refrigerating effect}}{\text{Work input}}$: refrigerator COP.
- $1TR \approx 3.5kW$: refrigeration capacity conversion.
- $Q = mc_p\Delta T$: sensible heat removed.
- $EOQ = \sqrt{\frac{2DS}{H}}$: economic order quantity.
- $BEP = \frac{\text{Fixed Cost}}{\text{SP} - \text{VC}}$: break-even quantity.
- $\text{Productivity} = \frac{\text{Output}}{\text{Input}}$: productivity relation.