# Final Missing Technical Notes Supplement
## Additional Missing Technical Points from the Uploaded Mechanical Govt Exam Files
_Format rule followed: each point has a technical definition, 2–4 exam-focused facts, and formula explanation in one technical line where applicable._

---

# 1. Engineering Mechanics – Additional Missing Points

## 1.1 Lami’s theorem
**Technical definition:** Lami’s theorem states that if a particle is in equilibrium under three coplanar concurrent forces, each force is proportional to the sine of the angle between the other two forces.

**Exam-focused facts:**
- It is applicable only for three-force equilibrium.
- Forces must be concurrent and coplanar.
- It is useful in string, pulley, and inclined force problems.
- Wrong angle identification is the most common exam error.

**Formula:**
- $\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$: $F_1,F_2,F_3$ are the three forces, $\alpha,\beta,\gamma$ are angles between the other two forces.

## 1.2 Support reactions
**Technical definition:** Support reactions are the forces and moments developed at supports to maintain equilibrium of a loaded body or beam.

**Exam-focused facts:**
- Roller support gives one reaction normal to the surface.
- Pin or hinge support gives two reaction components.
- Fixed support gives force reactions and a moment reaction.
- Correct support identification is essential in beam numericals.

**Formula:**
- $\Sigma F_x = 0,\ \Sigma F_y = 0,\ \Sigma M = 0$: reaction components are obtained by equilibrium equations.

## 1.3 Trusses basics
**Technical definition:** A truss is a triangulated framework of straight members connected at joints and loaded mainly at the joints.

**Exam-focused facts:**
- Members are generally assumed to be two-force members.
- Truss members carry only axial tension or compression in ideal analysis.
- Method of joints and method of sections are standard solution methods.
- Perfect truss condition is frequently asked in objective form.

**Formula:**
- $m = 2j - 3$: $m$ number of members, $j$ number of joints for a perfect plane truss.

## 1.4 Linear momentum and impulse
**Technical definition:** Linear momentum is the product of mass and velocity, and impulse is the product of force and time causing change in momentum.

**Exam-focused facts:**
- Momentum is a vector quantity.
- Impulse-momentum principle is useful in impact problems.
- Large force acting for short time can produce finite impulse.
- Unit of impulse is newton-second.

**Formula:**
- $p = mv$: $p$ momentum, $m$ mass, $v$ velocity.
- $I = Ft = \Delta(mv)$: $I$ impulse, $F$ force, $t$ time, $\Delta(mv)$ change in momentum.

---

# 2. Strength of Materials – Additional Missing Points

## 2.1 Thermal stress
**Technical definition:** Thermal stress is the stress developed in a body when free thermal expansion or contraction is restrained.

**Exam-focused facts:**
- No thermal stress develops if expansion is completely free.
- Thermal stress depends on modulus of elasticity and coefficient of thermal expansion.
- It is important in rails, pipes, boilers, and composite members.
- Temperature rise generally causes compressive stress under full restraint.

**Formula:**
- $\sigma = E\alpha\Delta T$: $\sigma$ thermal stress, $E$ Young’s modulus, $\alpha$ coefficient of thermal expansion, $\Delta T$ temperature change.

## 2.2 Bars of varying section
**Technical definition:** A bar of varying section is an axially loaded member whose cross-sectional area changes along its length.

**Exam-focused facts:**
- Elongation is calculated segment-wise when the area changes in steps.
- Each segment carries the same axial load in series loading.
- Total extension is the sum of extensions of individual segments.
- Such problems are common in stepped bar numericals.

**Formula:**
- $\Delta L = \sum \frac{PL_i}{A_iE}$: $\Delta L$ total extension, $P$ axial load, $L_i$ segment length, $A_i$ segment area, $E$ Young’s modulus.

## 2.3 Composite bars
**Technical definition:** A composite bar is a member made of two or more different materials rigidly connected to deform together under load.

**Exam-focused facts:**
- Strain is the same in all materials if they are perfectly bonded.
- Load sharing depends on cross-sectional area and modulus of elasticity.
- Thermal stress problems often involve composite bars.
- Compatibility and equilibrium equations are both required.

**Formula:**
- $\frac{\sigma_1}{E_1} = \frac{\sigma_2}{E_2}$: $\sigma_1,\sigma_2$ stresses in materials, $E_1,E_2$ moduli of elasticity, equal strain gives the relation.

## 2.4 Thick cylinders basics
**Technical definition:** A thick cylinder is a pressure vessel whose wall thickness is not small compared with its diameter, so radial stress variation cannot be neglected.

**Exam-focused facts:**
- Thin-cylinder formulas are not valid for thick cylinders.
- Radial stress is maximum at the inner surface.
- Circumferential stress varies across thickness.
- Lame’s equation is used for thick cylinder analysis.

**Formula:**
- $\sigma_r = A - \frac{B}{r^2},\ \sigma_t = A + \frac{B}{r^2}$: $\sigma_r$ radial stress, $\sigma_t$ hoop stress, $r$ radius, $A,B$ constants from boundary conditions.

## 2.5 Rankine formula for columns
**Technical definition:** Rankine formula gives the crippling load of a column by combining crushing and buckling effects.

**Exam-focused facts:**
- It is suitable for intermediate columns.
- It bridges the gap between short-column crushing and long-column Euler buckling.
- Rankine constant depends on material.
- End conditions affect effective length.

**Formula:**
- $P = \frac{\sigma_c A}{1 + a\left(\frac{L_e}{k}\right)^2}$: $P$ crippling load, $\sigma_c$ crushing stress, $A$ area, $a$ Rankine constant, $L_e$ effective length, $k$ radius of gyration.

## 2.6 Mohr’s circle basics
**Technical definition:** Mohr’s circle is a graphical method used to determine normal stress, shear stress, and principal stresses on inclined planes.

**Exam-focused facts:**
- It converts stress transformation into a geometric construction.
- Principal stresses are located where shear stress becomes zero.
- Maximum shear stress equals radius of the circle.
- Plane angle in body corresponds to twice the angle on Mohr’s circle.

---

# 3. Theory of Machines – Additional Missing Points

## 3.1 Cam follower motion laws
**Technical definition:** Cam follower motion law is the prescribed relation between follower displacement and cam rotation.

**Exam-focused facts:**
- Uniform velocity motion causes sudden acceleration change.
- SHM gives smoother operation than uniform velocity.
- Cycloidal motion provides low jerk and smooth high-speed performance.
- Dwell is the period of zero follower motion.

## 3.2 Gyroscopic effect basics
**Technical definition:** Gyroscopic effect is the reactive couple developed when the axis of a rotating body changes direction.

**Exam-focused facts:**
- It is important in vehicles, ships, aircraft, and spinning machinery.
- Gyroscopic couple depends on mass moment of inertia, spin speed, and precessional speed.
- Direction is found by right-hand rule.
- It affects stability and steering behavior.

**Formula:**
- $C = I\omega\omega_p$: $C$ gyroscopic couple, $I$ mass moment of inertia, $\omega$ spin angular velocity, $\omega_p$ precessional angular velocity.

---

# 4. Manufacturing / Production – Additional Missing Points

## 4.1 Reaming
**Technical definition:** Reaming is a finishing operation used to slightly enlarge and accurately size a previously made hole.

**Exam-focused facts:**
- It improves hole finish and dimensional accuracy.
- It removes only a small amount of material.
- Reaming is performed after drilling or boring.
- Reamer is not used to make the initial hole.

## 4.2 Broaching
**Technical definition:** Broaching is a machining process in which a multi-tooth tool removes material progressively in a single stroke or pass.

**Exam-focused facts:**
- It gives high production rate and good accuracy.
- It is suitable for keyways, splines, and internal profiles.
- Broach teeth are arranged in increasing size.
- Tool cost is high, so it is preferred for mass production.

## 4.3 Pattern allowances
**Technical definition:** Pattern allowance is the intentional dimensional modification provided on a pattern to compensate for casting and molding effects.

**Exam-focused facts:**
- Shrinkage allowance compensates metal contraction during solidification and cooling.
- Machining allowance provides extra metal for finishing.
- Draft allowance helps withdrawal of pattern from mold.
- Distortion allowance is given for shapes prone to warping.

## 4.4 Gating and riser basics
**Technical definition:** Gating system is the channel network for flow of molten metal into the mold cavity, while a riser is a reservoir supplying molten metal during solidification shrinkage.

**Exam-focused facts:**
- Proper gating reduces turbulence and mold erosion.
- Riser must solidify after the casting to feed shrinkage.
- Sprue, runner, and ingate are major gating elements.
- Poor riser design causes shrinkage cavity defects.

## 4.5 Jominy hardenability basics
**Technical definition:** Hardenability is the ability of steel to develop hardness to a certain depth under a given cooling condition.

**Exam-focused facts:**
- Hardenability is different from hardness.
- Jominy end-quench test is the standard hardenability test.
- Alloying elements usually increase hardenability.
- Large sections require adequate hardenability for through-hardening.

---

# 5. Metrology and Inspection – Additional Missing Points

## 5.1 Surface roughness parameter Ra
**Technical definition:** Ra is the arithmetic average deviation of surface profile ordinates from the mean line over the sampling length.

**Exam-focused facts:**
- Lower Ra indicates smoother surface.
- Grinding generally gives lower Ra than turning.
- Surface roughness affects friction, wear, sealing, and fatigue.
- Ra is the most commonly specified roughness parameter.

## 5.2 Taylor’s principle of gauging
**Technical definition:** Taylor’s principle states that GO gauge should check all related dimensions at maximum material condition, while NO-GO gauge should check one dimension at a time at minimum material condition.

**Exam-focused facts:**
- It is fundamental in plain limit gauging.
- GO gauge must enter or pass completely.
- NO-GO gauge must not enter or pass.
- It ensures interchangeability in production inspection.

## 5.3 Dial indicator
**Technical definition:** A dial indicator is a mechanical comparator used to measure small linear displacement or deviation from a reference.

**Exam-focused facts:**
- It is widely used for runout, flatness, and alignment checking.
- It gives comparative measurement, not absolute primary standard measurement.
- Plunger movement is amplified through gears and pointer.
- Least count is commonly 0.01 mm in many dial indicators.

---

# 6. Fluid Mechanics and Hydraulic Machines – Additional Missing Points

## 6.1 Orifice basics
**Technical definition:** An orifice is a small opening in a tank or vessel through which fluid flows under pressure difference or head.

**Exam-focused facts:**
- Coefficients of contraction, velocity, and discharge are standard theory questions.
- Actual jet area at vena contracta is less than orifice area.
- Small orifice flow is commonly analyzed by Torricelli theorem.
- Time of emptying of tank is a classic fluid mechanics topic.

**Formula:**
- $V = C_v\sqrt{2gh}$: $V$ actual jet velocity, $C_v$ coefficient of velocity, $g$ gravity, $h$ head over orifice.

## 6.2 Specific speed of pump
**Technical definition:** Specific speed of a pump is the speed of a geometrically similar pump that would deliver unit discharge against unit head.

**Exam-focused facts:**
- It is used for pump classification and selection.
- Low specific speed corresponds to radial flow pumps.
- High specific speed corresponds to axial flow tendency.
- It does not represent actual running speed alone.

## 6.3 Air vessels in reciprocating pumps
**Technical definition:** An air vessel is a closed chamber fitted on suction or delivery side of a reciprocating pump to smoothen discharge fluctuation.

**Exam-focused facts:**
- It reduces acceleration head in suction and delivery pipes.
- It saves power by reducing friction variation.
- It provides nearly uniform discharge.
- It improves pump operation at higher speeds.

## 6.4 Draft tube
**Technical definition:** A draft tube is a gradually expanding tube fitted at the outlet of a reaction turbine runner to recover kinetic energy and permit installation above tail race.

**Exam-focused facts:**
- It converts part of outlet velocity head into pressure head.
- It is used in reaction turbines, not in Pelton turbine.
- It improves turbine efficiency.
- Improper design can cause separation losses.

---

# 7. Thermodynamics / Power Plant – Additional Missing Points

## 7.1 Availability or exergy basics
**Technical definition:** Availability is the maximum useful work obtainable from a system as it comes into equilibrium with the environment.

**Exam-focused facts:**
- Exergy is destroyed by irreversibility.
- High-quality energy has higher availability.
- It is different from total energy content.
- It is important in advanced thermal efficiency analysis.

## 7.2 Steam quality or dryness fraction
**Technical definition:** Dryness fraction is the ratio of mass of dry saturated steam to total mass of wet steam.

**Exam-focused facts:**
- Dryness fraction of wet steam is always less than 1.
- Dry saturated steam has dryness fraction equal to 1.
- Wet steam reduces turbine efficiency and can cause blade erosion.
- Steam tables and calorimeters are linked with dryness fraction questions.

**Formula:**
- $x = \frac{m_s}{m_s + m_w}$: $x$ dryness fraction, $m_s$ mass of dry steam, $m_w$ mass of suspended water.

## 7.3 Air-standard efficiency of Diesel cycle
**Technical definition:** Diesel cycle efficiency is the thermal efficiency of the ideal compression-ignition air-standard cycle with constant-pressure heat addition.

**Exam-focused facts:**
- It depends on compression ratio, cut-off ratio, and specific heat ratio.
- For same compression ratio, Otto cycle efficiency is higher ideally.
- Diesel cycle better represents CI engine idealization than Otto cycle.
- Cut-off ratio increase reduces Diesel cycle efficiency.

## 7.4 Power plant basics
**Technical definition:** A power plant is an installation that converts primary energy into electrical power on a large scale.

**Exam-focused facts:**
- Steam, gas turbine, diesel, hydel, and nuclear are major power plant types.
- Steam plant is common for large thermal generation.
- Hydel plant has low operating cost after installation.
- Nuclear plant uses fission heat to generate steam.

---

# 8. Heat Transfer – Additional Missing Points

## 8.1 Critical radius of insulation
**Technical definition:** Critical radius of insulation is the insulation radius at which heat loss from a cylinder or sphere becomes maximum before decreasing with further insulation.

**Exam-focused facts:**
- It is important for cylindrical wires and pipes.
- Below critical radius, adding insulation may increase heat loss.
- It depends on thermal conductivity and external convection coefficient.
- For most building walls, critical radius concept is not used.

**Formula:**
- $r_c = \frac{k}{h}$: $r_c$ critical radius for a cylinder, $k$ thermal conductivity of insulation, $h$ external convection coefficient.

## 8.2 Heat exchanger effectiveness
**Technical definition:** Effectiveness of a heat exchanger is the ratio of actual heat transfer to the maximum possible heat transfer.

**Exam-focused facts:**
- It is used when outlet temperatures are not fully known in design analysis.
- It depends on heat capacity rates and exchanger arrangement.
- Counter-flow exchangers usually have higher effectiveness than parallel-flow for same conditions.
- It is dimensionless.

**Formula:**
- $\varepsilon = \frac{Q_{actual}}{Q_{max}}$: $\varepsilon$ effectiveness, $Q_{actual}$ actual heat transfer, $Q_{max}$ maximum possible heat transfer.

---

# 9. IC Engines / Boilers / Compressors – Additional Missing Points

## 9.1 Carburetion basics
**Technical definition:** Carburetion is the process of preparing a combustible air-fuel mixture in proper proportion for an SI engine.

**Exam-focused facts:**
- Carburetor is used mainly in conventional spark ignition engines.
- Venturi effect helps draw fuel into air stream.
- Rich and lean mixtures affect power, economy, and emissions.
- Modern engines largely use fuel injection instead of carburetors.

## 9.2 Morse test
**Technical definition:** Morse test is a method used to estimate the indicated power of individual cylinders in a multi-cylinder engine by successively cutting out one cylinder.

**Exam-focused facts:**
- It is mainly used for multi-cylinder SI engines.
- It assumes friction power remains approximately constant.
- Total indicated power is obtained from reduction in brake power.
- It is a common engine testing concept question.

## 9.3 Draught types in boilers
**Technical definition:** Boiler draught is the pressure difference that causes air supply to furnace and flue gas movement through the boiler system.

**Exam-focused facts:**
- Natural draught is produced by chimney.
- Forced draught pushes air into the furnace.
- Induced draught draws flue gas out of the furnace.
- Balanced draught combines forced and induced draught.

## 9.4 Isothermal efficiency of compressor
**Technical definition:** Isothermal efficiency of a compressor is the ratio of isothermal compression work to actual compression work.

**Exam-focused facts:**
- It indicates closeness of actual compression to ideal isothermal compression.
- Better cooling generally improves compressor efficiency.
- It is important in reciprocating and multistage compressor performance.
- Actual compression work is always greater than ideal isothermal work.

**Formula:**
- $\eta_{iso} = \frac{W_{iso}}{W_{actual}}$: $\eta_{iso}$ isothermal efficiency, $W_{iso}$ ideal isothermal work, $W_{actual}$ actual work input.

---

# 10. Refrigeration and Air Conditioning – Additional Missing Points

## 10.1 Psychrometric process basics
**Technical definition:** A psychrometric process is a change in the state of moist air involving temperature and or moisture-content variation.

**Exam-focused facts:**
- Sensible heating changes dry bulb temperature without changing humidity ratio.
- Cooling and dehumidification reduce dry bulb temperature and moisture content.
- Humidification increases humidity ratio.
- Psychrometric chart is used to represent and solve moist-air processes.

## 10.2 Bypass factor of cooling coil
**Technical definition:** Bypass factor is the fraction of air passing through a cooling coil that does not come fully into contact with the effective coil surface temperature.

**Exam-focused facts:**
- Lower bypass factor means better coil performance.
- Contact factor is equal to one minus bypass factor.
- It is used in dehumidification calculations.
- It depends on coil design and air velocity.

**Formula:**
- $BPF = \frac{t_2 - t_3}{t_1 - t_3}$: $BPF$ bypass factor, $t_1$ entering air temperature, $t_2$ leaving air temperature, $t_3$ coil surface or apparatus dew point temperature.

---

# 11. Industrial Engineering / Maintenance – Additional Missing Points

## 11.1 Statistical quality control basics
**Technical definition:** Statistical quality control is the application of statistical methods to monitor, control, and improve product quality and process stability.

**Exam-focused facts:**
- Control charts are major tools of SQC.
- Variable control charts include $\bar{X}$ and R charts.
- Attribute charts include p-chart and c-chart.
- SQC helps separate random variation from assignable variation.

## 11.2 Acceptance sampling
**Technical definition:** Acceptance sampling is the inspection of a sample from a lot to decide whether the whole lot should be accepted or rejected.

**Exam-focused facts:**
- It is used when 100 percent inspection is costly or destructive.
- Producer’s risk and consumer’s risk are standard concepts.
- It does not improve quality directly; it decides lot acceptance.
- Sampling plan is defined by sample size and acceptance number.

## 11.3 MTBF basics
**Technical definition:** Mean time between failures is the average operating time between successive failures of a repairable system.

**Exam-focused facts:**
- Higher MTBF indicates better reliability.
- It is used in maintenance planning and equipment comparison.
- It applies to repairable systems.
- It is usually expressed in hours.

**Formula:**
- $MTBF = \frac{\text{total operating time}}{\text{number of failures}}$: $MTBF$ mean time between failures.

---

# 12. Engineering Drawing / CAD – Additional Missing Points

## 12.1 First-angle and third-angle projection
**Technical definition:** First-angle and third-angle projections are standard systems for arranging orthographic views of an object.

**Exam-focused facts:**
- In first-angle projection, the object lies between observer and plane.
- In third-angle projection, the plane lies between observer and object.
- Top and side view positions differ in the two systems.
- Projection symbol must be recognized in objective questions.

## 12.2 CAD basics
**Technical definition:** CAD is computer-aided drafting and design used to create, modify, analyze, and document engineering drawings digitally.

**Exam-focused facts:**
- CAD improves speed, accuracy, storage, and editing ease.
- Layers, dimensioning, and standard views are basic CAD concepts.
- It is widely used for production drawings and design documentation.
- Basic CAD awareness appears in some JE and AE exams.

---

# 13. Basic Electrical / Electronics for Mechanical Exams – Additional Missing Points

## 13.1 Kirchhoff’s laws
**Technical definition:** Kirchhoff’s laws are network laws stating conservation of current at a junction and conservation of voltage in a closed loop.

**Exam-focused facts:**
- KCL is based on conservation of charge.
- KVL is based on conservation of energy.
- They are used to solve electrical circuits.
- Sign convention errors are common in circuit numericals.

**Formula:**
- $\Sigma I = 0$: algebraic sum of currents at a node is zero.
- $\Sigma V = 0$: algebraic sum of voltages in a closed loop is zero.

## 13.2 Three-phase basics
**Technical definition:** A three-phase system is an AC system having three equal voltages displaced by 120 electrical degrees.

**Exam-focused facts:**
- It gives smoother and more economical power transmission than single-phase for high power.
- Star and delta are the main three-phase connections.
- Three-phase motors are self-starting in general industrial use.
- Line and phase values differ depending on connection.

## 13.3 Diode and rectifier basics
**Technical definition:** A diode is a semiconductor device that allows current mainly in one direction, and a rectifier converts AC into DC using diode action.

**Exam-focused facts:**
- PN junction is the basic structure of a diode.
- Forward bias allows significant current flow.
- Half-wave and full-wave rectifiers are common types.
- Rectifiers are used in power supplies and control circuits.

## 13.4 Transducer basics
**Technical definition:** A transducer is a device that converts one form of energy or physical quantity into a corresponding electrical signal.

**Exam-focused facts:**
- Sensors and transducers are common in industrial instrumentation.
- Temperature, pressure, displacement, and speed transducers are widely used.
- They are important in control and monitoring systems.
- Output may be analog or digital depending on design.

## 13.5 Protection devices basics
**Technical definition:** Protection devices are components used to protect electrical systems and equipment against overload, short circuit, and fault conditions.

**Exam-focused facts:**
- Fuse interrupts excessive current by melting.
- Circuit breaker trips and can be reset after fault removal.
- Earthing protects equipment and personnel.
- MCB and MCCB are common low-voltage protection devices.

---

# 14. Pumping / Piping / Utility / PHE – Additional Missing Points

## 14.1 Positive displacement pump
**Technical definition:** A positive displacement pump transfers a fixed volume of fluid per cycle by trapping and forcing the fluid.

**Exam-focused facts:**
- It is suitable for high pressure and low discharge.
- Flow is nearly independent of delivery head within practical limits.
- Reciprocating and gear pumps are common examples.
- Relief valve is often required for safety.

## 14.2 Blower basics
**Technical definition:** A blower is a machine used to move air or gas at moderate pressure rise and higher flow than many compressors.

**Exam-focused facts:**
- Blower pressure rise is greater than fan but less than compressor.
- It is used in furnaces, ventilation, pneumatic conveying, and combustion air supply.
- Centrifugal and axial blowers are common types.
- It is important in utility and field-mechanical systems.

## 14.3 Pipe material selection
**Technical definition:** Pipe material selection is the process of choosing pipe material based on pressure, temperature, corrosion, strength, and economy requirements.

**Exam-focused facts:**
- Steel pipes suit high-pressure and high-temperature service.
- PVC and HDPE are common for water and low-temperature service.
- Copper is used where good corrosion resistance and conductivity are needed.
- Material compatibility with conveyed fluid is essential.

## 14.4 Water hammer basics
**Technical definition:** Water hammer is a pressure surge produced in a pipeline due to sudden change in fluid velocity.

**Exam-focused facts:**
- Quick valve closure is a common cause.
- It can damage pipes, valves, and supports.
- Air vessels and surge tanks reduce water hammer effects.
- Long pipelines and high velocities increase severity.

---

# 15. Power Plant / Energy – Additional Missing Points

## 15.1 Hydro power plant basics
**Technical definition:** A hydro power plant converts the potential and kinetic energy of water into electrical power through hydraulic turbines.

**Exam-focused facts:**
- It requires a water source and head.
- Operating cost is low after installation.
- Francis, Kaplan, and Pelton turbines are used according to head and discharge.
- It is a renewable energy source.

## 15.2 Nuclear power plant basics
**Technical definition:** A nuclear power plant generates power using heat released from nuclear fission to produce steam and drive a turbine-generator.

**Exam-focused facts:**
- Uranium is a common nuclear fuel.
- Moderator and control rods are important reactor components.
- It gives high energy density.
- Radioactive waste handling is a major issue.

## 15.3 Solar energy basics
**Technical definition:** Solar energy is the energy obtained from solar radiation and converted into thermal or electrical energy.

**Exam-focused facts:**
- Solar thermal systems use heat directly.
- Photovoltaic systems convert sunlight into electricity.
- It is renewable and clean at point of use.
- Intermittency is a major limitation.